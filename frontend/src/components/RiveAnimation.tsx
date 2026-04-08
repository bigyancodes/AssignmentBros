"use client";

import { useRive, Layout, Fit, Alignment } from "@rive-app/react-canvas";

export default function RiveAnimation() {
    const { RiveComponent } = useRive({
        src: "/animations/hard-at-work.riv",
        stateMachines: "State Machine 1",
        autoplay: true,
        layout: new Layout({
            fit: Fit.Contain,
            alignment: Alignment.Center,
        }),
    });

    return (
        <div style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <RiveComponent style={{ width: "100%", height: "100%" }} />
        </div>
    );
}
