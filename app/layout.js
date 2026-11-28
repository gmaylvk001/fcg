import "./globals.css";
import WhatsAppButton from "../components/WhatsAppButton";

export const metadata = {
  title: "First Choice Gold | Sell Gold for the Highest Value",
  description: "Get a transparent gold valuation, live gold rates and instant payment.",
  icons: {
    icon: "/first-choice-gold-title-logo.jpeg",
    shortcut: "/first-choice-gold-title-logo.jpeg",
    apple: "/first-choice-gold-title-logo.jpeg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<WhatsAppButton /></body>
    </html>
  );
}
