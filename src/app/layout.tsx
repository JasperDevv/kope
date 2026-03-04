/* eslint-disable @next/next/no-css-tags */
import type { Metadata, Viewport } from "next";
import Script from "next/script";

import "./globals.css";
import { FormBridge } from "@/components/form-bridge";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "KOPE | Your platform for Offsite construction",
  description:
    "KOPE is the software platform for offsite construction, integrating products, workflows, and delivery across the project lifecycle.",
  icons: {
    icon: "/webflow/images/favicon.png",
    apple: "/webflow/images/app-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-wf-site="64b54212e2653db65b138463" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="/webflow/css/kope.webflow.shared.4fa1e591e.min.css"
        />
      </head>
      <body className="site-shell" suppressHydrationWarning>
        {children}
        <FormBridge />
        <Script src="/webflow/js/jquery.js" strategy="beforeInteractive" />
        <Script
          src="/webflow/js/webflow.schunk.e0c428ff9737f919.js"
          strategy="afterInteractive"
        />
        <Script
          src="/webflow/js/webflow.schunk.28b35fdfbbf5511a.js"
          strategy="afterInteractive"
        />
        <Script src="/webflow/js/webflow-script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
