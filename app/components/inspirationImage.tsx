"use client";

import Image from "next/image";
import { ArrowLeft, Link, X } from "lucide-react";
import { useRef } from "react";

export default function InspirationImage({
  inspiration,
  imgClass,
  disabled,
}: {
  inspiration: {
    title: string;
    description: string;
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  disabled?: boolean;
  imgClass?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={`See more: ${inspiration.alt}`}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        disabled={disabled}
        className={`overflow-hidden relative hover-outer w-fit h-fit block focus-visible:outline-2 focus-visible:outline-offset-4 ${disabled ? "cursor-help" : "cursor-pointer"}`}
      >
        <Image
          src={inspiration.src}
          alt={inspiration.alt}
          width={inspiration.width ?? 800}
          height={inspiration.height ?? 600}
          className={`hover-project-scale ${imgClass ?? "w-60 h-fit"}`}
        />
        <div className="absolute top-0 left-0 w-full h-full hover-project-overlay">
          <div className="absolute top-0 left-0 w-full h-full bg-plus plus-green opacity-50" />
          <div className={`${disabled ? "items-start flex-col" : "items-end"} absolute bottom-0 left-0 w-full h-full flex p-2`}>
            <p className="text-white font-shapiro-wide font-bold">{inspiration.title}</p>
            {disabled && (
                <p className="text-white font-shapiro text-sm w-full text-left">{inspiration.description}</p>
            )}
          </div>
        </div>
      </button>
      <dialog
        ref={dialogRef}
        aria-label={inspiration.alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        className="fixed inset-0 m-auto min-w-4xl max-w-[95vw] max-h-[95dvh] overflow-visible border-0 bg-transparent p-0 text-white backdrop:bg-black/80"
      >
        <div className="relative flex flex-col">

            <button type="button" onClick={() => dialogRef.current?.close()} className="cursor-pointer absolute top-4 left-0 lg:-left-2 lg:hover:-translate-x-2 transition-all flex flex-row gap-1 font-mono">
                <ArrowLeft className="text-black bg-white p-1 size-8" />
                <div className="bg-white text-black px-3 pr-4 py-1 rounded-r-xl">
                    BACK
                </div>
            </button>
            <Image
                src={inspiration.src}
                alt={inspiration.alt}
                width={inspiration.width ?? 800}
                height={inspiration.height ?? 600}
                className="h-auto max-h-100 w-auto max-w-[90vw] object-contain bg-neutral-700"
            />
            <div className="flex flex-col gap-2 bg-neutral-900">
                <h3 className="font-interference text-white text-3xl px-4 py-2 pb-1.5 bg-lime-700">{inspiration.title}</h3>
                <p className="text-white font-shapiro p-4 mb-4">{inspiration.description}</p>
            </div>
        </div>
      </dialog>
    </>
  );
}
