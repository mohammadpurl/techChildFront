'use client'
import { useEffect } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
// import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import gsap from "gsap";

export default function Home() {
  useEffect(() => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#aee1f9");

    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 1.5, 3);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(2, 4, 5);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    // const controls = new OrbitControls(camera, renderer.domElement);

    const loader = new GLTFLoader();
    loader.load("/models/64f1a714fe61576b46f27ca2.glb", (gltf: { scene: THREE.Group }) => {
      const avatar = gltf.scene;
      avatar.position.set(0, 0, 0);
      scene.add(avatar);

      // GSAP animation example
      gsap.to(avatar.rotation, { y: Math.PI * 2, duration: 2, repeat: -1, ease: "none" });
      gsap.to(avatar.position, { y: 0.2, duration: 1, yoyo: true, repeat: -1, ease: "bounce.inOut" });
    });

    function animate() {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }, []);

  return null;
}
