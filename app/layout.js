import "./globals.css";
import WhatsAppButton from "../components/WhatsAppButton";

export const metadata = {
  title: "First Choice Gold | Sell Gold for the Highest Value",
  description: "Get a transparent gold valuation, live gold rates and instant payment.",
  icons: {
    icon: "/first-choice-gold-icon.png",
    shortcut: "/first-choice-gold-icon.png",
    apple: "/first-choice-gold-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}<WhatsAppButton /></body>
    </html>
  );
}
