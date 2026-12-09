 "use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useMemo, useState } from "react";
import { ShoppingBag, Search, Menu, X, Leaf, Plus, Minus, Trash2 } from "lucide-react";
import type { Product } from "@/data/products";

type CartLine = { product: Product; quantity: number };
type CartContextType = { cart: CartLine[]; add: (p:Product)=>void; change:(id:string,delta:number)=>void; remove:(id:string)=>void; openCart:()=>void };
const CartContext = createContext<CartContextType | null>(null);
export function useCart(){ const value=useContext(CartContext); if(!value) throw new Error("Cart provider missing"); return value; }

const nav=[{href:"/beauty",label:"Beauty"},{href:"/home-decor",label:"Home Decor"},{href:"/fashion",label:"Fashion"},{href:"/about",label:"About Isabel"}];

export function Storefront({children}:{children:React.ReactNode}){
 const [cart,setCart]=useState<CartLine[]>([]),[cartOpen,setCartOpen]=useState(false),[mobileOpen,setMobileOpen]=useState(false),[searchOpen,setSearchOpen]=useState(false),[query,setQuery]=useState("");
 const pathname=usePathname();
 const value=useMemo(()=>({cart,add:(p:Product)=>setCart(old=>{const found=old.find(x=>x.product.id===p.id);return found?old.map(x=>x.product.id===p.id?{...x,quantity:x.quantity+1}:x):[...old,{product:p,quantity:1}]}),change:(id:string,d:number)=>setCart(old=>old.map(x=>x.product.id===id?{...x,quantity:x.quantity+d}:x).filter(x=>x.quantity>0)),remove:(id:string)=>setCart(old=>old.filter(x=>x.product.id!==id)),openCart:()=>setCartOpen(true)}),[cart]);
 const count=cart.reduce((n,x)=>n+x.quantity,0),total=cart.reduce((n,x)=>n+x.product.price*x.quantity,0);
 return <CartContext.Provider value={value}>
  <div className="announcement">A LITTLE WILD. A LOT BEAUTIFUL. <span>✳</span> DISCOVER YOUR NEXT FAVOURITE THING.</div>
  <header className="site-header">
   <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button>
   <Link href="/beauty" className="wordmark"><span className="wordmark-icon"><Leaf size={19}/></span><span>beauty <i>in the</i> jungle<small>LIVE BEAUTIFULLY</small></span></Link>
   <nav className="desktop-nav">{nav.map(n=><Link key={n.href} href={n.href} className={pathname===n.href?"active":""}>{n.label}</Link>)}</nav>
   <div className="header-actions"><button className="icon-button" aria-label="Search" onClick={()=>setSearchOpen(!searchOpen)}><Search/></button><button className="bag-button" onClick={()=>setCartOpen(true)} aria-label={`Shopping bag, ${count} items`}><ShoppingBag/><span>Bag ({count})</span></button></div>
  </header>
  {mobileOpen&&<nav className="mobile-nav">{nav.map(n=><Link key={n.href} href={n.href} onClick={()=>setMobileOpen(false)}>{n.label}</Link>)}</nav>}
  {searchOpen&&<div className="search-strip"><Search size={18}/><input autoFocus placeholder="Search the jungle..." value={query} onChange={e=>setQuery(e.target.value)}/><button onClick={()=>{setSearchOpen(false);setQuery("")}}>Close</button></div>}
  {children}
  <footer className="footer"><div><Link href="/beauty" className="footer-brand">beauty <i>in the</i> jungle</Link><p>Discover your wild side. Live beautifully.</p></div><div className="footer-links">{nav.map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}</div><div className="footer-bottom"><small>© {new Date().getFullYear()} Beauty in the Jungle. Made for beautiful living.</small><a className="footer-credit" href="https://keitiemdigitallabs.com" target="_blank" rel="noopener noreferrer">Created by <strong>KEITIEM Digital Labs</strong></a><a className="footer-credit" href="https://trafficpeak.io" target="_blank" rel="noopener noreferrer">Boost Your Website Traffic with TrafficPeak</a></div></footer>
  {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="cart-drawer"><div className="drawer-head"><div><span className="eyebrow">YOUR LITTLE TREASURES</span><h2>Your bag <span>({count})</span></h2></div><button className="icon-button" onClick={()=>setCartOpen(false)} aria-label="Close bag"><X/></button></div>
   {cart.length===0?<div className="empty-cart"><ShoppingBag size={34}/><h3>Your bag is taking a little jungle break.</h3><p>Find something lovely and it will appear here.</p><button className="dark-button" onClick={()=>setCartOpen(false)}>EXPLORE THE EDIT</button></div>:<><div className="cart-lines">{cart.map(line=><div className="cart-line" key={line.product.id}><img src={line.product.image} alt=""/><div className="line-info"><b>{line.product.name}</b><span>KSh {line.product.price.toLocaleString("en-KE")}</span><div className="quantity"><button onClick={()=>value.change(line.product.id,-1)}><Minus size={13}/></button><span>{line.quantity}</span><button onClick={()=>value.change(line.product.id,1)}><Plus size={13}/></button><button className="remove" onClick={()=>value.remove(line.product.id)}><Trash2 size={14}/></button></div></div></div>)}</div><div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><b>KSh {total.toLocaleString("en-KE")}</b></div><p>Shipping and taxes calculated at checkout.</p><button className="dark-button full" onClick={()=>alert("Checkout will be enabled after secure payment and shipping integrations are configured.")}>CONTINUE TO CHECKOUT</button><small>Secure checkout coming soon</small></div></>}
  </aside></div>}
 </CartContext.Provider>
}
