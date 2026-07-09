// data/services.ts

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
    image: "/services/hydra.webp",
    duration: "45 Minutes",
    price: "From Rs. 4,999",
    description:
      "Deep cleansing, exfoliation and hydration for radiant, healthy and refreshed skin.",
  },


  {
    slug:"laser-hair-removal",
    title:"Laser Hair Removal",
    category:"Laser",
    image:"/services/laser.webp",
    duration:"30-60 Minutes",
    price:"From Rs. 2,999",
    description:
      "Safe laser technology for long-lasting hair reduction on face and body.",
  },


  {
    slug:"botox",
    title:"Botox",
    category:"Injectables",
    image:"/services/botox.webp",
    duration:"20 Minutes",
    price:"Consultation Required",
    description:
      "Reduce fine lines and wrinkles for a smoother and naturally youthful appearance.",
  },
  {
    slug:"fillers",
    title:"Fillers",
    category:"Injectables",
    image:"/services/fillers.webp",
    duration:"20 Minutes",
    price:"Consultation Required",
    description:
      "Reduce fine lines and wrinkles for a smoother and naturally youthful appearance.",
  },
  {
    slug:"whitening",
    title:"Whitening",
    category:"Skin Care",
    image:"/services/whitening.webp",
    duration:"20 Minutes",
    price:"Consultation Required",
    description:
      "Reduce fine lines and wrinkles for a smoother and naturally youthful appearance.",
  },
  {
    slug:"hair-treatment",
    title:"Hair Treatment",
    category:"Hair Care",
    image:"/services/hair.webp",
    duration:"20 Minutes",
    price:"Consultation Required",
    description:
      "Reduce fine lines and wrinkles for a smoother and naturally youthful appearance.",
  },


];



export function getTreatment(slug:string){

return treatments.find(
(item)=>item.slug===slug
);

}