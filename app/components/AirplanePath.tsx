export default function AirplanePath() {
  // Start: Malaysia
  const [startX, startY] = [0.916, 0.605];
  // End: Nashville, TN
  const [endX, endY] = [0.18, 0.37];

  // World map is 16:9 aspect ratio, so use viewBox that matches
  const viewBoxWidth = 160;
  const viewBoxHeight = 90;

  // Create path for animation using viewBox coordinates
  const path = `M ${startX * viewBoxWidth} ${startY * viewBoxHeight} L ${
    endX * viewBoxWidth
  } ${endY * viewBoxHeight}`;

  const planeDimensionMultiplier = 2;

  return (
    <svg
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 10 }}
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      preserveAspectRatio="none"
    >
      {/* Dashed line */}
      <line
        x1={startX * viewBoxWidth}
        y1={startY * viewBoxHeight}
        x2={endX * viewBoxWidth}
        y2={endY * viewBoxHeight}
        stroke="currentColor"
        strokeWidth="0.3"
        strokeDasharray="0.8,0.8"
        strokeLinecap="round"
        className="text-[#daad85]"
      />
      {/* Path for plane animation */}
      <path id="plane-path" d={path} fill="none" stroke="none" />
      {/* Animated plane */}
      <g>
        <animateMotion dur="10s" repeatCount="indefinite" rotate="auto">
          <mpath href="#plane-path" />
        </animateMotion>
        <g transform="rotate(180)">
          <animateTransform
            attributeName="transform"
            type="scale"
            values="0;1;1;0"
            keyTimes="0;0.25;0.75;1"
            dur="10s"
            repeatCount="indefinite"
            additive="sum"
          />
          <image
            href="/assets/plane.png"
            x={`-${planeDimensionMultiplier * 7.68}`}
            y={`-${planeDimensionMultiplier * 5.12}`}
            width={`${planeDimensionMultiplier * 15.36}`}
            preserveAspectRatio="xMidYMid meet"
          />
        </g>
      </g>
    </svg>
  );
}
