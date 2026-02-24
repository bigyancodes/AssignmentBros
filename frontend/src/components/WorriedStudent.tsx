export function WorriedStudentGraphic() {
    return (
        <div className="relative w-full max-w-md mx-auto xl:max-w-none flex justify-center xl:justify-start">
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 400 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto drop-shadow-xl"
            >
                {/* Background blobs to ground the illustration */}
                <circle cx="200" cy="180" r="140" fill="#EFF6FF" />
                <circle cx="150" cy="120" r="80" fill="#DBEAFE" opacity="0.5" />

                {/* Thought / Worry Bubble */}
                <g className="animate-pulse" style={{ animationDuration: "3s" }}>
                    <path
                        d="M320 80C320 57.9086 337.909 40 360 40C382.091 40 400 57.9086 400 80C400 102.091 382.091 120 360 120C352.378 120 345.247 117.864 339.299 114.156C333.682 122.956 323.708 129 312 129C301.277 129 291.644 123.67 286.095 115.353C283.692 116.591 280.959 117.29 278.069 117.29C269.831 117.29 263.15 110.609 263.15 102.371C263.15 94.1332 269.831 87.452 278.069 87.452C278.631 87.452 279.185 87.4832 279.73 87.5437C283.282 79.5601 291.326 74 300.658 74C301.223 74 301.783 74.0264 302.338 74.0784C305.099 73.1472 307.996 72.65 311 72.6101C311.815 73.0543 312.663 73.5195 313.5 74L320 80Z"
                        fill="white"
                        stroke="#E5E7EB"
                        strokeWidth="2"
                    />
                    <text
                        x="275"
                        y="85"
                        fontSize="16"
                        fill="#EF4444"
                        fontFamily="Arial, sans-serif"
                        fontWeight="bold"
                    >
                        I need the best!
                    </text>
                    {/* Small decorative elements in bubble */}
                    <path d="M360 60 L360 90 M345 75 L375 75" stroke="#F87171" strokeWidth="4" strokeLinecap="round" />
                </g>

                {/* Floating papers indicating chaos */}
                <rect x="50" y="50" width="40" height="50" transform="rotate(-15 50 50)" fill="white" stroke="#E5E7EB" strokeWidth="2" />
                <line x1="55" y1="60" x2="80" y2="60" transform="rotate(-15 50 50)" stroke="#D1D5DB" strokeWidth="2" />
                <line x1="55" y1="70" x2="70" y2="70" transform="rotate(-15 50 50)" stroke="#D1D5DB" strokeWidth="2" />

                <rect x="80" y="240" width="45" height="60" transform="rotate(10 80 240)" fill="white" stroke="#E5E7EB" strokeWidth="2" />
                <line x1="85" y1="250" x2="115" y2="250" transform="rotate(10 80 240)" stroke="#D1D5DB" strokeWidth="2" />
                <line x1="85" y1="260" x2="110" y2="260" transform="rotate(10 80 240)" stroke="#EF4444" strokeWidth="2" />

                {/* Character Head */}
                <circle cx="210" cy="130" r="45" fill="#FCD34D" />

                {/* Hair - Messy */}
                <path d="M165 130 C165 80 255 80 255 130 C265 100 240 80 210 70 C180 80 155 100 165 130 Z" fill="#4B5563" />

                {/* Nervous Sweat Drop */}
                <path d="M165 110 C165 110 160 125 165 125 C170 125 165 110 165 110 Z" fill="#60A5FA" />

                {/* Eyes - Worried */}
                <path d="M185 125 Q195 115 205 125" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M215 125 Q225 115 235 125" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" fill="none" />

                {/* Bags under eyes */}
                <path d="M185 135 Q195 140 205 135" stroke="#D97706" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
                <path d="M215 135 Q225 140 235 135" stroke="#D97706" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />

                {/* Mouth - Wavy / Anxious */}
                <path d="M195 155 Q200 150 205 155 T215 155 T225 155" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" fill="none" />

                {/* Body (hunched over desk) */}
                <path d="M150 175 C150 175 120 250 160 250 H260 C300 250 270 175 270 175 C270 175 210 160 150 175 Z" fill="#3B82F6" />

                {/* Arms hugging head or on table */}
                <path d="M150 190 C130 210 160 250 160 250" stroke="#2563EB" strokeWidth="15" strokeLinecap="round" fill="none" />
                <path d="M270 190 C290 210 260 250 260 250" stroke="#2563EB" strokeWidth="15" strokeLinecap="round" fill="none" />

                {/* Laptop/Screen shedding blue light */}
                <rect x="175" y="210" width="70" height="40" rx="4" fill="#9CA3AF" />
                <path d="M170 250 L250 250 L260 260 H160 L170 250 Z" fill="#6B7280" />

                {/* Screen Glow */}
                <polygon points="175,210 245,210 220,130 200,130" fill="#60A5FA" opacity="0.2" />

                {/* Desk */}
                <path d="M50 250 H350 C360 250 360 260 350 260 H50 C40 260 40 250 50 250 Z" fill="#D1D5DB" />
                <path d="M50 260 H350 L340 280 H60 L50 260 Z" fill="#9CA3AF" />

                {/* Coffee Mug (empty or knocked over) */}
                <rect x="290" y="225" width="20" height="25" rx="3" fill="#F3F4F6" />
                <path d="M310 230 C315 230 315 245 310 245" stroke="#F3F4F6" strokeWidth="3" fill="none" />
            </svg>
        </div>
    );
}
