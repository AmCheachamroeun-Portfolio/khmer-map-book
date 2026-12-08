#!/usr/bin/env python3
"""
Download the verified CC0 Cambodian Bronze Garuda Finial (12th-13th century CE,
Angkor/Bayon period, Minneapolis Institute of Art accession #1780) STL scan from
Wikimedia Commons and convert it to a centered, normalized glTF 2.0 binary (.glb)
with aged Khmer bronze PBR material and smooth vertex normals.
"""
import json
import math
import os
import struct
import urllib.request
from datetime import date

os.makedirs("public/models", exist_ok=True)
os.makedirs("scripts/collect-data/raw", exist_ok=True)

STL_URL = "https://upload.wikimedia.org/wikipedia/commons/d/d3/Terminal_in_the_Form_of_Garuda%2C_12th-13th_C_CE_-_3D_model_by_Minneapolis_Institute_of_Art_-_Sketchfab.stl"
RAW_STL = "scripts/collect-data/raw/khmer-garuda-finial-12c.stl"
OUT_GLB = "public/models/khmer-garuda-finial-12c.glb"

UA = {"User-Agent": "KhmerMapBook/1.0 (https://github.com/khmer-map-book; educational atlas)"}

if not os.path.exists(RAW_STL):
    print(f"Downloading CC0 Khmer Garuda STL from Wikimedia Commons...")
    req = urllib.request.Request(STL_URL, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        raw = resp.read()
    with open(RAW_STL, "wb") as f:
        f.write(raw)
    print(f"  Downloaded {len(raw)/1024:.1f} KB")

with open(RAW_STL, "rb") as f:
    data = f.read()

# Parse binary STL
tri_count = struct.unpack_from("<I", data, 80)[0]
expected_len = 84 + tri_count * 50
assert len(data) >= expected_len, f"Unexpected STL size: {len(data)} < {expected_len}"
print(f"  Binary STL triangles: {tri_count:,}")

# Deduplicate vertices to build smooth normals & compact indexed mesh
vert_map = {}
positions = []
accum_normals = []
indices = []

offset = 84
for _ in range(tri_count):
    nx, ny, nz, x1, y1, z1, x2, y2, z2, x3, y3, z3 = struct.unpack_from("<12f", data, offset)
    offset += 50

    # Compute face normal from edges (more reliable than STL header normal)
    ux, uy, uz = x2 - x1, y2 - y1, z2 - z1
    vx, vy, vz = x3 - x1, y3 - y1, z3 - z1
    fnx = uy * vz - uz * vy
    fny = uz * vx - ux * vz
    fnz = ux * vy - uy * vx

    tri_idx = []
    for x, y, z in ((x1, y1, z1), (x2, y2, z2), (x3, y3, z3)):
        # Quantize key slightly to weld identical vertices
        key = (round(x, 4), round(y, 4), round(z, 4))
        idx = vert_map.get(key)
        if idx is None:
            idx = len(positions)
            vert_map[key] = idx
            positions.append([x, y, z])
            accum_normals.append([0.0, 0.0, 0.0])
        accum_normals[idx][0] += fnx
        accum_normals[idx][1] += fny
        accum_normals[idx][2] += fnz
        tri_idx.append(idx)
    indices.extend(tri_idx)

vcount = len(positions)
print(f"  Welded unique vertices: {vcount:,}")

# Compute bounding box, center, and normalize scale to height ~ 2.0 units (upright Y-up)
xs = [p[0] for p in positions]
ys = [p[1] for p in positions]
zs = [p[2] for p in positions]
min_x, max_x = min(xs), max(xs)
min_y, max_y = min(ys), max(ys)
min_z, max_z = min(zs), max(zs)

cx = (min_x + max_x) / 2.0
cy = (min_y + max_y) / 2.0
cz = (min_z + max_z) / 2.0
extent = max(max_x - min_x, max_y - min_y, max_z - min_z)
scale = 2.0 / extent if extent > 0 else 1.0

# STL from Mia is Z-up or Y-up; check largest span:
span_x = max_x - min_x
span_y = max_y - min_y
span_z = max_z - min_z
print(f"  Original spans: X={span_x:.2f}, Y={span_y:.2f}, Z={span_z:.2f}")

# Rotate Z-up to glTF Y-up if Z is the tall vertical axis: (x, y, z) -> (x, z, -y)
rotate_z_to_y = span_z > span_y

pos_buf = bytearray()
norm_buf = bytearray()
pmin = [1e9, 1e9, 1e9]
pmax = [-1e9, -1e9, -1e9]

for i in range(vcount):
    x = (positions[i][0] - cx) * scale
    y = (positions[i][1] - cy) * scale
    z = (positions[i][2] - cz) * scale
    nx, ny, nz = accum_normals[i]
    if rotate_z_to_y:
        x, y, z = x, z, -y
        nx, ny, nz = nx, nz, -ny
    nlen = math.sqrt(nx * nx + ny * ny + nz * nz)
    if nlen > 1e-12:
        nx, ny, nz = nx / nlen, ny / nlen, nz / nlen
    else:
        nx, ny, nz = 0.0, 1.0, 0.0

    pmin[0] = min(pmin[0], x); pmax[0] = max(pmax[0], x)
    pmin[1] = min(pmin[1], y); pmax[1] = max(pmax[1], y)
    pmin[2] = min(pmin[2], z); pmax[2] = max(pmax[2], z)

    pos_buf.extend(struct.pack("<3f", x, y, z))
    norm_buf.extend(struct.pack("<3f", nx, ny, nz))

# Index buffer (uint32)
idx_buf = bytearray()
for idx in indices:
    idx_buf.extend(struct.pack("<I", idx))

def pad4(b):
    rem = len(b) % 4
    if rem:
        b.extend(b"\x00" * (4 - rem))

pad4(pos_buf)
pad4(norm_buf)
pad4(idx_buf)

pos_offset = 0
norm_offset = len(pos_buf)
idx_offset = norm_offset + len(norm_buf)
bin_chunk = bytes(pos_buf + norm_buf + idx_buf)

gltf = {
    "asset": {
        "version": "2.0",
        "generator": "Khmer Map Book Heritage Model Pipeline",
        "copyright": "CC0 Public Domain — Minneapolis Institute of Art (Accession 1780), via Wikimedia Commons",
    },
    "scene": 0,
    "scenes": [{"name": "KhmerGarudaFinial", "nodes": [0]}],
    "nodes": [{"name": "GarudaFinial12C", "mesh": 0}],
    "materials": [
        {
            "name": "AgedKhmerBronze",
            "pbrMetallicRoughness": {
                "baseColorFactor": [0.46, 0.42, 0.33, 1.0],
                "metallicFactor": 0.62,
                "roughnessFactor": 0.48,
            },
            "doubleSided": True,
        }
    ],
    "meshes": [
        {
            "name": "GarudaFinialMesh",
            "primitives": [
                {
                    "attributes": {"POSITION": 0, "NORMAL": 1},
                    "indices": 2,
                    "material": 0,
                }
            ],
        }
    ],
    "buffers": [{"byteLength": len(bin_chunk)}],
    "bufferViews": [
        {"buffer": 0, "byteOffset": pos_offset, "byteLength": vcount * 12, "target": 34962},
        {"buffer": 0, "byteOffset": norm_offset, "byteLength": vcount * 12, "target": 34962},
        {"buffer": 0, "byteOffset": idx_offset, "byteLength": len(indices) * 4, "target": 34963},
    ],
    "accessors": [
        {
            "bufferView": 0,
            "componentType": 5126,
            "count": vcount,
            "type": "VEC3",
            "min": [round(v, 5) for v in pmin],
            "max": [round(v, 5) for v in pmax],
        },
        {
            "bufferView": 1,
            "componentType": 5126,
            "count": vcount,
            "type": "VEC3",
        },
        {
            "bufferView": 2,
            "componentType": 5125,
            "count": len(indices),
            "type": "SCALAR",
        },
    ],
}

json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
while len(json_bytes) % 4 != 0:
    json_bytes += b" "

total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_chunk)
header = struct.pack("<III", 0x46546C67, 2, total_len)
json_chunk_hdr = struct.pack("<II", len(json_bytes), 0x4E4F534A)
bin_chunk_hdr = struct.pack("<II", len(bin_chunk), 0x004E4942)

with open(OUT_GLB, "wb") as f:
    f.write(header)
    f.write(json_chunk_hdr)
    f.write(json_bytes)
    f.write(bin_chunk_hdr)
    f.write(bin_chunk)

glb_size = os.path.getsize(OUT_GLB)
print(f"Wrote {OUT_GLB}: {glb_size/1024:.1f} KB (vertices={vcount:,}, triangles={tri_count:,})")

manifest = {
    "generatedAt": str(date.today()),
    "models": [
        {
            "id": "khmer-garuda-finial-12c",
            "titleEn": "Cambodian Bronze Garuda Finial (12th–13th Century CE)",
            "titleKm": "ចុងស្នែងគ្រុឌសំរឹទ្ធខ្មែរ (សតវត្សទី១២–១៣)",
            "descriptionEn": "Authentic 3D surface scan of an Angkor/Bayon-period Cambodian cast bronze finial depicting Garuda (mount of Vishnu and protective emblem on Bayon-era architecture and royal processional shafts). Original artifact held by the Minneapolis Institute of Art (Accession 1780).",
            "descriptionKm": "គំរូស្កេន 3D ពិតប្រាកដនៃចុងស្នែងគ្រុឌសំរឹទ្ធខ្មែរ សម័យអង្គរ-បាយ័ន (សតវត្សទី១២–១៣)។ វត្ថុបុរាណដើមត្រូវបានរក្សាទុកនៅវិទ្យាស្ថានសិល្បៈ Minneapolis (លេខកំណត់ត្រា 1780)។",
            "path": "/models/khmer-garuda-finial-12c.glb",
            "format": "glb",
            "fileSizeBytes": glb_size,
            "triangleCount": tri_count,
            "vertexCount": vcount,
            "associatedLandmarkIds": ["national-museum-of-cambodia", "bayon"],
            "periodEn": "Angkor / Bayon Period (12th–13th century CE)",
            "periodKm": "សម័យអង្គរ / បាយ័ន (សតវត្សទី១២–១៣)",
            "sourceOrganization": "Minneapolis Institute of Art (via Wikimedia Commons)",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Terminal_in_the_Form_of_Garuda,_12th-13th_C_CE_-_3D_model_by_Minneapolis_Institute_of_Art_-_Sketchfab.stl",
            "museumRecordUrl": "https://collections.artsmia.org/art/1780/terminal-in-the-form-of-garuda-cambodia",
            "license": "CC0 1.0 Universal (Public Domain)",
            "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
            "modifications": "Converted from binary STL to glTF 2.0 binary (.glb), welded duplicate vertices, computed smooth vertex normals, centered and normalized scale, applied aged bronze PBR material.",
            "retrievedAt": str(date.today()),
            "viewpoints": [
                {
                    "id": "front",
                    "labelEn": "Front Elevation",
                    "labelKm": "ទិដ្ឋភាពខាងមុខ",
                    "position": [0, 0.2, 3.2],
                    "target": [0, 0, 0]
                },
                {
                    "id": "profile",
                    "labelEn": "Wing Profile",
                    "labelKm": "ទិដ្ឋភាពចំហៀងស្លាប",
                    "position": [3.0, 0.3, 0.8],
                    "target": [0, 0, 0]
                },
                {
                    "id": "crown",
                    "labelEn": "Crown & Beak Detail",
                    "labelKm": "លម្អិតមកុដ និងចំពុះ",
                    "position": [0.7, 0.95, 1.5],
                    "target": [0, 0.55, 0]
                },
                {
                    "id": "socket",
                    "labelEn": "Mounting Socket Base",
                    "labelKm": "ជើងទម្រស្នែង",
                    "position": [-1.2, -0.5, 2.2],
                    "target": [0, -0.55, 0]
                }
            ],
            "annotations": [
                {
                    "id": "crown",
                    "position": [0.0, 0.72, 0.25],
                    "titleEn": "Conical Diadem (Mukuta)",
                    "titleKm": "មកុដរាងកោណ",
                    "bodyEn": "Tiered conical crown characteristic of late 12th-century Bayon-style royal and divine Khmer iconography."
                },
                {
                    "id": "wings",
                    "position": [0.55, 0.15, 0.0],
                    "titleEn": "Outstretched Stylized Wings",
                    "titleKm": "ស្លាបលាតសន្ធឹង",
                    "bodyEn": "Curving flame-like feathers cast in bronze, echoing the carved sandstone Garudas encircling Preah Khan and the Terrace of the Elephants."
                },
                {
                    "id": "socket",
                    "position": [0.0, -0.68, 0.22],
                    "titleEn": "Hollow Shaft Socket",
                    "titleKm": "រន្ធស៊កដងស្នែង",
                    "bodyEn": "Originally fitted atop a ceremonial wooden pole or royal palanquin shaft used in Angkorian court processions."
                }
            ]
        }
    ]
}

with open("public/models/manifest.json", "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)
print("Saved public/models/manifest.json")
