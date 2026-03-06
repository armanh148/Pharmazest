const container = document.getElementById('three-container');
let scene, camera, renderer, bottle, liquid, cap;

function init() {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(65, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 6); // Set a clean, centered camera position

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.domElement.style.margin = "auto"; // Explicit centering
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const backLight = new THREE.DirectionalLight(0xffffff, 0.8);
    backLight.position.set(-5, 0, -5);
    scene.add(backLight);

    // Bottle Group
    const productGroup = new THREE.Group();

    // Bottle Geometry (Sleek Pharmaceutical Dropper)
    const bottleGeom = new THREE.CylinderGeometry(0.8, 0.8, 3.2, 64);
    const bottleMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.1,
        roughness: 0,
        transmission: 1.0,
        thickness: 1.2,
        transparent: true,
        opacity: 0.25,
        clearcoat: 1,
        ior: 1.5,
        reflectivity: 0.5
    });
    bottle = new THREE.Mesh(bottleGeom, bottleMat);
    productGroup.add(bottle);

    // Liquid inside (Golden Elixir)
    const liquidGeom = new THREE.CylinderGeometry(0.65, 0.65, 2.6, 64);
    const liquidMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37, // Soft Gold
        metalness: 0.6,
        roughness: 0.2,
        transparent: true,
        opacity: 0.9
    });
    liquid = new THREE.Mesh(liquidGeom, liquidMat);
    liquid.position.y = -0.15;
    productGroup.add(liquid);

    // Cap (Matte Black Precision Dropper)
    const capBaseGeom = new THREE.CylinderGeometry(0.85, 0.85, 0.5, 64);
    const capTopGeom = new THREE.CylinderGeometry(0.4, 0.4, 0.8, 64);
    const capMat = new THREE.MeshStandardMaterial({
        color: 0x0a0a0a,
        metalness: 0.8,
        roughness: 0.3
    });

    const capBase = new THREE.Mesh(capBaseGeom, capMat);
    capBase.position.y = 1.85;

    const capTop = new THREE.Mesh(capTopGeom, capMat);
    capTop.position.y = 2.45;

    cap = new THREE.Group();
    cap.add(capBase);
    cap.add(capTop);
    productGroup.add(cap);

    // High fidelity lights
    const spotLight = new THREE.SpotLight(0xffffff, 2);
    spotLight.position.set(2, 5, 2);
    scene.add(spotLight);

    scene.add(productGroup);
    productGroup.position.x = 0; // Centered within the hero-visual-areaow
    // Positioned via CSS flexbox container now

    // Animation
    animate();

    // Mouse Interaction for 3D
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        gsap.to(productGroup.rotation, {
            y: x * 0.5,
            x: y * 0.3,
            duration: 0.8,
            ease: "power2.out"
        });
    });
}

function animate() {
    requestAnimationFrame(animate);

    // Subtle hover animation
    if (bottle && bottle.parent) {
        bottle.parent.position.y = Math.sin(Date.now() * 0.001) * 0.15;
    }

    renderer.render(scene, camera);
}

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
});

// Update Liquid Color Dynamically
window.updateProduct3D = function (colorHex) {
    if (liquid) {
        gsap.to(liquid.material.color, {
            r: new THREE.Color(colorHex).r,
            g: new THREE.Color(colorHex).g,
            b: new THREE.Color(colorHex).b,
            duration: 0.8
        });
    }
};

init();
