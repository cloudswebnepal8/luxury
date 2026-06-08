export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  frameworks: string[];
  github: string;
  live: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce store with product listings, cart management, and Stripe checkout. Includes an admin dashboard for managing orders and inventory in real time.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
    frameworks: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "MongoDB"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: 2,
    title: "AI Chat Application",
    description:
      "A real-time AI-powered chat app with multi-thread conversations, markdown rendering, and streaming responses for a smooth, responsive experience.",
    image: "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?w=800&q=80",
    frameworks: ["Next.js", "TypeScript", "OpenAI API", "Prisma", "PostgreSQL"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: 3,
    title: "Task Management Dashboard",
    description:
      "A Kanban-style project management tool with drag-and-drop boards, team collaboration, deadline tracking, and productivity analytics.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    frameworks: ["React", "Redux", "Tailwind CSS", "Node.js", "MySQL"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: 4,
    title: "Travel Explorer App",
    description:
      "A travel discovery platform with interactive maps, curated destination guides, trip itinerary planning, and user-generated reviews with photo uploads.",
    image: "https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&q=80",
    frameworks: ["React", "Tailwind CSS", "Mapbox GL", "Firebase", "Cloudinary"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: 5,
    title: "Finance Tracker",
    description:
      "A personal finance app with expense categorization, budget planning, visual spending charts, and monthly PDF report exports to keep finances on track.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    frameworks: ["React", "TypeScript", "Chart.js", "CSS", "Node.js"],
    github: "https://github.com",
    live: "https://example.com",
  },
];