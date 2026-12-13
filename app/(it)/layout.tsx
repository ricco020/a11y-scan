import "../globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  metadataBase: new URL("https://siteaccesscheck.com"),
  icons: { icon: "/icon.svg" },
  title: "Site Access Check: free WCAG 2.2 accessibility check",
  description: "Free automated WCAG 2.2 accessibility scan of any web page, then full report or weekly monitoring. EAA / BFSG / ADA readiness.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="it"><body><nav style={{textAlign:"right",padding:"8px 16px"}}><a href="/account">Il mio account</a></nav><main>{children}</main></body></html>);
}
