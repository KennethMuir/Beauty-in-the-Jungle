import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { ContactEnquiryForm } from "@/components/contact-enquiry-form";
import { beautyServices } from "@/data/beauty-services";
export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description:
    "Contact Beauty in the Jungle to enquire about beauty treatments, fashion, home décor or arranging your next visit in Naivasha, Kenya.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Beauty in the Jungle",
    description:
      "Get in touch with our team about treatments and lifestyle enquiries.",
    url: "/contact",
    images: [
      {
        url: "/images/contact-beauty.jpg",
        alt: "Contact Beauty in the Jungle",
      },
    ],
  },
};

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const selected = beautyServices.find((item) => item.slug === params.service);
  const selectedService = selected?.name ?? "";

  return (
    <main className="beauty-contact-page">
      <section
        className="beauty-contact-hero"
        style={{
          backgroundImage: 'linear-gradient(90deg,rgba(13,37,26,.91),rgba(13,37,26,.68) 48%,rgba(13,37,26,.18)),url("/images/contact-beauty.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center 52%"
        }}
      >
        <Link href="/beauty" className="beauty-contact-back"><ArrowLeft size={15} /> BACK TO BEAUTY</Link>
        <span className="eyebrow light">BEAUTY IN THE JUNGLE</span>
        <h1>We&apos;d love to<br /><em>hear from you.</em></h1>
        <p>Have a question about a treatment or ready to plan your next moment of care? Get in touch with our team.</p>
      </section>

      <section className="beauty-contact-main">
        <div className="beauty-contact-information">
          <span className="eyebrow">LET&apos;S CONNECT</span>
          <h2>Your moment<br /><em>starts here.</em></h2>
          <p>Contact us to enquire about our treatments, discuss your preferences or ask for more information before your visit.</p>

          <a className="beauty-contact-method" href="tel:+254722249414">
            <span><Phone size={20} /></span>
            <div><small>CALL US</small><strong>+254 722 249 414</strong></div>
            <ArrowUpRight size={17} />
          </a>

          <a className="beauty-contact-method" href={`https://wa.me/254722249414?text=${encodeURIComponent(selectedService ? `Hello Beauty in the Jungle, I would like to enquire about ${selectedService}.` : "Hello Beauty in the Jungle, I would like to make an enquiry.")}`} target="_blank" rel="noopener noreferrer">
            <span><MessageCircle size={20} /></span>
            <div><small>WHATSAPP US</small><strong>Chat with our team</strong></div>
            <ArrowUpRight size={17} />
          </a>

          <p className="beauty-contact-selected">{selectedService ? `Your enquiry is about: ${selectedService}` : "We welcome general enquiries about all our services."}</p>
        </div>
        <ContactEnquiryForm selectedService={selectedService} />
      </section>
    </main>
  );
}
