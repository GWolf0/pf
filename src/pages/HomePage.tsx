import { useState } from "react"
import { portfolioData } from "../data/data"
import type { Project } from "../types/types"
import { Button } from "../components/ui/button"
import ProjectCard from "@/components/ProjectCard"
import { Separator } from "@/components/ui/separator"
import ProjectInfo from "@/components/ProjectInfo"


export default function HomePage() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    const projects = portfolioData.projects;

    function scrollTo(id: string) {
        const target = document.getElementById(id);
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    function toggleTheme() {
        if (document.documentElement.classList.contains("dark"))
            document.documentElement.classList.remove("dark");
        else
            document.documentElement.classList.add("dark");
    }

    return (
        <div className="relative w-full min-h-screen bg-linear-to-b from-muted to-background text-foreground">
            {/* // BG */}
            <div className="fixed inset-0 w-full h-screen">
                <div
                    className="absolute rounded-full bg-accent/50 shadow-accent/50 shadow-2xl -translate-x-1/2"
                    style={{ width: "480px", height: "480px", left: "50%", top: "-30%" }}></div>
            </div>

            {/* // Over BG */}
            <div className="absolute left-0 top-0 w-full min-h-screen">
                {/* Header */}
                <header className="sticky top-0 z-50 border-b backdrop-blur">
                    {/* <nav className="mx-auto flex items-center justify-center px-6 py-4">
                        <div className="flex gap-6 text-sm">
                            <Button asChild className="px-12 rounded-full" onClick={() => scrollTo("about")}>
                                About
                            </Button>
                            <Button asChild className="px-12 rounded-full" onClick={() => scrollTo("projects")}>
                                Projects
                            </Button>
                        </div>
                    </nav> */}
                </header>

                {/* Hero */}
                <InnerContainer>
                    <section id="about" className="h-screen flex flex-col px-4 gap-8 items-center justify-center py-30 bg-liear-to-b from-muted to-background">
                        <h2 className="text-4xl text-center mt-auto">
                            Mohcine AMANZOUL
                        </h2>

                        <h1 className="mb-6 text-4xl md:text-5xl font-bold text-center">
                            Fullstack Web Developer
                        </h1>

                        <p className="font-light tracking-widest text-lg md:text-2xl text-center opacity-80">
                            Based in Morocco, a full-stack developer passionate about programming from a young age.
                            Building modern, scalable applications with React, Next.js, and Laravel.
                            {/* currently focused on React, Next.js, and Laravel. */}
                            {/* I build clean web applications and focused game experiences using
                        modern tools. */}
                        </p>

                        <div className="flex gap-4 items-center">
                            <Button size={"icon"} className="rounded-full" asChild>
                                <a href={portfolioData.socialLinks.github} target="_blank">
                                    <i className="bi-github"></i>
                                </a>
                            </Button>
                            <Button size={"icon"} className="rounded-full" asChild>
                                <a href={portfolioData.socialLinks.email} target="_blank">
                                    <i className="bi-envelope"></i>
                                </a>
                            </Button>
                        </div>

                        <div className="flex items-center justify-center mt-auto">
                            <Button className="px-20 py-8 rounded-full text-lg tracking-widest shadow-accent shadow-md cursor-pointer" size={"lg"}
                                onClick={() => scrollTo("projects")}
                            >
                                Projects
                                <i className="bi bi-caret-down-fill mr-4"></i>
                            </Button>
                        </div>

                        {/* <div className="flex items-center justify-center gap-4 md:gap-8 mt-10">
                        {
                            ["react_logo.png", "next_logo.png", "laravel_logo.png"].map((l, i) => (
                                <img key={i} src={`/media/logos/${l}`} width={128} className="rounded-full" />
                            ))
                        }
                    </div> */}
                    </section>
                </InnerContainer>

                <Separator />

                {/* Projects */}
                <InnerContainer>
                    <section id="projects" className="py-20">
                        <h2 className="mb-12 text-2xl font-semibold text-center tracking-widest flex items-center gap-4">
                            <i className="bi bi-circle-fill text-accent/80 text-xs"></i>
                            Projects ({projects.length})
                            {/* <i className="bi bi-circle-fill text-accent text-sm"></i> */}
                        </h2>

                        <div className="flex flex-col gap-16">
                            {projects.map((project, index) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                    align={index % 2 === 0 ? "left" : "right"}
                                    onClick={() => setSelectedProject(project)}
                                />
                            ))}
                        </div>
                    </section>
                </InnerContainer>

                <InnerContainer classes="py-10 justify-center items-center">
                    <Button variant={"outline"} onClick={() => scrollTo("about")} className="w-fit px-10 py-4">
                        Go Up
                        <i className="bi bi-arrow-up-circle mr-4"></i>
                    </Button>
                </InnerContainer>

                {/* Footer */}
                <footer className="border-t px-4 md:px-8 py-6 text-center text-sm bg-muted text-muted-foreground flex items-center justify-between">
                    <Button variant={"link"} className="text-muted-foreground text-sm font-normal px-0" onClick={toggleTheme}>
                        Toggle Theme
                    </Button>

                    <p>
                        © {new Date().getFullYear()} — Personal Portfolio
                    </p>
                </footer>

                {/* ProjectInfo backdrop */}
                {selectedProject && (
                    <div className="fixed inset-0 z-50 bg-black/40">

                    </div>
                )}
                <ProjectInfo
                    project={selectedProject}
                    open={!!selectedProject}
                    onOpenChange={(open) => !open && setSelectedProject(null)}
                />
            </div>
        </div>
    )
}

function InnerContainer({ children, classes }: {
    children: React.ReactNode, classes?: string,
}) {
    return (
        <div className={`max-w-6xl mx-auto flex flex-col gap-8 px-4 ${classes}`}>
            {children}
        </div>
    )
}