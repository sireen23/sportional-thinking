document.getElementById('bodyForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;
    const gender = document.getElementById('gender').value;
  
    // Fetch and display the body model
    fetchBodyModel(height, weight, gender);
  });
  
  function fetchBodyModel(height, weight, gender) {
    const apiUrl = `https://api.bodyvisualiser.com/generate?height=${height}&weight=${weight}&gender=${gender}`;
    console.log('Fetching model with URL:', apiUrl); // Debug message
    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log('Data received:', data); // Debug message
        const modelUrl = data.modelUrl;
        display3DModel(modelUrl);
      })
      .catch(error => {
        console.error('Error fetching body model:', error);
      });
  }
  
  function display3DModel(modelUrl) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('bodyVisualizer').innerHTML = ''; // Clear previous model
    document.getElementById('bodyVisualizer').appendChild(renderer.domElement);
  
    const loader = new THREE.GLTFLoader();
    console.log('Loading model from URL:', modelUrl); // Debug message
    loader.load(modelUrl, function(gltf) {
      scene.add(gltf.scene);
      animate();
    }, undefined, function(error) {
      console.error('Error loading the 3D model:', error);
    });
  
    camera.position.z = 5;
  
    function animate() {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    }
  }
  