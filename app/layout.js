import Script from "next/script";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata = {
  applicationName: site.name,
  icons: {
    icon: "/img/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src="/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
