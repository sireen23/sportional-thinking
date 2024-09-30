let scene, camera, renderer, body;

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('container').appendChild(renderer.domElement);

    // Load 3D model
    const loader = new THREE.GLTFLoader();
    loader.load('path/to/3d/model.glb', function (gltf) {
        body = gltf.scene;
        scene.add(body);
        body.scale.set(1, 1, 1);  // Initial scale
        camera.position.z = 5;
        animate();
    }, undefined, function (error) {
        console.error(error);
    });

    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function updateBody() {
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;
    const gender = document.getElementById('gender').value;

    // Scale the model based on height and weight
    const scaleHeight = height / 170;  // Normalize to a base height (e.g., 170 cm)
    const scaleWeight = weight / 70;   // Normalize to a base weight (e.g., 70 kg)
    
    if (body) {
        body.scale.set(scaleWeight, scaleHeight, scaleWeight);
        if (gender === 'male') {
            // Adjust proportions for male
            body.scale.set(scaleWeight * 1.1, scaleHeight, scaleWeight * 1.1);
        } else if (gender === 'female') {
            // Adjust proportions for female
            body.scale.set(scaleWeight, scaleHeight * 0.95, scaleWeight);
        }
    }
}

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

window.onload = init;
