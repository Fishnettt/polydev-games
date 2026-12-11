import * as THREE from 'three';
const SPEED = 7;
const FRICTION = 5;
const RADIUS = 0.6;
const BOUNDS = 9;
export class Player {
  constructor() {
    this.mesh = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1d4ed8, emissiveIntensity: 0.5 })
    );
    this.mesh.castShadow = true;
    this.position = new THREE.Vector3(0, RADIUS, 0);
    this.mesh.position.copy(this.position);
    this.velocity = new THREE.Vector3();
  }
  update(dt, input) {
    const acc = new THREE.Vector3(input.move.x * SPEED, 0, -input.move.y * SPEED);
    this.velocity.add(acc.multiplyScalar(dt));
    this.velocity.multiplyScalar(Math.max(0, 1 - FRICTION * dt));
    this.position.add(this.velocity.clone().multiplyScalar(dt));
    this.position.x = Math.max(-BOUNDS, Math.min(BOUNDS, this.position.x));
    this.position.z = Math.max(-BOUNDS, Math.min(BOUNDS, this.position.z));
    this.position.y = RADIUS;
    this.mesh.position.copy(this.position);
    this.mesh.rotation.x += -input.move.y * dt * 3;
    this.mesh.rotation.z += input.move.x * dt * 3;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
