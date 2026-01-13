import type { PortfolioData } from "@/types/types";

export const portfolioData: PortfolioData = {
    mediaRoot: "/media/projects",
    projects: [
        {
            id: 1,
            title: "The Project Title",
            content: "The content.",
            media: [
                "test.jpg",
                "test.jpg",
            ],
            tags: ["tag1", "tag2", "tag3"],
            github: "#",
            hosted: "#",
            featured: true
        },
        {
            id: 2,
            title: "The Project Title",
            content: "The content.",
            media: [
                "test.jpg",
                "test.jpg",
            ],
            tags: ["tag1", "tag2", "tag3"],
            github: "#",
            hosted: "#",
            featured: true
        },
        {
            id: 3,
            title: "The Project Title",
            content: "The content.",
            media: [
                "test.jpg",
                "test.jpg",
            ],
            tags: ["tag1", "tag2", "tag3"],
            github: "#",
            hosted: "#",
        }
    ],
    socialLinks: {
        github: "",
        email: ""
    }
};