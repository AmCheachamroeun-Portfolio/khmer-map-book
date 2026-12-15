import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { ExternalLink, Maximize2, RotateCcw } from 'lucide-react';
import type { PanoramaEntry } from '@/schemas/experiences.schema';
import { resolveImageUrl } from '@/services/mediaResolver';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { isWebGLSupported } from '@/utils/geo';

function CubemapSkybox({ panorama, language }: { panorama: PanoramaEntry; language: 'en' | 'km' }) {
  const { scene } = useThree();
  const [activeSpot, setActiveSpot] = useState<string | null>(null);

  const cubeTexture = useMemo(() => {
    if (!panorama.faces) return null;
    const loader = new THREE.CubeTextureLoader();
    loader.setCrossOrigin('anonymous');
    // Three.js CubeTexture order: +x (right), -x (left), +y (up), -y (down), +z (front), -z (back)
    // Preserve exact 1024x1024 cubemap dimensions with zero cropping via 'panorama-face' preset.
    return loader.load([
      resolveImageUrl(panorama.faces.right, 'panorama-face'),
      resolveImageUrl(panorama.faces.left, 'panorama-face'),
      resolveImageUrl(panorama.faces.up, 'panorama-face'),
      resolveImageUrl(panorama.faces.down, 'panorama-face'),
      resolveImageUrl(panorama.faces.front, 'panorama-face'),
      resolveImageUrl(panorama.faces.back, 'panorama-face'),
    ]);
  }, [panorama.faces]);

  useEffect(() => {
    if (!cubeTexture) return;
    const prevBg = scene.background;
    scene.background = cubeTexture;
    return () => {
      scene.background = prevBg;
      cubeTexture.dispose();
    };
  }, [cubeTexture, scene]);

  return (
    <>
      {panorama.hotspots.map((hs) => (
        <Html key={hs.id} position={hs.position} center>
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveSpot((cur) => (cur === hs.id ? null : hs.id))}
              className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#f7f5ef] bg-[#193c34]/90 text-xs font-bold text-[#f7f5ef] shadow-md transition hover:scale-110"
              aria-label={language === 'km' ? hs.titleKm : hs.titleEn}
            >
              +
            </button>
            {activeSpot === hs.id && (
              <div className="absolute bottom-8 left-1/2 z-20 w-56 -translate-x-1/2 rounded-lg border border-[#c6ad8b]/40 bg-[#141d1a]/95 p-2.5 text-left text-[11px] text-[#f3f0e8] shadow-xl">
                <div className="font-semibold text-[#c6ad8b]">
                  {language === 'km' ? hs.titleKm : hs.titleEn}
                </div>
                <p className="mt-1 leading-snug text-[#d7ddd9]">{hs.bodyEn}</p>
              </div>
            )}
          </div>
        </Html>
      ))}
    </>
  );
}

interface PanoramaViewerProps {
  panorama: PanoramaEntry;
}

export function PanoramaViewer({ panorama }: PanoramaViewerProps) {
  const language = useAtlasStore((s) => s.language);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglOk] = useState(() => isWebGLSupported());
  const [resetTick, setResetTick] = useState(0);

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      void containerRef.current.requestFullscreen().catch(() => {});
    } else {
      void document.exitFullscreen().catch(() => {});
    }
  };

  if (!webglOk) {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs text-[var(--text-secondary)]">
        WebGL is required for interactive 360° panoramic exploration.
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-2">
      <div className="relative h-72 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#141d1a] sm:h-80">
        <Canvas key={resetTick} camera={{ position: [0, 0, 0.1], fov: 75 }}>
          <Suspense fallback={null}>
            <CubemapSkybox panorama={panorama} language={language} />
          </Suspense>
          <OrbitControls
            enableZoom
            enablePan={false}
            rotateSpeed={-0.45}
            minDistance={0.05}
            maxDistance={0.5}
          />
        </Canvas>

        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setResetTick((n) => n + 1)}
            aria-label="Reset 360 orientation"
            className="flex h-7 w-7 items-center justify-center rounded-md bg-black/55 text-[#f3f0e8] backdrop-blur-sm hover:bg-black/75"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Fullscreen panorama"
            className="flex h-7 w-7 items-center justify-center rounded-md bg-black/55 text-[#f3f0e8] backdrop-blur-sm hover:bg-black/75"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="pointer-events-none absolute bottom-2 left-2.5 rounded bg-black/55 px-2 py-0.5 text-[10px] text-white/80 backdrop-blur-sm">
          360° Panorama · Drag to look around
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[11px] text-[var(--text-muted)]">
        <span className="font-medium text-[var(--text-primary)]">
          {language === 'km' ? panorama.titleKm : panorama.titleEn} ({panorama.captureYear})
        </span>
        <a
          href={panorama.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--accent-bronze)] hover:underline"
        >
          {panorama.license} <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
