import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { FileText, GithubIcon, HomeIcon, LinkedinIcon, Mail, Briefcase, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PageReveal from "./components/pageReveal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luke Cullen | Portfolio",
  description:
    "Portfolio for Luke Cullen, Fullstack Software Developer and Computer Science Major at UCF.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-neutral-700 relative test main-overlay stop-animations`}
      >
        <PageReveal>
        {/* <div className="fixed flex gap-2 left-4 top-4 bg-orange-950 text-orange-300 p-1 px-4 rounded-xl text-sm z-50 font-shapiro-wide font-bold">
          <svg className="my-auto" xmlns="http://www.w3.org/2000/svg" aria-hidden viewBox="0 0 24 24" height="14px" width="14px" fill="currentColor"><path d="M1,21L12,2L23,21H1Zm3.45-2h15.1L12,6L4.45,19Zm8.26-1.29Q13,17.43 13,17t-0.29-0.71T12,16t-0.71,0.29T11,17t0.29,0.71T12,18t0.71-0.29ZM11,15h2V10H11v5Zm1-2.5Z"/></svg>
          <span className="inline sm:hidden">WIP</span>
          <span className="hidden sm:inline">UNDER CONSTRUCTION</span>
        </div> */}
        <nav className="fixed bg-neutral-600 rounded-l-xl right-4 p-2 w-fit self-end top-4 flex flex-row gap-2 justify-end z-50 text-lime-300 font-interference">
          <Image
            alt="Logo"
            src={"/logotype.png"}
            width={32}
            height={32}
            style={{ imageRendering: "pixelated" }}
            className="w-8 my-1"
          ></Image>
          <Link
            className="nav-btn-container px-2 bg-neutral-900 transition-all duration-200 border-4 border-transparent hover:border-lime-700 hover:bg-lime-950 flex relative"
            href="/"
            aria-label="Link to Home Section"
          >
            <div className="w-full h-full absolute top-0 left-0 button-overlay"></div>
            <HomeIcon className="size-4 my-auto text-lime-300"/>
            <div className="nav-btn-content h-fit my-auto"><span>Home</span></div>
          </Link>
          <Link
            className="nav-btn-container px-2 bg-neutral-900 transition-all duration-200 border-4 border-transparent hover:border-lime-700 hover:bg-lime-950 flex relative"
            href="/experience"
            aria-label="Link to Experience Section"
          >
            <div className="w-full h-full absolute top-0 left-0 button-overlay"></div>
            <Briefcase className="size-4 my-auto text-lime-300"/>
            <div className="nav-btn-content h-fit my-auto"><span>Experience</span></div>
          </Link>
          <Link
            className="nav-btn-container px-2 bg-neutral-900 transition-all duration-200 border-4 border-transparent hover:border-lime-700 hover:bg-lime-950 flex relative"
            href="/projects"
            aria-label="Link to Projects Section"
          >
            <div className="w-full h-full absolute top-0 left-0 button-overlay"></div>
            <Wrench className="size-4 my-auto text-lime-300"/>
            <div className="nav-btn-content h-fit my-auto"><span>Projects</span></div>
          </Link>
        </nav>
        {children}
        <footer className="w-full bg-neutral-700 flex items-center justify-center relative text-white">
          <div className="w-full max-w-[90vw] lg:max-w-5xl py-8 pb-16 font-interference flex flex-col gap-4">
            <div className="text-sm font-mono flex flex-row w-full gap-8">
              <a
                className="hover:underline flex flex-row w-fit gap-2"
                target="_blank"
                href="mailto:lukeculleninc@gmail.com"
              >
                <Mail className="lg:size-4 my-auto"/>
                <div className="my-auto hidden lg:block">lukeculleninc@gmail.com</div>
              </a>
              <a
                className="hover:underline flex flex-row w-fit gap-2"
                target="_blank"
                href="https://github.com/retromonos/"
              >
                <GithubIcon className="lg:size-4 my-auto"/>
                <div className="my-auto hidden lg:block">GitHub</div>
              </a>
              <a
                className="hover:underline flex flex-row w-fit gap-2"
                target="_blank"
                href="https://www.linkedin.com/in/luke-cullen-319701305/"
              >
                <LinkedinIcon className="lg:size-4 my-auto"/>
                <div className="my-auto hidden lg:block">LinkedIn</div>
              </a>
              <a
                className="hover:underline flex flex-row w-fit gap-2"
                target="_blank"
                href="/LukeCullen_Resume_12_26.pdf"
              >
                <FileText className="lg:size-4 my-auto"/>
                <div className="my-auto hidden lg:block">Resume</div>
              </a>
            </div>
            <hr className="border-neutral-500" />
            <div className="text-2xl flex flex-row w-full justify-between">
              <div className="my-auto">LUKE CULLEN_</div>
              <div className="text-neutral-300 text-sm font-mono my-auto">
                © {new Date().getFullYear()} Luke Cullen. All rights reserved.
              </div>
            </div>
          </div>
          <div className="absolute footer-overlay w-full h-full top-0 pointer-events-none z-10" />
        </footer>
        </PageReveal>
      </body>
    </html>
  );
}
