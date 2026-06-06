// Logo.jsx — custom site logo (a hexagon with "MA" initials inside).
// Built as inline SVG so it stays crisp at any size and needs no image file.
function Logo() {
  return (
    <span className="logo" aria-label="Mirien Agwu logo">
      <svg
        className="logo__mark"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        {/* Hexagon outline filled with the accent colour */}
        <polygon
          points="50,4 91,27 91,73 50,96 9,73 9,27"
          fill="var(--accent)"
        />
        {/* Initials centred inside the hexagon */}
        <text
          x="50"
          y="50"
          dominantBaseline="central"
          textAnchor="middle"
          fontFamily="Fraunces, serif"
          fontSize="38"
          fontWeight="600"
          fill="#fffdf8"
        >
          MA
        </text>
      </svg>
      <span className="logo__text">
        Mirien<span>.</span>
      </span>
    </span>
  );
}

export default Logo;
