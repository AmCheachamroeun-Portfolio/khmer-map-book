import { Suspense, useEffect, useRef, useState, type ComponentRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Center, Html, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

type OrbitControlsImpl = ComponentRef<typeof OrbitControls>;
import { useTranslation } from 'react-i18next';
import { ExternalLink, Eye, EyeOff, Maximize2, RotateCcw, RotateCw } from 'lucide-react';
import type { ModelEntry } from '@/schemas/atlas.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { isWebGLSupported } from '@/utils/geo';

interface CameraGoal {
  position: [number, number, number];
  target: [number, number, number];
}

function HeritageMesh({
  model,
  showAnnotations,
  language,
  annotationLayer,
}: {
  model: ModelEntry;
  showAnnotations: boolean;
  language: 'en' | 'km';
  annotationLayer: React.RefObject<HTMLDivElement>;
}) {
  const { scene } = useGLTF(model.path);
  const [activeNote, setActiveNote] = useState<string | null>(null);

  return (
    <Center>
      <primitive object={scene} dispose={null} />
      {showAnnotations &&
        model.annotations.map((ann) => (
          <Html key={ann.id} position={ann.position} center distanceFactor={6} portal={annotationLayer}>
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveNote((cur) => (cur === ann.id ? null : ann.id))}
                className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#f7f5ef] bg-[#193c34] text-[10px] font-bold text-[#f7f5ef] shadow-md transition hover:scale-110"
                aria-label={language === 'km' ? ann.titleKm : ann.titleEn}
                title={language === 'km' ? ann.titleKm : ann.titleEn}
              >
                •
              </button>
              {activeNote === ann.id && (
                <div className="absolute bottom-7 left-1/2 z-20 w-52 -translate-x-1/2 rounded-lg border border-[#c6ad8b]/40 bg-[#17211e]/95 p-2.5 text-left text-[11px] text-[#f3f0e8] shadow-xl backdrop-blur-md">
                  <div className="font-semibold text-[#c6ad8b]">
                    {language === 'km' ? ann.titleKm : ann.titleEn}
                  </div>
                  <p className="mt-1 leading-snug text-[#d7ddd9]">{ann.bodyEn}</p>
                </div>
              )}
            </div>
          </Html>
        ))}
    </Center>
  );
}

function CameraController({
  goal,
  autoRotate,
  controlsRef,
}: {
  goal: CameraGoal | null;
  autoRotate: boolean;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());
  const animating = useRef(false);

  useEffect(() => {
    if (!goal) return;
    desiredPos.current.set(...goal.position);
    desiredTarget.current.set(...goal.target);
    animating.current = true;
  }, [goal]);

  useFrame((_, delta) => {
    if (!animating.current || !controlsRef.current) return;
    const step = Math.min(1, delta * 4.5);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();
    if (camera.position.distanceTo(desiredPos.current) < 0.03) {
      animating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      autoRotate={autoRotate}
      autoRotateSpeed={1.2}
      minDistance={1.1}
      maxDistance={6.5}
    />
  );
}

interface HeritageModelViewerProps {
  model: ModelEntry;
}

export function HeritageModelViewer({ model }: HeritageModelViewerProps) {
  const { t } = useTranslation();
  const language = useAtlasStore((s) => s.language);
  const resolvedTheme = useAtlasStore((s) => s.resolvedTheme);
  // Provide a sibling host so Drei's independently mounted React roots never share Canvas DOM.
  const annotationLayer = useRef<HTMLDivElement>(null!);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [webglOk] = useState(() => isWebGLSupported());
  const [autoRotate, setAutoRotate] = useState(true);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [activeViewpointId, setActiveViewpointId] = useState<string>(
    model.viewpoints[0]?.id ?? 'front',
  );
  const [cameraGoal, setCameraGoal] = useState<CameraGoal | null>(
    model.viewpoints[0]
      ? { position: model.viewpoints[0].position, target: model.viewpoints[0].target }
      : null,
  );

  const selectViewpoint = (vpId: string) => {
    const vp = model.viewpoints.find((v) => v.id === vpId);
    if (!vp) return;
    setActiveViewpointId(vpId);
    setCameraGoal({ position: vp.position, target: vp.target });
  };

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
        {t('viewer3d.fallbackNotice')}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-2.5">
      <div className="relative h-72 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#141d1a] sm:h-80">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: model.viewpoints[0]?.position ?? [0, 0.2, 3.2], fov: 38 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={[resolvedTheme === 'dark' ? '#121a17' : '#1b2622']} />
          <ambientLight intensity={0.65} color="#fff7eb" />
          <directionalLight position={[4, 6, 5]} intensity={1.8} color="#fff2dc" />
          <directionalLight position={[-4, 2, -4]} intensity={0.75} color="#a4c2d1" />
          <pointLight position={[0, -3, 2]} intensity={0.45} color="#c6ad8b" />

          <Suspense
            fallback={
              <Html center portal={annotationLayer}>
                <div className="rounded-lg bg-black/70 px-3 py-2 text-xs text-[#f3f0e8]">
                  {t('viewer3d.loading')}
                </div>
              </Html>
            }
          >
            <HeritageMesh model={model} showAnnotations={showAnnotations} language={language} annotationLayer={annotationLayer} />
          </Suspense>

          <CameraController
            goal={cameraGoal}
            autoRotate={autoRotate}
            controlsRef={controlsRef}
          />
        </Canvas>
        <div ref={annotationLayer} className="pointer-events-none absolute inset-0 [&_button]:pointer-events-auto" />

        {/* Restrained Top-Right Controls */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-pressed={autoRotate}
            title={t('viewer3d.autoRotate')}
            className="flex h-7 items-center gap-1 rounded-md bg-black/55 px-2 text-[11px] font-medium text-[#f3f0e8] backdrop-blur-sm transition hover:bg-black/75"
          >
            <RotateCw className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => setShowAnnotations((v) => !v)}
            aria-pressed={showAnnotations}
            title={t('viewer3d.annotations')}
            className="flex h-7 items-center gap-1 rounded-md bg-black/55 px-2 text-[11px] font-medium text-[#f3f0e8] backdrop-blur-sm transition hover:bg-black/75"
          >
            {showAnnotations ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
          </button>
          <button
            type="button"
            onClick={() => selectViewpoint(model.viewpoints[0]?.id ?? 'front')}
            title={t('viewer3d.resetCamera')}
            className="flex h-7 w-7 items-center justify-center rounded-md bg-black/55 text-[#f3f0e8] backdrop-blur-sm transition hover:bg-black/75"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={handleFullscreen}
            title={t('viewer3d.fullscreen')}
            className="flex h-7 w-7 items-center justify-center rounded-md bg-black/55 text-[#f3f0e8] backdrop-blur-sm transition hover:bg-black/75"
          >
            <Maximize2 className="h-3 w-3" />
          </button>
        </div>

        {/* Controls Hint */}
        <div className="pointer-events-none absolute bottom-2 left-2.5 rounded bg-black/50 px-2 py-0.5 text-[10px] text-white/75 backdrop-blur-sm">
          {t('viewer3d.controlsHint')}
        </div>
      </div>

      {/* Predefined Viewpoints */}
      {model.viewpoints.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {model.viewpoints.map((vp) => (
            <button
              key={vp.id}
              type="button"
              onClick={() => selectViewpoint(vp.id)}
              className={`rounded-md border px-2 py-1 text-[11px] font-medium transition ${
                activeViewpointId === vp.id
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {language === 'km' ? vp.labelKm : vp.labelEn}
            </button>
          ))}
        </div>
      )}

      {/* Provenance & License Card */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs">
        <div className="font-semibold text-[var(--text-primary)]">
          {language === 'km' ? model.titleKm : model.titleEn}
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
          {language === 'km' ? model.descriptionKm : model.descriptionEn}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[var(--border-subtle)] pt-2 text-[10px] text-[var(--text-muted)]">
          <span>Source: {model.sourceOrganization}</span>
          <span>License: {model.license}</span>
          <a
            href={model.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[var(--accent-bronze)] hover:underline"
          >
            Wikimedia Record <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
