import { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import { useBlueprint } from "../../context/BlueprintContext.jsx";
import * as THREE from "three";

const NavigationArrow = ({ targetDirection, distance }) => {
  const groupRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = targetDirection;
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1;
      groupRef.current.scale.set(pulse, pulse, pulse);
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 3) * 0.15;
    }
  });

  const arrowShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.8);
    shape.lineTo(-0.4, 0);
    shape.lineTo(-0.15, 0);
    shape.lineTo(-0.15, -0.6);
    shape.lineTo(0.15, -0.6);
    shape.lineTo(0.15, 0);
    shape.lineTo(0.4, 0);
    shape.closePath();
    return shape;
  }, []);

  return (
    <group ref={groupRef} position={[0, 0, -distance]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <shapeGeometry args={[arrowShape]} />
        <meshStandardMaterial color="#30d5c8" emissive="#30d5c8" emissiveIntensity={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={glowRef} rotation={[Math.PI / 2, 0, 0]} scale={[1.3, 1.3, 1.3]}>
        <shapeGeometry args={[arrowShape]} />
        <meshStandardMaterial color="#30d5c8" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
      <pointLight color="#30d5c8" intensity={2} distance={5} />
    </group>
  );
};

const ARScene = ({ targetDirection, distance }) => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      <NavigationArrow targetDirection={targetDirection} distance={distance} />
      <gridHelper args={[20, 20, "#30d5c830", "#30d5c810"]} position={[0, -1.5, 0]} />
    </>
  );
};

const ARNavigationView = () => {
  const { currentBlueprint, selectedFloor, setSelectedFloor, destination, setDestination } = useBlueprint();
  const [targetDirection, setTargetDirection] = useState(0);
  const [distance, setDistance] = useState(5);
  const [currentNodeIdx, setCurrentNodeIdx] = useState(0);
  const [showCompass, setShowCompass] = useState(false);
  const [deviceOrientation, setDeviceOrientation] = useState(0);

  const floor = currentBlueprint?.floors?.[selectedFloor];
  const rooms = floor?.rooms || [];
  const navNodes = floor?.navNodes || [];

  useEffect(() => {
    const handleOrientation = (e) => {
      if (e.alpha != null) {
        setDeviceOrientation(e.alpha);
      }
    };
    window.addEventListener("deviceorientation", handleOrientation);
    return () => window.removeEventListener("deviceorientation", handleOrientation);
  }, []);

  useEffect(() => {
    if (destination && navNodes.length > 1) {
      const interval = setInterval(() => {
        setCurrentNodeIdx((prev) => {
          const next = prev + 1;
          if (next >= navNodes.length) {
            clearInterval(interval);
            return prev;
          }
          const node = navNodes[next];
          const prevNode = navNodes[prev];
          const angle = Math.atan2(node.x - prevNode.x, node.y - prevNode.y);
          setTargetDirection(angle);
          const dist = Math.sqrt((node.x - prevNode.x) ** 2 + (node.y - prevNode.y) ** 2);
          setDistance(Math.max(2, dist));

          const directionDiff = Math.abs(angle - (deviceOrientation * Math.PI) / 180);
          setShowCompass(directionDiff > Math.PI / 4);

          return next;
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [destination, navNodes]);

  if (!currentBlueprint) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-radial-hero pt-20">
        <div className="text-center">
          <p className="text-muted-foreground">No blueprint loaded.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-dark pt-16">
      {/* AR Canvas */}
      <div className="relative w-full" style={{ height: "calc(100vh - 4rem)" }}>
        <Canvas camera={{ position: [0, 1.5, 0], fov: 75 }} className="rounded-none">
          <ARScene targetDirection={targetDirection} distance={distance} />
        </Canvas>

        {/* HUD Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top bar */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-auto">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-xl px-4 py-3 space-y-2 min-w-[180px]">
              <label className="block text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Floor</label>
              <select
                value={selectedFloor}
                onChange={(e) => setSelectedFloor(Number(e.target.value))}
                className="w-full bg-secondary/50 text-foreground text-sm rounded-lg px-2 py-1.5 border border-border focus:outline-none focus:border-primary/50"
              >
                {currentBlueprint.floors.map((f, i) => (
                  <option key={f.id} value={i}>{f.name}</option>
                ))}
              </select>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-xl px-4 py-3 space-y-2 min-w-[180px]">
              <label className="block text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Destination</label>
              <select
                value={destination || ""}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-secondary/50 text-foreground text-sm rounded-lg px-2 py-1.5 border border-border focus:outline-none focus:border-primary/50"
              >
                <option value="">Select room...</option>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </motion.div>
          </div>

          {/* Compass correction */}
          {showCompass && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 glass-strong rounded-2xl px-6 py-4 neon-border pointer-events-auto"
            >
              <div className="flex items-center gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary animate-pulse-neon">
                  <path d="M12 2L19 21l-7-4-7 4 7-19z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm text-foreground font-medium">Adjust direction</span>
              </div>
            </motion.div>
          )}

          {/* Bottom status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-6 left-4 right-4 pointer-events-auto"
          >
            <div className="glass-strong rounded-2xl px-5 py-4 neon-border max-w-lg mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {destination ? "Navigating to" : "Select a destination above"}
                  </p>
                  {destination && (
                    <p className="text-foreground font-semibold text-sm mt-0.5">
                      {rooms.find((r) => r.id === destination)?.name || destination}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Distance</p>
                  <p className="neon-text font-bold text-lg">{distance.toFixed(1)}m</p>
                </div>
              </div>
              {destination && (
                <div className="mt-3 w-full bg-secondary/50 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    className="h-full gradient-primary rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: `${Math.min(100, (currentNodeIdx / Math.max(1, navNodes.length - 1)) * 100)}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ARNavigationView;
