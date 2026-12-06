 "use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowUpRight, SlidersHorizontal, Heart, Plus } from "lucide-react";
import { categoryInfo, products, type Category } from "@/data/products";
import { useCart } from "./storefront";

const labels:Record<Category,string>={beauty:"Beauty",home:"Home Decor",fashion:"Fashion"};
export function CategoryPage({category}:{category:Category}){
 const info=categoryInfo[category],items=products.filter(p=>p.category===category),[sort,setSort]=useState("featured"),[saved,setSaved]=useState<string[]>([]);
 const {add,openCart}=useCart();
 const sorted=useMemo(()=>{const copy=[...items];if(sort==="low")copy.sort((a,b)=>a.price-b.price);if(sort==="high")copy.sort((a,b)=>b.price-a.price);return copy},[items,sort]);
 return <main>
  <section className="hero" style={{backgroundImage:`linear-gradient(90deg,rgba(13,37,26,.76),rgba(13,37,26,.12)),url("${info.image}")`}}>
   <div className="hero-content"><span className="eyebrow light">{info.eyebrow}</span><h1>{info.title}</h1><p>{info.description}</p><div className="hero-actions"><a className="light-link" href="#collection">EXPLORE THE EDIT <ArrowDown size={15}/></a><Link href={category === "home" ? "/contact/home-decor" : "/contact/fashion"} className="beauty-contact-button beauty-contact-button-hero">CONTACT US <ArrowUpRight size={16}/></Link></div></div><span className="hero-stamp">CURATED WITH<br/>A WILD HEART ✳</span>
  </section>
  <section className="intro-row"><div><span className="eyebrow">{info.count}</span><h2>The good things<br/><em>grow here.</em></h2></div><p>We believe the details make the day. Explore a thoughtful collection of pieces chosen to bring a little more joy, confidence and character to everyday life.</p></section>
  <section id="collection" className="collection"><div className="collection-head"><div><span className="eyebrow">A FEW FAVOURITE FINDS</span><h2>The {labels[category]} edit<span className="green-dot">.</span></h2><p>{items.length} considered finds to fall for</p></div><label className="sort-control"><SlidersHorizontal size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
   <div className="product-grid">{sorted.map((p,i)=><article className="product-card" key={p.id}><div className="product-image"><Image src={p.image} alt={p.name} fill sizes="(max-width: 700px) 50vw, 25vw" unoptimized/><span className="product-index">0{i+1}</span>{p.tag&&<span className="product-tag">{p.tag}</span>}<button className={`save-button ${saved.includes(p.id)?"saved":""}`} aria-label="Save product" onClick={()=>setSaved(s=>s.includes(p.id)?s.filter(x=>x!==p.id):[...s,p.id])}><Heart size={17} fill={saved.includes(p.id)?"currentColor":"none"}/></button><button className="quick-add" onClick={()=>{add(p);openCart();}}><Plus size={16}/> QUICK ADD</button></div><div className="product-meta"><div><h3>{p.name}</h3><p>{p.description}</p></div><b>KSh {p.price.toLocaleString("en-KE")}</b></div></article>)}</div>
  </section>
  <section className="closing-note"><span>✳</span><p>Good taste. Wild spirit. <em>Beautifully you.</em></p><a href="#collection" aria-label="Back to collection"><ArrowUpRight/></a><Link className="beauty-contact-button category-contact-button" href={category === "home" ? "/contact/home-decor" : "/contact/fashion"}>CONTACT US <ArrowUpRight size={16} /></Link></section>
 </main>
}
