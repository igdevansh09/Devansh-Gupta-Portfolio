import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 54;
const CONNECTION_DISTANCE = 2.85;

function generateNodes(count: number) {
  const positions: [number, number, number][] = [];
  for (let i = 0; i < count; i++) {
    positions.push([
      (Math.random() - 0.5) * 14,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 5,
    ]);
  }
  return positions;
}

function buildEdges(positions: [number, number, number][]) {
  const edges: [number, number][] = [];
  for (let i = 0; i < positions.length; i++) {
    for (let j = i + 1; j < positions.length; j++) {
      const dx = positions[i][0] - positions[j][0];
      const dy = positions[i][1] - positions[j][1];
      const dz = positions[i][2] - positions[j][2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < CONNECTION_DISTANCE) {
        edges.push([i, j]);
      }
    }
  }
  return edges;
}

export function NodeNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const { basePositions, edges, velocities } = useMemo(() => {
    const basePositions = generateNodes(NODE_COUNT);
    const edges = buildEdges(basePositions);
    const velocities = basePositions.map(() => [
      (Math.random() - 0.5) * 0.0018,
      (Math.random() - 0.5) * 0.0018,
      (Math.random() - 0.5) * 0.0008,
    ]);
    return { basePositions, edges, velocities };
  }, []);

  const currentPositions = useMemo(
    () => basePositions.map((p) => [...p] as [number, number, number]),
    [basePositions]
  );

  const { pointGeometry, lineGeometry, pointMaterial, lineMaterial } = useMemo(() => {
    const pointGeometry = new THREE.BufferGeometry();
    const pointArr = new Float32Array(NODE_COUNT * 3);
    currentPositions.forEach(([x, y, z], i) => {
      pointArr[i * 3] = x;
      pointArr[i * 3 + 1] = y;
      pointArr[i * 3 + 2] = z;
    });
    pointGeometry.setAttribute("position", new THREE.BufferAttribute(pointArr, 3));

    const lineGeometry = new THREE.BufferGeometry();
    const lineArr = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      lineArr[i * 6] = currentPositions[a][0];
      lineArr[i * 6 + 1] = currentPositions[a][1];
      lineArr[i * 6 + 2] = currentPositions[a][2];
      lineArr[i * 6 + 3] = currentPositions[b][0];
      lineArr[i * 6 + 4] = currentPositions[b][1];
      lineArr[i * 6 + 5] = currentPositions[b][2];
    });
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(lineArr, 3));

    const pointMaterial = new THREE.PointsMaterial({
      color: 0xe4e4e7,
      size: 0.06,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true,
    });

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.14,
    });

    return { pointGeometry, lineGeometry, pointMaterial, lineMaterial };
  }, [currentPositions, edges]);

  useEffect(() => {
    return () => {
      pointGeometry.dispose();
      lineGeometry.dispose();
      pointMaterial.dispose();
      lineMaterial.dispose();
    };
  }, [pointGeometry, lineGeometry, pointMaterial, lineMaterial]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    currentPositions.forEach((pos, i) => {
      pos[0] += velocities[i][0];
      pos[1] += velocities[i][1];
      pos[2] += velocities[i][2];

      if (Math.abs(pos[0]) > 7) velocities[i][0] *= -1;
      if (Math.abs(pos[1]) > 4) velocities[i][1] *= -1;
      if (Math.abs(pos[2]) > 2.5) velocities[i][2] *= -1;
    });

    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      currentPositions.forEach(([x, y, z], i) => {
        posAttr.setXYZ(i, x, y, z);
      });
      posAttr.needsUpdate = true;
    }

    if (lineRef.current) {
      const posAttr = lineRef.current.geometry.attributes.position as THREE.BufferAttribute;
      edges.forEach(([a, b], i) => {
        posAttr.setXYZ(i * 2, currentPositions[a][0], currentPositions[a][1], currentPositions[a][2]);
        posAttr.setXYZ(i * 2 + 1, currentPositions[b][0], currentPositions[b][1], currentPositions[b][2]);
      });
      posAttr.needsUpdate = true;
    }

    if (groupRef.current) {
      const targetY = t * 0.02 + pointerRef.current.x * 0.1;
      const targetX = Math.sin(t * 0.012) * 0.05 + pointerRef.current.y * 0.06;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.03;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={pointGeometry} material={pointMaterial} />
      <lineSegments ref={lineRef} geometry={lineGeometry} material={lineMaterial} />
    </group>
  );
}
