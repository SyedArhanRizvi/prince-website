import React from "react";
import HeroSection from "../components/HeroSection";
import Section2 from "../components/Section2";
import Section3 from "../components/Section3";
import Section4 from "../components/Section4";
import ContactSection from "@/components/Form/ContactSection";
import Section5 from "../components/Section5";
import Faqs from "../components/Faqs";

function HomePage() {
  return (
    <>
      <HeroSection />
      <Section2 />
      <Section3 />

      <Section4 />
      <ContactSection></ContactSection>
      <Section5></Section5>
      <Faqs
        faqs={[
          {
            id:1,
            quetion:
              "Which areas do you cover for sofa, bed, recliner, and high-back chair work?",
            ans:
              "Our primary focus is Gurugram, with pickup, delivery, and inspection coverage across wider Delhi NCR (including Delhi, Noida, Ghaziabad, and Greater Noida).",
          },
          {
            id:2,
            quetion:
              "Can you fix a sagging sofa or sofa cum bed without replacing the whole set?",
            ans:
              "Yes. We replace worn foam, tighten frames and springs, or reupholster fabric and leatherette so you can keep a solid piece.",
          },
          {
            id:3,
            quetion:
              "Do you service both manual and motorised recliners in Gurugram?",
            ans:
              "Yes. We inspect cables, footrest linkages, cushioning, and upholstery, and advise on compatible replacements before work starts.",
          },
          {
            id:4,
            quetion: "What bed and high-back chair issues do you handle?",
            ans:
              "For beds, we cover hydraulic mechanisms, wooden joints, and headboards; for high-back chairs, we handle seat/back foam, fabric changes, and restoration.",
          },
          {
            id:5,
            quetion: "How do I book a quote by Call or WhatsApp?",
            ans:
              "Call +91 63985 55038 or message on WhatsApp with photos of your sofa, bed, recliner, or high-back chair for a quick estimate and inspection slot.",
          },
        ]}
      ></Faqs>
    </>
  );
}

export default HomePage;
