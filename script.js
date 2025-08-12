
const escena = new THREE.Scene();
const renderizador = new THREE.WebGLRenderer();
renderizador.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderizador.domElement);


const ancho = window.innerWidth;
const alto = window.innerHeight;
const camara = new THREE.OrthographicCamera(ancho / -2, ancho / 2, alto / 2, alto / -2, 0.1, 1000);
camara.position.z = 10;


const geometría = new THREE.PlaneGeometry(100, 100); 

const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
const rectángulo = new THREE.Mesh(geometría, material);
escena.add(rectángulo);

function crearTriangulo(x, y, size, profundidad) {
    if (profundidad === 0) return;
    const geoTri = new THREE.CircleGeometry(size, 3);
    const matTri = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });
    const triangulo = new THREE.Mesh(geoTri, matTri);
    triangulo.position.x = x;
    triangulo.position.y = y;
    escena.add(triangulo);
    triangulos.push(triangulo);
    crearTriangulo(x + size * 1.5, y, size * 0.6, profundidad - 1);
}

const triangulos = [];
crearTriangulo(150, 0, 50, 3);
function animacion() {
    requestAnimationFrame(animacion);
    rectángulo.rotation.z += 0.01;
    triangulos.forEach((tri, i) => {
        tri.rotation.z -= 0.02 * (i + 1);
    });
    renderizador.render(escena, camara);
}
animacion();
window.addEventListener('tamañoo', () => {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    camara.left = ancho / -2;
    camara.right = ancho / 2;
    camara.top = alto / 2;
    camara.bottom = alto / -2;
    camara.updateProjectionMatrix();
    renderizador.setSize(ancho, alto);
});