import type { SceneName } from "./hours";
import { useNight } from "./stage";

interface StepsProps {
  scene: SceneName;
  names: readonly string[];
  label: string;
  className?: string;
}

/** One stroke per item: shows where you are in a scene and jumps to the others. */
export function Steps({ scene, names, label, className = "" }: StepsProps): React.ReactElement {
  const { steps, go } = useNight();
  return (
    <div role="group" aria-label={label} className={`-mx-1 flex ${className}`}>
      {names.map((name, i) => (
        <button
          key={name}
          type="button"
          aria-label={name}
          aria-current={i === steps[scene] || undefined}
          onClick={() => go(scene, i)}
          className="group flex h-11 flex-1 items-center px-1"
        >
          <span className="h-0.5 w-full bg-cream/35 transition-colors group-aria-[current]:bg-cream" />
        </button>
      ))}
    </div>
  );
}
