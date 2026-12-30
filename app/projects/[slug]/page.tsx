"use client"
import { redirect, useParams } from 'next/navigation'
import { projects } from '../../json/projects.json'
import { slugify } from '../../../lib/utils'
import Marquee from 'react-fast-marquee'
import Link from 'next/link'
import { ArrowLeft, Globe, Trophy } from 'lucide-react'

import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

export default function ProjectTemplate() {
    const { slug } = useParams()

    const project = projects.find(p => slugify(p.name) === slug)

    if(!project) {
        redirect('/projects')
    }

    return (
        <div className="bg-plus plus-purple">
            <div aria-hidden="true" className="project-opening-overlay bg-neutral-900 flex py-32 font-interference">
                <div className="absolute inset-0 bg-plus plus-purple project-opening-opacity"></div>
                {/* <div className="absolute inset-0 hero-overlay2 project-opening-opacity"></div> */}
                <div className="absolute bg-purple-700 top-0 left-0 p-4 text-lg">
                    ▣▦ <span className='hidden sm:inline'>CONNECTING..</span>
                </div>
                <div className="absolute bg-purple-700 bottom-0 left-0 p-4 text-lg">
                    ▣▦ <span className='hidden sm:inline'>CONNECTING..</span>
                </div>
                <div className="absolute bg-purple-700 top-0 right-0 p-4 text-lg">
                    <span className='hidden sm:inline'>CONNECTING..</span> ▦▣
                </div>
                <div className="absolute bg-purple-700 bottom-0 right-0 p-4 text-lg">
                    <span className='hidden sm:inline'>CONNECTING..</span> ▦▣
                </div>
                <div className="m-auto min-w-fit py-2 px-8 bg-purple-700 flex project-opening-link project-opening-opacity">
                    <div className="text-2xl sm:text-5xl text-black pt-1 sm:py-1 sm:pt-3 px-0 sm:px-4 m-auto">LINK_RDY</div>
                </div>
            </div>
            {/* <img src={project.images[1]} alt={project.name} className="max-w-4xl w-full h-auto mx-auto"/> */}
            <header className="max-w-4xl mx-auto p-4 lg:p-8 py-8 bg-purple-950 relative min-h-80 flex flex-col justify-end">
                <div className="absolute hero-overlay w-full h-full top-0 left-0"></div>
                <div className="relative flex flex-row gap-2 mb-2">
                    <Link target="_blank" href={project.link} aria-label={`Visit ${project.name} website`} className="text-white size-4 inline-flex hover:scale-110 transition-transform">
                        <Globe className="my-auto"/>
                    </Link>
                    <p className="text-white my-auto font-mono">{project.time}</p>
                </div>
                <h1 className="text-4xl mb-8 relative text-white font-interference">
                    {project.name}
                </h1>
                <Link href="/projects" className="absolute top-4 left-0 lg:-left-2 lg:hover:-translate-x-2 transition-all flex flex-row gap-1 font-mono">
                    <ArrowLeft className="text-black bg-white p-1 size-8" />
                    <div className="bg-white text-black px-3 pr-4 py-1 rounded-r-xl">
                        BACK
                    </div>
                </Link>
                <div className="absolute bottom-0 left-0 w-full h-8">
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
            </header>
            <main className="max-w-4xl mx-auto bg-neutral-800 min-h-[calc(100vh-500px)] font-shapiro text-white p-4 lg:p-8 py-8 relative">
                {
                    project.prize && project.prize.length > 0 && (
                        <div className="flex flex-row gap-1 flex-wrap shrink-0 mb-6">
                            <p className="text-black rounded-l-xl p-1 pl-1.5 pr-1 bg-white font-shapiro-wide flex flex-row gap-1 w-fit">
                                <Trophy className="my-auto size-4"/>
                            </p>
                            {
                                project.prize.map((prize, index) => (
                                    <p key={index} className="text-black p-1 pl-1.5 pr-2 bg-white font-mono flex flex-row gap-1 w-fit">
                                        <span className="mt-px">{prize}</span>
                                    </p>
                                ))
                            }
                        </div>
                    )
                }
                <p className="mb-8">
                    {project.description}
                </p>
                <div className="bg-neutral-900 rounded-xl mb-4">
                    <h2 className="font-bold font-shapiro-wide bg-neutral-600 rounded-t-xl px-4 py-1">
                        {`GALLERY (${project.images.length})`}
                    </h2>
                    <Carousel
                    additionalTransfrom={0}
                    arrows
                    autoPlaySpeed={3000}
                    centerMode={false}
                    className="bg-neutral-950 hero-overlay2 rounded-b-xl py-8"
                    containerClass="carousel-container"
                    dotListClass=""
                    draggable
                    focusOnSelect={false}
                    infinite
                    itemClass="my-auto select-none"
                    keyBoardControl
                    minimumTouchDrag={80}
                    renderButtonGroupOutside={false}
                    renderDotsOutside={false}
                    responsive={{
                        desktop: {
                            breakpoint: {
                                max: 3000,
                                min: 1024
                            },
                            items: 2,
                            partialVisibilityGutter: 40
                        },
                        mobile: {
                            breakpoint: {
                                max: 640,
                                min: 0
                            },
                            items: 1,
                            partialVisibilityGutter: 30
                        },
                        tablet: {
                            breakpoint: {
                                max: 1024,
                                min: 640
                            },
                            items: 2,
                            partialVisibilityGutter: 30
                        }
                    }}
                    showDots={false}
                    sliderClass=""
                    slidesToSlide={1}
                    swipeable
                    >
                        {project.images.map((image, index) => (
                            <img key={index} src={image} alt={`${project.name} screenshot ${index + 1}`} className="w-full h-60 object-contain"/>
                        ))}
                    </Carousel>
                </div>
                
                
            </main>
        </div>
    )
}
