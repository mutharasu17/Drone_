export interface Feature {
    id: string;
    title: string;
    subtitle: string;
    video: string;
    align: "left" | "right" | "center";
    stats?: { label: string; value: string }[];
}

export const droneFeatures: Feature[] = [
    {
        id: "vulcan",
        title: "VULCAN SYSTEM",
        subtitle: "6,000 rounds per minute. Unrivaled suppression capability with millisecond response time and AI-guided targeting.",
        video: "/videos/closeups/vulcan-cannon.mp4",
        align: "center",
        stats: [
            { label: "Fire Rate", value: "6,000 RPM" },
            { label: "Response", value: "< 1ms" },
            { label: "Accuracy", value: "99.7%" },
        ],
    },
    {
        id: "propulsion",
        title: "SILENT FLIGHT",
        subtitle: "Dual-rotor system balanced to within 0.1°. Acoustic signature reduced by 60% through active noise cancellation.",
        video: "/videos/closeups/rotor-assembly.mp4",
        align: "left",
        stats: [
            { label: "Noise Reduction", value: "60%" },
            { label: "Balance", value: "±0.1°" },
            { label: "Top Speed", value: "420 km/h" },
        ],
    },
    {
        id: "sensors",
        title: "SENSOR FUSION",
        subtitle: "Multi-spectral imaging meets edge AI. Thermal, Night Vision, and LiDAR in one unified stack — seeing everything.",
        video: "/videos/closeups/sensor-integration.mp4",
        align: "right",
        stats: [
            { label: "Spectral Bands", value: "12" },
            { label: "AI Latency", value: "4ms" },
            { label: "Range", value: "15 km" },
        ],
    },
    {
        id: "frame",
        title: "TITANIUM CORE",
        subtitle: "Monocoque chassis. Lighter than aluminum, stronger than steel. Engineered to endure the most extreme combat conditions.",
        video: "/videos/closeups/titanium-frame.mp4",
        align: "center",
        stats: [
            { label: "Weight", value: "38 kg" },
            { label: "G-Force", value: "±12G" },
            { label: "Temp Range", value: "-60°C to +85°C" },
        ],
    },
];

export const pricingTiers = [
    {
        name: "SOVEREIGN",
        tier: "Government / Defense",
        price: "$1,200,000",
        per: "per unit",
        features: [
            "Full military-grade specifications",
            "Volume: 5 units −12% | 50 units −32%",
            "Dedicated mission support team",
            "Priority manufacturing queue",
            "ITAR & NDAA compliance documentation",
            "Extended 7-year warranty",
            "Classified firmware access",
        ],
        highlight: true,
        badge: "RECOMMENDED",
    },
    {
        name: "TACTICAL",
        tier: "Enterprise / Allied Forces",
        price: "$950,000",
        per: "per unit",
        features: [
            "Full tactical specifications",
            "Volume: 3 units −8% | 10 units −16%",
            "Standard technical support",
            "Standard manufacturing timeline",
            "Limited customization options",
            "3-year warranty",
        ],
        highlight: false,
        badge: null,
    },
    {
        name: "RESEARCH",
        tier: "Academic / Civilian",
        price: "Custom Quote",
        per: "contact for pricing",
        features: [
            "Restricted flight parameters",
            "Limited payload options",
            "Civilian export compliance",
            "Standard support package",
            "1-year warranty",
            "Civilian-restricted configurations",
        ],
        highlight: false,
        badge: null,
    },
];

export const specs = [
    { label: "Configuration", value: "Hybrid Turbine", unit: "Advanced" },
    { label: "Power Output", value: "1,200", unit: "kW continuous" },
    { label: "Thrust-to-Weight", value: "3.4:1", unit: "ratio" },
    { label: "0–100 KM/H", value: "2.1", unit: "seconds" },
    { label: "Max Speed", value: "420+", unit: "km/h" },
    { label: "Operating Ceiling", value: "18,500", unit: "meters" },
    { label: "Combat Radius", value: "2,400", unit: "km" },
    { label: "Endurance", value: "36+", unit: "hours" },
    { label: "Payload Capacity", value: "280", unit: "kg" },
];
