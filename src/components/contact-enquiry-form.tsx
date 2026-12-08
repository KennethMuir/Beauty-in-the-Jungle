"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Send } from "lucide-react";

type ContactEnquiryFormProps = { selectedService: string };

export function ContactEnquiryForm({ selectedService }: ContactEnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(selectedService);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const enquiry = [
      "Hello Beauty in the Jungle,",
      "",
      "I would like to make an enquiry.",
      `Name: ${name}`,
      `My phone number: ${phone}`,
      `Service: ${service || "General enquiry"}`,
      `Message: ${message || "I would like more information, please."}`,
      "",
      "Thank you."
    ].join("\n");

    window.location.href = `https://wa.me/254722249414?text=${encodeURIComponent(enquiry)}`;
  }

  return (
    <form className="beauty-contact-form" onSubmit={handleSubmit}>
      <div className="beauty-contact-form-heading">
        <span className="eyebrow">SEND AN ENQUIRY</span>
        <h2>Let&apos;s talk about<br /><em>your next visit.</em></h2>
        <p>Complete the details below and continue to WhatsApp to send your enquiry directly to our team.</p>
      </div>
      <label htmlFor="enquiry-name">Your name</label>
      <input id="enquiry-name" name="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your name" autoComplete="name" required />
      <label htmlFor="enquiry-phone">Your phone number</label>
      <input id="enquiry-phone" name="phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+254..." autoComplete="tel" required />
      <label htmlFor="enquiry-service">Service you are interested in</label>
      <select id="enquiry-service" name="service" value={service} onChange={(event) => setService(event.target.value)}>
        <option value="">General enquiry</option>
        <option value="Waxing">Waxing</option>
        <option value="Facials">Facials</option>
        <option value="Massages">Massages</option>
        <option value="Body Scrub">Body Scrub</option>
        <option value="Manicure & Pedicure">Manicure & Pedicure</option>
      </select>
      <label htmlFor="enquiry-message">Your message</label>
      <textarea id="enquiry-message" name="message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tell us how we can help..." rows={5} />
      <button className="beauty-contact-submit" type="submit"><MessageCircle size={17} /> CONTINUE TO WHATSAPP <Send size={15} /></button>
      <p className="beauty-contact-form-note">Your message will be prepared for WhatsApp. You will review and send it from WhatsApp yourself.</p>
    </form>
  );
}
