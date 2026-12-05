import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DMP — AI Message Assistant",
  description: "Draft messages in your own voice.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
