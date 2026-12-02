import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { beautyServices } from "@/data/beauty-services";

export function BeautyServicesPage() {
  return (
    <main className="beauty-services">
      <section
        className="hero beauty-services-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(13,37,26,.78),rgba(13,37,26,.18)),url("${beautyServices[1].image}")`
        }}
      >
        <div className="hero-content">
          <span className="eyebrow light">THE BEAUTY & WELLNESS EXPERIENCE</span>
          <h1>Feel beautiful.<br />Feel beautifully you.</h1>
          <p>Thoughtful treatments, restorative rituals and a little time just for you. Discover your own way to unwind, refresh and glow.</p>
          <div className="hero-actions"><a className="light-link" href="#beauty-treatments">EXPLORE OUR TREATMENTS <ArrowDown size={15} /></a><Link href="/contact" className="beauty-contact-button beauty-contact-button-hero">CONTACT US <ArrowUpRight size={16} /></Link></div>
        </div>
        <span className="hero-stamp">CARE FOR YOU<br />✳ NATURALLY</span>
      </section>

      <section className="beauty-services-intro">
        <span className="eyebrow">A LITTLE TIME FOR YOURSELF</span>
        <h2>Beauty is a feeling.<br /><em>Let us help you find it.</em></h2>
        <p>From the little details to the moments that help you truly switch off, explore our beauty and body-care experiences. Each treatment is an invitation to pause, feel refreshed and leave feeling cared for.</p>
      </section>

      <section className="beauty-services-list" id="beauty-treatments">
        <div className="beauty-services-heading">
          <div>
            <span className="eyebrow">DISCOVER YOUR RITUAL</span>
            <h2>Our treatments<span>.</span></h2>
          </div>
          <p>Find the experience that feels right for you.</p>
        </div>

        <div className="beauty-service-grid">
          {beautyServices.map((service) => (
            <Link className="beauty-service-card" href={`/beauty/${service.slug}`} key={service.slug}>
              <div className="beauty-service-image">
                <Image
                  src={service.image}
                  alt={`${service.name} treatment`}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  unoptimized
                />
                <span className="beauty-service-number">{service.number}</span>
                <span className="beauty-service-arrow"><ArrowUpRight size={21} /></span>
              </div>
              <div className="beauty-service-copy">
                <div>
                  <h3>{service.name}</h3>
                  <p>{service.shortDescription}</p>
                </div>
                <span className="beauty-service-link">DISCOVER TREATMENT <ArrowUpRight size={14} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="beauty-services-closing">
        <span className="eyebrow light">YOUR MOMENT. YOUR RITUAL.</span>
        <h2>A little care goes<br />a beautiful way.</h2>
        <p>Explore the treatments, find your favourite and make a little room for yourself.</p>
        <a href="#beauty-treatments" className="light-link">EXPLORE TREATMENTS <ArrowDown size={15} /></a>
        <Link href="/contact" className="beauty-contact-button beauty-landing-contact-button">CONTACT US <ArrowUpRight size={16} /></Link>
      </section>
    </main>
  );
}