import React from "react";
import HeroSection from "../components/HeroSection";
import Section2 from "../components/Section2";
import Section3 from "../components/Section3";
import WhoWeAre from "../components/WhoWeAre";
import Section4 from "../components/Section4";
import Faqs from "../components/Faqs";
import ContactSection from "@/components/Form/ContactSection";
import RelatedServices from "../components/RelatedServices";
function ServicePage({ data }) {

  return (
    <>
      <HeroSection dynamicData={data.HeroSection}></HeroSection> 
      <Section3 data={data.Section2}></Section3> 
      <Section2 data={data.Section3}></Section2> 
      <WhoWeAre></WhoWeAre>
      <Section4 data={data.section4}></Section4> 
      <ContactSection></ContactSection>
      <RelatedServices slug={data.slug} />
      <Faqs faqs={data.faq.faqs} />
    </>
  );
}

export default ServicePage;
