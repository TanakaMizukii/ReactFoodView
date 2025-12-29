import { useEffect, useRef } from "react"
import * as THREE from 'three'

export function ThreeSample() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!canvasRef.current) return;
        // init
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        const renderer = new THREE.WebGLRenderer({
            // TSではWebGLRendererはHTMLCanvasElementを要求するため宣言を記述
            canvas: canvasRef.current,
            antialias: true 
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);


        const camera = new THREE.PerspectiveCamera(45, width / height, 0.01, 10);
        camera.position.z = 1;

        const scene = new THREE.Scene();

        const geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
        const material = new THREE.MeshNormalMaterial();
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        // animation
        function animation(time: number) {
            mesh.rotation.x = time / 2000;
            mesh.rotation.y = time / 1000;
            renderer.render(scene, camera);
        }
        renderer.setAnimationLoop(animation);

        window.addEventListener('resize', onResize);
        function onResize() {
            const width = canvasRef.current?.parentElement?.offsetWidth as number;
            const height = canvasRef.current?.parentElement?.offsetHeight as number;
        
            renderer.setSize(width, height);
            renderer.setPixelRatio(window.devicePixelRatio);
        
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        }
    }, []);

    return (
        <div id='wrapper'>
            <canvas id='myCanvas' ref={canvasRef} />
        </div>
    )
}

