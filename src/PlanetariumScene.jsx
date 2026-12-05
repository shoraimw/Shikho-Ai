import { useEffect, useRef } from "react";
import * as THREE from "three";

export const PLANETS = [
{
    id: "mercury",
    name: "Mercury",
    subtitle: "The swift, cratered world",
    type: "TERRESTRIAL PLANET",
    distance: "57.9 million km",
    year: "88 Earth days",
    color: "#c8b6a5",
    radius: 0.48,
    orbit: 2.15,
    speed: 0.34,
    phase: 0.2,
    texture: "craters",
    fact: "Mercury is the smallest planet in our Solar System. Its surface is covered with impact craters, and it completes an orbit around the Sun in just 88 Earth days.",
    mission: "Find out why Mercury has such extreme temperature changes."
  },
{
    id: "venus",
    name: "Venus",
    subtitle: "The cloud-covered world",
    type: "TERRESTRIAL PLANET",
    distance: "108.2 million km",
    year: "225 Earth days",
    color: "#e8c58e",
    radius: 0.62,
    orbit: 2.8,
    speed: 0.27,
    phase: 3.7,
    texture: "venus",
    fact: "Venus has a thick atmosphere rich in carbon dioxide. Its powerful greenhouse effect makes it the hottest planet in our Solar System.",
    mission: "Discover why Venus is hotter than Mercury."
  },
{
    id: "earth",
    name: "Earth",
    subtitle: "Our pale blue home",
    type: "TERRESTRIAL PLANET",
    distance: "149.6 million km",
    year: "365.25 days",
    color: "#54b9e9",
    radius: 0.72,
    orbit: 3.45,
    speed: 0.2,
    phase: 2.1,
    texture: "earth",
    fact: "Earth is the only world currently known to support life. Liquid water covers about 71% of its surface, and its atmosphere helps protect living things.",
    mission: "Explore how Earth's atmosphere and liquid water make life possible."
  },
{
    id: "mars",
    name: "Mars",
    subtitle: "The red planet",
    type: "TERRESTRIAL PLANET",
    distance: "227.9 million km",
    year: "687 Earth days",
    color: "#d97859",
    radius: 0.56,
    orbit: 4.05,
    speed: 0.16,
    phase: 1.15,
    texture: "mars",
    fact: "Mars is a cold desert world with a thin atmosphere. It has the largest volcano known in the Solar System, Olympus Mons.",
    mission: "Explore the clues that suggest water once flowed on Mars."
  },
{
    id: "jupiter",
    name: "Jupiter",
    subtitle: "King of the giant planets",
    type: "GAS GIANT",
    distance: "778.6 million km",
    year: "11.86 Earth years",
    color: "#d9a879",
    radius: 1.02,
    orbit: 4.85,
    speed: 0.105,
    phase: 4.05,
    texture: "bands",
    fact: "Jupiter is the largest planet in the Solar System. Its colourful cloud bands are driven by powerful atmospheric winds, and the Great Red Spot is a huge storm.",
    mission: "Spot the Great Red Spot and learn how giant storms form."
  },
{
    id: "saturn",
    name: "Saturn",
    subtitle: "The ringed wonder",
    type: "GAS GIANT",
    distance: "1.43 billion km",
    year: "29.45 Earth years",
    color: "#e6c18e",
    radius: 0.9,
    orbit: 6.25,
    speed: 0.068,
    phase: 5.45,
    texture: "saturn",
    fact: "Saturn's rings are made mostly of countless pieces of ice and rocky material. The planet is less dense than water, although it is far too large to float in an ocean.",
    mission: "Investigate what Saturn's rings are made of and how they stay in orbit."
  },
{
    id: "uranus",
    name: "Uranus",
    subtitle: "The tilted ice giant",
    type: "ICE GIANT",
    distance: "2.87 billion km",
    year: "84 Earth years",
    color: "#8ed8dc",
    radius: 0.78,
    orbit: 7.35,
    speed: 0.045,
    phase: 2.8,
    texture: "uranus",
    fact: "Uranus rotates on its side, giving it extreme seasons. Its blue-green color comes from methane in its atmosphere.",
    mission: "Find out what makes Uranus rotate so differently."
  },
{
    id: "neptune",
    name: "Neptune",
    subtitle: "The distant blue world",
    type: "ICE GIANT",
    distance: "4.5 billion km",
    year: "165 Earth years",
    color: "#527fe0",
    radius: 0.76,
    orbit: 8.45,
    speed: 0.032,
    phase: 5.1,
    texture: "neptune",
    fact: "Neptune is the most distant planet from the Sun. It has supersonic winds and a deep blue atmosphere.",
    mission: "Investigate how Neptune can have such powerful winds."
  }
];

function makePlanetTexture(kind) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  const palettes = {
    craters: ["#9d8e83", "#d0b9a2", "#6d625d", "#b9a89b"],
    earth: ["#125a9b", "#2d8eae", "#68aa72", "#c5b879"],
    bands: ["#b47d57", "#e3bd91", "#7e5748", "#d5a879"],
    saturn: ["#b88f5f", "#e6c99a", "#8f6d50", "#d5b27f"],
    venus: ["#b88d61", "#f0d6a3", "#9d7655", "#d9b783"],
    mars: ["#9b4936", "#d97859", "#6f3029", "#c77a5d"],
    uranus: ["#4d9fae", "#a2e3df", "#3e7f9a", "#82c9d0"],
    neptune: ["#244baf", "#527fe0", "#182f80", "#3e69c9"]
  };
  const colors = palettes[kind] || palettes.earth;
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, colors[1]);
  gradient.addColorStop(0.48, colors[0]);
  gradient.addColorStop(1, colors[2]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (kind === "bands" || kind === "saturn") {
    for (let i = 0; i < 22; i += 1) {
      const y = i * 19 - 5;
      const height = 5 + (i % 4) * 3;
      ctx.globalAlpha = 0.2 + (i % 3) * 0.08;
      ctx.fillStyle = colors[(i + 1) % colors.length];
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y - 12, 300, y + 15, 470, y + 3);
      ctx.bezierCurveTo(590, y - 6, 680, y + 8, 768, y - 2);
      ctx.lineTo(768, y + height);
      ctx.bezierCurveTo(580, y + height + 12, 320, y + height - 8, 0, y + height + 4);
      ctx.closePath();
      ctx.fill();
    }
    if (kind === "bands") {
      ctx.globalAlpha = 0.58;
      ctx.fillStyle = "#9e4f3c";
      ctx.beginPath();
      ctx.ellipse(500, 190, 52, 24, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.25;
      ctx.strokeStyle = "#f3d6b2";
      ctx.lineWidth = 5;
      ctx.stroke();
    }
  }

  if (kind === "earth") {
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = "#78ad70";
    const land = [
      [180, 110, 95, 52, -0.3], [260, 210, 46, 84, 0.35],
      [425, 112, 110, 58, 0.1], [515, 245, 72, 39, -0.4],
      [640, 105, 55, 34, 0.5]
    ];
    land.forEach(([x, y, rx, ry, rotation]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    ctx.globalAlpha = 0.24;
    ctx.fillStyle = "#e4f4f8";
    for (let i = 0; i < 8; i += 1) {
      ctx.beginPath();
      ctx.ellipse(80 + i * 85, 35 + (i % 3) * 130, 38, 7, -0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (kind === "craters") {
    for (let i = 0; i < 46; i += 1) {
      const x = (Math.sin(i * 17.13) * 0.5 + 0.5) * canvas.width;
      const y = (Math.cos(i * 8.71) * 0.5 + 0.5) * canvas.height;
      const radius = 4 + (i % 7) * 3;
      ctx.globalAlpha = 0.2 + (i % 4) * 0.06;
      ctx.fillStyle = "#403c3a";
      ctx.beginPath();
      ctx.ellipse(x, y, radius * 1.35, radius, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.22;
      ctx.strokeStyle = "#f0d7bd";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const glow = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  glow.addColorStop(0, "rgba(255,244,205,0.95)");
  glow.addColorStop(0.22, "rgba(255,188,102,0.48)");
  glow.addColorStop(0.62, "rgba(255,142,68,0.12)");
  glow.addColorStop(1, "rgba(255,142,68,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

function addStars(scene, count = 1300) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 34;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 28;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0xdde7ff,
    size: 0.035,
    transparent: true,
    opacity: 0.72,
    sizeAttenuation: true
  });
  const stars = new THREE.Points(geometry, material);
  scene.add(stars);
  return stars;
}

function addOrbit(scene, radius) {
  const points = [];
  for (let i = 0; i < 72; i += 1) {
    const angle = (i / 72) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color: 0x8d9de4,
    transparent: true,
    opacity: 0.22
  });
  const orbit = new THREE.LineLoop(geometry, material);
  scene.add(orbit);
}

export default function PlanetariumScene({
  compact = false,
  selectedPlanet = "earth",
  onSelect = () => {},
  speed = 1,
  paused = false,
  onPortalSelect = () => {}
}) {
  const mountRef = useRef(null);
  const selectedRef = useRef(selectedPlanet);
  const onSelectRef = useRef(onSelect);
  const speedRef = useRef(speed);
  const pausedRef = useRef(paused);
  const onPortalSelectRef = useRef(onPortalSelect);

  useEffect(() => { selectedRef.current = selectedPlanet; }, [selectedPlanet]);
  useEffect(() => { onSelectRef.current = onSelect; }, [onSelect]);
  useEffect(() => { speedRef.current = speed; }, [speed]);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => { onPortalSelectRef.current = onPortalSelect; }, [onPortalSelect]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let width = mount.clientWidth || (compact ? 220 : 720);
    let height = mount.clientHeight || (compact ? 220 : 380);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(compact ? 42 : 43, width / height, 0.1, 100);
    camera.position.set(0, compact ? 0.2 : 9.0, compact ? 4.8 : 15.8);
    camera.lookAt(0, 0, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power"
      });
    } catch {
      mount.classList.add("webgl-unavailable");
      return () => mount.classList.remove("webgl-unavailable");
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = "planetarium-canvas";
    renderer.domElement.setAttribute("aria-label", compact ? "Three dimensional planet preview" : "Interactive three dimensional planetary system");
    renderer.domElement.style.pointerEvents = compact ? "none" : "auto";
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0x9ebcff, 0x11152b, 1.45));
    const keyLight = new THREE.DirectionalLight(0xffffff, compact ? 2.2 : 2.8);
    keyLight.position.set(-5, 7, 8);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x668cff, 24, 25);
    rimLight.position.set(4, -2, -5);
    scene.add(rimLight);
    addStars(scene, compact ? 120 : 520);

    const planetMeshes = [];
    const planetNodes = [];
    let compactPlanet = null;
    let compactMoon = null;

    if (compact) {
      const earthTexture = makePlanetTexture("earth");
      const earthMaterial = new THREE.MeshStandardMaterial({
        map: earthTexture,
        roughness: 0.9,
        metalness: 0.02,
        emissive: new THREE.Color(0x102b52),
        emissiveIntensity: 0.18
      });
      compactPlanet = new THREE.Mesh(new THREE.SphereGeometry(1.12, 28, 28), earthMaterial);
      scene.add(compactPlanet);

      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.18, 24, 24),
        new THREE.MeshBasicMaterial({
          color: 0x73d8ff,
          transparent: true,
          opacity: 0.12,
          side: THREE.BackSide
        })
      );
      scene.add(atmosphere);

      compactMoon = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0xc8d1df, roughness: 1 })
      );
      scene.add(compactMoon);
    } else {
      const sun = new THREE.Mesh(
        new THREE.SphereGeometry(0.82, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xffc16f })
      );
      scene.add(sun);
      const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: makeGlowTexture(),
        color: 0xffb96d,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      sunGlow.scale.set(4.2, 4.2, 1);
      scene.add(sunGlow);
      const sunLight = new THREE.PointLight(0xffc27c, 170, 28, 1.7);
      scene.add(sunLight);

      PLANETS.forEach((planet) => {
        addOrbit(scene, planet.orbit * 1.12);
        const group = new THREE.Group();
        const material = new THREE.MeshStandardMaterial({
          map: makePlanetTexture(planet.texture),
          color: 0xffffff,
          roughness: 0.86,
          metalness: 0.015,
          emissive: new THREE.Color(0x000000),
          emissiveIntensity: 0.08
        });
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(planet.radius * 1.4, 28, 28),
          material
        );
        mesh.userData.planetId = planet.id;
        group.add(mesh);
        if (planet.id === "saturn") {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(planet.radius * 1.55, planet.radius * 2.35, 48),
            new THREE.MeshStandardMaterial({
              color: 0xcdb58f,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.78,
              roughness: 1
            })
          );
          ring.rotation.x = Math.PI / 2.45;
          ring.rotation.y = 0.18;
          group.add(ring);
        }
        scene.add(group);
        planetMeshes.push(mesh);
        planetNodes.push({ planet, group, mesh });
      });
    }

    const portalLayer = document.createElement("div");
    portalLayer.className = "planet-portal-layer";
    portalLayer.setAttribute("aria-label", "Learning destinations attached to each planet");
    const portalButtons = new Map();
    const portalLabels = {
      mercury: "Physics",
      venus: "Chemistry",
      earth: "Biology",
      mars: "Quiz Galaxy",
      jupiter: "Math Arena",
      saturn: "Memory Garden",
      uranus: "Alo Mentor",
      neptune: "English"
    };
    if (!compact) {
      Object.entries(portalLabels).forEach(([id, label], index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "planet-world-button";
        button.textContent = label;
        button.dataset.planet = id;
        button.setAttribute("aria-label", "Open " + label + " learning world");
        button.addEventListener("click", () => onPortalSelectRef.current?.(id));
        portalLayer.appendChild(button);
        portalButtons.set(id, button);
      });
      mount.appendChild(portalLayer);
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    function getHit(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObjects(planetMeshes, false)[0];
    }
    function handlePointerDown(event) {
      if (compact) return;
      const hit = getHit(event);
      const id = hit?.object?.userData?.planetId;
      if (id) onSelectRef.current?.(id);
    }
    function handlePointerMove(event) {
      if (compact) return;
      renderer.domElement.style.cursor = getHit(event) ? "pointer" : "grab";
    }
    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointermove", handlePointerMove);

    const clock = new THREE.Clock();
    let simulationTime = 0;
    let frameId = 0;
    function animate() {
      const delta = Math.min(clock.getDelta(), 0.05);
      if (!pausedRef.current) {
        simulationTime += delta;
        if (compactPlanet) {
          compactPlanet.rotation.y += delta * 0.22;
          if (compactMoon) {
            compactMoon.position.set(Math.cos(simulationTime * 0.62) * 1.72, Math.sin(simulationTime * 0.62) * 0.24, Math.sin(simulationTime * 0.62) * 0.72);
          }
        }
        planetNodes.forEach(({ planet, group, mesh }) => {
          const angle = planet.phase + simulationTime * planet.speed * speedRef.current;
          group.position.set(
            Math.cos(angle) * planet.orbit * 1.12,
            Math.sin(angle * 0.55) * 0.12,
            Math.sin(angle) * planet.orbit * 1.12
          );
          mesh.rotation.y += delta * (planet.id === "jupiter" ? 0.24 : 0.38);
        });
      }
      if (!compact && portalButtons.size) {
        const width = mount.clientWidth || 1;
        const height = mount.clientHeight || 1;
        const projected = planetNodes.map(({ planet, group }) => {
          const point = group.position.clone().project(camera);
          return { id: planet.id, x: (point.x * 0.5 + 0.5) * width, y: (-point.y * 0.5 + 0.5) * height };
        });
        const placed = [];
        const candidates = [{ x: 0, y: -54 }];
        [42, 76, 110, 144, 178, 212].forEach((radius, ring) => {
          for (let i = 0; i < 20; i += 1) {
            const angle = (i / 20) * Math.PI * 2 + ring * 0.23;
            candidates.push({ x: Math.cos(angle) * radius, y: Math.sin(angle) * radius });
          }
        });
        projected.forEach((point) => {
          const button = portalButtons.get(point.id);
          const w = button.offsetWidth || 100;
          const h = button.offsetHeight || 30;
          let best = null;
          let bestScore = Infinity;
          candidates.forEach((offset) => {
            const x = point.x + offset.x;
            const y = point.y + offset.y;
            const overflow = Math.max(0, w / 2 + 5 - x) +
              Math.max(0, x + w / 2 - (width - 5)) +
              Math.max(0, h / 2 + 5 - y) +
              Math.max(0, y + h / 2 - (height - 5));
            if (overflow > 0) return;
            const collision = placed.reduce((sum, other) => {
              const overlapX = Math.max(0, (w + other.w) / 2 + 9 - Math.abs(x - other.x));
              const overlapY = Math.max(0, (h + other.h) / 2 + 8 - Math.abs(y - other.y));
              return sum + overlapX * overlapY;
            }, 0);
            const score = collision * 100000 + Math.hypot(offset.x, offset.y);
            if (score < bestScore) { bestScore = score; best = { x, y }; }
          });
          if (!best) {
            const index = placed.length;
            best = { x: width * (index % 2 ? 0.75 : 0.25), y: 22 + Math.floor(index / 2) * 38 };
          }
          placed.push({ id: point.id, button, w, h, ...best });
        });
        placed.forEach((item) => {
          item.button.style.transform = "translate(" + (item.x - item.w / 2) + "px," + (item.y - item.h / 2) + "px)";
          item.button.classList.toggle("is-selected", selectedRef.current === item.id);
        });
      }
      planetNodes.forEach(({ planet, mesh }) => {
        const active = selectedRef.current === planet.id;
        mesh.material.emissive.set(active ? 0x253f78 : 0x000000);
        mesh.material.emissiveIntensity = active ? 0.36 : 0.06;
      });
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    }
    animate();

    const resize = () => {
      const nextWidth = mount.clientWidth || width;
      const nextHeight = mount.clientHeight || height;
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    observer?.observe(mount);
    window.addEventListener("resize", resize);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      portalButtons.forEach((button) => button.removeEventListener("click", () => {}));
      if (portalLayer.parentNode === mount) mount.removeChild(portalLayer);
      window.cancelAnimationFrame(frameId);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            Object.values(material).forEach((value) => {
              if (value && value.isTexture) value.dispose();
            });
            material.dispose();
          });
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [compact]);

  return <div
    ref={mountRef}
    className={"planetarium-renderer" + (compact ? " compact" : "")}
    aria-label={compact ? "Rotating 3D Earth" : "Interactive 3D Solar System"}
  />;
}
