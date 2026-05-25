import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
// EDIT THIS DATA to customise each case study individually.
// Each case study has its own: image, gallery (up to 6 URLs), reviews, results.
// ─────────────────────────────────────────────────────────────────────────────
const caseData = {
  "beauty-wellness": {
    industry: "Beauty & Wellness",
    problem: "Burning cash on ads with no clear attribution or scaling path.",
    solution: "Rebuilt funnel architecture. Launched targeted Meta campaigns with dynamic creative testing.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&q=80",
    gallery: [
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/ba371c68e_21f741535373ea21a2dc2a8d0257359d.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/8fccb88cc_429fa8416c38a48a2ce09ffe0b0c2f0f.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/bfe9f2bb0_d3d7aa1664154d21551a7fd4960fccfe.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/53eaaedff_d54a96b3e8ea374d2ae2c4726aa19ad0.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/d4c1f9797_73d8387f998005cc65441be1647b7b9a.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/9c3b3cf36_c60a4936c6490b834dc746cf2d5ecdc0.jpg",
    ],
    reviews: [
      { quote: "Hello Tangi turned our marketing around in 60 days. We went from guessing to growing.", name: "Priya M.", title: "Founder, Beauty Brand" },
      { quote: "The ROAS we achieved in 90 days was beyond what we thought possible.", name: "Sara K.", title: "CMO, Wellness Co." },
    ],
    results: [
      { metric: "3.8x", label: "ROAS" },
      { metric: "AED 65K", label: "Monthly Revenue" },
      { metric: "90", label: "Days to Scale" },
    ],
  },
  "fashion-lifestyle": {
    industry: "Fashion & Lifestyle",
    problem: "New brand with zero awareness and no marketing infrastructure.",
    solution: "Built brand identity, launched performance campaigns, and created a full content ecosystem.",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80",
    gallery: [
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/275a90dbc_d5efaf81c401215a246789bcb615728b.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/59d193eca_495a3544bd670be09b42ceb185550b78.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/6fbb47c94_c989a57be620e0e8ec57b0e97b733c81.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/fad78c97e_a170f308786ef410a305a56f04179ec5.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/9aae850af_f585f871a69b362c4d926ecc34ce2a61.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/9fdf4e55d_e23db35275fe56b0311297d6e70e6946.jpg",
    ],
    reviews: [
      { quote: "Took us from zero to AED 180K in six months. Incredible work, incredible team.", name: "Leila N.", title: "Co-founder, Fashion Label" },
      { quote: "Our social presence exploded. The content strategy was spot on.", name: "Omar H.", title: "Marketing Director" },
    ],
    results: [
      { metric: "4.2x", label: "ROAS" },
      { metric: "AED 180K", label: "Revenue in 6mo" },
      { metric: "25K", label: "Instagram Followers" },
    ],
  },
  "food-beverage": {
    industry: "Food & Beverage",
    problem: "Foot traffic declining with no digital strategy in place.",
    solution: "Ran geo-targeted campaigns, built a delivery channel, and launched influencer collaborations.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    gallery: [
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/d2d543903_a9e203eccd633af5772b718bb49561d2.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/425b0ccaf_a745677bd7c3042fba83fdc96a401437.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/7287308e3_2bad3119512e73d318b0f20c8d664875.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/6de0ab9f3_e93d9933db62cccff1db075abc011fe9.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/bbaf3a094_f694e4b9587dde7e5d59917446ebec25.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/adcc06488_c88ba92915c4f51b159afa99ee7649c1.jpg",
    ],
    reviews: [
      { quote: "Our delivery revenue grew 70% in just 3 months. The geo-targeting was brilliant.", name: "Faisal A.", title: "Owner, Restaurant Group" },
      { quote: "The influencer campaigns drove footfall we hadn't seen before.", name: "Nour S.", title: "Marketing Manager" },
    ],
    results: [
      { metric: "3.1x", label: "ROAS" },
      { metric: "AED 120K", label: "Monthly Revenue" },
      { metric: "70%", label: "Delivery Revenue Growth" },
    ],
  },
  "hospitality-travel": {
    industry: "Hospitality & Travel",
    problem: "Heavy reliance on OTAs cutting into margins and eroding brand value.",
    solution: "Launched direct booking campaigns, retargeting funnels, and loyalty-driven email sequences.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    gallery: [
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/6e33dc92c_a325352a104516cf8c8a6667372c33eb.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/ad92f69ba_f9b1b8222a73707346ec1d956625b181.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/361df5b7b_d42212a6eb415112a04aa0f66127bace.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/333605693_2dbcdec1eeb6a18c80459460ec22a33f.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/af06de38a_ae8529c1501c51534c68a7caef3e093a.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/41377d8da_41dd80be2406e8208b6a7976c2b94eb0.jpg",
    ],
    reviews: [
      { quote: "Direct bookings increased by 38%. We reduced OTA fees significantly.", name: "Ahmed R.", title: "GM, Boutique Hotel" },
      { quote: "The loyalty campaigns kept guests coming back. Exceptional strategy.", name: "Dana W.", title: "Revenue Manager" },
    ],
    results: [
      { metric: "55%", label: "Occupancy Uplift" },
      { metric: "38%", label: "More Direct Bookings" },
      { metric: "4 mo", label: "Time to Results" },
    ],
  },
  "fintech-finance": {
    industry: "Fintech & Finance",
    problem: "Zero organic presence. Fully dependent on paid channels.",
    solution: "Content-led SEO strategy targeting high-intent keywords. Built topical authority in 6 months.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80",
    gallery: [
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/94a254a9d_ded711ddc8a094ba04a74d280775efc3.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/8e1de8a0d_415b4ad9a9322c790bd8c6126cb7c19a.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/5623459de_daf648431a43ab03f0914c4533d86b9f.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/c3244dd35_8c6cb56c1faa010a85e20e5e7bed79a3.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/f6380dab0_fce0aadcb28749d5162a9f3a15f20307.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/a2d326acc_856b9162d7110ff7ee47b40e71875d92.jpg",
    ],
    reviews: [
      { quote: "The SEO strategy compounded for months. We rank #1 for our top keywords now.", name: "Rohan V.", title: "Head of Growth, FinTech" },
      { quote: "Organic traffic became our primary acquisition channel within 6 months.", name: "Meera T.", title: "CEO, Finance Platform" },
    ],
    results: [
      { metric: "210%", label: "Traffic Growth" },
      { metric: "15K", label: "Monthly Organic Visits" },
      { metric: "#1", label: "Ranking for 8 Keywords" },
    ],
  },
  "technology-saas": {
    industry: "Technology & SaaS",
    problem: "Product-market fit was strong but pipeline generation was inconsistent.",
    solution: "Built a full inbound engine — SEO, paid search, and LinkedIn outbound — with conversion-optimised landing pages.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
    gallery: [
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/40c450b61_30aa1036331b1f97956a955ffae57787.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/ef74f1049_cd7ec0de96753d394445c783bb141a10.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/4704a8edc_d1a5b36904c3ff22b91c79be9224dafd.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/ba4b9ecc4_56da4651fc0dfeebf801011c7dbbbc36.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/b852621d5_e9645a9e726a1255661caec0bee04ccc.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/d406fb1a7_61a53c5a4b4aacacc98fb4b03fda63e0.jpg",
    ],
    reviews: [
      { quote: "Our pipeline went from inconsistent to predictable. The inbound system they built is a machine.", name: "Khalid M.", title: "Co-founder, SaaS Platform" },
      { quote: "LinkedIn outbound combined with SEO was the winning combination for us.", name: "Tara L.", title: "Head of Sales" },
    ],
    results: [
      { metric: "5.4x", label: "Pipeline Growth" },
      { metric: "AED 200K", label: "Pipeline Generated" },
      { metric: "5 mo", label: "Time to Scale" },
    ],
  },
  "healthcare-medtech": {
    industry: "Healthcare & MedTech",
    problem: "Highly regulated space with low brand trust and limited digital reach.",
    solution: "Built authority through educational content, compliant paid campaigns, and referral partnerships.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80",
    gallery: [
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/19e6f67ab_b4753381d60361e7fa0cf050d00f59ba.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/b228ef4cc_87c6a11eca4f3998be986b3196d1002c.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/ee0f96839_46f33c0d4cc2b8d3f322be901ac2444a.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/ff1c38348_1f17098977b0e264816e3230a674b09c.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/a35b571c2_5de0a352ab746ad5ea1fa9c2fc99c085.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/b94af87b3_35eefde2fcf0386e301f73d43e63f7ee.jpg",
    ],
    reviews: [
      { quote: "They understood the regulatory constraints and still delivered incredible results.", name: "Dr. Aisha F.", title: "Director, MedTech Firm" },
      { quote: "Lead quality improved dramatically. The educational content built real trust.", name: "James P.", title: "VP Marketing, Healthcare" },
    ],
    results: [
      { metric: "3.2x", label: "Lead Volume" },
      { metric: "58%", label: "Lower Cost per Lead" },
      { metric: "90%", label: "Patient Satisfaction Score" },
    ],
  },
  "energy-sustainability": {
    industry: "Energy & Sustainability",
    problem: "Niche audience, long sales cycles, and a brand nobody had heard of.",
    solution: "Positioned the brand as a thought leader through LinkedIn, content, and targeted B2B paid campaigns.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80",
    gallery: [
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/b8d847923_2563bc6c4a2d7c62749dd2934ee93f31.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/6b9fabac3_5467f4976a740f617129e77becae7692.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/96b2f406e_132db7bce1c52e696f344b6742c9b5b3.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/e183f13ee_4320c2ae4e15add90b8767e9f21542b1.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/3be417343_773cd12a098e02c4724d5c3bd9923a37.jpg",
      "https://media.base44.com/images/public/69da62febb5e687d8a591027/6efea8ddd_64b289fd5ebf676cda3824d13a9db55e.jpg",
    ],
    reviews: [
      { quote: "We went from unknown to industry voice in under a year. The content strategy was world-class.", name: "Yusuf B.", title: "CEO, Clean Energy Co." },
      { quote: "The B2B campaigns generated the most qualified pipeline we've ever seen.", name: "Hana Z.", title: "Head of Business Development" },
    ],
    results: [
      { metric: "180%", label: "Brand Reach" },
      { metric: "AED 90K", label: "Qualified Pipeline" },
      { metric: "40%", label: "More Demo Requests" },
    ],
  },
};

// Instagram-style gallery: 6 images in a mosaic layout
function Gallery({ images }) {
  if (!images || images.length === 0) return null;
  return (
    <div className="mb-14">
      <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-6">Gallery</p>
      {/* Masonry columns — images shown at natural proportions, no cropping, no gaps */}
      <div style={{ columns: 3, columnGap: "6px" }}>
        {images.map((src, i) => (
          <div key={i} style={{ breakInside: "avoid", marginBottom: "6px" }}>
            <img src={src} alt="" className="w-full block rounded-sm hover:opacity-90 transition-opacity duration-300" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const data = caseData[slug];

  if (!data) {
    return (
      <div className="py-32 text-center">
        <p className="text-muted-foreground">Case study not found.</p>
        <Link to="/case-studies" className="text-tangi-orange underline mt-4 inline-block">Back to Case Studies</Link>
      </div>
    );
  }

  return (
    <div>
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10">
            <ArrowLeft size={16} /> All Case Studies
          </Link>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-heading text-4xl lg:text-6xl font-bold mb-10 text-tangi-moss">{data.industry}</h1>
          </motion.div>

          {/* Hero Image */}
          <div className="mb-14 aspect-[16/7] overflow-hidden rounded-sm">
            <img src={data.image} alt={data.industry} className="w-full h-full object-cover" />
          </div>

          {/* Problem */}
          <div className="mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">The Problem</p>
            <p className="text-xl lg:text-2xl font-heading font-medium">{data.problem}</p>
          </div>

          {/* Solution */}
          <div className="mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">Our Solution</p>
            <p className="text-xl lg:text-2xl font-heading font-medium">{data.solution}</p>
          </div>

          {/* Results */}
          <div className="bg-tangi-moss text-tangi-platinum rounded-sm p-8 lg:p-12 mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase text-tangi-orange mb-8">The Results</p>
            <div className="grid grid-cols-3 gap-6">
              {data.results.map((r) => (
                <div key={r.label} className="text-center">
                  <p className="font-heading text-3xl lg:text-5xl font-bold text-tangi-orange mb-1">{r.metric}</p>
                  <p className="text-xs lg:text-sm text-tangi-platinum/60">{r.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery */}
          <Gallery images={data.gallery} />

          {/* Reviews */}
          {data.reviews && data.reviews.length > 0 && (
            <div className="mb-16 bg-tangi-moss text-tangi-platinum rounded-sm px-8 py-12 lg:px-12">
              <p className="text-tangi-orange text-xs font-semibold tracking-widest uppercase mb-10">What Clients Said</p>
              <div className="grid md:grid-cols-2 gap-8">
                {data.reviews.map((r, i) => (
                  <div key={i}>
                    <p className="font-heading text-xl lg:text-2xl font-medium text-tangi-platinum leading-snug mb-6">"{r.quote}"</p>
                    <p className="text-sm font-semibold text-tangi-orange">{r.name}</p>
                    <p className="text-xs text-tangi-platinum/50 mt-1 tracking-wide">{r.title}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
