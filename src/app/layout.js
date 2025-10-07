import { Geist, Antonio } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const antonio = Antonio({
  variable: "--font-antonio",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "User Management - Pure Monochrome",
  description: "PostgreSQL CRUD application with pure black & white design",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${antonio.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
