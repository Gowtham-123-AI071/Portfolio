import { useEffect } from "react";

export default function LightModeBackground() {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .light-bg {
        position: fixed;
        inset: 0;
        z-index: -40;
        overflow: hidden;
        pointer-events: none;
      }

      .light-blob {
        position: absolute;
        width: 420px;
        height: 420px;
        border-radius: 50%;
        filter: blur(120px);
        opacity: 0.55;
        animation: floatBlob 18s ease-in-out infinite alternate;
      }

      .blob-1 {
        background: radial-gradient(circle, #6366f1, transparent 60%);
        top: 10%;
        left: 15%;
        animation-duration: 22s;
      }

      .blob-2 {
        background: radial-gradient(circle, #a855f7, transparent 60%);
        bottom: 15%;
        right: 10%;
        animation-duration: 26s;
      }

      .blob-3 {
        background: radial-gradient(circle, #22c55e, transparent 60%);
        top: 40%;
        right: 30%;
        animation-duration: 30s;
      }

      @keyframes floatBlob {
        0% {
          transform: translate(0, 0) scale(1);
        }
        100% {
          transform: translate(80px, -60px) scale(1.15);
        }
      }

      @media (max-width: 768px) {
        .light-blob {
          width: 260px;
          height: 260px;
          filter: blur(90px);
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="light-bg">
      <div className="light-blob blob-1" />
      <div className="light-blob blob-2" />
      <div className="light-blob blob-3" />
    </div>
  );
}
