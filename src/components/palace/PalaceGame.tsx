import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Trophy, Award, BookOpen, Shield, Cpu, Sparkles, Terminal,
  Map, Layout, ChevronLeft, ChevronRight, MessageSquare, Send, Mail, Phone, MapPin,
  Linkedin, Github, ExternalLink, HelpCircle, Compass, CircleCheck, Play, ArrowUp, RefreshCw,
  X
} from "lucide-react";
import { RESUME } from "../../data";

const ROOMS_CONFIG = [
  { num: 1, id: "ENTRANCE", name: "Grand Entrance Hall", center: { x: 0, z: -30 } },
  { num: 2, id: "LIBRARY", name: "Education Library", center: { x: 0, z: -57 } },
  { num: 3, id: "ARCHIVE", name: "Experience Hall", center: { x: 30, z: 0 } },
  { num: 4, id: "PUBLICATIONS", name: "Publications Wing", center: { x: 30, z: 24 } },
  { num: 5, id: "SKILLS", name: "Skills Chamber", center: { x: 0, z: 30 } },
  { num: 6, id: "GALLERY", name: "Projects Hall", center: { x: -30, z: 0 } },
  { num: 7, id: "HONORS", name: "Achievements Hall", center: { x: -30, z: 24 } },
  { num: 8, id: "CONTACT", name: "Contact Chamber", center: { x: 0, z: -74 } },
  { num: 9, id: "REFLECTION", name: "Reflection Sanctuary", center: { x: 0, z: -92 } }
];

const ROOM_TITLES: Record<string, string> = {
  ENTRANCE: "The Grand Entrance Hall",
  LIBRARY: "The Education Library",
  ARCHIVE: "The Experience Hall",
  PUBLICATIONS: "The Publications Wing",
  SKILLS: "The Skills Chamber",
  GALLERY: "The Projects Hall",
  HONORS: "The Achievements Hall",
  CONTACT: "The Contact Chamber",
  REFLECTION: "The Reflection Sanctuary"
};

const ROOM_TAGLINES: Record<string, string> = {
  ENTRANCE: "Sanctuary of the system craftsman. Embark on a fully interactive 3D spatial tour.",
  LIBRARY: "Classical mahogany study preservation keeping scholarly certification and core curriculum.",
  ARCHIVE: "Dossiers archiving industrial service, R&D cyber intelligence, and ML selections.",
  PUBLICATIONS: "A collection of research monographs, including automated paddy field segmentation and enterprise Windows security monitor manuscripts.",
  SKILLS: "An octagon mapping of technical core disciplines, frameworks, and programming lexicons.",
  GALLERY: "An elegant gallery exhibiting high-performance computing and applied AI projects.",
  HONORS: "Glass showcases presenting competitive ranks and hackathon laurels verified under spotlights.",
  CONTACT: "Interact with the writing desk to post an electronic ledger or retrieve social seals.",
  REFLECTION: "No ceiling. An open rooftop garden under a field of stars for quiet conceptual design."
};

const getRoomTitle = (id: string) => ROOM_TITLES[id] ?? "The Memory Palace";
const getRoomTagline = (id: string) => ROOM_TAGLINES[id] ?? "Welcome to the interactive digital repository.";

interface PalaceGameProps {
  currentRoom: number;
  onRoomChange: (roomIndex: number) => void;
}

export const PalaceGame: React.FC<PalaceGameProps> = ({ currentRoom, onRoomChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Game states exposed to HUD
  const [avatarRoom, setAvatarRoom] = useState<string>("ENTRANCE");
  const [panelOpen, setPanelOpen] = useState<boolean>(true);
  const [manualOpen, setManualOpen] = useState<boolean>(true);
  const [oracleOpen, setOracleOpen] = useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [panelWidth, setPanelWidth] = useState<number>(480);
  const [isResizing, setIsResizing] = useState<boolean>(false);

  const startResizing = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth >= 320 && newWidth <= 850) {
        setPanelWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing]);

  const [oracleInput, setOracleInput] = useState<string>("");
  const [oracleReply, setOracleReply] = useState<string>(
    "Welcome, traveler. I am the Oracle of the Palace. Ask me anything about Prranith's engineering milestones during your walk!"
  );
  const [displayedOracleReply, setDisplayedOracleReply] = useState<string>(
    "Welcome, traveler. I am the Oracle of the Palace. Ask me anything about Prranith's engineering milestones during your walk!"
  );
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const typewriterIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const triggerTypewriter = (fullText: string) => {
    setIsTyping(true);
    setDisplayedOracleReply("");
    const words = fullText.split(" ");
    let i = 0;
    let currentText = "";

    if (typewriterIntervalRef.current) {
      clearInterval(typewriterIntervalRef.current);
    }

    typewriterIntervalRef.current = setInterval(() => {
      if (i < words.length) {
        currentText += (i === 0 ? "" : " ") + words[i];
        setDisplayedOracleReply(currentText);
        i++;
      } else {
        setIsTyping(false);
        if (typewriterIntervalRef.current) {
          clearInterval(typewriterIntervalRef.current);
        }
      }
    }, 45);
  };
  const [isOracleLoading, setIsOracleLoading] = useState<boolean>(false);
  const [teleportMsg, setTeleportMsg] = useState<string | null>(null);

  // References for game loop communication
  const playerPosRef = useRef<{ x: number; z: number }>({ x: 0, z: -28 });
  const playerRotRef = useRef<number>(0);
  const teleportFnRef = useRef<((room: string) => void) | null>(null);

  const onRoomChangeRef = useRef(onRoomChange);
  const avatarRoomRef = useRef(avatarRoom);

  useEffect(() => {
    onRoomChangeRef.current = onRoomChange;
  }, [onRoomChange]);

  useEffect(() => {
    avatarRoomRef.current = avatarRoom;
  }, [avatarRoom]);

  // Contact form state
  const [mailForm, setMailForm] = useState({ name: "", email: "", msg: "" });
  const [formSent, setFormSent] = useState(false);

  // Teleport helper
  const triggerTeleport = (roomId: string) => {
    if (teleportFnRef.current) {
      teleportFnRef.current(roomId);
      setTeleportMsg(`Teleporting to ${getRoomTitle(roomId)}...`);
      setTimeout(() => setTeleportMsg(null), 2000);
    }
  };

  // Oracle Send message
  const handleOracleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!oracleInput.trim() || isOracleLoading) return;

    const userMessage = oracleInput.trim();
    setOracleInput("");
    setIsOracleLoading(true);

    try {
      const response = await fetch("/api/guide/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, room: avatarRoom })
      });
      const data = await response.json();
      if (data.reply) {
        setOracleReply(data.reply);
        triggerTypewriter(data.reply);
      } else {
        const fallback = "The celestial signal disrupted. Rest assured, Prranith Swargam is a verified LeetCode Guardian (Top 1.02%) and was selected for the Amazon ML School!";
        setOracleReply(fallback);
        triggerTypewriter(fallback);
      }
    } catch (err) {
      const fallback = "The celestial signal disrupted. Rest assured, Prranith Swargam is a verified LeetCode Guardian (Top 1.02%) and was selected for the Amazon ML School!";
      setOracleReply(fallback);
      triggerTypewriter(fallback);
    } finally {
      setIsOracleLoading(false);
    }
  };

  // Contact submit
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mailForm.name || !mailForm.email || !mailForm.msg) return;

    setFormSent(true);

    try {
      await fetch("https://formsubmit.co/ajax/swargamprranith1@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Name: mailForm.name,
          Email: mailForm.email,
          Message: mailForm.msg
        })
      });
    } catch (err) {
      console.error("Direct email dispatch failed:", err);
    } finally {
      setTimeout(() => {
        setMailForm({ name: "", email: "", msg: "" });
        setFormSent(false);
      }, 4500);
    }
  };

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // --- THREE.JS SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0705);
    scene.fog = new THREE.FogExp2(0x0a0705, 0.04);

    // Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: false,
      powerPreference: "high-performance",
      alpha: false,
      stencil: false,
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
    renderer.shadowMap.enabled = false;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;

    // Global Lights
    const ambientLight = new THREE.AmbientLight(0xfff5eb, 0.45);
    scene.add(ambientLight);

    // High-end museum style overhead dome light
    const hemiLight = new THREE.HemisphereLight(0xfff8ee, 0x1d1a18, 1.45);
    hemiLight.position.set(0, 50, 0);
    scene.add(hemiLight);

    // Warm main sun/skylight to outline columns and pedestals beautifully
    const dirLight1 = new THREE.DirectionalLight(0xfaf3e0, 1.25);
    dirLight1.position.set(20, 35, -25);
    scene.add(dirLight1);

    // Subtle counter-accent fill light to balance shadow depths under arches
    const dirLight2 = new THREE.DirectionalLight(0xb18c72, 0.45);
    dirLight2.position.set(-20, 25, 25);
    scene.add(dirLight2);

    // Cosmic Spinning Starfield Background
    const starCount = 100;
    const starGeo = new THREE.BufferGeometry();
    const starCoords = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 100 + Math.random() * 40;
      starCoords[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starCoords[i * 3 + 1] = Math.abs(r * Math.sin(phi) * Math.sin(theta)) + 12; // always above horizon
      starCoords[i * 3 + 2] = r * Math.cos(phi) - 30; // offset center towards map center focus
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starCoords, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xfaf3e0,
      size: 0.55,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // Materials Palette
    const MATERIALS = {
      stoneFloor: new THREE.MeshLambertMaterial({ color: 0x1c140e }),
      marbleFloor: new THREE.MeshLambertMaterial({ color: 0xeae2cb }),
      stoneWall: new THREE.MeshLambertMaterial({ color: 0x221a14 }),
      wallDark: new THREE.MeshLambertMaterial({ color: 0x140e0a }),
      goldTrim: new THREE.MeshPhongMaterial({ color: 0xc9a84c, shininess: 45, emissive: 0x422b0a, emissiveIntensity: 0.08 }),
      darkWood: new THREE.MeshLambertMaterial({ color: 0x221308 }),
      plaqueCore: new THREE.MeshLambertMaterial({ color: 0x070503 }),
      velvetCrimson: new THREE.MeshLambertMaterial({ color: 0x7a1f1f }),
      glassCase: new THREE.MeshBasicMaterial({ color: 0xf2ead8, transparent: true, opacity: 0.35 }),
      emissiveFlame: new THREE.MeshBasicMaterial({ color: 0xff6600 }),
    };

    // Keep active ambient animation hooks
    const rotatingObjects: THREE.Object3D[] = [];
    const flickerLights: Array<{ light: THREE.PointLight; seed: number }> = [];
    const dustParticles: Array<{ mesh: THREE.Mesh; seed: number; startY: number; maxY: number }> = [];

    // Room construction values
    const WALKABLE_ZONES = [
      { minX: -10, maxX: 10, minZ: -40, maxZ: -20, id: "ENTRANCE" },
      { minX: -2, maxX: 2, minZ: -20, maxZ: -12, id: "CORR_ENTRANCE" },
      { minX: -12, maxX: 12, minZ: -12, maxZ: 12, id: "CENTRAL" },
      { minX: -28, maxX: -12, minZ: -2, maxZ: 2, id: "CORR_GALLERY" },
      { minX: -38, maxX: -18, minZ: -10, maxZ: 10, id: "GALLERY" },
      { minX: -30, maxX: -26, minZ: 5, maxZ: 17, id: "CORR_HONORS" },
      { minX: -37, maxX: -19, minZ: 13, maxZ: 31, id: "HONORS" },
      { minX: -2, maxX: 2, minZ: 7, maxZ: 23, id: "CORR_SKILLS" },
      { minX: -10, maxX: 10, minZ: 18, maxZ: 38, id: "SKILLS" },
      { minX: 12, maxX: 28, minZ: -2, maxZ: 2, id: "CORR_ARCHIVE" },
      { minX: 18, maxX: 38, minZ: -10, maxZ: 10, id: "ARCHIVE" },
      { minX: 26, maxX: 30, minZ: 5, maxZ: 17, id: "CORR_PUBLICATIONS" },
      { minX: 19, maxX: 37, minZ: 13, maxZ: 31, id: "PUBLICATIONS" },
      { minX: -2, maxX: 2, minZ: -45, maxZ: -39, id: "CORR_LIBRARY" },
      { minX: -10, maxX: 10, minZ: -65, maxZ: -45, id: "LIBRARY" },
      { minX: -2, maxX: 2, minZ: -69, maxZ: -59, id: "CORR_CONTACT" },
      { minX: -9, maxX: 9, minZ: -81, maxZ: -63, id: "CONTACT" },
      { minX: -2, maxX: 2, minZ: -83, maxZ: -80, id: "CORR_REFLECT" },
      { minX: -8, maxX: 8, minZ: -98, maxZ: -82, id: "REFLECTION" }
    ];

    // Helper to test if a spot is collision-free (portal-aware boundary detection)
    const checkCollision = (x: number, z: number): boolean => {
      const radius = 0.45; // player physical radius (slightly larger for strict boundary keeping)

      // 1. Find all zones that contain (x, z)
      const containingZones = WALKABLE_ZONES.filter(zone =>
        x >= zone.minX && x <= zone.maxX &&
        z >= zone.minZ && z <= zone.maxZ
      );

      // If (x, z) is not inside any walkable box, it's definitely a collision
      if (containingZones.length === 0) {
        return true;
      }

      // 2. Check containing zones for solid wall clearance. 
      // A wall on an edge is SOLID if there is no other walkable box that covers the transition point.
      for (const zone of containingZones) {
        let hitSolidWall = false;

        // Check West Wall (minX)
        if (x < zone.minX + radius) {
          const isTransitionOpen = WALKABLE_ZONES.some(other =>
            other !== zone &&
            zone.minX >= other.minX && zone.minX <= other.maxX &&
            z >= other.minZ && z <= other.maxZ
          );
          if (!isTransitionOpen) {
            hitSolidWall = true;
          }
        }

        // Check East Wall (maxX)
        if (!hitSolidWall && x > zone.maxX - radius) {
          const isTransitionOpen = WALKABLE_ZONES.some(other =>
            other !== zone &&
            zone.maxX >= other.minX && zone.maxX <= other.maxX &&
            z >= other.minZ && z <= other.maxZ
          );
          if (!isTransitionOpen) {
            hitSolidWall = true;
          }
        }

        // Check North Wall (minZ)
        if (!hitSolidWall && z < zone.minZ + radius) {
          const isTransitionOpen = WALKABLE_ZONES.some(other =>
            other !== zone &&
            x >= other.minX && x <= other.maxX &&
            zone.minZ >= other.minZ && zone.minZ <= other.maxZ
          );
          if (!isTransitionOpen) {
            hitSolidWall = true;
          }
        }

        // Check South Wall (maxZ)
        if (!hitSolidWall && z > zone.maxZ - radius) {
          const isTransitionOpen = WALKABLE_ZONES.some(other =>
            other !== zone &&
            x >= other.minX && x <= other.maxX &&
            zone.maxZ >= other.minZ && zone.maxZ <= other.maxZ
          );
          if (!isTransitionOpen) {
            hitSolidWall = true;
          }
        }

        // CRITICAL BUG FIX: If the player hits a solid wall in ANY of the containing zones, they collide!
        if (hitSolidWall) {
          return true; // Hit a solid outer wall boundary
        }
      }

      return false; // NO collision in any zone, fully walkable!
    };

    // Helper to build modular walls taking door gaps into account
    function createWallWithOpenings(
      group: THREE.Group,
      startVal: number,
      endVal: number,
      coordVal: number,
      axis: "x" | "z",
      gaps: { min: number; max: number }[]
    ) {
      // Sort gaps
      const sortedGaps = [...gaps].sort((a, b) => a.min - b.min);
      let currentVal = startVal;
      const wallH = 6;
      const wallT = 0.3;

      for (const gap of sortedGaps) {
        if (gap.min > currentVal) {
          const length = gap.min - currentVal;
          const center = currentVal + length / 2;

          let wallGeo: THREE.BoxGeometry;
          if (axis === "z") {
            wallGeo = new THREE.BoxGeometry(wallT, wallH, length);
          } else {
            wallGeo = new THREE.BoxGeometry(length, wallH, wallT);
          }

          const wallMesh = new THREE.Mesh(wallGeo, MATERIALS.stoneWall);
          if (axis === "z") {
            wallMesh.position.set(coordVal, wallH / 2, center);
          } else {
            wallMesh.position.set(center, wallH / 2, coordVal);
          }
          wallMesh.receiveShadow = true;
          wallMesh.castShadow = true;
          group.add(wallMesh);
        }
        currentVal = gap.max;
      }

      if (endVal > currentVal) {
        const length = endVal - currentVal;
        const center = currentVal + length / 2;

        let wallGeo: THREE.BoxGeometry;
        if (axis === "z") {
          wallGeo = new THREE.BoxGeometry(wallT, wallH, length);
        } else {
          wallGeo = new THREE.BoxGeometry(length, wallH, wallT);
        }

        const wallMesh = new THREE.Mesh(wallGeo, MATERIALS.stoneWall);
        if (axis === "z") {
          wallMesh.position.set(coordVal, wallH / 2, center);
        } else {
          wallMesh.position.set(center, wallH / 2, coordVal);
        }
        wallMesh.receiveShadow = true;
        wallMesh.castShadow = true;
        group.add(wallMesh);
      }
    }

    // Builder function for chambers
    function buildPalaceRoom(
      cx: number,
      cz: number,
      w: number,
      d: number,
      id: string,
      gapsConfig: {
        north?: { min: number; max: number }[];
        south?: { min: number; max: number }[];
        east?: { min: number; max: number }[];
        west?: { min: number; max: number }[];
      },
      decorFn?: (group: THREE.Group) => void,
      lightColor = 0xe8922a
    ) {
      const hw = w / 2;
      const hd = d / 2;
      const wallH = 6;
      const group = new THREE.Group();
      group.name = `ROOM_${id}`;

      // Floor Setup (Intricate Checkerboard Tile Floor for Chambers with Gold-Veined Marble)
      if (!id.startsWith("CORR_")) {
        const canvas = document.createElement("canvas");
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          // Dark stone base tiles
          ctx.fillStyle = "#1c140e";
          ctx.fillRect(0, 0, 512, 512);

          // Light cream marble tiles (alternate squares)
          ctx.fillStyle = "#eae2cb";
          ctx.fillRect(0, 0, 256, 256);
          ctx.fillRect(256, 256, 256, 256);

          // Artistic marble veins (subtle golden-grey veins inside the cream marble tiles)
          ctx.strokeStyle = "rgba(139, 115, 85, 0.18)";
          ctx.lineWidth = 2.5;
          ctx.lineCap = "round";

          // Veins in top-left tile
          ctx.beginPath();
          ctx.moveTo(30, 40);
          ctx.quadraticCurveTo(90, 60, 110, 130);
          ctx.moveTo(140, 30);
          ctx.quadraticCurveTo(80, 110, 30, 160);
          ctx.stroke();

          // Veins in bottom-right tile
          ctx.beginPath();
          ctx.moveTo(286, 296);
          ctx.quadraticCurveTo(346, 316, 366, 386);
          ctx.moveTo(396, 286);
          ctx.quadraticCurveTo(336, 366, 286, 416);
          ctx.stroke();

          // Dark grout outline borders
          ctx.strokeStyle = "#0d0906";
          ctx.lineWidth = 10;
          ctx.strokeRect(0, 0, 512, 512);
          ctx.beginPath();
          ctx.moveTo(256, 0); ctx.lineTo(256, 512);
          ctx.moveTo(0, 256); ctx.lineTo(512, 256);
          ctx.stroke();

          // Majestic gold frame inlay surrounding each tile
          ctx.strokeStyle = "#c9a84c";
          ctx.lineWidth = 2.5;
          ctx.strokeRect(4, 4, 504, 504);
          ctx.beginPath();
          ctx.moveTo(256, 4); ctx.lineTo(256, 508);
          ctx.moveTo(4, 256); ctx.lineTo(508, 256);
          ctx.stroke();
        }

        const tileTexture = new THREE.CanvasTexture(canvas);
        tileTexture.wrapS = THREE.RepeatWrapping;
        tileTexture.wrapT = THREE.RepeatWrapping;

        // Each canvas represents a 2x2 grid of tiles. Each tile is 2 world units, so the full loop represents 4x4 units.
        tileTexture.repeat.set(w / 4, d / 4);

        const floorMat = new THREE.MeshLambertMaterial({
          map: tileTexture
        });

        const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.2, d), floorMat);
        floor.position.set(0, -0.1, 0);
        floor.receiveShadow = true;
        group.add(floor);
      } else {
        const floorMat = MATERIALS.stoneFloor;
        const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.2, d), floorMat);
        floor.position.set(0, -0.1, 0);
        floor.receiveShadow = true;
        group.add(floor);

        // Standard Corridor Red Royal Carpet Runner down the center of the path
        const isRunX = w > d;
        const rugW = isRunX ? w : 1.25;
        const rugD = isRunX ? 1.25 : d;
        const corrRug = new THREE.Mesh(
          new THREE.BoxGeometry(rugW, 0.045, rugD),
          MATERIALS.velvetCrimson
        );
        corrRug.position.set(0, 0.022, 0);
        corrRug.receiveShadow = true;
        group.add(corrRug);

        // Gold trim runner frame flanking the red carpet
        const corrRugTrim = new THREE.Mesh(
          new THREE.BoxGeometry(isRunX ? w : 1.32, 0.03, isRunX ? 1.32 : d),
          MATERIALS.goldTrim
        );
        corrRugTrim.position.set(0, 0.015, 0);
        group.add(corrRugTrim);
      }

      // Royal Carpet Layer in middle of key chambers
      if (!id.startsWith("CORR_") && id !== "REFLECTION") {
        const rugW = w - 4.5;
        const rugD = d - 4.5;
        if (rugW > 2 && rugD > 2) {
          const rug = new THREE.Mesh(
            new THREE.BoxGeometry(rugW, 0.06, rugD),
            MATERIALS.velvetCrimson
          );
          rug.position.set(0, 0.03, 0);
          rug.receiveShadow = true;
          group.add(rug);

          // Carpet gold border frame
          const rugBorder = new THREE.Mesh(
            new THREE.BoxGeometry(rugW + 0.12, 0.045, rugD + 0.12),
            MATERIALS.goldTrim
          );
          rugBorder.position.set(0, 0.02, 0);
          group.add(rugBorder);
        }
      }

      // Gold Perimeter Lines
      const borderGeo = new THREE.BoxGeometry(w + 0.05, 0.1, d + 0.05);
      const edg = new THREE.EdgesGeometry(borderGeo);
      const lineMesh = new THREE.LineSegments(edg, new THREE.LineBasicMaterial({ color: 0xc9a84c }));
      lineMesh.position.set(0, -0.05, 0);
      group.add(lineMesh);

      // Ceiling Setup (No ceiling in Reflection room)
      if (id !== "REFLECTION") {
        const ceiling = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.15, d + 0.1), MATERIALS.wallDark);
        ceiling.position.set(0, wallH, 0);
        group.add(ceiling);
      }

      // Re-map localized boundaries based on room coordinates and offset
      // North Wall (Z = -hd)
      createWallWithOpenings(group, -hw, hw, -hd, "x", gapsConfig.north || []);
      // South Wall (Z = hd)
      createWallWithOpenings(group, -hw, hw, hd, "x", gapsConfig.south || []);
      // West Wall (X = -hw)
      createWallWithOpenings(group, -hd, hd, -hw, "z", gapsConfig.west || []);
      // East Wall (X = hw)
      createWallWithOpenings(group, -hd, hd, hw, "z", gapsConfig.east || []);

      // Gold crown trim near ceiling
      const trimGeo = new THREE.BoxGeometry(w + 0.3, 0.15, 0.15);
      const trimNorth = new THREE.Mesh(trimGeo, MATERIALS.goldTrim);
      trimNorth.position.set(0, wallH - 0.2, -hd);
      group.add(trimNorth);

      const trimSouth = trimNorth.clone();
      trimSouth.position.z = hd;
      group.add(trimSouth);

      // Create candle sconces with animated flames
      const createWallSconce = () => {
        const sconceGroup = new THREE.Group();

        // back plate
        const plate = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.4, 0.15),
          MATERIALS.goldTrim
        );
        sconceGroup.add(plate);

        // arm bracket
        const arm = new THREE.Mesh(
          new THREE.CylinderGeometry(0.024, 0.024, 0.22, 6),
          MATERIALS.goldTrim
        );
        arm.position.set(0, 0.08, 0.075);
        arm.rotation.x = Math.PI / 3;
        sconceGroup.add(arm);

        // candle cup
        const cup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.05, 0.1, 6),
          MATERIALS.goldTrim
        );
        cup.position.set(0, 0.18, 0.12);
        sconceGroup.add(cup);

        // dark wax candle
        const wax = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.035, 0.3, 6),
          MATERIALS.wallDark
        );
        wax.position.set(0, 0.33, 0.12);
        sconceGroup.add(wax);

        // cone flame
        const flame = new THREE.Mesh(
          new THREE.ConeGeometry(0.05, 0.16, 6),
          MATERIALS.emissiveFlame
        );
        flame.position.set(0, 0.52, 0.12);
        sconceGroup.add(flame);

        // Point light for glowing ambient look
        sconceGroup.add(new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.08, 6), MATERIALS.goldTrim));

        return sconceGroup;
      };

      // Create beautiful Roman-style pilasters lining the walls
      const colGeo = new THREE.CylinderGeometry(0.18, 0.22, wallH - 0.4, 8);
      const colBaseGeo = new THREE.BoxGeometry(0.5, 0.25, 0.5);
      const colCapGeo = new THREE.BoxGeometry(0.5, 0.18, 0.5);

      const addWallPilaster = (px: number, pz: number) => {
        const pillarGroup = new THREE.Group();

        const shaft = new THREE.Mesh(colGeo, MATERIALS.marbleFloor);
        shaft.position.y = wallH / 2;
        shaft.castShadow = true;
        shaft.receiveShadow = true;
        pillarGroup.add(shaft);

        const pbase = new THREE.Mesh(colBaseGeo, MATERIALS.goldTrim);
        pbase.position.y = 0.125;
        pillarGroup.add(pbase);

        const cap = new THREE.Mesh(colCapGeo, MATERIALS.goldTrim);
        cap.position.y = wallH - 0.18;
        pillarGroup.add(cap);

        pillarGroup.position.set(px, 0, pz);
        group.add(pillarGroup);
      };

      // Spaced columns that bypass door openings precisely
      if (!id.startsWith("CORR_")) {
        // North Wall Column Liners
        for (let x = -hw + 1.5; x <= hw - 1.5; x += 4.5) {
          const isBlocked = (gapsConfig.north || []).some(g => x >= g.min - 1.2 && x <= g.max + 1.2);
          if (!isBlocked) addWallPilaster(x, -hd + 0.25);
        }
        // South Wall Column Liners
        for (let x = -hw + 1.5; x <= hw - 1.5; x += 4.5) {
          const isBlocked = (gapsConfig.south || []).some(g => x >= g.min - 1.2 && x <= g.max + 1.2);
          if (!isBlocked) addWallPilaster(x, hd - 0.25);
        }
        // West Wall Column Liners
        for (let z = -hd + 1.5; z <= hd - 1.5; z += 4.5) {
          const isBlocked = (gapsConfig.west || []).some(g => z >= g.min - 1.2 && z <= g.max + 1.2);
          if (!isBlocked) addWallPilaster(-hw + 0.25, z);
        }
        // East Wall Column Liners
        for (let z = -hd + 1.5; z <= hd - 1.5; z += 4.5) {
          const isBlocked = (gapsConfig.east || []).some(g => z >= g.min - 1.2 && z <= g.max + 1.2);
          if (!isBlocked) addWallPilaster(hw - 0.25, z);
        }
      }

      // Majestic Gilded Portal Arches for each doorway opening
      const buildDoorArch = (centerVal: number, coordVal: number, axis: "x" | "z", width: number) => {
        const archGroup = new THREE.Group();
        const archH = 5.25;

        // Support posts on the edges
        const postColGeo = new THREE.CylinderGeometry(0.12, 0.12, archH, 8);
        const lPost = new THREE.Mesh(postColGeo, MATERIALS.goldTrim);
        const rPost = lPost.clone();

        // Lintel crossbeam
        const lintelGeo = new THREE.BoxGeometry(
          axis === "x" ? width + 0.4 : 0.3,
          0.3,
          axis === "x" ? 0.3 : width + 0.4
        );
        const lintel = new THREE.Mesh(lintelGeo, MATERIALS.goldTrim);
        lintel.position.y = archH + 0.15;

        // Visual crown over the lintel
        const capBoxGeo = new THREE.BoxGeometry(
          axis === "x" ? width - 0.2 : 0.24,
          0.26,
          axis === "x" ? 0.24 : width - 0.2
        );
        const crown = new THREE.Mesh(capBoxGeo, MATERIALS.wallDark);
        crown.position.y = archH - 0.12;

        if (axis === "x") {
          lPost.position.set(centerVal - width / 2, archH / 2, coordVal);
          rPost.position.set(centerVal + width / 2, archH / 2, coordVal);
          lintel.position.set(centerVal, archH + 0.15, coordVal);
          crown.position.set(centerVal, archH - 0.12, coordVal);
        } else {
          lPost.position.set(coordVal, archH / 2, centerVal - width / 2);
          rPost.position.set(coordVal, archH / 2, centerVal + width / 2);
          lintel.position.set(coordVal, archH + 0.15, centerVal);
          crown.position.set(coordVal, archH - 0.12, centerVal);
        }

        archGroup.add(lPost);
        archGroup.add(rPost);
        archGroup.add(lintel);
        archGroup.add(crown);

        // Place flaming torches flanking both sides of the gilded doors
        const torchLeft = createWallSconce();
        const torchRight = createWallSconce();

        if (axis === "x") {
          const zOffset = coordVal < 0 ? 0.25 : -0.25;
          torchLeft.position.set(centerVal - width / 2 - 0.45, 2.6, coordVal + zOffset);
          torchRight.position.set(centerVal + width / 2 + 0.45, 2.6, coordVal + zOffset);
          torchLeft.rotation.y = coordVal < 0 ? 0 : Math.PI;
          torchRight.rotation.y = coordVal < 0 ? 0 : Math.PI;
        } else {
          const xOffset = coordVal < 0 ? 0.25 : -0.25;
          torchLeft.position.set(coordVal + xOffset, 2.6, centerVal - width / 2 - 0.45);
          torchRight.position.set(coordVal + xOffset, 2.6, centerVal + width / 2 + 0.45);
          torchLeft.rotation.y = coordVal < 0 ? -Math.PI / 2 : Math.PI / 2;
          torchRight.rotation.y = coordVal < 0 ? -Math.PI / 2 : Math.PI / 2;
        }

        archGroup.add(torchLeft);
        archGroup.add(torchRight);
        group.add(archGroup);
      };

      // Draw archways over every defined door/gap
      (gapsConfig.north || []).forEach(gap => buildDoorArch((gap.min + gap.max) / 2, -hd, "x", gap.max - gap.min));
      (gapsConfig.south || []).forEach(gap => buildDoorArch((gap.min + gap.max) / 2, hd, "x", gap.max - gap.min));
      (gapsConfig.west || []).forEach(gap => buildDoorArch((gap.min + gap.max) / 2, -hw, "z", gap.max - gap.min));
      (gapsConfig.east || []).forEach(gap => buildDoorArch((gap.min + gap.max) / 2, hw, "z", gap.max - gap.min));

      // Tapestry suspension generator
      const buildRegalTapestry = (tx: number, tz: number, rotationY = 0) => {
        const tapGroup = new THREE.Group();

        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.0, 8), MATERIALS.goldTrim);
        rod.rotation.z = Math.PI / 2;
        rod.position.y = 4.3;
        tapGroup.add(rod);

        const knobL = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), MATERIALS.goldTrim);
        knobL.position.set(-1.05, 4.3, 0);
        const knobR = knobL.clone();
        knobR.position.set(1.05, 4.3, 0);
        tapGroup.add(knobL);
        tapGroup.add(knobR);

        const velvetMesh = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.7, 0.04), MATERIALS.velvetCrimson);
        velvetMesh.position.y = 2.85;
        tapGroup.add(velvetMesh);

        const goldBand = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.15, 0.06), MATERIALS.goldTrim);
        goldBand.position.y = 1.55;
        tapGroup.add(goldBand);

        tapGroup.position.set(tx, 0, tz);
        tapGroup.rotation.y = rotationY;
        group.add(tapGroup);
      };

      // Add wall tapestries in major rooms
      if (id === "CENTRAL") {
        buildRegalTapestry(-8.5, -11.5, 0);
        buildRegalTapestry(8.5, -11.5, 0);
        buildRegalTapestry(-8.5, 11.5, Math.PI);
        buildRegalTapestry(8.5, 11.5, Math.PI);
      } else if (id === "ENTRANCE") {
        buildRegalTapestry(-9.5, -5.0, Math.PI / 2);
        buildRegalTapestry(-9.5, 5.0, Math.PI / 2);
      } else if (id === "HONORS") {
        buildRegalTapestry(0, -8.5, 0);
      }

      // Point Light
      // Static room ambient lighting is provided by scene lights for better performance.

      // Visual Chandelier
      const chandelier = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.18, 0.8), MATERIALS.goldTrim);
      chandelier.position.set(0, wallH - 0.6, 0);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 6), MATERIALS.stoneFloor);
      chain.position.set(0, wallH - 0.3, 0);
      group.add(chandelier);
      group.add(chain);

      // Run specialized callbacks to dress room contents
      if (decorFn) {
        decorFn(group);
      }

      group.position.set(cx, 0, cz);
      scene.add(group);
      return group;
    }

    // --- INNER DECORATORS ---

    // Decorate ENTRANCE HALL
    const decorEntrance = (g: THREE.Group) => {
      // Four columns at corners
      const colGeo = new THREE.CylinderGeometry(0.25, 0.25, 6, 8);
      const colLocs = [
        { x: -5, z: -5 }, { x: 5, z: -5 }, { x: -5, z: 5 }, { x: 5, z: 5 }
      ];
      colLocs.forEach(loc => {
        const col = new THREE.Mesh(colGeo, MATERIALS.goldTrim);
        col.position.set(loc.x, 3, loc.z);
        col.castShadow = true;
        col.receiveShadow = true;
        g.add(col);
      });

      // Name plaque on East Wall inside Entrance
      const plaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.6, 2.8), MATERIALS.goldTrim);
      plaqueFrame.position.set(9.8, 3, 0);
      const plaqueBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.4, 2.6), MATERIALS.plaqueCore);
      plaqueBack.position.set(9.78, 3, 0);
      g.add(plaqueFrame);
      g.add(plaqueBack);
    };

    // Decorate GALLERY (Projects Showcase)
    const decorGallery = (g: THREE.Group) => {
      // Setup mock painting frames on long West & East walls
      const paintingZOffsets = [-6, -2, 2, 6];
      const artColors = [0x8b0000, 0x1b4332, 0x483d8b, 0xd2691e];
      const artMaterials = artColors.map(color => new THREE.MeshLambertMaterial({
        color
      }));

      paintingZOffsets.forEach((zo, idx) => {
        const fWest = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.0, 3.2), MATERIALS.goldTrim);
        fWest.position.set(-9.8, 3.0, zo);

        const artMatWest = artMaterials[idx % artMaterials.length];
        const artWest = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.8, 3.0), artMatWest);
        artWest.position.set(-9.78, 3.0, zo);
        g.add(fWest);
        g.add(artWest);

        // Pedestal under West frame
        const ped = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.0, 1.2), MATERIALS.stoneWall);
        ped.position.set(-8.5, 0.5, zo);
        ped.receiveShadow = true;
        ped.castShadow = true;
        g.add(ped);

        // Highlight mini spot pointing down on West pedestal
        // ambient highlight simulated by material coloring rather than an extra spotlight

        // --- EAST WALL ARTWORKS ---
        const fEast = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.0, 3.2), MATERIALS.goldTrim);
        fEast.position.set(9.8, 3.0, zo);

        let artColorEast = 0x1b366b;
        if (idx === 0) artColorEast = 0xd2691e; // Bronze Sunset
        else if (idx === 1) artColorEast = 0x483d8b; // Purple Violet
        else if (idx === 2) artColorEast = 0x1b4332; // Emerald
        else artColorEast = 0x8b0000; // Crimson

        const artMatEast = new THREE.MeshLambertMaterial({
          color: artColorEast
        });

        const artEast = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.8, 3.0), artMatEast);
        artEast.position.set(9.78, 3.0, zo);
        g.add(fEast);
        g.add(artEast);

        // Pedestal under East frame
        const pedEast = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.0, 1.2), MATERIALS.stoneWall);
        pedEast.position.set(8.5, 0.5, zo);
        pedEast.receiveShadow = true;
        pedEast.castShadow = true;
        g.add(pedEast);

        // Highlight mini spot pointing down on East pedestal
        // ambient highlight simulated by material coloring rather than an extra spotlight
      });
    };

    // Decorate SKILLS CHAMBER
    const decorSkills = (g: THREE.Group) => {
      // Circular Ring of Pedestals & Rotating Crystals representing core tech areas
      const count = 6;
      const radius = 6.2;
      const crystalGeo = new THREE.OctahedronGeometry(0.4);
      const pedGeo = new THREE.BoxGeometry(0.9, 1.2, 0.9);

      for (let i = 0; i < count; i++) {
        const phi = (i / count) * Math.PI * 2;
        const px = Math.cos(phi) * radius;
        const pz = Math.sin(phi) * radius;

        // Pedestal base
        const ped = new THREE.Mesh(pedGeo, MATERIALS.stoneWall);
        ped.position.set(px, 0.6, pz);
        ped.castShadow = true;
        ped.receiveShadow = true;
        g.add(ped);

        // Float crystal orb
        const crystal = new THREE.Mesh(crystalGeo, MATERIALS.goldTrim);
        crystal.position.set(px, 1.8, pz);
        g.add(crystal);
      }

      // Central Obelisk
      const tower = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.2, 1.2), MATERIALS.stoneWall);
      tower.position.set(0, 1.6, 0);
      const goldenPeak = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.4, 4), MATERIALS.goldTrim);
      goldenPeak.position.set(0, 3.6, 0);
      g.add(tower);
      g.add(goldenPeak);
    };

    // Decorate ARCHIVE (Industrial History)
    const decorArchive = (g: THREE.Group) => {
      // Filing shelves & center reading table
      const shelfLeft = new THREE.Mesh(new THREE.BoxGeometry(8, 4.2, 0.8), MATERIALS.darkWood);
      shelfLeft.position.set(0, 2.1, -8.5);
      g.add(shelfLeft);

      const shelfRight = shelfLeft.clone();
      shelfRight.position.z = 8.5;
      g.add(shelfRight);

      // Central study tables
      const tTop = new THREE.Mesh(new THREE.BoxGeometry(8, 0.1, 2.5), MATERIALS.darkWood);
      tTop.position.set(0, 1.0, 0);
      const tLeg1 = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.0, 2.3), MATERIALS.stoneWall);
      tLeg1.position.set(-3.6, 0.5, 0);
      const tLeg2 = tLeg1.clone();
      tLeg2.position.set(3.6, 0.5, 0);
      g.add(tTop);
      g.add(tLeg1);
      g.add(tLeg2);

      // Generate soft dust loops floating up
      const dustGeo = new THREE.SphereGeometry(0.024, 4, 4);
      const dustMat = new THREE.MeshBasicMaterial({ color: 0xc9a84c, transparent: true, opacity: 0.3 });
      for (let i = 0; i < 12; i++) {
        const dMesh = new THREE.Mesh(dustGeo, dustMat);
        const rx = (Math.random() - 0.5) * 16;
        const rz = (Math.random() - 0.5) * 16;
        const ry = Math.random() * 5 + 0.2;
        dMesh.position.set(rx, ry, rz);
        g.add(dMesh);
      }
    };

    // Decorate LIBRARY (Mahogany Certification preservation)
    const decorLibrary = (g: THREE.Group) => {
      // Wall bookcases packed with books (small boxes of assorted colours)
      const bookColors = [0x8b0000, 0x1b4332, 0x1a237e, 0x4e342e, 0x880e4f, 0xc9a84c];
      const bookMaterials = bookColors.map(color => new THREE.MeshLambertMaterial({ color }));
      const caseGeo = new THREE.BoxGeometry(9, 4.5, 0.6);
      const bookGeo = new THREE.BoxGeometry(0.4, 0.5, 0.08);

      const bCaseWest = new THREE.Mesh(caseGeo, MATERIALS.darkWood);
      bCaseWest.position.set(-9.4, 2.25, -3);
      g.add(bCaseWest);

      const bCaseEast = new THREE.Mesh(caseGeo, MATERIALS.darkWood);
      bCaseEast.position.set(9.4, 2.25, -3);
      g.add(bCaseEast);

      // Populate shelf books
      for (let row = 0; row < 4; row++) {
        const rowY = 0.6 + row * 1.1;
        for (let bk = 0; bk < 16; bk++) {
          const bookMat = bookMaterials[Math.floor(Math.random() * bookMaterials.length)];
          const bookWidth = 0.08 + Math.random() * 0.06;
          const bookHeight = 0.5 + Math.random() * 0.25;
          const book = new THREE.Mesh(bookGeo.clone(), bookMat);
          book.scale.set(1, bookHeight / 0.5, bookWidth / 0.08);

          // Random offsets placed slightly in shelves
          const shelfOffset = -9.2 + (Math.random() - 0.5) * 0.05;
          book.position.set(shelfOffset, rowY, -7 + bk * 0.5);
          g.add(book);
        }
      }

      // High Pedestal with globe inside library center
      const globePed = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), MATERIALS.stoneWall);
      globePed.position.set(0, 0.6, 0);
      g.add(globePed);

      const sphereGeo = new THREE.SphereGeometry(0.5, 12, 12);
      const sphereMat = new THREE.MeshLambertMaterial({ color: 0x1b366b });
      const globe = new THREE.Mesh(sphereGeo, sphereMat);
      globe.position.set(0, 1.8, 0);
      g.add(globe);

      const rings = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.03, 4, 16), MATERIALS.goldTrim);
      rings.rotation.x = Math.PI / 3;
      rings.position.set(0, 1.8, 0);
      g.add(rings);
    };

    // Decorate HONORS (Laurel showcases)
    const decorHonors = (g: THREE.Group) => {
      // 4 glass display cabinets
      const locations = [
        { x: -4, z: -4 }, { x: 4, z: -4 }, { x: -4, z: 4 }, { x: 4, z: 4 }
      ];

      locations.forEach(loc => {
        // Cabinet Base
        const sBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.1, 1.6), MATERIALS.goldTrim);
        sBase.position.set(loc.x, 0.55, loc.z);
        g.add(sBase);

        // Glass Top
        const sGlass = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.4), MATERIALS.glassCase);
        sGlass.position.set(loc.x, 1.85, loc.z);
        g.add(sGlass);

        // Inner Trophy element
        const trophyRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.7, 8), MATERIALS.goldTrim);
        const trophyBall = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), MATERIALS.goldTrim);
        trophyRod.position.set(loc.x, 1.5, loc.z);
        trophyBall.position.set(loc.x, 1.9, loc.z);
        g.add(trophyRod);
        g.add(trophyBall);

        // Light pinpoint highlight inside case
        const highlightDisc = new THREE.Mesh(
          new THREE.CircleGeometry(0.4, 16),
          new THREE.MeshBasicMaterial({ color: 0xfff5d6, transparent: true, opacity: 0.12, side: THREE.DoubleSide })
        );
        highlightDisc.rotation.x = -Math.PI / 2;
        highlightDisc.position.set(loc.x, 3.7, loc.z);
        g.add(highlightDisc);
      });
    };

    // Decorate PUBLICATIONS (Scientific Manuscripts Wing)
    const decorPublications = (g: THREE.Group) => {
      // 2 grand manuscript tables in the room
      const bookLocations = [
        { x: -3.8, z: 0 },
        { x: 3.8, z: 0 }
      ];

      bookLocations.forEach((loc, idx) => {
        // Wooden stand base
        const woodStand = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 1.4), MATERIALS.darkWood);
        woodStand.position.set(loc.x, 0.6, loc.z);
        g.add(woodStand);

        // Gold inlay trim
        const goldPlaque = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.08, 1.44), MATERIALS.goldTrim);
        goldPlaque.position.set(loc.x, 0.6, loc.z);
        g.add(goldPlaque);

        // Slanted reading stand on top
        const lectern = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.2, 1.2), MATERIALS.velvetCrimson);
        lectern.position.set(loc.x, 1.25, loc.z);
        lectern.rotation.x = -Math.PI / 8; // slanted
        g.add(lectern);

        // Golden floating book mesh of research pages
        const bookG = new THREE.Group();
        bookG.position.set(loc.x, 1.5, loc.z);
        bookG.rotation.x = -Math.PI / 8;

        const pages = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.8), MATERIALS.stoneFloor); // white paper color
        const cover = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.1, 0.85), MATERIALS.goldTrim);
        cover.position.y = -0.01;
        bookG.add(pages);
        bookG.add(cover);
        g.add(bookG);

        // Rotating research crystal hologram above each stand
        const crystalGeo = new THREE.OctahedronGeometry(0.35, 0);
        const crystalMat = new THREE.MeshLambertMaterial({
          color: idx === 0 ? 0x2e7d32 : 0x1565c0,
          transparent: true,
          opacity: 0.85
        });
        const crystal = new THREE.Mesh(crystalGeo, crystalMat);
        crystal.position.set(loc.x, 2.3, loc.z);
        g.add(crystal);

        const glowDisk = new THREE.Mesh(
          new THREE.CircleGeometry(0.35, 16),
          new THREE.MeshBasicMaterial({ color: idx === 0 ? 0x2e7d32 : 0x1565c0, transparent: true, opacity: 0.15, side: THREE.DoubleSide })
        );
        glowDisk.rotation.x = -Math.PI / 2;
        glowDisk.position.set(loc.x, 2.5, loc.z);
        g.add(glowDisk);
      });

      // Majestic center Scholar Seat (Classic research chair)
      const seatGroup = new THREE.Group();
      seatGroup.position.set(0, 0, 0);

      const seatBase = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.15, 1.2), MATERIALS.velvetCrimson);
      seatBase.position.y = 0.5;
      const seatTrim = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 1.25), MATERIALS.goldTrim);
      seatTrim.position.y = 0.42;
      seatGroup.add(seatBase);
      seatGroup.add(seatTrim);

      const woodenBack = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5, 0.12), MATERIALS.darkWood);
      woodenBack.position.set(0, 1.2, -0.54);
      seatGroup.add(woodenBack);

      const velvetBack = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.2, 0.06), MATERIALS.velvetCrimson);
      velvetBack.position.set(0, 1.2, -0.46);
      seatGroup.add(velvetBack);

      g.add(seatGroup);
    };

    // Decorate CONTACT ROOM (Intimate study desk & candlebra)
    const decorContact = (g: THREE.Group) => {
      // Rich Mahogany desk center
      const deskTop = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.12, 2.6), MATERIALS.darkWood);
      deskTop.position.set(0, 1.1, 0);

      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.1, 2.4), MATERIALS.darkWood);
      legL.position.set(-2.4, 0.55, 0);
      const legR = legL.clone();
      legR.position.set(2.4, 0.55, 0);
      g.add(deskTop);
      g.add(legL);
      g.add(legR);

      // Candelabra model
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 8), MATERIALS.goldTrim);
      base.position.set(0, 1.2, 0);
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8), MATERIALS.goldTrim);
      stick.position.set(0, 1.5, 0);
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 8), MATERIALS.wallDark);
      candle.position.set(0, 1.9, 0);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.15, 6), MATERIALS.emissiveFlame);
      flame.position.set(0, 2.1, 0);
      g.add(base);
      g.add(stick);
      g.add(candle);
      g.add(flame);

      // Royal Highback Throne behind the mahogany desk
      const throneGroup = new THREE.Group();
      throneGroup.name = "RoyalThrone";
      throneGroup.position.set(0, 0, -1.35);

      // Velvet Cushion Seat
      const seat = new THREE.Mesh(
        new THREE.BoxGeometry(1.0, 0.18, 1.0),
        MATERIALS.velvetCrimson
      );
      seat.position.y = 0.5;
      throneGroup.add(seat);

      // Gold base frame under seat
      const seatFrame = new THREE.Mesh(
        new THREE.BoxGeometry(1.04, 0.08, 1.04),
        MATERIALS.goldTrim
      );
      seatFrame.position.y = 0.42;
      throneGroup.add(seatFrame);

      // Tall backrest
      const backrest = new THREE.Mesh(
        new THREE.BoxGeometry(0.96, 1.8, 0.12),
        MATERIALS.velvetCrimson
      );
      backrest.position.set(0, 1.35, -0.48);
      throneGroup.add(backrest);

      // Golden ornate framing around backrest
      const backFrameL = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.88, 0.14),
        MATERIALS.goldTrim
      );
      backFrameL.position.set(-0.52, 1.35, -0.48);
      const backFrameR = backFrameL.clone();
      backFrameR.position.x = 0.52;

      const backFrameTop = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 0.1, 0.14),
        MATERIALS.goldTrim
      );
      backFrameTop.position.set(0, 2.3, -0.48);

      const peak = new THREE.Mesh(
        new THREE.ConeGeometry(0.18, 0.35, 4),
        MATERIALS.goldTrim
      );
      peak.position.set(0, 2.5, -0.48);
      peak.rotation.y = Math.PI / 4;

      throneGroup.add(backFrameL);
      throneGroup.add(backFrameR);
      throneGroup.add(backFrameTop);
      throneGroup.add(peak);

      // Armrests (Mahogany wood with gold tips)
      const armL = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.45, 0.9),
        MATERIALS.darkWood
      );
      armL.position.set(-0.52, 0.725, -0.05);
      const armR = armL.clone();
      armR.position.x = 0.52;

      const armCapL = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 8, 8),
        MATERIALS.goldTrim
      );
      armCapL.position.set(-0.52, 0.95, 0.4);
      const armCapR = armCapL.clone();
      armCapR.position.x = 0.52;

      throneGroup.add(armL);
      throneGroup.add(armR);
      throneGroup.add(armCapL);
      throneGroup.add(armCapR);

      // Golden Throne legs
      const legGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.45, 8);
      const fl = new THREE.Mesh(legGeo, MATERIALS.goldTrim);
      fl.position.set(-0.46, 0.225, 0.4);
      const fr = fl.clone(); fr.position.x = 0.46;
      const bl = fl.clone(); bl.position.set(-0.46, 0.225, -0.4);
      const br = fl.clone(); br.position.set(0.46, 0.225, -0.4);

      throneGroup.add(fl);
      throneGroup.add(fr);
      throneGroup.add(bl);
      throneGroup.add(br);

      g.add(throneGroup);

      // Candlelite flicker pointlight
      const candleLight = new THREE.PointLight(0xffaa44, 1.6, 12);
      candleLight.position.set(0, 2.25, 0);
      g.add(candleLight);
      flickerLights.push({ light: candleLight, seed: Math.random() * 10 });
    };

    // Decorate STARS on REFLECTION SANCTUARY (Expose ceiling, starfield)
    const decorReflection = (g: THREE.Group) => {
      // Circle central fountain pool basin
      const basin = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.3, 8, 24), MATERIALS.stoneWall);
      basin.rotation.x = Math.PI / 2;
      basin.position.set(0, 0.1, 0);
      g.add(basin);

      // Inner liquid mirror
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.1, 24), MATERIALS.marbleFloor);
      pool.position.set(0, 0.1, 0);
      g.add(pool);

      // Floating central flame core
      const fireStand = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 1.2, 8), MATERIALS.goldTrim);
      fireStand.position.set(0, 0.6, 0);
      g.add(fireStand);

      const starGeo = new THREE.SphereGeometry(0.05, 4, 4);
      const starMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

      // Fewer skyward points reduce render overhead while preserving an open starry roof
      for (let i = 0; i < 80; i++) {
        const star = new THREE.Mesh(starGeo, starMat);
        const theta = Math.random() * Math.PI * 2;
        const rad = Math.random() * 25 + 2;
        const sx = Math.cos(theta) * rad;
        const sz = Math.sin(theta) * rad;
        const sy = Math.random() * 12 + 15; // float above open roof
        star.position.set(sx, sy, sz);
        scene.add(star);
      }
    };


    // --- BUILD PALACE LAYOUT & MAP CONNECTIONS ---

    // 1. Entrance Hall: center (0, 0, -30), size 20 x 20
    buildPalaceRoom(0, -30, 20, 20, "ENTRANCE", {
      north: [{ min: -2, max: 2 }], // To Library corridor exit
      south: [{ min: -2, max: 2 }]  // To Central Great Hall corridor exit
    }, decorEntrance, 0xe8c87a);

    // 1b. Entrance Corridor: Z in [-20, -12], X in [-2, 2]
    buildPalaceRoom(0, -16, 4, 8, "CORR_ENTRANCE", {
      north: [{ min: -2, max: 2 }],
      south: [{ min: -2, max: 2 }]
    }, undefined, 0xd4621a);

    // 2. Central Hall: center (0, 0, 0), size 24 x 24
    buildPalaceRoom(0, 0, 24, 24, "CENTRAL", {
      north: [{ min: -2, max: 2 }], // To skills (0, 28)
      south: [{ min: -2, max: 2 }], // To entrance corridor (0, -18)
      west: [{ min: -2, max: 2 }],  // To gallery (-28, 0)
      east: [{ min: -2, max: 2 }]   // To archive (28, 0)
    }, undefined, 0xf0cc6a);

    // 2b-left. To Gallery Corridor: X in [-28, -12], Z in [-2, 2]
    buildPalaceRoom(-20, 0, 16, 4, "CORR_GALLERY", {
      west: [{ min: -2, max: 2 }],
      east: [{ min: -2, max: 2 }]
    }, undefined, 0xd4a853);

    // 3. Gallery Room: center (-28, 0, 0), size 20 x 20
    buildPalaceRoom(-28, 0, 20, 20, "GALLERY", {
      east: [{ min: -2, max: 2 }],  // corridor link to central
      south: [{ min: -2, max: 2 }]  // corridor link to honors
    }, decorGallery, 0xe8922a);

    // 3b-lower. To Honors Corridor: Z in [10, 22], X in [-30, -26]
    buildPalaceRoom(-28, 11, 4, 12, "CORR_HONORS", {
      north: [{ min: -2, max: 2 }],
      south: [{ min: -2, max: 2 }]
    }, undefined, 0xd4621a);

    // 3c. Honors Hall: center (-28, 22, 22), size 18 x 18
    buildPalaceRoom(-28, 22, 18, 18, "HONORS", {
      north: [{ min: -2, max: 2 }] // link back up
    }, decorHonors, 0xfbaa44);

    // 4. Central to Skills Corridor: Z in [12, 28], X in [-2, 2]
    buildPalaceRoom(0, 15, 4, 16, "CORR_SKILLS", {
      north: [{ min: -2, max: 2 }],
      south: [{ min: -2, max: 2 }]
    }, undefined, 0xd4621a);

    // 4b. Skills Chamber: center (0, 28, 28), size 20 x 20
    buildPalaceRoom(0, 28, 20, 20, "SKILLS", {
      south: [{ min: -2, max: 2 }] // doorway back south
    }, decorSkills, 0xc9a84c);

    // 5. Central to Archive Corridor: X in [12, 38], Z in [-2, 2]
    buildPalaceRoom(20, 0, 16, 4, "CORR_ARCHIVE", {
      west: [{ min: -2, max: 2 }],
      east: [{ min: -2, max: 2 }]
    }, undefined, 0xe8922a);

    // 5b. Archive Wing: center (28, 0, 0), size 20 x 20
    buildPalaceRoom(28, 0, 20, 20, "ARCHIVE", {
      west: [{ min: -2, max: 2 }],
      south: [{ min: -2, max: 2 }]
    }, decorArchive, 0xd4621a);

    // 5c. Archive to Publications Corridor: Z in [5, 17], X in [26, 30]
    buildPalaceRoom(28, 11, 4, 12, "CORR_PUBLICATIONS", {
      north: [{ min: -2, max: 2 }],
      south: [{ min: -2, max: 2 }]
    }, undefined, 0xd4621a);

    // 5d. Publications Wing: center (28, 22, 22), size 18 x 18
    buildPalaceRoom(28, 22, 18, 18, "PUBLICATIONS", {
      north: [{ min: -2, max: 2 }] // link back down
    }, decorPublications, 0xf0cc6a);

    // 6. Entrance to Library Corridor: Z in [-45, -40], X in [-2, 2]
    buildPalaceRoom(0, -42, 4, 6, "CORR_LIBRARY", {
      north: [{ min: -2, max: 2 }],
      south: [{ min: -2, max: 2 }]
    }, undefined, 0xd4a853);

    // 6b. Library Chamber: center (0, -55, -55), size 20 x 20
    buildPalaceRoom(0, -55, 20, 20, "LIBRARY", {
      north: [{ min: -2, max: 2 }], // To contact
      south: [{ min: -2, max: 2 }]  // To entrance corridor
    }, decorLibrary, 0xd4a853);

    // 7. Library to Contact Corridor: Z in [-72, -65], X in [-2, 2]
    buildPalaceRoom(0, -64, 4, 10, "CORR_CONTACT", {
      north: [{ min: -2, max: 2 }],
      south: [{ min: -2, max: 2 }]
    }, undefined, 0xd4621a);

    // 7b. Contact Chamber: center (0, -72, -72), size 18 x 18
    buildPalaceRoom(0, -72, 18, 18, "CONTACT", {
      north: [{ min: -2, max: 2 }],
      south: [{ min: -2, max: 2 }]
    }, decorContact, 0xd4621a);

    // 8. Contact to Reflection Corridor: Z in [-86, -81], X in [-2, 2]
    buildPalaceRoom(0, -81.5, 4, 3, "CORR_REFLECT", {
      north: [{ min: -2, max: 2 }],
      south: [{ min: -2, max: 2 }]
    }, undefined, 0x1b366b);

    // 8b. Reflection Sanctuary: center (0, -90, -90), size 16 x 16 (Celestially open roof)
    buildPalaceRoom(0, -90, 16, 16, "REFLECTION", {
      south: [{ min: -2, max: 2 }]
    }, decorReflection, 0x1b366b);


    // --- PREMIUM VOXEL AVATAR CONSTRUCTION (High-Detail Minecraft-style Gentleman) ---
    const avatarGroup = new THREE.Group();
    avatarGroup.name = "PLAYER";

    // === MATERIAL PALETTE (Rich, varied tones for realism) ===
    const SKIN_BASE   = 0xd4a574;   // Warm natural skin
    const SKIN_SHADOW = 0xb8895a;   // Darker skin for depth (ears, neck, chin underside)
    const SUIT_BLACK  = 0x1c1c1e;   // Rich charcoal-black suit
    const SUIT_DARK   = 0x141416;   // Deeper black for jacket interior/lapels shadow
    const SUIT_STITCH = 0x2a2a2e;   // Subtle lighter stitch/edge highlighting
    const SHIRT_WHITE = 0xeae8e4;   // Slightly warm off-white dress shirt
    const SHIRT_FOLD  = 0xd4d2ce;   // Shirt crease shadow
    const TIE_RED     = 0x8b1a1a;   // Deep crimson tie
    const TIE_DARK    = 0x5c1010;   // Tie shadow
    const TIE_SHINE   = 0xa82828;   // Tie silk highlight
    const HAT_BLACK   = 0x121214;   // Deep black hat
    const HAT_BAND    = 0x2a1a0a;   // Dark brown satin hat band
    const HAIR_BLACK  = 0x1a0e08;   // Very dark warm-black hair
    const HAIR_SHINE  = 0x2e1c12;   // Hair highlight strand layer
    const SHOE_BLACK  = 0x0e0e10;   // Polished black shoes
    const SHOE_SOLE   = 0x1a1410;   // Shoe sole dark leather
    const BELT_BLACK  = 0x12100e;   // Leather belt
    const BUCKLE_GOLD = 0xc9a84c;   // Gold belt buckle
    const EYE_WHITE   = 0xf0ece8;   // Eye whites
    const IRIS_BROWN  = 0x3d2b1a;   // Brown iris
    const PUPIL_BLACK = 0x080808;   // Deep black pupil
    const LIP_COLOR   = 0xb07060;   // Subtle lip tone
    const BROW_COLOR  = 0x1a0e06;   // Eyebrow dark

    // Optimized material factory with Phong for suit shine, Lambert for matte surfaces
    const voxMat = (color: number) => new THREE.MeshLambertMaterial({ color });
    const voxPhong = (color: number, shin = 30) => new THREE.MeshPhongMaterial({ color, shininess: shin });

    // ============================================================
    //  HEAD GROUP — Detailed face, ears, hair, hat
    // ============================================================
    const headGroup = new THREE.Group();

    // --- FACE TEXTURE (Canvas-painted realistic facial features) ---
    const faceCanvas = document.createElement("canvas");
    faceCanvas.width = 128;
    faceCanvas.height = 128;
    const fCtx = faceCanvas.getContext("2d")!;

    // Base skin fill
    fCtx.fillStyle = "#d4a574";
    fCtx.fillRect(0, 0, 128, 128);

    // Subtle skin texture noise (pore-like)
    fCtx.fillStyle = "rgba(180,130,90,0.06)";
    for (let i = 0; i < 80; i++) {
      fCtx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
    }

    // Eyebrows (thick dark arches)
    fCtx.fillStyle = "#1a0e06";
    fCtx.fillRect(18, 28, 22, 5);  // left brow
    fCtx.fillRect(88, 28, 22, 5);  // right brow

    // Eye whites
    fCtx.fillStyle = "#f0ece8";
    fCtx.fillRect(20, 38, 20, 14); // left eye white
    fCtx.fillRect(88, 38, 20, 14); // right eye white

    // Iris (brown)
    fCtx.fillStyle = "#3d2b1a";
    fCtx.fillRect(26, 40, 12, 10); // left iris
    fCtx.fillRect(94, 40, 12, 10); // right iris

    // Pupil (deep black center)
    fCtx.fillStyle = "#080808";
    fCtx.fillRect(30, 42, 6, 6);   // left pupil
    fCtx.fillRect(98, 42, 6, 6);   // right pupil

    // Eye shine highlight (tiny white dot)
    fCtx.fillStyle = "#ffffff";
    fCtx.fillRect(31, 42, 2, 2);   // left highlight
    fCtx.fillRect(99, 42, 2, 2);   // right highlight

    // Upper eyelid line (dark line above eyes)
    fCtx.fillStyle = "#2a1a10";
    fCtx.fillRect(18, 36, 24, 2);  // left lid
    fCtx.fillRect(86, 36, 24, 2);  // right lid

    // Nose shadow (subtle)
    fCtx.fillStyle = "rgba(140,100,70,0.35)";
    fCtx.fillRect(58, 50, 12, 18); // nose bridge shadow
    fCtx.fillStyle = "rgba(120,80,55,0.30)";
    fCtx.fillRect(54, 66, 20, 4);  // nose bottom shadow

    // Lips (natural tone)
    fCtx.fillStyle = "#b07060";
    fCtx.fillRect(44, 78, 40, 5);  // upper lip
    fCtx.fillStyle = "#c08070";
    fCtx.fillRect(46, 83, 36, 5);  // lower lip (slightly wider/lighter)
    // Lip line
    fCtx.fillStyle = "rgba(80,40,30,0.4)";
    fCtx.fillRect(44, 82, 40, 1);  // dark lip crease

    // Chin shadow
    fCtx.fillStyle = "rgba(160,120,80,0.15)";
    fCtx.fillRect(36, 94, 56, 10);

    // Jaw definition line
    fCtx.fillStyle = "rgba(140,100,70,0.12)";
    fCtx.fillRect(10, 100, 108, 6);

    const faceTexture = new THREE.CanvasTexture(faceCanvas);
    faceTexture.magFilter = THREE.NearestFilter;
    faceTexture.minFilter = THREE.NearestFilter;

    // --- SIDE FACE TEXTURE (ear side with skin tone + subtle shadow) ---
    const sideCanvas = document.createElement("canvas");
    sideCanvas.width = 64;
    sideCanvas.height = 64;
    const sCtx = sideCanvas.getContext("2d")!;
    sCtx.fillStyle = "#d4a574";
    sCtx.fillRect(0, 0, 64, 64);
    // Sideburn hint
    sCtx.fillStyle = "rgba(26,14,8,0.25)";
    sCtx.fillRect(0, 4, 12, 22);
    // Cheek blush
    sCtx.fillStyle = "rgba(200,130,110,0.12)";
    sCtx.fillRect(16, 32, 28, 14);
    const sideTexture = new THREE.CanvasTexture(sideCanvas);
    sideTexture.magFilter = THREE.NearestFilter;
    sideTexture.minFilter = THREE.NearestFilter;

    // --- HEAD MESH (6-face material for painted front, sides, top, back) ---
    const headGeo = new THREE.BoxGeometry(0.34, 0.34, 0.34);
    const skinMat = voxMat(SKIN_BASE);
    const skinShadowMat = voxMat(SKIN_SHADOW);
    const faceMat = new THREE.MeshLambertMaterial({ map: faceTexture });
    const sideFaceMat = new THREE.MeshLambertMaterial({ map: sideTexture });

    // BoxGeometry face order: +X, -X, +Y, -Y, +Z (front), -Z (back)
    const headMaterials = [
      sideFaceMat,    // right side
      sideFaceMat,    // left side
      skinMat,        // top (hidden by hair)
      skinShadowMat,  // bottom (chin underside darker)
      faceMat,        // front face with painted features
      skinMat         // back
    ];
    const headMesh = new THREE.Mesh(headGeo, headMaterials);
    headMesh.position.set(0, 1.57, 0);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // --- EARS (Small protruding blocks on each side) ---
    const earGeo = new THREE.BoxGeometry(0.06, 0.10, 0.08);
    const earMat = voxMat(SKIN_SHADOW);
    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.position.set(-0.19, 1.56, 0);
    headGroup.add(leftEar);
    const rightEar = leftEar.clone();
    rightEar.position.x = 0.19;
    headGroup.add(rightEar);
    // Inner ear cavity (darker)
    const innerEarGeo = new THREE.BoxGeometry(0.02, 0.06, 0.04);
    const innerEarMat = voxMat(0x9a7050);
    const leftInnerEar = new THREE.Mesh(innerEarGeo, innerEarMat);
    leftInnerEar.position.set(-0.20, 1.56, 0);
    headGroup.add(leftInnerEar);
    const rightInnerEar = leftInnerEar.clone();
    rightInnerEar.position.x = 0.20;
    headGroup.add(rightInnerEar);

    // --- NECK (Visible block connecting head to torso) ---
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.14), voxMat(SKIN_SHADOW));
    neck.position.set(0, 1.37, 0);
    headGroup.add(neck);

    // --- HAIR (Multi-layer volumetric blocks) ---
    // Back hair volume
    const hairBackMain = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.12), voxMat(HAIR_BLACK));
    hairBackMain.position.set(0, 1.64, -0.14);
    headGroup.add(hairBackMain);
    // Hair highlight layer (subtle sheen)
    const hairBackHighlight = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.10, 0.02), voxMat(HAIR_SHINE));
    hairBackHighlight.position.set(0, 1.68, -0.09);
    headGroup.add(hairBackHighlight);
    // Hair top cap
    const hairTopCap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.36), voxMat(HAIR_BLACK));
    hairTopCap.position.set(0, 1.76, 0);
    headGroup.add(hairTopCap);
    // Hair side left
    const hairSideLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.30), voxMat(HAIR_BLACK));
    hairSideLeft.position.set(-0.18, 1.64, -0.03);
    headGroup.add(hairSideLeft);
    // Hair side right
    const hairSideRight = hairSideLeft.clone();
    hairSideRight.position.x = 0.18;
    headGroup.add(hairSideRight);
    // Front fringe (styled forward)
    const hairFringe = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.06), voxMat(HAIR_BLACK));
    hairFringe.position.set(0, 1.73, 0.14);
    headGroup.add(hairFringe);
    // Fringe highlight
    const fringeHighlight = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.02), voxMat(HAIR_SHINE));
    fringeHighlight.position.set(0.03, 1.75, 0.17);
    headGroup.add(fringeHighlight);

    // --- HAT (Detailed fedora with band) ---
    // Brim (wider, thin)
    const hatBrim = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.03, 0.52),
      voxPhong(HAT_BLACK, 40)
    );
    hatBrim.position.set(0, 1.79, 0);
    hatBrim.castShadow = true;
    headGroup.add(hatBrim);
    // Brim edge highlight (subtle rim)
    const brimEdge = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.01, 0.54),
      voxPhong(SUIT_STITCH, 20)
    );
    brimEdge.position.set(0, 1.785, 0);
    headGroup.add(brimEdge);
    // Crown
    const hatCrown = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.18, 0.32),
      voxPhong(HAT_BLACK, 40)
    );
    hatCrown.position.set(0, 1.90, 0);
    hatCrown.castShadow = true;
    headGroup.add(hatCrown);
    // Crown top dent (indent block — darker to simulate pinched crown)
    const hatDent = new THREE.Mesh(
      new THREE.BoxGeometry(0.20, 0.02, 0.16),
      voxMat(SUIT_DARK)
    );
    hatDent.position.set(0, 1.99, 0);
    headGroup.add(hatDent);
    // Hat band (satin strip around base of crown)
    const hatBandFront = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 0.01), voxPhong(HAT_BAND, 50));
    hatBandFront.position.set(0, 1.83, 0.165);
    headGroup.add(hatBandFront);
    const hatBandBack = hatBandFront.clone();
    hatBandBack.position.z = -0.165;
    headGroup.add(hatBandBack);
    const hatBandLeft = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.04, 0.34), voxPhong(HAT_BAND, 50));
    hatBandLeft.position.set(-0.17, 1.83, 0);
    headGroup.add(hatBandLeft);
    const hatBandRight = hatBandLeft.clone();
    hatBandRight.position.x = 0.17;
    headGroup.add(hatBandRight);

    avatarGroup.add(headGroup);

    // ============================================================
    //  TORSO GROUP — Suit jacket with lapels, shirt, tie, pocket square
    // ============================================================
    const torsoGroup = new THREE.Group();

    // --- MAIN JACKET BODY ---
    const jacketBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.54, 0.24),
      voxPhong(SUIT_BLACK, 25)
    );
    jacketBody.position.set(0, 1.15, 0);
    jacketBody.castShadow = true;
    torsoGroup.add(jacketBody);

    // Jacket back panel (slightly different shade for depth)
    const jacketBackPanel = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.48, 0.01),
      voxMat(SUIT_DARK)
    );
    jacketBackPanel.position.set(0, 1.15, -0.125);
    torsoGroup.add(jacketBackPanel);

    // --- SHIRT COLLAR (Two pointed collar tips visible above jacket) ---
    const collarBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.20), voxMat(SHIRT_WHITE));
    collarBase.position.set(0, 1.44, 0.02);
    torsoGroup.add(collarBase);
    // Left collar point
    const collarPointL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.04), voxMat(SHIRT_WHITE));
    collarPointL.position.set(-0.10, 1.42, 0.12);
    collarPointL.rotation.z = 0.15;
    torsoGroup.add(collarPointL);
    // Right collar point
    const collarPointR = collarPointL.clone();
    collarPointR.position.x = 0.10;
    collarPointR.rotation.z = -0.15;
    torsoGroup.add(collarPointR);

    // --- SHIRT FRONT (Visible V between lapels) ---
    const shirtFront = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.40, 0.01),
      voxMat(SHIRT_WHITE)
    );
    shirtFront.position.set(0, 1.18, 0.125);
    torsoGroup.add(shirtFront);
    // Shirt fold shadow line
    const shirtFoldLine = new THREE.Mesh(
      new THREE.BoxGeometry(0.01, 0.36, 0.005),
      voxMat(SHIRT_FOLD)
    );
    shirtFoldLine.position.set(0, 1.18, 0.131);
    torsoGroup.add(shirtFoldLine);

    // --- SUIT LAPELS (Two angled front panels) ---
    // Left lapel
    const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.30, 0.02), voxPhong(SUIT_BLACK, 35));
    lapelL.position.set(-0.10, 1.24, 0.13);
    lapelL.rotation.z = -0.08;
    torsoGroup.add(lapelL);
    // Lapel edge highlight
    const lapelEdgeL = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.28, 0.015), voxMat(SUIT_STITCH));
    lapelEdgeL.position.set(-0.055, 1.24, 0.135);
    torsoGroup.add(lapelEdgeL);
    // Right lapel
    const lapelR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.30, 0.02), voxPhong(SUIT_BLACK, 35));
    lapelR.position.set(0.10, 1.24, 0.13);
    lapelR.rotation.z = 0.08;
    torsoGroup.add(lapelR);
    const lapelEdgeR = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.28, 0.015), voxMat(SUIT_STITCH));
    lapelEdgeR.position.set(0.055, 1.24, 0.135);
    torsoGroup.add(lapelEdgeR);

    // --- TIE (Detailed with knot, body, and tip) ---
    // Tie knot (Windsor)
    const tieKnot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.03), voxMat(TIE_RED));
    tieKnot.position.set(0, 1.39, 0.13);
    torsoGroup.add(tieKnot);
    // Tie upper body
    const tieUpper = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.14, 0.02), voxMat(TIE_RED));
    tieUpper.position.set(0, 1.30, 0.13);
    torsoGroup.add(tieUpper);
    // Tie lower body (slightly wider)
    const tieLower = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.02), voxMat(TIE_RED));
    tieLower.position.set(0, 1.12, 0.13);
    torsoGroup.add(tieLower);
    // Tie tip (pointed — narrower at bottom)
    const tieTip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 0.02), voxMat(TIE_DARK));
    tieTip.position.set(0, 1.00, 0.13);
    torsoGroup.add(tieTip);
    // Tie diagonal highlight stripe
    const tieStripe = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.005), voxMat(TIE_SHINE));
    tieStripe.position.set(0, 1.20, 0.142);
    tieStripe.rotation.z = 0.4;
    torsoGroup.add(tieStripe);

    // --- SUIT BUTTONS (Two golden/dark buttons) ---
    const buttonGeo = new THREE.BoxGeometry(0.025, 0.025, 0.01);
    const buttonMat = voxPhong(0x3a3a3e, 60);
    const btn1 = new THREE.Mesh(buttonGeo, buttonMat);
    btn1.position.set(-0.055, 1.12, 0.132);
    torsoGroup.add(btn1);
    const btn2 = btn1.clone();
    btn2.position.y = 1.04;
    torsoGroup.add(btn2);

    // --- BREAST POCKET SQUARE (Small white/colored fold visible in left breast) ---
    const pocketSquare = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.03, 0.01),
      voxMat(SHIRT_WHITE)
    );
    pocketSquare.position.set(-0.13, 1.32, 0.13);
    pocketSquare.rotation.z = 0.1;
    torsoGroup.add(pocketSquare);
    // Pocket square fold peak
    const pocketPeak = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.02, 0.008),
      voxMat(0xf0ece8)
    );
    pocketPeak.position.set(-0.13, 1.345, 0.131);
    torsoGroup.add(pocketPeak);

    // --- BELT (Leather with gold buckle at waist) ---
    const beltMain = new THREE.Mesh(
      new THREE.BoxGeometry(0.44, 0.04, 0.25),
      voxPhong(BELT_BLACK, 35)
    );
    beltMain.position.set(0, 0.87, 0);
    torsoGroup.add(beltMain);
    // Belt buckle (small gold square)
    const beltBuckle = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.035, 0.01),
      voxPhong(BUCKLE_GOLD, 80)
    );
    beltBuckle.position.set(0, 0.87, 0.131);
    torsoGroup.add(beltBuckle);
    // Buckle prong (tiny inner detail)
    const buckleInner = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.025, 0.005),
      voxPhong(0xb8942a, 60)
    );
    buckleInner.position.set(0, 0.87, 0.137);
    torsoGroup.add(buckleInner);

    avatarGroup.add(torsoGroup);

    // ============================================================
    //  ARMS — Jacket sleeves with cuffs and detailed hands
    // ============================================================
    const buildArm = (side: "left" | "right") => {
      const arm = new THREE.Group();
      arm.name = side === "left" ? "leftArm" : "rightArm";
      const sx = side === "left" ? -0.28 : 0.28;
      arm.position.set(sx, 1.15, 0);

      // Shoulder cap (rounded shoulder shape)
      const shoulderCap = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.06, 0.18),
        voxPhong(SUIT_BLACK, 25)
      );
      shoulderCap.position.set(0, 0.28, 0);
      arm.add(shoulderCap);

      // Upper sleeve
      const upperSleeve = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.26, 0.17),
        voxPhong(SUIT_BLACK, 25)
      );
      upperSleeve.position.set(0, 0.12, 0);
      upperSleeve.castShadow = true;
      arm.add(upperSleeve);

      // Lower sleeve
      const lowerSleeve = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.20, 0.16),
        voxPhong(SUIT_BLACK, 25)
      );
      lowerSleeve.position.set(0, -0.10, 0);
      arm.add(lowerSleeve);

      // Shirt cuff (white band visible at wrist)
      const cuff = new THREE.Mesh(
        new THREE.BoxGeometry(0.145, 0.04, 0.165),
        voxMat(SHIRT_WHITE)
      );
      cuff.position.set(0, -0.20, 0);
      arm.add(cuff);
      // Cuff button
      const cuffBtn = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, 0.015, 0.005),
        voxPhong(0x3a3a3e, 60)
      );
      cuffBtn.position.set(side === "left" ? 0.06 : -0.06, -0.20, 0.085);
      arm.add(cuffBtn);

      // Hand (skin-toned with finger definition)
      const hand = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.12, 0.13),
        voxMat(SKIN_BASE)
      );
      hand.position.set(0, -0.28, 0);
      arm.add(hand);
      // Thumb (small protruding block)
      const thumb = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.06, 0.04),
        voxMat(SKIN_BASE)
      );
      thumb.position.set(side === "left" ? 0.065 : -0.065, -0.28, 0.03);
      arm.add(thumb);
      // Finger lines (subtle darker lines on hand front)
      const fingerLines = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.01, 0.005),
        voxMat(SKIN_SHADOW)
      );
      fingerLines.position.set(0, -0.33, 0.068);
      arm.add(fingerLines);

      return arm;
    };

    const leftArm = buildArm("left");
    avatarGroup.add(leftArm);
    const rightArm = buildArm("right");
    avatarGroup.add(rightArm);

    // ============================================================
    //  LEGS — Suit trousers with crease, polished dress shoes
    // ============================================================
    const buildLeg = (side: "left" | "right") => {
      const leg = new THREE.Group();
      leg.name = side === "left" ? "leftLeg" : "rightLeg";
      const sx = side === "left" ? -0.10 : 0.10;
      leg.position.set(sx, 0.44, 0);

      // Upper trouser (thigh)
      const upperTrouser = new THREE.Mesh(
        new THREE.BoxGeometry(0.17, 0.28, 0.19),
        voxPhong(SUIT_BLACK, 20)
      );
      upperTrouser.position.set(0, 0.14, 0);
      upperTrouser.castShadow = true;
      leg.add(upperTrouser);

      // Lower trouser (shin)
      const lowerTrouser = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.26, 0.18),
        voxPhong(SUIT_BLACK, 20)
      );
      lowerTrouser.position.set(0, -0.10, 0);
      leg.add(lowerTrouser);

      // Trouser crease line (front center — pressed crease)
      const creaseLine = new THREE.Mesh(
        new THREE.BoxGeometry(0.005, 0.50, 0.005),
        voxMat(SUIT_STITCH)
      );
      creaseLine.position.set(0, 0.04, 0.095);
      leg.add(creaseLine);

      // Trouser cuff (small bottom fold)
      const trouserCuff = new THREE.Mesh(
        new THREE.BoxGeometry(0.165, 0.03, 0.185),
        voxMat(SUIT_STITCH)
      );
      trouserCuff.position.set(0, -0.23, 0);
      leg.add(trouserCuff);

      // --- DRESS SHOE (Multi-part polished oxford) ---
      // Shoe main body
      const shoeBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.07, 0.24),
        voxPhong(SHOE_BLACK, 55)
      );
      shoeBody.position.set(0, -0.28, 0.02);
      leg.add(shoeBody);
      // Shoe toe cap (slightly lighter or different block)
      const shoeToe = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.06, 0.06),
        voxPhong(SHOE_BLACK, 70)
      );
      shoeToe.position.set(0, -0.28, 0.12);
      leg.add(shoeToe);
      // Shoe sole (dark leather bottom)
      const shoeSole = new THREE.Mesh(
        new THREE.BoxGeometry(0.17, 0.02, 0.26),
        voxMat(SHOE_SOLE)
      );
      shoeSole.position.set(0, -0.325, 0.02);
      leg.add(shoeSole);
      // Shoe heel (raised back)
      const shoeHeel = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.04, 0.06),
        voxMat(SHOE_SOLE)
      );
      shoeHeel.position.set(0, -0.31, -0.09);
      leg.add(shoeHeel);
      // Shoe lace detail (tiny stitch lines on top)
      const laceLine = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.005, 0.10),
        voxMat(0x1a1a1a)
      );
      laceLine.position.set(0, -0.244, 0.03);
      leg.add(laceLine);

      return leg;
    };

    const leftLeg = buildLeg("left");
    avatarGroup.add(leftLeg);
    const rightLeg = buildLeg("right");
    avatarGroup.add(rightLeg);

    // ============================================================
    //  SHADOW & LIGHTING
    // ============================================================
    // Grounding radial shadow cast disc below feet
    const shadowDisc = new THREE.Mesh(
      new THREE.RingGeometry(0.01, 0.40, 24),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    shadowDisc.name = "PLAYER_SHADOW";
    shadowDisc.rotation.x = Math.PI / 2;
    shadowDisc.position.y = 0.02;
    avatarGroup.add(shadowDisc);

    // Dynamic travel lantern spotlight to follow avatar
    const lanternLight = new THREE.PointLight(0xfaf3e0, 1.4, 12);
    lanternLight.name = "PLAYER_LIGHT";
    lanternLight.position.set(0, 1.8, 0.15);
    avatarGroup.add(lanternLight);

    // Subtle ambient rim light on player (warm from below)
    const rimLight = new THREE.PointLight(0xffe8cc, 0.35, 3);
    rimLight.position.set(0, 0.4, 0.3);
    avatarGroup.add(rimLight);

    // Base spawn position matching Entrance Hall
    let pX = playerPosRef.current.x;
    let pZ = playerPosRef.current.z;
    avatarGroup.position.set(pX, 0, pZ);
    scene.add(avatarGroup);


    // --- PERSISTENT CAMERA STATE ---
    const camera = new THREE.PerspectiveCamera(60, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 200);
    const cameraState = {
      orbitAngle: Math.PI,    // behind player facing north
      orbitHeight: 4.0,       // look offset altitude
      orbitDistance: 5.6,     // look zoom span
      minDist: 2.2,
      maxDist: 15.0,
      targetAngle: Math.PI,
      lerpSpeed: 0.08
    };

    // Initial positioning
    function updateCameraPhysics() {
      // Smooth orbit lerping
      cameraState.orbitAngle += (cameraState.targetAngle - cameraState.orbitAngle) * cameraState.lerpSpeed;

      const dx = Math.sin(cameraState.orbitAngle) * cameraState.orbitDistance;
      const dz = Math.cos(cameraState.orbitAngle) * cameraState.orbitDistance;

      camera.position.x = avatarGroup.position.x + dx;
      camera.position.y = avatarGroup.position.y + cameraState.orbitHeight;
      camera.position.z = avatarGroup.position.z + dz;

      // Point towards face altitude
      camera.lookAt(new THREE.Vector3(avatarGroup.position.x, avatarGroup.position.y + 1.2, avatarGroup.position.z));
    }
    updateCameraPhysics();

    // Mouse drag Orbit Controllers
    let isDragging = false;
    let lastX = 0;

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 0) {
        isDragging = true;
        lastX = e.clientX;
      }
    };

    const handleMouseUp = () => { isDragging = false; };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      cameraState.targetAngle -= dx * 0.007; // rotational sensitivity
      lastX = e.clientX;
    };

    const handleWheel = (e: WheelEvent) => {
      cameraState.orbitDistance = Math.max(
        cameraState.minDist,
        Math.min(cameraState.maxDist, cameraState.orbitDistance + e.deltaY * 0.006)
      );
    };

    const canvasElem = canvasRef.current;
    canvasElem.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mousemove", handleMouseMove);
    canvasElem.addEventListener("wheel", handleWheel);


    // --- KEYBOARD CONTROLS MOVEMENT ENGINE ---
    const pressedKeys: { [key: string]: boolean } = {};

    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid firing shortcuts when typing in inputs/textareas
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const k = e.key.toLowerCase();
      pressedKeys[k] = true;
      if (["w", "s", "a", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
        glideTarget.active = false;
      }

      if (k === "e") {
        setPanelOpen(prev => !prev);
      }
      if (e.key === "Escape") {
        setPanelOpen(false);
      }
      if (k === "o") {
        setOracleOpen(prev => !prev);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      pressedKeys[k] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    const currentRoomIdRef = { current: "ENTRANCE" };

    // Grid coordinate waypoints for pathfinding along corridors
    const waypoints: { [key: string]: { x: number, z: number } } = {
      ENTRANCE: { x: 0, z: -30 },
      CORR_ENTRANCE: { x: 0, z: -16 },
      CENTRAL: { x: 0, z: 0 },
      CORR_GALLERY: { x: -20, z: 0 },
      GALLERY: { x: -28, z: 0 },
      CORR_HONORS: { x: -28, z: 11 },
      HONORS: { x: -28, z: 24 },
      CORR_SKILLS: { x: 0, z: 15 },
      SKILLS: { x: 0, z: 30 },
      CORR_ARCHIVE: { x: 20, z: 0 },
      ARCHIVE: { x: 28, z: 0 },
      CORR_PUBLICATIONS: { x: 28, z: 11 },
      PUBLICATIONS: { x: 28, z: 24 },
      CORR_LIBRARY: { x: 0, z: -42 },
      LIBRARY: { x: 0, z: -57 },
      CORR_CONTACT: { x: 0, z: -64 },
      CONTACT: { x: 0, z: -74 },
      CORR_REFLECT: { x: 0, z: -81.5 },
      REFLECTION: { x: 0, z: -92 }
    };

    const connections: { [key: string]: string[] } = {
      REFLECTION: ["CORR_REFLECT"],
      CORR_REFLECT: ["REFLECTION", "CONTACT"],
      CONTACT: ["CORR_REFLECT", "CORR_CONTACT"],
      CORR_CONTACT: ["CONTACT", "LIBRARY"],
      LIBRARY: ["CORR_CONTACT", "CORR_LIBRARY"],
      CORR_LIBRARY: ["LIBRARY", "ENTRANCE"],
      ENTRANCE: ["CORR_LIBRARY", "CORR_ENTRANCE"],
      CORR_ENTRANCE: ["ENTRANCE", "CENTRAL"],
      CENTRAL: ["CORR_ENTRANCE", "CORR_GALLERY", "CORR_ARCHIVE", "CORR_SKILLS"],
      CORR_GALLERY: ["CENTRAL", "GALLERY"],
      GALLERY: ["CORR_GALLERY", "CORR_HONORS"],
      CORR_HONORS: ["GALLERY", "HONORS"],
      CORR_SKILLS: ["CENTRAL", "SKILLS"],
      SKILLS: ["CORR_SKILLS"],
      CORR_ARCHIVE: ["CENTRAL", "ARCHIVE"],
      ARCHIVE: ["CORR_ARCHIVE", "CORR_PUBLICATIONS"],
      CORR_PUBLICATIONS: ["ARCHIVE", "PUBLICATIONS"],
      PUBLICATIONS: ["CORR_PUBLICATIONS"],
      HONORS: ["CORR_HONORS"]
    };

    function findPath(startId: string, endId: string): string[] {
      if (startId === endId) return [endId];
      const queue: string[][] = [[startId]];
      const visited = new Set<string>([startId]);

      while (queue.length > 0) {
        const path = queue.shift()!;
        const last = path[path.length - 1];
        if (last === endId) return path;

        const nexts = connections[last] || [];
        for (const next of nexts) {
          if (!visited.has(next)) {
            visited.add(next);
            queue.push([...path, next]);
          }
        }
      }
      return [endId];
    }

    const glideTarget = {
      path: [] as { x: number, z: number }[],
      currentIndex: 0,
      active: false
    };

    // Teleport routine accessible via scope refs
    const teleportPlayer = (roomId: string) => {
      // Find current zone containing player
      let startZoneId = "ENTRANCE";
      let foundAny = false;
      for (const zone of WALKABLE_ZONES) {
        if (pX >= zone.minX && pX <= zone.maxX && pZ >= zone.minZ && pZ <= zone.maxZ) {
          startZoneId = zone.id;
          foundAny = true;
          break;
        }
      }
      // Failover to finding closest waypoint if floating outside
      if (!foundAny) {
        let minDist = Infinity;
        for (const zone of WALKABLE_ZONES) {
          const wp = waypoints[zone.id];
          if (wp) {
            const distSq = (pX - wp.x) ** 2 + (pZ - wp.z) ** 2;
            if (distSq < minDist) {
              minDist = distSq;
              startZoneId = zone.id;
            }
          }
        }
      }

      const path = findPath(startZoneId, roomId);
      const pathPoints = path.map(zoneId => waypoints[zoneId]).filter(Boolean);

      if (pathPoints.length > 0) {
        // Clear any old key state when initiating auto-navigation
        Object.keys(pressedKeys).forEach(k => {
          pressedKeys[k] = false;
        });

        glideTarget.path = pathPoints;
        glideTarget.currentIndex = 0;
        glideTarget.active = true;

        // Turn player towards first step
        const firstPt = pathPoints[0];
        const dx = firstPt.x - pX;
        const dz = firstPt.z - pZ;
        if (Math.abs(dx) > 0.01 || Math.abs(dz) > 0.01) {
          playerRotRef.current = Math.atan2(dx, dz);
          avatarGroup.rotation.y = playerRotRef.current;
        }

        // Center camera behind player
        cameraState.targetAngle = Math.PI;
        cameraState.orbitAngle = Math.PI;
      }
    };
    teleportFnRef.current = teleportPlayer;


    // --- ADVANCED GAME LOOP ANIMATION FRAME ---
    const clock = new THREE.Clock();
    let walkCycle = 0;
    let isRunning = true;

    function gameLoopAnimation() {
      if (!isRunning) return;
      requestAnimationFrame(gameLoopAnimation);

      const delta = Math.min(0.03, clock.getDelta());
      const runTime = clock.getElapsedTime();

      // Avatar local translations combined from keys
      let moving = false;
      let moveX = 0;
      let moveZ = 0;

      const spd = 10.0 * delta; // Very fast sprint velocity (10.0 m/s)
      const camRad = cameraState.orbitAngle;

      // Handle raw user input interruption during auto-walk
      const isUserPressingMoveKeys = (
        pressedKeys["w"] || pressedKeys["arrowup"] ||
        pressedKeys["s"] || pressedKeys["arrowdown"] ||
        pressedKeys["a"] || pressedKeys["arrowleft"] ||
        pressedKeys["d"] || pressedKeys["arrowright"]
      );

      if (isUserPressingMoveKeys) {
        glideTarget.active = false;
      }

      if (glideTarget.active) {
        const targetPoint = glideTarget.path[glideTarget.currentIndex];
        if (targetPoint) {
          const dx = targetPoint.x - pX;
          const dz = targetPoint.z - pZ;
          const dist = Math.sqrt(dx * dx + dz * dz);

          if (dist > 0.1) {
            // Auto-glide speed synchronized with manual walk velocity (10.0 m/s)
            const step = Math.min(dist, 10.0 * delta); // Very fast auto-navigation speed
            pX += (dx / dist) * step;
            pZ += (dz / dist) * step;
            moving = true; // triggers arm swing walk animations

            // Face movement direction smoothly
            const faceHeading = Math.atan2(dx, dz);
            let diff = faceHeading - playerRotRef.current;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            playerRotRef.current += diff * 0.22; // Smooth but snappy turning rate
            avatarGroup.rotation.y = playerRotRef.current;
          } else {
            pX = targetPoint.x;
            pZ = targetPoint.z;
            if (glideTarget.currentIndex < glideTarget.path.length - 1) {
              glideTarget.currentIndex++;
            } else {
              glideTarget.active = false;
            }
          }
        } else {
          glideTarget.active = false;
        }
        avatarGroup.position.set(pX, 0, pZ);
        playerPosRef.current = { x: pX, z: pZ };
      } else {
        // A/D or ArrowLeft/ArrowRight rotate the player left/right in place
        const turnSpd = 2.8 * delta; // Highly responsive turning rate
        if (pressedKeys["a"] || pressedKeys["arrowleft"]) {
          playerRotRef.current += turnSpd;
          if (!isDragging) {
            cameraState.targetAngle = playerRotRef.current + Math.PI;
          }
        }
        if (pressedKeys["d"] || pressedKeys["arrowright"]) {
          playerRotRef.current -= turnSpd;
          if (!isDragging) {
            cameraState.targetAngle = playerRotRef.current + Math.PI;
          }
        }

        // W/S or ArrowUp/ArrowDown move the player forward/backward relative to their facing direction
        if (pressedKeys["w"] || pressedKeys["arrowup"]) {
          moveX += Math.sin(playerRotRef.current) * spd;
          moveZ += Math.cos(playerRotRef.current) * spd;
          moving = true;
        }
        if (pressedKeys["s"] || pressedKeys["arrowdown"]) {
          moveX -= Math.sin(playerRotRef.current) * spd;
          moveZ -= Math.cos(playerRotRef.current) * spd;
          moving = true;
        }

        // Check wall bounds
        if (moving) {
          const nextX = pX + moveX;
          const nextZ = pZ + moveZ;

          // Strict diagonal corner check + sliding collision
          if (!checkCollision(nextX, nextZ)) {
            pX = nextX;
            pZ = nextZ;
          } else {
            // Diagonal is blocked, check X-sliding
            if (!checkCollision(nextX, pZ)) {
              pX = nextX;
            }
            // Check Z-sliding
            else if (!checkCollision(pX, nextZ)) {
              pZ = nextZ;
            }
          }

          avatarGroup.position.set(pX, 0, pZ);
          playerPosRef.current = { x: pX, z: pZ };
        }

        // Visually rotate the character 180 degrees to face backward (towards the camera)
        // when pressing S / ArrowDown, while keeping the physical playerRotRef stable
        // to prevent camera spin feedback loops!
        let visualRot = playerRotRef.current;
        if (pressedKeys["s"] || pressedKeys["arrowdown"]) {
          visualRot = playerRotRef.current + Math.PI;
        }

        avatarGroup.rotation.y = visualRot;
      }

      // Auto camera rotation and focus zoom-in / zoom-out adjustment when moving
      if (!isDragging) {
        if (moving) {
          // Calculate desired camera angle behind player
          const desiredCamAngle = playerRotRef.current + Math.PI;

          let diffCam = desiredCamAngle - cameraState.targetAngle;
          while (diffCam > Math.PI) diffCam -= Math.PI * 2;
          while (diffCam < -Math.PI) diffCam += Math.PI * 2;

          // Rotate smoothly to trailing view
          cameraState.targetAngle += diffCam * (glideTarget.active ? 0.08 : 0.04);

          // Focus zoom-in: zoom closer when moving and lower the view to focus him
          const targetDist = glideTarget.active ? 3.6 : 4.0;
          const targetHeight = glideTarget.active ? 1.8 : 2.2;
          cameraState.orbitDistance += (targetDist - cameraState.orbitDistance) * 0.05;
          cameraState.orbitHeight += (targetHeight - cameraState.orbitHeight) * 0.05;
        } else {
          // Focus zoom-out: return to showcase high-elevation view when resting
          cameraState.orbitDistance += (5.6 - cameraState.orbitDistance) * 0.03;
          cameraState.orbitHeight += (4.0 - cameraState.orbitHeight) * 0.03;
        }
      }

      // --- VOXEL AVATAR WALK / IDLE ANIMATION ---
      const isTurning = !glideTarget.active && (pressedKeys["a"] || pressedKeys["arrowleft"] || pressedKeys["d"] || pressedKeys["arrowright"]);
      const playWalkAnim = moving || isTurning;

      if (playWalkAnim) {
        // Calibrate limb swing cycle frequency — smooth natural stride animation
        // Slower shuffle stepping when turning in place, full robust swing when walking
        const animSpeed = isTurning && !moving ? 9.0 : 14.0;
        const swingAmp = isTurning && !moving ? 0.35 : 0.65;

        walkCycle += delta * animSpeed;
        const swing = Math.sin(walkCycle) * swingAmp;

        const lArm = avatarGroup.getObjectByName("leftArm");
        const rArm = avatarGroup.getObjectByName("rightArm");
        const lLeg = avatarGroup.getObjectByName("leftLeg");
        const rLeg = avatarGroup.getObjectByName("rightLeg");

        const armSwing = swing * 1.05;
        if (lArm) {
          lArm.rotation.x = armSwing;
          lArm.rotation.z = 0;
        }
        if (rArm) {
          rArm.rotation.x = -armSwing;
          rArm.rotation.z = 0;
        }
        if (lLeg) lLeg.rotation.x = -swing * 0.85;
        if (rLeg) rLeg.rotation.x = swing * 0.85;
      } else {
        // Idle breathing state
        const breathing = Math.sin(runTime * 2.5) * 0.04;
        const lArm = avatarGroup.getObjectByName("leftArm");
        const rArm = avatarGroup.getObjectByName("rightArm");
        if (lArm) { lArm.rotation.x = breathing; lArm.rotation.z = 0; }
        if (rArm) { rArm.rotation.x = breathing; rArm.rotation.z = 0; }

        const lLeg = avatarGroup.getObjectByName("leftLeg");
        const rLeg = avatarGroup.getObjectByName("rightLeg");
        if (lLeg) lLeg.rotation.x = 0;
        if (rLeg) rLeg.rotation.x = 0;
      }

      // Camera positioning update follow
      updateCameraPhysics();

      // Dynamic Room Detection based on walkable zone
      let foundRoomId = currentRoomIdRef.current;
      for (const zone of WALKABLE_ZONES) {
        if (
          pX >= zone.minX &&
          pX <= zone.maxX &&
          pZ >= zone.minZ &&
          pZ <= zone.maxZ
        ) {
          if (!zone.id.startsWith("CORR_")) {
            foundRoomId = zone.id;
            break;
          }
        }
      }

      // Sync React state and triggers via refs safely
      if (foundRoomId !== currentRoomIdRef.current) {
        currentRoomIdRef.current = foundRoomId;
        avatarRoomRef.current = foundRoomId;
        setAvatarRoom(foundRoomId);
        // Map ID to index range index
        const match = ROOMS_CONFIG.find(r => r.id === foundRoomId);
        if (match) {
          onRoomChangeRef.current(match.num);
        }
      }

      // Ambient celestial spin (stars rotating)
      if (starField) {
        starField.rotation.y = runTime * 0.012;
      }

      // Ambient Lights flickering animations
      flickerLights.forEach(item => {
        const tVal = runTime * 6.5 + item.seed;
        item.light.intensity = 1.2 + Math.sin(tVal) * 0.22 + Math.sin(tVal * 1.8) * 0.08;
      });

      // Ambient rotating items (crystals, globe etc.)
      rotatingObjects.forEach(obj => {
        obj.rotation.y += delta * 0.45;
        obj.rotation.z += delta * 0.12;
      });

      // Float dust loops upward
      dustParticles.forEach(dust => {
        dust.mesh.position.y += delta * 0.22;
        if (dust.mesh.position.y > dust.maxY) {
          dust.mesh.position.y = dust.startY;
        }
        // Shimmer opacity
        if (dust.mesh.material instanceof THREE.Material) {
          dust.mesh.material.opacity = 0.25 + Math.sin(runTime + dust.seed) * 0.15;
        }
      });

      renderer.render(scene, camera);
    }

    gameLoopAnimation();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isRunning = false;
      } else {
        if (!isRunning) {
          isRunning = true;
          clock.getDelta();
          gameLoopAnimation();
        }
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // --- RESPONSIVE WRAP RESparsing OBSERVER ---
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        }
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // CLEANUP DISPOSAL
    return () => {
      isRunning = false;
      if (typewriterIntervalRef.current) {
        clearInterval(typewriterIntervalRef.current);
      }
      resizeObserver.disconnect();
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);

      if (canvasElem) {
        canvasElem.removeEventListener("mousedown", handleMouseDown);
        canvasElem.removeEventListener("wheel", handleWheel);
      }

      // Dispose Three.js heap
      scene.clear();
      renderer.dispose();
    };
  }, []);

  // Synchronize side overlay trigger when currentRoom index parameter is changed relative to navbar click teleports
  useEffect(() => {
    const activeConfig = ROOMS_CONFIG.find(r => r.num === currentRoom);
    if (activeConfig && activeConfig.id !== avatarRoomRef.current) {
      if (teleportFnRef.current) {
        teleportFnRef.current(activeConfig.id);
      }
    }
  }, [currentRoom]);

  // Calculate current SVG coordinates translate variables to animate the minimap indicator
  const mapWidth = 160;
  const mapHeight = 160;
  // bounds ranges in 3D: Z in [-100, 40], X in [-40, 40]
  // Let's projects coordinates to a tidy SVG coordinate system
  const svgScaleX = mapWidth / 100;
  const svgScaleZ = mapHeight / 140;

  const playerSvgX = (playerPosRef.current.x + 50) * svgScaleX;
  const playerSvgZ = (playerPosRef.current.z + 100) * svgScaleZ;

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full select-none overflow-hidden bg-palace-void">
      {/* 3D WEBGL WEB CANVAS RENDERELEMENT */}
      <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing text-palace-gold" />

      {/* --- FLOATING CONTROLS HUD --- */}

      {/* Real-time active Room Pinned Plate top center */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-30 px-4 md:px-6 py-2.5 md:py-3 bg-palace-stone/95 border border-palace-gold/30 rounded shadow-[0_12px_40px_rgba(0,0,0,0.9)] flex flex-col items-center gap-1 backdrop-blur-md text-center pointer-events-none w-[90%] max-w-[280px] md:max-w-[320px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-palace-amber animate-ping" />
          <h1 className="font-display text-[11px] md:text-sm tracking-[0.25rem] text-palace-gold-bright uppercase leading-none font-bold">
            {getRoomTitle(avatarRoom)}
          </h1>
        </div>
        <p className="font-accent text-[9.5px] italic text-[#FAF3E0]/70 uppercase tracking-widest leading-none mt-1">
          {avatarRoom.startsWith("CORR_") ? "Grand corridor connection" : `Palace chamber ${ROOMS_CONFIG.find(r => r.id === avatarRoom)?.num || 1} of 9`}
        </p>
      </div>

      {/* Teleport flash prompt */}
      {teleportMsg && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-40 px-5 py-2.5 bg-palace-crimson/90 border border-white/20 rounded shadow-2xl text-white font-accent text-xs tracking-widest uppercase animate-pulse">
          {teleportMsg}
        </div>
      )}

      {/* --- UNIFIED LEFT SIDEBAR HUD --- */}
      <div className="desktop-hud-sidebar fixed left-6 top-6 bottom-6 z-30 flex-col gap-3 w-64 md:w-72 pointer-events-none select-none">

        {/* Ornate Title Plaque (Banner Title) */}
        <div className="bg-[#140e0a]/95 border-2 border-palace-gold/45 py-2.5 px-4.5 shadow-[0_10px_35px_rgba(0,0,0,0.85)] rounded text-center pointer-events-auto w-full transition-all duration-350 flex-shrink-0 relative overflow-hidden flex flex-col items-center justify-center">
          {/* Subtle gold shimmering top lighting line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-palace-gold-bright to-transparent animate-pulse" />

          {/* Majestic Royal Crown/Crest Icon */}
          <div className="flex items-center justify-center mb-1.5">
            <Sparkles className="w-4 h-4 text-palace-gold-bright animate-pulse" />
          </div>

          {/* Center Title with gold-shimmer-text and proper large Cinzel Decorative styling */}
          <h1 className="font-display text-sm md:text-[15.5px] font-black tracking-[0.12em] leading-none select-none uppercase gold-shimmer-text">
            PRRANITH SWARGAM
          </h1>

          {/* Symmetrical divider line */}
          <div className="h-[1px] w-28 bg-gradient-to-r from-transparent via-palace-gold to-transparent my-2" />

          {/* Symmetrical Subtitle Tagline */}
          <p className="font-accent text-[9px] md:text-[9.5px] tracking-[0.18em] text-[#FAF3E0]/75 uppercase leading-normal select-none font-extrabold">
            Interactive 3D Game Portfolio
          </p>
        </div>

        {/* Premium Scrollable Room Navigation Menu */}
        <div className="flex-1 min-h-[100px] flex flex-col gap-1 p-2 bg-[#1C1510]/95 border border-palace-gold/20 rounded shadow-xl overflow-y-auto no-scrollbar pointer-events-auto transition-all duration-300">
          {ROOMS_CONFIG.map((rc) => {
            const r = {
              1: { name: "Grand Entrance" },
              2: { name: "Education Library" },
              3: { name: "Experience Hall" },
              4: { name: "Publications Wing" },
              5: { name: "Skills Chamber" },
              6: { name: "Projects Hall" },
              7: { name: "Achievements Hall" },
              8: { name: "Contact Chamber" },
              9: { name: "Reflection Sanctuary" }
            }[rc.num] || { name: rc.name };
            const isActive = currentRoom === rc.num;
            return (
              <button
                key={rc.num}
                onClick={() => onRoomChange(rc.num)}
                className={`flex flex-col text-left px-3.5 py-3 transition-all text-xs font-accent tracking-wide uppercase cursor-pointer rounded-sm select-none border ${isActive
                  ? "bg-gradient-to-r from-palace-crimson/95 to-[#4A1010]/95 text-[#FAF3E0] border-palace-gold-bright/60 shadow-[0_4px_12px_rgba(122,31,31,0.45)] font-black"
                  : "bg-black/50 border-palace-gold/30 text-palace-cream hover:bg-black/80 hover:border-palace-gold/60 hover:text-white"
                  }`}
              >
                <span className="text-[11.5px] md:text-[12.5px] font-bold tracking-widest leading-none">
                  {rc.num}. {r.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Email Envelope Direct Certification badge */}
        <div className="pointer-events-auto w-full flex-shrink-0">
          <a
            href="mailto:swargamprranith1@gmail.com"
            className="block text-center py-2 border border-palace-gold/25 hover:border-white bg-[#140e0a] text-palace-gold-bright text-[9px] tracking-wider uppercase font-accent font-black transition-all rounded hover:scale-101"
          >
            Email Envelope
          </a>
        </div>

        {/* Chatbot has been moved to a stunning center-aligned blur modal overlay to keep the sidebar extremely clean and cohesive. */}

        {/* Sleek bottom control panel HUD */}
        <div className="bg-[#1C1510]/95 border border-palace-gold/30 rounded p-3.5 shadow-[0_12px_45px_rgba(0,0,0,0.9)] flex items-center justify-between gap-3 pointer-events-auto w-full relative overflow-hidden backdrop-blur-md">
          {/* Insignia border highlights */}
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-palace-gold via-palace-gold-bright to-palace-gold" />

          <button
            onClick={() => setPanelOpen(!panelOpen)}
            className={`flex-1 py-3 px-4 rounded font-accent uppercase text-[11px] font-extrabold tracking-widest cursor-pointer transition-all border leading-none ${panelOpen
              ? "bg-gradient-to-r from-palace-crimson to-[#4A1010] border-palace-gold text-[#FAF3E0] shadow-[0_4px_10px_rgba(122,31,31,0.35)]"
              : "bg-palace-gold/10 hover:bg-palace-gold/25 border border-palace-gold/40 text-palace-gold-bright hover:text-white"
              }`}
          >
            VIEW DETAILS (E)
          </button>

          <button
            onClick={() => setOracleOpen(!oracleOpen)}
            className={`flex-1 py-3 px-4 rounded font-accent uppercase text-[11px] font-extrabold tracking-widest cursor-pointer transition-all border leading-none ${oracleOpen
              ? "bg-gradient-to-r from-palace-gold-deep via-palace-gold to-palace-gold-deep border-white text-stone-900 shadow-[0_4px_10px_rgba(201,168,76,0.35)]"
              : "bg-palace-crimson/20 hover:bg-palace-crimson/40 border border-[#7A1F1F]/55 text-palace-gold-bright hover:text-white"
              }`}
          >
            ASK CHATBOT (O)
          </button>
        </div>
      </div>


      {/* --- INTEGRATED TOP-DOWN MINIMAP --- */}
      <div className="desktop-hud-minimap fixed bottom-6 right-6 z-40 bg-palace-stone/95 border border-palace-gold/30 rounded shadow-[0_15px_40px_rgba(0,0,0,0.95)] p-2.5 flex-col items-center pointer-events-auto">
        <div className="flex items-center gap-1.5 mb-1.5 z-10 w-full justify-between">
          <span className="font-display text-[9px] tracking-wider text-palace-gold font-black uppercase">
            Symmetrical Top-down Map
          </span>
          <Compass className="w-3.5 h-3.5 text-palace-gold animate-pulse shrink-0" />
        </div>

        <div className="relative w-40 h-40 border border-white/5 bg-black/50 overflow-hidden rounded">
          {/* SVG Floor outline drawing */}
          <svg className="w-full h-full" viewBox="0 0 160 160">
            {/* Draw Rooms */}
            {ROOMS_CONFIG.map(r => {
              const isCurrent = avatarRoom === r.id;
              // Map 3D positions to localized layout bounds
              const rx = (r.center.x + 38) * 1.8 + 10;
              const rz = (r.center.z + 98) * 1.1 + 8;
              let rw = 18;
              let rh = 18;

              if (r.id === "ENTRANCE") { rw = 20; rh = 20; }
              else if (r.id === "CENTRAL") { rw = 22; rh = 22; }
              else if (r.id === "REFLECTION") { rw = 16; rh = 16; }

              return (
                <rect
                  key={r.id}
                  x={rx}
                  y={rz}
                  width={rw}
                  height={rh}
                  className="transition-colors duration-400"
                  fill={isCurrent ? "rgba(232, 146, 42, 0.22)" : "rgba(201,168,76,0.06)"}
                  stroke={isCurrent ? "#FAF3E0" : "rgba(201,168,76,0.4)"}
                  strokeWidth={isCurrent ? "1" : "0.5"}
                  onClick={() => triggerTeleport(r.id)}
                  style={{ cursor: "pointer" }}
                />
              );
            })}

            {/* Connecting Channels corridors paths */}
            <path
              d="M 80,48 L 80,60 M 80,80 L 80,105 M 34,80 L 70,80 M 100,80 L 126,80 M 34,80 L 34,103 M 126,80 L 126,103 M 80,126 L 80,140 M 80,148 L 80,155"
              fill="none"
              stroke="rgba(201,168,76,0.25)"
              strokeWidth="2.5"
            />

            {/* Glowing Tracker Dot of player position */}
            <circle
              cx={playerSvgX}
              cy={playerSvgZ}
              r="4.2"
              fill="#FAF3E0"
              className="animate-pulse shadow"
              style={{
                transform: `rotate(${playerRotRef.current + Math.PI}rad)`,
                transformOrigin: `${playerSvgX}px ${playerSvgZ}px`,
                filter: "drop-shadow(0 0 4px #F0CC6A)"
              }}
            />
          </svg>
        </div>

        {/* Room teleport pill buttons list inside Map container */}
        <div className="flex flex-wrap gap-1 mt-2 max-w-[172px] justify-center text-[7.5px] font-accent">
          {ROOMS_CONFIG.map(r => (
            <button
              key={r.id}
              onClick={() => triggerTeleport(r.id)}
              className={`p-1 border text-[8.5px] leading-none text-center cursor-pointer uppercase ${avatarRoom === r.id
                ? "bg-palace-gold text-stone-900 border-white font-black"
                : "bg-black/55 text-palace-cream/60 border-palace-gold/30 hover:border-palace-gold-bright hover:text-white"
                }`}
            >
              {r.id.substring(0, 3)}
            </button>
          ))}
        </div>
      </div>


      {/* --- CENTRAL 80% SCREEN ROOM DETAILED OVERLAY MODAL --- */}
      {panelOpen && (
        <div className="fixed inset-0 z-40 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 select-text pointer-events-auto transition-all duration-300">

          {/* Modal Container Card (covers ~80% of screen) */}
          <div
            className="central-dossier-modal relative w-[92%] max-w-5xl h-[85vh] bg-[#1C1510]/98 border-2 border-palace-gold/35 rounded-lg shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden align-top transition-all duration-300 animate-scaleIn"
            style={{
              maxHeight: "90vh",
            }}
          >
            {/* Clear close button in top right of modal */}
            <button
              onClick={() => setPanelOpen(false)}
              className="absolute top-5 right-5 w-10 h-10 border border-[#7a1f1f]/30 hover:border-white rounded text-palace-gold-bright hover:text-[#FAF3E0] flex items-center justify-center cursor-pointer select-none bg-[#140e0a]/90 transition-all focus:outline-none hover:scale-105 shadow z-50"
              title="Close Dossier"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Scrollable Modal Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-6 md:px-12 md:py-12 flex flex-col gap-6 md:gap-8">

              {/* Room Header Banner */}
              <div className="text-center mt-6 select-none">
                <p className="font-accent text-xs md:text-sm tracking-[0.25em] text-palace-gold uppercase leading-normal font-extrabold">
                  CHAMBER {ROOMS_CONFIG.find(r => r.id === avatarRoom)?.num || 1} — ACTIVE
                </p>
                <h2 className="font-display text-[19px] sm:text-[22px] md:text-[28px] text-palace-gold-bright uppercase tracking-[0.08em] leading-tight mt-2.5 gold-shimmer-text">
                  {getRoomTitle(avatarRoom)}
                </h2>
                <div className="h-[1.5px] w-36 bg-gradient-to-r from-transparent via-palace-gold to-transparent mx-auto my-4.5" />
                <p className="font-serif italic text-[14.5px] md:text-[16px] text-palace-cream leading-relaxed max-w-md mx-auto">
                  "{getRoomTagline(avatarRoom)}"
                </p>
              </div>


              {/* --- DYNAMIC RENDER BY ACTIVE CHAMBER --- */}

              {/* 1. GRAND ENTRANCE INNER CONTENT */}
              {avatarRoom === "ENTRANCE" && (
                <div className="flex flex-col gap-6 mt-4">
                  <div className="bg-[#140e0a] border-2 border-palace-gold/25 p-6 rounded-md relative overflow-hidden shadow-lg">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-palace-gold/10 to-transparent rounded-bl-full pointer-events-none" />

                    <h3 className="font-display text-2xl text-palace-gold-bright tracking-widest leading-none mb-1.5 font-bold gold-shimmer-text">
                      PRRANITH SWARGAM
                    </h3>
                    <p className="font-accent text-[13.5px] text-palace-cream/80 tracking-wider uppercase font-bold">
                      Information Technology Student & Engineer
                    </p>

                    <div className="w-16 h-[1.5px] bg-palace-gold my-4" />

                    <p className="font-serif text-[15.5px] leading-relaxed text-palace-cream/95 italic">
                      "{RESUME.personal.summary}"
                    </p>
                  </div>

                  {/* Quick Profile dossier card */}
                  <div className="bg-[#140E0A]/90 border border-white/5 p-6 rounded space-y-4 font-accent text-[15px] text-[#FAF3E0]/90 shadow-md">
                    <div className="flex items-center gap-4 border-b border-white/5 pb-3">
                      <MapPin className="w-4.5 h-4.5 text-palace-gold shrink-0" />
                      <span>Hyderabad, Telangana, India</span>
                    </div>
                    <div className="flex items-center gap-4 border-b border-white/5 pb-3">
                      <Mail className="w-4.5 h-4.5 text-palace-gold shrink-0" />
                      <a href={`mailto:${RESUME.personal.email}`} className="text-[#FAF3E0] hover:text-palace-gold-bright transition-colors font-medium">{RESUME.personal.email}</a>
                    </div>
                    <div className="flex items-center gap-4 pb-1">
                      <Phone className="w-4.5 h-4.5 text-palace-gold shrink-0" />
                      <span>{RESUME.personal.phone}</span>
                    </div>
                  </div>

                  {/* Quick credentials navigation links */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 font-accent uppercase text-[12.5px] font-bold tracking-wider">
                    <a
                      href={RESUME.personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-4 bg-[#1C1510] border border-palace-gold/30 hover:border-white text-palace-gold-bright text-center flex items-center justify-center gap-2 rounded transition-all hover:scale-[1.02] shadow"
                    >
                      <Linkedin className="w-4 h-4 shrink-0" />
                      <span>LinkedIn Seal</span>
                    </a>
                    <a
                      href={RESUME.personal.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-4 bg-[#1C1510] border border-palace-gold/30 hover:border-white text-palace-gold-bright text-center flex items-center justify-center gap-2 rounded transition-all hover:scale-[1.02] shadow"
                    >
                      <Github className="w-4 h-4 shrink-0" />
                      <span>GitHub Archive</span>
                    </a>
                  </div>
                </div>
              )}

              {/* 2. CENTRAL HALL */}
              {avatarRoom === "CENTRAL" && (
                <div className="bg-[#140e0a] border border-palace-gold/20 p-6 rounded space-y-6 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-palace-gold to-transparent" />

                  <div className="space-y-1.5 select-none">
                    <h4 className="font-display text-base text-palace-gold-bright tracking-[0.2em] uppercase font-bold leading-none">
                      EXHIBITION PORTFOLIO DIRECTORY
                    </h4>
                    <p className="font-accent text-[11px] text-[#FAF3E0]/50 tracking-wider uppercase font-bold">
                      Royal Spatial Guide & Teleport Matrix
                    </p>
                  </div>

                  <p className="font-serif text-[15px] leading-relaxed text-[#FAF3E0]/90">
                    This spatial palace is a virtual curation of <strong className="text-palace-gold-bright">Prranith Swargam's</strong> software engineering achievements and AI research. Cross the thresholds by walking your avatar into each corridor, or tap any gallery wing below to teleport there instantly.
                  </p>

                  <div className="space-y-4 pt-1">
                    {[
                      {
                        id: "LIBRARY",
                        title: "South Gate: Education Library",
                        desc: "Formal Information Technology studies, course curriculums, and scholarly foundations.",
                        icon: <BookOpen className="w-4.5 h-4.5 text-palace-gold shrink-0" />,
                      },
                      {
                        id: "ARCHIVE",
                        title: "East Wing: Experience Hall",
                        desc: "Sentinel360 C++ security frameworks, Amazon ML research cohorts, and R&D cyber intelligence loggings.",
                        icon: <Terminal className="w-4.5 h-4.5 text-palace-gold shrink-0" />,
                      },
                      {
                        id: "PUBLICATIONS",
                        title: "Manuscript: Publications Wing",
                        desc: "A dedicated academic archive of Google Earth Engine paddy field mapping U-Net and Windows security monographs.",
                        icon: <BookOpen className="w-4.5 h-4.5 text-palace-gold shrink-0" />,
                      },
                      {
                        id: "SKILLS",
                        title: "North Wing: Skills Chamber",
                        desc: "A meticulous registry of AI models, backend clusters, data structures, and system design pipelines.",
                        icon: <Cpu className="w-4.5 h-4.5 text-palace-gold shrink-0" />,
                      },
                      {
                        id: "GALLERY",
                        title: "West Wing: Projects Hall",
                        desc: "Exhibiting machine learning implementations, tumor segmentation platforms, and autonomous delivery rovers.",
                        icon: <Layout className="w-4.5 h-4.5 text-palace-gold shrink-0" />,
                      },
                      {
                        id: "HONORS",
                        title: "Honor Sanctuary: Achievements Hall",
                        desc: "LeetCode Guardian credentials (Top 1.02%), national hackathon trophies, and district merit plaques.",
                        icon: <Award className="w-4.5 h-4.5 text-palace-gold shrink-0" />,
                      },
                      {
                        id: "CONTACT",
                        title: "Social Court: Contact Chamber",
                        desc: "A classical mahogany ledger of social seals to send direct electronic mails and link keys.",
                        icon: <Mail className="w-4.5 h-4.5 text-palace-gold shrink-0" />,
                      }
                    ].map((wing) => (
                      <button
                        key={wing.id}
                        onClick={() => triggerTeleport(wing.id)}
                        className="w-full text-left bg-black/45 border border-white/5 hover:border-palace-gold/40 p-4 rounded flex items-start gap-4 transition-all hover:bg-[#1c1510] group cursor-pointer focus:outline-none shadow-sm"
                      >
                        <div className="p-2.5 bg-[#1C1510] border border-palace-gold/15 rounded group-hover:border-palace-gold transition-colors shrink-0">
                          {wing.icon}
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                            <h5 className="font-display text-[13.5px] text-palace-gold-bright group-hover:text-white uppercase tracking-wider font-extrabold transition-colors">
                              {wing.title}
                            </h5>
                            <span className="font-accent text-[10.5px] text-[#FAF3E0]/50 group-hover:text-palace-gold-bright uppercase tracking-widest font-black transition-colors flex items-center gap-1">
                              <span>Teleport</span>
                              <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </div>
                          <p className="font-serif text-[13.5px] leading-relaxed text-[#FAF3E0]/75 group-hover:text-[#FAF3E0]/90 transition-colors">
                            {wing.desc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. GALLERY ROOM (Projects Cards list) */}
              {avatarRoom === "GALLERY" && (
                <div className="flex flex-col gap-6 mt-2">
                  {RESUME.projects.map((proj, idx) => (
                    <div key={proj.id} className="border border-palace-gold/25 hover:border-white rounded overflow-hidden shadow-lg transition-colors">
                      <div className="bg-gradient-to-r from-palace-gold-deep to-[#2B2018] px-5 py-3 border-b border-palace-gold/20 flex justify-between items-center">
                        <span className="font-display text-xs text-palace-gold-bright tracking-wider font-extrabold uppercase">
                          MUSEUM EXHIBIT 0{idx + 1}
                        </span>
                        <span className="font-mono text-[10px] text-[#FAF3E0]/60 font-bold">
                          [HISTORIC SCALE: {proj.year}]
                        </span>
                      </div>

                      <div className="p-6 space-y-4 bg-[#140e0a]">
                        <h3 className="font-display text-[19px] md:text-[21px] text-[#FAF3E0] font-black tracking-wide leading-snug">
                          {proj.title}
                        </h3>
                        <p className="font-accent text-[13.5px] text-palace-gold-bright font-bold tracking-widest uppercase leading-none">
                          {proj.tagline}
                        </p>

                        <div className="w-12 h-[1.5px] bg-[#7A1F1F]/40" />

                        <p className="font-serif text-[15.5px] leading-relaxed text-palace-cream/90 italic">
                          "{proj.description}"
                        </p>

                        <div className="p-4 bg-black/60 border-2 border-[#7A1F1F]/40 text-[14px] font-accent text-palace-gold flex items-start gap-2 rounded shadow-md">
                          <CircleCheck className="w-4.5 h-4.5 text-palace-gold shrink-0 mt-0.5" />
                          <span className="leading-relaxed text-[#FAF3E0]/95">
                            <strong>Operational Value:</strong> {proj.impact}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {proj.tech.map((t) => (
                            <span key={t} className="px-3 py-1 border border-palace-gold/20 text-[#FAF3E0]/80 font-mono text-[10px] bg-black rounded-sm max-w-[140px] truncate leading-none uppercase">
                              {t}
                            </span>
                          ))}
                        </div>

                        {proj.github && (
                          <div className="pt-2">
                            <a
                              href={proj.github}
                              target="_blank"
                              rel="noreferrer"
                              className="font-accent text-[13px] tracking-widest text-[#FAF3E0]/80 hover:text-white border-b border-palace-gold/30 hover:border-white uppercase font-bold inline-flex items-center gap-1.5 leading-none pb-0.5"
                            >
                              <span>Crack source vault</span>
                              <ExternalLink className="w-3.5 h-3.5 text-palace-gold" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 4. SKILLS CHAMBER (Technical core ring stats) */}
              {avatarRoom === "SKILLS" && (
                <div className="flex flex-col gap-6 mt-2">
                  {[
                    { id: "languages", title: "Languages", icon: <Terminal className="w-4.5 h-4.5 text-palace-gold-bright shrink-0" />, skills: RESUME.skills.languages },
                    { id: "cs", title: "Computer Science", icon: <Cpu className="w-4.5 h-4.5 text-palace-gold shrink-0" />, skills: RESUME.skills.computerScience },
                    { id: "aiml", title: "AI / ML", icon: <Sparkles className="w-4.5 h-4.5 text-palace-amber shrink-0 animate-pulse" />, skills: RESUME.skills.aiml },
                    { id: "frameworks", title: "Frameworks & Tools", icon: <Layout className="w-4.5 h-4.5 text-palace-gold-bright shrink-0" />, skills: RESUME.skills.frameworksTools },
                    { id: "cloud", title: "Cloud & Systems", icon: <Compass className="w-4.5 h-4.5 text-palace-gold shrink-0" />, skills: RESUME.skills.cloudSystems }
                  ].map((cat) => (
                    <div key={cat.id} className="bg-[#140e0a] border border-[#FAF3E0]/15 rounded overflow-hidden shadow-md">
                      <div className="bg-gradient-to-r from-[#1C1510] to-[#140e0a] px-4.5 py-3.5 border-b border-white/5 flex items-center gap-2.5">
                        {cat.icon}
                        <h3 className="font-display text-[13px] text-[#FAF3E0] font-black uppercase tracking-wider leading-none">
                          {cat.title}
                        </h3>
                      </div>
                      <div className="p-5 flex flex-wrap gap-2.5 bg-black/45">
                        {cat.skills.map((s) => (
                          <span
                            key={s}
                            className="px-3.5 py-2 bg-[#FAF3E0]/5 border border-palace-gold/25 rounded font-serif text-[14.5px] text-[#FAF3E0]/90 hover:border-palace-gold transition-colors leading-none"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 5. ARCHIVE WING (Job experiences list) */}
              {avatarRoom === "ARCHIVE" && (
                <div className="flex flex-col gap-6 mt-2">
                  {RESUME.experience.map((job) => (
                    <div key={job.id} className="bg-[#140e0a] border-2 border-palace-gold/25 p-6 rounded-md relative overflow-hidden shadow-lg space-y-4">
                      {/* Premium gold gradient background shiner */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-palace-gold/10 to-transparent rounded-bl-full pointer-events-none" />

                      {/* Header containing Duration & Location */}
                      <div className="flex flex-col sm:flex-row justify-between sm:items-start border-b border-white/5 pb-3 gap-3">
                        <div>
                          <p className="font-accent text-[11px] text-palace-gold-bright tracking-widest uppercase font-black leading-none mb-2 select-none">
                            {job.duration} &nbsp;·&nbsp; {job.location}
                          </p>
                          <h3 className="font-display text-xl md:text-2xl text-[#FAF3E0] tracking-wide font-black leading-snug gold-shimmer-text">
                            {job.role}
                          </h3>
                          <p className="font-accent text-[13px] text-palace-gold tracking-widest uppercase font-extrabold mt-1 select-none">
                            {job.company}
                          </p>
                        </div>
                        
                        {/* Elegant micro badge */}
                        <div className="w-10 h-10 rounded bg-[#1C1510] border border-[#7A1F1F]/45 flex items-center justify-center shadow shrink-0">
                          <Terminal className="w-5 h-5 text-palace-gold" />
                        </div>
                      </div>

                      {/* Executive summary block with border-left accent */}
                      <p className="font-serif text-[15px] leading-relaxed text-[#FAF3E0]/85 italic border-l-2 border-[#7A1F1F]/50 pl-3.5 mt-2">
                        "{job.summary}"
                      </p>

                      {/* Clean bullet checklists */}
                      <ul className="space-y-3 pt-1 select-text">
                        {job.highlights.map((point, pi) => (
                          <li key={pi} className="flex gap-3 items-start text-[14.5px] leading-relaxed text-palace-cream/90 font-serif">
                            <span className="text-palace-gold mt-1 select-none">✦</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Key performance stamp banner */}
                      <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#7A1F1F]/15 border border-[#7A1F1F]/35 text-[12.5px] font-accent text-white rounded shadow-sm select-text w-auto mt-2">
                        <Shield className="w-4 h-4 text-palace-gold-bright shrink-0" />
                        <span><strong>KEY METRIC:</strong> {job.keyMetric}</span>
                      </div>

                      {/* Action seals / buttons */}
                      <div className="flex flex-wrap gap-3.5 pt-2 uppercase font-accent text-[11px] font-bold tracking-wider select-none">
                        {job.projectLink && (
                          <a
                            href={job.projectLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 border border-palace-gold/30 hover:border-white text-palace-gold-bright hover:text-[#FAF3E0] bg-black/45 rounded transition-all hover:scale-102 flex items-center gap-1.5 shadow"
                          >
                            <span>Examine Code Vault</span>
                            <ExternalLink className="w-3.5 h-3.5 text-palace-gold" />
                          </a>
                        )}
                        {job.certLink && (
                          <a
                            href={job.certLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 border border-palace-gold/30 hover:border-white text-palace-gold-bright hover:text-[#FAF3E0] bg-black/45 rounded transition-all hover:scale-102 flex items-center gap-1.5 shadow"
                          >
                            <span>Verify Certification</span>
                            <Award className="w-3.5 h-3.5 text-palace-gold-bright" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 6. EDUCATION LIBRARY (The cert scroll scrollbar) */}
              {avatarRoom === "LIBRARY" && (
                <div className="mt-2 flex flex-col gap-6">
                  {/* Card 1: B.Tech Degree */}
                  <div className="bg-[#140e0a] border-2 border-palace-gold/25 p-6 rounded-md relative overflow-hidden shadow-lg">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-palace-gold/10 to-transparent rounded-bl-full pointer-events-none" />



                    <p className="font-accent text-[11px] text-palace-gold-bright tracking-widest font-black uppercase mb-2 select-none">
                      AFFILIATED WITH JAWAHARLAL NEHRU TECHNOLOGICAL UNIVERSITY
                    </p>

                    <h3 className="font-display text-xl md:text-2xl text-palace-gold-bright tracking-widest leading-snug mb-1.5 font-bold gold-shimmer-text">
                      Keshav Memorial Institute of Technology
                    </h3>

                    <p className="font-serif text-[16px] text-palace-cream font-medium italic">
                      {RESUME.education[0].degree}
                    </p>

                    <p className="font-accent text-[13.5px] text-palace-cream/70 tracking-wider uppercase font-bold mt-1">
                      Class of {RESUME.education[0].duration} &nbsp;·&nbsp; Hyderabad
                    </p>

                    <div className="inline-block mt-4 px-4.5 py-2 border border-palace-gold/30 text-palace-gold-bright font-accent text-[12.5px] font-extrabold uppercase tracking-widest bg-black/45 rounded-sm shadow">
                      CUMULATIVE GPA: 8.5 / 10.0
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10">
                      <p className="font-accent text-[11.5px] text-palace-gold-bright tracking-widest uppercase font-black block mb-3">
                        Acquired Curriculum Competency
                      </p>
                      <div className="flex flex-wrap gap-1.5 select-all">
                        {RESUME.education[0].courses.map((course) => (
                          <span
                            key={course}
                            className="text-[12px] font-serif italic text-palace-cream/80 px-2.5 py-1 rounded bg-black/40 border border-palace-gold/15"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Intermediate MPC */}
                  <div className="bg-[#140e0a] border-2 border-palace-gold/25 p-6 rounded-md relative overflow-hidden shadow-lg">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-palace-gold/10 to-transparent rounded-bl-full pointer-events-none" />

                    <p className="font-accent text-[11px] text-palace-gold-bright tracking-widest font-black uppercase mb-2 select-none">
                      Board of Intermediate Education
                    </p>

                    <h3 className="font-display text-xl md:text-2xl text-palace-gold-bright tracking-widest leading-snug mb-1.5 font-bold gold-shimmer-text">
                      Impulse Junior College
                    </h3>

                    <p className="font-serif text-[16px] text-palace-cream font-medium italic">
                      Intermediate — Mathematics, Physics, & Chemistry (MPC)
                    </p>

                    <p className="font-accent text-[13.5px] text-palace-cream/70 tracking-wider uppercase font-bold mt-1">
                      Class of 2021 – 2023 &nbsp;·&nbsp; Hyderabad
                    </p>
                  </div>

                  {/* Card 3: Schooling */}
                  <div className="bg-[#140e0a] border-2 border-palace-gold/25 p-6 rounded-md relative overflow-hidden shadow-lg">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-palace-gold/10 to-transparent rounded-bl-full pointer-events-none" />

                    <p className="font-accent text-[11px] text-palace-gold-bright tracking-widest font-black uppercase mb-2 select-none">
                      Central Board of Secondary Education (CBSE)
                    </p>

                    <h3 className="font-display text-xl md:text-2xl text-palace-gold-bright tracking-widest leading-snug mb-1.5 font-bold gold-shimmer-text">
                      SSR Discovery CBSE School
                    </h3>

                    <p className="font-serif text-[16px] text-palace-cream font-medium italic">
                      Secondary Schooling
                    </p>

                    <p className="font-accent text-[13.5px] text-palace-cream/70 tracking-wider uppercase font-bold mt-1">
                      Class of 2015 – 2021
                    </p>

                    <div className="inline-flex items-center gap-1.5 mt-4 px-3 py-1.5 border border-palace-crimson/50 text-palace-cream font-accent text-[12px] font-extrabold uppercase tracking-widest bg-palace-crimson/25 rounded-sm shadow">
                      <Award className="w-3.5 h-3.5 text-palace-amber animate-pulse" />
                      <span>District 3rd Rank</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 7. HALL OF HONORS (Trophies panel) */}
              {avatarRoom === "HONORS" && (
                <div className="flex flex-col gap-6 mt-2">
                  {RESUME.achievements.map((ach) => (
                    <div
                      key={ach.id}
                      className="bg-[#140e0a] border border-palace-gold/25 hover:border-white rounded overflow-hidden shadow-xl"
                    >
                      {/* Trophy showcase header banner */}
                      <div className="bg-gradient-to-r from-palace-gold-deep via-palace-gold to-palace-gold-deep px-5 py-3 text-center text-stone-900 border-b border-palace-gold/20">
                        <h4 className="font-display text-[12px] md:text-sm font-black tracking-widest uppercase">
                          {ach.title}
                        </h4>
                      </div>

                      <div className="p-6 flex flex-col justify-between gap-4 bg-black/45">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-start border-b border-white/5 pb-4 gap-3">
                          <div className="w-12 h-12 rounded-full bg-[#140e0a] border-2 border-palace-gold flex items-center justify-center shadow shrink-0">
                            {ach.id === "lc-guardian" ? (
                              <Trophy className="w-5.5 h-5.5 text-palace-gold-bright animate-pulse" />
                            ) : (
                              <Award className="w-5.5 h-5.5 text-palace-amber" />
                            )}
                          </div>

                          <div className="text-left sm:text-right">
                            <span className="font-accent text-[9.5px] text-[#FAF3E0]/50 tracking-widest uppercase font-bold block">
                              Conferred By
                            </span>
                            <span className="font-accent text-[13.5px] text-white font-extrabold pb-0.5 tracking-wide">
                              {ach.organisation}
                            </span>
                          </div>
                        </div>

                        <p className="font-serif text-[15px] leading-relaxed text-[#FAF3E0]/90 italic">
                          "{ach.description}"
                        </p>

                        {ach.metric && (
                          <div className="p-2.5 bg-[#7A1F1F]/20 border border-[#7A1F1F]/35 text-[13px] font-accent text-white rounded shadow-sm">
                            🛡️ key Metric: <strong>{ach.metric}</strong>
                          </div>
                        )}

                        {ach.link && (
                          <div className="pt-2 select-none">
                            <a
                              href={ach.link}
                              target="_blank"
                              rel="noreferrer"
                              className="font-accent text-[12px] tracking-widest text-[#FAF3E0] hover:text-[#FAF3E0] hover:border-white border-b border-palace-gold/30 uppercase font-black"
                            >
                              Verify Medal seal [→]
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 10. PUBLICATIONS WING */}
              {avatarRoom === "PUBLICATIONS" && (
                <div className="flex flex-col gap-6 mt-2">
                  <div className="bg-[#140e0a] border border-palace-gold/20 p-6 rounded space-y-5">
                    <h3 className="font-display text-[13px] text-palace-gold-bright tracking-widest uppercase font-extrabold leading-none pb-2.5 border-b border-white/5 flex items-center gap-2.5">
                      <BookOpen className="w-4.5 h-4.5 text-palace-gold-bright animate-bounce" />
                      <span>Auteur Research Monographs</span>
                    </h3>
                    {RESUME.research.map((paper) => (
                      <div key={paper.id} className="space-y-2 bg-black/40 p-5 border border-white/5 rounded shadow-sm">
                        <p className="font-accent text-[10px] text-palace-cream tracking-widest uppercase font-black leading-none mb-1.5">
                          {paper.publisher} -- {paper.role}
                        </p>
                        <h4 className="font-serif text-[15.5px] leading-snug text-white font-bold">
                          {paper.title}
                        </h4>
                        <p className="font-serif text-[14px] leading-relaxed text-[#FAF3E0]/80 italic mt-1.5 pb-1">
                          "{paper.summary}"
                        </p>
                        <a
                          href={paper.link}
                          target="_blank"
                          rel="noreferrer"
                          className="font-accent text-[11.5px] tracking-wider text-[#C9A84C] hover:text-white border-b border-palace-gold/30 hover:border-white uppercase font-bold"
                        >
                          Examine manuscript →
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 8. CONTACT CHAMBER */}
              {avatarRoom === "CONTACT" && (
                <div className="flex flex-col gap-6 mt-2">
                  <form onSubmit={handleContactSubmit} className="bg-gradient-to-b from-[#FAF3E0] to-[#EFE3C0] border-2 border-palace-gold rounded p-8 shadow-2xl space-y-5 text-[#2C1E12]">
                    <p className="font-display text-xs tracking-[0.25em] text-[#7A1F1F] font-black uppercase text-center border-b border-[#2C1E12]/15 pb-4 block select-none">
                      DRAFT POST LEDGER STATEMENT
                    </p>

                    {formSent ? (
                      <div className="py-8 text-center space-y-4 select-none">
                        <CircleCheck className="w-12 h-12 text-[#9A2E2E] mx-auto animate-bounce" />
                        <p className="font-display text-sm tracking-wide text-[#7A1F1F] font-black uppercase">
                          LEDGER SEALED!
                        </p>
                        <p className="font-serif italic text-[13.5px] leading-relaxed text-stone-800">
                          Your correspondence has been transcribed into the castle registers. Prranith Swargam shall review your seal shortly.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-1.5">
                          <label className="font-accent text-[13px] font-bold text-stone-900 uppercase tracking-wider block">
                            Your Name
                          </label>
                          <input
                            type="text"
                            required
                            value={mailForm.name}
                            onChange={(e) => setMailForm({ ...mailForm, name: e.target.value })}
                            placeholder="e.g. John Doe, Recruiter..."
                            className="w-full bg-stone-950/5 border-b border-stone-800/25 px-2.5 py-2 text-[14.5px] text-[#2C1E12] font-serif focus:outline-none focus:border-[#7A1F1F] placeholder-stone-500/40"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="font-accent text-[13px] font-bold text-stone-900 uppercase tracking-wider block">
                            Your Email Address
                          </label>
                          <input
                            type="email"
                            required
                            value={mailForm.email}
                            onChange={(e) => setMailForm({ ...mailForm, email: e.target.value })}
                            placeholder="e.g. johndoe@company.com..."
                            className="w-full bg-stone-950/5 border-b border-stone-800/25 px-2.5 py-2 text-[14.5px] text-[#2C1E12] font-serif focus:outline-none focus:border-[#7A1F1F] placeholder-stone-500/40"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="font-accent text-[13px] font-bold text-stone-900 uppercase tracking-wider block">
                            Your Message
                          </label>
                          <textarea
                            rows={3}
                            required
                            value={mailForm.msg}
                            onChange={(e) => setMailForm({ ...mailForm, msg: e.target.value })}
                            placeholder="Write the details of your inquiry or message here..."
                            className="w-full bg-stone-950/5 border-b border-stone-800/25 p-3 text-[14.5px] text-[#2C1E12] font-serif focus:outline-none focus:border-[#7A1F1F] placeholder-stone-500/40 resize-none rounded-sm"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-gradient-to-r from-[#7A1F1F] to-[#5C1515] hover:from-[#9A2E2E] hover:to-[#7A1F1F] text-[#FAF3E0] py-3.5 text-[13px] tracking-widest font-display font-extrabold uppercase border border-[#5E1414] shadow-md transform hover:scale-[1.01] cursor-pointer select-none transition-all focus:outline-none rounded-sm"
                        >
                          SEAL & POST MESSAGE
                        </button>
                      </>
                    )}
                  </form>

                  {/* Grid linkage cards inside contact */}
                  <div className="flex flex-col gap-3.5 font-accent text-[13.5px] font-extrabold tracking-wider uppercase select-none mt-2">
                    <a
                      href={RESUME.personal.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-4.5 bg-black/45 border-2 border-palace-gold/15 hover:border-palace-gold rounded flex items-center justify-between text-[#FAF3E0] transition-all hover:scale-[1.01]"
                    >
                      <span>GitHub Collective Codebase</span>
                      <Github className="w-4.5 h-4.5 text-palace-gold shrink-0" />
                    </a>
                    <a
                      href={RESUME.personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-4.5 bg-black/45 border-2 border-palace-gold/15 hover:border-palace-gold rounded flex items-center justify-between text-[#FAF3E0] transition-all hover:scale-[1.01]"
                    >
                      <span>LinkedIn Global Seal</span>
                      <Linkedin className="w-4.5 h-4.5 text-palace-gold-bright shrink-0" />
                    </a>
                    <a
                      href={RESUME.personal.leetcode}
                      target="_blank"
                      rel="noreferrer"
                      className="p-4.5 bg-black/45 border-2 border-palace-gold/15 hover:border-palace-gold rounded flex items-center justify-between text-[#FAF3E0] transition-all hover:scale-[1.01]"
                    >
                      <span>LeetCode Guardian Profile</span>
                      <Trophy className="w-4.5 h-4.5 text-palace-amber animate-spin shrink-0" style={{ animationDuration: "10s" }} />
                    </a>
                  </div>
                </div>
              )}

              {/* 9. REFLECTION SANCTUARY */}
              {avatarRoom === "REFLECTION" && (
                <div className="bg-[#140e0a] border-2 border-palace-gold/25 p-6 rounded space-y-5 shadow-xl">
                  <h3 className="font-display text-[13.5px] text-palace-gold-bright tracking-widest uppercase font-extrabold leading-none pb-2.5 border-b border-white/5 flex items-center gap-2.5">
                    <Compass className="w-4.5 h-4.5 text-palace-gold animate-spin" style={{ animationDuration: "12s" }} />
                    <span>THE ARCHITECT'S FINAL STATEMENTS</span>
                  </h3>

                  <p className="font-serif text-[16px] leading-relaxed text-[#FAF3E0]/95 italic font-medium">
                    "System discipline is not only compiling bug-free code blocks. It is composing solid foundations that sustain traffic, filter risks, and map our planet's boundaries with precision."
                  </p>

                  <div className="w-16 h-[1.5px] bg-palace-gold my-4" />

                  <p className="font-serif text-[14px] text-[#FAF3E0]/60 leading-relaxed italic">
                    You have arrived at the final chamber. Stand by the mountain sanctuary looking up towards the infinite star coordinates.
                  </p>

                  <div className="pt-2 select-none">
                    <button
                      onClick={() => triggerTeleport("ENTRANCE")}
                      className="w-full py-4 bg-palace-gold hover:bg-white text-stone-900 border border-white/10 rounded font-display text-xs tracking-widest font-black uppercase text-center transition-colors cursor-pointer select-none shadow-md"
                    >
                      RETURN TO ENTRANCE
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Slide overlay collapse handler handle toggled manually */}
      {!panelOpen && (
        <button
          onClick={() => setPanelOpen(true)}
          className="desktop-hud-inspect fixed top-6 right-6 z-40 px-4.5 py-2.5 bg-palace-stone/95 border border-palace-gold/30 hover:border-white text-palace-gold-bright hover:text-[#FAF3E0] rounded shadow-[0_12px_40px_rgba(0,0,0,0.9)] items-center gap-2 cursor-pointer select-none transition-all uppercase tracking-wider font-accent text-xs font-bold"
        >
          <BookOpen className="w-4.5 h-4.5" />
          <span>Inspect Chamber Dossier</span>
        </button>
      )}

      {/* --- CENTRAL SCREEN CHATBOT ORACLE MODAL --- */}
      {oracleOpen && (
        <div className="fixed inset-0 z-55 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 select-text pointer-events-auto transition-all duration-300">

          {/* Modal Container Card */}
          <div
            className="relative w-[92%] max-w-lg h-[65vh] bg-[#1C1510]/98 border-2 border-palace-gold/35 rounded-lg shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden align-top transition-all duration-300 animate-scaleIn"
          >
            {/* Oracle Header */}
            <div className="bg-gradient-to-r from-palace-gold-deep via-palace-gold to-palace-gold-deep px-5 py-4 flex items-center justify-between text-stone-900 border-b border-palace-gold/25 shadow-md flex-shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-stone-900 animate-spin" style={{ animationDuration: "12s" }} />
                <span className="font-display text-xs md:text-sm font-black tracking-[0.18em] uppercase leading-none">
                  THE PALACE ORACLE
                </span>
              </div>
              <button
                onClick={() => setOracleOpen(false)}
                className="text-[#140e0a] hover:text-white font-accent font-black text-sm cursor-pointer focus:outline-none transition-colors p-1"
                title="Exit Chatbot"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Chat Message Logs */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 flex flex-col gap-4">

              {/* Oracle Introduction message */}
              <div className="flex gap-3 items-start w-full bg-black/35 border border-palace-gold/10 p-4.5 rounded-md self-start text-[#FAF3E0]/95 text-[15px] md:text-[16px] leading-relaxed">
                <MessageSquare className="w-5 h-5 text-palace-gold shrink-0 mt-1" />
                <p className="font-serif italic">
                  "Welcome, seeker of coordinates. I can resolve inquiries regarding Prranith's C++ system monitors, ML models, hackathon milestones, or certifications. Ask me any query!"
                </p>
              </div>

              {/* Answer Display Card */}
              <div className="flex gap-3 items-start w-full bg-black/50 border border-palace-gold/20 p-4.5 rounded-md self-start text-[#FAF3E0] text-[15.5px] md:text-[16.5px] leading-relaxed font-serif shadow-inner">
                <MessageSquare className="w-5 h-5 text-palace-gold-bright shrink-0 mt-1" />
                <div>
                  {isOracleLoading ? (
                    <div className="flex items-center gap-2 py-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-palace-gold-bright animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-palace-gold-bright animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-palace-gold-bright animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  ) : (
                    <p className="italic">
                      {displayedOracleReply}
                      {isTyping && (
                        <span className="inline-block w-1.5 h-3.5 bg-palace-gold-bright ml-1.5 animate-pulse rounded-xs align-middle">▮</span>
                      )}
                    </p>
                  )}
                </div>
              </div>

            </div>

            {/* Input Form Area at bottom */}
            <div className="p-5 bg-black/45 border-t border-palace-gold/15 flex-shrink-0">
              <form onSubmit={handleOracleSend} className="flex gap-2">
                <input
                  type="text"
                  value={oracleInput}
                  onChange={(e) => setOracleInput(e.target.value)}
                  placeholder="Ask about Sentinel360, LeetCode accomplishments, etc..."
                  className="flex-1 bg-black/50 border border-[#FAF3E0]/20 hover:border-palace-gold/45 focus:border-palace-gold rounded px-3 py-2.5 text-xs text-[#FAF3E0] focus:outline-none font-sans placeholder-[#FAF3E0]/35 transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-palace-gold-deep via-palace-gold to-palace-gold-deep hover:from-white hover:to-[#FAF3E0] border border-palace-gold/25 font-bold font-accent text-xs tracking-wider text-[#140e0a] rounded transition-all cursor-pointer hover:scale-102 active:scale-95 shadow"
                >
                  ASK
                </button>
              </form>
            </div>

          </div>
        </div>
      )}

      {/* --- MOBILE FLOATING BOTTOM HUD --- */}
      <div className="mobile-hud-bar fixed bottom-6 left-4 right-4 z-40 justify-between gap-2.5 pointer-events-auto">
        <button
          onClick={() => setPanelOpen(true)}
          className="flex-1 py-3.5 px-3 bg-[#1C1510]/95 border border-palace-gold/30 hover:border-palace-gold rounded font-accent uppercase text-[10.5px] font-extrabold tracking-widest text-palace-gold-bright flex items-center justify-center gap-1.5 shadow-2xl backdrop-blur-md cursor-pointer select-none active:scale-95 transition-all"
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span>Dossier</span>
        </button>
        <button
          onClick={() => setOracleOpen(true)}
          className="flex-1 py-3.5 px-3 bg-[#7A1F1F]/95 border border-palace-gold/30 hover:border-palace-gold rounded font-accent uppercase text-[10.5px] font-extrabold tracking-widest text-[#FAF3E0] flex items-center justify-center gap-1.5 shadow-2xl backdrop-blur-md cursor-pointer select-none active:scale-95 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0 animate-pulse text-palace-gold-bright" />
          <span>Oracle</span>
        </button>
        <button
          onClick={() => setMobileNavOpen(true)}
          className="flex-1 py-3.5 px-3 bg-[#140e0a]/95 border border-palace-gold/35 hover:border-white rounded font-accent uppercase text-[10.5px] font-extrabold tracking-widest text-palace-gold flex items-center justify-center gap-1.5 shadow-2xl backdrop-blur-md cursor-pointer select-none active:scale-95 transition-all"
        >
          <Compass className="w-3.5 h-3.5 shrink-0" />
          <span>Chambers</span>
        </button>
      </div>

      {/* --- MOBILE TELEPORT CHAMBERS DRAWER --- */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-black/85 backdrop-blur-md flex items-end justify-center pointer-events-auto select-none">
          <div className="w-full bg-[#1C1510]/98 border-t-2 border-palace-gold/45 rounded-t-2xl shadow-[0_-12px_45px_rgba(0,0,0,0.95)] max-h-[85vh] overflow-y-auto no-scrollbar flex flex-col p-6 space-y-6 animate-slideUp">
            
            {/* Header Plaque inside Drawer */}
            <div className="flex items-center justify-between border-b border-palace-gold/20 pb-4">
              <div className="flex items-center gap-2.5">
                <Compass className="w-5 h-5 text-palace-gold-bright animate-spin" style={{ animationDuration: "12s" }} />
                <div>
                  <h3 className="font-display text-xs tracking-[0.16em] text-palace-gold-bright uppercase leading-none font-bold">Chamber Teleport</h3>
                  <p className="text-[9.5px] font-accent text-[#FAF3E0]/50 tracking-wider mt-1.5 uppercase font-bold">Select destination threshold</p>
                </div>
              </div>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="p-1.5 rounded border border-palace-gold/20 text-palace-gold hover:text-white transition-all cursor-pointer select-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chambers grid */}
            <div className="grid grid-cols-1 gap-2">
              {ROOMS_CONFIG.map((rc) => {
                const r = {
                  1: { name: "Grand Entrance", desc: "Credentials, contacts and summary plaque" },
                  2: { name: "Education Library", desc: "Scholarly degrees and curriculum details" },
                  3: { name: "Experience Hall", desc: "Sentinel360 C++ and corporate projects logs" },
                  4: { name: "Publications Wing", desc: "Published earth engine and Windows security monographs" },
                  5: { name: "Skills Chamber", desc: "AI models, developer frameworks & tools lexicon" },
                  6: { name: "Projects Hall", desc: "AutonomousDelivery rover & ML web segmentations" },
                  7: { name: "Achievements Hall", desc: "LeetCode Guardian and epitomes hackathon honors" },
                  8: { name: "Contact Chamber", desc: "Draft a post ledger background message" },
                  9: { name: "Reflection Sanctuary", desc: "Digital architect final conceptual thoughts" }
                }[rc.num] || { name: rc.name, desc: "" };
                const isActive = avatarRoom === rc.id;
                return (
                  <button
                    key={rc.id}
                    onClick={() => {
                      triggerTeleport(rc.id);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded border transition-all cursor-pointer select-none flex items-start gap-3.5 ${isActive
                      ? "bg-gradient-to-r from-palace-crimson/95 to-[#4A1010]/95 border-palace-gold text-[#FAF3E0] shadow-[0_4px_12px_rgba(122,31,31,0.35)] font-bold"
                      : "bg-black/40 border-palace-gold/25 text-palace-cream hover:bg-black/75 hover:border-palace-gold/45"
                      }`}
                  >
                    <span className="font-display font-black text-sm text-palace-gold-bright pt-0.5 select-none">
                      0{rc.num}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-[12.5px] uppercase font-bold tracking-wider leading-none">
                        {r.name}
                      </h4>
                      <p className={`text-[10px] font-serif leading-tight mt-1 truncate ${isActive ? "text-[#FAF3E0]/70" : "text-palace-cream/50"}`}>
                        {r.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
