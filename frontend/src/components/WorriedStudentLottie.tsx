"use client";

import { useEffect, useState } from 'react';

export function LottieAnimation() {
    const [LottieReact, setLottieReact] = useState<any>(null);

    useEffect(() => {
        // Dynamic import to prevent SSR issues with dotlottie
        import('@lottiefiles/dotlottie-react').then((mod) => {
            setLottieReact(() => mod.DotLottieReact);
        }).catch(err => console.error("Failed to load Lottie player", err));
    }, []);

    if (!LottieReact) {
        return (
            <div className="w-full h-[400px] flex items-center justify-center bg-gray-50 rounded-3xl animate-pulse">
                <span className="text-gray-400">Loading animation...</span>
            </div>
        );
    }

    return (
        <div className="w-full max-w-lg mx-auto drop-shadow-2xl">
            <LottieReact
                src="/Stressed Woman at work.lottie"
                loop
                autoplay
                style={{ width: '100%', height: '100%' }}
            />
        </div>
    );
}
