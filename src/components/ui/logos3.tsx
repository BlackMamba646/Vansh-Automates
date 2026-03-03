"use client";

import AutoScroll from "embla-carousel-auto-scroll";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import { ReactNode } from "react";
import {
    Aperture,
    Triangle,
    Layers,
    Hexagon,
    Command,
    Component,
    Infinity as InfinityIcon,
    Dribbble
} from "lucide-react";

interface Logo {
    id: string;
    description: string;
    icon: ReactNode;
    className?: string;
}

interface Logos3Props {
    heading?: string;
    logos?: Logo[];
    className?: string;
}

const Logos3 = ({
    heading = "Trusted by modern enterprises",
    logos = [
        {
            id: "logo-1",
            description: "Aperture AI",
            icon: <Aperture className="h-8 w-auto text-neutral-400 group-hover:text-white transition-colors" strokeWidth={1.5} />,
        },
        {
            id: "logo-2",
            description: "Triangle Core",
            icon: <Triangle className="h-8 w-auto text-neutral-400 group-hover:text-white transition-colors" strokeWidth={1.5} />,
        },
        {
            id: "logo-3",
            description: "Layers Systems",
            icon: <Layers className="h-8 w-auto text-neutral-400 group-hover:text-white transition-colors" strokeWidth={1.5} />,
        },
        {
            id: "logo-4",
            description: "Hexagon Data",
            icon: <Hexagon className="h-8 w-auto text-neutral-400 group-hover:text-white transition-colors" strokeWidth={1.5} />,
        },
        {
            id: "logo-5",
            description: "Command API",
            icon: <Command className="h-8 w-auto text-neutral-400 group-hover:text-white transition-colors" strokeWidth={1.5} />,
        },
        {
            id: "logo-6",
            description: "Component Logic",
            icon: <Component className="h-8 w-auto text-neutral-400 group-hover:text-white transition-colors" strokeWidth={1.5} />,
        },
        {
            id: "logo-7",
            description: "Infinity Scale",
            icon: <InfinityIcon className="h-8 w-auto text-neutral-400 group-hover:text-white transition-colors" strokeWidth={1.5} />,
        },
        {
            id: "logo-8",
            description: "Dribbble Studios",
            icon: <Dribbble className="h-8 w-auto text-neutral-400 group-hover:text-white transition-colors" strokeWidth={1.5} />,
        },
    ],
    className
}: Logos3Props) => {
    return (
        <section className={`py-24 border-t border-white/5 bg-black/50 backdrop-blur-sm ${className || ''}`}>
            <div className="container mx-auto px-4 flex flex-col items-center text-center">
                <h2 className="mb-12 text-sm font-semibold tracking-widest text-neutral-500 uppercase">
                    {heading}
                </h2>
            </div>
            <div className="pt-4 items-center">
                <div className="relative mx-auto flex items-center justify-center max-w-[100vw] overflow-hidden bg-black">
                    <Carousel
                        opts={{ loop: true }}
                        plugins={[AutoScroll({ playOnInit: true, speed: 1.5 })]}
                        className="w-full"
                    >
                        <CarouselContent className="ml-0 w-full flex items-center">
                            {logos.map((logo) => (
                                <CarouselItem
                                    key={logo.id}
                                    className="flex basis-1/3 justify-center sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                                >
                                    <div className="mx-8 flex shrink-0 items-center justify-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer group gap-3">
                                        {logo.icon}
                                        <span className="text-neutral-300 font-semibold group-hover:text-white transition-colors text-lg tracking-tight hidden md:block">
                                            {logo.description}
                                        </span>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none"></div>
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none"></div>
                </div>
            </div>
        </section>
    );
};

export { Logos3 };
