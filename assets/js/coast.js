import * as THREE from './vendor/three/three.module.min.js';

const canvas = document.querySelector('.sky');
const control = document.querySelector('.motion');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
if (context) startScene();

function startScene() {
    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, 1, 1, 0, 0.1, 50);
    camera.position.z = 10;
    const time = { value: 0 };
    const wash = new THREE.ShaderMaterial({
        uniforms: { time },
        transparent: true,
        depthWrite: false,
        vertexShader: `
            varying vec2 point;
            void main() {
                point = uv;
                gl_Position = vec4(position.xy, 0., 1.);
            }`,
        fragmentShader: `
            varying vec2 point;
            uniform float time;
            float hash(vec2 p) {
                vec3 a = fract(p.xyx * .1031);
                a += dot(a, a.yzx + 33.33);
                return fract((a.x + a.y) * a.z);
            }
            float noise(vec2 p) {
                vec2 i = floor(p);
                vec2 f = smoothstep(0., 1., fract(p));
                return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
                           mix(hash(i+vec2(0,1)), hash(i+1.), f.x), f.y);
            }
            void main() {
                vec2 p = point * vec2(5., 21.) - vec2(time * .095, 0.);
                float cloud = noise(p) * .7 + noise(p * 2.4) * .3;
                float fog = exp(-pow(abs(point.y - .21) * 9., 2.)) * smoothstep(.22,.76,cloud);
                float grain = hash(gl_FragCoord.xy) - .5;
                float alpha = fog * .48 + abs(grain) * .105;
                vec3 tint = mix(vec3(step(0.,grain)), vec3(1.,.977,.9), fog * .48 / max(alpha,.001));
                gl_FragColor = vec4(tint, alpha);
            }`
    });
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), wash);
    sky.frustumCulled = false;
    sky.renderOrder = -1;
    scene.add(sky);

    // Hinged, swept wings share one mesh shape, mirrored around each body.
    const wing = new THREE.BufferGeometry();
    wing.setAttribute('position', new THREE.Float32BufferAttribute([
        0, -.08, 0, .43, .13, 0, 0, .12, 0,
        .43, .13, 0, 0, -.08, 0, .44, .01, 0,
        .43, .13, 0, .44, .01, 0, 1, -.15, 0
    ], 3));
    const feathers = new THREE.MeshBasicMaterial({
        color: 0x526663, side: THREE.DoubleSide, transparent: true, opacity: .76
    });
    const birds = Array.from({ length: 9 }, (_, i) => {
        const bird = new THREE.Group();
        for (const side of [-1, 1]) {
            const mesh = new THREE.Mesh(wing, feathers);
            mesh.scale.x = side;
            bird.add(mesh);
        }
        bird.scale.setScalar(5 + i % 4);
        scene.add(bird);
        return bird;
    });

    let width, height, frame, previous;
    let visible = true;
    let paused = false;

    function draw() {
        const t = time.value;
        birds.forEach((bird, i) => {
            const phase = t * 4.4 + i * 1.7;
            const offset = (i % 2 ? -1 : 1) * i * 14;
            const x = (width * .27 + t * 19 + 160) % (width + 320) - 160;
            bird.position.set(x - Math.abs(offset), height * .82 + offset * .24 + Math.sin(t + i) * 5, 1);
            bird.rotation.z = .17 * Math.sin(t * .8 + i);
            bird.children.forEach((mesh, side) => {
                mesh.rotation.z = (side ? 1 : -1) * (.22 + .43 * Math.sin(phase));
            });
        });
        renderer.render(scene, camera);
    }

    function animate(now) {
        frame = requestAnimationFrame(animate);
        const elapsed = now - previous;
        if (elapsed < 32) return;
        time.value += Math.min(elapsed, 80) / 1000;
        previous = now;
        draw();
    }

    function sync() {
        cancelAnimationFrame(frame);
        control.hidden = motion.matches;
        control.textContent = paused ? 'Play motion' : 'Pause motion';
        if (!paused && visible && !document.hidden && !motion.matches) {
            previous = performance.now();
            frame = requestAnimationFrame(animate);
        }
    }

    new ResizeObserver(() => {
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        renderer.setSize(width, height, false);
        camera.right = width;
        camera.top = height;
        camera.updateProjectionMatrix();
        draw();
    }).observe(canvas);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    }).observe(canvas);
    control.addEventListener('click', () => {
        paused = !paused;
        sync();
    });
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
}
