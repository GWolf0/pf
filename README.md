# PF — Portfolio SPA

A single-page portfolio application built with React (Vite + TypeScript).
The design focuses on minimalism and elegance, using a black & white color scheme with subtle royal blue accents.

The site is fully static and hosted on GitHub Pages.

## Tech Stack
- React (Vite)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion (for animations)

## Application Structure
The application is a Single Page Application (SPA).
All content is displayed on the home page, with interactive components used instead of traditional page navigation.

## Page Sections
- Header
    - Sticky header
    - Navigation links scrolling to main sections
- Hero
    - Short introduction
    - Call-to-action buttons
- Featured Projects
    - Highlighted projects with detailed presentation
- Other / Older Projects
    - Additional projects with lighter emphasis
- Contact
    - Links to email and social platforms
- Footer
    - Minimal footer with basic information

## Data Management
All portfolio data is stored locally in a TypeScript file as a JSON-like object.

Data Structure
```
{
  mediaRoot: "/media-root-path",
  socialLinks: {
    github: "https://github.com/...",
    email: "mailto:..."
  },
  projects: [
    {
      id: 1,
      title: "Project Title",
      content: "Full project description",
      media: [
        {
          type: "image" | "video",
          src: "file-name.ext"
        }
      ],
      tags: ["React", "Laravel", "Unity"],
      github?: "https://github.com/...",
      hosted?: "https://...",
      featured?: true
    }
  ]
}
```

## Project Cards
Each project is represented by a card component with the following behavior:
- Displays the first image from the media array
- Shows:
    - Project title
    - Short excerpt of the content
    - Associated tags
- Cards have a maximum width
- Layout alternates on desktop:
    - Odd cards aligned left
    - Even cards aligned right
- Cards are centered on mobile

## Interaction
- Clicking a card opens a ProjectInfo component
- The ProjectInfo component:
    - Slides in smoothly from the right
    - Covers the entire viewport
    - Locks background scrolling while open

## ProjectInfo Component
The ProjectInfo component displays detailed project information:
- Fullscreen overlay
- Smooth slide-in / slide-out animation
- Media slider:
    - Videos are displayed first if present
    - Supports both images and videos
- Displays:
    - Project title
    - Tags
    - Full content description
    - Links to:
        - GitHub repository (if available)
        - Live hosted version (if available)

## Media Slider
- Supports mixed media (images and videos)
- Videos are prioritized as the first slide
- Images are lazy-loaded
- Slider controls for navigation

```
/src
  /pages
    HomePage.tsx

  /components
    Header.tsx
    Footer.tsx
    ProjectCard.tsx
    ProjectInfo.tsx
    MediaSlider.tsx

  /data
    data.ts

  /types
    project.ts
```

## Design Guidelines
- Black & white base color palette
- Royal blue used sparingly for:
    - Interactive elements
    - Links
    - Accents
- Clean typography
- No heavy visual effects or gradients
- Responsive design (mobile-first)

## Constraints
- Fully static site
- No backend
- Compatible with GitHub Pages
- No server-side routing
