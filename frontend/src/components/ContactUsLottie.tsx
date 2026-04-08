"use client";

import { useEffect, useState } from 'react';

export default function ContactUsLottie() {
    const [Lottie, setLottie] = useState<any>(null);
    const [animationData, setAnimationData] = useState<any>(null);

    useEffect(() => {
        import('lottie-react').then((mod) => {
            setLottie(() => mod.default);
        }).catch(err => console.error("Failed to load Lottie", err));

        fetch('/animations/contact-us.json')
            .then(res => res.json())
            .then(data => setAnimationData(data))
            .catch(err => console.error("Failed to load animation data", err));
    }, []);

    if (!Lottie || !animationData) {
        return (
            <div className="w-full min-h-[350px] flex items-center justify-center animate-pulse">
                <span className="text-gray-300">Loading animation...</span>
            </div>
        );
    }

    return (
        <div className="w-full max-w-[420px] mx-auto">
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
