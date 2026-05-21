type WordmarkProps = {
  size?: string;
  invert?: boolean;
};

export function Wordmark({ size = "1.0625rem", invert = false }: WordmarkProps) {
  return (
    <span className="wordmark" style={{ fontSize: size }}>
      <span
        className="first"
        style={invert ? { color: "#FFFFFF" } : undefined}
      >
        RAI
      </span>{" "}
      <span
        className="accent-text"
        style={invert ? { color: "var(--accent-hover)" } : undefined}
      >
        Decisión
      </span>
    </span>
  );
}
