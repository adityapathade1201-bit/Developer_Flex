type DoorVisualProps = {
  color: "navy" | "lavender" | "forest" | "terracotta";
  name: string;
  number: string;
  onEnter: () => void;
  isOpening: boolean;
};

export function DoorVisual({ color, name, number, onEnter, isOpening }: DoorVisualProps) {
  return (
    <button
      className={`door-visual door-${color} ${isOpening ? "is-opening" : ""}`}
      type="button"
      onClick={onEnter}
      aria-label={`Enter ${name}`}
    >
      <span className="door-frame" aria-hidden="true">
        <span className="door-leaf">
          <span className="door-reveal" />
          <span className="door-light" />
          <span className="door-grooves" />
          <span className="door-nameplate">{name}</span>
          <span className="door-handle"><i /></span>
          <span className="door-number">{number}</span>
        </span>
      </span>
      <span className="door-visual-hint">Click to enter</span>
    </button>
  );
}
