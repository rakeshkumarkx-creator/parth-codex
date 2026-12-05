"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { assetPath } from "@/data/siteData";

type ThreeModule = typeof import("three");

function roundedPanel(
  THREE: ThreeModule,
  width: number,
  height: number,
  radius: number,
  depth: number,
) {
  const shape = new THREE.Shape();
  const x = width / 2;
  const y = height / 2;

  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.quadraticCurveTo(x, -y, x, -y + radius);
  shape.lineTo(x, y - radius);
  shape.quadraticCurveTo(x, y, x - radius, y);
  shape.lineTo(-x + radius, y);
  shape.quadraticCurveTo(-x, y, -x, y - radius);
  shape.lineTo(-x, -y + radius);
  shape.quadraticCurveTo(-x, -y, -x + radius, -y);

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
}

export default function Hero3DScene() {
  const sceneRoot = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = sceneRoot.current;
    const canvasElement = canvas.current;
    if (!root || !canvasElement) return;

    let disposed = false;
    let frameId = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let scene: import("three").Scene | undefined;
    let camera: import("three").PerspectiveCamera | undefined;
    let dashboard: import("three").Group | undefined;
    let resizeObserver: ResizeObserver | undefined;
    let lastFrame = 0;
    let isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const pointer = { x: 0, y: 0 };

    const resize = () => {
      if (!renderer || !camera || !dashboard) return;
      const width = Math.max(root.clientWidth, 1);
      const height = Math.max(root.clientHeight, 1);
      const aspect = width / height;
      isSmallScreen = width < 768;
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.1 : 1.5),
      );
      camera.aspect = aspect;
      camera.position.z = aspect < 0.9 ? 12.2 : 10.6;
      camera.fov = aspect < 0.72 ? 39 : 35;
      camera.updateProjectionMatrix();
      dashboard.scale.setScalar(aspect < 0.9 ? 0.82 : 1);
      if ((reducedMotion || isSmallScreen) && scene) {
        renderer.render(scene, camera);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion || !dashboard) return;
      const bounds = root.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.16;
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.1;
    };

    const start = async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;

        renderer = new THREE.WebGLRenderer({
          canvas: canvasElement,
          alpha: true,
          antialias: window.devicePixelRatio < 2,
          powerPreference: "low-power",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.1;
        renderer.setClearColor(0x071025, 0);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
        camera.position.set(0, 0, 10.6);
        scene.add(new THREE.AmbientLight(0x95a8ff, 1.8));

        const keyLight = new THREE.DirectionalLight(0xd9f8ff, 3.2);
        keyLight.position.set(-3, 5, 8);
        scene.add(keyLight);

        const violetLight = new THREE.PointLight(0x8264ff, 18, 14);
        violetLight.position.set(4, 1, 3);
        scene.add(violetLight);

        dashboard = new THREE.Group();
        dashboard.rotation.set(0.06, -0.14, -0.025);
        scene.add(dashboard);

        const shellMaterial = new THREE.MeshPhysicalMaterial({
          color: 0x101a3d,
          metalness: 0.42,
          roughness: 0.3,
          clearcoat: 0.8,
          clearcoatRoughness: 0.25,
        });
        const shell = new THREE.Mesh(
          roundedPanel(THREE, 5.55, 3.55, 0.22, 0.16),
          shellMaterial,
        );
        dashboard.add(shell);

        const edge = new THREE.Mesh(
          roundedPanel(THREE, 5.49, 3.49, 0.2, 0.035),
          new THREE.MeshBasicMaterial({ color: 0x5e7cff }),
        );
        edge.position.z = 0.17;
        dashboard.add(edge);

        const surface = new THREE.Mesh(
          new THREE.PlaneGeometry(5.4, 3.4),
          new THREE.MeshBasicMaterial({ color: 0x0b1230 }),
        );
        surface.position.z = 0.215;
        dashboard.add(surface);

        const addBox = (
          x: number,
          y: number,
          z: number,
          width: number,
          height: number,
          color: number,
          depth = 0.045,
          emissive = 0x000000,
        ) => {
          const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(width, height, depth),
            new THREE.MeshStandardMaterial({
              color,
              emissive,
              emissiveIntensity: 0.28,
              metalness: 0.2,
              roughness: 0.42,
            }),
          );
          mesh.position.set(x, y, z);
          dashboard?.add(mesh);
          return mesh;
        };

        const addLine = (
          points: [number, number, number][],
          color: number,
          opacity = 0.8,
        ) => {
          const geometry = new THREE.BufferGeometry().setFromPoints(
            points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
          );
          const line = new THREE.Line(
            geometry,
            new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
          );
          dashboard?.add(line);
          return line;
        };

        // Header and navigation make the centerpiece read as a real software product.
        addBox(-0.02, 1.48, 0.26, 5.35, 0.04, 0x26345f);
        addBox(-2.33, 1.48, 0.31, 0.11, 0.11, 0x4ce4ed, 0.07, 0x21c9e1);
        addBox(-1.98, 1.48, 0.31, 0.74, 0.055, 0xa5b4fc);
        addBox(1.69, 1.48, 0.31, 0.48, 0.08, 0x19365a);
        addBox(2.22, 1.48, 0.31, 0.18, 0.08, 0x6f5bff);
        addBox(-2.54, -0.04, 0.3, 0.04, 2.95, 0x26345f);

        for (let index = 0; index < 5; index += 1) {
          addBox(-2.35, 1.03 - index * 0.42, 0.31, 0.34, 0.055, index === 0 ? 0x50dbe9 : 0x516084);
        }

        // Summary tiles use abstract bars instead of fabricated business metrics.
        const tileColors = [0x4ce4ed, 0x8973ff, 0x79a9ff];
        tileColors.forEach((color, index) => {
          const x = -1.5 + index * 1.33;
          const tile = new THREE.Mesh(
            roundedPanel(THREE, 1.14, 0.57, 0.08, 0.025),
            new THREE.MeshBasicMaterial({ color: 0x172347 }),
          );
          tile.position.set(x, 1.02, 0.32);
          dashboard?.add(tile);
          addBox(x - 0.24, 1.1, 0.37, 0.48, 0.045, 0x9baccd);
          addBox(x - 0.28, 0.92, 0.37, 0.33, 0.075, color, 0.035, color);
        });

        // A compact binary genealogy visualization.
        const nodeMaterial = new THREE.MeshStandardMaterial({
          color: 0x7df4f2,
          emissive: 0x11cfe0,
          emissiveIntensity: 0.85,
          metalness: 0.25,
          roughness: 0.24,
        });
        const nodePositions: [number, number][] = [
          [-0.73, 0.2],
          [-1.42, -0.44],
          [-0.03, -0.44],
          [-1.76, -1.06],
          [-1.07, -1.06],
          [-0.37, -1.06],
          [0.31, -1.06],
        ];
        const edges: [number, number][] = [
          [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6],
        ];
        edges.forEach(([from, to]) => {
          addLine(
            [
              [nodePositions[from][0], nodePositions[from][1], 0.4],
              [nodePositions[to][0], nodePositions[to][1], 0.4],
            ],
            0x48dce9,
            0.58,
          );
        });
        nodePositions.forEach(([x, y], index) => {
          const node = new THREE.Mesh(
            new THREE.SphereGeometry(index === 0 ? 0.13 : 0.105, 16, 12),
            nodeMaterial,
          );
          node.position.set(x, y, 0.47);
          dashboard?.add(node);
        });

        // Commission trend panel with chart bars; no numeric promises.
        const chartPanel = new THREE.Mesh(
          roundedPanel(THREE, 1.42, 1.78, 0.1, 0.035),
          new THREE.MeshBasicMaterial({ color: 0x121e42 }),
        );
        chartPanel.position.set(1.72, -0.34, 0.31);
        dashboard.add(chartPanel);
        for (let index = 0; index < 6; index += 1) {
          addBox(1.2 + index * 0.21, -0.88 + [0.34, 0.56, 0.43, 0.82, 0.66, 1.02][index] / 2, 0.39, 0.11, [0.34, 0.56, 0.43, 0.82, 0.66, 1.02][index], index > 3 ? 0x9b78ff : 0x37cfe3, 0.05, 0x239ac7);
        }
        addBox(1.55, 0.23, 0.39, 0.6, 0.045, 0x8291b8);
        addBox(1.55, 0.07, 0.39, 0.4, 0.04, 0x405276);

        // Floating cards and orbit add depth without dominating the text or CTA.
        const orbit = new THREE.Mesh(
          new THREE.TorusGeometry(3.45, 0.012, 6, 120),
          new THREE.MeshBasicMaterial({ color: 0x5876ff, transparent: true, opacity: 0.48 }),
        );
        orbit.rotation.set(1.14, 0.12, -0.2);
        orbit.position.z = -0.58;
        dashboard.add(orbit);

        const accentOrb = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.18, 1),
          new THREE.MeshStandardMaterial({
            color: 0x9a83ff,
            emissive: 0x4c2cff,
            emissiveIntensity: 1.1,
            metalness: 0.4,
            roughness: 0.18,
          }),
        );
        accentOrb.position.set(2.85, 1.55, 0.9);
        dashboard.add(accentOrb);

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(root);
        resize();
        root.dataset.sceneReady = "true";

        if (!reducedMotion && !isSmallScreen) {
          const animate = (time: number) => {
            frameId = window.requestAnimationFrame(animate);
            if (time - lastFrame < 32) return;
            lastFrame = time;
            const drift = time * 0.00018;
            dashboard!.rotation.y += (pointer.x + Math.sin(drift) * 0.018 - dashboard!.rotation.y - 0.14) * 0.025;
            dashboard!.rotation.x += (-pointer.y + 0.06 - dashboard!.rotation.x) * 0.025;
            accentOrb.rotation.x = time * 0.0003;
            accentOrb.rotation.y = time * 0.0004;
            renderer!.render(scene!, camera!);
          };
          frameId = window.requestAnimationFrame(animate);
        } else {
          renderer.render(scene, camera);
        }
      } catch {
        root.dataset.sceneReady = "false";
      }
    };

    root.addEventListener("pointermove", onPointerMove, { passive: true });
    void start();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      root.removeEventListener("pointermove", onPointerMove);
      scene?.traverse((object) => {
        const mesh = object as import("three").Mesh;
        mesh.geometry?.dispose?.();
        if (Array.isArray(mesh.material)) mesh.material.forEach((material) => material.dispose());
        else mesh.material?.dispose?.();
      });
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      ref={sceneRoot}
      className="hero-3d-scene"
      role="img"
      aria-label="Interactive 3D illustration of an MLM software dashboard and network tree"
    >
      <Image
        src={assetPath("/assets/hero/mlm-platform-hero.webp")}
        alt=""
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="hero-3d-poster"
      />
      <canvas ref={canvas} aria-hidden="true" className="hero-3d-canvas" />
      <div className="hero-3d-chip hero-3d-chip-top" aria-hidden="true">
        <span className="hero-3d-chip-dot" />
        Configurable plan engine
      </div>
      <div className="hero-3d-chip hero-3d-chip-bottom" aria-hidden="true">
        <span>Binary</span><i /><span>Unilevel</span><i /><span>Matrix</span>
      </div>
      <p className="sr-only">Illustrative dashboard concept; figures are not live business results.</p>
    </div>
  );
}
