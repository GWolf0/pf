import React from "react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Project } from "@/types/types"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel"
import { portfolioData } from "@/data/data"

type ProjectInfoProps = {
    project: Project | null
    open: boolean
    onOpenChange: (open: boolean) => void
}

function ProjectInfo({ project, open, onOpenChange }: ProjectInfoProps) {
    if (!project) return null

    // Video first, then images
    const media = [...project.media].sort((a, b) =>
        a.endsWith("mp4") ? -1 : 1
    )

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                className="w-full sm:max-w-full p-0"
            >
                <div className="flex h-full flex-col">
                    {/* Header */}
                    <SheetHeader>
                        <SheetTitle>{project.title}</SheetTitle>
                    </SheetHeader>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto overflow-x-hidden px-6 py-8">
                        {/* Media */}
                        <div className="mb-8">
                            <Carousel className="w-full max-w-[300px] md:max-w-6xl mx-auto">

                                <CarouselContent className="h-[480px]">
                                    {media.map((item, index) => (
                                        <CarouselItem key={index}>

                                            <div className="overflow-hidden rounded-xl border h-full flex items-center justify-center bg-black/5">

                                                {item.endsWith("mp4") ? (
                                                    <video
                                                        src={`${portfolioData.mediaRoot}/${item}`}
                                                        controls
                                                        autoPlay
                                                        muted
                                                        loop
                                                        className="w-full h-full object-contain"
                                                    />
                                                ) : (
                                                    <img
                                                        src={`${portfolioData.mediaRoot}/${item}`}
                                                        alt={project.title}
                                                        className="w-full h-full object-contain"
                                                        loading="lazy"
                                                    />
                                                )}

                                            </div>

                                        </CarouselItem>
                                    ))}
                                </CarouselContent>

                                <CarouselPrevious />
                                <CarouselNext />
                            </Carousel>
                        </div>

                        <section className="mx-auto max-w-6xl">
                            {/* Tags */}
                            <div className="mb-6 flex flex-wrap gap-2">
                                {project.tags.map(tag => (
                                    <Badge key={tag} variant="secondary">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>

                            {/* Description */}
                            <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                                {project.content}
                            </p>

                            {/* Links */}
                            <div className="mt-10 flex gap-4 justify-end">
                                {project.github && (
                                    <Button asChild variant="outline">
                                        <a href={project.github} target="_blank" rel="noreferrer">
                                            GitHub
                                        </a>
                                    </Button>
                                )}

                                {project.hosted && (
                                    <Button asChild>
                                        <a href={project.hosted} target="_blank" rel="noreferrer">
                                            Live Demo
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </section>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}

export default ProjectInfo
