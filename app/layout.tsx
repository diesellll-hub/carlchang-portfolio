import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jiahao (Carl) Chang | Finance, Strategy, Music",
  description:
    "Portfolio for Jiahao (Carl) Chang, a UIUC Gies College of Business finance student, aspiring consultant, and Founder and President of 808 Illini Music Club.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Jiahao (Carl) Chang | Finance Meets Music",
    description:
      "Finance, consulting, leadership, and music from a UIUC Gies College of Business student.",
    type: "website",
    images: ["/images/og-placeholder.png"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
