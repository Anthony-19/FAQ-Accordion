import { Work_Sans } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weights: ["400", "600", "700"], 
  display: "swap",
});

export const metadata = {
  title: "Faq Accordion",
  description: "An interactive FAQ accordion built with Next.js to display questions and answers in a clean, responsive layout.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${workSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
