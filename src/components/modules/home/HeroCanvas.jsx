import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "../../../hooks/useReducedMotion.js";

const DESKTOP_QUERY = "(min-width: 900px)";

export function HeroCanvas({ progressRef }) {
  const mountRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;

    if (reducedMotion || !mount) {
      return undefined;
    }

    const media = window.matchMedia(DESKTOP_QUERY);

    if (!media.matches) {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    mount.appendChild(renderer.domElement);

    const count = 72;
    const positions = new Float32Array(count * 3);
    const velocities = Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 0.0035,
      y: (Math.random() - 0.5) * 0.0035,
      z: (Math.random() - 0.5) * 0.0018,
    }));

    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (Math.random() - 0.5) * 14;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 5;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xd8cfbc,
      depthWrite: false,
      opacity: 0.55,
      size: 0.048,
      sizeAttenuation: true,
      transparent: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const accentGeometry = new THREE.BufferGeometry();
    const accentCount = 18;
    const accentPositions = new Float32Array(accentCount * 3);

    for (let index = 0; index < accentCount; index += 1) {
      accentPositions[index * 3] = (Math.random() - 0.5) * 10;
      accentPositions[index * 3 + 1] = (Math.random() - 0.5) * 7;
      accentPositions[index * 3 + 2] = (Math.random() - 0.5) * 4;
    }

    accentGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(accentPositions, 3),
    );

    const accentMaterial = new THREE.PointsMaterial({
      color: 0xc4a574,
      depthWrite: false,
      opacity: 0.7,
      size: 0.07,
      sizeAttenuation: true,
      transparent: true,
    });

    const accents = new THREE.Points(accentGeometry, accentMaterial);
    scene.add(accents);

    let frameId = 0;
    let running = true;

    const resize = () => {
      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const animate = () => {
      if (!running) {
        return;
      }

      frameId = requestAnimationFrame(animate);

      const attribute = geometry.attributes.position;
      const values = attribute.array;

      for (let index = 0; index < count; index += 1) {
        values[index * 3] += velocities[index].x;
        values[index * 3 + 1] += velocities[index].y;
        values[index * 3 + 2] += velocities[index].z;

        if (Math.abs(values[index * 3]) > 7) {
          velocities[index].x *= -1;
        }

        if (Math.abs(values[index * 3 + 1]) > 4.8) {
          velocities[index].y *= -1;
        }

        if (Math.abs(values[index * 3 + 2]) > 2.8) {
          velocities[index].z *= -1;
        }
      }

      attribute.needsUpdate = true;

      const progress = progressRef?.current ?? 0;
      camera.position.x = progress * 0.55;
      camera.position.y = progress * -1.15;
      camera.lookAt(0, 0, 0);

      points.rotation.y += 0.0007;
      accents.rotation.y -= 0.00045;

      renderer.render(scene, camera);
    };

    const handleVisibility = () => {
      running = !document.hidden;

      if (running) {
        animate();
      } else {
        cancelAnimationFrame(frameId);
      }
    };

    const handleMediaChange = (event) => {
      mount.style.display = event.matches ? "" : "none";
      running = event.matches && !document.hidden;

      if (running) {
        resize();
        animate();
      } else {
        cancelAnimationFrame(frameId);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    media.addEventListener("change", handleMediaChange);
    animate();

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
      media.removeEventListener("change", handleMediaChange);
      geometry.dispose();
      material.dispose();
      accentGeometry.dispose();
      accentMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [progressRef, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return <div ref={mountRef} aria-hidden="true" className="hero-canvas" />;
}
