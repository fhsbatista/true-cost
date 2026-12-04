"use client";

import Confetti from "react-confetti-boom";

export default function ConfettiBoom() {
  return (
    <div className="confetti-boom" aria-hidden="true">
      <Confetti
        mode="boom"
        x={0.75}
        y={0.08}
        particleCount={70}
        deg={90}
        spreadDeg={105}
        shapeSize={10}
        effectCount={1}
        colors={["#c5362f", "#238c62", "#e0ad35", "#d27545", "#625e54"]}
        launchSpeed={1.4}
        opacityDeltaMultiplier={1.25}
      />
    </div>
  );
}
