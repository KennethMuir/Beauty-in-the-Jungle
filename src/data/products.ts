export type Category = "beauty" | "home" | "fashion";
export type Product = {
  id: string; name: string; category: Category; price: number; currency: "KES";
  description: string; image: string; tag?: string;
};
export const categoryInfo = {
  beauty: {
    eyebrow: "THE BEAUTY EDIT", title: "A little wild. A lot beautiful.",
    description: "Rituals, essentials and feel-good discoveries for your everyday glow.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1800&q=85",
    count: "BEAUTY, NATURALLY"
  },
  home: {
    eyebrow: "THE HOME EDIT", title: "Bring the outside in.",
    description: "Thoughtful textures and expressive details for spaces that feel like you.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85",
    count: "MAKE ROOM FOR BEAUTY"
  },
  fashion: {
    eyebrow: "THE STYLE EDIT", title: "Wear your own kind of wild.",
    description: "Confident pieces, effortless layers and finishing touches with personality.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85",
    count: "STYLE WITHOUT RULES"
  }
} satisfies Record<Category, {eyebrow:string;title:string;description:string;image:string;count:string}>;

export const products: Product[] = [
  {id:"b01",name:"Botanical Glow Serum",category:"beauty",price:2450,currency:"KES",description:"A lightweight daily serum for a dewy-looking finish.",image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",tag:"BESTSELLER"},
  {id:"b02",name:"Wildflower Body Oil",category:"beauty",price:1850,currency:"KES",description:"A silky body oil for a little everyday indulgence.",image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85"},
  {id:"b03",name:"The Daily Ritual Set",category:"beauty",price:3900,currency:"KES",description:"A considered trio for your morning and evening routine.",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85",tag:"JUNGLE FAVOURITE"},
  {id:"b04",name:"Citrus Bloom Cleanser",category:"beauty",price:1600,currency:"KES",description:"A fresh-feeling cleanser to start your ritual.",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85"},
  {id:"h01",name:"Sculptural Ceramic Vase",category:"home",price:3200,currency:"KES",description:"An organic silhouette made for favourite stems or solo display.",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85",tag:"EDITOR'S PICK"},
  {id:"h02",name:"Woven Palm Basket",category:"home",price:2750,currency:"KES",description:"Natural texture and easy storage for beautifully lived-in spaces.",image:"https://images.unsplash.com/photo-1593085260707-5377ba37f868?auto=format&fit=crop&w=900&q=85"},
  {id:"h03",name:"Soft Form Cushion",category:"home",price:1950,currency:"KES",description:"A tactile accent to bring warmth to your favourite corner.",image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=85"},
  {id:"h04",name:"Amber Glow Candle",category:"home",price:1450,currency:"KES",description:"A warm finishing touch for slow evenings at home.",image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85",tag:"GIFT IDEA"},
  {id:"f01",name:"The Sunday Linen Set",category:"fashion",price:5800,currency:"KES",description:"An easy, relaxed silhouette for sunny days and slow plans.",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",tag:"NEW ARRIVAL"},
  {id:"f02",name:"Solstice Everyday Bag",category:"fashion",price:4200,currency:"KES",description:"A versatile companion with room for all the essentials.",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85"},
  {id:"f03",name:"Golden Hour Earrings",category:"fashion",price:1650,currency:"KES",description:"A little statement that goes a long way.",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85"},
  {id:"f04",name:"Weekend Ease Slides",category:"fashion",price:2900,currency:"KES",description:"An effortless finishing touch for off-duty days.",image:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"}
];
