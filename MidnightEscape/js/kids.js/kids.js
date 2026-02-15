// kids.js - placeholders for 3 kids
let kids = [];

function spawnKids() {
    for (let i = 0; i < 3; i++) {
        const geometry = new THREE.BoxGeometry(0.8,1.6,0.8);
        const material = new THREE.MeshStandardMaterial({color: 0x5599ff});
        const kid = new THREE.Mesh(geometry, material);
        kid.position.set(-5 + i*5, 0.8, -5 + i*3);
        scene.add(kid);
        kids.push({mesh: kid, rescued: false});
    }
}

function checkRescue() {
    kids.forEach(kid => {
        if (!kid.rescued) {
            const distance = camera.position.distanceTo(kid.mesh.position);
            if (distance < 1.5) {
                kid.rescued = true;
                scene.remove(kid.mesh);
                alert("You rescued a kid!");
            }
        }
    });
}
