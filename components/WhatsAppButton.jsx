export default function WhatsAppButton() {
  return (
    <nav className="floating-footer" aria-label="Quick contact options">
      <a className="floating-footer-item floating-dark" href="#branches">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>
        <span>Find Nearest Branch</span>
      </a>
      <a className="floating-footer-item floating-brown" href="#live-rate">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2h2v2.05c2.84.49 5 2.95 5 5.95h-2.5a3 3 0 0 0-6 0c0 1.66 1.34 3 3 3h1.5v2H10v2h4v2H12v2h-2v-2.05A6 6 0 0 1 5 15h2.5a3.5 3.5 0 0 0 7 0c0-1.93-1.57-3.5-3.5-3.5H10A3.5 3.5 0 0 1 6.5 8 5.99 5.99 0 0 1 11 4.05V2Z"/></svg>
        <span>Live Gold Rate</span>
      </a>
      <a className="floating-footer-item floating-sell" href="#sell-gold">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 15.9V20h-2v-2.1A5 5 0 0 1 7.1 15l1.8-.9A3.1 3.1 0 0 0 12 16c1.1 0 2-.45 2-1.25 0-.93-.9-1.25-2.7-1.7C9.2 12.55 7 11.8 7 9.3A3.7 3.7 0 0 1 11 5.9V4h2v1.9A5 5 0 0 1 16.9 8l-1.8.9A3 3 0 0 0 12 7.4c-1.2 0-2.1.5-2.1 1.5 0 .85.85 1.1 2.7 1.55C15 11 17 11.8 17 14.45A3.8 3.8 0 0 1 13 17.9Z"/></svg>
        <span>Sell Gold</span>
      </a>
      <a className="floating-footer-item floating-call" href="tel:+919876543210">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"/></svg>
        <span>9876543210</span>
      </a>
      <a
        className="floating-footer-item floating-whatsapp"
        href="https://wa.me/919876543210?text=Hello%20First%20Choice%20Gold%2C%20I%20would%20like%20to%20know%20more."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with First Choice Gold on WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3A13 13 0 0 0 5 22.7L3.2 29l6.5-1.7A13 13 0 1 0 16 3Zm0 23.8a10.7 10.7 0 0 1-5.5-1.5l-.4-.2-3.9 1 1-3.7-.3-.4A10.8 10.8 0 1 1 16 26.8Zm5.9-8.1c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.8.1a8.8 8.8 0 0 1-2.6-1.6 9.8 9.8 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.6-.7c.2-.2.2-.4.3-.6.1-.2 0-.5 0-.7l-1-2.4c-.3-.6-.5-.5-.8-.5h-.7c-.2 0-.7.1-1 .5-.3.3-1.3 1.3-1.3 3.2s1.4 3.7 1.6 4c.2.3 2.7 4.1 6.5 5.7.9.4 1.6.6 2.2.8.9.3 1.8.2 2.5.1.8-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z"/></svg>
        <span>WhatsApp</span>
      </a>
    </nav>
  );
}
