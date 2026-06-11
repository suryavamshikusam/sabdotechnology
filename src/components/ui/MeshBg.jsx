import { MeshGradient } from "@paper-design/shaders-react";
import { useEffect, useState } from "react";

export function MeshBg() {
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="mesh-bg" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      {mounted && (
        <>
          <MeshGradient
            width={dimensions.width}
            height={dimensions.height}
            colors={["#f8fcff", "#ffffff", "#9edaf0", "#ffffff", "#eef5ff", "#ffffff"]}
            distortion={0.72}
            swirl={0.48}
            grainMixer={0}
            grainOverlay={0}
            speed={1.35}
            offsetX={0.16}
          />
          {/* Soft veil keeps the brand assets crisp over the moving mesh. */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(255,255,255,0.42) 45%, rgba(255,255,255,0.78))',
            pointerEvents: 'none',
          }} />
        </>
      )}
    </div>
  );
}
