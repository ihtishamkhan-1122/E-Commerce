import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function GoldParticlesCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let animId;
    let renderer;
    let isVisible = true;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
      camera.position.z = 260;

      const count = 130;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 640;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 420;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 280;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({ color: 0xd6b56d, size: 2.3, transparent: true, opacity: 0.65 });
      const points = new THREE.Points(geometry, material);
      scene.add(points);

      let mx = 0;
      let my = 0;
      const onMove = (e) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 0.4;
        my = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };
      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight, false);
      };

      const observer = new IntersectionObserver(
        ([entry]) => { isVisible = entry.isIntersecting; },
        { threshold: 0.05 }
      );
      observer.observe(canvas);

      window.addEventListener('mousemove', onMove, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      const tick = () => {
        animId = requestAnimationFrame(tick);
        if (document.hidden || !isVisible) return;
        points.rotation.y += 0.00075;
        points.rotation.x += 0.00025;
        camera.position.x += (mx * 40 - camera.position.x) * 0.03;
        camera.position.y += (-my * 28 - camera.position.y) * 0.03;
        camera.lookAt(scene.position);
        renderer.render(scene, camera);
      };
      tick();

      return () => {
        cancelAnimationFrame(animId);
        observer.disconnect();
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('resize', onResize);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full -z-10" />;
}
