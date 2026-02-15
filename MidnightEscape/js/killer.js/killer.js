// killer.js - basic AI chasing player
let killer, killerSpeed = 1.5;

function spawnKiller() {
    const geometry = new THREE.BoxGeometry(1,2,1);
    const material = new THREE.MeshStandardMaterial({color: 0x223344});
    killer = new THREE.Mesh(geometry, material);
    killer.position.set(5,1,5);
    scene.add(killer);
}

function updateKiller(delta) {
    if (!killer) return;
    const playerPos = camera.position;
    const dir = new THREE.Vector3();
    dir.subVectors(playerPos, killer.position);
    const distance = dir.length();

    if (distance < 20) { // killer detects player
        dir.normalize();
        killer.position.add(dir.multiplyScalar(killerSpeed * delta));
    }

    // Collision / death check
    if (distance < 1.2) {
        alert("Game Over! You were caught by the killer.");
        window.location.reload();
    }
}
