import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';
import { useProjectStore } from '../stores/projectStore';

interface TerrainMeshProps {
  drainageArea: any;
}

function TerrainMesh({ drainageArea }: TerrainMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (!drainageArea) return;

    // Create a simple terrain mesh from the drainage area
    // In a production app, you'd fetch actual elevation data from a DEM service
    const coordinates = drainageArea.geometry.coordinates[0];

    // Calculate center point
    const centerX = coordinates.reduce((sum: number, coord: number[]) => sum + coord[0], 0) / coordinates.length;
    const centerY = coordinates.reduce((sum: number, coord: number[]) => sum + coord[1], 0) / coordinates.length;

    // Create a simple extruded shape
    const shape = new THREE.Shape();
    coordinates.forEach((coord: number[], i: number) => {
      const x = (coord[0] - centerX) * 100000; // Scale for visibility
      const y = (coord[1] - centerY) * 100000;

      if (i === 0) {
        shape.moveTo(x, y);
      } else {
        shape.lineTo(x, y);
      }
    });

    const extrudeSettings = {
      depth: 20,
      bevelEnabled: true,
      bevelThickness: 2,
      bevelSize: 1,
      bevelSegments: 2,
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();

    if (meshRef.current) {
      meshRef.current.geometry = geometry;
    }
  }, [drainageArea]);

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial
        color="#4A90E2"
        transparent
        opacity={0.8}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Scene() {
  const drainageArea = useProjectStore((state) => state.drainageArea);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.3} />

      {drainageArea ? (
        <TerrainMesh drainageArea={drainageArea} />
      ) : (
        <mesh>
          <boxGeometry args={[2, 0.5, 2]} />
          <meshStandardMaterial color="#cccccc" />
        </mesh>
      )}

      <Grid
        args={[100, 100]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#6B7280"
        sectionSize={10}
        sectionThickness={1}
        sectionColor="#374151"
        fadeDistance={50}
        fadeStrength={1}
        position={[0, -0.01, 0]}
      />

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={100}
      />
    </>
  );
}

const TerrainViewer = () => {
  const drainageArea = useProjectStore((state) => state.drainageArea);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden h-full">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">
          3D Drainage Area View
        </h3>
      </div>

      <div className="relative w-full h-full min-h-[400px]">
        {!drainageArea && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10">
            <p className="text-gray-400">Draw a drainage area on the map to visualize</p>
          </div>
        )}
        <Canvas
          camera={{ position: [20, 15, 20], fov: 50 }}
          style={{ background: '#1a202c' }}
        >
          <Scene />
        </Canvas>
      </div>

      <div className="p-3 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-600">
          Use mouse to rotate (left-click), pan (right-click), and zoom (scroll)
        </p>
      </div>
    </div>
  );
};

export default TerrainViewer;
