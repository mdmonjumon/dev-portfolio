'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function AvatarCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene, Camera, WebGLRenderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 6.4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 2. Glowing Particle Dot Texture
    const canvasTexture = document.createElement('canvas');
    canvasTexture.width = 32;
    canvasTexture.height = 32;
    const ctx = canvasTexture.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.2, 'rgba(255, 255, 255, 0.9)');
      grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const particleTexture = new THREE.CanvasTexture(canvasTexture);

    // 3. Create Ambient Floating "Firefly" Halo (180 particles)
    const fireflyCount = 180;
    const fireflyGeometry = new THREE.BufferGeometry();
    const fireflyPositions = new Float32Array(fireflyCount * 3);
    const fireflyColors = new Float32Array(fireflyCount * 3);
    
    // Cache base orbit settings for each firefly
    const fireflyMetas: { angle: number; radius: number; speed: number; yOffset: number; phase: number }[] = [];

    const baseRadius = 2.2;
    for (let i = 0; i < fireflyCount; i++) {
      const angle = (i / fireflyCount) * Math.PI * 2 + Math.random() * 0.1;
      const radiusOffset = (Math.random() - 0.5) * 0.35; // thickness spread
      const radius = baseRadius + radiusOffset;
      const speed = (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1);
      const phase = Math.random() * Math.PI * 2;
      const yOffset = (Math.random() - 0.5) * 0.15; // depth spread

      fireflyPositions[i * 3] = Math.cos(angle) * radius;
      fireflyPositions[i * 3 + 1] = Math.sin(angle) * radius;
      fireflyPositions[i * 3 + 2] = yOffset;

      fireflyMetas.push({ angle, radius, speed, yOffset, phase });

      // Custom colors: blend between Indigo (0.38, 0.4, 0.95), Purple (0.6, 0.2, 0.8), and Cyan (0.06, 0.71, 0.83)
      const colorRatio = Math.random();
      if (colorRatio < 0.35) {
        // Indigo
        fireflyColors[i * 3] = 0.38;
        fireflyColors[i * 3 + 1] = 0.4;
        fireflyColors[i * 3 + 2] = 0.95;
      } else if (colorRatio < 0.7) {
        // Cyan
        fireflyColors[i * 3] = 0.06;
        fireflyColors[i * 3 + 1] = 0.71;
        fireflyColors[i * 3 + 2] = 0.83;
      } else {
        // Violet/Purple
        fireflyColors[i * 3] = 0.65;
        fireflyColors[i * 3 + 1] = 0.33;
        fireflyColors[i * 3 + 2] = 0.95;
      }
    }

    fireflyGeometry.setAttribute('position', new THREE.BufferAttribute(fireflyPositions, 3));
    fireflyGeometry.setAttribute('color', new THREE.BufferAttribute(fireflyColors, 3));

    const fireflyMaterial = new THREE.PointsMaterial({
      size: 0.15,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      opacity: 0.7,
      depthWrite: false,
    });

    const fireflies = new THREE.Points(fireflyGeometry, fireflyMaterial);
    mainGroup.add(fireflies);

    // 4. Create Concentric Orbit Tracer Streams (Shooting Star Trails)
    const tracerCount1 = 12; // first loop trail
    const tracerCount2 = 12; // second loop trail
    
    // Inner loop trail geometry
    const tracerGeom1 = new THREE.BufferGeometry();
    const tracerPos1 = new Float32Array(tracerCount1 * 3);
    const tracerColors1 = new Float32Array(tracerCount1 * 3);
    tracerGeom1.setAttribute('position', new THREE.BufferAttribute(tracerPos1, 3));
    tracerGeom1.setAttribute('color', new THREE.BufferAttribute(tracerColors1, 3));
    
    // Outer loop trail geometry
    const tracerGeom2 = new THREE.BufferGeometry();
    const tracerPos2 = new Float32Array(tracerCount2 * 3);
    const tracerColors2 = new Float32Array(tracerCount2 * 3);
    tracerGeom2.setAttribute('position', new THREE.BufferAttribute(tracerPos2, 3));
    tracerGeom2.setAttribute('color', new THREE.BufferAttribute(tracerColors2, 3));

    // Color gradient setup for tracers (fading tail)
    for (let i = 0; i < tracerCount1; i++) {
      const alpha = (i / tracerCount1); // tail is dim, front is bright
      // Indigo tracer
      tracerColors1[i * 3] = 0.38 * alpha;
      tracerColors1[i * 3 + 1] = 0.45 * alpha;
      tracerColors1[i * 3 + 2] = 0.95 * alpha;

      // Cyan tracer
      tracerColors2[i * 3] = 0.06 * alpha;
      tracerColors2[i * 3 + 1] = 0.71 * alpha;
      tracerColors2[i * 3 + 2] = 0.83 * alpha;
    }

    const tracerMaterial = new THREE.PointsMaterial({
      size: 0.17,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      opacity: 0.9,
      depthWrite: false
    });

    const trail1 = new THREE.Points(tracerGeom1, tracerMaterial);
    const trail2 = new THREE.Points(tracerGeom2, tracerMaterial);
    mainGroup.add(trail1);
    mainGroup.add(trail2);

    // Dynamic theme adjustment
    const updateThemeStyles = (isLight: boolean) => {
      fireflyMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      fireflyMaterial.opacity = isLight ? 0.45 : 0.7;
      fireflyMaterial.needsUpdate = true;
      
      tracerMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      tracerMaterial.opacity = isLight ? 0.65 : 0.9;
      tracerMaterial.needsUpdate = true;
    };

    const isInitialLight = document.documentElement.getAttribute('data-theme') === 'light';
    updateThemeStyles(isInitialLight);

    const observer = new MutationObserver(() => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      updateThemeStyles(isLight);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // 5. Mouse parallax & card hover triggers
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let hoverActive = false;
    let hoverProgress = 0.0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleMouseEnter = () => {
      hoverActive = true;
    };
    const handleMouseLeave = () => {
      hoverActive = false;
    };

    const parentCard = container.closest('.bento-card');
    if (parentCard) {
      parentCard.addEventListener('mouseenter', handleMouseEnter);
      parentCard.addEventListener('mouseleave', handleMouseLeave);
    }

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // 6. Animation loop variables
    const clock = new THREE.Clock();
    let angle1 = 0;
    let angle2 = Math.PI;
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      
      // Smooth hover state transition
      hoverProgress += ((hoverActive ? 1.0 : 0.0) - hoverProgress) * 0.06;
      
      // Dynamic scaling and brightness
      fireflyMaterial.size = 0.15 + hoverProgress * 0.05;
      fireflyMaterial.opacity = 0.65 + hoverProgress * 0.25;

      // Update ambient firefly positions: organic drifting & breathing (pulling in on hover)
      const firePosAttr = fireflyGeometry.getAttribute('position') as THREE.BufferAttribute;
      const fpts = firePosAttr.array as Float32Array;

      for (let i = 0; i < fireflyCount; i++) {
        const meta = fireflyMetas[i];
        
        // Base angle increments over time (gentle rotation)
        const currentAngle = meta.angle + elapsedTime * meta.speed * (0.15 + hoverProgress * 0.15);
        
        // Breathing effect: radius contracts slightly on hover for a tight, glowing halo look
        const currentRadius = meta.radius - (hoverProgress * 0.25) + Math.sin(elapsedTime * 1.5 + meta.phase) * 0.06;
        
        fpts[i * 3] = Math.cos(currentAngle) * currentRadius;
        fpts[i * 3 + 1] = Math.sin(currentAngle) * currentRadius;
        fpts[i * 3 + 2] = meta.yOffset + Math.cos(elapsedTime * 0.8 + meta.phase) * 0.05;
      }
      firePosAttr.needsUpdate = true;

      // Update Orbiting Tracer Trails (String of nodes following each other)
      const speedMult = 1.0 + hoverProgress * 1.5;
      angle1 += 0.009 * speedMult;
      angle2 -= 0.007 * speedMult; // opposite rotation direction

      const posAttr1 = tracerGeom1.getAttribute('position') as THREE.BufferAttribute;
      const pts1 = posAttr1.array as Float32Array;
      const posAttr2 = tracerGeom2.getAttribute('position') as THREE.BufferAttribute;
      const pts2 = posAttr2.array as Float32Array;

      const innerRadius = 2.0 - hoverProgress * 0.12;
      const outerRadius = 2.4 - hoverProgress * 0.15;
      const trailSpan = 0.06; // distance between trail nodes

      for (let i = 0; i < tracerCount1; i++) {
        // Point index i gets computed angle with delay offsets
        const tAngle1 = angle1 - i * trailSpan;
        pts1[i * 3] = Math.cos(tAngle1) * innerRadius;
        pts1[i * 3 + 1] = Math.sin(tAngle1) * innerRadius;
        pts1[i * 3 + 2] = Math.sin(tAngle1 * 3 + elapsedTime) * 0.02;

        const tAngle2 = angle2 + i * trailSpan;
        pts2[i * 3] = Math.cos(tAngle2) * outerRadius;
        pts2[i * 3 + 1] = Math.sin(tAngle2) * outerRadius;
        pts2[i * 3 + 2] = Math.cos(tAngle2 * 3 + elapsedTime) * 0.02;
      }
      posAttr1.needsUpdate = true;
      posAttr2.needsUpdate = true;

      // Assemblies slowly tilt/turn
      mainGroup.rotation.z += 0.0008;

      // Parallax camera tilt based on mouse coordinate vectors
      targetX = mouseX * 0.28;
      targetY = mouseY * 0.28;
      mainGroup.rotation.x += (targetY - mainGroup.rotation.x) * 0.05;
      mainGroup.rotation.y += (targetX - mainGroup.rotation.y) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    // 7. Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (parentCard) {
        parentCard.removeEventListener('mouseenter', handleMouseEnter);
        parentCard.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      fireflyGeometry.dispose();
      tracerGeom1.dispose();
      tracerGeom2.dispose();
      fireflyMaterial.dispose();
      tracerMaterial.dispose();
      renderer.dispose();
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] pointer-events-none z-0"
    />
  );
}
