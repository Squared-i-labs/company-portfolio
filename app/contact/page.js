import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { company } from "@/lib/data";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s talk about your <em className="outline">next build.</em></>}
        text="Share a few details and we'll come back within one business day."
      />
      <section className="section" style={{ paddingTop: 60 }}>
        <div className="container contact-grid">
          <Reveal>
            <h2>Get in touch</h2>
            <p className="muted" style={{ marginTop: 14 }}>Prefer email or a call? Reach our team directly.</p>
            <div className="info">
              <div><div className="icon-box" style={{ margin: 0 }}><Icon name="mail" /></div><span><small>Email</small>{company.email}</span></div>
              <div><div className="icon-box" style={{ margin: 0 }}><Icon name="phone" /></div><span><small>Phone</small>{company.phone}</span></div>
              <div><div className="icon-box" style={{ margin: 0 }}><Icon name="pin" /></div><span><small>Studio</small>{company.address}</span></div>
            </div>
            <div className="map" aria-hidden="true"><i /></div>
          </Reveal>
          <Reveal delay={120}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
