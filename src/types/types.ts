
export type Project = {
    id: number;
    title: string;
    content: string;
    media: string[];
    tags: string[];
    github?: string;
    hosted?: string;
    featured?: boolean;
    year?: number;
};

export type PortfolioData  = {
    mediaRoot: string,
    projects: Project[],
    socialLinks: {
        github: string,
        email: string,
    }
}