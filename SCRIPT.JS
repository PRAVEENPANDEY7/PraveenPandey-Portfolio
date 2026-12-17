// Three.js floating 3D background + responsive nav + subtle float interactions

function initThreeScene() {
    const canvas = document.getElementById("three-canvas");
    if (!canvas || typeof THREE === "undefined") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (e) {
        return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 16;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const group = new THREE.Group();
    scene.add(group);

    const colors = [0x38bdf8, 0x818cf8, 0x2dd4bf];
    const geometries = [
        new THREE.IcosahedronGeometry(1.45, 0),
        new THREE.OctahedronGeometry(1.15, 0),
        new THREE.TorusGeometry(1.1, 0.28, 12, 32),
        new THREE.IcosahedronGeometry(0.85, 0),
        new THREE.OctahedronGeometry(1.3, 0),
        new THREE.TorusGeometry(0.75, 0.2, 10, 28)
    ];

    const isSmallScreen = window.innerWidth < 768;
    const shapes = [];
    const positions = isSmallScreen
        ? [[-3.5, 4.5, -2], [3.6, 1.5, -4], [-2.8, -3.5, -3], [3.2, -5.2, -2], [0.5, 6.2, -6], [-4.0, -0.5, -5]]
        : [[-7.2, 4.2, -2], [7.4, 2.6, -3], [-6.2, -3.6, -1], [6.6, -4.2, -4], [0.8, 5.8, -6], [-1.5, -5.8, -5]];

    geometries.forEach((geo, idx) => {
        const mat = new THREE.MeshBasicMaterial({
            color: colors[idx % colors.length],
            wireframe: true,
            transparent: true,
            opacity: 0.22
        });
        const mesh = new THREE.Mesh(geo, mat);
        const [x, y, z] = positions[idx];
        mesh.position.set(x, y, z);
        mesh.userData = {
            baseY: y,
            baseX: x,
            speed: 0.45 + idx * 0.11,
            phase: idx * 1.15,
            rotX: 0.002 + idx * 0.0004,
            rotY: 0.003 + idx * 0.0005
        };
        group.add(mesh);
        shapes.push(mesh);
    });

    // Floating 3D depth points
    const particleCount = isSmallScreen ? 90 : 180;
    const pointPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
        pointPositions[i * 3] = (Math.random() - 0.5) * 28;
        pointPositions[i * 3 + 1] = (Math.random() - 0.5) * 22;
        pointPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    const pointGeo = new THREE.BufferGeometry();
    pointGeo.setAttribute("position", new THREE.BufferAttribute(pointPositions, 3));
    const pointMat = new THREE.PointsMaterial({
        color: 0x7dd3fc,
        size: 0.065,
        transparent: true,
        opacity: 0.48
    });
    const points = new THREE.Points(pointGeo, pointMat);
    scene.add(points);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener("mousemove", (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    let scrollOffset = 0;
    window.addEventListener("scroll", () => {
        scrollOffset = window.scrollY * 0.0025;
    }, { passive: true });

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        if (!prefersReducedMotion) {
            shapes.forEach((mesh) => {
                const { baseY, baseX, speed, phase, rotX, rotY } = mesh.userData;
                mesh.position.y = baseY + Math.sin(t * speed + phase) * 0.55;
                mesh.position.x = baseX + Math.cos(t * speed * 0.7 + phase) * 0.28;
                mesh.rotation.x += rotX;
                mesh.rotation.y += rotY;
            });

            points.rotation.y = t * 0.025;
            points.rotation.x = Math.sin(t * 0.08) * 0.05;

            group.rotation.y += (mouseX * 0.14 - group.rotation.y) * 0.03;
            group.rotation.x += (-mouseY * 0.1 - group.rotation.x) * 0.03;
            camera.position.y += (-scrollOffset - camera.position.y) * 0.06;
        }

        renderer.render(scene, camera);
    }

    animate();
}

function initNav() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", String(isOpen));
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const sections = document.querySelectorAll("section[id], footer[id]");
    const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
    if (sections.length && navLinks.length) {
        const setActiveLink = () => {
            const scrollPos = window.scrollY + 110;
            let activeId = "";
            sections.forEach((sec) => {
                if (scrollPos >= sec.offsetTop) activeId = sec.id;
            });
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
            });
        };
        window.addEventListener("scroll", setActiveLink, { passive: true });
        setActiveLink();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initThreeScene();
    initNav();
});
