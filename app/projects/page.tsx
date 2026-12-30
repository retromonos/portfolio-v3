import { Globe, Star, Trophy } from "lucide-react";
import Marquee from "react-fast-marquee";
import HeroRow from "../components/heroRow";
import { projects } from "../json/projects.json";
import Link from "next/link";
import { slugify } from "@/lib/utils";
import PageReveal from "../components/pageReveal";

export default function ProjectsPage() {
    return (
        <>
            <section id="title" className="w-full h-80 bg-neutral-900 relative overflow-hidden z-10">
                <div className="hero-overlay3 h-full pointer-events-none absolute w-full top-0 right-0"></div>
                <div className="max-w-4xl w-full mx-auto h-full flex relative p-2 md:p-0">
                    <div className="absolute right-1 bottom-16 flex flex-row">
                        <HeroRow data={[2, 0, 2, 0]}></HeroRow>
                        <HeroRow data={[2, 0, 2, 0]}></HeroRow>
                        <HeroRow data={[0, 2, 0, 0]}></HeroRow>
                        <HeroRow data={[0, 2, 0, 0]}></HeroRow>
                        <HeroRow data={[0, 0, 2, 0]}></HeroRow>
                        <HeroRow data={[0, 0, 2, 0]}></HeroRow>
                        <HeroRow data={[0, 2, 0, 2]}></HeroRow>
                        <HeroRow data={[0, 2, 0, 2]}></HeroRow>
                    </div>

                    <h1 className="relative font-interference text-purple-300 text-3xl sm:text-5xl bg-transparent my-auto mx-auto sm:mx-4 lg:mx-0">
                        Projects
                    </h1>
                </div>
                <Marquee
                autoFill={true}
                pauseOnHover={true}
                className="h-8 w-full bg-neutral-600 font-mono tracking-wider text-white p-2 z-200 absolute bottom-8 left-0"
                >
                {"//"}
                {
                    projects.map((project, index) => (
                        <span key={index}>
                            {project.name.toUpperCase()}..
                        </span>
                    ))
                }
                </Marquee>
            </section>
            <PageReveal>
                <main id="projects" className="w-full max-w-4xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-4 mt-8 mb-12 px-4 lg:px-0">
                    {projects.map((project, index) => (
                        <article key={index} className="flex flex-col relative justify-start mb-8">
                            <div className="flex flex-row-reverse sm:flex-row gap-1 h-8 mb-2">
                                <div className="flex flex-row gap-1 mr-auto">
                                    <h2 className="text-white text-xl px-2 py-1 bg-purple-700 font-interference">{project.name}</h2>
                                    {
                                    project.prize && project.prize.length > 0 && (
                                    <p className="text-white rounded-r-xl p-1 pl-1.5 pr-2 bg-purple-700 font-shapiro-wide flex flex-row gap-1">
                                        <Trophy className="my-auto size-4"/>
                                        <span className="mt-px">{project.prize.length}</span>
                                    </p>
                                    )}
                                </div>
                                <p className="hidden sm:block h-full bg-white rounded-l-xl font-mono px-3 py-1">{project.time}</p>
                                <Link target="_blank" href={project.link} aria-label={`Visit ${project.name} website`} className="bg-white text-black p-1 flex hover:scale-110 transition-transform">
                                    <Globe className="my-auto"/>
                                </Link>
                            </div>
                            <Link href={`/projects/${slugify(project.name)}`} aria-label={`View ${project.name} details`} className="hover-outer">
                                <div className="relative w-full h-64 bg-neutral-600 overflow-hidden">
                                    <img src={project.images[1]} alt={project.name} className="absolute w-full h-64 object-cover hover-project-scale bg-neutral-600"/>
                                    <div className="hover-project-overlay absolute inset-0">
                                        <div className="absolute bg-plus plus-purple opacity-50 w-full h-full"></div>
                                        <span className="top-2 left-2 font-shapiro-wide font-bold text-white absolute z-10" aria-hidden="true">SEE MORE</span>
                                    </div>
                                    <div className="relative w-full flex flex-col justify-between">  
                                        <div className="relative flex flex-row w-full h-56 justify-end items-end">
                                            <h2 className="font-shapiro-wide w-fit h-fit font-bold align-middle bg-neutral-600 text-white rounded-tl-xl pl-4 px-3 py-1 pt-1.5">{project.role}</h2>
                                        </div>
                                        <Marquee
                                        autoFill={true}
                                        direction="right"
                                        pauseOnHover={true}
                                        className="h-8 w-full bg-purple-700 font-mono tracking-wider text-white overflow-hidden"
                                        >
                                            <span className="py-2">
                                                {`..//${project.tools.join("..").toUpperCase()}`}
                                            </span>
                                        </Marquee>
                                    </div>
                                </div>
                                <div className="mt-2 w-full p-4 rounded-b-xl bg-purple-700">
                                    <p className="text-white font-shapiro">{project.description}</p>
                                </div>
                            </Link>
                        </article>
                    ))}
                </main>
            </PageReveal>
        </>
    );
}
