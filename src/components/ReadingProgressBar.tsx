export function ReadingProgressBar({ percent, label }: { percent: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="h-0.5 w-full bg-[var(--border-subtle)]"
    >
      <div
        className="h-full bg-[var(--accent-forest)] transition-[width] duration-150"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
