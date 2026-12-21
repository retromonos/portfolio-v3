"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function JobBullets({ bullets, defaultOpen = false }: { bullets: string[]; defaultOpen?: boolean }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const panelId = useId();

    return (
        <div className="flex flex-col gap-0">
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setIsOpen((open) => !open)}
                className="bg-neutral-600 text-white px-4 py-1 flex justify-between cursor-pointer font-shapiro-wide font-bold rounded-t-xl"
            >
                {isOpen ? "SEE LESS" : "SEE MORE"}
                <ChevronDown className={`inline-block transition-transform duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`} />
            </button>
            <div
                id={panelId}
                inert={!isOpen}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
                <div className="min-h-0 overflow-hidden">
                    <div className="bg-white text-black p-4 flex flex-col gap-2">
                        <ul className="list-disc font-shapiro">
                            {bullets.map((bullet, index) => (
                                <li className="ml-4 mb-1" key={index} dangerouslySetInnerHTML={{ __html: bullet }} />
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
