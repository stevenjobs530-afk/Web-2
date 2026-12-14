import * as THREE from "three";

// A studio tent with bright softboxes and two dark flags for definition on the glass.
function studioLight() {
  const sheet = document.createElement("canvas");
  sheet.width = 512;
  sheet.height = 256;
  const ctx = sheet.getContext("2d");
  const wash = ctx.createLinearGradient(0, 0, 0, 256);
  wash.addColorStop(0, "#fffaf0");
  wash.addColorStop(0.55, "#8eaaa6");
  wash.addColorStop(1, "#223f3d");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 512, 256);
  for (const x of [20, 188, 300, 420]) {
    ctx.fillStyle = "#112320";
    ctx.fillRect(x, 30, 34, 196);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + 35, 34, 18, 172);
    ctx.fillRect(x + 57, 34, 4, 172);
  }
  const env = new THREE.CanvasTexture(sheet);
  env.colorSpace = THREE.SRGBColorSpace;
  env.mapping = THREE.EquirectangularReflectionMapping;
  return env;
}

function labelTexture() {
  const paper = document.createElement("canvas");
  paper.width = 1024;
  paper.height = 256;
  const ctx = paper.getContext("2d");
  ctx.fillStyle = "#faf7ee";
  ctx.fillRect(0, 0, 1024, 256);
  ctx.textAlign = "center";
  ctx.fillStyle = "#153f3d";
  ctx.font = "italic 82px Georgia, serif";
  ctx.fillText("Studio", 512, 127);
  ctx.font = "22px Georgia, serif";
  ctx.fillText("F R  2 1", 512, 184);
  const texture = new THREE.CanvasTexture(paper);
  texture.colorSpace = THREE.SRGBColorSpace;
  // LatheGeometry starts at the front seam. Centre the type on that seam.
  texture.wrapS = THREE.RepeatWrapping;
  texture.offset.x = .5;
  return texture;
}

export function createBottle(canvas, context) {
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-3, 3, 3, -3, 0.1, 30);
  camera.position.z = 9;
  const group = new THREE.Group();
  scene.add(group);
  scene.environment = studioLight();
  const key = new THREE.DirectionalLight(0xfff5dc, 2.1);
  key.position.set(-4, 5, 4);
  const rim = new THREE.DirectionalLight(0xc9ffff, 2.5);
  rim.position.set(4, 2, -3);
  scene.add(key, rim, new THREE.HemisphereLight(0xfff9f2, 0x517876, 1.15));

  const segments = canvas.clientWidth < 540 ? 48 : 80;
  function lathe(points, material, order = 0) {
    const geometry = new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.renderOrder = order;
    group.add(mesh);
  }

  // Concentric profiles for the pipette, tinted serum and thick glass foot.
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xc7efe6, roughness: 0.085, metalness: 0.28, clearcoat: 1,
    transparent: true, opacity: 0.34, depthWrite: false, envMapIntensity: 1.65,
  });
  const serum = new THREE.MeshPhysicalMaterial({
    color: 0x49a796, roughness: 0.16, transparent: true, opacity: 0.73, depthWrite: false,
    clearcoat: 1, metalness: 0.22, side: THREE.DoubleSide,
  });
  const metal = new THREE.MeshStandardMaterial({
    color: 0xe7d2aa, roughness: 0.22, metalness: 0.94, envMapIntensity: 1.45,
  });
  const ivory = new THREE.MeshStandardMaterial({ color: 0xf5efe3, roughness: 0.54 });
  const label = labelTexture();
  lathe([[0,-1.12],[.054,-1.09],[.076,-.91],[.076,1.13],[0,1.13]],
    new THREE.MeshStandardMaterial({ color: 0xcde8df, metalness: .48, roughness: .12 }));
  lathe([[0,-1.88],[.55,-1.88],[.612,-1.81],[.612,.61],[.6,.63],[.54,.598],[0,.598]], serum);
  lathe([[0,-2.06],[.52,-2.06],[.62,-2.04],[.673,-1.99],[.686,-1.9],[.686,.73],
    [.68,.81],[.65,.87],[.58,.92],[.38,.96],[.355,1],[.355,1.16],[0,1.16]], glass, 1);
  lathe([[.34,-2.048],[.6,-2.048],[.647,-2],[.63,-1.95],[.57,-1.925],[.34,-1.925]], serum);
  lathe([[.34,.965],[.46,.975],[.476,.995],[.476,1.08],[.47,1.09],[.34,1.09]], metal);
  lathe([[.33,1.09],[.46,1.09],[.48,1.11],[.48,1.55],[.47,1.57],[.43,1.58],[0,1.58]], ivory);
  lathe([[.23,1.575],[.31,1.59],[.28,1.62],[.218,1.72],[.209,1.98],[.193,2.07],
    [.155,2.14],[.087,2.187],[0,2.206]], ivory);
  lathe([[.687,-1.61],[.687,-.48]], new THREE.MeshStandardMaterial({ map: label, roughness: .72 }));

  // Render on demand. The canvas has no permanent animation loop or scene textures to download.
  let width = 0, height = 0;
  return {
    draw(progress) {
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        if (!width || !height) return;
        const aspect = width / height;
        camera.top = Math.max(2.75, 1.92 / aspect);
        camera.bottom = -camera.top;
        camera.right = camera.top * aspect;
        camera.left = -camera.right;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 540 ? 1.25 : 1.65));
        renderer.setSize(width, height, false);
      }
      const turn = Math.sin(progress * Math.PI);
      group.rotation.set(.13 + .09 * turn, -.52 + progress * (Math.PI * 2 + .52), -.22 * Math.cos(progress * Math.PI * 3) * (1 - progress));
      group.position.set(.17 * Math.sin(progress * Math.PI * 2), .14 * turn - .05, 0);
      group.scale.setScalar(.94 + .08 * turn);
      renderer.render(scene, camera);
    },
    dispose() {
      group.children.forEach(mesh => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      scene.environment.dispose();
      label.dispose();
      renderer.dispose();
    },
  };
}
