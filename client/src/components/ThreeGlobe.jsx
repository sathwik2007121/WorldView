import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function latLonToVector3(lat, lon, radius = 2) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export default function ThreeGlobe({ 
  mode = 'standard', 
  earthquakes = [], 
  news = [], 
  selectedLocation, 
  onMarkerClick 
}) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const globeGroupRef = useRef(null);
  const earthMeshRef = useRef(null);
  const cloudsMeshRef = useRef(null);
  const atmosphereMeshRef = useRef(null);
  const markersGroupRef = useRef(null);
  const animFrameIdRef = useRef(null);
  const targetRotationRef = useRef({ x: 0, y: 0, targetZ: 4.8 });
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });

  // Texture Cache
  const texturesRef = useRef({
    day: null,
    night: null,
    clouds: null
  });

  // Camera Fly-To when location is selected
  useEffect(() => {
    if (selectedLocation && globeGroupRef.current) {
      const lat = selectedLocation.latitude || selectedLocation.lat || 0;
      const lon = selectedLocation.longitude || selectedLocation.lon || 0;

      const targetY = - (lon + 90) * (Math.PI / 180);
      const targetX = (lat) * (Math.PI / 180);

      targetRotationRef.current.x = targetX * 0.55;
      targetRotationRef.current.y = targetY;
      targetRotationRef.current.targetZ = 3.4; // Realistic orbital zoom
    }
  }, [selectedLocation]);

  // Update textures and shaders on visualization mode switch
  useEffect(() => {
    if (!earthMeshRef.current || !texturesRef.current.day) return;

    const { day, night } = texturesRef.current;

    if (mode === 'night') {
      earthMeshRef.current.material.map = night || day;
      earthMeshRef.current.material.color = new THREE.Color(0xffffff);
      earthMeshRef.current.material.emissive = new THREE.Color(0xd4af37);
      earthMeshRef.current.material.emissiveIntensity = 0.35;
      earthMeshRef.current.material.emissiveMap = night || null;
      if (cloudsMeshRef.current) cloudsMeshRef.current.visible = false;
    } else {
      earthMeshRef.current.material.map = day;
      earthMeshRef.current.material.emissive = new THREE.Color(0x000000);
      earthMeshRef.current.material.emissiveIntensity = 0;
      if (cloudsMeshRef.current) {
        cloudsMeshRef.current.visible = true;
        cloudsMeshRef.current.material.opacity = (mode === 'weather') ? 0.8 : 0.42;
      }

      if (mode === 'satellite') {
        earthMeshRef.current.material.color = new THREE.Color(0x95c895); // Biosphere green tint
      } else if (mode === 'environmental') {
        earthMeshRef.current.material.color = new THREE.Color(0x8cd9ff); // Oceanic azure tint
      } else {
        earthMeshRef.current.material.color = new THREE.Color(0xffffff); // True photorealistic NASA colors
      }
    }
    earthMeshRef.current.material.needsUpdate = true;
  }, [mode]);

  // Render glowing markers on Earth surface
  useEffect(() => {
    if (!markersGroupRef.current) return;
    const group = markersGroupRef.current;

    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }

    // 1. Earthquake Markers (pulsing seismic rings)
    earthquakes.slice(0, 70).forEach((eq) => {
      const pos = latLonToVector3(eq.latitude, eq.longitude, 2.018);
      const radius = Math.max(0.025, (eq.magnitude / 10) * 0.1);

      // Core sphere
      const geo = new THREE.SphereGeometry(radius, 12, 12);
      const mat = new THREE.MeshBasicMaterial({
        color: eq.magnitude >= 6.0 ? '#ef4444' : eq.magnitude >= 4.5 ? '#f59e0b' : '#10b981'
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      mesh.userData = { type: 'earthquake', data: eq };
      group.add(mesh);

      // Expanding wave ring
      const ringGeo = new THREE.RingGeometry(radius * 1.2, radius * 2.2, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: eq.magnitude >= 6.0 ? '#ef4444' : eq.magnitude >= 4.5 ? '#f59e0b' : '#10b981',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      group.add(ring);
    });

    // 2. Global News Hotspots
    news.forEach((item) => {
      if (!item.coordinates) return;
      const pos = latLonToVector3(item.coordinates.latitude, item.coordinates.longitude, 2.025);
      const geo = new THREE.SphereGeometry(0.038, 12, 12);
      const mat = new THREE.MeshBasicMaterial({ color: '#10b981' });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      mesh.userData = { type: 'news', data: item };
      group.add(mesh);
    });
  }, [earthquakes, news, mode]);

  // Main Three.js Scene Setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 4.8;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Organic Celestial Starfield with warm and cold stars
    const starsGeometry = new THREE.BufferGeometry();
    const starCount = 2000;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 140;
      starPositions[i + 1] = (Math.random() - 0.5) * 140;
      starPositions[i + 2] = (Math.random() - 0.5) * 140 - 25;
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({ 
      color: 0xcde8ff, 
      size: 0.65, 
      transparent: true, 
      opacity: 0.75 
    });
    const starField = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starField);

    // Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);
    globeGroupRef.current = globeGroup;

    // Texture Loader
    const textureLoader = new THREE.TextureLoader();

    // 1. Real NASA Blue Marble Texture
    const dayTexture = textureLoader.load('/textures/earth_day.jpg', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      texturesRef.current.day = tex;
      if (earthMeshRef.current) {
        earthMeshRef.current.material.map = tex;
        earthMeshRef.current.material.needsUpdate = true;
      }
    });

    // 2. Real NASA Black Marble Night Lights Texture
    textureLoader.load('/textures/earth_night.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      texturesRef.current.night = tex;
    });

    // 3. Real NASA Clouds Texture
    const cloudsTexture = textureLoader.load('/textures/earth_clouds.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      texturesRef.current.clouds = tex;
    });

    // Earth Mesh (Radius 2, 64x64 segments)
    const earthGeometry = new THREE.SphereGeometry(2, 64, 64);
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: dayTexture,
      specular: new THREE.Color(0x224466), // Subtle water reflectivity
      shininess: 25,
      bumpScale: 0.05
    });
    const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial);
    globeGroup.add(earthMesh);
    earthMeshRef.current = earthMesh;

    // Real Clouds Layer (Radius 2.02)
    const cloudsGeometry = new THREE.SphereGeometry(2.022, 64, 64);
    const cloudsMaterial = new THREE.MeshLambertMaterial({
      map: cloudsTexture,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
    globeGroup.add(cloudsMesh);
    cloudsMeshRef.current = cloudsMesh;

    // Atmospheric Rayleigh Scattering Glow (Radius 2.16)
    const atmosphereGeometry = new THREE.SphereGeometry(2.16, 48, 48);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
          // Organic blue-green Rayleigh glow
          gl_FragColor = vec4(0.15, 0.75, 0.95, 1.0) * intensity * 0.95;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    globeGroup.add(atmosphereMesh);
    atmosphereMeshRef.current = atmosphereMesh;

    // Markers Group
    const markersGroup = new THREE.Group();
    globeGroup.add(markersGroup);
    markersGroupRef.current = markersGroup;

    // Natural Sunlight Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff6e6, 2.0); // Warm solar temperature
    sunLight.position.set(7, 3, 5);
    scene.add(sunLight);

    // Secondary subtle rim light
    const rimLight = new THREE.DirectionalLight(0x0ea5e9, 0.5);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    // Mouse & Touch Controls
    const onMouseDown = (e) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      globeGroup.rotation.y += deltaX * 0.005;
      globeGroup.rotation.x += deltaY * 0.005;

      globeGroup.rotation.x = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, globeGroup.rotation.x));
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    const onWheel = (e) => {
      e.preventDefault();
      camera.position.z = Math.max(2.6, Math.min(7.0, camera.position.z + e.deltaY * 0.003));
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    // Raycaster for clicking markers
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onClick = (e) => {
      const rect = dom.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(markersGroup.children, true);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hit.userData && onMarkerClick) {
          onMarkerClick(hit.userData);
        }
      }
    };
    dom.addEventListener('click', onClick);

    // Resize Handler
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      if (!isDraggingRef.current) {
        globeGroup.rotation.y += 0.001; // Gentle natural planetary rotation
      }

      // Smooth camera interpolation
      if (targetRotationRef.current.targetZ) {
        camera.position.z += (targetRotationRef.current.targetZ - camera.position.z) * 0.06;
      }

      // Real rotating cloud atmosphere
      if (cloudsMesh) {
        cloudsMesh.rotation.y += 0.0014;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animFrameIdRef.current);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      dom.removeEventListener('wheel', onWheel);
      dom.removeEventListener('click', onClick);
      window.removeEventListener('resize', handleResize);
      if (container && dom) container.removeChild(dom);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full select-none cursor-grab active:cursor-grabbing">
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
