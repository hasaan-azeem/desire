export interface Branch {
  id: number;
  name: string;
  image: string;
  address: string;
  phone: string;
  hours: string;
  map: string;
}

export const branches: Branch[] = [
  {
    id: 1,
    name: "Lahore",
    image: "/branches/lahore.webp",
    address: "Sector B DHA Phase 6, Lahore, 51310, Pakistan",
    phone: "+92301 0852860",
    hours: "Mon - Sat • 10AM - 8PM",
    map: "https://maps.app.goo.gl/TJMFkfY8KTnsYsHQA",
  },

  {
    id: 2,
    name: "Gujranwala",
    image: "/branches/lahore.webp",
    address: "Block E Satellite Town, Gujranwala",
    phone: "+92301 0852860",
    hours: "Mon - Sat • 10AM - 8PM",
    map: "https://share.google/f1c6w7O5LiaJKpEH9",
  },

  {
    id: 3,
    name: "Sialkot",
    image: "/branches/lahore.webp",
    address: "C Mall, Sialkot Cantonment, Sialkot",
    phone: "+92301 0852860",
    hours: "Mon - Sat • 10AM - 8PM",
    map: "https://share.google/GXwvxCgk2SdMvZEih",
  },

  {
    id: 4,
    name: "Gujrat",
    image: "/branches/lahore.webp",
    address: "Main GT Road, Gujrat",
    phone: "+92301 0852860",
    hours: "Mon - Sat • 10AM - 8PM",
    map: "https://share.google/w8O8igY0TkCmPNtJt",
  },
];