import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [time, setTime] = useState(new Date());
  const [light, setLight] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const sec = time.getSeconds() * 6;
  const min = time.getMinutes() * 6 + time.getSeconds() * 0.1;
  const hour = (time.getHours() % 12) * 30 + time.getMinutes() * 0.5;

  return (
    <div className={light ? "page light" : "page"}>
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
      <div className="glow glow-3"></div>

      <button className="mode-btn" onClick={() => setLight(!light)}>
        {light ? "☀️ DARK MODE" : "🌙 LIGHT MODE"}
      </button>

      <div className="clock">
        <span className="num n12">12</span>
        <span className="num n3">3</span>
        <span className="num n6">6</span>
        <span className="num n9">9</span>

        <div className="brand">
          <div className="crown">👑</div>
          <div className="rolex">ROLEX SK</div>
        </div>

        <div className="hand hour-hand" style={{ transform: `translate(-50%,-100%) rotate(${hour}deg)` }}></div>
        <div className="hand min-hand" style={{ transform: `translate(-50%,-100%) rotate(${min}deg)` }}></div>
        <div className="hand sec-hand" style={{ transform: `translate(-50%,-100%) rotate(${sec}deg)` }}></div>
        <div className="center-dot"></div>
      </div>
    </div>
  );
}