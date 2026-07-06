// export const treatments = [
//   {
//     slug: "hydra-facial",
//     name: "Hydra Facial",
//     shortDescription:
//       "Deep cleansing, exfoliation and hydration treatment for healthy glowing skin.",
//     benefits: [
//       "Deep skin cleansing",
//       "Hydrates skin",
//       "Instant glow",
//       "Reduces pore appearance",
//     ],
//     image: "/treatments/hydra-facial.jpg",
//   },

//   {
//     slug: "laser-hair-removal",
//     name: "Laser Hair Removal",
//     shortDescription:
//       "Safe and effective laser treatment for long-term hair reduction.",
//     benefits: [
//       "Long-lasting results",
//       "Smooth skin",
//       "Minimal discomfort",
//       "Suitable for most skin types",
//     ],
//     image: "/treatments/laser.jpg",
//   },

//   {
//     slug: "botox",
//     name: "Botox",
//     shortDescription:
//       "Non-surgical treatment to reduce wrinkles and fine lines.",
//     benefits: [
//       "Reduces wrinkles",
//       "Quick procedure",
//       "Natural appearance",
//       "Minimal downtime",
//     ],
//     image: "/treatments/botox.jpg",
//   },

//   {
//     slug: "lip-fillers",
//     name: "Lip Fillers",
//     shortDescription:
//       "Enhance lip shape, volume and symmetry with dermal fillers.",
//     benefits: [
//       "Fuller lips",
//       "Improved symmetry",
//       "Natural enhancement",
//       "Quick recovery",
//     ],
//     image: "/treatments/lip-fillers.jpg",
//   },

//   {
//     slug: "hair-treatment",
//     name: "Hair Treatment",
//     shortDescription:
//       "Advanced solutions for hair thinning and hair restoration.",
//     benefits: [
//       "Healthier hair",
//       "Reduced hair loss",
//       "Improved scalp health",
//       "Hair growth support",
//     ],
//     image: "/treatments/hair.jpg",
//   },

//   {
//     slug: "skin-whitening",
//     name: "Skin Whitening",
//     shortDescription:
//       "Professional treatments to improve skin tone and brightness.",
//     benefits: [
//       "Brighter complexion",
//       "Even skin tone",
//       "Healthy glow",
//       "Professional care",
//     ],
//     image: "/treatments/whitening.jpg",
//   },
// ];

export interface Treatment {
  slug: string;
  title: string;
  category: string;
  image: string;
  duration: string;
  price: string;
  description: string;
}

export const treatments: Treatment[] = [
  {
    slug: "hydra-facial",
    title: "Hydra Facial",
    category: "Skin Care",
    image: "/treatments/hydra.jpg",
    duration: "45 Minutes",
    price: "From Rs. 4,999",
    description:
      "Deep cleansing, exfoliation and hydration for radiant, healthy and refreshed skin.",
  },

  {
    slug: "laser-hair-removal",
    title: "Laser Hair Removal",
    category: "Laser",
    image: "/treatments/laser.jpg",
    duration: "30-60 Minutes",
    price: "From Rs. 2,999",
    description:
      "Safe laser technology for long-lasting hair reduction on face and body.",
  },

  {
    slug: "botox",
    title: "Botox",
    category: "Injectables",
    image: "/treatments/botox.jpg",
    duration: "20 Minutes",
    price: "Consultation Required",
    description:
      "Reduce fine lines and wrinkles for a smoother and naturally youthful appearance.",
  },

  {
    slug: "dermal-fillers",
    title: "Dermal Fillers",
    category: "Injectables",
    image: "/treatments/dermal-fillers.webp",
    duration: "30 Minutes",
    price: "Consultation Required",
    description:
      "Restore facial volume, define contours and enhance lips with premium fillers.",
  },

  {
    slug: "prp-hair-treatment",
    title: "PRP Hair Therapy",
    category: "Hair",
    image: "/treatments/hair.jpg",
    duration: "60 Minutes",
    price: "From Rs. 9,999",
    description:
      "Stimulate natural hair growth using Platelet Rich Plasma therapy.",
  },

  {
    slug: "skin-whitening",
    title: "Skin Whitening",
    category: "Skin Care",
    image: "/treatments/whitening.jpg",
    duration: "45 Minutes",
    price: "From Rs. 6,999",
    description:
      "Brighten uneven skin tone and restore a glowing complexion with advanced treatments.",
  },

  {
    slug: "chemical-peel",
    title: "Chemical Peel",
    category: "Skin Care",
    image: "/treatments/chemical-peel.webp",
    duration: "30 Minutes",
    price: "From Rs. 4,500",
    description:
      "Improve skin texture, pigmentation and acne scars with medical-grade peels.",
  },

  {
    slug: "carbon-laser-facial",
    title: "Carbon Laser Facial",
    category: "Facial",
    image: "/treatments/carbon-laser.webp",
    duration: "40 Minutes",
    price: "From Rs. 5,999",
    description:
      "Reduce pores, control oil and rejuvenate skin using laser carbon technology.",
  },

  {
    slug: "microneedling",
    title: "Microneedling",
    category: "Skin Care",
    image: "/treatments/microneedling.webp",
    duration: "60 Minutes",
    price: "From Rs. 7,500",
    description:
      "Boost collagen production and improve scars, texture and skin elasticity.",
  },

  {
    slug: "hifu-face-lift",
    title: "HIFU Face Lift",
    category: "Anti Aging",
    image: "/treatments/hifu.webp",
    duration: "90 Minutes",
    price: "Consultation Required",
    description:
      "Non-surgical skin tightening treatment using High-Intensity Focused Ultrasound.",
  },

  {
    slug: "acne-treatment",
    title: "Acne Treatment",
    category: "Skin Care",
    image: "/treatments/acne.webp",
    duration: "45 Minutes",
    price: "From Rs. 4,999",
    description:
      "Target active acne, pigmentation and future breakouts with customized solutions.",
  },

  {
    slug: "glutathione-drips",
    title: "Glutathione Drips",
    category: "Wellness",
    image: "/treatments/glutathione.webp",
    duration: "45 Minutes",
    price: "Consultation Required",
    description:
      "IV antioxidant therapy designed to promote brighter skin and overall wellness.",
  },
];