import { useState } from "react"
import { portfolioData } from "../data/data"
import type { Project } from "../types/types"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ProjectCard from "@/components/ProjectCard"
import { Separator } from "@/components/ui/separator"
import { GithubIcon } from "lucide-react"
import ProjectInfo from "@/components/ProjectInfo"


export default function HomePage() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    const featuredProjects = portfolioData.projects.filter(p => p.featured)
    const otherProjects = portfolioData.projects.filter(p => !p.featured)

    return (
        <div className="w-full min-h-screen bg-linear-to-br from-background via-muted to-background text-foreground">
            {/* Header */}
            <header className="sticky top-0 z-50 border-b backdrop-blur">
                <nav className="mx-auto flex items-center justify-center px-6 py-4">
                    <div className="flex gap-6 text-sm">
                        <Button asChild className="px-12 rounded-full">
                            <a href="#projects">Projects</a>
                        </Button>
                        <Button asChild className="px-12 rounded-full">
                            <a href="#contact">Contact</a>
                        </Button>
                    </div>
                </nav>
            </header>

            <div className="max-w-6xl mx-auto flex flex-col gap-8 px-4">
                {/* Hero */}
                <section
                    className="relative overflow-hidden px-6 py-50 rounded-2xl mt-8 flex flex-col gap-8 items-center justify-center bg-linear-to-br from-accent via-foreground to-foreground text-background">

                    {/* // some shapes */}
                    <div className="rounded-full bg-accent/50 absolute" style={{ left: "-10%", top: "-10%", width: "256px", height: "256px" }}></div>
                    {/* <div className="rounded-full bg-accent/50 absolute" style={{ left: "90%", top: "80%", width: "256px", height: "256px" }}></div> */}

                    <h1 className="mb-6 text-4xl md:text-5xl font-bold text-center text-shadow-md text-shadow-accent">
                        Fullstack Developer & Indie Game Dev
                    </h1>
                    <p className="max-w-xl font-light text-muted tracking-widest text-lg md:text-2xl text-center opacity-80">
                        I build clean web applications and focused game experiences using
                        modern tools.
                    </p>

                    {/* <div className="flex items-center justify-center gap-4 md:gap-8 mt-10">
                        {
                            ["react_logo.png", "next_logo.png", "laravel_logo.png"].map((l, i) => (
                                <img key={i} src={`/media/logos/${l}`} width={128} className="rounded-full" />
                            ))
                        }
                    </div> */}
                </section>

                <Separator />

                {/* Featured Projects */}
                <section id="projects" className="py-20">
                    <h2 className="mb-12 text-2xl font-semibold text-center">Featured Projects</h2>

                    <div className="flex flex-col gap-16">
                        {featuredProjects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                align={index % 2 === 0 ? "left" : "right"}
                                onClick={() => setSelectedProject(project)}
                            />
                        ))}
                    </div>
                </section>

                <Separator />

                {/* Other Projects */}
                <section className="py-20">
                    <h2 className="mb-12 text-2xl font-semibold text-center">Other Projects</h2>

                    <div className="grid gap-12 md:grid-cols-2">
                        {otherProjects.map(project => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                align="center"
                                onClick={() => setSelectedProject(project)}
                            />
                        ))}
                    </div>
                </section>

                <Separator />

                {/* Contact */}
                <section id="contact" className="py-20">
                    <h2 className="mb-6 text-2xl font-semibold text-center">Contact</h2>
                    <div className="flex gap-6 text-sm items-center justify-center rounded-lg bg-muted p-10 border">
                        <Button asChild>
                            <a href={portfolioData.socialLinks.github}>
                                <i className="bi bi-github mr-2"></i>
                                GitHub
                            </a>
                        </Button>
                        <Button asChild>
                            <a href={portfolioData.socialLinks.email}>
                                <i className="bi bi-envelope-at mr-2"></i>
                                Email
                            </a>
                        </Button>
                    </div>
                </section>
            </div>

            {/* Footer */}
            <footer className="border-t py-6 text-center text-sm bg-muted text-muted-foreground">
                © {new Date().getFullYear()} — Personal Portfolio
            </footer>

            {/* ProjectInfo placeholder */}
            {selectedProject && (
                <div className="fixed inset-0 z-50 bg-black/40">
                    <ProjectInfo
                        project={selectedProject}
                        open={!!selectedProject}
                        onOpenChange={(open) => !open && setSelectedProject(null)}
                    />
                </div>
            )}
        </div>
    )
}
