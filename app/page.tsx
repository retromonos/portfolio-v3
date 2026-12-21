import type { Metadata } from "next";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import BlockHeader from "./components/header";
import { projects } from "./json/projects.json";
import { jobs } from "./json/experience.json";
import {
  Briefcase,
  FileText,
  GithubIcon,
  Globe,
  HomeIcon,
  ImageIcon,
  LinkedinIcon,
  Mail,
  Map,
  Wrench,
} from "lucide-react";
import GalleryModal from "./components/gallerymodal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import HeroRow from "./components/heroRow";
import LatticeFrame from "./components/latticeFrame";
import HeroSquare from "./components/heroSquare";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center test main-overlay relative stop-animations">
      {/* <div className="fixed main-overlay w-[100vw] h-[100vh] z-5 top-0 pointer-events-none"></div> */}
      <section id="home" className="w-full h-80 bg-neutral-900 relative overflow-hidden z-10">
        <div className="hero-overlay h-full pointer-events-none absolute w-full top-0 right-0"></div>
        <div className="max-w-4xl w-full mx-auto h-full flex relative p-2 md:p-0">
          <div className="absolute right-1 bottom-16 flex flex-row">
            <HeroRow data={[0, 2, 2, 2, 0]}></HeroRow>
            <HeroRow data={[2, 1, 1, 1, 2]}></HeroRow>
            <HeroRow data={[2, 2, 1, 2, 2]}></HeroRow>
            <HeroRow data={[2, 1, 1, 1, 2]}></HeroRow>
            <HeroRow data={[2, 2, 2, 2, 2]}></HeroRow>
            <HeroRow data={[2, 1, 1, 1, 2]}></HeroRow>
            <HeroRow data={[0, 2, 2, 2, 0]}></HeroRow>
          </div>
          <div  className="relative rounded-br-xl flex flex-col w-fit my-auto z-50 rounded-tl-xl bg-neutral-700 p-2 lg:p-0 lg:bg-transparent mx-auto lg:mx-0">
            
            <div className="w-fit rounded-tl-xl max-w-full z-20 h-fit mb-2 flex flex-row justify-center flex-wrap gap-1 overflow-hidden font-mono lg:outline-8 match-bg match-outline">
              <div className="bg-neutral-800 tracking-wider text-purple-300 p-2 w-fit">
                CONTACT ME
              </div>
              <a
                className="hover:underline p-2 bg-neutral-900 transition-colors duration-200 border-4 border-transparent hover:border-purple-900 hover:bg-purple-950 flex relative"
                target="_blank"
                href="mailto:lukeculleninc@gmail.com"
                aria-label="Link to Email: lukeculleninc@gmail.com"
              >
                <div className="w-full h-full absolute top-0 left-0 button-overlay"></div>
                <Mail className="size-4 my-auto text-purple-300"/>
              </a>
              <a
                className="hover:underline p-2 bg-neutral-900 transition-colors duration-200 border-4 border-transparent hover:border-purple-900 hover:bg-purple-950 flex relative"
                target="_blank"
                href="https://github.com/retromonos/"
                aria-label="Link to GitHub"
              >
                <div className="w-full h-full absolute top-0 left-0 button-overlay"></div>
                <GithubIcon className="size-4 my-auto text-purple-300"/>
              </a>
              <a
                className="hover:underline p-2 bg-neutral-900 transition-colors duration-200 border-4 border-transparent hover:border-purple-900 hover:bg-purple-950 flex relative"
                target="_blank"
                href="https://www.linkedin.com/in/luke-cullen-319701305/"
                aria-label="Link to LinkedIn"
              >
                <div className="w-full h-full absolute top-0 left-0 button-overlay"></div>
                <LinkedinIcon className="size-4 my-auto text-purple-300"/>
              </a>
              <a
                className="hover:underline p-2 bg-neutral-900 transition-colors duration-200 border-4 border-transparent hover:border-purple-900 hover:bg-purple-950 flex relative"
                target="_blank"
                href="/LukeCullen_Resume_12_26.pdf"
                aria-label="Link to Resume"
              >
                <div className="w-full h-full absolute top-0 left-0 button-overlay"></div>
                <FileText className="size-4 my-auto text-purple-300"/>
              </a>
              
            </div>
            <h1 className="font-interference h-full text-3xl lg:text-5xl name-stroke bg-neutral-800 text-lime-300 text-center w-full lg:w-fit py-2 pb-1 px-2 lg:px-4 lg:outline-8 match-outline rounded-br-xl">
              Luke Cullen
            </h1>
          </div>
          {/* <img src="/HeroEffectA.svg" className="absolute -bottom-24 -right-0 opacity-50 w-100 h-100 object-cover pointer-events-none"></img> */}
        </div>
        <Marquee
          autoFill={true}
          pauseOnHover={true}
          className="h-8 w-full bg-neutral-700 font-mono tracking-wider text-white p-2 z-200 absolute bottom-8 left-0"
        >
          ASSERT//&nbsp;SOFTWARE_ENGINEER..FULLSTACK_DEVELOPER..FRONT_END_DESIGNER::::
        </Marquee>
      </section>
      <main
        className="relative pb-16 lg:pb-32 flex text-neutral-800 w-full max-w-4xl
        flex-col bg-transparent"
      >
        <section id="home" className="w-full h-fit flex flex-col gap-8 pt-16 px-8 lg:px-0">
          <div className="flex flex-col sm:flex-row gap-10 font-shapiro">
            <LatticeFrame className="w-fit h-fit mx-auto shrink-0">
              <Image
                src="/Portrait3.webp"
                alt="Profile"
                className="w-60 object-cover"
                width={320}
                height={320}
              />
            </LatticeFrame>
            <div className="flex flex-col grow gap-2">
              <div className="flex flex-row gap-2 mb-4">
                <LatticeFrame variant={2}>
                  <div className="font-interference text-3xl bg-white p-4 pb-3 pr-2.5">Hello!</div>
                </LatticeFrame>
              </div>

              <LatticeFrame variant={3} className="w-full mb-auto">
                <div className="flex flex-col gap-2 bg-white w-full text-black p-6 px-4">
                  <p className="font-shapiro">I&apos;m <b>Luke Cullen</b>, a software and design engineer currently working at UCF&apos;s Center for Distributed Learning.</p>
                </div>
              </LatticeFrame>

              <div className="flex flex-col gap-0 mt-4">
                <div className="flex flex-col lg:flex-row gap-0 w-full">
                  <Link href="/experience" className="hover-outer hover:bg-lime-900 cursor-pointer relative overflow-hidden w-full font-shapiro text-lg bg-lime-950 border-lime-800 border-8 h-fit p-2 text-white">
                    <div className="hover-scale absolute w-full h-full top-0 left-0 hero-overlay"/>
                    <p className="relative z-10 font-mono text-left w-full flex">
                      See my experience!
                      <svg xmlns="http://www.w3.org/2000/svg" className="inline-flex ml-auto my-auto -scale-x-100" aria-hidden viewBox="0 0 24 24" height="28px" width="28px" fill="currentColor"><path d="M17.6,18L8,8.4V17H6V5H18V7H9.4L19,16.6L17.6,18Z"/></svg>
                    </p>
                  </Link>
                  <Link href="/projects" className="hover-outer hover:bg-purple-900 cursor-pointer relative overflow-hidden w-full font-shapiro text-lg bg-purple-950 border-purple-800 border-8 h-fit p-2 text-white">
                    <div className="hover-scale absolute w-full h-full top-0 left-0 hero-overlay2"/>
                    <p className="relative z-10 font-mono text-left w-full flex">
                      See my projects!
                      <svg xmlns="http://www.w3.org/2000/svg" className="inline-flex ml-auto my-auto -scale-x-100" aria-hidden viewBox="0 0 24 24" height="28px" width="28px" fill="currentColor"><path d="M17.6,18L8,8.4V17H6V5H18V7H9.4L19,16.6L17.6,18Z"/></svg>
                    </p>
                  </Link>
                </div>
                <div className="flex flex-col gap-2 bg-neutral-600 text-white rounded-b-xl p-1 px-4">
                  <p className="font-shapiro-wide font-bold">QUICK LINKS</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
