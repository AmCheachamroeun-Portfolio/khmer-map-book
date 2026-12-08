#!/usr/bin/env python3
"""
Khmer Map Book — Development-Time Neural Audio Generator (Microsoft Edge TTS)

Generates playable MP3 speech files for Khmer (`km-KH-SreymomNeural`, `km-KH-PisethNeural`)
and English (`en-US-AriaNeural`, `en-US-AndrewNeural`) narration directly from
`scripts/generate-audio/narration-catalog.json`, compresses speech cleanly via FFmpeg
(mono 48 kbps by default), extracts accurate duration & chapter timestamps, and maintains
`public/audio/manifest.json` incrementally.

IMPORTANT NOTICE:
  `edge-tts` is an unofficial Python client for Microsoft Edge's online read-aloud
  speech service. Review applicable usage and redistribution terms before public
  redistribution or commercial deployment. This tool is designed for development-time
  evaluation and local static asset generation with polite pacing and an interchangeable
  provider interface.

Examples:
  # 1. Export latest TypeScript narration catalog
  npx tsx --tsconfig tsconfig.app.json scripts/generate-audio/export-narration-catalog.ts

  # 2. Dry-run (inspect what would be generated without network requests)
  .venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --lang km --dry-run

  # 3. Generate a single article in Khmer
  .venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --article landmark:angkor-wat --lang km

  # 4. Generate Khmer audio for specific categories (incremental, resumable)
  .venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --lang km --category national,provinces,pronunciation

  # 5. Generate with alternate male Khmer voice (Piseth)
  .venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --article country:cambodia --lang km --voice km-KH-PisethNeural

  # 6. Validate public/audio/manifest.json integrity
  .venv-tts/bin/python scripts/generate-audio/generate_edge_tts.py --verify-manifest
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import edge_tts
from mutagen.mp3 import MP3

REPO_ROOT = Path(__file__).resolve().parents[2]
CATALOG_PATH = REPO_ROOT / "scripts/generate-audio/narration-catalog.json"
AUDIO_ROOT = REPO_ROOT / "public/audio"
MANIFEST_PATH = AUDIO_ROOT / "manifest.json"

SUPPORTED_VOICES = {
    "km": {
        "default": "km-KH-SreymomNeural",
        "female": "km-KH-SreymomNeural",
        "male": "km-KH-PisethNeural",
        "all": ["km-KH-SreymomNeural", "km-KH-PisethNeural"],
    },
    "en": {
        "default": "en-US-AriaNeural",
        "female": "en-US-AriaNeural",
        "male": "en-US-AndrewNeural",
        "all": ["en-US-AriaNeural", "en-US-AndrewNeural", "en-US-AvaNeural", "en-US-GuyNeural", "en-GB-SoniaNeural"],
    },
}

CATEGORY_FOLDER_MAP = {
    "national": "national",
    "provinces": "provinces",
    "districts": "districts",
    "temples": "temples",
    "landmarks": "landmarks",
    "geography": "geography",
    "history": "history",
    "historical-figures": "historical-figures",
    "ancient-capitals": "history",
    "culture": "culture",
    "museum": "museum",
    "story-maps": "story-maps",
    "guided-tours": "guided-tours",
    "glossary": "glossary",
    "pronunciation": "pronunciation",
    "books": "books",
}


def has_ffmpeg() -> bool:
    return shutil.which("ffmpeg") is not None


def probe_duration_sec(mp3_path: Path) -> float:
    try:
        audio = MP3(str(mp3_path))
        return round(float(audio.info.length), 2)
    except Exception:
        return 0.0


def optimize_mp3_with_ffmpeg(src_path: Path, dst_path: Path, bitrate: str = "48k") -> bool:
    """Transcode speech MP3 to mono 24kHz at target bitrate (48k–64k) for crisp, compact speech."""
    if not has_ffmpeg():
        shutil.copy2(src_path, dst_path)
        return False
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        "-i",
        str(src_path),
        "-ac",
        "1",
        "-ar",
        "24000",
        "-b:a",
        bitrate,
        "-codec:a",
        "libmp3lame",
        str(dst_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        shutil.copy2(src_path, dst_path)
        return False
    return True


def concat_mp3_with_ffmpeg(part_paths: list[Path], dst_path: Path, bitrate: str = "48k") -> bool:
    """Concatenate chapter MP3 segments into a single mono speech MP3."""
    if not has_ffmpeg() or not part_paths:
        return False
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as tf:
        for p in part_paths:
            safe = str(p.resolve()).replace("'", "'\\''")
            tf.write(f"file '{safe}'\n")
        list_file = tf.name
    try:
        cmd = [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            list_file,
            "-ac",
            "1",
            "-ar",
            "24000",
            "-b:a",
            bitrate,
            "-codec:a",
            "libmp3lame",
            str(dst_path),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        return res.returncode == 0
    finally:
        try:
            os.unlink(list_file)
        except OSError:
            pass


def split_text_chunks(text: str, max_chars: int = 500) -> list[str]:
    """Split long narration along Khmer/English sentence boundaries so Edge TTS never drops long payloads."""
    cleaned = " ".join(text.split()).strip()
    if len(cleaned) <= max_chars:
        return [cleaned] if cleaned else []
    import re
    sentences = [s.strip() for s in re.split(r"(?<=[.!?។])\s*", cleaned) if s.strip()]
    chunks: list[str] = []
    buf = ""
    for sent in sentences:
        if len(sent) > max_chars:
            if buf:
                chunks.append(buf)
                buf = ""
            # Split long clauses along spaces/zero-width spaces if possible
            rest = sent
            while len(rest) > max_chars:
                cut = rest.rfind(" ", 0, max_chars)
                if cut < max_chars // 2:
                    cut = rest.rfind("\u200b", 0, max_chars)
                if cut < max_chars // 2:
                    cut = max_chars
                chunks.append(rest[:cut].strip())
                rest = rest[cut:].strip()
            if rest:
                chunks.append(rest)
            continue
        candidate = f"{buf} {sent}".strip() if buf else sent
        if len(candidate) > max_chars and buf:
            chunks.append(buf)
            buf = sent
        else:
            buf = candidate
    if buf:
        chunks.append(buf)
    return [c for c in chunks if c]


async def synthesize_text_with_retries(
    text: str,
    voice: str,
    out_file: Path,
    retries: int = 3,
    rate: str = "+0%",
) -> None:
    chunk_limit = 260 if voice.startswith("km-") else 550
    chunks = split_text_chunks(text, max_chars=chunk_limit)
    if not chunks:
        raise RuntimeError("Empty narration text")

    async def synth_chunk(chunk_text: str, target_path: Path) -> None:
        last_err: Exception | None = None
        for attempt in range(1, retries + 1):
            try:
                communicate = edge_tts.Communicate(text=chunk_text, voice=voice, rate=rate)
                await asyncio.wait_for(communicate.save(str(target_path)), timeout=25.0)
                if target_path.exists() and target_path.stat().st_size > 128:
                    return
                raise RuntimeError("Generated audio file is unexpectedly empty")
            except Exception as exc:
                last_err = exc
                print(
                    f"    [retry {attempt}/{retries}] {voice} chunk ({len(chunk_text)} chars): {type(exc).__name__}: {exc}",
                    file=sys.stderr,
                    flush=True,
                )
                if attempt < retries:
                    backoff = min(1.5 * attempt, 5.0)
                    await asyncio.sleep(backoff)
        raise RuntimeError(f"Edge TTS failed after {retries} attempts: {last_err}")

    if len(chunks) == 1:
        await synth_chunk(chunks[0], out_file)
        return

    with tempfile.TemporaryDirectory(prefix="kmb-chunk-") as cdir:
        cparts: list[Path] = []
        for idx, ch_txt in enumerate(chunks):
            part_p = Path(cdir) / f"c-{idx:03d}.mp3"
            await synth_chunk(ch_txt, part_p)
            cparts.append(part_p)
            await asyncio.sleep(0.12)
        ok = concat_mp3_with_ffmpeg(cparts, out_file, bitrate="48k")
        if not ok:
            raise RuntimeError("Failed to concatenate synthesized speech chunks")


def load_manifest() -> dict[str, Any]:
    if MANIFEST_PATH.exists():
        try:
            return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {
        "schemaVersion": 2,
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "providerNotes": (
            "Development-time prerecorded neural narration generated locally using Python edge-tts "
            "(km-KH-SreymomNeural, km-KH-PisethNeural, en-US-AriaNeural, en-US-AndrewNeural). "
            "Edge TTS is an unofficial client for Microsoft's online speech service; review "
            "usage/redistribution terms or switch to an authorized provider before public distribution. "
            "Browser Web Speech Synthesis remains the zero-key fallback."
        ),
        "availableVoices": SUPPORTED_VOICES,
        "assets": [],
    }


def save_manifest(manifest: dict[str, Any]) -> None:
    manifest["schemaVersion"] = 2
    manifest["generatedAt"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    manifest["availableVoices"] = SUPPORTED_VOICES
    # Sort deterministically by articleId, lang, voiceId
    manifest["assets"] = sorted(
        manifest.get("assets", []),
        key=lambda a: (a.get("articleId", ""), a.get("lang", ""), a.get("voiceId", "")),
    )
    AUDIO_ROOT.mkdir(parents=True, exist_ok=True)
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def asset_key(article_id: str, lang: str, voice_id: str) -> str:
    return f"{article_id}::{lang}::{voice_id}"


def build_output_rel_path(entry: dict[str, Any], voice_id: str) -> str:
    lang = entry["lang"]
    folder = CATEGORY_FOLDER_MAP.get(entry["category"], entry["category"])
    slug = entry["slug"]
    default_voice = SUPPORTED_VOICES[lang]["default"]
    suffix = ""
    if voice_id != default_voice:
        short_voice = voice_id.split("-")[-1].replace("Neural", "").lower()
        suffix = f"-{short_voice}"
    return f"/audio/{lang}/{folder}/{slug}{suffix}.mp3"


async def generate_one_entry(
    entry: dict[str, Any],
    voice_id: str,
    bitrate: str,
    retries: int,
    generate_chapters: bool,
) -> dict[str, Any]:
    rel_path = build_output_rel_path(entry, voice_id)
    abs_path = REPO_ROOT / "public" / rel_path.lstrip("/")
    abs_path.parent.mkdir(parents=True, exist_ok=True)

    chapters_meta: list[dict[str, Any]] = []
    chapters_input = entry.get("chapters") or []

    with tempfile.TemporaryDirectory(prefix="kmb-tts-") as tmpdir:
        tmp_root = Path(tmpdir)
        if generate_chapters and len(chapters_input) > 1 and has_ffmpeg():
            part_files: list[Path] = []
            cursor_sec = 0.0
            for idx, ch in enumerate(chapters_input):
                raw_part = tmp_root / f"part-{idx:02d}-raw.mp3"
                await synthesize_text_with_retries(ch["text"], voice_id, raw_part, retries=retries)
                dur = probe_duration_sec(raw_part)
                chapters_meta.append(
                    {
                        "id": ch["id"],
                        "title": ch["title"],
                        "startSec": round(cursor_sec, 2),
                        "endSec": round(cursor_sec + dur, 2),
                        "durationSec": dur,
                    }
                )
                cursor_sec += dur
                part_files.append(raw_part)
                # Gentle pacing between chapter calls
                await asyncio.sleep(0.15)
            ok = concat_mp3_with_ffmpeg(part_files, abs_path, bitrate=bitrate)
            if not ok:
                # Fallback to single-file synthesis
                raw_full = tmp_root / "full-raw.mp3"
                await synthesize_text_with_retries(entry["text"], voice_id, raw_full, retries=retries)
                optimize_mp3_with_ffmpeg(raw_full, abs_path, bitrate=bitrate)
                chapters_meta = []
        else:
            raw_full = tmp_root / "full-raw.mp3"
            await synthesize_text_with_retries(entry["text"], voice_id, raw_full, retries=retries)
            optimize_mp3_with_ffmpeg(raw_full, abs_path, bitrate=bitrate)

    duration_sec = probe_duration_sec(abs_path)
    file_size = abs_path.stat().st_size if abs_path.exists() else 0

    record: dict[str, Any] = {
        "articleId": entry["articleId"],
        "category": entry["category"],
        "lang": entry["lang"],
        "voiceId": voice_id,
        "src": rel_path,
        "localPath": rel_path,
        "remoteUrl": None,
        "durationSec": duration_sec,
        "format": "audio/mpeg",
        "bitrateKbps": int(bitrate.rstrip("k")) if bitrate.endswith("k") else 48,
        "fileSizeBytes": file_size,
        "contentChecksum": entry["contentChecksum"],
        "contentVersion": entry.get("contentVersion", "2.0"),
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "provider": "edge-tts",
        "pronunciationReviewed": False,
        "pronunciationReviewStatus": "pending-native-review" if entry["lang"] == "km" else "reviewed",
        "translationReviewStatus": entry.get("translationReviewStatus", "editorial-review-pending"),
        "distributionRightsStatus": "dev-evaluation-only-review-before-redistribution",
    }
    if chapters_meta:
        record["chapters"] = chapters_meta
    return record


def verify_manifest() -> int:
    manifest = load_manifest()
    assets = manifest.get("assets", [])
    catalog_by_key: dict[str, dict[str, Any]] = {}
    if CATALOG_PATH.exists():
        cat_data = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
        for e in cat_data.get("entries", []):
            catalog_by_key[f"{e['articleId']}::{e['lang']}"] = e

    seen_keys: set[str] = set()
    errors: list[str] = []
    warnings: list[str] = []
    total_bytes = 0
    total_dur = 0.0

    for idx, a in enumerate(assets):
        aid = a.get("articleId")
        lang = a.get("lang")
        voice = a.get("voiceId")
        local_path = a.get("localPath") or a.get("src")
        fmt = a.get("format")

        if not aid or lang not in ("km", "en") or not voice or not local_path:
            errors.append(f"Asset #{idx} missing required fields: {a}")
            continue

        k = asset_key(aid, lang, voice)
        if k in seen_keys:
            errors.append(f"Duplicate audio manifest record: {k}")
        seen_keys.add(k)

        if fmt not in ("audio/mpeg", "audio/mp3", "audio/ogg", "audio/mp4"):
            errors.append(f"Unsupported audio format '{fmt}' for {k}")

        abs_file = REPO_ROOT / "public" / local_path.lstrip("/")
        if not abs_file.exists():
            errors.append(f"Missing audio file on disk: {local_path} ({k})")
        elif abs_file.stat().st_size < 128:
            errors.append(f"Audio file unexpectedly small/corrupt: {local_path} ({abs_file.stat().st_size} bytes)")
        else:
            total_bytes += abs_file.stat().st_size
            total_dur += float(a.get("durationSec") or 0)

        cat_entry = catalog_by_key.get(f"{aid}::{lang}")
        if cat_entry and a.get("contentChecksum") != cat_entry.get("contentChecksum"):
            warnings.append(f"Outdated checksum for {k} (content changed since audio generation)")

    km_count = sum(1 for a in assets if a.get("lang") == "km")
    en_count = sum(1 for a in assets if a.get("lang") == "en")
    pron_count = sum(1 for a in assets if a.get("category") == "pronunciation")

    print("Khmer Map Book — Audio Manifest Verification")
    print(f"  Total manifest records: {len(assets)} (km: {km_count}, en: {en_count}, pronunciation: {pron_count})")
    print(f"  Total duration:         {total_dur:.1f}s ({total_dur / 60:.1f} min)")
    print(f"  Total disk size:        {total_bytes / (1024 * 1024):.2f} MB ({total_bytes:,} bytes)")
    print(f"  Errors:                 {len(errors)}")
    print(f"  Warnings (stale hash):  {len(warnings)}")
    for e in errors[:20]:
        print(f"  [ERROR] {e}")
    for w in warnings[:10]:
        print(f"  [WARN]  {w}")

    return 1 if errors else 0


async def main_async(args: argparse.Namespace) -> int:
    if args.verify_manifest:
        return verify_manifest()

    if not CATALOG_PATH.exists():
        print(
            f"Catalog not found at {CATALOG_PATH}. Run:\n"
            "  npx tsx --tsconfig tsconfig.app.json scripts/generate-audio/export-narration-catalog.ts",
            file=sys.stderr,
        )
        return 1

    catalog_data = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    entries: list[dict[str, Any]] = catalog_data.get("entries", [])

    # Filter entries
    if args.lang != "all":
        entries = [e for e in entries if e["lang"] == args.lang]

    if args.category:
        cats = {c.strip() for c in args.category.split(",") if c.strip()}
        entries = [e for e in entries if e["category"] in cats]

    if args.article:
        target_ids = {a.strip() for a in args.article.split(",") if a.strip()}
        entries = [e for e in entries if e["articleId"] in target_ids]

    if args.max_priority is not None:
        entries = [e for e in entries if int(e.get("priority", 2)) <= args.max_priority]

    manifest = load_manifest()
    existing_map: dict[str, dict[str, Any]] = {
        asset_key(a["articleId"], a["lang"], a["voiceId"]): a for a in manifest.get("assets", [])
    }

    work_items: list[tuple[dict[str, Any], str]] = []
    skipped = 0
    for entry in entries:
        voice_id = args.voice if args.voice else entry["defaultVoiceId"]
        k = asset_key(entry["articleId"], entry["lang"], voice_id)
        existing = existing_map.get(k)
        if existing and not args.force:
            local_p = REPO_ROOT / "public" / (existing.get("localPath") or existing.get("src", "")).lstrip("/")
            if existing.get("contentChecksum") == entry["contentChecksum"] and local_p.exists() and local_p.stat().st_size > 128:
                skipped += 1
                continue
        work_items.append((entry, voice_id))

    if args.limit is not None and args.limit > 0:
        work_items = work_items[: args.limit]

    print("Khmer Map Book — Edge TTS Generation Plan")
    print(f"  Matched catalog items:  {len(entries)}")
    print(f"  Up-to-date (skipped):   {skipped}")
    print(f"  Pending to generate:    {len(work_items)}")
    print(f"  FFmpeg optimization:    {'enabled (' + args.bitrate + ' mono)' if has_ffmpeg() else 'disabled (raw mp3)'}")

    if args.dry_run:
        for e, v in work_items[:25]:
            print(f"    [DRY-RUN] {e['articleId']} ({e['lang']}, {v}) -> {build_output_rel_path(e, v)}")
        if len(work_items) > 25:
            print(f"    ... and {len(work_items) - 25} more.")
        return 0

    if not work_items:
        print("All matched narration files are already up to date.")
        return 0

    sem = asyncio.Semaphore(max(1, min(args.concurrency, 4)))
    completed = 0
    failed = 0
    t0 = time.monotonic()

    async def worker(item: tuple[dict[str, Any], str]) -> None:
        nonlocal completed, failed
        entry, voice_id = item
        async with sem:
            try:
                rec = await generate_one_entry(
                    entry=entry,
                    voice_id=voice_id,
                    bitrate=args.bitrate,
                    retries=args.retries,
                    generate_chapters=args.chapters,
                )
                existing_map[asset_key(rec["articleId"], rec["lang"], rec["voiceId"])] = rec
                completed += 1
                print(
                    f"  [{completed}/{len(work_items)}] OK  {rec['articleId']} ({rec['lang']}, {rec['voiceId']}) "
                    f"-> {rec['durationSec']}s, {rec['fileSizeBytes'] // 1024} KB",
                    flush=True,
                )
                # Save progressively after every asset so interrupted runs resume cleanly
                manifest["assets"] = list(existing_map.values())
                save_manifest(manifest)
                await asyncio.sleep(0.18)
            except Exception as exc:
                failed += 1
                print(f"  [FAIL] {entry['articleId']} ({entry['lang']}, {voice_id}): {exc}", file=sys.stderr)

    await asyncio.gather(*(worker(it) for it in work_items))

    manifest["assets"] = list(existing_map.values())
    save_manifest(manifest)

    elapsed = time.monotonic() - t0
    print(f"\nDone in {elapsed:.1f}s — generated: {completed}, failed: {failed}, manifest total: {len(manifest['assets'])}")
    return 0 if failed == 0 else 2


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description="Khmer Map Book Edge TTS Audio Generator")
    p.add_argument("--lang", choices=["km", "en", "all"], default="km", help="Target language")
    p.add_argument("--voice", default=None, help="Override voice ID (e.g. km-KH-SreymomNeural, km-KH-PisethNeural)")
    p.add_argument("--category", default=None, help="Comma-separated categories to generate")
    p.add_argument("--article", default=None, help="Comma-separated articleIds to generate")
    p.add_argument("--max-priority", type=int, default=None, help="Only generate items with priority <= N (1=flagship)")
    p.add_argument("--limit", type=int, default=None, help="Maximum number of items to generate in this run")
    p.add_argument("--concurrency", type=int, default=2, help="Max concurrent requests (1..4, polite default 2)")
    p.add_argument("--retries", type=int, default=3, help="Retry count per synthesis call")
    p.add_argument("--bitrate", default="48k", help="Target MP3 mono bitrate for FFmpeg (e.g. 48k, 64k)")
    p.add_argument("--chapters", action="store_true", help="Synthesize chapters separately & record exact chapter timings")
    p.add_argument("--force", action="store_true", help="Force regeneration even if checksum matches")
    p.add_argument("--dry-run", action="store_true", help="Preview pending files without calling Edge TTS")
    p.add_argument("--verify-manifest", action="store_true", help="Validate public/audio/manifest.json and exit")
    return p.parse_args()


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main_async(parse_args())))
