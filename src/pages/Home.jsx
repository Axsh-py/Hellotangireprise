import HeroSection from "../components/home/HeroSection";
import ServicesPreview from "../components/home/ServicesPreview";
import ResultsSnapshot from "../components/home/ResultsSnapshot";
import CaseStudiesScroll from "../components/home/CaseStudiesScroll";
import Testimonials from "../components/home/Testimonials";
import Marquee from "../components/Marquee";

"https://media.base44.com/images/public/69da62febb5e687d8a591027/d804cc310_generated_a899e41e.png";

const marqueeItems = [
  "Strategy", "Performance", "Growth", "Branding", "Content", "Design", "SEO", "Social"
];

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Marquee items={marqueeItems} className="py-5 bg-tangi-moss text-tangi-platinum" />
      <ServicesPreview />
      <CaseStudiesScroll />
      <ResultsSnapshot />
      <Testimonials />
    </div>
  );
}