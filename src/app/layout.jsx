import "./globals.css";

export const metadata = {
  title: "GuruAI Bharat — Live AI Digital Classroom",
  description: "AI Teachers & Interactive Whiteboard for Class 6-12, JEE, NEET, NDA & UPSC",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
