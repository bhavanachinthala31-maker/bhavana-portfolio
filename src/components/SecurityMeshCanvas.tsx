"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function SecurityMeshCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 400;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.8;

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const disposables: Array<{ dispose: () => void }> = [];
    const globeRadius = 2.05;

    // 1. Subtle wireframe globe grid
    const sphereGeo = new THREE.SphereGeometry(globeRadius, 20, 14);
    const sphereWire = new THREE.WireframeGeometry(sphereGeo);
    const sphereMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.14,
    });
    globeGroup.add(new THREE.LineSegments(sphereWire, sphereMat));
    disposables.push(sphereGeo, sphereWire, sphereMat);

    // 2. Fibonacci surface dot cloud
    const dotCount = 320;
    const dotPositions: number[] = [];
    const dotColors: number[] = [];
    const surfacePoints: THREE.Vector3[] = [];
    const emerald = new THREE.Color(0x10b981);
    const cyan = new THREE.Color(0x06b6d4);

    for (let i = 0; i < dotCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const p = new THREE.Vector3(
        globeRadius * Math.sin(phi) * Math.cos(theta),
        globeRadius * Math.sin(phi) * Math.sin(theta),
        globeRadius * Math.cos(phi)
      );
      surfacePoints.push(p);
      dotPositions.push(p.x, p.y, p.z);

      const c = i % 3 === 0 ? cyan : emerald;
      dotColors.push(c.r, c.g, c.b);
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(dotPositions, 3)
    );
    pointsGeo.setAttribute(
      "color",
      new THREE.Float32BufferAttribute(dotColors, 3)
    );
    const pointsMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
    });
    globeGroup.add(new THREE.Points(pointsGeo, pointsMat));
    disposables.push(pointsGeo, pointsMat);

    // 3. Curved data arcs across the globe
    const arcPairs: [number, number][] = [
      [18, 95],
      [42, 160],
      [75, 225],
      [110, 270],
      [145, 305],
      [200, 35],
      [250, 125],
    ];

    arcPairs.forEach(([aIdx, bIdx], idx) => {
      const start = surfacePoints[aIdx];
      const end = surfacePoints[bIdx];
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(globeRadius + 0.72);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const arcPoints = curve.getPoints(32);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
      const arcMat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? 0x06b6d4 : 0x10b981,
        transparent: true,
        opacity: 0.55,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));
      disposables.push(arcGeo, arcMat);
    });

    // 4. Tilted orbital rings + orbiting satellite nodes
    const orbitConfigs = [
      { radius: 2.75, tiltX: 0.55, tiltZ: 0.25, speed: 0.012, color: 0x06b6d4 },
      { radius: 3.05, tiltX: -0.45, tiltZ: -0.35, speed: -0.009, color: 0x10b981 },
    ];

    const satGeo = new THREE.SphereGeometry(0.085, 14, 14);
    disposables.push(satGeo);

    const orbitSatellites: Array<{
      pivot: THREE.Group;
      speed: number;
    }> = [];

    orbitConfigs.forEach((cfg) => {
      const orbitPivot = new THREE.Group();
      orbitPivot.rotation.x = cfg.tiltX;
      orbitPivot.rotation.z = cfg.tiltZ;
      scene.add(orbitPivot);

      const ringPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 72; i++) {
        const angle = (i / 72) * Math.PI * 2;
        ringPts.push(
          new THREE.Vector3(
            Math.cos(angle) * cfg.radius,
            0,
            Math.sin(angle) * cfg.radius
          )
        );
      }
      const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
      const ringMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.22,
      });
      orbitPivot.add(new THREE.Line(ringGeo, ringMat));
      disposables.push(ringGeo, ringMat);

      const satSpinner = new THREE.Group();
      orbitPivot.add(satSpinner);

      const satMat = new THREE.MeshBasicMaterial({ color: cfg.color });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      satMesh.position.set(cfg.radius, 0, 0);
      satSpinner.add(satMesh);

      const sat2Mesh = new THREE.Mesh(satGeo, satMat);
      sat2Mesh.position.set(-cfg.radius, 0, 0);
      satSpinner.add(sat2Mesh);

      disposables.push(satMat);
      orbitSatellites.push({ pivot: satSpinner, speed: cfg.speed });
    });

    let targetRotX = 0.15;
    let targetRotY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = nx * 0.45;
      targetRotX = 0.15 + ny * 0.25;
    };

    window.addEventListener("mousemove", handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      globeGroup.rotation.y += 0.0035 + (targetRotY - globeGroup.rotation.y) * 0.015;
      globeGroup.rotation.x += (targetRotX - globeGroup.rotation.x) * 0.03;

      orbitSatellites.forEach((sat) => {
        sat.pivot.rotation.y += sat.speed;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-[300px] w-full sm:h-[360px] lg:h-[400px]"
    />
  );
}
