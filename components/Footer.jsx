export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div><a className="brand footer-brand" href="/" aria-label="First Choice Gold home"><img className="brand-logo footer-logo" src="/first-choice-gold-logo.png" alt="First Choice Gold" /></a><p>Transparent evaluation, live rates and instant payment for a secure gold-selling experience.</p></div>
        <div><h4>Explore</h4><a href="/">Home</a><a href="/#about">About us</a><a href="/#services">Services</a><a href="/#how-it-works">How it works</a><a href="/#branches">Branches</a></div>
        <div><h4>Contact</h4><a href="tel:+919876543210">9876543210</a><a href="mailto:hello@firstchoicegold.com">hello@firstchoicegold.com</a><span>Open 7 days: 9 AM–6 PM</span></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} First Choice Gold. All rights reserved.</span><span>Privacy Policy &nbsp; | &nbsp; Terms</span></div>
    </footer>
  );
}
