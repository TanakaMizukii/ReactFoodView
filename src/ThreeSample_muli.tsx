import { useEffect, useRef } from "react";
import { initThree, attachResizeHandlers } from "./features/ThreeFunc_test";
import * as THREE from "three";

export default function ThreeView() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!containerRef.current || !canvasRef.current) return;

        const canvasElement = canvasRef.current;
        const rendererOptions = {
            pixelRatioCap: 2,
            alpha: true,
            antialias: true,
            useControls: true,
        };
        const ctx = initThree(canvasElement, rendererOptions);
    
        // シーン作成（元のまま）
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshNormalMaterial();
        const box = new THREE.Mesh(geometry, material);
        ctx.scene.add(box);
    
        // リサイズ監視を開始
        const detach = attachResizeHandlers(ctx, containerRef.current);

        // animation
        function animation(time: number) {
            box.rotation.x = time / 2000;
            box.rotation.y = time / 1000;
            ctx.renderer.render(ctx.scene, ctx.camera);
        }
        ctx.renderer.setAnimationLoop(animation);
        
        return () => {
            detach();
            ctx.dispose();
        };
    }, []);

    return (
        <div className="wrapper" ref={containerRef} >
            <canvas id="myCanvas" ref={canvasRef} />
        </div>
    );
}
