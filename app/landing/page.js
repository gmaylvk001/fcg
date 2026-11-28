import Header from "../../components/Header";
import Footer from "../../components/Footer";
import EnquiryForm from "../../components/EnquiryForm";
import { goldFaqs } from "../../data/faqs";

const steps = [
  ["01", "Send an enquiry", "Share your contact details and a convenient time to reach you."],
  ["02", "Speak with our team", "Our team explains the evaluation process and answers your questions."],
  ["03", "Visit for evaluation", "Bring your jewellery to the selected service location for assessment."],
  ["04", "Review your offer", "Understand the valuation and decide how you would like to proceed."],
];

export default function GoldSellingLandingPage() {
  return (
    <>
      <Header landing />
      <main>
        <section className="landing-hero">
          <div className="landing-overlay" />
          <div className="container landing-grid">
            <div className="landing-copy">
              <span className="eyebrow light">A SIMPLE WAY TO SELL YOUR GOLD</span>
              <h1>Get more clarity<br />from your <em>gold.</em></h1>
              <p>Looking to sell old, unused or unwanted gold jewellery? Start with a no-obligation enquiry and speak with our team.</p>
              <div className="landing-points"><span>✓ Clear process</span><span>✓ Helpful experts</span><span>✓ No-obligation enquiry</span></div>
              <a className="btn btn-gold" href="#how-it-works">See how it works</a>
            </div>
            <div className="landing-form-wrap" id="lead-form">
              <div className="form-kicker">GET STARTED TODAY</div>
              <h2>Request a callback</h2>
              <p className="muted">Leave your details. Our team will get in touch.</p>
              <EnquiryForm compact />
              <small className="privacy-note">Your details will only be used to respond to your enquiry.</small>
            </div>
          </div>
        </section>

        <section className="mini-proof">
          <div className="container mini-proof-grid"><span>Transparent information</span><span>Customer-focused service</span><span>Convenient assistance</span></div>
        </section>

        <section className="section" id="how-it-works">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">HOW IT WORKS</span>
              <h2>Four simple steps</h2>
              <p className="muted">From your first enquiry to understanding your valuation.</p>
            </div>
            <div className="steps-grid">{steps.map(([number, title, description]) => <article className="step-card" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
          </div>
        </section>

        <section className="section section-dark">
          <div className="container">
            <div className="section-heading"><span className="eyebrow light">WHY CHOOSE US</span><h2>Service built on clarity</h2><p>We want you to feel informed and comfortable throughout the process.</p></div>
            <div className="dark-benefits"><div><b>01</b><h3>Clear communication</h3><p>We explain the process in simple terms.</p></div><div><b>02</b><h3>Respectful assistance</h3><p>Your questions and decisions matter to us.</p></div><div><b>03</b><h3>Convenient next steps</h3><p>Our team helps you understand what to do next.</p></div></div>
          </div>
        </section>

        <section className="section faq-section">
          <div className="container faq-layout">
            <div><span className="eyebrow">NEED TO KNOW MORE?</span><h2>Frequently asked<br /><em>questions.</em></h2></div>
            <div className="faq-list">
              {goldFaqs.map(([question, answer]) => (
                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta"><div className="container"><span className="eyebrow light">YOUR NEXT STEP STARTS HERE</span><h2>Have gold you would like to value?</h2><p>Talk to our team and get clear guidance.</p><a className="btn btn-gold" href="#lead-form">Request a callback</a></div></section>
      </main>
      <Footer />
    </>
  );
}
