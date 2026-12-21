import { Mail, GithubIcon, LinkedinIcon, FileText, Globe } from "lucide-react";
import Marquee from "react-fast-marquee";
import HeroRow from "../components/heroRow";
import { jobs } from "../json/experience.json";
import LatticeFrame from "../components/latticeFrame";
import Link from "next/link";

export default function ExperiencePage() {
    return (
        <>
            <section id="title" className="w-full h-80 bg-neutral-900 relative overflow-hidden z-10">
                <div className="hero-overlay h-full pointer-events-none absolute w-full top-0 right-0"></div>
                <div className="max-w-4xl w-full mx-auto h-full flex relative p-2 md:p-0">
                <div className="absolute right-1 bottom-16 flex flex-row">
                    <HeroRow data={[0, 1, 1, 1, 1]}></HeroRow>
                    <HeroRow data={[0, 1, 0, 0, 1]}></HeroRow>
                    <HeroRow data={[1, 1, 1, 1, 1]}></HeroRow>
                    <HeroRow data={[1, 0, 1, 0, 1]}></HeroRow>
                    <HeroRow data={[1, 1, 1, 1, 1]}></HeroRow>
                    <HeroRow data={[0, 1, 0, 0, 1]}></HeroRow>
                    <HeroRow data={[0, 1, 1, 1, 1]}></HeroRow>
                </div>
                <div  className="relative flex flex-col w-fit my-auto z-50 bg-neutral-700 p-2 lg:p-0 lg:bg-transparent mx-auto lg:mx-0">    
                    <h1 className="font-interference h-full text-3xl lg:text-5xl name-stroke bg-neutral-800 text-lime-300 text-center w-full lg:w-fit py-2 pb-1 px-2 lg:px-4 lg:outline-8 match-outline">
                    Experience
                    </h1>
                </div>

                {/* <img src="/HeroEffectA.svg" className="absolute -bottom-24 -right-0 opacity-50 w-100 h-100 object-cover pointer-events-none"></img> */}
                </div>
                <Marquee
                autoFill={true}
                pauseOnHover={true}
                className="h-8 w-full bg-neutral-700 font-mono tracking-wider text-white p-2 z-200 absolute bottom-8 left-0"
                >
                {"//"}
                {
                    jobs.map((job, index) => (
                        <span key={index}>
                            {job.name.toUpperCase()}..
                        </span>
                    ))
                }
                </Marquee>
            </section>
            <section id="jobs" className="w-full max-w-4xl mx-auto flex flex-col gap-16 mt-8 mb-12 px-4 lg:px-0">
                {jobs.map((job, index) => (
                    <article key={index} className="flex flex-col text-black gap-6">
                        <div className="flex flex-col md:flex-row gap-2 w-full">
                            <div className="flex flex-col md:flex-row gap-2">
                                <LatticeFrame variant={2} className="w-fit">
                                    <h2 className="font-interference text-xl bg-lime-800 text-white px-3 py-1 pt-1.5">{job.name}</h2>
                                </LatticeFrame>
                                <h2 className="font-shapiro-wide font-bold text-lg align-middle bg-neutral-600 text-white rounded-r-xl pr-4 px-3 py-1 pt-1.5">{job.title}</h2>
                            </div>

                            <div className="ml-auto mt-auto flex flex-row gap-1">
                                <p className="mt-auto ml-auto h-full bg-white rounded-l-xl font-mono px-3 py-1">{job.time}</p>
                                <Link target="_blank" href={job.links[0]} className="bg-white text-black p-1 flex hover:scale-110 transition-transform">
                                    <Globe className="my-auto"/>
                                </Link>
                            </div>
                        </div>
                        {
                        job.description && (
                        <div className="flex flex-col md:flex-row gap-8 w-full">
                            {job.logo && (
                            // <LatticeFrame variant={2} className="my-auto shrink-0">
                                <img src={job.logo} alt={job.name} className="w-28 object-cover"/>
                            // </LatticeFrame>
                            )}
                            <LatticeFrame variant={3} className="my-auto">
                                <div className="bg-white text-black p-4 flex flex-col gap-2">
                                    <h3 className="font-shapiro" dangerouslySetInnerHTML={{ __html: job.description }}></h3>
                                </div>
                            </LatticeFrame>
                        </div>
                        )}
                        <LatticeFrame variant={3}>
                            <div className="bg-white text-black p-4 flex flex-col gap-2">
                                <ul className="list-disc font-shapiro">
                                    {job.bullets.map((v, rIndex) => (
                                        <li className="ml-4 mb-1" key={rIndex} dangerouslySetInnerHTML={{ __html: v }}></li>
                                    ))}
                                </ul>
                            </div>
                        </LatticeFrame>
                    </article>
                ))}
            </section>
        </>
    );
}
