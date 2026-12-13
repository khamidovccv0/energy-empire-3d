const GraphicsV7 = (() => {

function texture(type) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = type === "grass" ? "#659b38" : "#267fa8";
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 9000; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 256;

        ctx.fillStyle = type === "grass"
            ? `rgba(40,85,20,${Math.random() * .25})`
            : `rgba(180,230,255,${Math.random() * .12})`;

        ctx.fillRect(x, y, 1 + Math.random() * 3, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(12, 12);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;

    return tex;
}

const grass = texture("grass");
const water = texture("water");

function cloudTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext("2d");

    for (let i = 0; i < 24; i++) {
        const x = 65 + Math.random() * 126;
        const y = 85 + Math.random() * 86;
        const r = 30 + Math.random() * 35;

        const gradient = ctx.createRadialGradient(
            x, y, 0, x, y, r
        );

        gradient.addColorStop(0, "rgba(255,255,255,.8)");
        gradient.addColorStop(.5, "rgba(245,250,255,.4)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 256, 256);
    }

    return new THREE.CanvasTexture(canvas);
}

const cloudMap = cloudTexture();

function cloud(x, y, z, size) {
    const material = new THREE.SpriteMaterial({
        map: cloudMap,
        transparent: true,
        opacity: .85,
        depthWrite: false
    });

    const sprite = new THREE.Sprite(material);
    sprite.position.set(x, y, z);
    sprite.scale.set(size, size * .65, 1);

    return sprite;
}

function ground(width, depth) {
    return new THREE.Mesh(
        new THREE.BoxGeometry(width, 2, depth),
        new THREE.MeshStandardMaterial({
            map: grass,
            roughness: .95
        })
    );
}

function river(width, depth) {
    return new THREE.Mesh(
        new THREE.PlaneGeometry(width, depth),
        new THREE.MeshStandardMaterial({
            map: water,
            color: 0x77c7e8,
            roughness: .22,
            metalness: .12
        })
    );
}

function lighting(renderer, scene, sun) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    scene.background = new THREE.Color(0x91c5e5);
    scene.fog = new THREE.Fog(0x91c5e5, 100, 230);

    sun.intensity = 1.4;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.normalBias = .03;
    sun.shadow.bias = -.0002;
    sun.shadow.radius = 3;
}

function animate(dt) {
    water.offset.x -= dt * .045;
    water.offset.y += dt * .008;
}

return {
    ground,
    river,
    cloud,
    lighting,
    animate
};

})();
