import { Suspense, lazy, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";

const NodeNetwork = lazy(() =>
  import("./NodeNetwork").then((m) => ({ default: m.NodeNetwork }))
);

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function StaticNetworkFallback() {
  const nodes: [number, number][] = [
    [12, 18], [32, 45], [55, 22], [78, 38], [90, 65],
    [25, 70], [48, 80], [68, 55], [15, 55], [42, 32],
    [72, 20], [60, 72], [35, 12], [85, 40], [20, 85],
    [50, 50], [80, 80], [10, 30], [65, 35], [38, 62],
  ];

  const edges: [number, number][] = [
    [0, 9], [0, 12], [1, 9], [1, 5], [2, 9], [2, 11],
    [3, 7], [3, 2], [4, 7], [4, 3], [5, 6], [5, 8],
    [6, 11], [7, 15], [8, 0], [10, 2], [13, 3], [14, 5],
    [15, 7], [16, 11], [17, 0], [18, 3], [19, 1],
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={`${nodes[a][0]}%`}
            y1={`${nodes[a][1]}%`}
            x2={`${nodes[b][0]}%`}
            y2={`${nodes[b][1]}%`}
            stroke="#2244aa"
            strokeOpacity="0.2"
            strokeWidth="0.8"
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle
            key={i}
            cx={`${x}%`}
            cy={`${y}%`}
            r="2.5"
            fill="#4488ff"
            opacity="0.35"
          />
        ))}
      </svg>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 35%, hsl(240,10%,4%) 100%)",
        }}
      />
    </div>
  );
}

export function HeroCanvas() {
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setWebGLSupported(detectWebGL());
  }, []);

  if (webGLSupported === null) {
    return null;
  }

  if (!webGLSupported) {
    return <StaticNetworkFallback />;
  }

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: true, alpha: true, failIfMajorPerformanceCaveat: false }}
        style={{ background: "transparent" }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.3} />
        <Suspense fallback={null}>
          <NodeNetwork />
        </Suspense>
      </Canvas>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, hsl(240,10%,4%) 100%)",
        }}
      />
    </div>
  );
}
