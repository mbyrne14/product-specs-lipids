import "./globals.css";

export const metadata = {
  title: "BioTrack — Food & Blood Panel Insights",
  description:
    "Understand how your daily food choices affect your blood markers. Personalised insights powered by your own lab results.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
