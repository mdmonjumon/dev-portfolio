'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene, Camera, and WebGLRenderer
    const scene = new THREE.Scene();
    
    // Perspective camera
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Scene group for mouse rotation parallax
    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    // 3. Create particles
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];
    const sizes = new Float32Array(particleCount);

    const rRange = 15; // spread range
    for (let i = 0; i < particleCount; i++) {
      // Random positions inside a 3D box
      positions[i * 3] = (Math.random() - 0.5) * rRange;
      positions[i * 3 + 1] = (Math.random() - 0.5) * rRange;
      positions[i * 3 + 2] = (Math.random() - 0.5) * rRange;

      // Random velocities
      velocities.push({
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.012,
        z: (Math.random() - 0.5) * 0.012,
      });

      // Sizes
      sizes[i] = Math.random() * 0.15 + 0.05;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle texture
    const canvasTexture = document.createElement('canvas');
    canvasTexture.width = 16;
    canvasTexture.height = 16;
    const ctx = canvasTexture.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const texture = new THREE.CanvasTexture(canvasTexture);

    const material = new THREE.PointsMaterial({
      size: 0.22,
      map: texture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0x818cf8, // Indigo accent
      opacity: 0.65,
    });

    const particles = new THREE.Points(geometry, material);
    sceneGroup.add(particles);

    // 4. Line segments for connections
    const maxConnections = 250;
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(maxConnections * 2 * 3); // each line has 2 vertices (start & end)
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x6366f1, // Indigo
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
    });

    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    sceneGroup.add(lineSegments);

    // Dynamic theme adjustment
    const updateThemeStyles = (isLight: boolean) => {
      material.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      material.color.setHex(isLight ? 0x4f46e5 : 0x818cf8); // indigo-600 vs indigo-400
      material.opacity = isLight ? 0.35 : 0.65;
      material.needsUpdate = true;
      
      lineMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      lineMaterial.color.setHex(isLight ? 0x4f46e5 : 0x6366f1);
      lineMaterial.opacity = isLight ? 0.08 : 0.12;
      lineMaterial.needsUpdate = true;
    };

    const isInitialLight = document.documentElement.getAttribute('data-theme') === 'light';
    updateThemeStyles(isInitialLight);

    const observer = new MutationObserver(() => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      updateThemeStyles(isLight);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // 5. Mouse Parallax values
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      // Normalize mouse coordinates (-1 to 1)
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // 6. Animation Loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Get points positions attribute
      const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
      const pts = posAttr.array as Float32Array;

      // Update particle positions
      for (let i = 0; i < particleCount; i++) {
        pts[i * 3] += velocities[i].x;
        pts[i * 3 + 1] += velocities[i].y;
        pts[i * 3 + 2] += velocities[i].z;

        // Boundary checks: wrap around
        if (Math.abs(pts[i * 3]) > rRange / 2) velocities[i].x *= -1;
        if (Math.abs(pts[i * 3 + 1]) > rRange / 2) velocities[i].y *= -1;
        if (Math.abs(pts[i * 3 + 2]) > rRange / 2) velocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      // Draw connection lines between close particles
      const linePositionsAttr = lineGeometry.getAttribute('position') as THREE.BufferAttribute;
      const linePts = linePositionsAttr.array as Float32Array;
      let lineIndex = 0;

      for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
          const dx = pts[i * 3] - pts[j * 3];
          const dy = pts[i * 3 + 1] - pts[j * 3 + 1];
          const dz = pts[i * 3 + 2] - pts[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          // Draw line if distance is small
          if (dist < 3.0 && lineIndex < maxConnections) {
            linePts[lineIndex * 6] = pts[i * 3];
            linePts[lineIndex * 6 + 1] = pts[i * 3 + 1];
            linePts[lineIndex * 6 + 2] = pts[i * 3 + 2];

            linePts[lineIndex * 6 + 3] = pts[j * 3];
            linePts[lineIndex * 6 + 4] = pts[j * 3 + 1];
            linePts[lineIndex * 6 + 5] = pts[j * 3 + 2];

            lineIndex++;
          }
        }
      }

      // Reset rest of the connection line points to 0 to hide them
      for (let i = lineIndex; i < maxConnections; i++) {
        linePts[i * 6] = 0;
        linePts[i * 6 + 1] = 0;
        linePts[i * 6 + 2] = 0;
        linePts[i * 6 + 3] = 0;
        linePts[i * 6 + 4] = 0;
        linePts[i * 6 + 5] = 0;
      }
      linePositionsAttr.needsUpdate = true;

      // Camera tilt parallax
      targetX = mouseX * 0.15;
      targetY = mouseY * 0.15;
      sceneGroup.rotation.y += (targetX - sceneGroup.rotation.y) * 0.05;
      sceneGroup.rotation.x += (targetY - sceneGroup.rotation.x) * 0.05;

      // Gentle continuous rotation
      sceneGroup.rotation.z += 0.0003;

      renderer.render(scene, camera);
    };

    animate();

    // 7. Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full -z-20 pointer-events-none opacity-50"
    />
  );
}
