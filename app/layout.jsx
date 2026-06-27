import "./globals.css";

export const metadata = {
  title: "DevPulse Dashboard",
  description: "Real-time analytics across users, content, and regions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
