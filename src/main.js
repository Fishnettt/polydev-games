import './style.css'
import * as THREE from 'three';
import { initInput, input, resetInput } from './input.js';
import { Player } from './entities/player.js';
import { Orb } from './entities/orb.js';
import { Hazard } from './entities/hazard.js';
import { buildLevel } from './world/level.js';
import { ui, initUI, updateUI, showGameOver, hideGameOver } from './ui.js';

const ORB_COUNT = 8;
const HAZARD_COUNT = 4;
const START_TIME = 60;

const app = document.getElementById('app');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f172a);
scene.fog = new THREE.Fog(0x0f172a, 10, 22);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 11, 14);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = false;
app.appendChild(renderer.domElement);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const level = buildLevel();
scene.add(level);

const player = new Player();
scene.add(player.mesh);

const orbs = Array.from({ length: ORB_COUNT }, () => {
  const o = new Orb(0, 0);
  o.respawn();
  scene.add(o.mesh);
  return o;
});

const hazards = Array.from({ length: HAZARD_COUNT }, () => {
  const h = new Hazard(0, 0);
  h.respawn();
  scene.add(h.mesh);
  return h;
});

let score = 0;
let timeLeft = START_TIME;
let gameOver = false;
let lastTime = performance.now();

initInput();
initUI();
hideGameOver();

ui.restartBtn.addEventListener('click', () => {
  score = 0;
  timeLeft = START_TIME;
  gameOver = false;
  player.position.set(0, 0.6, 0);
  player.velocity.set(0, 0, 0);
  player.mesh.position.copy(player.position);
  orbs.forEach((o) => o.respawn());
  hazards.forEach((h) => h.respawn());
  resetInput();
  hideGameOver();
  updateUI(score, timeLeft);
});

const distSq = (a, b) => {
  const dx = a.x - b.x;
  const dz = a.z - b.z;
  return dx * dx + dz * dz;
};

function loop(now) {
  let dt = (now - lastTime) / 1000;
  lastTime = now;
  dt = Math.min(dt, 0.1);

  if (!gameOver) {
    player.update(dt, input);
    orbs.forEach((o) => o.update(dt));
    hazards.forEach((h) => h.update(dt));

    const playerRadius = 0.6;
    orbs.forEach((o) => {
      if (o.collected) return;
      if (distSq(player.position, o.position) < (playerRadius + 0.4) ** 2) {
        o.collect();
        score += 10;
        o.respawn();
      }
    });

    hazards.forEach((h) => {
      if (distSq(player.position, h.position) < (playerRadius + 0.5) ** 2) {
        timeLeft = Math.max(0, timeLeft - 5);
        h.respawn();
      }
    });

    timeLeft -= dt;
    updateUI(score, timeLeft);

    if (timeLeft <= 0) {
      gameOver = true;
      showGameOver(score);
    }
  }

  const targetCam = new THREE.Vector3(player.position.x, 11, player.position.z + 14);
  camera.position.lerp(targetCam, dt * 4);
  camera.lookAt(player.position);

  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
