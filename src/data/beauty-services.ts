export type BeautyService = {
  slug: string;
  number: string;
  name: string;
  shortDescription: string;
  introduction: string;
  origin: string;
  history: string;
  purpose: string;
  image: string;
  benefits: string[];
  treatments: { name: string; description: string }[];
  experience: string[];
  preparation: string[];
  aftercare: string[];
};

export const beautyServices: BeautyService[] = [
  {
    slug: "waxing",
    number: "01",
    name: "Waxing",
    shortDescription: "A beautifully smooth finish, with thoughtful care at every step.",
    introduction: "Enjoy professional hair removal in a calm, comfortable setting. Our waxing experience is designed to leave your skin feeling smooth while making your comfort, privacy and care a priority.",
    origin: "Hair removal is an ancient personal-care practice found in several early civilisations, including ancient Egypt and the Mediterranean world. Modern salon waxing is one of many techniques that developed from this long tradition of grooming.",
    history: "Historical accounts describe the use of tweezers, pumice, razors and sticky natural preparations for removing unwanted hair. Over time, hair removal became more specialised, with modern cosmetic waxing using prepared wax products and professional application techniques.",
    purpose: "Waxing is chosen by people who want a smooth, hair-reduced finish without shaving every day. It removes hair from the root, making it a convenient grooming option for selected areas of the body.",
    image: "https://www.brazilliancespa.co.za/cdn/shop/files/Brazilliance-Spa-Waxing-Services-Cape-Town-7.jpg?v=1740761384&width=4128",
    benefits: [
      "Removes unwanted hair from the root",
      "Leaves skin feeling smooth and refreshed",
      "Helps reduce the need for frequent daily shaving",
      "A personalised experience for different treatment areas"
    ],
    treatments: [
      { name: "Facial waxing", description: "Careful hair removal for selected facial areas, including the upper lip, chin and other agreed areas." },
      { name: "Underarm waxing", description: "A focused treatment for smooth, well-groomed underarms." },
      { name: "Arm and leg waxing", description: "Hair removal for the arms and legs, with attention to comfort and an even finish." },
      { name: "Bikini and intimate-area waxing", description: "A private, respectful treatment with the service area and preferred style agreed before the appointment." }
    ],
    experience: [
      "A brief consultation to discuss your preferences and skin sensitivities",
      "Preparation and cleansing of the treatment area",
      "Professional waxing using an appropriate technique",
      "A soothing finish and aftercare guidance"
    ],
    preparation: [
      "Allow hair to grow sufficiently for the wax to grip it",
      "Arrive with clean skin and avoid applying heavy oils or lotions to the treatment area",
      "Tell your therapist about skin sensitivities, allergies or recent skin treatments",
      "Reschedule if the treatment area is sunburned, irritated or broken"
    ],
    aftercare: [
      "Avoid excessive heat, hot baths and saunas immediately after treatment",
      "Avoid harsh exfoliation and fragranced products on freshly waxed skin",
      "Wear comfortable clothing that does not rub the treated area",
      "Follow your therapist's advice on gentle exfoliation and moisturising"
    ]
  },
  {
    slug: "facials",
    number: "02",
    name: "Facials",
    shortDescription: "A moment to reset, refresh and bring out your natural glow.",
    introduction: "Give your skin the attention it deserves with a facial experience centred on cleansing, nourishment and relaxation. Treatments can be tailored around your skin's needs and your personal skincare goals.",
    origin: "Facial skincare has roots in ancient beauty traditions, particularly in Egypt and other early societies where people used oils, botanical preparations, cleansing rituals and natural ingredients to care for their skin. There is no single birthplace for the modern facial.",
    history: "Across centuries, facial care evolved from traditional cleansing and moisturising rituals into specialised beauty treatments. Today's salon facials combine cleansing, exfoliation, masks, massage and selected skincare products according to individual preferences and skin suitability.",
    purpose: "A facial is designed to cleanse, refresh and care for the skin on the face and neck. Different facials can focus on hydration, gentle exfoliation, comfort or improving the appearance of a dull-looking complexion.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1800&q=85",
    benefits: [
      "Cleanses away everyday build-up and impurities",
      "Helps replenish moisture and improve the feel of dry skin",
      "Supports a smoother, refreshed-looking complexion",
      "Offers a relaxing pause in your day"
    ],
    treatments: [
      { name: "Deep cleansing facial", description: "A thorough cleansing-focused treatment designed to leave skin feeling fresh and comfortable." },
      { name: "Hydrating facial", description: "A moisture-focused experience for skin that feels dry or dehydrated." },
      { name: "Glow and radiance facial", description: "A refreshing treatment focused on improving the appearance of dull, tired-looking skin." },
      { name: "Personalised facial", description: "A treatment selected following a conversation about your skin type, preferences and sensitivities." }
    ],
    experience: [
      "A conversation about your skincare routine and treatment goals",
      "Skin cleansing and assessment",
      "Selected facial steps and products suited to your needs",
      "Finishing skincare and home-care recommendations"
    ],
    preparation: [
      "Arrive with your usual skincare routine details if possible",
      "Mention allergies, sensitivities and any active skin concerns",
      "Tell your therapist about recent peels, waxing or other facial procedures",
      "Avoid introducing strong new skincare products immediately before your appointment"
    ],
    aftercare: [
      "Use gentle skincare and moisturiser after your treatment",
      "Apply suitable sun protection during the day",
      "Avoid strong exfoliants or active products if your therapist advises a break",
      "Follow your personalised skincare recommendations"
    ]
  },
  {
    slug: "massages",
    number: "03",
    name: "Massages",
    shortDescription: "Slow down, release tension and make room for deep relaxation.",
    introduction: "Step away from the pace of everyday life and enjoy a restorative massage experience. Whether you are looking for a gentle relaxation session or focused attention on areas of tension, your comfort and preferences guide the experience.",
    origin: "Massage has ancient roots across many cultures rather than one single country. Historical references and traditions appear in China, India, Egypt, Greece, Rome and the wider Arab world.",
    history: "Massage developed through different cultural practices involving rubbing, kneading, pressure and the use of oils. Over generations, these approaches influenced the relaxation, wellness and spa massage styles offered today, including Swedish-style and aromatherapy experiences.",
    purpose: "A spa massage offers dedicated time to relax, unwind and receive attentive body care. Depending on the selected style, it may use gentle flowing movements or more focused pressure to address everyday feelings of muscular tension.",
    image: "https://i0.wp.com/www.mangwanani.co.za/wp-content/uploads/2024/07/Mangwanani-2-1-2019_MG_3856-EDIT-1.jpg?fit=1600%2C1067&ssl=1",
    benefits: [
      "Encourages relaxation and a sense of wellbeing",
      "Can ease everyday feelings of muscular tension",
      "Creates space to unwind and slow down",
      "Offers a personalised experience based on pressure and comfort preferences"
    ],
    treatments: [
      { name: "Relaxation massage", description: "A soothing massage experience using flowing techniques to encourage rest and relaxation." },
      { name: "Swedish-style massage", description: "A classic full-body massage approach with pressure adjusted to your comfort." },
      { name: "Back, neck and shoulder massage", description: "Focused attention on commonly tense areas after a busy day." },
      { name: "Aromatherapy massage", description: "A relaxing massage experience incorporating selected aromatic oils, subject to suitability and sensitivities." }
    ],
    experience: [
      "A private consultation about preferences and comfort",
      "Agreement on pressure, focus areas and any areas to avoid",
      "A relaxing massage in a calm treatment environment",
      "Time to rest and receive simple aftercare guidance"
    ],
    preparation: [
      "Share any injuries, pain, allergies or relevant health concerns with your therapist",
      "Mention if you are pregnant before booking so suitability can be discussed",
      "Arrive a little early to settle in",
      "Let your therapist know your preferred pressure and boundaries"
    ],
    aftercare: [
      "Take time to relax after your session",
      "Drink water according to your usual needs",
      "Avoid strenuous activity if you feel you need time to rest",
      "Speak to your therapist if you experience unexpected discomfort"
    ]
  },
  {
    slug: "body-scrub",
    number: "04",
    name: "Body Scrub",
    shortDescription: "A skin-polishing ritual for a softer, smoother-feeling finish.",
    introduction: "Treat your skin to a refreshing exfoliation experience. Body scrubs help lift away surface build-up and leave the skin feeling smoother, refreshed and ready for moisturising care.",
    origin: "Body exfoliation has been practised in several ancient bathing cultures. Historical examples include Roman bathing and scraping traditions, as well as Middle Eastern hammam bathing rituals, where tools were used to remove loosened surface build-up from the skin.",
    history: "Traditional bathing rituals used scrapers, cloths and natural preparations as part of cleansing and body care. Modern spa body scrubs have developed into treatments using prepared exfoliating products, followed by rinsing and moisturising care.",
    purpose: "A body scrub is intended to exfoliate the outer surface of the skin by helping remove accumulated dead skin cells. It is chosen by people seeking a smoother-feeling finish and a refreshing body-care experience.",
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1800&q=85",
    benefits: [
      "Helps remove dead skin cells from the surface",
      "Leaves skin feeling smoother and softer",
      "Prepares the skin for moisturising products",
      "Offers a refreshing, indulgent body-care ritual"
    ],
    treatments: [
      { name: "Full-body exfoliation", description: "A body-wide polishing treatment using a suitable exfoliating product." },
      { name: "Nourishing body scrub", description: "An exfoliation experience followed by moisturising care to leave skin feeling comfortable." },
      { name: "Targeted body polish", description: "Focused exfoliation for selected areas according to your preferences and skin suitability." }
    ],
    experience: [
      "A conversation about your skin and product sensitivities",
      "Selection of a suitable exfoliating treatment",
      "Gentle application and removal of the body scrub",
      "Finishing moisturising care and aftercare recommendations"
    ],
    preparation: [
      "Mention sensitive skin, allergies or existing irritation",
      "Avoid shaving or waxing immediately before the treatment",
      "Do not book over sunburn, cuts or inflamed skin",
      "Tell your therapist about recent exfoliating treatments"
    ],
    aftercare: [
      "Moisturise gently to maintain skin comfort",
      "Avoid harsh exfoliation for a few days",
      "Protect exposed skin from excessive sun exposure",
      "Avoid fragranced products if your skin feels sensitive"
    ]
  },
  {
    slug: "manicure-pedicure",
    number: "05",
    name: "Manicure & Pedicure",
    shortDescription: "Thoughtful hand and foot care, finished beautifully.",
    introduction: "Give your hands and feet the care they deserve. Our manicure and pedicure experiences combine grooming, nail care and a polished finish in a relaxing setting.",
    origin: "Nail grooming has a long and varied history. Ancient Egyptian, Indian and Babylonian cultures all had traditions of decorating or caring for nails, while Chinese nail decoration also developed distinctive cultural significance.",
    history: "Nail care gradually evolved from personal grooming and decorative traditions into professional salon services. Modern manicures and pedicures combine nail shaping, cuticle care, hand or foot care and a range of polish and finishing options.",
    purpose: "Manicure and pedicure treatments are designed to keep hands, feet and nails neatly groomed and cared for. They offer a polished appearance, routine nail maintenance and a relaxing personal-care experience.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1800&q=85",
    benefits: [
      "Keeps nails neatly shaped and groomed",
      "Helps maintain comfortable, cared-for hands and feet",
      "Provides a polished look for everyday life or special occasions",
      "Offers a relaxing moment of personal care"
    ],
    treatments: [
      { name: "Classic manicure", description: "Nail shaping, cuticle care, hand care and a polish finish if selected." },
      { name: "Classic pedicure", description: "Foot soaking, nail grooming, appropriate foot care and a polished finish if selected." },
      { name: "Manicure and pedicure combination", description: "A coordinated hand and foot care experience." },
      { name: "Nail polish and finishing", description: "A finishing service with your preferred suitable polish option." }
    ],
    experience: [
      "A discussion about your preferred nail shape and finish",
      "Nail cleansing, shaping and grooming",
      "Hand or foot care appropriate to the selected treatment",
      "Polish application and finishing, where included"
    ],
    preparation: [
      "Bring inspiration for your preferred nail shape or colour if you have one",
      "Mention allergies or sensitivities to nail products",
      "Tell your technician about any nail or skin concerns",
      "Avoid booking over suspected nail or skin infections"
    ],
    aftercare: [
      "Allow polish sufficient time to dry or cure",
      "Moisturise hands, feet and cuticles regularly",
      "Use gloves when handling harsh cleaning products",
      "Avoid picking or peeling polish from the nails"
    ]
  }
];

export function getBeautyService(slug: string) {
  return beautyServices.find((service) => service.slug === slug);
}