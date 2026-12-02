import type { Metadata } from "next";
import "./aem-global.css";
import "./aem-responsive.css";
import "./core.css";
import { openSans } from "./fonts";
import { ContentstackLivePreview } from "@/components/ContentstackLivePreview";
import { UserProfile } from "@/components/UserProfile";

export const metadata: Metadata = {
  title: { default: "Activision Support", template: "%s | Activision Support" },
  description: "Activision Support, powered by Contentstack.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={openSans.variable}>
      <body>
        {children}
        <ContentstackLivePreview />
        <UserProfile />
      </body>
    </html>
  );
}
