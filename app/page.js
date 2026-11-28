import Header from "../components/Header";
import Footer from "../components/Footer";
import EnquiryForm from "../components/EnquiryForm";
import HeroBanner from "../components/HeroBanner";
import { goldFaqs } from "../data/faqs";

const sellSteps = [
  ["01", "Find a branch", "Choose a nearby First Choice Gold branch."],
  ["02", "Carry ID proof", "Bring Aadhaar or another valid photo ID."],
  ["03", "Check purity", "Your gold is tested openly using accurate machines."],
  ["04", "Check live rate", "Receive a clear quote based on live market value."],
  ["05", "Complete KYC", "Your identity and ownership details are verified."],
  ["06", "Get instant payment", "Approved value is transferred securely to your bank."],
  ["07", "Keep the original bill", "A purchase bill can help improve your final offer."],
];

const testimonials = [
  ["The process was explained clearly and the valuation was transparent.", "Akash Kalakeri", "Bengaluru"],
  ["The staff was supportive and the gold value was accurate.", "Harsha", "Davanagere"],
  ["Purity testing was done in front of me. Fast and professional.", "Shuku Udaya Kumar", "Bengaluru"],
];

const branchCities = ["Chennai", "Bangalore"];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroBanner>
          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="hero-kicker">Trusted gold buying across India</span>
              <h1>Turn your gold<br />into <em>instant value</em></h1>
              <p>Transparent purity testing, live market rates and immediate payment - all explained clearly before you decide.</p>
              <div className="hero-actions">
                <a className="btn btn-gold" href="#sell-gold">Sell gold today</a>
                <a className="btn btn-outline" href="#live-rate">Check live rate</a>
              </div>
              <div className="hero-proof">
                <span><strong>2</strong> branches</span>
                <span><strong>1.5 Cr+</strong> customers</span>
                <span><strong>14+</strong> years</span>
              </div>
            </div>

            <div className="hero-form" id="sell-gold">
              <span className="form-kicker">FREE GOLD VALUATION</span>
              <h2>Looking to sell gold?</h2>
              <p>Leave your details and our team will contact you.</p>
              <EnquiryForm compact />
              <a className="call-link" href="tel:+919876543210">Or call <strong>9876543210</strong></a>
            </div>
          </div>
        </HeroBanner>

        <section className="quick-links" aria-label="Quick actions">
          <div className="container quick-grid">
            <a href="#branches"><span className="quick-icon">⌖</span><strong>Find a branch</strong><small>Visit near you</small></a>
            <a href="#live-rate"><span className="quick-icon">₹</span><strong>Live gold rate</strong><small>Check today&apos;s rate</small></a>
            <a href="#how-it-works"><span className="quick-icon">7</span><strong>Sell in 7 steps</strong><small>Simple & transparent</small></a>
          </div>
        </section>

        <section className="section process-section" id="how-it-works">
          <div className="container">
            <div className="section-heading left-heading">
              <span className="eyebrow">Simple from start to finish</span>
              <h2>Sell gold in 7 easy steps</h2>
              <p>We keep every stage visible, secure and easy to understand.</p>
            </div>
            <div className="process-grid">
              {sellSteps.map(([number, title, description]) => (
                <article className="process-card" key={number}>
                  <span className="step-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="rate-section" id="live-rate">
          <div className="container rate-layout">
            <div className="rate-copy">
              <span className="eyebrow light">Today&apos;s market update</span>
              <h2>Know the live gold rate</h2>
              <p>We use purity and live market value to give you a clear, branch-ready quotation.</p>
            </div>
            <div className="rate-card">
              <div><span>24K Gold</span><strong>₹15,200</strong><small>per gram</small></div>
              <div><span>22K Gold</span><strong>₹13,700</strong><small>per gram</small></div>
              <a href="#sell-gold">Get your valuation <b>→</b></a>
            </div>
          </div>
        </section>

        <section className="section advantage-section" id="about">
          <div className="container">
            <div className="section-heading left-heading">
              <span className="eyebrow">The First Choice Gold advantage</span>
              <h2>Why customers choose us</h2>
            </div>
            <div className="advantage-layout">
              <div className="advantage-photo">
                <div className="experience-card"><strong>14+</strong><span>years of trusted service</span></div>
              </div>
              <div className="advantage-list">
                <article><span>01</span><div><h3>Highest gold value</h3><p>Transparent pricing based on live gold rates and verified purity.</p></div></article>
                <article><span>02</span><div><h3>Testing in front of you</h3><p>Advanced German machines ensure accurate, tamper-resistant evaluation.</p></div></article>
                <article><span>03</span><div><h3>Instant bank payment</h3><p>Approved value is transferred securely and you can verify it before leaving.</p></div></article>
                <article><span>04</span><div><h3>No pressure to sell</h3><p>You receive clear information and remain free to accept or decline.</p></div></article>
              </div>
            </div>
          </div>
        </section>

        <section className="section referral-section">
          <div className="container referral-layout">
            <div className="referral-copy">
              <span className="eyebrow light">Referral program</span>
              <h2>Refer a customer.<br /><em>Earn confidence.</em></h2>
              <p>Refer customers to First Choice Gold and help them receive a fair valuation, transparent testing and instant payment support.</p>
              <div className="hero-actions">
                <a className="btn btn-gold" href="#sell-gold">Start a referral</a>
                <a className="btn btn-outline" href="#sell-gold">Know more</a>
              </div>
            </div>
            <div className="referral-grid">
              <article><span>01</span><h3>Refer a nearby customer</h3><p>Share us with friends and family looking for a trusted gold buyer.</p></article>
              <article><span>02</span><h3>Share simple details</h3><p>Pass along the contact and preferred branch information.</p></article>
              <article><span>03</span><h3>Transparent valuation</h3><p>Customers receive a clear purity check and live-rate offer.</p></article>
              <article><span>04</span><h3>Trusted partner support</h3><p>Our team helps every referral move forward confidently.</p></article>
            </div>
          </div>
        </section>

        <section className="section service-section" id="services">
          <div className="container service-layout">
            <div className="service-intro">
              <span className="eyebrow">What we help with</span>
              <h2>Gold solutions,<br /><em>made simple</em></h2>
            </div>
            <div className="service-cards">
              <article>
                <span className="service-icon">₹</span>
                <div><h3>Sell gold for cash</h3><p>Convert unwanted or unused gold into instant funds with a documented valuation.</p><a href="#sell-gold">Get a valuation →</a></div>
              </article>
              <article>
                <span className="service-icon">◇</span>
                <div><h3>Release pledged gold</h3><p>Get clear guidance on releasing jewellery pledged with a bank or finance company.</p><a href="#sell-gold">Request assistance →</a></div>
              </article>
            </div>
          </div>
        </section>

        <section className="section branch-section" id="branches">
          <div className="container">
            <div className="section-heading left-heading">
              <span className="eyebrow">Meet us @</span>
              <h2>Gold buyers near you</h2>
            </div>
            <div className="city-grid">
              {branchCities.map((city) => (
                <a href="/landing" key={city}><span>⌖</span><strong>{city}</strong></a>
              ))}
            </div>
          </div>
        </section>

        <section className="section review-section" id="reviews">
          <div className="container">
            <div className="section-heading left-heading">
              <span className="eyebrow">Customer stories</span>
              <h2>Trusted by families across India</h2>
            </div>
            <div className="testimonial-grid">
              {testimonials.map(([quote, name, city]) => (
                <article key={name}><div className="stars">★★★★★</div><p>&quot;{quote}&quot;</p><strong>{name}</strong><small>{city}</small></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section">
          <div className="container faq-layout">
            <div>
              <span className="eyebrow">Need to know</span>
              <h2>Frequently asked <em>questions</em></h2>
            </div>
            <div className="faq-list">
              {goldFaqs.map(([question, answer]) => (
                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="certification-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Certified and recognised</span>
              <h2>Trust, backed by standards</h2>
            </div>
            <div className="certification-grid">
              <div><strong>ISO</strong><span>ISO 9001-2015</span></div>
              <div><strong>BIS</strong><span>BIS Hallmark</span></div>
              <div><strong>IBJA</strong><span>IBJA Member</span></div>
              <div><strong>GOI</strong><span>Licensed Standards</span></div>
            </div>
          </div>
        </section>

        <section className="section transparent-section">
          <div className="container transparent-layout">
            <div className="transparent-copy">
              <span className="eyebrow">Transparent process</span>
              <h2>See how we value<br />your <em>gold</em></h2>
              <p>Our experts explain purity, weight and the live market rate before you accept or decline an offer.</p>
              <ul>
                <li>100% transparent purity testing</li>
                <li>Evaluation conducted in your presence</li>
                <li>Instant quote using the current market rate</li>
                <li>Instant payment after your approval</li>
              </ul>
              <a className="text-link" href="#sell-gold">Calculate gold price <b>→</b></a>
            </div>
            <div className="transparent-image">
              <div className="test-result"><span>Purity</span><strong>Verified</strong></div>
              <div className="test-result"><span>Weight</span><strong>Verified</strong></div>
              <div className="test-result"><span>Payment</span><strong>Verified</strong></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
