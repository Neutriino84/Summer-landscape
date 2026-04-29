


import React from "react";
import "./birds.css";

export default function Birds() {
  // Parven linnut: sijainti, koko, asento
  const birds = [
    { left: '6%', top: '13%', scale: 1.1, rotate: -10 },
    { left: '11%', top: '10%', scale: 0.8, rotate: 5 },
    { left: '16%', top: '15%', scale: 1.2, rotate: 0 },
    { left: '21%', top: '12%', scale: 0.7, rotate: -5 },
    { left: '27%', top: '9%', scale: 1, rotate: 8 },
    { left: '33%', top: '14%', scale: 1.1, rotate: -7 },
    { left: '39%', top: '11%', scale: 0.9, rotate: 3 },
    { left: '45%', top: '16%', scale: 1.3, rotate: -12 },
    { left: '52%', top: '13%', scale: 0.8, rotate: 6 },
    { left: '58%', top: '10%', scale: 1, rotate: 0 },
    { left: '65%', top: '15%', scale: 0.7, rotate: 4 },
    { left: '71%', top: '12%', scale: 1, rotate: -8 },
    { left: '77%', top: '9%', scale: 0.9, rotate: 2 },
    { left: '83%', top: '14%', scale: 1.1, rotate: -6 },
    { left: '89%', top: '11%', scale: 0.8, rotate: 7 },
  ];

  // SVG-polut: siivet ylhäällä ja alhaalla
  const wingUp = "M10 20 Q 15 5 20 20 Q 25 5 30 20 Q 20 2 10 20 Z";
  const wingDown = "M10 20 Q 15 18 20 20 Q 25 18 30 20 Q 20 15 10 20 Z";

  return (
    <div className="birds-container">
      {birds.map((b, i) => (
        <svg
          key={i}
          className={`bird-svg bird-flap bird-flap--${i}`}
          width="40"
          height="20"
          viewBox="0 0 40 20"
          style={{
            position: 'absolute',
            left: b.left,
            top: b.top,
            transform: `scale(${b.scale}) rotate(${b.rotate}deg)`
          }}
        >
          {/* Siivet ylhäällä */}
          <path className="wing-up" d={wingUp} fill="#111" />
          {/* Siivet alhaalla */}
          <path className="wing-down" d={wingDown} fill="#111" />
        </svg>
      ))}
    </div>
  );
}
