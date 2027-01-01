import type { HeroDynamicData } from "@/features/services/components/HeroSection";
import type { SECTION_DATA as Section2Data } from "@/features/services/components/Section3";
import type { SECTION_DATA as Section3Data } from "@/features/services/components/Section2";
import type { SECTION_DATA as Section4Data } from "@/features/services/components/Section4";
import type { FAQ } from "@/features/services/components/Faqs";

export interface FaqSectionData {
  eyebrow?: string;
  title?: string;
  description?: string;
  faqs: FAQ[];
}

export interface ServicePageData {
  slug: string;
  HeroSection: HeroDynamicData;
  Section2: Section2Data;
  Section3: Section3Data;
  section4: Section4Data;
  faq: FaqSectionData;
}

export const servicePageData: ServicePageData[] = [

  // New Menufecturing Content

  {
    slug: "new-sofa",
    HeroSection: {
      title:
        "Custom Sofa Manufacturer in Delhi NCR – Get Your New Sofa Designed Your Way",
      description:
        "Get premium-quality custom sofas in Delhi NCR, designed to match your home's style, comfort, and space requirements. Whether you need a modern sofa set, L-shaped sofa, 3-seater sofa, or a completely customized design, we create sofas using quality materials, durable frames, and comfortable cushioning. Choose your preferred fabric, colour, size, and design to get a sofa that perfectly complements your living room.",
      backgroundImage: "/services/sofa/new/modren-sofa.jpg",
      backgroundAlt:
        "Custom-made modern sofa in a stylish Delhi NCR living room",
    },
    Section2: {
      eyebrow: "SOFAS by Comfortify",
      h2_title: "Modern and sophisticated sofas in Delhi NCR",
      para: "Comfortify provides a wide variety of modern and quality sofas available in Delhi NCR. Our range includes L-shape sofas, large sectionals along with 2 and 3 seater sofas. You can select from various fabric and colour options and modern designs to ensure that you are able to find the ideal sofa to suit your home. Additionally, you will also be able to choose from a variety of seat cushion styles for optimum levels of comfort.",
    
cards: [
  {
    id: 1,
    title: "Chesterfield Sofa Designs",
    para: "Explore timeless Chesterfield sofa designs featuring deep button tufting, elegant rolled arms, and premium upholstery. These sofas bring classic sophistication and comfortable seating to modern and traditional homes across Delhi NCR.",
    imageSrc: "/services/sofa/new/chester-filed-sofa.jpg",
    tag: "Custom Build",
  },
  {
    id: 2,
    title: "Premium Leather Sofas",
    para: "Enhance your living room with premium leather sofas that combine refined aesthetics with everyday comfort. Choose from different colours, finishes, and seating arrangements to complement your home interiors.",
    imageSrc: "/services/sofa/new/leather-sofa.jpg",
    tag: "Custom Build",
  },
  {
    id: 3,
    title: "Outdoor Sofas for Gardens & Patios",
    para: "Create a relaxing outdoor space with stylish outdoor sofas designed for balconies, terraces, gardens, and patios. Explore comfortable seating options that complement your outdoor surroundings while offering practical functionality.",
    imageSrc: "/services/sofa/new/outdoor-sofa.jpg",
    tag: "Outdoor",
  },
  {
    id: 4,
    title: "Comfortable Recliner Sofas",
    para: "Experience superior relaxation with comfortable recliner sofas designed for everyday lounging. Featuring adjustable reclining positions, supportive cushioning, and attractive upholstery, these sofas make a perfect addition to modern living spaces.",
    imageSrc: "/services/sofa/new/recliner-sofa.jpg",
    tag: "Custom Build",
  },
  {
    id: 5,
    title: "Modern Sofa Sets for Living Rooms",
    para: "Discover elegant sofa sets featuring coordinated seating arrangements, including 2-seater and 3-seater sofas. Comfortify offers a variety of modern sofa styles to create a welcoming and well-designed living room.",
    imageSrc: "/services/sofa/new/modren-sofa.jpg",
    tag: "Custom Build",
  },
  {
    id: 6,
    title: "L-Shaped Sofas & Sectional Couches",
    para: "Make the most of your living space with stylish L-shaped sofas and sectional couches. Designed to provide generous seating, these sofas are ideal for spacious living rooms, family areas, and contemporary apartments.",
    imageSrc: "/services/sofa/new/l-shape-sofa.jpg",
    tag: "Sectional",
  },
  {
    id: 7,
    title: "Stylish 2-Seater & 3-Seater Sofas",
    para: "Find comfortable 2-seater and 3-seater sofas suited to different room sizes and seating requirements. From compact apartment furniture to spacious family seating, explore attractive designs with comfortable cushioning and quality upholstery.",
    imageSrc: "/services/sofa/new/two-three-seater.jpg",
    tag: "Custom Build",
  },
  {
    id: 8,
    title: "Space-Saving Sofa Beds & Sofa-Cum-Beds",
    para: "Maximise your available space with versatile sofa beds that transform into comfortable sleeping arrangements whenever needed. Ideal for guest rooms and compact apartments, these designs combine practical functionality with modern styling.",
    imageSrc: "/services/sofa/new/cumbed.jpg",
    tag: "Multi-Use",
  },
  {
    id: 9,
    title: "Modern Straight-Line & Carved Wooden Sofas",
    para: "Explore modern straight-line sofas featuring clean silhouettes alongside beautifully carved wooden sofas showcasing detailed craftsmanship. Complete your living room arrangement with a coordinating sofa table for a sophisticated interior.",
    imageSrc: "/services/sofa/new/straight-line.jpg",
    tag: "Artisan Wood",
  },
],
    },
    Section3: {
      eyebrow: "Why choose us?",
      h2_title: "Why choose us for Sofa Making in Delhi NCR?",
      para: "At Comfortify, we strongly believe that people require personalised furniture. We can offer on-site or off-site options for sofas. In addition, we are able to present a range of fabrics, foams and upholstery so that you may select what is most suitable. Our attention to detail, in conjunction with high quality resources, ensures that our sofas are comfortable and long lasting.",
      imageSrc: "/services/sofa/new/l-shape-sofa.jpg",
      imageTitleandAlt:
        "Master craftsman tailoring a custom sofa with premium fabric and high-density foam",
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Enjoy Lasting Quality with Our 5-Year Sofa Manufacturing Guarantee",
      para: "We are confident about the quality of our new sofa production. Our range includes a 5 year guarantee for the wooden frame, fabric, foam and labour. We aim to produce sofas which are suitable for regular use. This demonstrates our dedication to quality products and good quality labour so that people living within Delhi NCR can continue to enjoy good quality furniture.",
      materials: [
        {
          id: "wooden-frame",
          title: "Wooden Frame Guarantee",
          para: "Our sofas have quality wood frames. These are produced with care so that they are strong and can effectively support the rest of the sofa.",
          imageSrc: "/services/sofa/new/straight-line.jpg",
          imageAlt: "Seasoned hardwood sofa frame built for lasting strength",
          highlights: ["Seasoned hardwood", "Reinforced joints", "5-year cover"],
        },
        {
          id: "upholstery-fabric",
          title: "Upholstery Fabric Guarantee",
          para: "We select high quality, aesthetically pleasing and suitable fabrics for our sofas so that your furniture continues to both look and feel good.",
          imageSrc: "/services/sofa/new/leather-sofa.jpg",
          imageAlt: "Premium upholstery fabric swatches and textured weaves",
          highlights: ["Fade-resistant", "Rich textures", "5-year cover"],
        },
        {
          id: "foam-cushioning",
          title: "Foam & Cushioning Guarantee",
          para: "Get comfortable seating with quality foam cushioning selected to provide proper support and a pleasant seating experience for everyday relaxation.",
          imageSrc: "/services/sofa/new/two-three-seater.jpg",
          imageAlt: "High-density cushioning foam for long-lasting sofa comfort",
          highlights: ["High-density support", "Retains shape", "5-year cover"],
        },
        {
          id: "manufacturing-labour",
          title: "Manufacturing & Labour Guarantee",
          para: "Our labour force take great care during the process of producing and then upholstering and sewing sofas so that good quality end products can be achieved.",
          imageSrc: "/services/sofa/new/chester-filed-sofa.jpg",
          imageAlt: "Skilled upholsterer stitching and finishing a custom sofa",
          highlights: ["Precision stitching", "Expert craftsmanship", "5-year cover"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Includes a 5-year guarantee covering the wooden frame, upholstery fabric, foam cushioning, and labour across Delhi NCR.",
      },
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FAQs",
      title: "FAQs On Delhi NCR New Sofa Manufacturing",
      faqs: [
        {
          id: 1,
          question: "Where can I get custom sofas manufactured?",
          answer:
            "We at Comfortify manufacture new sofas in Delhi NCR. We are able to tailor-make a sofa to cater for your desired style, size, colour and comfort. We can produce a whole new sofa set, L section sofa, sectionals and 3 seater sofas. We utilise high quality materials and take care in our production methods.",
        },
        {
          id: 2,
          question: "How much does it cost to manufacture a custom sofa?",
          answer:
            "Prices for newly-manufactured sofas can vary in Delhi NCR depending on the sofa size, style, type of wood, foam and fabric and finishing. Prices will vary for 2, 3 and L-section sofas. Please speak to our team at Comfortify who will advise you on appropriate materials and then provide a bespoke quote.",
        },
        {
          id: 3,
          question:
            "Can I manufacture a sofa to my room specification and style?",
          answer:
            "Yes. We can manufacture sofas to match your specific needs and style. In conjunction with you, we can assess and agree upon the size, seating format and fabric, colour and comfort of a sofa which will blend well within your living room. This can be especially beneficial if off-the-peg sofas are not an appropriate size for your room.",
        },
        {
          id: 4,
          question: "Does Comfortify manufacture new sofas on-site?",
          answer:
            "Yes. We can manufacture new sofas either on-site or within our workshop. Which method is most appropriate can be discussed with our team and then production will proceed accordingly.",
        },
        {
          id: 5,
          question:
            "Can I specify the fabric, foam and upholstery used to manufacture my sofa?",
          answer:
            "Yes. Our team are happy to advise you on the range of foams, fabrics and upholstery which can be utilised to manufacture a new sofa. By assessing these, together with our guidance, you can determine which materials would most appropriately meet your needs and preferences in relation to appearance and comfort.",
        },
        {
          id: 6,
          question:
            "What styles of new sofa can be manufactured by Comfortify?",
          answer:
            "We can manufacture a wide range of new sofas. These include Chesterfield and luxury leather sofas together with reclining, outdoor, contemporary, L section, sectionals, 2 and 3 seater sofas, sofa beds and wooden carved sofas. Our team can advise you on which style of sofa is appropriate for you having taken into account your favoured style, seating format and material options.",
        },
        {
          id: 7,
          question:
            "Can Comfortify manufacture L-section and sectionals for my modern living room?",
          answer:
            "Yes. L-Section and sectionals can be an ideal choice for a modern living room where large and comfortable seating is needed. Our team can analyse and establish the appropriate sofa size, seating pattern, fabric and foam for a sofa which is in keeping with your living room and style.",
        },
        {
          id: 8,
          question:
            "Which new sofa is most appropriate for my small living room – 2 seater, 3 seater or sofa bed?",
          answer:
            "This will depend on your available floor area and seating needs. A 2 seater can be a good solution for a small living room. A 3 seater will offer more seats. Alternatively, a sofa bed can be a good option if you also require extra guest accommodation. Our team can advise you on which new sofa style is likely to be most appropriate for you and your home.",
        },
        {
          id: 9,
          question: "What materials are used in new sofa manufacture?",
          answer:
            "A new sofa is constructed using various materials such as wood, foam and fabric. These will influence the sofa’s form, comfort and visual appeal. Our team are happy to advise you on available materials so that you can identify which would best meet your aesthetic and functional needs.",
        },
        {
          id: 10,
          question:
            "Does Comfortify manufacture new sofas in Noida, Greater Noida and Ghaziabad?",
          answer:
            "Our clients in Noida, Greater Noida and Ghaziabad can all benefit from our new sofa manufacturing expertise. Having established your desired sofa style, material and manufacture needs, our team can advise you which on-site and/or workshop-based production option is available for your area.",
        },
        {
          id: 11,
          question:
            "Does Comfortify manufacture new sofas in Delhi and Gurugram?",
          answer:
            "Yes. In addition to providing new sofa manufacture throughout Delhi NCR, we also service clients from Delhi and Gurugram. Whether you wish to manufacture a contemporary new sofa set, luxury leather sofa, L-section or tailor-made new sofa, our team can advise you.",
        },
        {
          id: 12,
          question:
            "Does Comfortify offer a warranty for new manufactured sofas?",
          answer:
            "Yes. Our 5 year warranty for newly manufactured sofas includes the wood, fabric, foam and labour. This is detailed within our warranty policy and again demonstrates our commitment to quality materials and expert production methods. Prior to placing an order, clients are advised to examine the relevant warranty details and scope.",
        },
        {
          id: 13,
          question: "How do I decide on a suitable new sofa?",
          answer:
            "You should consider your living room size and seating needs and also evaluate the style, colour, fabric and comfort of a sofa. For instance, L-section sofas are appropriate for larger seating areas whereas a 2 seater can be an appropriate choice for smaller rooms. Our team can guide you in identifying which new sofa style and materials are likely to be most appropriate for your home.",
        },
        {
          id: 14,
          question:
            "Why should I use Comfortify for new sofa manufacture?",
          answer:
            "With over 15 years’ experience in furniture making and repair, together with interior expertise, we at Comfortify can both manufacture new sofas on-site and within our workshop. We can also advise you on fabric, foam and upholstery materials. Furthermore, we pay great attention to the quality of our production methods. Our objective is to manufacture high quality, comfortable new sofas which are in line with your home, style and needs.",
        },
      ],
    },
  },
  {
    slug: "new-bed",
    HeroSection: {
      title:
        "Custom Bed Manufacturer in Delhi NCR – Get a Bed Designed for Your Bedroom",
      description:
        "Comfortify specialises in the new manufacturing of beds. We tailor beds to fit your bedroom in terms of size, type and storage facility. This includes wooden beds, queen and king size beds and even beds which include a stylish headboard and storage facilities. We can advise you on these so that you can then select the ideal bed to enhance and suit your bedroom environment.",
      backgroundImage: "/services/bed/new/king-size-wooden-bed.jpg",
      backgroundAlt:
        "Custom-made wooden bed with upholstered headboard in a modern Delhi NCR bedroom",
    },
    Section2: {
      eyebrow: "BEDS BY COMFORTIFY",
      h2_title: "Stylish and Functional Bed Manufacturing for Modern Bedrooms",
      para: "As well as aesthetically enhancing a bedroom, it is also important that your bed is functional and fits well within the room. Comfortify specialises in the new manufacturing of beds. We can produce beds of various sizes, in wood and including storage and/or design headboards. Talk to our team at Comfortify to advise on the best bed for you, including size, frame type and colour/finish.",
      cards: [
  {
    id: 1,
    title: "King Size Wood Bed",
    para: "Create a large and cosy bedroom environment using a beautifully designed king sized wooden bed. As well as being large, these beds can be personalised with your favourite headboard design and finish and can also include storage facilities. Functionality and visual impact can successfully be combined with this bed type.",
    imageSrc: "/services/bed/new/king-size-wooden-bed.jpg",
    tag: "Custom Build",
  },
  {
    id: 2,
    title: "Queen Size Bed",
    para: "Utilise and enhance your bedroom by furnishing it with a contemporary queen sized bed. Queen beds are often used in both master bedrooms and guest bedrooms and can effectively be both functional and visually pleasing. There are numerous wood, headboard and finish options that can be explored and matched to your bedroom.",
    imageSrc: "/services/bed/new/queen-size-bed.jpg",
    tag: "Custom Build",
  },
  {
    id: 3,
    title: "Double Bed",
    para: "Double beds can be manufactured to be both functional and visually appealing. Comfortify can advise you on the most suitable design and frame type. You can opt for either a basic wooden double bed or a more ornate version. Double beds are appropriate for those wanting to equally emphasise function and visual appeal within their bedroom.",
    imageSrc: "/services/bed/new/double-bed.jpg",
    tag: "Custom Build",
  },
  {
    id: 4,
    title: "Hydraulic Storage Bed",
    para: "Optimise the space within your bedroom with a hydraulic storage bed. This enables you to lift the section of the bed which holds the mattress, to then gain access to the bed storage area. Extra bedding and other household items can thus be stored. Our team can advise on the best headboard and storage design and facilities for your bedroom.",
    imageSrc: "/services/bed/new/hydrolic-bed.jpg",
    tag: "Storage",
  },
  {
    id: 5,
    title: "Wooden Box Bed",
    para: "A wooden box bed is a good way of storing bedroom items including seasonal bedding. As it contains the storage space within the bed itself, further storage furniture is not necessary. Talk to our team at Comfortify about the most suitable bed size and design and finish to match your bedroom.",
    imageSrc: "/services/bed/new/wooden-box-bed.jpg",
    tag: "Storage",
  },
  {
    id: 6,
    title: "Drawer Storage Bed",
    para: "A bed with integrated drawers is a convenient method of storage. Our team can advise you on the best drawer design for your bedroom. Discussions can also be had regarding the bed size and design. This is dependent upon the design and bedroom environment.",
    imageSrc: "/services/bed/new/drawer-bed.jpg",
    tag: "Storage",
  },
  {
    id: 7,
    title: "Upholstered and Designer Headboard Bed",
    para: "Enhance the softness and sophistication of your bedroom with an upholstered bed and designer headboard. There is a wide variety of headboard designs, fabrics and colours. Select a design which can be paired with your bedroom environment, whether you favour a minimalistic or more elaborately padded style.",
    imageSrc: "/services/bed/new/headboard-bed.jpg",
    tag: "Designer",
  },
  {
    id: 8,
    title: "Contemporary Wooden Bed",
    para: "Furnish your bedroom in a modern manner using contemporary wooden beds. These can range from minimalist and straight-edged beds to more intricately designed variations. Following discussion regarding the desired bed size and finish, our team can advise on the most appropriate design for your bedroom environment. These can suit modern apartments, as well as families and well thought out bedrooms.",
    imageSrc: "/services/bed/new/wooden-bed.jpg",
    tag: "Modern",
  },
  {
    id: 9,
    title: "Traditional and Ornate Wooden Bed",
    para: "Introduce traditional artisanship into your bedroom by selecting a traditional wooden bed with ornate elements. This bed type is appropriate for homeowners who wish to add a more classic and unique feel to their furniture. Our team can advise on the best design and finish for your bedroom furnishings and environment.",
    imageSrc: "/services/bed/new/ornate-wooden-bed.jpg",
    tag: "Artisan Wood",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title: "Why Choose Comfortify for Bed Manufacturing in Delhi NCR?",
      para: "We believe that bedroom furniture should be personalised and not restricted to generic styles. Following discussion regarding your ideal bed type, bedroom size and storage and finish needs, we can then manufacture your bed. On-site and/or workshop based manufacturing can also be discussed depending on your specific requirements. Where relevant, our team can advise on the most suitable materials, finish and fabric for your bed so that you can decide on the most fitting option. We place emphasis on our high quality, skilled manufacturing so that we can supply you with aesthetically pleasing and functional bedroom furniture.",
      imageSrc: "/services/bed/new/queen-size-bed.jpg",
      imageTitleandAlt:
        "Skilled carpenter crafting a custom wooden bed frame with storage in the workshop",
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY MATERIALS & CRAFTSMANSHIP",
      h2_title: "Carefully Crafted Beds with Attention to Every Detail",
      para: "Good quality beds will include good quality and appropriate materials, and will be both functional and visually appealing. Our team discusses frame, mattress support, headboard, storage and finish options for your new bed based on your chosen design and requirements. We endeavour to both functionally and visually enhance your bedroom through our furniture.",
      materials: [
        {
          id: "bed-frame-support",
          title: "Bed Frame & Support Structure",
          para: "The bed frame is fundamental to bed construction. We are mindful of the correct method of manufacture and assembly so that the frame can robustly support the mattress. Appropriate materials can also be discussed.",
          imageSrc: "/services/bed/new/wooden-bed.jpg",
          imageAlt: "Heavy-duty wooden bed frame and mattress support structure",
          highlights: ["Seasoned timber", "Robust mattress support", "Precision joinery"],
        },
        {
          id: "storage-mechanism",
          title: "Storage & Storage Mechanism",
          para: "For beds which include storage, both the storage system and mechanism are important. Hydraulic, box and drawer style storage can all be explored. Our team can advise on the most appropriate storage and mechanism for your bedroom.",
          imageSrc: "/services/bed/new/hydrolic-bed.jpg",
          imageAlt: "Smooth hydraulic lift mechanism and spacious under-bed storage",
          highlights: ["Hydraulic lift", "Box & drawer options", "Smooth operation"],
        },
        {
          id: "headboard-finish",
          title: "Headboard & Finish",
          para: "As previously mentioned, the headboard is an essential element of a bed. We can advise on wood and upholstery headboard options, as well as colours, fabrics and finishes so that your bed can be matched to your bedroom environment.",
          imageSrc: "/services/bed/new/headboard-bed.jpg",
          imageAlt: "Custom upholstered and polished wooden headboard finishes",
          highlights: ["Wood & fabric styles", "Custom colours", "Tailored textures"],
        },
        {
          id: "manufacturing-finishing",
          title: "Manufacturing & Finishing",
          para: "Precise manufacturing, fitting and finishing all contribute to the visual appeal of a bed. Our highly skilled manufacturing process allows us to supply you with visually pleasing furniture which can be matched to your discussed design.",
          imageSrc: "/services/bed/new/ornate-wooden-bed.jpg",
          imageAlt: "Hand-finished polish and fine detailing on a custom wooden bed",
          highlights: ["Clean edge detailing", "Smooth polish", "Workshop & on-site"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Backed by Comfortify' quality assurance across structural framing, storage hardware, and craftsmanship.",
      },
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Commonly Asked Questions Regarding New Bed Manufacturing in Delhi NCR",
      faqs: [
        {
          id: 1,
          question: "Where can I source a personal bed manufacturer in Delhi NCR?",
          answer:
            "Comfortify specialises in new bed manufacturing and can advise you on the most appropriate bed for your bedroom. Discussing your favoured bed type, size, material, finish, headboard and storage needs with our team will enable you to select an appropriate bed for your home. We can advise on a number of bed variations such as king, queen and double beds as well as storage beds.",
        },
        {
          id: 2,
          question: "What is the cost of a new bespoke bed in Delhi NCR?",
          answer:
            "Various factors will affect the cost of a new bespoke bed. For example, bed size, type, frame material, storage and headboard design and finish can all influence cost. Even within the same bed type (for example, double, king size wooden and hydraulic storage beds) there can be differing costs, due to variations in manufacturing. Discuss your favoured bed design and requirements with our team so that we can advise you on available materials and then provide you with a tailored quotation.",
        },
        {
          id: 3,
          question: "Can beds be manufactured to precisely fit my bedroom?",
          answer:
            "Yes. Our team can discuss your bedroom size and favoured bed size. Beds can then be manufactured to fit well within your bedroom, taking into account the available floor area, mattress size and storage needs. This is particularly beneficial if neither standard bed sizes nor off-the-shelf beds are suited to your bedroom.",
        },
        {
          id: 4,
          question: "Which bed types can be manufactured by Comfortify?",
          answer:
            "Our team can advise you on a variety of bed types including king, queen and double beds, hydraulic, wooden box, drawer, upholstered and designer wooden beds. Again, following discussion of your bedroom size and favoured finish, we can advise on the most appropriate bed design for you.",
        },
        {
          id: 5,
          question: "Can Comfortify manufacture king and queen sized beds?",
          answer:
            "Yes. King and queen beds are commonly used within master bedrooms and other large sleeping areas. Our team can advise you on mattress size, frame type, headboard and storage needs. We can then advise on the most appropriate bed design for your bedroom, taking into account your bedroom environment and requirements.",
        },
        {
          id: 6,
          question:
            "Is it possible to manufacture a hydraulic storage bed in Delhi NCR?",
          answer:
            "Yes, it is possible and our team can advise you on hydraulic storage bed options, based on your bedroom size and storage needs. Hydraulic beds operate via a mechanism which lifts the mattress support section, so that the bed storage area can be accessed. Consideration should be given to bedroom space, storage capacity, mechanism and bed size when determining the most suitable design.",
        },
        {
          id: 7,
          question:
            "What is the difference between a hydraulic bed and wooden box bed?",
          answer:
            "Whilst a hydraulic bed operates via a mechanism to lift the mattress support so that the bed's storage area can be accessed, typically a wooden box bed has a static storage area which can be accessed via a specifically designed aperture or structure. The most appropriate bed type will relate to your storage access frequency, bedroom and personal preferences.",
        },
        {
          id: 8,
          question: "Can I specify the wood type and finish for my new bed?",
          answer:
            "Yes. Our team can advise you on the most appropriate wood and finish for your bed. Both the wood type and finish can affect both the appearance and manufacturing of a bed. Our team can advise you on these options to best match your favoured bed design, budget and bedroom environment.",
        },
        {
          id: 9,
          question: "Can I tailor my bed's headboard design?",
          answer:
            "Yes. Our team can advise you on a range of headboard options, which can include basic wooden, ornate and upholstered versions. Depending on your favoured headboard design, we can advise on shape, pattern, colour and fabric options so that your bedroom can be furnished to best reflect your personal style.",
        },
        {
          id: 10,
          question: "Can beds be manufactured both on-site and in a workshop?",
          answer:
            "Manufacturing location can be discussed with our team following discussion regarding your favoured bed design and requirements. Manufacturing can either be carried out on-site or within a workshop and this may depend on design intricacy, available workspace and environmental factors. Please contact our team to determine the most appropriate manufacturing location for you.",
        },
        {
          id: 11,
          question: "How long does it take to manufacture a new bed?",
          answer:
            "Bed manufacturing time will vary, and can be affected by a number of factors. These include bed size, design intricacy, materials and storage. Simpler bed designs may take a differing amount of time to manufacture to more intricately designed beds (for example, upholstered and/or storage beds). Following discussion of your requirements and confirmation of your favoured bed design, our team can advise you on approximate manufacturing duration.",
        },
        {
          id: 12,
          question:
            "Does Comfortify manufacture new beds in Noida, Greater Noida and Ghaziabad?",
          answer:
            "As well as catering for furniture needs throughout Delhi NCR, Comfortify can also advise you on new bed manufacturing in Noida, Greater Noida and Ghaziabad. Discussing your favoured bed size, type, storage and material with our team will allow you to advise you on available manufacturing options for your region.",
        },
        {
          id: 13,
          question: "Can new wooden beds be manufactured in Delhi and Gurugram?",
          answer:
            "Those in both Delhi and Gurugram can contact Comfortify to discuss new bed manufacturing. Whether you want a modern wooden, king, queen or storage bed, our team can advise you on the most suitable bed for your bedroom, following discussion of your bedroom size and preferences.",
        },
        {
          id: 14,
          question:
            "Does Comfortify supply a warranty or guarantee for newly manufactured beds?",
          answer:
            "Depending on your favoured bed design, materials and components, an applicable warranty/guarantee may be in place. Please contact our team prior to ordering so that you can ascertain warranty/guarantee details, including duration and conditions. Ensure that you are fully aware of the extent of, and conditions for, your bed's warranty/guarantee.",
        },
      ],
    },
  },
  {
    slug: "new-highback-chair",
    HeroSection: {
      title:
        "High Back Chair Manufacturer in Delhi NCR – Designed for Comfort & Style",
      description:
        "Give your living space a more elegant and comfortable look with beautifully crafted high back chairs in Delhi NCR. At Comfortify, we offer new high back chair manufacturing with different designs, wooden frames, upholstery and cushioning options. Whether you prefer a classic wingback chair, a modern upholstered armchair, a stylish wooden high back chair or a statement accent chair, we help you explore designs that complement your interiors. Choose your preferred fabric, colour and finish to create a chair that suits your space and personal style.",
      backgroundImage: "/services/highback-chairs/new/highback-arm-chair.jpg",
      backgroundAlt:
        "Custom-crafted high back armchair in a stylish Delhi NCR living room",
    },
    Section2: {
      eyebrow: "HIGH BACK CHAIRS BY COMFORTIFY",
      h2_title: "Elegant High Back Chair Designs for Modern Living Spaces",
      para: "A well-designed high back chair can add character, comfortable seating and a distinctive touch to your interiors. Comfortify offers different high back chair styles for living rooms, bedrooms, reading corners and other indoor spaces. From upholstered armchairs and classic wingback designs to modern wooden high back chairs, you can explore different frame styles, fabric options, colours and cushioning preferences. Discuss your requirements with our team to find a design that complements your home.",
   cards: [
  {
    id: 1,
    title: "Upholstered High Back Armchairs",
    para: "Add comfort and sophistication to your interiors with upholstered high back armchairs. Featuring a tall backrest, cushioned seating and attractive fabric finishes, these chairs can complement living rooms, bedrooms and personal seating areas. Explore different upholstery colours, textures and designs to create a chair that matches your home interiors.",
    imageSrc: "/services/highback-chairs/new/highback-arm-chair.jpg",
    tag: "Custom Build",
  },
  {
    id: 2,
    title: "Wooden High Back Chairs",
    para: "Bring timeless craftsmanship into your home with wooden high back chairs designed to combine an elegant appearance with practical seating. Explore different wooden frame styles, armrest designs and finishing options according to your preferences. From simple contemporary designs to more traditional furniture styles, choose a high back wooden chair that complements your living space.",
    imageSrc: "/services/highback-chairs/new/highback-wooden-chair.jpg",
    tag: "Artisan Wood",
  },
  {
    id: 3,
    title: "Classic Wingback Chairs",
    para: "Create a distinctive seating corner with a classic wingback chair featuring an extended backrest and characteristic side wings. These chairs bring a traditional yet sophisticated appearance to living rooms, bedrooms and reading areas. Choose suitable upholstery fabrics, colours and finishing details to complement classic or contemporary interiors.",
    imageSrc: "/services/highback-chairs/new/classic-wingback-chair.jpg",
    tag: "Classic",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title:
        "Why Choose Comfortify for High Back Chair Manufacturing in Delhi NCR?",
      para: "At Comfortify, we believe that comfortable furniture should also reflect your personal style and interior preferences. We offer personalised high back chair manufacturing according to your preferred design, frame style, dimensions, upholstery and cushioning requirements. Depending on your project, you can discuss on-site or workshop-based manufacturing options with our team. We also present available fabric, foam and upholstery choices so that you can compare the options before making your selection. Our attention to material selection, craftsmanship and finishing helps us create high back chairs that complement your home and everyday seating needs.",
      imageSrc: "/services/highback-chairs/new/classic-wingback-chair.jpg",
      imageTitleandAlt:
        "Craftsman upholstering a custom high back chair frame in the workshop",
      ctaLabel: "Contact Now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Crafted with Care for Lasting Comfort and Elegant Finishing",
      para: "A well-made high back chair requires more than an attractive design. Its frame, seat cushioning, backrest support and upholstery all contribute to the overall seating experience and final appearance. At Comfortify, we focus on these important details while manufacturing your chair according to the selected design and requirements. From the chair structure and cushioning to fabric selection and finishing, we help you explore suitable options to create comfortable and visually appealing furniture for your home.",
      materials: [
        {
          id: "chair-frame-support",
          title: "Chair Frame & Structural Support",
          para: "The frame provides the foundation of a high back chair and supports its seat, backrest and armrests. We focus on suitable frame construction and careful assembly to create a stable chair structure. Available frame material and design options can be discussed according to your preferences.",
          imageSrc: "/services/highback-chairs/new/highback-wooden-chair.jpg",
          imageAlt: "Solid wooden high back chair frame and structural joints",
          highlights: ["Stable structure", "Seasoned wood", "Custom dimensions"],
        },
        {
          id: "seat-back-cushioning",
          title: "Seat & Back Cushioning",
          para: "Comfortable seating depends on appropriate cushioning for both the seat and backrest. Explore available foam and cushioning options according to your preferred seating feel and design. The aim is to create a pleasant seating experience while maintaining the intended shape and appearance of the chair.",
          imageSrc: "/services/highback-chairs/new/highback-arm-chair.jpg",
          imageAlt: "Ergonomic seat and tall backrest foam cushioning",
          highlights: ["Ergonomic back support", "High-density foam", "Holds shape"],
        },
        {
          id: "fabric-upholstery",
          title: "Fabric & Upholstery Selection",
          para: "Upholstery plays an important role in the overall look and feel of a high back chair. Choose from available fabric colours, textures and upholstery styles to complement your furniture and interior theme. Our team can present suitable material options before manufacturing.",
          imageSrc: "/services/highback-chairs/new/classic-wingback-chair.jpg",
          imageAlt: "Curated upholstery fabric swatches for high back chairs",
          highlights: ["Rich textures", "Wide colour range", "Durable weaves"],
        },
        {
          id: "stitching-finishing",
          title: "Stitching & Final Finishing",
          para: "Careful upholstery fitting, stitching and finishing contribute to the overall appearance of a high back chair. From the backrest detailing to the seat and armrest finish, we focus on manufacturing workmanship and the details that give your furniture a neat and well-finished look.",
          imageSrc: "/services/highback-chairs/new/highback-wooden-chair.jpg",
          imageAlt: "Precision stitching and detailed armrest finishing on a high back chair",
          highlights: ["Clean tailoring", "Detailed armrests", "Refined polish"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Backed by Comfortify' quality assurance across frame construction, cushioning, upholstery, and workmanship.",
      },
      ctaLabel: "Discuss Your Chair Requirements",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title:
        "Common Questions About New High Back Chair Manufacturing in Delhi NCR",
      faqs: [
        {
          id: 1,
          question:
            "Where can I find a high back chair manufacturer in Delhi NCR?",
          answer:
            "Comfortify offers new high back chair manufacturing services for customers looking for personalised residential furniture in Delhi NCR. You can discuss your preferred chair design, frame style, upholstery, fabric, colour and cushioning requirements with our team. Whether you need a wooden high back chair, upholstered armchair or classic wingback chair, we help you explore suitable options for your home.",
        },
        {
          id: 2,
          question: "How much does a custom high back chair cost in Delhi NCR?",
          answer:
            "The cost of a custom high back chair depends on its design, dimensions, frame material, upholstery fabric, cushioning and finishing requirements. A simple wooden high back chair may have different manufacturing costs from a detailed upholstered or tufted wingback chair. Contact Comfortify with your preferred design and requirements to discuss suitable materials and receive a personalised quotation.",
        },
        {
          id: 3,
          question:
            "Can I get a high back chair manufactured according to my preferred design?",
          answer:
            "Yes. You can discuss your preferred high back chair design with Comfortify before manufacturing. Options such as the backrest shape, armrests, chair dimensions, upholstery, fabric colour and finishing can be considered according to the selected design. This allows you to explore a chair that complements your furniture and available space.",
        },
        {
          id: 4,
          question:
            "What types of high back chairs can Comfortify manufacture?",
          answer:
            "You can explore different residential high back chair designs, including upholstered high back armchairs, wooden high back chairs, classic wingback chairs, tufted designer chairs and high back accent or lounge chairs. Our team can help you discuss suitable frame, cushioning and upholstery options according to your preferences.",
        },
        {
          id: 5,
          question:
            "What is the difference between a high back chair and a wingback chair?",
          answer:
            "A high back chair generally refers to a chair with a taller backrest, while a wingback chair has additional side panels or wings extending from the backrest. Wingback chairs commonly feature a classic design and upholstered seating, whereas high back chairs are available in several modern and traditional styles. Your choice depends on your preferred appearance and seating requirements.",
        },
        {
          id: 6,
          question:
            "Can I choose the fabric, colour and upholstery for my high back chair?",
          answer:
            "Yes. Comfortify allows customers to explore available fabric and upholstery options before selecting the final design. You can discuss different colours, textures and fabric styles with our team to find an option that complements your sofa, furniture and overall room interiors.",
        },
        {
          id: 7,
          question:
            "What materials are used in high back chair manufacturing?",
          answer:
            "High back chair manufacturing generally involves a supporting frame, seat and back cushioning, upholstery fabric and finishing materials. The selected materials can influence the chair's construction, appearance and seating experience. At Comfortify, you can discuss available frame, foam and upholstery options before confirming your chair design.",
        },
        {
          id: 8,
          question:
            "Can I get a wooden high back chair with cushioned seating?",
          answer:
            "Yes. You can discuss wooden high back chair designs with cushioned seats and upholstered backrests according to your preferences. Depending on the selected style, you can explore different frame finishes, cushion materials, upholstery fabrics and colours to create a suitable chair for your living room or bedroom.",
        },
        {
          id: 9,
          question:
            "Are high back chairs suitable for living rooms and bedrooms?",
          answer:
            "Yes. High back chairs can be used in living rooms, bedrooms, reading corners and other indoor seating areas. A stylish upholstered armchair or wingback chair can create an attractive seating corner, while a wooden high back chair can complement more traditional or contemporary furniture arrangements. The most suitable option depends on your available space and interior style.",
        },
        {
          id: 10,
          question:
            "Does Comfortify provide on-site and workshop-based high back chair manufacturing?",
          answer:
            "Comfortify offers manufacturing arrangements that can be discussed according to your project requirements. Depending on the chair design, available working space and site conditions, on-site or workshop-based manufacturing options may be considered. Contact our team to understand which option is suitable for your location and selected design.",
        },
        {
          id: 11,
          question:
            "How long does it take to manufacture a custom high back chair?",
          answer:
            "The manufacturing time depends on the chair design, frame construction, upholstery requirements, material selection and finishing details. A straightforward wooden chair may require a different production schedule from a detailed upholstered or tufted wingback chair. Comfortify can discuss the expected manufacturing timeline after understanding your requirements and confirming the design.",
        },
        {
          id: 12,
          question:
            "Does Comfortify manufacture high back chairs in Noida, Greater Noida and Ghaziabad?",
          answer:
            "Comfortify caters to furniture requirements across Delhi NCR, including customers looking for high back chair manufacturing in Noida, Greater Noida and Ghaziabad. You can discuss your preferred chair style, frame material, fabric, cushioning and finishing requirements with our team to understand the available manufacturing options for your location.",
        },
        {
          id: 13,
          question:
            "Can I get a new high back chair manufactured in Delhi and Gurugram?",
          answer:
            "Customers in Delhi and Gurugram can contact Comfortify to discuss their new high back chair manufacturing requirements. Whether you prefer a modern upholstered armchair, wooden high back chair, designer wingback chair or a comfortable accent chair, our team can help you explore suitable options according to your home interiors and preferences.",
        },
        {
          id: 14,
          question:
            "What should I consider before ordering a new high back chair?",
          answer:
            "Before ordering a high back chair, consider where you plan to place it, the available floor space, backrest height, seat dimensions, armrest design and cushioning preference. You should also compare upholstery fabrics, colours and frame finishes to ensure that the chair complements your existing furniture. Discussing these details with Comfortify can help you select a design that suits your space and requirements.",
        },
      ],
    },
  },
  {
    slug: "new-recliner",
    HeroSection: {
      title:
        "Recliner Chair Manufacturer in Delhi NCR – Comfort Designed Around You",
      description:
        "Comfortify is among the leading manufacturers of custom recliner chairs to make your home cozier. We design, upholster, and cushion new recliners tailored to your comfort and space. Whether you are looking for a manual or motorised recliner, or a single-seater lounge recliner, you can customise the styling, materials, and reclining features with our team to create the perfect recliner for everyday rest.",
      backgroundImage: "/services/recliner/new/single-seater-recliner.jpg",
      backgroundAlt:
        "Custom-made upholstered recliner chair in a cozy Delhi NCR living room",
    },
    Section2: {
      eyebrow: "RECLINERS BY COMFORTIFY",
      h2_title: "Comfortable Recliner Chair Designs for Relaxed Living",
      para: "A recliner can do more than a regular chair because you can lean back and stretch your legs out whenever you want to relax. Comfortify manufactures new models of recliners with options for different types of upholstery, cushioning, and reclining mechanisms. Whether you are picking a comfortable chair to watch TV, read, or unwind after a long day, explore designs tailored to your room, taste, and seating comfort.",
      cards: [
  {
    id: 1,
    title: "Single-Seater Recliner Chairs",
    para: "Sit back in a comfortable one-seater recliner with an integrated footrest—perfect for your bedroom, living room, or personal lounge corner. Discuss your preferred dimensions, upholstery, and cushioning to find a layout that fits your home.",
    imageSrc: "/services/recliner/new/single-seater-recliner.jpg",
    tag: "Custom Build",
  },
  {
    id: 2,
    title: "Manual & Push-Back Recliner Chairs",
    para: "Enjoy straightforward reclining functionality with a manual recliner chair. Depending on the selected mechanism, the backrest and footrest can be adjusted using a lever or push-back movement without requiring an electrical connection. This option suits people who prefer a simple reclining experience with convenient, easy-to-understand operation.",
    imageSrc: "/services/recliner/new/manual-push-recliner.jpg",
    tag: "Manual",
  },
  {
    id: 3,
    title: "Motorised Recliner Chairs",
    para: "Experience convenient reclining with a motorised chair that adjusts through powered controls. Depending on the mechanism, you can change the reclining position with minimal physical effort. Discuss the available motor, control and upholstery options with our team to explore a design that matches your comfort preferences and room requirements.",
    imageSrc: "/services/recliner/new/motorised-recliner.jpg",
    tag: "Motorised",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title:
        "Why Choose Comfortify for Recliner Chair Manufacturing in Delhi NCR?",
      para: "Comfortify believes in crafting a comfortable, easy-to-use recliner personalised to your chair size, style, upholstery, and padding. Our team offers the flexibility of on-site or workshop-based production depending on your project requirements. Compare our foam, upholstery, and fabric options—because true comfort is in the details, from frames and finishes to the reclining mechanisms you choose.",
      imageSrc: "/services/recliner/new/motorised-recliner.jpg",
      imageTitleandAlt:
        "Craftsman assembling and upholstering a custom recliner chair mechanism",
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title: "Thoughtfully Made Recliners with Comfort in Every Detail",
      para: "A good recliner needs to do more than look attractive. Its frame, reclining mechanism, seat cushioning, backrest and footrest should work together to provide a comfortable seating experience. At Comfortify, we consider these elements while planning your new recliner according to the selected design and requirements. From material selection and upholstery to fitting and finishing, our focus is on creating furniture that combines practical functionality with an appealing appearance.",
      materials: [
        {
          id: "frame-reclining-mechanism",
          title: "Frame & Reclining Mechanism",
          para: "The chair frame provides the structural support, while the reclining mechanism allows the backrest and footrest to move into different positions. We focus on selecting suitable components for the chosen design and ensuring that the mechanism and chair structure are properly fitted. Available mechanism options can be discussed before manufacturing.",
          imageSrc: "/services/recliner/new/manual-push-recliner.jpg",
          imageAlt: "Heavy-duty steel reclining mechanism and hardwood recliner frame",
          highlights: ["Smooth recline action", "Manual & motorised", "Reinforced frame"],
        },
        {
          id: "seat-backrest-footrest-cushioning",
          title: "Seat, Backrest & Footrest Cushioning",
          para: "Comfort depends on how well the seat, backrest and footrest support you in different reclining positions. Explore available foam and cushioning options according to your preferred seating feel. The right combination helps maintain a comfortable shape and a consistent appearance across the chair.",
          imageSrc: "/services/recliner/new/single-seater-recliner.jpg",
          imageAlt: "High-density multi-zone cushioning for seat, lumbar, and footrest",
          highlights: ["Full-body support", "High-density foam", "Holds shape"],
        },
        {
          id: "upholstery-fabric-selection",
          title: "Upholstery & Fabric Selection",
          para: "The upholstery influences the appearance, texture and everyday feel of your recliner. Explore available fabric and upholstery choices in different colours and finishes to complement your home interiors. Our team can present suitable material options so you can make your selection before production.",
          imageSrc: "/services/recliner/new/motorised-recliner.jpg",
          imageAlt: "Premium fabric and leatherette upholstery swatches for recliners",
          highlights: ["Breathable fabrics", "Leatherette options", "Custom colours"],
        },
        {
          id: "fitting-stitching-finishing",
          title: "Fitting, Stitching & Final Finishing",
          para: "A recliner has several moving and upholstered components that need careful fitting and finishing. From upholstery stitching and armrest detailing to the alignment of the reclining parts, we focus on the manufacturing details that contribute to a neat appearance and properly assembled chair.",
          imageSrc: "/services/recliner/new/manual-push-recliner.jpg",
          imageAlt: "Precision stitching and alignment on a newly built recliner chair",
          highlights: ["Clean seam detailing", "Aligned moving parts", "Neat finish"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Backed by Comfortify' quality assurance across structural framing, cushioning, upholstery, and craftsmanship.",
      },
      ctaLabel: "Discuss Your Recliner Requirements",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title:
        "Common Questions About New Recliner Chair Manufacturing in Delhi NCR",
      faqs: [
        {
          id: 1,
          question:
            "Where can I find a recliner chair manufacturer in Delhi NCR?",
          answer:
            "Comfortify offers new recliner manufacturing services for customers looking for comfortable and personalised seating furniture in Delhi NCR. You can discuss your preferred chair design, reclining mechanism, dimensions, upholstery and cushioning requirements with our team. Whether you need a single-seater recliner or a design with additional features, we can help you explore suitable options for your home.",
        },
        {
          id: 2,
          question: "How much does a custom recliner chair cost in Delhi NCR?",
          answer:
            "The price of a recliner chair depends on its size, frame construction, reclining mechanism, upholstery, cushioning and additional features. A manual single-seater model may have different manufacturing costs from a motorised or rocker recliner. Share your preferred design and requirements with Comfortify to discuss available materials and receive a personalised quotation.",
        },
        {
          id: 3,
          question:
            "What types of recliner chairs can Comfortify manufacture?",
          answer:
            "You can discuss different residential recliner styles, including single-seater recliners, manual and push-back models, motorised chairs and designs with rocker or swivel functionality, depending on availability. The final configuration can be considered according to your preferred seating experience, room space, upholstery and design requirements.",
        },
        {
          id: 4,
          question:
            "What is the difference between a manual and a motorised recliner?",
          answer:
            "A manual recliner uses a mechanical mechanism, commonly operated through a lever or push-back movement, to adjust the seating position. A motorised recliner uses an electric motor and controls to adjust the backrest or footrest with less physical effort. Your choice depends on convenience, budget, power access and how frequently you plan to use the reclining function.",
        },
        {
          id: 5,
          question:
            "Can I get a single-seater recliner designed for my living room?",
          answer:
            "Yes. You can discuss a single-seater recliner according to your available room space and preferred seating dimensions. Consider the chair's width, backrest height and the extra clearance needed when it is fully reclined. Comfortify can help you explore suitable design, cushioning and upholstery options for your living room.",
        },
        {
          id: 6,
          question:
            "Can I select the fabric, colour and upholstery for my recliner?",
          answer:
            "Yes. You can explore available fabric and upholstery options before finalising the design. Different colours, textures and finishes can change the overall appearance and feel of the chair. Our team can present suitable choices so you can select upholstery that complements your sofa, furniture and home interiors.",
        },
        {
          id: 7,
          question: "What materials are used in recliner chair manufacturing?",
          answer:
            "A recliner generally includes a supporting frame, a reclining mechanism, seat and backrest cushioning, footrest components and upholstery. The materials selected for these parts influence the chair's construction, appearance and seating experience. At Comfortify, you can discuss the available material and upholstery options according to your chosen design.",
        },
        {
          id: 8,
          question:
            "Does a recliner chair need extra space to open fully?",
          answer:
            "Yes. A recliner usually needs additional clearance behind or in front of the chair, depending on its reclining mechanism and design. Before choosing one, measure the available floor area and consider the space required when the backrest is tilted and the footrest is extended. This helps you select a model that fits comfortably without restricting movement around the room.",
        },
        {
          id: 9,
          question:
            "Are recliner chairs suitable for everyday use at home?",
          answer:
            "A well-selected recliner can be used for everyday relaxation, reading and watching television. When choosing one, pay attention to the frame construction, reclining mechanism, cushioning and upholstery because these elements influence comfort and usability. The design should also suit the user's seating preferences and available room space.",
        },
        {
          id: 10,
          question:
            "Does Comfortify provide on-site and workshop-based recliner manufacturing?",
          answer:
            "Comfortify offers manufacturing arrangements that can be discussed according to your project requirements. The suitable option may depend on the chair design, availability of working space and requirements of the reclining mechanism. Contact our team to understand whether on-site or workshop-based production is appropriate for your selected model.",
        },
        {
          id: 11,
          question:
            "How long does it take to manufacture a new recliner chair?",
          answer:
            "The manufacturing time depends on the selected design, frame construction, mechanism, upholstery and finishing requirements. A straightforward manual recliner may involve a different production process from a model that includes motorised or additional movement features. Comfortify can discuss the expected timeline after understanding your requirements and confirming the design.",
        },
        {
          id: 12,
          question:
            "Does Comfortify provide recliner manufacturing in Noida, Greater Noida and Ghaziabad?",
          answer:
            "Comfortify caters to furniture requirements across Delhi NCR, including customers looking for recliner manufacturing in Noida, Greater Noida and Ghaziabad. You can discuss your preferred seating style, reclining mechanism, upholstery and design requirements with our team to understand the available manufacturing arrangements for your location.",
        },
        {
          id: 13,
          question:
            "Can I get a new recliner chair manufactured in Delhi and Gurugram?",
          answer:
            "Customers in Delhi and Gurugram can contact Comfortify to discuss their recliner manufacturing requirements. Whether you prefer a manual single-seater chair, an upholstered recliner or a motorised design, our team can help you explore suitable options based on your space, comfort preferences and interior style.",
        },
        {
          id: 14,
          question:
            "Does Comfortify provide a warranty or guarantee on newly manufactured recliners?",
          answer:
            "Warranty or guarantee coverage should be confirmed according to the selected chair, reclining mechanism, frame, upholstery and other components. These parts may have different coverage conditions, particularly when a motorised mechanism is involved. Contact Comfortify before placing your order to understand the applicable terms, coverage period and exclusions.",
        },
      ],
    },
  },
  {
    slug: "new-dining-chair",
    HeroSection: {
      title:
        "Custom Dining Chair Manufacturer in Delhi NCR – Made to Suit Your Dining Space",
      description:
        "Looking for dining chairs that complement your table and the way your home is designed? Comfortify offers new dining chair manufacturing in Delhi NCR, with options for different frame styles, seating designs, cushioning and finishes. Whether you prefer classic wooden chairs, comfortable upholstered seating, cane-back designs or modern dining armchairs, you can discuss your preferred look and material choices with our team. We focus on creating seating that feels comfortable around the dining table and looks right in your home.",
      backgroundImage: "/services/dining/new/wooden-dining-chair.jpg",
      backgroundAlt:
        "Custom-crafted dining chairs around a modern wooden dining table in Delhi NCR",
    },
    Section2: {
      eyebrow: "DINING CHAIRS BY COMFORTIFY",
      h2_title:
        "Dining Chair Designs That Bring Comfort and Character to Your Home",
      para: "Dining chairs are used every day, so they should look good, feel comfortable and work well with your dining table. Comfortify offers different styles of dining chairs to suit modern and traditional interiors. Explore wooden frames, upholstered seats, cushioned backrests, cane detailing and different armrest designs. You can discuss the chair dimensions, finish, fabric and required quantity with our team to find a suitable design for your dining area.",
   cards: [
  {
    id: 1,
    title: "Solid Wooden Dining Chairs",
    para: "Bring natural warmth and timeless appeal to your dining area with beautifully finished wooden dining chairs. From simple contemporary silhouettes to more traditional designs, wooden chairs can complement a wide range of dining tables and interiors. Discuss your preferred frame style, backrest design and wood finish to create seating that suits your home.",
    imageSrc: "/services/dining/new/wooden-dining-chair.jpg",
    tag: "Artisan Wood",
  },
  {
    id: 2,
    title: "Upholstered & Cushioned Dining Chairs",
    para: "Make everyday dining more comfortable with chairs featuring cushioned seats and upholstered backrests. Explore different fabric textures, colours and cushioning preferences to create a seating style that feels welcoming and complements your dining room. These designs are particularly suitable for families who enjoy spending more time together around the table.",
    imageSrc: "/services/dining/new/cusioned-chair.jpg",
    tag: "Custom Build",
  },
  {
    id: 3,
    title: "Cane & Rattan-Back Dining Chairs",
    para: "Add a natural, handcrafted touch to your dining space with cane and rattan-inspired chair designs. Their woven back details bring texture and visual interest while pairing beautifully with wooden frames and natural interior themes. Discuss the available cane, frame and seat-finish options to find a design that complements your dining furniture.",
    imageSrc: "/services/dining/new/rattan-back-chair.jpg",
    tag: "Handwoven",
  },
  {
    id: 4,
    title: "Dining Armchairs",
    para: "Give your dining area a more relaxed and distinctive look with dining chairs featuring supportive armrests. These designs can work particularly well at the ends of a dining table or as part of a coordinated seating arrangement. Explore suitable frame styles, seat cushioning and upholstery options according to your table design and available space.",
    imageSrc: "/services/dining/new/arm-chair.jpg",
    tag: "Armchair",
  },
  {
    id: 5,
    title: "Modern & Contemporary Dining Chairs",
    para: "For homes with a clean, modern interior, contemporary dining chairs offer a simple way to complete the dining area. Explore streamlined frames, distinctive backrest shapes, subtle detailing and coordinated finishes. Whether you prefer an understated look or a more eye-catching design, discuss the available options to suit your dining table and overall décor.",
    imageSrc: "/services/dining/new/modren-chair.jpg",
    tag: "Modern",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title:
        "Why Choose Comfortify for Dining Chair Manufacturing in Delhi NCR?",
      para: "The right dining chairs should work with your table, fit comfortably into the room and reflect your personal taste. At Comfortify, we take your seating requirements, preferred design and interior style into consideration before manufacturing. You can discuss chair dimensions, frame styles, armrests, cushioning and finishing options with our team. We also help you explore available fabrics, foam and upholstery materials before you make your selection. Depending on the design and project requirements, on-site or workshop-based manufacturing arrangements can also be discussed. Our aim is to create dining chairs that feel at home in your space rather than look like an unrelated addition.",
      imageSrc: "/services/dining/new/arm-chair.jpg",
      imageTitleandAlt:
        "Craftsman finishing a custom wooden and upholstered dining chair in the workshop",
      ctaLabel: "Contact Now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title: "Thoughtful Construction for Comfortable Everyday Dining",
      para: "A dining chair needs to offer more than an attractive appearance. The frame should provide suitable support, the seat should feel comfortable and the overall dimensions should work with your dining table. At Comfortify, we pay attention to these details while planning your new chairs. From frame construction and cushioning to upholstery and final finishing, we discuss the available choices according to your preferred design and requirements.",
      materials: [
        {
          id: "chair-frame-support",
          title: "Chair Frame & Structural Support",
          para: "The frame forms the foundation of a dining chair and supports its seat, backrest and armrests. We focus on appropriate frame construction and careful assembly to create a stable seating structure. Available frame materials and design options can be discussed before manufacturing.",
          imageSrc: "/services/dining/new/modren-chair.jpg",
          imageAlt: "Solid hardwood dining chair frame and mortise joinery",
          highlights: ["Seasoned hardwood", "Reinforced joints", "Stable balance"],
        },
        {
          id: "seat-cushioning-support",
          title: "Seat Cushioning & Back Support",
          para: "The right seat and backrest make a difference during everyday meals and longer conversations around the table. Explore available foam and cushioning options according to your preferred seating feel and design. The selected arrangement should complement the chair's shape while providing comfortable support.",
          imageSrc: "/services/dining/new/cusioned-chair.jpg",
          imageAlt: "High-density seat padding and ergonomic dining chair backrest",
          highlights: ["Ergonomic posture", "High-density foam", "Long-meal comfort"],
        },
        {
          id: "fabric-upholstery-cane",
          title: "Fabric, Upholstery & Cane Detailing",
          para: "The materials used on a chair influence its overall appearance and feel. Choose from available fabric colours, textures, upholstery styles and decorative details to coordinate with your dining table and interiors. Where applicable, cane or woven-back designs can also be discussed with our team.",
          imageSrc: "/services/dining/new/rattan-back-chair.jpg",
          imageAlt: "Upholstery fabric swatches and natural woven cane detailing",
          highlights: ["Stain-friendly fabrics", "Natural woven cane", "Custom colours"],
        },
        {
          id: "dimensions-finishing-workmanship",
          title: "Dimensions, Finishing & Workmanship",
          para: "A dining chair should be proportioned to work comfortably with the table rather than simply look attractive on its own. We consider the seat, backrest and armrest design along with the intended finish. Careful fitting, stitching, assembly and finishing help create a neat final appearance.",
          imageSrc: "/services/dining/new/wooden-dining-chair.jpg",
          imageAlt: "Smooth wood polish and tailored upholstery stitching on dining chairs",
          highlights: ["Table-matched height", "Smooth wood polish", "Precision stitching"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Backed by Comfortify' quality assurance across frame joinery, cushioning, upholstery, and finishing.",
      },
      ctaLabel: "Discuss Your Dining Chair Requirements",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title:
        "Common Questions About New Dining Chair Manufacturing in Delhi NCR",
      faqs: [
        {
          id: 1,
          question:
            "Where can I find a custom dining chair manufacturer in Delhi NCR?",
          answer:
            "Comfortify provides new dining chair manufacturing services for customers looking for personalised furniture in Delhi NCR. You can discuss your preferred chair design, frame material, upholstery, cushioning, dimensions and finish with our team. Whether you need wooden dining chairs, cushioned seating, cane-back designs or dining armchairs, we help you explore options suited to your home.",
        },
        {
          id: 2,
          question:
            "How much does it cost to manufacture dining chairs in Delhi NCR?",
          answer:
            "The cost depends on the chair design, frame material, dimensions, cushioning, upholstery and finishing requirements. A simple wooden chair may have different manufacturing costs from an upholstered or detailed dining armchair. The number of chairs required can also affect the overall quotation. Share your preferred design and requirements with Comfortify to discuss the available options and receive a personalised estimate.",
        },
        {
          id: 3,
          question:
            "Can dining chairs be made to match my existing dining table?",
          answer:
            "Yes. You can discuss your existing dining table's height, design, finish and available seating space before finalising your chairs. The seat height, backrest and armrest dimensions can be considered so the new seating looks coordinated and fits comfortably around the table.",
        },
        {
          id: 4,
          question:
            "What types of dining chairs can Comfortify manufacture?",
          answer:
            "You can explore different residential styles, including solid wooden dining chairs, upholstered and cushioned chairs, cane or rattan-back designs, dining armchairs and modern contemporary chairs. The final design can be discussed according to your dining table, interior style, seating preferences and required quantity.",
        },
        {
          id: 5,
          question:
            "Are wooden dining chairs a good choice for everyday use?",
          answer:
            "Wooden dining chairs are a popular choice because they complement many interior styles and can be finished in different colours and designs. Their suitability for everyday use depends on the frame construction, joints, finish and overall workmanship. You can discuss the available material and design options with Comfortify according to your requirements.",
        },
        {
          id: 6,
          question:
            "Can I choose the fabric and cushioning for upholstered dining chairs?",
          answer:
            "Yes. You can explore available upholstery fabrics, colours, textures and cushioning options before confirming your design. Our team can present suitable material choices so that you can compare their appearance and seating feel. This also helps you coordinate the chairs with your dining table and other furniture.",
        },
        {
          id: 7,
          question:
            "Can I get dining chairs with a cane or rattan backrest?",
          answer:
            "You can discuss cane and rattan-style backrest designs with Comfortify, depending on the available material and manufacturing options. These styles can add texture and a natural look to a dining area, especially when paired with wooden frames. Contact our team to confirm the designs and finishes currently available.",
        },
        {
          id: 8,
          question:
            "Can I choose dining chairs with or without armrests?",
          answer:
            "Yes. Both armrest and armless styles can be considered according to your seating preferences and dining table design. Armchairs can offer a more relaxed seating style, while armless chairs are often easier to arrange around a table. Before finalising your design, consider the available space and whether the arms can fit comfortably beneath the table.",
        },
        {
          id: 9,
          question:
            "Can I order a single dining chair or a complete set?",
          answer:
            "You can discuss the required quantity with Comfortify, whether you need an individual replacement chair or several matching chairs for your dining area. The design, dimensions and finish can be planned around your existing furniture and seating requirements. Confirm the available manufacturing quantity when requesting your quotation.",
        },
        {
          id: 10,
          question: "What materials are used in dining chair manufacturing?",
          answer:
            "Dining chairs generally combine a supporting frame with seat and backrest components, and may include foam cushioning, upholstery fabric or cane detailing depending on the design. The choice of materials influences the chair's appearance, construction and seating experience. Our team can discuss the available options before manufacturing begins.",
        },
        {
          id: 11,
          question:
            "How do I choose the right dining chair size for my table?",
          answer:
            "Start by measuring your dining table and the space available around it. Consider the seat height, chair width, backrest height and armrest dimensions. There should be enough room for people to sit comfortably, move their chairs and get in and out without crowding one another. Sharing your table measurements with our team can help you discuss a suitable design.",
        },
        {
          id: 12,
          question:
            "Does Comfortify offer on-site and workshop-based dining chair manufacturing?",
          answer:
            "Manufacturing arrangements can be discussed according to your preferred design and project requirements. Depending on the chair's construction, available working space and site conditions, on-site or workshop-based work may be considered. Contact our team to understand which option is suitable for your project.",
        },
        {
          id: 13,
          question:
            "Does Comfortify provide new dining chair manufacturing in Noida, Greater Noida and Ghaziabad?",
          answer:
            "Comfortify caters to furniture requirements across Delhi NCR, including customers looking for new dining chairs in Noida, Greater Noida and Ghaziabad. You can discuss your preferred style, dimensions, frame material and upholstery requirements with our team to understand the available manufacturing arrangements for your location.",
        },
        {
          id: 14,
          question:
            "Can I get new dining chairs manufactured in Delhi and Gurugram?",
          answer:
            "Customers in Delhi and Gurugram can contact Comfortify to discuss their dining chair requirements. Whether you prefer wooden seating, cushioned upholstery, cane-back detailing or a contemporary dining armchair, our team can help you explore designs that complement your dining table and home interiors.",
        },
      ],
    },
  },

  // Old  Repair Content
  {
    slug: "sofa-repair",
    HeroSection: {
      title:
        "Sofa Repair in Delhi NCR – Restore Comfort and Give Your Old Sofa a Fresh Look",
      description:
        "Has your sofa started losing its comfort, developed torn upholstery or begun showing signs of wear? Comfortify provides sofa repair services in Delhi NCR to help bring tired, damaged furniture back into use. From sagging cushions and worn-out foam to fabric replacement, upholstery work and wooden frame repairs, we look at what your sofa actually needs before recommending the work. Whether it is a family sofa you have used for years or a favourite piece that still suits your home, our aim is to restore its comfort, appearance and everyday usefulness.",
      backgroundImage: "/services/sofa/repair/complete-sofa-repair.jpg",
      backgroundAlt:
        "Restored comfortable sofa with fresh upholstery in a Delhi NCR living room",
    },
    Section2: {
      eyebrow: "SOFA REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "Sofa Repair Services That Bring Back Comfort and Everyday Use",
      para: "A sofa does not always need replacing when its cushions become flat, the fabric starts wearing out or a part of its frame becomes loose. Often, repairing the damaged section can make a noticeable difference. Comfortify handles different sofa repair requirements, from cushion and foam work to upholstery changes and structural repairs. We first understand the condition of your furniture and the result you are looking for, then discuss suitable repair and material options with you.",
    cards: [
  {
    id: 1,
    title: "Sofa Foam Replacement & Cushion Repair",
    para: "When sofa seats become flat, uneven or uncomfortable, worn-out foam may be the reason. We assess the condition of the cushions and discuss suitable foam and filling options according to the seating support you need. Whether one cushion has lost its shape or the entire sofa feels less comfortable than before, the repair can be planned around its actual condition.",
    imageSrc: "/services/sofa/repair/sofa-form-cloth-repair.jpg",
    tag: "Repair",
  },
  {
    id: 3,
    title: "Wooden Sofa Frame & Joint Repair",
    para: "Loose joints, cracked wooden sections and an unstable frame can affect the strength of a sofa as well as the way it feels when you sit down. The damaged areas need to be checked carefully before deciding how they should be repaired. We consider the existing frame and its construction while discussing suitable ways to improve the sofa's stability and support.",
    imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
    tag: "Structural",
  },
  {
    id: 4,
    title: "Sofa Spring & Seat Support Repair",
    para: "A sofa seat that dips in the middle or feels uneven may have a problem with its springs or underlying support. Simply adding new foam will not always solve the issue. We consider the seat structure and supporting components to understand what is causing the problem, then discuss the repair required to bring the seating back to a more comfortable condition.",
    imageSrc: "/services/sofa/repair/spring-repair.jpg",
    tag: "Support",
  },
  {
    id: 5,
    title: "Sofa Stitching & Upholstery Finishing Repair",
    para: "Loose stitching, open seams and damaged upholstery around the arms, seats or backrest can spoil the appearance of a sofa. Depending on the extent of the damage, the affected sections may need stitching, refitting or upholstery work. Attention to these smaller details helps give the sofa a neater finish and keeps the repaired areas in line with the rest of the furniture.",
    imageSrc: "/services/sofa/repair/sofa-striching.jpg",
    tag: "Detailing",
  },
  {
    id: 6,
    title: "Leather & Rexine Sofa Repair",
    para: "Leather and rexine sofas need an approach that suits their surface material. Cracked, peeling or damaged sections should be assessed before choosing a repair or upholstery solution. Share the sofa's condition and material details with our team so we can discuss the suitable treatment and available options for your furniture.",
    imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
    tag: "Surface Care",
  },
  {
    id: 7,
    title: "Complete Sofa Repair & Restoration",
    para: "Sometimes a sofa needs attention in more than one area. The cushions may have lost their support, the fabric may be worn and the frame may also need repair. In such cases, we consider the sofa as a whole and discuss the work needed across its different components. The aim is to make practical use of the existing furniture wherever its condition allows.",
    imageSrc: "/services/sofa/repair/complete-sofa-repair.jpg",
    tag: "Restoration",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title: "Why Choose Comfortify for Sofa Repair in Delhi NCR?",
      para: "A good sofa repair starts with understanding what has gone wrong, not simply covering up the visible damage. At Comfortify, we consider the condition of your sofa, the materials already used and the kind of finish you want before discussing the repair. You can explore available fabric, foam and upholstery options before making a selection. Depending on the nature of the work and the site requirements, on-site or workshop-based arrangements can also be discussed. We pay attention to the parts that matter in everyday use, from the supporting frame and seat cushioning to upholstery fitting and final finishing. Our focus is to help you get more comfortable and useful years from furniture that is still worth keeping.",
      imageSrc: "/services/sofa/repair/sofa-form-cloth-repair.jpg",
      imageTitleandAlt:
        "Craftsman inspecting and restoring a wooden sofa frame and cushioning",
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Reliable Sofa Repair with Assurance on Materials and Workmanship",
      para: "At Comfortify, we want you to feel confident about the sofa repair work carried out at your home. Our repair guarantee covers the materials used, fabric replaced and specific areas repaired, depending on the work included in your service. Whether we replace worn-out foam, change the upholstery fabric, repair the wooden frame or improve the seating support, we provide assurance on the work completed by our team. If the same problem returns in an area repaired by us within the applicable guarantee period, you can contact us so that the issue can be inspected and addressed under the agreed repair terms.",
      materials: [
        {
          id: "materials-used",
          title: "Guarantee on Materials Used",
          para: "When new materials are used during your sofa repair, the applicable guarantee covers the materials supplied and installed by Comfortify. Whether it involves replacing foam, springs or other supporting components, we take responsibility for the materials used as part of the agreed repair work, giving you added confidence in the restoration.",
          imageSrc: "/services/sofa/repair/spring-repair.jpg",
          imageAlt: "High-density replacement foam and spring support components",
          highlights: ["Supplied foam & springs", "Verified quality", "Agreed terms"],
        },
        {
          id: "fabric-replacement",
          title: "Guarantee on Sofa Fabric Replacement",
          para: "When we replace the fabric of your sofa, our guarantee covers the fabric supplied and the upholstery work completed by our team, according to the agreed terms. We pay attention to fabric fitting, stitching and finishing to ensure the replaced upholstery looks neat and complements your existing sofa.",
          imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
          imageAlt: "Replaced sofa upholstery fabric with neat stitching and finish",
          highlights: ["Supplied fabric covered", "Neat upholstery fit", "Clean stitching"],
        },
        {
          id: "frame-seating-support",
          title: "Guarantee on Repaired Frame & Seating Support",
          para: "A sofa's wooden frame, joints, springs and seating support play an important role in its stability and comfort. When these components are repaired by Comfortify, our guarantee covers the specific areas and workmanship included in the repair. We focus on restoring the affected sections so your sofa can provide dependable support during everyday use.",
          imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
          imageAlt: "Reinforced wooden sofa frame joints and seating support webbing",
          highlights: ["Repaired joints & springs", "Restored stability", "Covered workmanship"],
        },
        {
          id: "same-repair-assurance",
          title: "Assurance Against the Same Repair Problem",
          para: "We stand behind the repair work completed by our team. If the same problem returns in the specific area repaired by Comfortify within its applicable guarantee period, you can contact us to have the issue inspected and addressed under the agreed terms. This assurance applies to the original repair work and does not automatically cover new damage, unrelated faults or problems caused by misuse or accidental damage.",
          imageSrc: "/services/sofa/repair/sofa-striching.jpg",
          imageAlt: "Quality inspection on a restored sofa after upholstery and frame repair",
          highlights: ["Re-inspection support", "Original repair covered", "Transparent policy"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Assurance on materials supplied, fabric replaced, and specific repaired areas under agreed service terms.",
      },
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Common Questions About Sofa Repair Services in Delhi NCR",
      faqs: [
        {
          id: 1,
          question:
            "Where can I find professional sofa repair services in Delhi NCR?",
          answer:
            "Comfortify provides sofa repair services for customers across Delhi NCR. We help with common furniture problems such as sagging cushions, worn-out foam, damaged upholstery, loose frame sections and fabric changes. You can discuss your sofa's condition, preferred materials and repair requirements with our team to understand the available options.",
        },
        {
          id: 2,
          question: "How much does sofa repair cost in Delhi NCR?",
          answer:
            "The cost of sofa repair in Delhi NCR depends on the type of damage, sofa size, materials and amount of work involved. Replacing a single cushion is different from changing the upholstery or repairing a damaged wooden frame. The final cost also depends on the fabric and foam options you select. Contact Comfortify with your requirements to discuss a suitable repair estimate.",
        },
        {
          id: 3,
          question: "Does Comfortify provide sofa repair at home?",
          answer:
            "Comfortify can discuss on-site and workshop-based arrangements for sofa work. The suitable option depends on the type of repair, the condition of the sofa, the work required and the available space at your location. Share the details of your furniture with our team so the appropriate arrangement can be discussed before the work begins.",
        },
        {
          id: 4,
          question:
            "Do you provide sofa repair services in Noida and Greater Noida?",
          answer:
            "Customers looking for sofa repair in Noida, Greater Noida and nearby areas can contact Comfortify to discuss their requirements. Whether your sofa has damaged upholstery, flattened cushions, loose joints or a worn-out frame, our team can help you understand the possible repair options. Contact us to confirm availability for your specific locality and discuss the work required.",
        },
        {
          id: 5,
          question: "Can I get sofa repair services in Delhi and Gurugram?",
          answer:
            "Comfortify caters to furniture requirements across Delhi NCR, including customers in Delhi and Gurugram. You can contact our team for sofa repair, cushion and foam work, upholstery changes and other restoration requirements. Share your location and a brief description of the damage so we can discuss the available service arrangements.",
        },
        {
          id: 6,
          question: "Does Comfortify offer sofa repair in Ghaziabad?",
          answer:
            "Customers in Ghaziabad can contact Comfortify for sofa repair and upholstery requirements. Whether you need help with damaged fabric, uncomfortable seating or a sofa that requires structural attention, we can discuss the condition of your furniture and the suitable work involved. Service arrangements can be confirmed according to your location and repair requirements.",
        },
        {
          id: 7,
          question:
            "Can a sagging sofa be repaired without buying a new one?",
          answer:
            "In many cases, yes. A sofa that has started sagging may have worn-out foam, damaged springs, loose webbing or an issue with its supporting frame. The correct solution depends on what is causing the problem. If the main structure is still in a repairable condition, addressing the damaged components may help restore its seating comfort without replacing the entire sofa.",
        },
        {
          id: 8,
          question:
            "Can you replace sofa foam without changing the existing fabric?",
          answer:
            "Yes, replacing the foam does not always require a complete fabric change. If the existing upholstery is in suitable condition, the possibility of retaining it can be discussed. The final approach depends on how the sofa has been made, how the covers are fitted and whether the old fabric can be removed and refitted properly.",
        },
        {
          id: 9,
          question:
            "Can I change the fabric of my old sofa during repair?",
          answer:
            "Yes. A sofa fabric change can give old furniture a fresh appearance without requiring a completely new sofa. You can explore different upholstery fabrics, colours and textures with Comfortify before choosing a suitable option. The condition of the existing cushions and frame should also be considered when planning the upholstery work.",
        },
        {
          id: 10,
          question:
            "Can you repair a broken wooden sofa frame or loose joints?",
          answer:
            "A damaged wooden sofa frame or loose joints should be checked before deciding on the repair. The work depends on the location of the damage, the frame construction and the overall condition of the sofa. Where the existing structure can be repaired, the affected sections and joints can be addressed as part of the restoration work.",
        },
        {
          id: 11,
          question:
            "Why does my sofa feel uncomfortable even after replacing its cushions?",
          answer:
            "If a sofa still feels uncomfortable after cushion replacement, the cause may be related to its springs, webbing or underlying frame support. The problem may not be limited to the foam. Having the seating structure checked can help identify the reason for uneven or sagging support and determine what should be repaired next.",
        },
        {
          id: 12,
          question: "Do you repair leather and rexine sofas?",
          answer:
            "Leather and rexine sofas need repair solutions suited to their particular surface material. The type of damage, such as peeling, cracking or worn upholstery, affects the work that may be possible. Share the material details and condition of your sofa with Comfortify so the team can discuss suitable treatment and available options.",
        },
        {
          id: 13,
          question: "How long does it take to repair a sofa?",
          answer:
            "The time required depends on the type of repair and the amount of work involved. A small cushion or stitching repair may take less time than a complete fabric change or a job that also involves the wooden frame and seating support. The timeline can be discussed more accurately once the condition of the sofa and the required work have been understood.",
        },
        {
          id: 14,
          question:
            "Is repairing an old sofa better than buying a new one?",
          answer:
            "It depends on the condition of the sofa and what needs to be repaired. If the frame is still sound and the main problems are related to foam, cushions or upholstery, repairing the existing furniture may be worth considering. If the structure is severely damaged or the repair required is extensive, replacement may be a more practical choice. Assessing the sofa first helps you make a more informed decision.",
        },
      ],
    },
  },
  {
    slug: "sofa-repair-in-gurugram",
    HeroSection: {
      title:
        "Sofa Repair in Gurugram - Fabric Change, Foam Replacement and Upholstery",
      description:
        "Sofa repair in Gurugram by Comfortify, near Sikandarpur Metro Station. Fabric change, foam replacement, sagging seat correction, leatherette repair and complete upholstery makeover for fabric, leather and L-shape sofas across Gurgaon. Call or WhatsApp +91 63985 55038, share a photo of your sofa, and we will tell you honestly whether repair makes sense before you spend anything.",
      backgroundImage: "/services/sofa/city/sofa-repair-in-gurugram.jpg",
      backgroundAlt:
        "Comfortify craftsman doing sofa repair in a Gurugram home, fabric and foam work in progress",
    },
    Section2: {
      eyebrow: "SOFA REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "Sofa Repair in Gurugram - What We Fix at Your Home",
      para: "Gurugram homes see heavy daily use, and premium fabric and leatherette sofas here usually need foam, stitching or cover work long before the frame gives up. Comfortify is based near Sikandarpur Metro Station, so Gurugram is our home ground for sofa repair. We cover DLF Phases 1 to 5, Golf Course Road, Sohna Road, Sushant Lok, Sector 56, Palam Vihar, MG Road and New Gurugram. Share a photo on WhatsApp and we will explain what your sofa needs - foam, fabric, springs, frame or a full makeover - and what it will involve, before any work starts.",
    cards: [
  {
    id: 1,
    title: "Sofa Foam Replacement & Cushion Repair",
    para: "When sofa seats become flat, uneven or uncomfortable, worn-out foam may be the reason. We assess the condition of the cushions and discuss suitable foam and filling options according to the seating support you need. Whether one cushion has lost its shape or the entire sofa feels less comfortable than before, the repair can be planned around its actual condition.",
    imageSrc: "/services/sofa/repair/sofa-form-cloth-repair.jpg",
    tag: "Repair",
  },
  {
    id: 3,
    title: "Wooden Sofa Frame & Joint Repair",
    para: "Loose joints, cracked wooden sections and an unstable frame can affect the strength of a sofa as well as the way it feels when you sit down. The damaged areas need to be checked carefully before deciding how they should be repaired. We consider the existing frame and its construction while discussing suitable ways to improve the sofa's stability and support.",
    imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
    tag: "Structural",
  },
  {
    id: 4,
    title: "Sofa Spring & Seat Support Repair",
    para: "A sofa seat that dips in the middle or feels uneven may have a problem with its springs or underlying support. Simply adding new foam will not always solve the issue. We consider the seat structure and supporting components to understand what is causing the problem, then discuss the repair required to bring the seating back to a more comfortable condition.",
    imageSrc: "/services/sofa/repair/spring-repair.jpg",
    tag: "Support",
  },
  {
    id: 5,
    title: "Sofa Stitching & Upholstery Finishing Repair",
    para: "Loose stitching, open seams and damaged upholstery around the arms, seats or backrest can spoil the appearance of a sofa. Depending on the extent of the damage, the affected sections may need stitching, refitting or upholstery work. Attention to these smaller details helps give the sofa a neater finish and keeps the repaired areas in line with the rest of the furniture.",
    imageSrc: "/services/sofa/repair/sofa-striching.jpg",
    tag: "Detailing",
  },
  {
    id: 6,
    title: "Leather & Rexine Sofa Repair",
    para: "Leather and rexine sofas need an approach that suits their surface material. Cracked, peeling or damaged sections should be assessed before choosing a repair or upholstery solution. Share the sofa's condition and material details with our team so we can discuss the suitable treatment and available options for your furniture.",
    imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
    tag: "Surface Care",
  },
  {
    id: 7,
    title: "Complete Sofa Repair & Restoration",
    para: "Sometimes a sofa needs attention in more than one area. The cushions may have lost their support, the fabric may be worn and the frame may also need repair. In such cases, we consider the sofa as a whole and discuss the work needed across its different components. The aim is to make practical use of the existing furniture wherever its condition allows.",
    imageSrc: "/services/sofa/repair/complete-sofa-repair.jpg",
    tag: "Restoration",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title: "Why Gurugram Families Choose Comfortify for Sofa Repair",
      para: "Comfortify has 15+ years of furniture experience, 400+ satisfied clients and a 5-year warranty on repair work. For sofa repair in Gurugram, we first check the frame, foam, springs and cover, then suggest only the work your sofa actually needs. You choose the fabric and foam firmness from samples, the price is confirmed before work begins, and most repairs are planned around your home schedule. Call or WhatsApp +91 63985 55038 to book your sofa inspection in Gurugram.",
      imageSrc: "/services/sofa/city/sofa-repair-in-gurugram.jpg",
      imageTitleandAlt:
        "Sofa repair work by Comfortify at a home in Gurugram",
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Reliable Sofa Repair with Assurance on Materials and Workmanship",
      para: "At Comfortify, we want you to feel confident about the sofa repair work carried out at your home. Our repair guarantee covers the materials used, fabric replaced and specific areas repaired, depending on the work included in your service. Whether we replace worn-out foam, change the upholstery fabric, repair the wooden frame or improve the seating support, we provide assurance on the work completed by our team. If the same problem returns in an area repaired by us within the applicable guarantee period, you can contact us so that the issue can be inspected and addressed under the agreed repair terms.",
      materials: [
        {
          id: "materials-used",
          title: "Guarantee on Materials Used",
          para: "When new materials are used during your sofa repair, the applicable guarantee covers the materials supplied and installed by Comfortify. Whether it involves replacing foam, springs or other supporting components, we take responsibility for the materials used as part of the agreed repair work, giving you added confidence in the restoration.",
          imageSrc: "/services/sofa/repair/spring-repair.jpg",
          imageAlt: "High-density replacement foam and spring support components",
          highlights: ["Supplied foam & springs", "Verified quality", "Agreed terms"],
        },
        {
          id: "fabric-replacement",
          title: "Guarantee on Sofa Fabric Replacement",
          para: "When we replace the fabric of your sofa, our guarantee covers the fabric supplied and the upholstery work completed by our team, according to the agreed terms. We pay attention to fabric fitting, stitching and finishing to ensure the replaced upholstery looks neat and complements your existing sofa.",
          imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
          imageAlt: "Replaced sofa upholstery fabric with neat stitching and finish",
          highlights: ["Supplied fabric covered", "Neat upholstery fit", "Clean stitching"],
        },
        {
          id: "frame-seating-support",
          title: "Guarantee on Repaired Frame & Seating Support",
          para: "A sofa's wooden frame, joints, springs and seating support play an important role in its stability and comfort. When these components are repaired by Comfortify, our guarantee covers the specific areas and workmanship included in the repair. We focus on restoring the affected sections so your sofa can provide dependable support during everyday use.",
          imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
          imageAlt: "Reinforced wooden sofa frame joints and seating support webbing",
          highlights: ["Repaired joints & springs", "Restored stability", "Covered workmanship"],
        },
        {
          id: "same-repair-assurance",
          title: "Assurance Against the Same Repair Problem",
          para: "We stand behind the repair work completed by our team. If the same problem returns in the specific area repaired by Comfortify within its applicable guarantee period, you can contact us to have the issue inspected and addressed under the agreed terms. This assurance applies to the original repair work and does not automatically cover new damage, unrelated faults or problems caused by misuse or accidental damage.",
          imageSrc: "/services/sofa/repair/sofa-striching.jpg",
          imageAlt: "Quality inspection on a restored sofa after upholstery and frame repair",
          highlights: ["Re-inspection support", "Original repair covered", "Transparent policy"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Assurance on materials supplied, fabric replaced, and specific repaired areas under agreed service terms.",
      },
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Sofa Repair in Gurugram - Common Questions",
      faqs: [
        {
          id: 1,
          question:
            "Where can I get sofa repair in Gurugram?",
          answer:
            "Comfortify provides sofa repair across Gurugram, covering DLF Phases 1 to 5, Golf Course Road, Sohna Road, Sushant Lok, Sector 56, Palam Vihar, MG Road and New Gurugram. Call or WhatsApp +91 63985 55038, share a photo of your sofa, and we will confirm the repair options and estimate for your locality.",
        },
        {
          id: 2,
          question: "How much does sofa repair cost in Gurugram?",
          answer:
            "The cost depends on the sofa size, number of seats, fabric grade, foam quality and whether springs or frame work are needed. A single cushion refill is very different from a full fabric change. Share photos on WhatsApp and we will give a clear estimate before work starts - no hidden charges later.",
        },
        {
          id: 3,
          question: "Do you provide sofa repair at home in Gurugram?",
          answer:
            "Yes, most sofa repair work in Gurugram is done at your home, including foam replacement, fabric fitting and stitching. Bigger frame or complete restoration work may be taken to the workshop and delivered back, which we confirm with you in advance.",
        },
        {
          id: 4,
          question:
            "How long does sofa repair take in Gurugram?",
          answer:
            "Small repairs like cushion refilling or stitching are usually finished the same day. A full fabric change or complete makeover generally takes a few days depending on sofa size and fabric selection. We confirm the timeline before starting.",
        },
        {
          id: 5,
          question: "Can you change sofa fabric and foam together in Gurugram?",
          answer:
            "Yes, fabric change with fresh foam is the most common makeover we do. You pick the fabric colour and texture from samples, choose foam firmness, and we rebuild the seat comfort and look together.",
        },
        {
          id: 6,
          question: "Is there a warranty on sofa repair?",
          answer:
            "Yes, Comfortify gives a 5-year warranty on repair work, covering materials supplied and the specific areas repaired under the agreed service terms.",
        },
        {
          id: 7,
          question:
            "Can a sagging sofa be repaired without buying a new one?",
          answer:
            "In many cases, yes. A sofa that has started sagging may have worn-out foam, damaged springs, loose webbing or an issue with its supporting frame. The correct solution depends on what is causing the problem. If the main structure is still in a repairable condition, addressing the damaged components may help restore its seating comfort without replacing the entire sofa.",
        },
        {
          id: 8,
          question:
            "Can you replace sofa foam without changing the existing fabric?",
          answer:
            "Yes, replacing the foam does not always require a complete fabric change. If the existing upholstery is in suitable condition, the possibility of retaining it can be discussed. The final approach depends on how the sofa has been made, how the covers are fitted and whether the old fabric can be removed and refitted properly.",
        },
        {
          id: 9,
          question:
            "Can I change the fabric of my old sofa during repair?",
          answer:
            "Yes. A sofa fabric change can give old furniture a fresh appearance without requiring a completely new sofa. You can explore different upholstery fabrics, colours and textures with Comfortify before choosing a suitable option. The condition of the existing cushions and frame should also be considered when planning the upholstery work.",
        },
        {
          id: 10,
          question:
            "Can you repair a broken wooden sofa frame or loose joints?",
          answer:
            "A damaged wooden sofa frame or loose joints should be checked before deciding on the repair. The work depends on the location of the damage, the frame construction and the overall condition of the sofa. Where the existing structure can be repaired, the affected sections and joints can be addressed as part of the restoration work.",
        },
        {
          id: 11,
          question:
            "Why does my sofa feel uncomfortable even after replacing its cushions?",
          answer:
            "If a sofa still feels uncomfortable after cushion replacement, the cause may be related to its springs, webbing or underlying frame support. The problem may not be limited to the foam. Having the seating structure checked can help identify the reason for uneven or sagging support and determine what should be repaired next.",
        },
        {
          id: 12,
          question: "Do you repair leather and rexine sofas?",
          answer:
            "Leather and rexine sofas need repair solutions suited to their particular surface material. The type of damage, such as peeling, cracking or worn upholstery, affects the work that may be possible. Share the material details and condition of your sofa with Comfortify so the team can discuss suitable treatment and available options.",
        },
        {
          id: 13,
          question: "How long does it take to repair a sofa?",
          answer:
            "The time required depends on the type of repair and the amount of work involved. A small cushion or stitching repair may take less time than a complete fabric change or a job that also involves the wooden frame and seating support. The timeline can be discussed more accurately once the condition of the sofa and the required work have been understood.",
        },
        {
          id: 14,
          question:
            "Is repairing an old sofa better than buying a new one?",
          answer:
            "It depends on the condition of the sofa and what needs to be repaired. If the frame is still sound and the main problems are related to foam, cushions or upholstery, repairing the existing furniture may be worth considering. If the structure is severely damaged or the repair required is extensive, replacement may be a more practical choice. Assessing the sofa first helps you make a more informed decision.",
        },
      ],
    },
  },
  {
    slug: "sofa-repair-in-noida",
    HeroSection: {
      title:
        "Sofa Repair in Noida - Fabric Change, Foam Replacement and Upholstery",
      description:
        "Sofa repair in Noida by Comfortify - fabric change, foam replacement, sagging seat fix, spring and frame repair, and leatherette upholstery work at your home. We serve Noida sectors and expressway societies across the city. Call or WhatsApp +91 63985 55038 with a photo of your sofa for an honest repair estimate.",
      backgroundImage: "/services/sofa/city/sofa-repair-in-noida.jpg",
      backgroundAlt:
        "Comfortify craftsman doing sofa repair in a Noida home, fabric and foam work in progress",
    },
    Section2: {
      eyebrow: "SOFA REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "Sofa Repair in Noida - What We Fix at Your Home",
      para: "In Noida, most sofa repair calls come from apartment families whose seat foam has flattened or whose fabric has faded in strong sunlight. Replacing the foam and cover usually costs far less than a new sofa of the same quality, and the frame you already own is often better than a budget replacement. We cover Sector 18, Sector 62, Sector 76, Sector 137, Sector 150, Noida Extension side sectors, Indirapuram border areas and the expressway societies. Share a photo on WhatsApp and we will explain what your sofa needs - foam, fabric, springs, frame or a full makeover - and what it will involve, before any work starts.",
    cards: [
  {
    id: 1,
    title: "Sofa Foam Replacement & Cushion Repair",
    para: "When sofa seats become flat, uneven or uncomfortable, worn-out foam may be the reason. We assess the condition of the cushions and discuss suitable foam and filling options according to the seating support you need. Whether one cushion has lost its shape or the entire sofa feels less comfortable than before, the repair can be planned around its actual condition.",
    imageSrc: "/services/sofa/repair/sofa-form-cloth-repair.jpg",
    tag: "Repair",
  },
  {
    id: 3,
    title: "Wooden Sofa Frame & Joint Repair",
    para: "Loose joints, cracked wooden sections and an unstable frame can affect the strength of a sofa as well as the way it feels when you sit down. The damaged areas need to be checked carefully before deciding how they should be repaired. We consider the existing frame and its construction while discussing suitable ways to improve the sofa's stability and support.",
    imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
    tag: "Structural",
  },
  {
    id: 4,
    title: "Sofa Spring & Seat Support Repair",
    para: "A sofa seat that dips in the middle or feels uneven may have a problem with its springs or underlying support. Simply adding new foam will not always solve the issue. We consider the seat structure and supporting components to understand what is causing the problem, then discuss the repair required to bring the seating back to a more comfortable condition.",
    imageSrc: "/services/sofa/repair/spring-repair.jpg",
    tag: "Support",
  },
  {
    id: 5,
    title: "Sofa Stitching & Upholstery Finishing Repair",
    para: "Loose stitching, open seams and damaged upholstery around the arms, seats or backrest can spoil the appearance of a sofa. Depending on the extent of the damage, the affected sections may need stitching, refitting or upholstery work. Attention to these smaller details helps give the sofa a neater finish and keeps the repaired areas in line with the rest of the furniture.",
    imageSrc: "/services/sofa/repair/sofa-striching.jpg",
    tag: "Detailing",
  },
  {
    id: 6,
    title: "Leather & Rexine Sofa Repair",
    para: "Leather and rexine sofas need an approach that suits their surface material. Cracked, peeling or damaged sections should be assessed before choosing a repair or upholstery solution. Share the sofa's condition and material details with our team so we can discuss the suitable treatment and available options for your furniture.",
    imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
    tag: "Surface Care",
  },
  {
    id: 7,
    title: "Complete Sofa Repair & Restoration",
    para: "Sometimes a sofa needs attention in more than one area. The cushions may have lost their support, the fabric may be worn and the frame may also need repair. In such cases, we consider the sofa as a whole and discuss the work needed across its different components. The aim is to make practical use of the existing furniture wherever its condition allows.",
    imageSrc: "/services/sofa/repair/complete-sofa-repair.jpg",
    tag: "Restoration",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title: "Why Noida Families Choose Comfortify for Sofa Repair",
      para: "Comfortify has 15+ years of furniture experience, 400+ satisfied clients and a 5-year warranty on repair work. For sofa repair in Noida, we first check the frame, foam, springs and cover, then suggest only the work your sofa actually needs. You choose the fabric and foam firmness from samples, the price is confirmed before work begins, and most repairs are planned around your home schedule. Call or WhatsApp +91 63985 55038 to book your sofa inspection in Noida.",
      imageSrc: "/services/sofa/city/sofa-repair-in-noida.jpg",
      imageTitleandAlt:
        "Sofa repair work by Comfortify at a home in Noida",
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Reliable Sofa Repair with Assurance on Materials and Workmanship",
      para: "At Comfortify, we want you to feel confident about the sofa repair work carried out at your home. Our repair guarantee covers the materials used, fabric replaced and specific areas repaired, depending on the work included in your service. Whether we replace worn-out foam, change the upholstery fabric, repair the wooden frame or improve the seating support, we provide assurance on the work completed by our team. If the same problem returns in an area repaired by us within the applicable guarantee period, you can contact us so that the issue can be inspected and addressed under the agreed repair terms.",
      materials: [
        {
          id: "materials-used",
          title: "Guarantee on Materials Used",
          para: "When new materials are used during your sofa repair, the applicable guarantee covers the materials supplied and installed by Comfortify. Whether it involves replacing foam, springs or other supporting components, we take responsibility for the materials used as part of the agreed repair work, giving you added confidence in the restoration.",
          imageSrc: "/services/sofa/repair/spring-repair.jpg",
          imageAlt: "High-density replacement foam and spring support components",
          highlights: ["Supplied foam & springs", "Verified quality", "Agreed terms"],
        },
        {
          id: "fabric-replacement",
          title: "Guarantee on Sofa Fabric Replacement",
          para: "When we replace the fabric of your sofa, our guarantee covers the fabric supplied and the upholstery work completed by our team, according to the agreed terms. We pay attention to fabric fitting, stitching and finishing to ensure the replaced upholstery looks neat and complements your existing sofa.",
          imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
          imageAlt: "Replaced sofa upholstery fabric with neat stitching and finish",
          highlights: ["Supplied fabric covered", "Neat upholstery fit", "Clean stitching"],
        },
        {
          id: "frame-seating-support",
          title: "Guarantee on Repaired Frame & Seating Support",
          para: "A sofa's wooden frame, joints, springs and seating support play an important role in its stability and comfort. When these components are repaired by Comfortify, our guarantee covers the specific areas and workmanship included in the repair. We focus on restoring the affected sections so your sofa can provide dependable support during everyday use.",
          imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
          imageAlt: "Reinforced wooden sofa frame joints and seating support webbing",
          highlights: ["Repaired joints & springs", "Restored stability", "Covered workmanship"],
        },
        {
          id: "same-repair-assurance",
          title: "Assurance Against the Same Repair Problem",
          para: "We stand behind the repair work completed by our team. If the same problem returns in the specific area repaired by Comfortify within its applicable guarantee period, you can contact us to have the issue inspected and addressed under the agreed terms. This assurance applies to the original repair work and does not automatically cover new damage, unrelated faults or problems caused by misuse or accidental damage.",
          imageSrc: "/services/sofa/repair/sofa-striching.jpg",
          imageAlt: "Quality inspection on a restored sofa after upholstery and frame repair",
          highlights: ["Re-inspection support", "Original repair covered", "Transparent policy"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Assurance on materials supplied, fabric replaced, and specific repaired areas under agreed service terms.",
      },
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Sofa Repair in Noida - Common Questions",
      faqs: [
        {
          id: 1,
          question:
            "Where can I get sofa repair in Noida?",
          answer:
            "Comfortify provides sofa repair across Noida, covering Sector 18, Sector 62, Sector 76, Sector 137, Sector 150, Noida Extension side sectors, Indirapuram border areas and the expressway societies. Call or WhatsApp +91 63985 55038, share a photo of your sofa, and we will confirm the repair options and estimate for your locality.",
        },
        {
          id: 2,
          question: "How much does sofa repair cost in Noida?",
          answer:
            "The cost depends on the sofa size, number of seats, fabric grade, foam quality and whether springs or frame work are needed. A single cushion refill is very different from a full fabric change. Share photos on WhatsApp and we will give a clear estimate before work starts - no hidden charges later.",
        },
        {
          id: 3,
          question: "Do you provide sofa repair at home in Noida?",
          answer:
            "Yes, most sofa repair work in Noida is done at your home, including foam replacement, fabric fitting and stitching. Bigger frame or complete restoration work may be taken to the workshop and delivered back, which we confirm with you in advance.",
        },
        {
          id: 4,
          question:
            "How long does sofa repair take in Noida?",
          answer:
            "Small repairs like cushion refilling or stitching are usually finished the same day. A full fabric change or complete makeover generally takes a few days depending on sofa size and fabric selection. We confirm the timeline before starting.",
        },
        {
          id: 5,
          question: "Can you change sofa fabric and foam together in Noida?",
          answer:
            "Yes, fabric change with fresh foam is the most common makeover we do. You pick the fabric colour and texture from samples, choose foam firmness, and we rebuild the seat comfort and look together.",
        },
        {
          id: 6,
          question: "Is there a warranty on sofa repair?",
          answer:
            "Yes, Comfortify gives a 5-year warranty on repair work, covering materials supplied and the specific areas repaired under the agreed service terms.",
        },
        {
          id: 7,
          question:
            "Can a sagging sofa be repaired without buying a new one?",
          answer:
            "In many cases, yes. A sofa that has started sagging may have worn-out foam, damaged springs, loose webbing or an issue with its supporting frame. The correct solution depends on what is causing the problem. If the main structure is still in a repairable condition, addressing the damaged components may help restore its seating comfort without replacing the entire sofa.",
        },
        {
          id: 8,
          question:
            "Can you replace sofa foam without changing the existing fabric?",
          answer:
            "Yes, replacing the foam does not always require a complete fabric change. If the existing upholstery is in suitable condition, the possibility of retaining it can be discussed. The final approach depends on how the sofa has been made, how the covers are fitted and whether the old fabric can be removed and refitted properly.",
        },
        {
          id: 9,
          question:
            "Can I change the fabric of my old sofa during repair?",
          answer:
            "Yes. A sofa fabric change can give old furniture a fresh appearance without requiring a completely new sofa. You can explore different upholstery fabrics, colours and textures with Comfortify before choosing a suitable option. The condition of the existing cushions and frame should also be considered when planning the upholstery work.",
        },
        {
          id: 10,
          question:
            "Can you repair a broken wooden sofa frame or loose joints?",
          answer:
            "A damaged wooden sofa frame or loose joints should be checked before deciding on the repair. The work depends on the location of the damage, the frame construction and the overall condition of the sofa. Where the existing structure can be repaired, the affected sections and joints can be addressed as part of the restoration work.",
        },
        {
          id: 11,
          question:
            "Why does my sofa feel uncomfortable even after replacing its cushions?",
          answer:
            "If a sofa still feels uncomfortable after cushion replacement, the cause may be related to its springs, webbing or underlying frame support. The problem may not be limited to the foam. Having the seating structure checked can help identify the reason for uneven or sagging support and determine what should be repaired next.",
        },
        {
          id: 12,
          question: "Do you repair leather and rexine sofas?",
          answer:
            "Leather and rexine sofas need repair solutions suited to their particular surface material. The type of damage, such as peeling, cracking or worn upholstery, affects the work that may be possible. Share the material details and condition of your sofa with Comfortify so the team can discuss suitable treatment and available options.",
        },
        {
          id: 13,
          question: "How long does it take to repair a sofa?",
          answer:
            "The time required depends on the type of repair and the amount of work involved. A small cushion or stitching repair may take less time than a complete fabric change or a job that also involves the wooden frame and seating support. The timeline can be discussed more accurately once the condition of the sofa and the required work have been understood.",
        },
        {
          id: 14,
          question:
            "Is repairing an old sofa better than buying a new one?",
          answer:
            "It depends on the condition of the sofa and what needs to be repaired. If the frame is still sound and the main problems are related to foam, cushions or upholstery, repairing the existing furniture may be worth considering. If the structure is severely damaged or the repair required is extensive, replacement may be a more practical choice. Assessing the sofa first helps you make a more informed decision.",
        },
      ],
    },
  },
  {
    slug: "sofa-repair-in-greater-noida",
    HeroSection: {
      title:
        "Sofa Repair in Greater Noida - Fabric Change, Foam Replacement and Upholstery",
      description:
        "Sofa repair in Greater Noida and Greater Noida West by Comfortify - sofa fabric change, foam replacement, cushion refilling, sagging seat correction and complete restoration. From Pari Chowk to Gaur City, call or WhatsApp +91 63985 55038 and share your sofa photo for a clear repair estimate.",
      backgroundImage: "/services/sofa/city/sofa-repair-in-greater-noida.jpg",
      backgroundAlt:
        "Comfortify craftsman doing sofa repair in a Greater Noida home, fabric and foam work in progress",
    },
    Section2: {
      eyebrow: "SOFA REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "Sofa Repair in Greater Noida - What We Fix at Your Home",
      para: "Greater Noida and Greater Noida West families often bought their sofa with the flat, and five to seven years later the foam and fabric show it first. A proper repair with fresh foam and fabric brings back the sitting comfort without the cost and hassle of buying and shifting a new set. We cover Alpha, Beta, Gamma and Delta sectors, Pari Chowk, Knowledge Park, Gaur City, Noida Extension (Greater Noida West), Techzone and the Yamuna Expressway side societies. Share a photo on WhatsApp and we will explain what your sofa needs - foam, fabric, springs, frame or a full makeover - and what it will involve, before any work starts.",
    cards: [
  {
    id: 1,
    title: "Sofa Foam Replacement & Cushion Repair",
    para: "When sofa seats become flat, uneven or uncomfortable, worn-out foam may be the reason. We assess the condition of the cushions and discuss suitable foam and filling options according to the seating support you need. Whether one cushion has lost its shape or the entire sofa feels less comfortable than before, the repair can be planned around its actual condition.",
    imageSrc: "/services/sofa/repair/sofa-form-cloth-repair.jpg",
    tag: "Repair",
  },
  {
    id: 3,
    title: "Wooden Sofa Frame & Joint Repair",
    para: "Loose joints, cracked wooden sections and an unstable frame can affect the strength of a sofa as well as the way it feels when you sit down. The damaged areas need to be checked carefully before deciding how they should be repaired. We consider the existing frame and its construction while discussing suitable ways to improve the sofa's stability and support.",
    imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
    tag: "Structural",
  },
  {
    id: 4,
    title: "Sofa Spring & Seat Support Repair",
    para: "A sofa seat that dips in the middle or feels uneven may have a problem with its springs or underlying support. Simply adding new foam will not always solve the issue. We consider the seat structure and supporting components to understand what is causing the problem, then discuss the repair required to bring the seating back to a more comfortable condition.",
    imageSrc: "/services/sofa/repair/spring-repair.jpg",
    tag: "Support",
  },
  {
    id: 5,
    title: "Sofa Stitching & Upholstery Finishing Repair",
    para: "Loose stitching, open seams and damaged upholstery around the arms, seats or backrest can spoil the appearance of a sofa. Depending on the extent of the damage, the affected sections may need stitching, refitting or upholstery work. Attention to these smaller details helps give the sofa a neater finish and keeps the repaired areas in line with the rest of the furniture.",
    imageSrc: "/services/sofa/repair/sofa-striching.jpg",
    tag: "Detailing",
  },
  {
    id: 6,
    title: "Leather & Rexine Sofa Repair",
    para: "Leather and rexine sofas need an approach that suits their surface material. Cracked, peeling or damaged sections should be assessed before choosing a repair or upholstery solution. Share the sofa's condition and material details with our team so we can discuss the suitable treatment and available options for your furniture.",
    imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
    tag: "Surface Care",
  },
  {
    id: 7,
    title: "Complete Sofa Repair & Restoration",
    para: "Sometimes a sofa needs attention in more than one area. The cushions may have lost their support, the fabric may be worn and the frame may also need repair. In such cases, we consider the sofa as a whole and discuss the work needed across its different components. The aim is to make practical use of the existing furniture wherever its condition allows.",
    imageSrc: "/services/sofa/repair/complete-sofa-repair.jpg",
    tag: "Restoration",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title: "Why Greater Noida Families Choose Comfortify for Sofa Repair",
      para: "Comfortify has 15+ years of furniture experience, 400+ satisfied clients and a 5-year warranty on repair work. For sofa repair in Greater Noida, we first check the frame, foam, springs and cover, then suggest only the work your sofa actually needs. You choose the fabric and foam firmness from samples, the price is confirmed before work begins, and most repairs are planned around your home schedule. Call or WhatsApp +91 63985 55038 to book your sofa inspection in Greater Noida.",
      imageSrc: "/services/sofa/city/sofa-repair-in-greater-noida.jpg",
      imageTitleandAlt:
        "Sofa repair work by Comfortify at a home in Greater Noida",
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Reliable Sofa Repair with Assurance on Materials and Workmanship",
      para: "At Comfortify, we want you to feel confident about the sofa repair work carried out at your home. Our repair guarantee covers the materials used, fabric replaced and specific areas repaired, depending on the work included in your service. Whether we replace worn-out foam, change the upholstery fabric, repair the wooden frame or improve the seating support, we provide assurance on the work completed by our team. If the same problem returns in an area repaired by us within the applicable guarantee period, you can contact us so that the issue can be inspected and addressed under the agreed repair terms.",
      materials: [
        {
          id: "materials-used",
          title: "Guarantee on Materials Used",
          para: "When new materials are used during your sofa repair, the applicable guarantee covers the materials supplied and installed by Comfortify. Whether it involves replacing foam, springs or other supporting components, we take responsibility for the materials used as part of the agreed repair work, giving you added confidence in the restoration.",
          imageSrc: "/services/sofa/repair/spring-repair.jpg",
          imageAlt: "High-density replacement foam and spring support components",
          highlights: ["Supplied foam & springs", "Verified quality", "Agreed terms"],
        },
        {
          id: "fabric-replacement",
          title: "Guarantee on Sofa Fabric Replacement",
          para: "When we replace the fabric of your sofa, our guarantee covers the fabric supplied and the upholstery work completed by our team, according to the agreed terms. We pay attention to fabric fitting, stitching and finishing to ensure the replaced upholstery looks neat and complements your existing sofa.",
          imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
          imageAlt: "Replaced sofa upholstery fabric with neat stitching and finish",
          highlights: ["Supplied fabric covered", "Neat upholstery fit", "Clean stitching"],
        },
        {
          id: "frame-seating-support",
          title: "Guarantee on Repaired Frame & Seating Support",
          para: "A sofa's wooden frame, joints, springs and seating support play an important role in its stability and comfort. When these components are repaired by Comfortify, our guarantee covers the specific areas and workmanship included in the repair. We focus on restoring the affected sections so your sofa can provide dependable support during everyday use.",
          imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
          imageAlt: "Reinforced wooden sofa frame joints and seating support webbing",
          highlights: ["Repaired joints & springs", "Restored stability", "Covered workmanship"],
        },
        {
          id: "same-repair-assurance",
          title: "Assurance Against the Same Repair Problem",
          para: "We stand behind the repair work completed by our team. If the same problem returns in the specific area repaired by Comfortify within its applicable guarantee period, you can contact us to have the issue inspected and addressed under the agreed terms. This assurance applies to the original repair work and does not automatically cover new damage, unrelated faults or problems caused by misuse or accidental damage.",
          imageSrc: "/services/sofa/repair/sofa-striching.jpg",
          imageAlt: "Quality inspection on a restored sofa after upholstery and frame repair",
          highlights: ["Re-inspection support", "Original repair covered", "Transparent policy"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Assurance on materials supplied, fabric replaced, and specific repaired areas under agreed service terms.",
      },
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Sofa Repair in Greater Noida - Common Questions",
      faqs: [
        {
          id: 1,
          question:
            "Where can I get sofa repair in Greater Noida?",
          answer:
            "Comfortify provides sofa repair across Greater Noida, covering Alpha, Beta, Gamma and Delta sectors, Pari Chowk, Knowledge Park, Gaur City, Noida Extension (Greater Noida West), Techzone and the Yamuna Expressway side societies. Call or WhatsApp +91 63985 55038, share a photo of your sofa, and we will confirm the repair options and estimate for your locality.",
        },
        {
          id: 2,
          question: "How much does sofa repair cost in Greater Noida?",
          answer:
            "The cost depends on the sofa size, number of seats, fabric grade, foam quality and whether springs or frame work are needed. A single cushion refill is very different from a full fabric change. Share photos on WhatsApp and we will give a clear estimate before work starts - no hidden charges later.",
        },
        {
          id: 3,
          question: "Do you provide sofa repair at home in Greater Noida?",
          answer:
            "Yes, most sofa repair work in Greater Noida is done at your home, including foam replacement, fabric fitting and stitching. Bigger frame or complete restoration work may be taken to the workshop and delivered back, which we confirm with you in advance.",
        },
        {
          id: 4,
          question:
            "How long does sofa repair take in Greater Noida?",
          answer:
            "Small repairs like cushion refilling or stitching are usually finished the same day. A full fabric change or complete makeover generally takes a few days depending on sofa size and fabric selection. We confirm the timeline before starting.",
        },
        {
          id: 5,
          question: "Can you change sofa fabric and foam together in Greater Noida?",
          answer:
            "Yes, fabric change with fresh foam is the most common makeover we do. You pick the fabric colour and texture from samples, choose foam firmness, and we rebuild the seat comfort and look together.",
        },
        {
          id: 6,
          question: "Is there a warranty on sofa repair?",
          answer:
            "Yes, Comfortify gives a 5-year warranty on repair work, covering materials supplied and the specific areas repaired under the agreed service terms.",
        },
        {
          id: 7,
          question:
            "Can a sagging sofa be repaired without buying a new one?",
          answer:
            "In many cases, yes. A sofa that has started sagging may have worn-out foam, damaged springs, loose webbing or an issue with its supporting frame. The correct solution depends on what is causing the problem. If the main structure is still in a repairable condition, addressing the damaged components may help restore its seating comfort without replacing the entire sofa.",
        },
        {
          id: 8,
          question:
            "Can you replace sofa foam without changing the existing fabric?",
          answer:
            "Yes, replacing the foam does not always require a complete fabric change. If the existing upholstery is in suitable condition, the possibility of retaining it can be discussed. The final approach depends on how the sofa has been made, how the covers are fitted and whether the old fabric can be removed and refitted properly.",
        },
        {
          id: 9,
          question:
            "Can I change the fabric of my old sofa during repair?",
          answer:
            "Yes. A sofa fabric change can give old furniture a fresh appearance without requiring a completely new sofa. You can explore different upholstery fabrics, colours and textures with Comfortify before choosing a suitable option. The condition of the existing cushions and frame should also be considered when planning the upholstery work.",
        },
        {
          id: 10,
          question:
            "Can you repair a broken wooden sofa frame or loose joints?",
          answer:
            "A damaged wooden sofa frame or loose joints should be checked before deciding on the repair. The work depends on the location of the damage, the frame construction and the overall condition of the sofa. Where the existing structure can be repaired, the affected sections and joints can be addressed as part of the restoration work.",
        },
        {
          id: 11,
          question:
            "Why does my sofa feel uncomfortable even after replacing its cushions?",
          answer:
            "If a sofa still feels uncomfortable after cushion replacement, the cause may be related to its springs, webbing or underlying frame support. The problem may not be limited to the foam. Having the seating structure checked can help identify the reason for uneven or sagging support and determine what should be repaired next.",
        },
        {
          id: 12,
          question: "Do you repair leather and rexine sofas?",
          answer:
            "Leather and rexine sofas need repair solutions suited to their particular surface material. The type of damage, such as peeling, cracking or worn upholstery, affects the work that may be possible. Share the material details and condition of your sofa with Comfortify so the team can discuss suitable treatment and available options.",
        },
        {
          id: 13,
          question: "How long does it take to repair a sofa?",
          answer:
            "The time required depends on the type of repair and the amount of work involved. A small cushion or stitching repair may take less time than a complete fabric change or a job that also involves the wooden frame and seating support. The timeline can be discussed more accurately once the condition of the sofa and the required work have been understood.",
        },
        {
          id: 14,
          question:
            "Is repairing an old sofa better than buying a new one?",
          answer:
            "It depends on the condition of the sofa and what needs to be repaired. If the frame is still sound and the main problems are related to foam, cushions or upholstery, repairing the existing furniture may be worth considering. If the structure is severely damaged or the repair required is extensive, replacement may be a more practical choice. Assessing the sofa first helps you make a more informed decision.",
        },
      ],
    },
  },
  {
    slug: "sofa-repair-in-ghaziabad",
    HeroSection: {
      title:
        "Sofa Repair in Ghaziabad - Fabric Change, Foam Replacement and Upholstery",
      description:
        "Sofa repair in Ghaziabad by Comfortify - fabric change, foam and cushion replacement, wooden frame and joint repair, leatherette fixing and complete sofa restoration in Indirapuram, Vaishali, Raj Nagar Extension and across Ghaziabad. Call or WhatsApp +91 63985 55038 with your sofa photo for an honest estimate.",
      backgroundImage: "/services/sofa/city/sofa-repair-in-ghaziabad.jpg",
      backgroundAlt:
        "Comfortify craftsman doing sofa repair in a Ghaziabad home, fabric and foam work in progress",
    },
    Section2: {
      eyebrow: "SOFA REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "Sofa Repair in Ghaziabad - What We Fix at Your Home",
      para: "Ghaziabad sofas work hard - big families, daily guests and wooden sofa sets that have been in the home for years. Most of these sets do not need replacing; new foam, fresh fabric and tightened joints make them feel new again at a fraction of the replacement cost. We cover Indirapuram, Vaishali, Raj Nagar, Raj Nagar Extension, Kaushambi, Vasundhara, Crossings Republik and Wave City. Share a photo on WhatsApp and we will explain what your sofa needs - foam, fabric, springs, frame or a full makeover - and what it will involve, before any work starts.",
    cards: [
  {
    id: 1,
    title: "Sofa Foam Replacement & Cushion Repair",
    para: "When sofa seats become flat, uneven or uncomfortable, worn-out foam may be the reason. We assess the condition of the cushions and discuss suitable foam and filling options according to the seating support you need. Whether one cushion has lost its shape or the entire sofa feels less comfortable than before, the repair can be planned around its actual condition.",
    imageSrc: "/services/sofa/repair/sofa-form-cloth-repair.jpg",
    tag: "Repair",
  },
  {
    id: 3,
    title: "Wooden Sofa Frame & Joint Repair",
    para: "Loose joints, cracked wooden sections and an unstable frame can affect the strength of a sofa as well as the way it feels when you sit down. The damaged areas need to be checked carefully before deciding how they should be repaired. We consider the existing frame and its construction while discussing suitable ways to improve the sofa's stability and support.",
    imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
    tag: "Structural",
  },
  {
    id: 4,
    title: "Sofa Spring & Seat Support Repair",
    para: "A sofa seat that dips in the middle or feels uneven may have a problem with its springs or underlying support. Simply adding new foam will not always solve the issue. We consider the seat structure and supporting components to understand what is causing the problem, then discuss the repair required to bring the seating back to a more comfortable condition.",
    imageSrc: "/services/sofa/repair/spring-repair.jpg",
    tag: "Support",
  },
  {
    id: 5,
    title: "Sofa Stitching & Upholstery Finishing Repair",
    para: "Loose stitching, open seams and damaged upholstery around the arms, seats or backrest can spoil the appearance of a sofa. Depending on the extent of the damage, the affected sections may need stitching, refitting or upholstery work. Attention to these smaller details helps give the sofa a neater finish and keeps the repaired areas in line with the rest of the furniture.",
    imageSrc: "/services/sofa/repair/sofa-striching.jpg",
    tag: "Detailing",
  },
  {
    id: 6,
    title: "Leather & Rexine Sofa Repair",
    para: "Leather and rexine sofas need an approach that suits their surface material. Cracked, peeling or damaged sections should be assessed before choosing a repair or upholstery solution. Share the sofa's condition and material details with our team so we can discuss the suitable treatment and available options for your furniture.",
    imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
    tag: "Surface Care",
  },
  {
    id: 7,
    title: "Complete Sofa Repair & Restoration",
    para: "Sometimes a sofa needs attention in more than one area. The cushions may have lost their support, the fabric may be worn and the frame may also need repair. In such cases, we consider the sofa as a whole and discuss the work needed across its different components. The aim is to make practical use of the existing furniture wherever its condition allows.",
    imageSrc: "/services/sofa/repair/complete-sofa-repair.jpg",
    tag: "Restoration",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title: "Why Ghaziabad Families Choose Comfortify for Sofa Repair",
      para: "Comfortify has 15+ years of furniture experience, 400+ satisfied clients and a 5-year warranty on repair work. For sofa repair in Ghaziabad, we first check the frame, foam, springs and cover, then suggest only the work your sofa actually needs. You choose the fabric and foam firmness from samples, the price is confirmed before work begins, and most repairs are planned around your home schedule. Call or WhatsApp +91 63985 55038 to book your sofa inspection in Ghaziabad.",
      imageSrc: "/services/sofa/city/sofa-repair-in-ghaziabad.jpg",
      imageTitleandAlt:
        "Sofa repair work by Comfortify at a home in Ghaziabad",
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Reliable Sofa Repair with Assurance on Materials and Workmanship",
      para: "At Comfortify, we want you to feel confident about the sofa repair work carried out at your home. Our repair guarantee covers the materials used, fabric replaced and specific areas repaired, depending on the work included in your service. Whether we replace worn-out foam, change the upholstery fabric, repair the wooden frame or improve the seating support, we provide assurance on the work completed by our team. If the same problem returns in an area repaired by us within the applicable guarantee period, you can contact us so that the issue can be inspected and addressed under the agreed repair terms.",
      materials: [
        {
          id: "materials-used",
          title: "Guarantee on Materials Used",
          para: "When new materials are used during your sofa repair, the applicable guarantee covers the materials supplied and installed by Comfortify. Whether it involves replacing foam, springs or other supporting components, we take responsibility for the materials used as part of the agreed repair work, giving you added confidence in the restoration.",
          imageSrc: "/services/sofa/repair/spring-repair.jpg",
          imageAlt: "High-density replacement foam and spring support components",
          highlights: ["Supplied foam & springs", "Verified quality", "Agreed terms"],
        },
        {
          id: "fabric-replacement",
          title: "Guarantee on Sofa Fabric Replacement",
          para: "When we replace the fabric of your sofa, our guarantee covers the fabric supplied and the upholstery work completed by our team, according to the agreed terms. We pay attention to fabric fitting, stitching and finishing to ensure the replaced upholstery looks neat and complements your existing sofa.",
          imageSrc: "/services/sofa/repair/leather-sofa-repair.jpg",
          imageAlt: "Replaced sofa upholstery fabric with neat stitching and finish",
          highlights: ["Supplied fabric covered", "Neat upholstery fit", "Clean stitching"],
        },
        {
          id: "frame-seating-support",
          title: "Guarantee on Repaired Frame & Seating Support",
          para: "A sofa's wooden frame, joints, springs and seating support play an important role in its stability and comfort. When these components are repaired by Comfortify, our guarantee covers the specific areas and workmanship included in the repair. We focus on restoring the affected sections so your sofa can provide dependable support during everyday use.",
          imageSrc: "/services/sofa/repair/wooden-joint-sofa-repair.jpg",
          imageAlt: "Reinforced wooden sofa frame joints and seating support webbing",
          highlights: ["Repaired joints & springs", "Restored stability", "Covered workmanship"],
        },
        {
          id: "same-repair-assurance",
          title: "Assurance Against the Same Repair Problem",
          para: "We stand behind the repair work completed by our team. If the same problem returns in the specific area repaired by Comfortify within its applicable guarantee period, you can contact us to have the issue inspected and addressed under the agreed terms. This assurance applies to the original repair work and does not automatically cover new damage, unrelated faults or problems caused by misuse or accidental damage.",
          imageSrc: "/services/sofa/repair/sofa-striching.jpg",
          imageAlt: "Quality inspection on a restored sofa after upholstery and frame repair",
          highlights: ["Re-inspection support", "Original repair covered", "Transparent policy"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "Assurance on materials supplied, fabric replaced, and specific repaired areas under agreed service terms.",
      },
      ctaLabel: "Contact now",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Sofa Repair in Ghaziabad - Common Questions",
      faqs: [
        {
          id: 1,
          question:
            "Where can I get sofa repair in Ghaziabad?",
          answer:
            "Comfortify provides sofa repair across Ghaziabad, covering Indirapuram, Vaishali, Raj Nagar, Raj Nagar Extension, Kaushambi, Vasundhara, Crossings Republik and Wave City. Call or WhatsApp +91 63985 55038, share a photo of your sofa, and we will confirm the repair options and estimate for your locality.",
        },
        {
          id: 2,
          question: "How much does sofa repair cost in Ghaziabad?",
          answer:
            "The cost depends on the sofa size, number of seats, fabric grade, foam quality and whether springs or frame work are needed. A single cushion refill is very different from a full fabric change. Share photos on WhatsApp and we will give a clear estimate before work starts - no hidden charges later.",
        },
        {
          id: 3,
          question: "Do you provide sofa repair at home in Ghaziabad?",
          answer:
            "Yes, most sofa repair work in Ghaziabad is done at your home, including foam replacement, fabric fitting and stitching. Bigger frame or complete restoration work may be taken to the workshop and delivered back, which we confirm with you in advance.",
        },
        {
          id: 4,
          question:
            "How long does sofa repair take in Ghaziabad?",
          answer:
            "Small repairs like cushion refilling or stitching are usually finished the same day. A full fabric change or complete makeover generally takes a few days depending on sofa size and fabric selection. We confirm the timeline before starting.",
        },
        {
          id: 5,
          question: "Can you change sofa fabric and foam together in Ghaziabad?",
          answer:
            "Yes, fabric change with fresh foam is the most common makeover we do. You pick the fabric colour and texture from samples, choose foam firmness, and we rebuild the seat comfort and look together.",
        },
        {
          id: 6,
          question: "Is there a warranty on sofa repair?",
          answer:
            "Yes, Comfortify gives a 5-year warranty on repair work, covering materials supplied and the specific areas repaired under the agreed service terms.",
        },
        {
          id: 7,
          question:
            "Can a sagging sofa be repaired without buying a new one?",
          answer:
            "In many cases, yes. A sofa that has started sagging may have worn-out foam, damaged springs, loose webbing or an issue with its supporting frame. The correct solution depends on what is causing the problem. If the main structure is still in a repairable condition, addressing the damaged components may help restore its seating comfort without replacing the entire sofa.",
        },
        {
          id: 8,
          question:
            "Can you replace sofa foam without changing the existing fabric?",
          answer:
            "Yes, replacing the foam does not always require a complete fabric change. If the existing upholstery is in suitable condition, the possibility of retaining it can be discussed. The final approach depends on how the sofa has been made, how the covers are fitted and whether the old fabric can be removed and refitted properly.",
        },
        {
          id: 9,
          question:
            "Can I change the fabric of my old sofa during repair?",
          answer:
            "Yes. A sofa fabric change can give old furniture a fresh appearance without requiring a completely new sofa. You can explore different upholstery fabrics, colours and textures with Comfortify before choosing a suitable option. The condition of the existing cushions and frame should also be considered when planning the upholstery work.",
        },
        {
          id: 10,
          question:
            "Can you repair a broken wooden sofa frame or loose joints?",
          answer:
            "A damaged wooden sofa frame or loose joints should be checked before deciding on the repair. The work depends on the location of the damage, the frame construction and the overall condition of the sofa. Where the existing structure can be repaired, the affected sections and joints can be addressed as part of the restoration work.",
        },
        {
          id: 11,
          question:
            "Why does my sofa feel uncomfortable even after replacing its cushions?",
          answer:
            "If a sofa still feels uncomfortable after cushion replacement, the cause may be related to its springs, webbing or underlying frame support. The problem may not be limited to the foam. Having the seating structure checked can help identify the reason for uneven or sagging support and determine what should be repaired next.",
        },
        {
          id: 12,
          question: "Do you repair leather and rexine sofas?",
          answer:
            "Leather and rexine sofas need repair solutions suited to their particular surface material. The type of damage, such as peeling, cracking or worn upholstery, affects the work that may be possible. Share the material details and condition of your sofa with Comfortify so the team can discuss suitable treatment and available options.",
        },
        {
          id: 13,
          question: "How long does it take to repair a sofa?",
          answer:
            "The time required depends on the type of repair and the amount of work involved. A small cushion or stitching repair may take less time than a complete fabric change or a job that also involves the wooden frame and seating support. The timeline can be discussed more accurately once the condition of the sofa and the required work have been understood.",
        },
        {
          id: 14,
          question:
            "Is repairing an old sofa better than buying a new one?",
          answer:
            "It depends on the condition of the sofa and what needs to be repaired. If the frame is still sound and the main problems are related to foam, cushions or upholstery, repairing the existing furniture may be worth considering. If the structure is severely damaged or the repair required is extensive, replacement may be a more practical choice. Assessing the sofa first helps you make a more informed decision.",
        },
      ],
    },
  },
  {
    slug: "sofa-cum-bed-repair",
    HeroSection: {
      title:
        "Sofa Cum Bed Repair in Delhi NCR – Get Your Sofa Bed Working Smoothly Again",
      description:
        "Is your sofa cum bed becoming difficult to open, refusing to fold properly or losing its comfort when used as a bed? Comfortify provides sofa cum bed repair services across Delhi NCR, helping restore the functionality and comfort of your existing furniture. From damaged folding mechanisms and loose hinges to worn-out foam, mattress support and upholstery problems, we look at the issue before recommending the repair. Whether you use your sofa bed every day or bring it out whenever guests visit, our aim is to make it easier to use and more comfortable for both sitting and sleeping. We cater to furniture repair requirements across Delhi, Noida, Gurugram and Ghaziabad.",
      backgroundImage: "/services/sofa-cumbed/repair/Sofa%20Bed%20Restoration%20Showcase.png",
      backgroundAlt:
        "Smoothly restored sofa cum bed in a modern Delhi NCR living room",
    },
    Section2: {
      eyebrow: "SOFA CUM BED REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "Sofa Cum Bed Repair for Smooth Folding and Comfortable Everyday Use",
      para: "A sofa cum bed has to do two jobs: provide comfortable seating during the day and turn into a practical sleeping space whenever needed. With regular use, its folding parts may become stiff, the sliding section may get stuck or the mattress may start losing its support. These problems can make the furniture difficult to use, even when the rest of the sofa is still in good condition. At Comfortify, we address different sofa cum bed repair requirements, including mechanism issues, frame damage, cushion problems and upholstery wear. The repair is planned according to the condition and construction of your existing furniture.",
      cards: [
  
        {
          id: 4,
          title: "Sofa Cum Bed Mattress & Foam Replacement",
          para: "When the sleeping surface becomes flat, uneven or uncomfortable, the foam or mattress padding may need attention. A sofa cum bed requires suitable cushioning that provides comfort when unfolded and works with its folding arrangement. We discuss available foam and cushioning options according to the mattress dimensions and seating requirements. This can help improve the comfort of both the sofa seats and the sleeping surface.",
imageSrc: "/services/sofa-cumbed/repair/Sofa%20Bed%20Mattress%20Upgrade%20Concept.png",
          tag: "Comfort",
        },
        {
          id: 5,
          title: "Sofa Cum Bed Fabric Change & Upholstery Repair",
          para: "Damaged fabric, loose stitching and worn-out upholstery can make an otherwise functional sofa cum bed look old. A fabric change or targeted upholstery repair can improve its appearance without requiring you to replace the entire furniture piece. Explore available fabric colours, textures and upholstery options with Comfortify. The repair can be planned around the sofa's existing design, cushions and folding sections.",
imageSrc: "/services/sofa-cumbed/repair/Sofa%20Bed%20Restoration%20Showcase.png",
          tag: "Refresh",
        },
        {
          id: 6,
          title: "Complete Sofa Cum Bed Repair & Restoration",
          para: "Sometimes the problem is not limited to one component. The folding mechanism may need attention, the mattress may have lost its support and the upholstery may also show signs of wear. In such cases, we consider the overall condition of your sofa cum bed and discuss the repairs that may be required across different sections. Our focus is to restore its everyday usefulness while making practical use of the existing furniture wherever possible.",
imageSrc: "/services/sofa-cumbed/repair/Sofa%20Bed%20Restoration_%20Before%20and%20After.png",
          tag: "Restoration",
        },
      ],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title: "Why Choose Comfortify for Sofa Cum Bed Repair in Delhi NCR?",
      para: "Repairing a sofa cum bed requires attention to more than its appearance. The folding mechanism should move properly, the supporting frame should remain stable and the sleeping surface should feel comfortable when opened. At Comfortify, we first understand the problem and consider the condition of the furniture before discussing the repair. We offer on-site and workshop-based arrangements depending on the type of work and project requirements. If foam, fabric or other materials need replacement, you can explore the available options before making your selection. From mechanism fitting and structural repairs to mattress cushioning and upholstery finishing, we focus on the parts that affect how your sofa cum bed works every day. Our aim is to help you get more use from your existing furniture without making unnecessary changes.",
      imageSrc: "/services/sofa-cumbed/repair/Sofa%20Bed%20Restoration_%20Before%20and%20After.png",
      imageTitleandAlt:
        "Craftsman repairing the folding mechanism and upholstery of a sofa cum bed at an Comfortify workshop.",
      ctaLabel: "Contact Now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "REPAIR ASSURANCE BY COMFORTIFY",
      h2_title:
        "Confidence in Every Fold, with Assurance on Your Sofa Cum Bed Repairs",
      para: "A sofa cum bed must work properly in both positions. It should open without unnecessary difficulty, stay properly aligned when converted into a bed and provide stable support when someone uses it. At Comfortify, our repair assurance is linked to the specific work carried out on your furniture. When we replace a mechanism part, repair the supporting structure, install new foam or change the fabric, the applicable guarantee covers the materials and work included in that repair. We also provide support when the same fault develops again in a repaired component within its agreed guarantee period.",
      materials: [
        {
          id: "replaced-mechanism-parts",
          title: "Assurance on Replaced Mechanism Parts",
          para: "The hinges, connecting hardware and other moving components are essential to the sofa cum bed's conversion mechanism. When we replace any of these parts during repair, the applicable guarantee covers the supplied components and their fitting as recorded in the repair agreement. This gives you added confidence in the parts responsible for opening, folding and closing your sofa bed.",
          imageSrc: "/services/sofa-cumbed/repair/Sofa%20Bed%20Mattress%20Upgrade%20Concept.png",
          imageAlt: "Heavy-duty folding hinges and hardware fitted on a sofa cum bed",
          highlights: ["Hinges & hardware", "Proper alignment", "Agreed coverage"],
        },
        {
          id: "bed-platform-structure",
          title: "Guarantee on Bed Platform & Supporting Structure",
          para: "The extended sleeping section should remain properly supported when the sofa cum bed is opened. If we repair its frame, joints or supporting structure, our guarantee applies to the specific sections worked on by our team. We focus on the stability and alignment of the repaired area so that the furniture can perform its intended seating and sleeping functions.",
          imageSrc: "/services/sofa-cumbed/repair/Sofa%20Bed%20Restoration%20Showcase.png",
          imageAlt: "Reinforced sleeping platform and frame support structure",
          highlights: ["Stable sleep platform", "Repaired joints", "Balanced support"],
        },
        {
          id: "replacement-foam-upholstery",
          title: "Assurance on Replacement Foam & Upholstery",
          para: "A sofa cum bed's cushioning needs to work comfortably in its folded as well as unfolded position. When new foam or mattress padding is supplied, the applicable guarantee covers that material and its installation under the agreed terms. Similarly, when we change the fabric, the coverage applies to the replacement fabric and upholstery work completed by Comfortify.",
          imageSrc: "/services/sofa-cumbed/repair/Sofa%20Bed%20Mattress%20Upgrade%20Concept.png",
          imageAlt: "Foldable high-density mattress foam and fresh upholstery fabric",
          highlights: ["Fold-friendly foam", "Supplied fabric covered", "Neat stitching"],
        },
        {
          id: "same-mechanical-fault-support",
          title: "Support if the Same Mechanical Fault Returns",
          para: "If the same folding, sliding or support-related problem reappears in a component repaired by Comfortify during its applicable guarantee period, you can contact our team for an inspection. We will review the original repair and address the recurring issue according to the agreed coverage. This applies to the repaired fault, rather than unrelated damage or problems involving components that were not part of the original service.",
          imageSrc: "/services/sofa-cumbed/repair/Sofa%20Bed%20Restoration_%20Before%20and%20After.png",
          imageAlt: "Technician inspecting folding and sliding mechanism alignment",
          highlights: ["Re-inspection support", "Original fault covered", "Job-sheet backed"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "As mentioned in the approved sofa cum bed repair quotation or job sheet.",
      },
      ctaLabel: "Get Your Sofa Cum Bed Repaired",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title:
        "Common Questions About Sofa Cum Bed Repair Services in Delhi NCR",
      faqs: [
        {
          id: 1,
          question:
            "Where can I find sofa cum bed repair services in Delhi NCR?",
          answer:
            "Comfortify provides sofa cum bed repair services for customers across Delhi NCR, including Delhi, Noida, Gurugram and Ghaziabad. We help with common problems such as damaged folding mechanisms, loose hinges, stuck sliding sections, frame issues, uncomfortable mattresses and worn upholstery. You can discuss the condition of your furniture with our team to understand the suitable repair options.",
        },
        {
          id: 2,
          question: "How much does sofa cum bed repair cost in Delhi NCR?",
          answer:
            "The cost of sofa cum bed repair depends on the type of damage, the mechanism used, the parts that need attention and the materials required. A hinge repair may involve different work from replacing a pull-out track, repairing the frame or changing the mattress foam. Fabric replacement and upholstery work can also affect the overall cost. Contact Comfortify with your requirements to discuss a suitable repair estimate.",
        },
        {
          id: 3,
          question:
            "Can you repair a sofa cum bed that is difficult to open or close?",
          answer:
            "Yes. A sofa cum bed that becomes difficult to open or close may have a problem with its hinges, folding joints, sliding tracks or alignment. The exact cause depends on the design and condition of the furniture. We assess the affected area and discuss suitable repair work to help restore smoother movement between the sofa and bed positions.",
        },
        {
          id: 4,
          question:
            "Can a broken sofa cum bed folding mechanism or hinge be repaired?",
          answer:
            "In many cases, a damaged folding mechanism or hinge can be repaired or replaced, depending on its condition and the availability of compatible components. Loose fittings, worn connections and damaged hinge sections can affect the opening and closing process. The mechanism needs to be checked before deciding whether repair or replacement is the better option.",
        },
        {
          id: 5,
          question:
            "Do you repair the pull-out sliding mechanism of sofa cum beds?",
          answer:
            "Yes. Pull-out sofa beds can develop problems when their tracks become misaligned, rollers wear out or sliding components get damaged. These issues may cause the bed section to drag, get stuck or move unevenly. The repair depends on the existing track and roller arrangement, along with the condition of the supporting frame.",
        },
        {
          id: 6,
          question:
            "Can the wooden or metal frame of a sofa cum bed be repaired?",
          answer:
            "A damaged sofa cum bed frame should be inspected to understand the extent of the problem. Loose joints, bent metal sections and weakened wooden supports can affect the furniture's stability. Where the existing structure is suitable for repair, the affected sections can be addressed as part of the restoration work.",
        },
        {
          id: 7,
          question:
            "Can I replace the mattress foam of my sofa cum bed without buying a new one?",
          answer:
            "Yes. If the existing frame and folding arrangement are in suitable condition, replacing worn-out mattress foam may be an option. The replacement foam should be selected according to the dimensions and folding design of the sofa cum bed so that it can be used comfortably in both seating and sleeping positions.",
        },
        {
          id: 8,
          question:
            "Can I change the fabric of my sofa cum bed during repair?",
          answer:
            "Yes. You can discuss a sofa cum bed fabric change with Comfortify if the existing upholstery has become faded, torn or worn. Different fabric colours, textures and finishes can be explored before selecting a suitable option. The work can be planned around the sofa's cushions, backrest and folding sections.",
        },
        {
          id: 9,
          question: "Does Comfortify provide sofa cum bed repair at home?",
          answer:
            "Comfortify can discuss on-site and workshop-based arrangements depending on the type of repair, the furniture's condition and the work involved. Some issues may be suitable for on-site attention, while repairs involving more extensive mechanism or structural work may require a workshop arrangement. Contact our team to understand which option is appropriate for your sofa cum bed.",
        },
        {
          id: 10,
          question:
            "Do you provide sofa cum bed repair in Delhi, Noida, Gurugram and Ghaziabad?",
          answer:
            "Comfortify serves furniture repair requirements across Delhi NCR, including Delhi, Noida, Gurugram and Ghaziabad. Whether you need help with a damaged folding mechanism, uncomfortable mattress, loose frame or upholstery replacement, you can contact our team to discuss the repair and confirm the available arrangement for your location.",
        },
        {
          id: 11,
          question:
            "Why does my sofa cum bed make noise while opening or closing?",
          answer:
            "Unusual sounds may occur because of loose fittings, friction between moving parts, worn rollers, damaged hinges or misalignment in the folding mechanism. The noise may become more noticeable when the furniture is opened or closed repeatedly. Having the affected components checked can help identify the reason and determine what repair is required.",
        },
        {
          id: 12,
          question: "How long does it take to repair a sofa cum bed?",
          answer:
            "The repair time depends on the type of issue and the work involved. A minor hinge adjustment may require less time than replacing a damaged mechanism, repairing the frame or changing the mattress foam and upholstery. The expected timeline can be discussed more accurately after understanding the condition of the sofa cum bed and the materials or components required.",
        },
        {
          id: 13,
          question:
            "Is repairing a sofa cum bed better than buying a new one?",
          answer:
            "It depends on the condition of the furniture and the extent of the damage. If the frame is still in good condition and the main issues are related to the folding mechanism, foam, upholstery or a replaceable component, repair may be a practical option. However, if the structure is severely damaged or several major components need replacement, buying a new sofa cum bed may be worth considering. An assessment of the existing furniture can help you make a more informed decision.",
        },
        {
          id: 14,
          question:
            "Does Comfortify provide a guarantee after sofa cum bed repair?",
          answer:
            "Yes. Comfortify provides repair-specific assurance on materials used, fabric replaced and the particular components or areas repaired by our team, according to the agreed terms. If the same issue returns in a repaired area within its applicable guarantee period, you can contact us to have it inspected and addressed. The guarantee period and coverage are specified in the approved repair quotation or job sheet.",
        },
      ],
    },
  },
  {
    slug: "bed-repair",
    HeroSection: {
      title:
        "Bed Repair in Delhi NCR – Restore Stability, Support and Comfort to Your Bed",
      description:
        "Is your bed making noise, wobbling when you move or showing signs of damage around its frame? Comfortify provides bed repair services in Delhi NCR to help restore the strength, stability and appearance of your existing furniture. From broken wooden frames and loose joints to damaged hydraulic storage systems, sagging bed bases and worn-out headboards, we look at the actual condition of your bed before recommending the repair. Whether you have a single bed, double bed, king-size bed or a storage bed, we focus on practical repair solutions that help make your bedroom furniture comfortable and dependable again. We cater to repair requirements across Delhi, Noida, Gurugram and Ghaziabad.",
      backgroundImage: "/services/bed/repair/complete%20bed%20repair.png",
      backgroundAlt:
        "Restored sturdy wooden bed with reinforced frame in a Delhi NCR bedroom",
    },
    Section2: {
      eyebrow: "BED REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "Bed Repair Services That Bring Back Strength and Everyday Comfort",
      para: "A damaged bed can affect more than the appearance of your bedroom. Loose joints may cause continuous noise, a weak base can make the mattress feel uneven, and a faulty hydraulic system can make storage difficult to access. Replacing the entire bed is not always necessary, especially when the problem is limited to a few repairable components. Comfortify handles different bed repair requirements, including wooden frame restoration, storage mechanism repairs, headboard work and support reinforcement. We consider the construction and condition of your existing bed before discussing the work needed to make it stable and comfortable again.",
     cards: [
  {
    id: 4,
    title: "Bed Headboard & Footboard Repair",
    para: "A loose headboard, cracked wooden panel or damaged footboard can make the bed look untidy and affect its stability. The problem may be caused by loose mounting points, damaged joints or worn-out fixing hardware. We consider the design and attachment of the existing panels before discussing suitable repairs. Whether the headboard needs reinforcement, refitting or attention to its upholstered section, the work is planned around the original bed structure.",
    imageSrc: "/services/bed/repair/Bed%20Headboard%20&%20Footboard%20Repair.png",
    tag: "Restoration",
  },
  {
    id: 6,
    title: "Bed Upholstery & Fabric Repair",
    para: "Upholstered beds can develop torn fabric, loose stitching, worn padding or damaged sections around the headboard and side panels. These issues can make otherwise usable furniture look old and neglected. Comfortify can discuss suitable upholstery repair and fabric replacement options according to the existing design. You can explore available material choices before deciding how you would like the repaired bed to look.",
    imageSrc: "/services/bed/repair/Upholstered%20and%20fabric%20Bed%20Repair%20Showcase.png",
    tag: "Refresh",
  },
  {
    id: 8,
    title: "Complete Bed Repair & Restoration in Delhi NCR",
    para: "Looking for reliable bed repair services in Delhi NCR? Whether your wooden bed frame wobbles, hydraulic storage lifts fail, or upholstery and polish look worn out, Comfortify provides end-to-end bed restoration across Delhi, Noida, Gurgaon, Ghaziabad, and Faridabad. From structural joint reinforcement and slat replacement to fabric reupholstery and wood polishing, we restore your existing bed's strength, comfort, and finish at your doorstep.",
    imageSrc: "/services/bed/repair/complete%20bed%20repair.png",
    tag: "Restoration",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title: "Why Choose Comfortify for Bed Repair in Delhi NCR?",
      para: "A bed needs to remain stable night after night, so a repair should address the actual reason behind the problem rather than just hide its symptoms. At Comfortify, we look at the condition of the frame, joints, base and supporting components before discussing the work. You can understand which parts need attention and explore available material options when replacement components or upholstery are required. Depending on the repair and site conditions, work can be arranged on-site or through our workshop. We pay attention to proper fitting, structural support and finishing so that the repaired sections work with the rest of your bed. Whether you are dealing with a noisy wooden bed, a damaged storage bed or a loose headboard, our focus is on making your existing furniture useful and dependable again.",
      imageSrc: "/services/bed/repair/Upholstered%20and%20fabric%20Bed%20Repair%20Showcase.png",
      imageTitleandAlt:
        "Craftsman inspecting and repairing the wooden frame and support joints of a bed at an Comfortify workshop.",
      ctaLabel: "Contact Now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Repair Assurance for the Parts That Keep Your Bed Strong and Stable",
      para: "Your bed supports you every day, so the parts repaired during a service should be dependable after the work is completed. At Comfortify, our repair assurance is linked to the components and materials included in your approved repair. When we reinforce a wooden frame, replace a damaged support, install hydraulic components or renew the headboard upholstery, the applicable guarantee covers the specific work and materials supplied by our team. We also provide support if the same fault returns in a repaired section within its agreed guarantee period, subject to the coverage recorded in your repair quotation or job sheet.",
      materials: [
        {
          id: "replacement-materials-fittings",
          title: "Guarantee on Replacement Materials & Fittings",
          para: "When we supply replacement materials or fittings for your bed, the applicable guarantee covers the components provided and installed as part of the agreed repair. This may include replacement support pieces, fixing hardware, hydraulic components or other materials specified in your service quotation. Our assurance relates to the actual items supplied by Comfortify, rather than parts of the bed that were not included in the repair.",
          imageSrc: "/services/bed/repair/complete%20bed%20repair.png",
          imageAlt: "Replacement bed support hardware, brackets, and fittings",
          highlights: ["Supplied hardware", "Verified components", "Quotation-backed"],
        },
        {
          id: "wooden-frame-reinforcement",
          title: "Guarantee on Wooden Frame & Structural Reinforcement",
          para: "A bed frame needs properly secured joints and dependable supporting sections to remain stable. When we repair cracked wooden members, reinforce joints or work on damaged frame connections, the applicable guarantee covers the specific sections and workmanship completed by our team. This provides assurance on the structural repair carried out rather than making an unrestricted promise about the entire original bed.",
          imageSrc: "/services/bed/repair/Bed%20Headboard%20&%20Footboard%20Repair.png",
          imageAlt: "Reinforced wooden bed frame joints and side rail connections",
          highlights: ["Secured joints", "Reinforced rails", "Covered workmanship"],
        },
        {
          id: "hydraulic-mechanism-support",
          title: "Guarantee on Hydraulic Mechanism & Support Repairs",
          para: "The hydraulic lift and its connecting fittings help a storage bed open and close as intended. When these components are repaired or replaced by Comfortify, the guarantee applies to the parts supplied and the particular fitting work included in the approved service. Our focus is on the repaired mechanism and its operation, subject to the component and installation coverage agreed before the work begins.",
          imageSrc: "/services/bed/repair/complete%20bed%20repair.png",
          imageAlt: "Fitted gas lift hydraulic struts and hinges on a storage bed",
          highlights: ["Gas lift & hinges", "Smooth lift alignment", "Agreed coverage"],
        },
        {
          id: "headboard-upholstery-work",
          title: "Guarantee on Headboard & Upholstery Work",
          para: "When we replace bed fabric, repair an upholstered headboard or renew its padding, the applicable guarantee covers the materials supplied and the upholstery work completed by our team. The assurance applies to the repaired or replaced sections according to the agreed terms, giving you clarity about the work carried out on your bedroom furniture.",
          imageSrc: "/services/bed/repair/Bed%20Headboard%20&%20Footboard%20Repair.png",
          imageAlt: "Reupholstered headboard panel with fresh padding and fabric",
          highlights: ["Supplied fabric covered", "Renewed padding", "Clean upholstery fit"],
        },
        {
          id: "same-bed-repair-issue",
          title: "Support if the Same Bed Repair Issue Returns",
          para: "If the same fault develops again in a particular area repaired by Comfortify during its applicable guarantee period, contact our team for an inspection. We will review the original repair and address the recurring issue according to the coverage agreed in your repair quotation or job sheet. This applies to the original repaired fault and does not automatically include unrelated damage, newly affected components or problems caused by accidental damage or misuse.",
          imageSrc: "/services/bed/repair/Upholstered%20and%20fabric%20Bed%20Repair%20Showcase.png",
          imageAlt: "Technician inspecting repaired bed joints and platform alignment",
          highlights: ["Re-inspection support", "Original fault covered", "Job-sheet backed"],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "As specified in the approved bed repair quotation or job sheet.",
      },
      ctaLabel: "Discuss Your Bed Repair Requirements",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Common Questions About Bed Repair Services in Delhi NCR",
      faqs: [
        {
          id: 1,
          question:
            "Where can I find reliable bed repair services in Delhi NCR?",
          answer:
            "Comfortify provides bed repair services for customers across Delhi NCR. We help with common problems such as broken wooden frames, loose joints, damaged bed supports, faulty hydraulic storage mechanisms and worn-out headboards. Whether you have a single bed, double bed or king-size bed, you can discuss its condition and repair requirements with our team to explore suitable solutions.",
        },
        {
          id: 2,
          question: "How much does bed repair cost in Delhi NCR?",
          answer:
            "The cost of bed repair in Delhi NCR depends on the type of bed, the extent of the damage and the materials or components required. Repairing a loose joint may involve different work from replacing a hydraulic lift, reinforcing the frame or changing the headboard upholstery. The overall cost also depends on the amount of labour and replacement material involved. Contact Comfortify with your requirements to discuss a suitable repair estimate.",
        },
        {
          id: 3,
          question: "Can a broken wooden bed frame be repaired?",
          answer:
            "In many cases, a broken or weakened wooden bed frame can be repaired if the main structure is still suitable for restoration. The work may involve repairing damaged joints, reinforcing side rails or addressing cracked supporting sections. The correct approach depends on the extent of the damage and the construction of the bed. An inspection helps determine whether repair is practical or whether a particular section needs replacement.",
        },
        {
          id: 4,
          question: "Do you provide hydraulic storage bed repair in Delhi NCR?",
          answer:
            "Yes. Comfortify can discuss hydraulic storage bed repair requirements involving faulty lifting components, damaged hinges, loose mounting points and alignment problems. If your storage bed is difficult to open, refuses to stay raised or does not close properly, the lifting arrangement should be checked to identify the cause before deciding on the repair.",
        },
        {
          id: 5,
          question: "Why does my bed make a squeaking or creaking noise?",
          answer:
            "A bed may produce squeaking sounds because of loose joints, moving fittings, worn connections or friction between frame components. The noise can sometimes appear to come from the mattress even when the actual problem is underneath it. Checking the frame, legs, centre support and joints helps identify the source so the right repair can be carried out instead of tightening unrelated fittings.",
        },
        {
          id: 6,
          question:
            "Can you repair a sagging bed base or replace broken wooden slats?",
          answer:
            "Yes. A sagging bed base may be caused by cracked slats, weakened plywood, insufficient centre support or damage to the supporting frame. We can assess the existing structure and discuss whether the affected sections need repair, reinforcement or replacement. Restoring proper support helps the mattress sit more evenly and makes the bed more stable.",
        },
        {
          id: 7,
          question: "Can I get my bed headboard repaired or upholstered again?",
          answer:
            "Yes. A damaged headboard can often be repaired depending on its construction and condition. The work may involve tightening loose fittings, repairing wooden sections, replacing worn padding or changing the upholstery fabric. You can discuss the existing headboard design and explore suitable finishing and fabric options with Comfortify.",
        },
        {
          id: 8,
          question: "Do you repair loose bed legs and unstable bed joints?",
          answer:
            "Yes. Loose bed legs and unstable joints can make the entire frame wobble during use. The issue may be related to worn fittings, damaged connections or weakened sections of wood or metal. We assess the affected areas before discussing the necessary tightening, reinforcement or component replacement to improve the bed's stability.",
        },
        {
          id: 9,
          question: "Does Comfortify provide bed repair at home?",
          answer:
            "Comfortify can discuss on-site and workshop-based arrangements depending on the type of damage and the work involved. Some repairs may be suitable for completion at your location, while more extensive structural or finishing work may require a workshop arrangement. Share the problem and your location with our team to understand the suitable option.",
        },
        {
          id: 10,
          question:
            "Do you provide wooden bed repair for single, double, queen and king-size beds?",
          answer:
            "Yes. You can contact Comfortify regarding repair requirements for different bed sizes, including single, double, queen-size and king-size beds. The repair approach depends on the design, construction and damaged components rather than the size alone. We can discuss the frame, base, headboard and support issues according to your existing furniture.",
        },
        {
          id: 11,
          question:
            "Can the fabric of an upholstered bed or headboard be changed?",
          answer:
            "Yes. If the upholstery has become faded, torn or worn, you can discuss fabric replacement with Comfortify. Available fabric colours, textures and material options can be explored before selecting a suitable finish. The work can be planned around the existing headboard or upholstered bed panels so the repaired sections complement the furniture.",
        },
        {
          id: 12,
          question: "Can an old bed be repaired instead of buying a new one?",
          answer:
            "That depends on the condition of its main structure and the amount of repair required. If the frame is reasonably sound and the problems are limited to loose joints, damaged supports, hydraulic fittings or upholstery, repairing the existing bed may be worth considering. When the structure is extensively damaged, replacement may be more practical. Assessing the bed first helps you compare the available options.",
        },
        {
          id: 13,
          question:
            "Do you provide bed repair services in Delhi, Noida, Gurugram and Ghaziabad?",
          answer:
            "Comfortify caters to furniture repair requirements across Delhi NCR, including Delhi, Noida, Gurugram and Ghaziabad. Whether you need wooden bed frame repair, hydraulic storage bed repair, headboard work or support reinforcement, you can contact our team to discuss your requirements and confirm the available service arrangement for your location.",
        },
        {
          id: 14,
          question: "Does Comfortify provide a guarantee after bed repair?",
          answer:
            "Yes. Comfortify provides repair-specific assurance on materials supplied, replacement fittings and the particular sections repaired by our team, according to the agreed terms. If the same issue returns in a repaired area within its applicable guarantee period, you can contact us for an inspection and assistance under the original repair coverage. The guarantee period and covered components are specified in the approved repair quotation or job sheet.",
        },
      ],
    },
  },
  {
    slug: "highback-chair-repair",
    HeroSection: {
      title:
        "High Back Chair Repair in Delhi NCR – Restore Comfort, Support and a Fresh Look",
      description:
        "Has your high back chair become uncomfortable, lost its cushioning or started showing signs of wear? Comfortify provides high back chair repair services in Delhi NCR, helping restore chairs that deserve more use rather than unnecessary replacement. From flattened seat and backrest foam to torn upholstery, loose armrests and damaged wooden frames, we look at the condition of your chair before recommending the repair. Whether it is a high-back upholstered chair for your living space or an executive-style chair used every day, we focus on bringing back its comfort, appearance and proper support. Our services cater to customers across Delhi, Noida, Gurugram and Ghaziabad.",
      backgroundImage: "/services/highback-chairs/repair/Wingback%20Chair%20Restoration.png",
      backgroundAlt:
        "Restored upholstered high back chair in a modern Delhi NCR living space",
    },
    Section2: {
      eyebrow: "HIGH BACK CHAIR REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "High Back Chair Repair That Brings Back Comfort and Proper Support",
      para: "A high back chair should provide comfortable seating with proper support for both your back and shoulders. With regular use, its cushioning can become flat, the upholstery may start wearing out and the frame or armrests can develop loose connections. These problems affect how the chair feels as well as its overall appearance. Comfortify handles different high back chair repair requirements, including backrest restoration, foam replacement, upholstery changes and structural repairs. We consider the chair's design and existing condition before discussing the work and materials needed.",
      cards: [
  {
    id: 2,
    title: "High Back Chair Seat Foam & Padding Replacement",
    para: "A seat that has become hard, sagging or uncomfortable can make even a well-designed high-back chair difficult to use. This often happens when the original foam loses its shape after prolonged use. We examine the seat padding and discuss suitable replacement foam according to the chair's construction and desired seating feel. Properly fitted cushioning can help bring back a more comfortable sitting experience.",
    imageSrc: "/services/highback-chairs/repair/Wingback%20Chair%20Restoration.png",
    tag: "Comfort",
  },
  {
    id: 3,
    title: "High Back Chair Fabric Change & Upholstery Repair",
    para: "Faded fabric, torn corners and worn-out upholstery can make a chair look older than the rest of your furniture. A fabric change is a practical way to refresh its appearance while retaining the existing frame. Comfortify offers upholstery repair and fabric replacement options that can be discussed according to your preferred colours, textures and finishes. The work can include the seat, backrest, sides and other upholstered sections as required.",
    imageSrc: "/services/highback-chairs/repair/Wingback%20Chair%20Restoration%20fabric_change.png",
    tag: "Refresh",
  },
  {
    id: 7,
    title: "Complete High Back Chair Restoration",
    para: "Sometimes a chair requires more than one type of repair. The backrest may have lost its padding, the seat fabric may be torn and the wooden frame may also need attention. Instead of treating each visible issue separately, we consider the overall condition of the chair and discuss the work required across its different sections. This helps plan a more complete restoration while retaining the existing design wherever possible.",
    imageSrc: "/services/highback-chairs/repair/Vintage%20Chair%20Restoration_%20Before%20and%20After.png",
    tag: "Restoration",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title:
        "Why Choose Comfortify for High Back Chair Repair in Delhi NCR?",
      para: "A high-back chair needs careful attention because its comfort depends on how the seat, backrest, frame and armrests work together. At Comfortify, we consider these parts before recommending a repair, so the work addresses the actual condition of your chair rather than only its visible wear. You can explore available fabrics, foam and upholstery materials before choosing what suits your requirements. Depending on the chair's construction and the work involved, on-site or workshop-based repair arrangements can also be discussed. From refreshing old upholstery to restoring damaged cushioning and strengthening loose frame connections, our focus is to make your existing chair comfortable, presentable and suitable for continued use.",
      imageSrc: "/services/highback-chairs/repair/Wingback%20Chair%20Restoration%20fabric_change.png",
      imageTitleandAlt:
        "Craftsman restoring the backrest cushioning and upholstery of a high-back chair at an Comfortify workshop.",
      ctaLabel: "Contact Now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Repair Assurance for the Backrest, Seating and Structure of Your Chair",
      para: "A high-back chair should feel properly supported after its repair, especially in the areas that carry most of your weight during everyday use. At Comfortify, our repair assurance is linked to the specific materials, components and workmanship included in your approved service. When we replace the seat or backrest foam, renew the upholstery, repair the wooden frame or work on an executive chair mechanism, the applicable guarantee covers the agreed repair work. If the same fault returns in a component repaired by our team within its applicable guarantee period, you can contact us for an inspection and assistance under the agreed terms.",
      materials: [
        {
          id: "replacement-foam-backrest-padding",
          title: "Guarantee on Replacement Foam & Backrest Padding",
          para: "When we replace the seat foam or backrest padding of your high-back chair, the applicable guarantee covers the materials supplied and fitted by Comfortify, according to the agreed repair scope. This is particularly relevant when worn cushioning is replaced to restore the chair's seating comfort and back support. The coverage applies to the replacement materials included in your repair rather than the original padding that was not changed.",
          imageSrc:
            "/services/highback-chairs/repair/Vintage%20Chair%20Restoration_%20Before%20and%20After.png",
          imageAlt:
            "High-density replacement seat foam and backrest padding for high back chairs",
          highlights: [
            "Supplied seat & back foam",
            "Restored support",
            "Scope-backed",
          ],
        },
        {
          id: "fabric-replacement-upholstery",
          title: "Guarantee on Fabric Replacement & Upholstery Fitting",
          para: "A fabric change involves more than selecting a new colour. The material needs to be measured, cut, stitched and fitted around the chair's backrest, seat and other upholstered sections. When Comfortify supplies new fabric and completes the upholstery work, the applicable guarantee covers the replacement material and fitting carried out by our team, subject to the agreed terms.",
          imageSrc:
            "/services/highback-chairs/repair/Wingback%20Chair%20Restoration%20fabric_change.png",
          imageAlt:
            "Tailored upholstery fabric fitting and stitching on a high back chair",
          highlights: [
            "Supplied fabric covered",
            "Precision tailoring",
            "Clean stitching",
          ],
        },
        {
          id: "repaired-wooden-frame-armrests",
          title: "Guarantee on Repaired Wooden Frame & Armrests",
          para: "The frame and armrests help maintain the chair's shape and stability. When we repair a loose joint, reinforce a wooden section or restore an affected armrest connection, the applicable guarantee covers the specific repaired areas and workmanship included in the service. This gives you clarity about which structural parts have been worked on and what assurance applies to them.",
          imageSrc:
            "/services/highback-chairs/repair/Wingback%20Chair%20Restoration.png",
          imageAlt:
            "Reinforced wooden high back chair frame joints and armrest connections",
          highlights: [
            "Repaired joints & arms",
            "Restored stability",
            "Covered workmanship",
          ],
        },
        {
          id: "executive-chair-mechanism",
          title: "Assurance on Executive Chair Mechanism Repairs",
          para: "Where an executive high-back chair includes adjustable or reclining components, problems may occur with the mechanism, fittings or supporting base. If Comfortify repairs or replaces any of these components, the applicable guarantee relates to the specific parts supplied and work completed by our team. Coverage depends on the chair model and the components included in the approved repair.",
          imageSrc:
            "/services/highback-chairs/repair/Vintage%20Chair%20Restoration_%20Before%20and%20After.png",
          imageAlt:
            "Executive high back chair tilt mechanism, hydraulic lift, and base fittings",
          highlights: [
            "Tilt & lift components",
            "Fitted hardware",
            "Model-specific cover",
          ],
        },
        {
          id: "same-chair-repair-issue",
          title: "Support if the Same Chair Repair Issue Returns",
          para: "If the same problem develops again in a particular section repaired by Comfortify during its applicable guarantee period, you can contact us for an inspection. We will review the original work and address the recurring issue according to the coverage recorded in your repair quotation or job sheet. This applies to the original repaired fault and does not automatically include new damage, unrelated components or problems caused by accidental damage or misuse.",
          imageSrc: "/services/highback-chairs/repair/Wingback%20Chair%20Restoration.png",
          imageAlt:
            "Craftsman inspecting repaired backrest and frame alignment on a high back chair",
          highlights: [
            "Re-inspection support",
            "Original fault covered",
            "Job-sheet backed",
          ],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "As specified in the approved high back chair repair quotation or job sheet.",
      },
      ctaLabel: "Discuss Your High Back Chair Repair Requirements",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title:
        "Common Questions About High Back Chair Repair Services in Delhi NCR",
      faqs: [
        {
          id: 1,
          question:
            "Where can I find high back chair repair services in Delhi NCR?",
          answer:
            "Comfortify provides high back chair repair services for customers across Delhi NCR. We help with problems such as damaged backrest cushioning, worn-out seat foam, torn upholstery, loose armrests and wooden frame damage. Whether you have an upholstered high-back chair or an executive-style chair, you can discuss its condition and repair requirements with our team.",
        },
        {
          id: 2,
          question:
            "How much does high back chair repair cost in Delhi NCR?",
          answer:
            "The cost of high back chair repair depends on the chair's construction, the extent of damage and the materials required. Replacing seat foam may involve different work from changing the backrest upholstery or repairing a damaged wooden frame. The fabric selected, quantity of foam and labour involved can also affect the quotation. Contact Comfortify with your chair's requirements to discuss a suitable repair estimate.",
        },
        {
          id: 3,
          question: "Can I change the fabric of my old high back chair?",
          answer:
            "Yes. If your chair's upholstery has become faded, torn or worn out, you can discuss a fabric change with Comfortify. You can explore different colours, textures and upholstery options for the seat and backrest. The work can be planned according to the chair's existing shape and design so the new fabric fits properly.",
        },
        {
          id: 4,
          question: "Can you replace the foam in a high back chair?",
          answer:
            "Yes. High-back chairs can develop flat or compressed padding in the seat and backrest after prolonged use. Replacing the worn foam can help improve the chair's comfort and support. The suitable foam and padding arrangement depends on the chair's dimensions, original construction and the seating feel you prefer.",
        },
        {
          id: 5,
          question:
            "Can a damaged high back chair backrest be repaired?",
          answer:
            "In many cases, yes. A backrest with loose upholstery, damaged padding or a weakened supporting section may be repairable depending on its condition. The work may involve replacing foam, repairing the frame, refitting upholstery or addressing loose connections. The chair should be assessed first to understand which parts need attention.",
        },
        {
          id: 6,
          question: "Do you repair wooden high back chairs?",
          answer:
            "Yes. Wooden high-back chairs can be checked for loose joints, cracked frame sections, damaged armrests and worn upholstery. Depending on the construction, the required work may involve joint repair, structural reinforcement, cushioning replacement or a fresh fabric finish. The aim is to retain the existing design wherever practical.",
        },
        {
          id: 7,
          question: "Can the armrests of a high back chair be repaired?",
          answer:
            "Yes. Loose, damaged or worn armrests can often be addressed depending on their construction. The repair may involve tightening connections, strengthening the supporting frame, replacing damaged wooden sections or renewing the padding and upholstery. The exact work depends on whether the chair has wooden, metal or upholstered armrests.",
        },
        {
          id: 8,
          question:
            "Do you repair high back executive and revolving chairs?",
          answer:
            "Comfortify can discuss executive high-back chair repairs according to their construction and the type of issue. This may include upholstery, seat and backrest foam, armrests and certain structural components. Chairs with hydraulic lifts, tilt mechanisms or revolving bases require compatible replacement parts and should be assessed before confirming the repair.",
        },
        {
          id: 9,
          question:
            "Can I get high back chair upholstery repaired without replacing the entire chair?",
          answer:
            "Yes. If the main frame is still in good condition, repairing the existing upholstery may be a practical alternative to purchasing a new chair. Depending on the damage, the work may involve stitching, replacing a damaged fabric section, renewing the backrest padding or completing a full fabric change. An assessment helps establish which option makes sense.",
        },
        {
          id: 10,
          question:
            "Does Comfortify provide high back chair repair in Delhi, Noida, Gurugram and Ghaziabad?",
          answer:
            "Comfortify caters to furniture repair requirements across Delhi NCR, including Delhi, Noida, Gurugram and Ghaziabad. Whether you need backrest cushioning, upholstery replacement, wooden frame work or other chair repairs, contact our team to discuss your location and confirm the available service arrangement.",
        },
        {
          id: 11,
          question: "Why has my high back chair become uncomfortable?",
          answer:
            "A high-back chair can become uncomfortable when its seat foam or backrest padding loses its original shape. Other possible reasons include a loose supporting frame, damaged upholstery or worn-out cushioning around the lower and upper back. Identifying the affected area helps determine whether foam replacement, structural repair or upholstery work is needed.",
        },
        {
          id: 12,
          question:
            "Do you repair leather and leatherette high back chairs?",
          answer:
            "Leather and leatherette chairs can be assessed for peeling, cracking, torn surfaces and damaged upholstery sections. Depending on the material's condition and the extent of wear, suitable repair or replacement options can be discussed. You can share the chair's condition with Comfortify to understand the available upholstery solutions.",
        },
        {
          id: 13,
          question: "How long does high back chair repair take?",
          answer:
            "The time required depends on the type of damage and the work involved. A minor joint repair or stitching job may take less time than replacing foam, changing the upholstery or restoring a damaged frame. The expected timeline can be discussed after understanding the chair's construction and the materials or components required.",
        },
        {
          id: 14,
          question:
            "Does Comfortify provide a guarantee after high back chair repair?",
          answer:
            "Yes. Comfortify provides repair-specific assurance on replacement materials, upholstery work and the particular components repaired by our team, according to the agreed terms. If the same problem returns in a repaired section within its applicable guarantee period, you can contact us for an inspection and assistance under the original repair coverage. The guarantee period and covered work are specified in the approved repair quotation or job sheet.",
        },
      ],
    },
  },
  {
    slug: "dining-chair-repair",
    HeroSection: {
      title:
        "Dining Chair Repair in Delhi NCR – Restore Comfort, Strength and a Better Finish",
      description:
        "Are your dining chairs becoming wobbly, showing signs of damaged upholstery or losing their original comfort? Comfortify provides dining chair repair services in Delhi NCR, helping restore the furniture you use every day. From loose wooden legs and damaged joints to worn-out seat foam, torn fabric, broken backrests and surface scratches, we address different repair requirements according to the condition of your chairs. Whether you need attention for one damaged chair or want to refresh an entire dining set, we focus on practical repairs that bring back stability, comfortable seating and a neat appearance. Our services cater to customers across Delhi, Noida, Gurugram and Ghaziabad.",
      backgroundImage: "/services/dining/repair/Dining%20Chair%20Restoration_%20Before%20&%20After.png",
      backgroundAlt:
        "Restored wooden and upholstered dining chairs around a dining table in Delhi NCR",
    },
    Section2: {
      eyebrow: "DINING CHAIR REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "Dining Chair Repair That Makes Your Seating Comfortable and Dependable Again",
      para: "Dining chairs go through regular use, from everyday family meals to long conversations around the table. Over time, their joints can loosen, wooden legs may become unstable and upholstered seats can lose their cushioning. A chair that rocks on the floor or feels uncomfortable does not always need to be replaced. Comfortify looks at the individual parts of your dining chairs to understand whether they need structural work, cushioning replacement, upholstery attention or a fresh finish. We also consider how the chairs look together, especially when several pieces from the same dining set need repair.",
      cards: [
  {
    id: 3,
    title: "Dining Chair Seat Foam & Cushion Replacement",
    para: "A dining chair seat that feels hard, flat or uneven can make even a short meal uncomfortable. The original padding may have compressed after prolonged use or the seat cushion may have lost its shape. We examine the existing cushioning and discuss suitable foam and padding options according to the chair's design. Properly fitted replacement foam can improve the seating feel without changing the overall appearance of the chair.",
    imageSrc: "/services/dining/repair/Chair%20Cushion%20Restoration%20Guide.png",
    tag: "Comfort",
  },
  {
    id: 4,
    title: "Dining Chair Fabric Change & Upholstery Repair",
    para: "Stained, faded or torn upholstery can make a complete dining set look worn, even when its wooden frames are still in good condition. A fabric change offers a way to refresh the seating while retaining the existing chairs. Comfortify can discuss available upholstery materials, colours and textures according to your dining room and furniture style. The work may include removing the old covering, preparing the seat and fitting the selected fabric with neat stitching and finishing.",
    imageSrc: "/services/dining/repair/Chair%20Upholstery%20Transformation%20Guide.png",
    tag: "Refresh",
  },
  {
    id: 8,
    title: "Complete Dining Chair Set Repair & Restoration",
    para: "When several chairs around the same dining table start showing signs of wear, repairing them together can help maintain a consistent appearance. Some may need joint tightening, others may require new seat padding or fabric replacement, while a few may need attention to their wooden finish. We consider the requirements of the complete set and discuss the work needed for each chair. This helps create a more coordinated result instead of leaving one repaired chair looking noticeably different from the rest.",
    imageSrc: "/services/dining/repair/Dining%20Chair%20Restoration_%20Before%20&%20After.png",
    tag: "Full Set",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title:
        "Why Choose Comfortify for Dining Chair Repair in Delhi NCR?",
      para: "Dining chairs are usually used as a set, so their repair should consider both individual comfort and the overall appearance of your dining area. At Comfortify, we look beyond the visible damage and consider the frame, joints, seat padding, backrest and upholstery before discussing suitable work. You can explore available foam and fabric options when materials need replacement, while the repair can be planned around the existing chair design. We also take the number of chairs and their individual condition into account, which is especially useful when an entire dining set needs attention. Depending on the type of repair and site requirements, on-site or workshop-based arrangements can be discussed. Our aim is to help you continue using your existing dining furniture with better stability, comfort and finishing.",
      imageSrc: "/services/dining/repair/Chair%20Upholstery%20Transformation%20Guide.png",
      imageTitleandAlt:
        "Craftsman repairing a wooden dining chair joint and restoring its upholstered seat at an Comfortify workshop.",
      ctaLabel: "Contact Now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title: "Assurance on the Joints, Seating and Finishing We Restore",
      para: "Dining chairs need properly secured connections and well-fitted seating because even a small fault can become noticeable every time someone uses them. At Comfortify, our repair assurance relates to the specific work carried out on your chairs. When we repair a loose joint, replace damaged seat padding, fit new upholstery or restore a wooden section, the applicable guarantee covers the materials supplied and workmanship included in that service. For dining sets with multiple repaired chairs, the coverage is considered according to the work recorded for each chair. This gives you clarity about what has been repaired and the assurance provided after the job is completed.",
      materials: [
        {
          id: "repaired-legs-frames-joints",
          title: "Guarantee on Repaired Legs, Frames & Joint Connections",
          para: "The legs and frame joints are responsible for keeping a dining chair steady under regular use. When we rejoin loose connections, reinforce damaged sections or repair a broken leg, the applicable guarantee covers the particular structural work completed by our team. It relates to the repaired joints and frame sections rather than the entire original chair, giving you clear coverage for the work actually carried out.",
          imageSrc:
            "/services/dining/repair/Dining%20Chair%20Restoration_%20Before%20&%20After.png",
          imageAlt:
            "Rejoined and reinforced wooden dining chair frame and leg joints",
          highlights: [
            "Rejoined connections",
            "Steady floor balance",
            "Structural coverage",
          ],
        },
        {
          id: "replacement-foam-seat-padding",
          title: "Guarantee on Replacement Foam & Seat Padding",
          para: "When we supply and fit new foam or padding for a dining chair, the applicable guarantee covers the replacement material and fitting work included in your approved repair. This applies to the repaired seat or backrest sections, helping you understand which cushioning components are covered rather than including the original padding that has not been changed.",
          imageSrc:
            "/services/dining/repair/Chair%20Cushion%20Restoration%20Guide.png",
          imageAlt:
            "High-density replacement seat foam cut and fitted for dining chairs",
          highlights: [
            "Supplied seat foam",
            "Shape-retaining pad",
            "Scope-backed",
          ],
        },
        {
          id: "new-upholstery-cane-work",
          title: "Guarantee on New Upholstery & Cane Work",
          para: "If we replace the dining chair fabric or carry out cane and woven-seat work, the applicable guarantee relates to the materials supplied and the particular fitting or weaving work completed by Comfortify. The coverage is limited to the replaced or repaired sections under the agreed terms, including the upholstery or woven components specified in your repair order.",
          imageSrc:
            "/services/dining/repair/Chair%20Upholstery%20Transformation%20Guide.png",
          imageAlt:
            "Freshly upholstered dining chair seat and handwoven cane backrest",
          highlights: [
            "Supplied fabric & cane",
            "Neat stitching & weave",
            "Order-backed",
          ],
        },
        {
          id: "repaired-backrests-armrests",
          title: "Guarantee on Repaired Backrests & Armrests",
          para: "A dining chair's backrest and armrests should remain securely connected to the main structure. When we repair their joints, reinforce the supporting sections or restore their upholstered parts, our guarantee covers the specific components and workmanship included in the approved service. This gives you assurance on the areas that have been worked on.",
          imageSrc:
            "/services/dining/repair/Chair%20Cushion%20Restoration%20Guide.png",
          imageAlt:
            "Secured wooden dining chair backrest spindles and armrests",
          highlights: [
            "Secured backrests",
            "Reinforced armrests",
            "Covered workmanship",
          ],
        },
        {
          id: "same-chair-repair-fault",
          title: "Assistance if the Same Chair Repair Fault Returns",
          para: "If a repaired joint becomes loose again, the same structural issue reappears or another fault develops in the specific section worked on by Comfortify within its applicable guarantee period, you can contact us for an inspection. We will review the original repair and address the recurring issue according to the coverage recorded in your quotation or job sheet. This applies to the original repaired problem and does not automatically cover unrelated damage, newly affected components or accidental damage.",
          imageSrc: "/services/dining/repair/Dining%20Chair%20Restoration_%20Before%20&%20After.png",
          imageAlt:
            "Technician inspecting restored dining chair set stability and finish",
          highlights: [
            "Re-inspection support",
            "Original fault covered",
            "Job-sheet backed",
          ],
        },
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "As specified in the approved dining chair repair quotation or job sheet.",
      },
      ctaLabel: "Discuss Your Dining Chair Repair Requirements",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title:
        "Common Questions About Dining Chair Repair Services in Delhi NCR",
      faqs: [
        {
          id: 1,
          question:
            "Where can I find dining chair repair services in Delhi NCR?",
          answer:
            "Comfortify provides dining chair repair services for customers across Delhi NCR. We help with wooden chair frame damage, loose joints, broken legs, damaged backrests, worn-out seat padding and upholstery replacement. Whether you need to repair one dining chair or restore a complete set, you can discuss your requirements with our team to explore suitable repair options.",
        },
        {
          id: 2,
          question: "How much does dining chair repair cost in Delhi NCR?",
          answer:
            "The cost of dining chair repair depends on the type of chair, the damage involved and the materials required. Fixing a loose wooden joint may involve different work from replacing the seat foam, changing the fabric or restoring a cane seat. The number of chairs being repaired can also affect the overall quotation. Contact Comfortify with your chair details to discuss an estimate based on the actual work needed.",
        },
        {
          id: 3,
          question:
            "Can you repair a wobbly or unstable wooden dining chair?",
          answer:
            "Yes. A dining chair may wobble because of loose joints, uneven legs, worn connections or damage to its wooden frame. We examine the affected sections and discuss the appropriate tightening, rejoining or reinforcement work. The goal is to restore the chair's balance so it stands firmly and feels more stable during everyday use.",
        },
        {
          id: 4,
          question: "Can a broken dining chair leg be repaired?",
          answer:
            "In many cases, a broken dining chair leg can be repaired depending on the type and extent of damage. The work may involve securing a cracked section, rebuilding a damaged joint or replacing the affected part when necessary. The chair's frame construction and the condition of its other supporting components are considered before deciding on the repair.",
        },
        {
          id: 5,
          question: "Can I change the fabric of my existing dining chairs?",
          answer:
            "Yes. If your dining chairs have faded, stained or torn upholstery, you can discuss fabric replacement with Comfortify. Available fabric colours, patterns and textures can be explored before selecting a suitable option. The new upholstery can be planned around the existing seat and backrest design to give your dining chairs a coordinated appearance.",
        },
        {
          id: 6,
          question:
            "Do you provide dining chair foam and cushion replacement?",
          answer:
            "Yes. Dining chair seats can lose their cushioning after prolonged use, making them feel flat, hard or uneven. Depending on the chair design, the existing padding can be replaced with suitable foam and cushioning materials. This helps improve the seating feel while retaining the original frame and overall design.",
        },
        {
          id: 7,
          question: "Can you repair cane and rattan dining chairs?",
          answer:
            "Cane and rattan dining chairs can be assessed for loose, damaged or broken woven sections. Depending on the type of weave and the chair's construction, the affected seat or backrest may be suitable for repair or replacement. Share details of your chair with our team so the available restoration options can be discussed.",
        },
        {
          id: 8,
          question:
            "Do you repair loose joints and damaged dining chair backrests?",
          answer:
            "Yes. Loose joints can make a chair creak, wobble or feel unstable, while a damaged backrest may affect both comfort and support. Depending on the construction, the repair may involve reconnecting frame sections, tightening fittings, restoring broken wooden components or replacing damaged padding and upholstery.",
        },
        {
          id: 9,
          question:
            "Can old wooden dining chairs be polished or refinished?",
          answer:
            "Yes. Wooden dining chairs with scratches, faded colour or dull surfaces can be assessed for polishing and refinishing. The suitable treatment depends on the existing wood finish and the condition of the surface. Depending on the required work, polishing or touch-up can help improve the appearance of the chairs and make them coordinate better with your dining table.",
        },
        {
          id: 10,
          question:
            "Can you repair all the chairs in my dining set together?",
          answer:
            "Yes. You can discuss repair requirements for an entire dining set with Comfortify. Some chairs may need joint tightening, while others may require foam replacement, upholstery work or polishing. Considering the chairs together helps plan their individual repairs while maintaining a more consistent finish across the dining area.",
        },
        {
          id: 11,
          question: "Does Comfortify provide dining chair repair at home?",
          answer:
            "On-site and workshop-based arrangements can be discussed depending on the type of chair and the work required. Some joint adjustments and minor repairs may be suitable for on-site attention, while extensive upholstery, cane work or structural restoration may require a workshop arrangement. Contact our team to understand the suitable option for your furniture.",
        },
        {
          id: 12,
          question:
            "Do you repair dining chairs used in restaurants, cafes and commercial spaces?",
          answer:
            "You can discuss repair requirements for dining chairs used in restaurants, cafes and other commercial spaces. The type of furniture, number of chairs and extent of wear help determine the work involved. Whether the chairs need structural repairs, upholstery replacement or seat padding work, our team can discuss the project requirements and available arrangements.",
        },
        {
          id: 13,
          question:
            "Do you provide dining chair repair in Delhi, Noida, Gurugram and Ghaziabad?",
          answer:
            "Comfortify caters to furniture repair requirements across Delhi NCR, including Delhi, Noida, Gurugram and Ghaziabad. Whether you need wooden dining chair repair, fabric replacement, foam cushioning, cane work or joint restoration, you can contact our team to discuss your location and confirm the available service arrangement.",
        },
        {
          id: 14,
          question:
            "Does Comfortify provide a guarantee after dining chair repair?",
          answer:
            "Yes. Comfortify provides repair-specific assurance on materials supplied, replacement upholstery, cushioning and the particular structural sections repaired by our team, according to the agreed terms. If the same fault returns in a repaired section within its applicable guarantee period, you can contact us for an inspection and assistance under the original repair coverage. The guarantee period and covered work are specified in the approved repair quotation or job sheet.",
        },
      ],
    },
  },
  {
    slug: "recliner-repair",
    HeroSection: {
      title:
        "Recliner Repair in Delhi NCR – Get Your Recliner Moving and Feeling Right Again",
      description:
        "Is your recliner stuck in one position, struggling to extend its footrest or no longer providing the comfort you expect? Comfortify offers recliner repair services in Delhi NCR for furniture that needs attention to its mechanism, cushioning or upholstery. We work with different repair requirements, from damaged reclining handles and loose mechanism connections to worn-out foam, torn fabric and damaged seating components. Whether you have a manual recliner, an electric recliner or a recliner sofa, we first understand what is causing the problem before discussing suitable repair options. Our service coverage includes customers in Delhi, Noida, Gurugram and Ghaziabad.",
      backgroundImage: "/services/recliner/repair/Complete%20Recliner%20Repair%20%26%20Restoration.png",
      backgroundAlt:
        "Restored comfortable recliner chair with smoothly operating footrest in Delhi NCR",
    },
    Section2: {
      eyebrow: "RECLINER REPAIR & RESTORATION BY COMFORTIFY",
      h2_title:
        "Recliner Repair for Stuck Mechanisms, Worn Cushions and Damaged Upholstery",
      para: "A recliner is designed to adjust with your body, allowing you to change your seating position and put your feet up whenever you want to relax. But when the handle stops responding, the footrest refuses to move or the seat starts losing its cushioning, using it can become frustrating. Different recliners have different mechanisms, so the repair depends on whether the problem is mechanical, electrical or related to the furniture itself. Comfortify handles a range of recliner repair requirements, helping identify the affected parts and work out an appropriate solution for your particular model.",
    cards: [
  {
    id: 5,
    title: "Recliner Foam, Seat & Backrest Cushion Replacement",
    para: "A recliner should remain comfortable whether you are sitting upright or leaning back. If its seat feels sunken, the backrest has become flat or the headrest padding no longer provides enough support, the original foam may have lost its shape. We assess the cushioning and discuss suitable replacement foam and padding options according to the recliner's design. The intention is to improve the seating feel while keeping the original contours of the furniture.",
    imageSrc: "/services/recliner/repair/Recliner%20Foam%2C%20Seat%20%26%20Backrest%20Cushion%20Replacement.png",
    tag: "Comfort",
  },
  {
    id: 6,
    title: "Recliner Fabric Change, Leather & Rexine Upholstery Repair",
    para: "Recliners experience regular movement, which can put extra wear on the upholstery around the seat, armrests, footrest and backrest. Fabric may tear, stitching can loosen and leather or rexine surfaces may begin to peel or crack. Comfortify offers upholstery repair and replacement options according to the material and condition of your recliner. You can explore available fabrics, colours and finishes when planning to refresh its appearance.",
    imageSrc: "/services/recliner/repair/Recliner%20Fabric%20Change%2C%20Leather%20%26%20Rexine%20Upholstery%20Repair.png",
    tag: "Refresh",
  },
  {
    id: 7,
    title: "Complete Recliner Repair & Restoration",
    para: "Sometimes a recliner needs attention in several areas at once. Its handle may have stopped working, the footrest mechanism may be loose and the cushioning may have become uncomfortable after years of use. Rather than looking at each issue in isolation, we consider the overall condition of the furniture and discuss the work needed across its different components. This helps plan a more complete restoration while retaining the existing recliner wherever practical.",
    imageSrc: "/services/recliner/repair/Complete%20Recliner%20Repair%20%26%20Restoration.png",
    tag: "Restoration",
  },
],
    },
    Section3: {
      eyebrow: "WHY CHOOSE US?",
      h2_title: "Why Choose Comfortify for Recliner Repair in Delhi NCR?",
      para: "Recliner repairs require an understanding of how the moving parts work together with the seat, backrest and supporting frame. Simply replacing a handle or adding fresh foam may not solve the problem if another component is causing the difficulty. At Comfortify, we take the time to understand how your recliner is behaving and which areas need attention before discussing the repair. You can explore available upholstery and cushioning materials when replacement is required. Depending on the recliner model and the nature of the work, on-site or workshop-based arrangements can also be discussed. Whether the issue involves a stiff footrest, damaged upholstery or uncomfortable seating, we focus on the specific work needed to make the furniture useful again.",
      imageSrc: "/services/recliner/repair/Recliner%20Fabric%20Change%2C%20Leather%20%26%20Rexine%20Upholstery%20Repair.png",
      imageTitleandAlt:
        "Technician inspecting and restoring a recliner footrest mechanism and seating components at an Comfortify workshop.",
      ctaLabel: "Contact Now",
      ctaHref: "/contact-us",
    },
    section4: {
      eyebrow: "QUALITY ASSURANCE BY COMFORTIFY",
      h2_title:
        "Added Confidence in the Mechanism, Movement and Materials We Repair",
      para: "A recliner has several working components that need to function together every time you change your seating position. That is why our repair assurance is based on the actual parts and work included in your service. At Comfortify, when we replace a release cable, repair a footrest connection, install a motor component or renew the upholstery, the applicable guarantee covers the specific materials and workmanship supplied by our team. We also provide support for a recurring fault in the same repaired component within its agreed guarantee period, giving you a clear understanding of the work covered after your recliner has been repaired.",
      materials: [
        {
          id: "reclining-handles-cables-parts",
          title: "Guarantee on Reclining Handles, Cables & Mechanism Parts",
          para: "The handle and release cable help initiate the reclining movement in many manual models. When these components are replaced or repaired by our team, the applicable guarantee covers the supplied parts and the specific fitting work included in your service. This assurance relates to the handle, cable and connected mechanism sections worked on, rather than the entire original reclining assembly.",
          imageSrc: "/services/recliner/repair/Complete%20Recliner%20Repair%20%26%20Restoration.png",
          imageAlt:
            "Replacement recliner release handle, cable, and manual mechanism parts",
          highlights: [
            "Supplied cables & handles",
            "Precision fitting",
            "Service-backed",
          ],
        },
        {
          id: "repaired-footrest-connections",
          title: "Guarantee on Repaired Footrest & Moving Connections",
          para: "The footrest assembly moves through a series of connected brackets, pivots and supporting components. When we repair or replace these parts, our guarantee applies to the specific mechanism sections and fitting work included in the approved repair. This provides assurance on the movement-related components we have addressed, according to the agreed coverage.",
          imageSrc:
            "/services/recliner/repair/Recliner%20Foam%2C%20Seat%20%26%20Backrest%20Cushion%20Replacement.png",
          imageAlt:
            "Aligned recliner footrest linkage brackets and pivot joints",
          highlights: [
            "Linkage & pivot repair",
            "Smooth footrest travel",
            "Agreed coverage",
          ],
        },
        {
          id: "electrical-components-motors",
          title: "Guarantee on Electrical Components & Replacement Motors",
          para: "For electric recliners, the applicable guarantee covers the motor, actuator, handset or electrical component supplied and installed by Comfortify, where such repair is included in the service. Coverage depends on the replacement part and work specified in your repair quotation. Electrical components that were not part of the original repair are not automatically included.",
          imageSrc:
            "/services/recliner/repair/Complete%20Recliner%20Repair%20%26%20Restoration.png",
          imageAlt:
            "Replacement electric recliner actuator motor, power supply, and remote handset",
          highlights: [
            "Motors & actuators",
            "Remote & wiring",
            "Quotation-backed",
          ],
        },
        {
          id: "replacement-foam-upholstery",
          title: "Guarantee on Replacement Foam & Upholstery",
          para: "When we supply new foam, cushioning or upholstery fabric for your recliner, the applicable guarantee covers those materials and the fitting work completed by our team. This applies to the replaced seat, backrest, headrest or upholstered sections included in your repair, according to the agreed terms.",
          imageSrc:
            "/services/recliner/repair/Recliner%20Foam%2C%20Seat%20%26%20Backrest%20Cushion%20Replacement.png",
          imageAlt:
            "High-density recliner cushioning foam and fresh upholstery finish",
          highlights: [
            "Supplied foam & fabric",
            "Contour-matched fit",
            "Agreed terms",
          ],
        },
       
      ],
      guarantee: {
        value: "5",
        unit: "Years",
        label: "Guarantee",
        note: "As specified in the approved recliner repair quotation or job sheet.",
      },
      ctaLabel: "Get Your Recliner Repair Requirements Discussed",
      ctaHref: "/contact-us",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Common Questions About Recliner Repair Services in Delhi NCR",
      faqs: [
        {
          id: 1,
          question:
            "Where can I find professional recliner repair services in Delhi NCR?",
          answer:
            "Comfortify provides recliner repair services for customers across Delhi NCR, including Delhi, Noida, Gurugram and Ghaziabad. We handle different repair requirements involving manual reclining mechanisms, footrests, upholstery, foam cushioning and supporting components. You can share the type of recliner you own and describe the problem so our team can discuss the available repair options.",
        },
        {
          id: 2,
          question: "How much does recliner repair cost in Delhi NCR?",
          answer:
            "The cost of recliner repair depends on the type of recliner, the damaged component and whether any replacement parts or upholstery materials are required. Repairing a manual handle or release cable involves different work from replacing an electric motor or changing the entire upholstery. The recliner's construction and availability of compatible parts can also affect the quotation. Contact Comfortify with your repair requirements to discuss the estimated cost.",
        },
        {
          id: 3,
          question: "Can you repair a recliner that is stuck in one position?",
          answer:
            "Yes, a recliner stuck in one position may be repairable depending on the cause. Manual models can develop problems with their release cables, handles, springs or connected mechanisms. Electric models may have issues with their motors, actuators or power connections. The affected components need to be checked to identify why the recliner is no longer changing positions.",
        },
        {
          id: 4,
          question:
            "Why is my recliner footrest not opening or closing properly?",
          answer:
            "A footrest that refuses to extend or return may have a problem with its connecting brackets, pivot points, springs or reclining linkage. In some models, a damaged release cable or handle can also prevent the mechanism from operating. The exact cause depends on the recliner design, so the movement system should be inspected before deciding on replacement parts.",
        },
        {
          id: 5,
          question: "Do you provide manual recliner mechanism repair?",
          answer:
            "Yes. Manual recliners can develop problems with their side handles, pull cables, release connections, springs and footrest mechanisms. We can discuss repair and replacement options according to the existing mechanism and the condition of its components. Sharing a photograph or the recliner model details can help us understand the type of mechanism involved.",
        },
        {
          id: 6,
          question:
            "Can you repair an electric recliner if its motor stops working?",
          answer:
            "Electric recliner problems can involve the motor, actuator, power adapter, wiring or control handset. A recliner that does not respond to its controls should be checked to identify whether the fault is electrical or mechanical. Comfortify can discuss the available repair options according to the recliner model and availability of compatible components.",
        },
        {
          id: 7,
          question: "Can a noisy recliner be repaired?",
          answer:
            "Unusual clicking, grinding or squeaking sounds may come from the reclining linkage, loose fittings, springs or moving metal components. The source of the noise matters because simply applying lubricant may not resolve a damaged or misaligned part. An inspection can help determine whether the recliner needs tightening, adjustment, lubrication or component repair.",
        },
        {
          id: 8,
          question:
            "Can you replace the foam in an old recliner without changing its upholstery?",
          answer:
            "Yes, foam replacement does not always require a complete upholstery change. If the existing fabric or leatherette is in suitable condition and can be removed and refitted properly, the possibility of retaining it can be discussed. The final approach depends on the recliner's construction and the condition of its existing covers.",
        },
        {
          id: 9,
          question:
            "Do you provide recliner sofa fabric change and leather upholstery repair?",
          answer:
            "Yes. You can discuss fabric replacement and upholstery repair for recliners with faded covers, torn seating sections, loose stitching or damaged leather and rexine surfaces. The available options depend on the existing material and extent of wear. Comfortify can help you explore suitable fabrics and finishes for your recliner.",
        },
        {
          id: 10,
          question:
            "Can a recliner with a broken handle or release cable be repaired?",
          answer:
            "In many cases, yes. A broken handle or snapped cable can prevent the manual reclining mechanism from releasing properly. The repair may involve replacing the handle, fitting a compatible cable or addressing the connected mechanism. The correct replacement depends on the recliner's make and mechanism design.",
        },
        {
          id: 11,
          question: "Does Comfortify provide recliner repair at home?",
          answer:
            "On-site and workshop-based repair arrangements can be discussed according to the recliner model and the work required. Some adjustments and upholstery-related jobs may be suitable for on-site attention, while certain mechanical or electrical repairs may need a workshop arrangement. Contact our team to understand the appropriate option for your recliner.",
        },
        {
          id: 12,
          question:
            "Do you provide recliner repair in Delhi, Noida, Gurugram and Ghaziabad?",
          answer:
            "Comfortify caters to furniture repair requirements across Delhi NCR, including Delhi, Noida, Gurugram and Ghaziabad. Customers can discuss manual recliner problems, electric recliner issues, footrest repairs, foam replacement and upholstery work with our team. Contact us with your locality and repair requirements to confirm the available service arrangement.",
        },
        {
          id: 13,
          question:
            "Is it better to repair an old recliner or purchase a new one?",
          answer:
            "It depends on the condition of the reclining mechanism, frame, motor and upholstery. If the main structure is still usable and the problem is limited to a replaceable component, cushioning or fabric, repairing the existing recliner may be a sensible option. However, if several major parts are damaged or compatible components are unavailable, replacement may be more practical. Assessing the furniture first can help you make a better decision.",
        },
        {
          id: 14,
          question:
            "Does Comfortify provide a guarantee after recliner repair?",
          answer:
            "Yes. Comfortify provides repair-specific assurance on replacement materials, mechanism components, electrical parts where supplied, upholstery and the work completed by our team, according to the agreed terms. If the same fault returns in a component repaired by us within its applicable guarantee period, you can contact us for an inspection and assistance under the original repair coverage. The guarantee period and covered parts are specified in the approved repair quotation or job sheet.",
        },
      ],
    },
  },
];