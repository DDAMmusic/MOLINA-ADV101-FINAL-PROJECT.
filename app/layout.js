import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import ThemeProvider from "../components/ThemeProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { profile, links } from "../data/profile";
const font = Space_Grotesk({ subsets: ["latin"] });

export const metadata = {
  title: `${profile.name} | Portfolio`,
  description: profile.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={font.className}>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
            <Navbar name={profile.name} links={links} />
            <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-12">{children}</main>
            <Footer name={profile.name} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
