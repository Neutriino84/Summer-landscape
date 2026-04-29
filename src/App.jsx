import './App.css'
import './waves.css'
import Birds from "./Birds";
import { useEffect, useRef } from "react";

function App() {
  return (
    <div className="scene">

      {/* TAIVAS */}
      <div className="sky">
        <div className="sky-gradient"></div>
        <div className="sun"></div>

        {/* Vuoret */}
        <div className="mountains"></div>
        <div className="mountain-snow"></div>

        {/* Sumu vuorten päälle */}
        <div className="mountain-fog"></div>

        {/* Linnut */}
        <Birds />
      </div>

      {/* Kaareva hiekkaranta ja meren kuluttama reuna */}
      <svg 
        className="beach-svg"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        style={{ position: "absolute", left: 0, bottom: 0, zIndex: 5 }}
      >
        {/* Hiekka */}
        <path
          d="M0,400 Q0,120 40,60 Q100,0 200,60 Q300,120 400,170 Q600,250 900,300 Q1100,340 1130,370 Q1160,395 1200,400 L0,400 Z"
          fill="#f5d7a1"
        />

        {/* Rantaviiva */}
        <path
          d="M0,400 Q0,120 40,60 Q100,0 200,60 Q300,120 400,170 Q600,250 900,300 Q1100,340 1130,370 Q1160,395 1200,400"
          fill="none"
          stroke="#bfa77a"
          strokeWidth="14"
          strokeDasharray="38,18"
          opacity="0.7"
          filter="url(#beachBlur)"
        />

        <defs>
          <filter id="beachBlur">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        {/* Nuotio */}
        <g className="campfire" style={{ pointerEvents: 'none' }}>
          <rect x="170" y="250" width="70" height="18" rx="6" fill="#8B5C2A" transform="rotate(-12 205 259)" />
          <rect x="195" y="270" width="80" height="18" rx="6" fill="#A97C50" transform="rotate(8 235 279)" />
          <rect x="220" y="245" width="60" height="16" rx="6" fill="#7C4F20" transform="rotate(-4 250 253)" />

          <ellipse cx="230" cy="245" rx="25" ry="40" fill="#FFD700" opacity="0.85" />
          <ellipse cx="230" cy="255" rx="18" ry="28" fill="#FFA500" opacity="0.8" />
          <ellipse cx="230" cy="265" rx="10" ry="16" fill="#FF4500" opacity="0.7" />

          <ellipse cx="230" cy="200" rx="18" ry="12" fill="#b0b7c6" opacity="0.45" />
          <ellipse cx="240" cy="175" rx="16" ry="11" fill="#8a8f99" opacity="0.38" />
          <ellipse cx="250" cy="150" rx="14" ry="10" fill="#6d727a" opacity="0.32" />
          <ellipse cx="265" cy="125" rx="12" ry="9" fill="#4a4d52" opacity="0.28" />
          <ellipse cx="285" cy="100" rx="10" ry="8" fill="#3a3c3f" opacity="0.22" />
          <ellipse cx="310" cy="80" rx="8" ry="6" fill="#232325" opacity="0.18" />
          <ellipse cx="340" cy="60" rx="7" ry="5" fill="#232325" opacity="0.15" />
          <ellipse cx="370" cy="45" rx="6" ry="4" fill="#232325" opacity="0.12" />
          <ellipse cx="400" cy="30" rx="5" ry="3" fill="#232325" opacity="0.10" />
        </g>


           {/* 🔥 TELTTA (lisätty tähän) */}
  <g className="tent" style={{ pointerEvents: 'none' }}>
    {/* varjo maassa */}
    <ellipse cx="320" cy="305" rx="55" ry="12" fill="black" opacity="0.2" />

    {/* teltan pää */}
    <polygon
      points="270,300 320,230 380,300"
      fill="#d97706"
    />

    {/* varjopuoli */}
    <polygon
      points="320,230 380,300 340,300"
      fill="#b45309"
    />

    {/* ovi */}
    <polygon
      points="310,300 320,260 330,300"
      fill="#1f2937"
    />

    {/* tukikeppi */}
    <line x1="320" y1="230" x2="320" y2="305" stroke="#5b3a1a" strokeWidth="3" />
  </g>



        {/* Istumarunko vasen */}
        <rect 
          x="100" 
          y="200" 
          width="90" 
          height="22" 
          rx="8" 
          fill="#6b4a2f" 
          transform="rotate(-8 185 271)" 
        />

        {/* Istumarunko oikea */}
        <rect 
          x="300" 
          y="200" 
          width="100" 
          height="22" 
          rx="8" 
          fill="#7a5635" 
          transform="rotate(6 350 266)" 
        />

      </svg>

      {/* VESI */}
      <div className="water">
        <div className="boat"></div>
        <div className="boat-wake"></div>

        <div className="wave wave1"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
        <div className="sun-reflection"></div>
        <div className="moon-bridge"></div>
      </div>

    </div>
  )
}

export default App
