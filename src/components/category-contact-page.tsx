"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowUpRight, MessageCircle, Phone, Send } from "lucide-react";

type ContactKind = "home" | "fashion";

const contactDetails = {
  home: {
    title: "Home Decor",
    eyebrow: "THE HOME EDIT",
    heading: <>Make yourself<br /><em>at home.</em></>,
    introduction: "Looking for a special finishing touch or something to transform your space? Tell us what you have in mind.",
    information: "Ask us about our home collection, product details, availability or ideas for styling your space.",
    label: "What are you interested in?",
    options: [
      "Furniture",
      "Decorative accessories",
      "Vases and ceramics",
      "Cushions and soft furnishings",
      "Lighting and candles",
      "Baskets and storage",
      "Home styling advice",
      "Other home decor enquiry"
    ],
    messageHeading: <>Let&apos;s create<br /><em>your space.</em></>,
    back: "/home-decor"
  },
  fashion: {
    title: "Fashion",
    eyebrow: "THE STYLE EDIT",
    heading: <>Find your<br /><em>own kind of wild.</em></>,
    introduction: "Have a question about a piece, need help choosing an accessory or want to explore your personal style? We would love to hear from you.",
    information: "Enquire about clothing, accessories, product details, availability or styling suggestions.",
    label: "What are you interested in?",
    options: [
      "Clothing and outfits",
      "Bags",
      "Jewellery",
      "Footwear",
      "Accessories",
      "Personal styling advice",
      "Product availability",
      "Other fashion enquiry"
    ],
    messageHeading: <>Let&apos;s find<br /><em>your style.</em></>,
    back: "/fashion"
  }
};

export function CategoryContactPage({ kind }: { kind: ContactKind }) {
  const details = contactDetails[kind];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const enquiry = [
      "Hello Beauty in the Jungle,",
      "",
      `I would like to make a ${details.title} enquiry.`,
      `Name: ${name}`,
      `My phone number: ${phone}`,
      `Area of interest: ${interest}`,
      `Message: ${message || "Please share more information with me."}`,
      "",
      "Thank you."
    ].join("\n");

    window.location.href =
      `https://wa.me/254722249414?text=${encodeURIComponent(enquiry)}`;
  }

  return (
    <main className="beauty-contact-page category-contact-page">
      <section className={`beauty-contact-hero category-contact-hero-image-stage category-contact-hero-${kind}`}>
        <Image
          src={kind === "home" ? "/images/contact-home-decor.jpg" : "/images/contact-fashion.jpg"}
          alt={kind === "home" ? "Botanical home decor and natural interior styling" : "Fashion editorial with tropical styling"}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="category-contact-hero-image"
        />
        <Link href={details.back} className="beauty-contact-back">
          <ArrowLeft size={15} /> BACK TO {details.title.toUpperCase()}
        </Link>
        <span className="eyebrow light">BEAUTY IN THE JUNGLE · {details.eyebrow}</span>
        <h1>{details.heading}</h1>
        <p>{details.introduction}</p>
      </section>

      <section className="beauty-contact-main">
        <div className="beauty-contact-information">
          <span className="eyebrow">LET&apos;S CONNECT</span>
          <h2>{details.messageHeading}</h2>
          <p>{details.information}</p>

          <a className="beauty-contact-method" href="tel:+254722249414">
            <span><Phone size={20} /></span>
            <div>
              <small>CALL US</small>
              <strong>+254 722 249 414</strong>
            </div>
            <ArrowUpRight size={17} />
          </a>

          <a
            className="beauty-contact-method"
            href="https://wa.me/254722249414"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span><MessageCircle size={20} /></span>
            <div>
              <small>WHATSAPP US</small>
              <strong>Chat with our team</strong>
            </div>
            <ArrowUpRight size={17} />
          </a>

          <p className="beauty-contact-selected">
            Your enquiry will be directed to our team through WhatsApp.
          </p>
        </div>

        <form className="beauty-contact-form" onSubmit={handleSubmit}>
          <div className="beauty-contact-form-heading">
            <span className="eyebrow">SEND AN ENQUIRY</span>
            <h2>{details.messageHeading}</h2>
            <p>Share a few details and continue to WhatsApp to send your enquiry.</p>
          </div>

          <label htmlFor={`${kind}-contact-name`}>Your name</label>
          <input
            id={`${kind}-contact-name`}
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            autoComplete="name"
            required
          />

          <label htmlFor={`${kind}-contact-phone`}>Your phone number</label>
          <input
            id={`${kind}-contact-phone`}
            name="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+254..."
            autoComplete="tel"
            required
          />

          <label htmlFor={`${kind}-contact-interest`}>{details.label}</label>
          <select
            id={`${kind}-contact-interest`}
            name="interest"
            value={interest}
            onChange={(event) => setInterest(event.target.value)}
            required
          >
            <option value="">Choose an enquiry category</option>
            {details.options.map((option) => (
              <option value={option} key={option}>{option}</option>
            ))}
          </select>

          <label htmlFor={`${kind}-contact-message`}>Your message</label>
          <textarea
            id={`${kind}-contact-message`}
            name="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Tell us what you are looking for..."
            rows={5}
          />

          <button className="beauty-contact-submit" type="submit">
            <MessageCircle size={17} />
            CONTINUE TO WHATSAPP
            <Send size={15} />
          </button>

          <p className="beauty-contact-form-note">
            Your message will be prepared for WhatsApp. You will review and send it from WhatsApp yourself.
          </p>
        </form>
      </section>
    </main>
  );
}
