import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, BookOpen, Sparkles } from "lucide-react";
import { beautyServices, getBeautyService } from "@/data/beauty-services";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getBeautyService(slug);

  if (!service) {
    return {
      title: "Beauty Treatment Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${service.name} in Naivasha`,
    description: service.shortDescription,
    alternates: {
      canonical: `/beauty/${service.slug}`,
    },
    openGraph: {
      title: `${service.name} | Beauty in the Jungle`,
      description: service.shortDescription,
      url: `/beauty/${service.slug}`,
      images: [
        {
          url: service.image,
          alt: `${service.name} at Beauty in the Jungle`,
        },
      ],
    },
  };
}
export function generateStaticParams() {
  return beautyServices.map((service) => ({ slug: service.slug }));
}

export default async function BeautyServiceDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getBeautyService(slug);

  if (!service) notFound();

  const contactUrl = `/contact?service=${encodeURIComponent(service.slug)}`;

  return (
    <main className="beauty-detail">
      <section className="beauty-detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(13,37,26,.85),rgba(13,37,26,.22)),url("${service.image}")` }}>
        <div className="beauty-detail-hero-content">
          <Link href="/beauty" className="beauty-back-link"><ArrowLeft size={15} /> ALL BEAUTY TREATMENTS</Link>
          <span className="eyebrow light">BEAUTY IN THE JUNGLE · {service.number}</span>
          <h1>{service.name}</h1>
          <p>{service.shortDescription}</p>
          <a href="#service-details" className="light-link">DISCOVER THE EXPERIENCE <ArrowUpRight size={15} /></a>
          <Link href={contactUrl} className="beauty-contact-button beauty-contact-button-hero">CONTACT US <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="beauty-detail-intro" id="service-details">
        <div><span className="eyebrow">THE EXPERIENCE</span><h2>A moment to<br /><em>feel your best.</em></h2></div>
        <p>{service.introduction}</p>
      </section>

      <section className="beauty-service-history">
        <div className="beauty-history-heading">
          <span className="eyebrow">ROOTS & TRADITIONS</span>
          <h2>A story of care,<br /><em>across generations.</em></h2>
        </div>
        <div className="beauty-history-content">
          <article>
            <span className="beauty-history-icon"><BookOpen size={20} /></span>
            <span className="eyebrow">ORIGIN</span>
            <h3>Where it began</h3>
            <p>{service.origin}</p>
          </article>
          <article>
            <span className="beauty-history-icon"><Sparkles size={20} /></span>
            <span className="eyebrow">HISTORY</span>
            <h3>How it evolved</h3>
            <p>{service.history}</p>
          </article>
          <article className="beauty-history-purpose">
            <span className="eyebrow">WHY THIS SERVICE</span>
            <h3>Why people choose it</h3>
            <p>{service.purpose}</p>
          </article>
        </div>
        <p className="beauty-history-note">These treatments have developed across different cultures and eras. Modern salon services are contemporary beauty experiences inspired by a much longer history of personal care.</p>
      </section>

      <section className="beauty-detail-benefits">
        <div className="beauty-detail-image"><Image src={service.image} alt={`${service.name} at Beauty in the Jungle`} fill sizes="(max-width: 700px) 100vw, 50vw" unoptimized /></div>
        <div className="beauty-detail-benefit-copy">
          <span className="eyebrow">THE BENEFITS</span>
          <h2>Care that feels<br /><em>as good as it looks.</em></h2>
          <ul>{service.benefits.map((benefit) => <li key={benefit}><Check size={17} />{benefit}</li>)}</ul>
        </div>
      </section>

      <section className="beauty-treatment-options">
        <div className="beauty-services-heading">
          <div><span className="eyebrow">FIND YOUR FAVOURITE</span><h2>Types of treatment<span>.</span></h2></div>
          <p>Choose the experience that suits your needs.</p>
        </div>
        <div className="beauty-treatment-list">
          {service.treatments.map((treatment, index) => (
            <article className="beauty-treatment-option" key={treatment.name}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{treatment.name}</h3><p>{treatment.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="beauty-detail-steps">
        <div><span className="eyebrow">YOUR VISIT</span><h2>What to<br /><em>expect.</em></h2></div>
        <ol>{service.experience.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>

      <section className="beauty-care-guidance">
        <article><span className="eyebrow">BEFORE YOUR VISIT</span><h2>Preparation</h2><ul>{service.preparation.map((item) => <li key={item}>{item}</li>)}</ul></article>
        <article><span className="eyebrow">AFTER YOUR TREATMENT</span><h2>Aftercare</h2><ul>{service.aftercare.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </section>

      <section className="beauty-detail-bottom">
        <span className="eyebrow light">YOUR NEXT MOMENT OF CARE</span>
        <h2>Ready to experience<br />{service.name.toLowerCase()}?</h2>
        <p className="beauty-detail-contact-copy">Speak with us about your preferred treatment, ask a question or arrange your visit.</p>
        <Link href={contactUrl} className="beauty-contact-button">CONTACT US <ArrowUpRight size={16} /></Link>
        <Link href="/beauty" className="light-link">EXPLORE ALL TREATMENTS <ArrowUpRight size={15} /></Link>
      </section>
    </main>
  );
}
