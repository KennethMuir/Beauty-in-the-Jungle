import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

const beautyServices = [
  { number: "01", name: "Facials", detail: "Refreshing, cleansing and nourishing facial treatments that give your skin a little time and attention." },
  { number: "02", name: "Threading", detail: "Careful, precise grooming to help shape and define your look." },
  { number: "03", name: "Waxing", detail: "Thoughtful hair removal for a beautifully smooth, well-groomed finish." },
  { number: "04", name: "Massages", detail: "Restorative moments to slow down, unwind and enjoy attentive body care." },
  { number: "05", name: "Body Scrub", detail: "A refreshing exfoliation ritual for softer, smoother-feeling skin." },
  { number: "06", name: "Manicure & Pedicure", detail: "Hand, foot and nail care finished with a little polish and attention to detail." },
];

export function AboutIsabelPage() {
  return (
    <main className="isabel-page">
      <section className="isabel-hero">
  <div className="isabel-hero-copy">
    <span className="isabel-eyebrow">THE HEART BEHIND THE JUNGLE</span>
    <h1>Meet Isabel <em>Njoki.</em></h1>
    <p className="isabel-signature">A creative at heart. A stylist by nature.</p>

    <h2 className="isabel-story-heading">
      A journey shaped by passion, <em>hope and new beginnings.</em>
    </h2>

    <p>
      My name is Isabel Njoki, though most people know me simply as Njoki.
      I am a creative at heart, a stylist by nature, and someone who finds
      genuine joy in transforming things with my hands, my eye for detail
      and a little imagination.
    </p>

    <p>
      My journey has taken me from Gilfillan House, now Pioneer House,
      along Kenyatta Avenue in Nairobi, to the beautiful and peaceful
      surroundings of Naivasha in Nakuru County. I relocated in search
      of new opportunities, greener pastures and a calmer environment —
      and I carry with me the same determination, passion and love for my work.
    </p>

    <p>
      I believe there is beauty in the details, potential in every person
      and possibility in every space. I love learning, creating and finding
      new ways to make people feel good about themselves and their surroundings.
    </p>

    <p>
      Beauty is everywhere — in how we care for ourselves, how we dress,
      and the spaces we create around us. I love bringing that beauty to life.
    </p>

    <Link href="/contact" className="isabel-link">
      LET&apos;S CREATE SOMETHING BEAUTIFUL <ArrowUpRight size={16} />
    </Link>
  </div>

  <div className="isabel-portrait">
    <Image
      src="/images/isabel-njoki.png"
      alt="Isabel Njoki, founder and creative behind Beauty in the Jungle"
      fill
      priority
      sizes="(max-width: 700px) 100vw, 48vw"
    />
    <span className="isabel-photo-note">Isabel Njoki</span>
  </div>
</section>

      <section className="isabel-beauty">
        <div className="isabel-section-label"><span>02</span> BEAUTY & PERSONAL CARE</div>
        <div className="isabel-section-heading">
          <span className="isabel-eyebrow">THE BEAUTY EDIT</span>
          <h2>Beauty is my <em>craft.</em></h2>
          <p>I take pride in helping people feel refreshed, confident and cared for. Every treatment is an opportunity to give someone a little time for themselves.</p>
        </div>
        <div className="isabel-service-grid">
          {beautyServices.map((service) => (
            <article className="isabel-service" key={service.number}>
              <span>{service.number}</span>
              <h3>{service.name}</h3>
              <p>{service.detail}</p>
            </article>
          ))}
        </div>
        <p className="isabel-beauty-note">As a trained groomer, I also enjoy the details that help people look and feel their best. For me, good grooming is personal, thoughtful and confidence-building.</p>
        <Link href="/beauty" className="isabel-text-link">EXPLORE BEAUTY TREATMENTS <ArrowUpRight size={15} /></Link>
      </section>

      <section className="isabel-fashion">
        <div className="isabel-fashion-image" role="img" aria-label="Fashion styling and personal style inspiration" />
        <div className="isabel-fashion-copy">
          <div className="isabel-section-label"><span>03</span> PERSONAL STYLE</div>
          <span className="isabel-eyebrow">THE STYLE EDIT</span>
          <h2>Style comes <em>naturally</em> to me.</h2>
          <p>I am a stylist by default! I love working with both men and women, exploring individual tastes and bringing out the best in every person&apos;s look.</p>
          <p>Whether it is putting together an outfit, choosing the right accessories, refining a personal style or rescuing a fashion mishap, I enjoy turning everyday looks into something special.</p>
          <p>I believe style is not about following every trend. It is about discovering what works for you, expressing your personality and wearing it with confidence. Give me a fashion disaster and I will gladly work towards a runway sensation!</p>
          <Link href="/fashion" className="isabel-text-link">EXPLORE THE STYLE EDIT <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="isabel-home">
        <div className="isabel-home-copy">
          <div className="isabel-section-label"><span>04</span> SPACES & HOME STYLING</div>
          <span className="isabel-eyebrow">THE HOME EDIT</span>
          <h2>I see the beauty in <em>every space.</em></h2>
          <p>My creativity does not stop with people. I love home décor, decorating and staging spaces. I enjoy playing with colours, textures, furniture, accessories and little finishing touches that make a house feel welcoming and alive.</p>
          <p>I believe a space can change how we feel. Sometimes all it needs is a fresh arrangement, a thoughtful detail or a new perspective. I love turning a gloomy room into sunshine and helping a space tell a beautiful story.</p>
          <Link href="/home-decor" className="isabel-text-link">EXPLORE HOME DECOR <ArrowUpRight size={15} /></Link>
        </div>
        <div className="isabel-home-image" role="img" aria-label="Warm, thoughtfully styled living room with natural textures" />
      </section>

      <section className="isabel-closing">
        <Sparkles size={25} strokeWidth={1.2} />
        <span className="isabel-eyebrow">A LITTLE BEAUTY GOES A LONG WAY</span>
        <h2>My joy is in the <em>transformation.</em></h2>
        <p>Whether I am caring for someone&apos;s skin, styling an outfit, grooming, or giving a room a new lease of life, the joy is in seeing the transformation. I love the work of my hands, I love learning, and I believe there is always room to grow and create something more beautiful.</p>
        <p>To me, every person deserves to feel welcome, every style deserves a chance to shine, and every space has the potential to become something wonderful.</p>
        <h3>All are welcome.</h3>
        <p className="isabel-blessing">May God bless you all. 🙏</p>
        <p className="isabel-final-signature">With love,<br /><strong>Isabel Njoki</strong></p>
        <Link href="/contact" className="isabel-cta">GET IN TOUCH <ArrowUpRight size={17} /></Link>
      </section>
    </main>
  );
}
