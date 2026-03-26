/* THREE is provided by three.min.js in index.html */

const canvas = document.querySelector("#bg");

/* Scene */
const scene = new THREE.Scene();

/* Camera */
// Everything that will be drawn gets added here.
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 5;

/* Renderer */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

/* Galaxy Particles */

const particlesCount = 6000;

const positions = new Float32Array(particlesCount * 3);
const colors = new Float32Array(particlesCount * 3);

const colorInside = new THREE.Color("#ff6030");
const colorOutside = new THREE.Color("#1b3984");

for (let i = 0; i < particlesCount; i++) {

  const i3 = i * 3;

  const radius = Math.random() * 5;
  const spinAngle = radius * 2;

  const branchAngle = (i % 3) * (Math.PI * 2 / 3);

  positions[i3] =
    Math.cos(branchAngle + spinAngle) * radius;

  positions[i3 + 1] =
    (Math.random() - 0.5) * 0.5;

  positions[i3 + 2] =
    Math.sin(branchAngle + spinAngle) * radius;

  const mixedColor = colorInside.clone();
  mixedColor.lerp(colorOutside, radius / 5);

  colors[i3] = mixedColor.r;
  colors[i3 + 1] = mixedColor.g;
  colors[i3 + 2] = mixedColor.b;

}

/* Geometry */

const geometry = new THREE.BufferGeometry();

geometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

geometry.setAttribute(
  "color",
  new THREE.BufferAttribute(colors, 3)
);

/* Material */

const material = new THREE.PointsMaterial({
  size: 0.03,
  vertexColors: true
});

/* Points */

const galaxy = new THREE.Points(geometry, material);

scene.add(galaxy);

/* Mouse interaction */

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (event) => {

  mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 2;

});

/* Resize */

window.addEventListener("resize", () => {

  camera.aspect = window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);

});

/* Animation */

function animate() {

  requestAnimationFrame(animate);

  galaxy.rotation.y += 0.001;

  galaxy.rotation.x += mouseY * 0.02;
  galaxy.rotation.y += mouseX * 0.02;

  renderer.render(scene, camera);

}

animate();