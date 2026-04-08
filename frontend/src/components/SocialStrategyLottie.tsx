"use client";

import { useEffect, useState } from 'react';

export default function SocialStrategyLottie() {
    const [Lottie, setLottie] = useState<any>(null);
    const [animationData, setAnimationData] = useState<any>(null);

    useEffect(() => {
        // Load lottie-react (SVG renderer = crisp at any size)
        import('lottie-react').then((mod) => {
            setLottie(() => mod.default);
        }).catch(err => console.error("Failed to load Lottie", err));

        // Load the animation JSON data
        fetch('/animations/exam-preparation.json')
            .then(res => res.json())
            .then(data => setAnimationData(data))
            .catch(err => console.error("Failed to load animation data", err));
    }, []);

    if (!Lottie || !animationData) {
        return (
            <div className="w-full min-h-[500px] flex items-center justify-center bg-gray-50 rounded-3xl animate-pulse">
                <span className="text-gray-400">Loading animation...</span>
            </div>
        );
    }

    return (
        <div className="w-[140%] lg:w-[160%] -mr-[20%] lg:-mr-[30%]">
            <Lottie
                animationData={animationData}
                loop
                autoplay
                style={{ width: "100%", height: "auto" }}
                rendererSettings={{
                    preserveAspectRatio: "xMidYMid slice",
                }}
            />
        </div>
    );
}
