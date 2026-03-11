import Navbar from "@/components/Navbar";
import HeroSectionVideo from "@/components/HeroSectionVideo";
import FeatureScrolly from "@/components/FeatureScrolly";
import TacticalSpecs from "@/components/TacticalSpecs";
import SpotlightCTA from "@/components/SpotlightCTA";
import PricingTiers from "@/components/PricingTiers";
import Footer from "@/components/Footer";
import { droneFeatures } from "@/data/droneData";

export default function Home() {
    return (
        <main className="relative bg-exec-black">
            <Navbar />
            <HeroSectionVideo />

            {/* Scrollytelling Feature Sections */}
            <section id="systems">
                {droneFeatures.map((feature, index) => (
                    <FeatureScrolly key={feature.id} feature={feature} index={index} />
                ))}
            </section>

            <TacticalSpecs />
            <SpotlightCTA />
            <PricingTiers />
            <Footer />
        </main>
    );
}
