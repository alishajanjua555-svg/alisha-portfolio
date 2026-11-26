// 3D rotating orb (Three.js) — gracefully falls back if the CDN is unavailable.
const mount = document.getElementById('three-canvas');
if (mount && window.THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
  camera.position.z = 5;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(mount.clientWidth, mount.clientHeight);
  renderer.setClearColor(0x000000, 0);
  mount.appendChild(renderer.domElement);
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.28, 5), new THREE.MeshStandardMaterial({ color: 0x9b73f4, roughness: 0.25, metalness: 0.72, flatShading: false }));
  scene.add(orb);
  const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.31, 2), new THREE.MeshBasicMaterial({ color: 0xd6b9ff, wireframe: true, transparent: true, opacity: 0.17 }));
  scene.add(wire);
  scene.add(new THREE.PointLight(0xffb6e6, 2, 12));
  const light2 = new THREE.PointLight(0x9570ff, 3, 10); light2.position.set(-3, 2, 3); scene.add(light2);
  scene.add(new THREE.AmbientLight(0xffffff, 0.65));
  const stars = new THREE.BufferGeometry();
  const positions = [];
  for (let i = 0; i < 300; i++) positions.push((Math.random() - .5) * 7, (Math.random() - .5) * 7, (Math.random() - .5) * 5);
  stars.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  scene.add(new THREE.Points(stars, new THREE.PointsMaterial({ color: 0xc9b9ff, size: .018, transparent: true, opacity: .7 })));
  let mouseX = 0, mouseY = 0;
  mount.addEventListener('mousemove', e => { const r = mount.getBoundingClientRect(); mouseX = ((e.clientX-r.left)/r.width-.5)*.7; mouseY = ((e.clientY-r.top)/r.height-.5)*.7; });
  function animate(){ requestAnimationFrame(animate); orb.rotation.y += .0025; orb.rotation.x += .0012; wire.rotation.y -= .0015; orb.rotation.y += mouseX*.002; orb.rotation.x += mouseY*.002; renderer.render(scene,camera); }
  animate();
  window.addEventListener('resize', () => { const w=mount.clientWidth,h=mount.clientHeight; camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h); });
}
// Mobile navigation
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('header nav');
menu?.addEventListener('click', () => nav?.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
// Footer date
document.getElementById('year').textContent = new Date().getFullYear();
