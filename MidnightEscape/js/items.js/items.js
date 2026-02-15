// items.js - keys/items to collect
let keys = [];

function spawnKeys() {
    for (let i = 0; i < 5; i++) {
        const geometry = new THREE.BoxGeometry(0.5,0.5,0.5);
        const material = new THREE.MeshStandardMaterial({color: 0x88ccff});
        const key = new THREE.Mesh(geometry, material);
        key.position.set(Math.random()*10-5,0.25,Math.random()*10-5);
        scene.add(key);
        keys.push({mesh: key, collected: false});
    }
}

function checkKeys() {
    keys.forEach(key => {
        if (!key.collected) {
            const distance = camera.position.distanceTo(key.mesh.position);
            if (distance < 1) {
                key.collected = true;
                scene.remove(key.mesh);
                killerSpeed += 0.2; // killer gets faster with each key
                alert("You collected a key!");
            }
        }
    });
}
