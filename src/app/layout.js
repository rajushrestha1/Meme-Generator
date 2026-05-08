import "./globals.css";

export const metadata = {
  title: "MemeGenerator",
  description: "AI Meme Generator Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0f] text-white antialiased">
        {children}
      </body>
    </html>
  );
}