import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 55;
const CONNECTION_DISTANCE = 2.8;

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

  const { basePositions, edges, velocities } = useMemo(() => {
    const basePositions = generateNodes(NODE_COUNT);
    const edges = buildEdges(basePositions);
    const velocities = basePositions.map(() => [
      (Math.random() - 0.5) * 0.002,
      (Math.random() - 0.5) * 0.002,
      (Math.random() - 0.5) * 0.001,
    ]);
    return { basePositions, edges, velocities };
  }, []);

  const currentPositions = useMemo(
    () => basePositions.map((p) => [...p] as [number, number, number]),
    [basePositions]
  );

  const pointGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(NODE_COUNT * 3);
    currentPositions.forEach(([x, y, z], i) => {
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    });
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, [currentPositions]);

  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      arr[i * 6] = currentPositions[a][0];
      arr[i * 6 + 1] = currentPositions[a][1];
      arr[i * 6 + 2] = currentPositions[a][2];
      arr[i * 6 + 3] = currentPositions[b][0];
      arr[i * 6 + 4] = currentPositions[b][1];
      arr[i * 6 + 5] = currentPositions[b][2];
    });
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, [edges, currentPositions]);

  const pointMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: 0x4488ff,
        size: 0.07,
        transparent: true,
        opacity: 0.7,
        sizeAttenuation: true,
      }),
    []
  );

  const lineMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: 0x2244aa,
        transparent: true,
        opacity: 0.25,
      }),
    []
  );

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
      groupRef.current.rotation.y = t * 0.03;
      groupRef.current.rotation.x = Math.sin(t * 0.01) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={pointGeometry} material={pointMaterial} />
      <lineSegments ref={lineRef} geometry={lineGeometry} material={lineMaterial} />
    </group>
  );
}
