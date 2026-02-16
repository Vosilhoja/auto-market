"use client"

import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';

export default function StarrySky() {
    return (
        <div className="fixed inset-0 -z-10 bg-black">
            <Canvas>
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            </Canvas>
        </div>
    );
}
