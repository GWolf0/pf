import type { Project } from "@/types/types"
import { Card, CardContent } from "./ui/card"
import { portfolioData } from "@/data/data"

type ProjectCardProps = {
    project: Project,
    align: "left" | "right" | "center",
    onClick: () => void,
}

export default function ProjectCard({ project, align, onClick }: ProjectCardProps) {
    const firstMedia = project.media[0].endsWith("mp4") ? project.media[1] : project.media[0];

    return (
        <Card
            className={[
                "cursor-pointer transition-transform hover:scale-[1.02]",
                "w-full max-w-3xl",
                align === "left" && "self-start",
                align === "right" && "self-end",
                align === "center" && "mx-auto",
                project.featured && "border-b-2 border-b-accent/50"
            ].join(" ")}
            onClick={onClick}
        >
            <CardContent>
                {firstMedia && !firstMedia.endsWith("mp4") && (
                    <img
                        src={`./${portfolioData.mediaRoot}/${firstMedia}`}
                        alt={project.title}
                        className="h-56 w-full object-cover rounded-lg"
                    />
                )}

                <div className="space-y-4 py-4">
                    <h3 className="text-lg font-semibold">{project.title}</h3>

                    <p className="text-sm line-clamp-3">
                        {project.content}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {project.featured &&
                            <span
                                className="rounded-full border border-accent px-3 py-1 text-xs font-semibold bg-muted text-muted-foreground"
                            >
                                featured
                            </span>
                        }
                        {project.tags.map(tag => (
                            <span
                                key={tag}
                                className="rounded-full border px-3 py-1 text-xs font-semibold bg-muted text-muted-foreground"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}