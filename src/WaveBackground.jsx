// src/WaveBackground.jsx
import React from "react";
import "./waves.css";
import Birds from "./Birds";


const WaveBackground = () => {
  return (
    <div className="ocean">
      <div className="wave wave1" />
      <div className="wave wave2" />
      <div className="wave wave3" />
    </div>
  );
};

export default WaveBackground;


// src/App.jsx
import React from "react";
import WaveBackground from "./WaveBackground";
import Birds from "./components/Birds";
import "./App.css";

function App() {
  return (
    <div className="scene">
      {/* Taivas + vuoret + aurinko jos sinulla on ne App.css:ssä */}
      
      <WaveBackground />

      {/* 🕊️ Linnut taivaalle */}
      <Birds />
    </div>
  );
}

export default App;
