import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [

  {
    id: 1,
    title: "Next-Step Resume",
    description: "Developed an AI platform for smart resume creation, mock interviews, and job-match suggestions ,Automated career guidance workflows to reduce manual effort in the job search process",
    image: "/images/project1.png", // 
    tags: ["NExt.js", "Tailwind-CSS", "Clerk","Google-gemini", "Drizzle-ORM", "PostgreSQL", "J-Query", "Neon-DB","Customize Editor"],
    demoUrl: "https://fyp-seven-hazel.vercel.app/",
  },
  {
      id: 2,
    title: "Global Forecast Atlas",
    description:
      " A feature-rich weather dashboard providing real-time weather, live alerts, an interactive calendar, and upcoming sports events for any city, all wrapped in a fully responsive design.",
    image: "/images/project3.png",
    tags: ["React", "Tailwind", "Weather-API"],
    demoUrl: "https://global-forecast-atlas.vercel.app/",
    githubUrl: "https://github.com/aqibaa/Global-Forecast-Atlas",
  },
   {
      id: 3,
    title: "AI Trip Planner",
    description:
      "  I've built a smart web application designed to eliminate the stress of travel planning. No more endless tabs and conflicting reviews—this app uses AI to craft personalized itineraries based on your unique preferences.",
    image: "/images/project4.png",
    tags: ["React", "Tailwind", " Vite", "Shadcn/ui", "GSAP", "Firebase",
 "Google Gemini API", "Mapbox Geocoding API", "Pexels API", "Google OAuth"],
    demoUrl: "https://ai-trip-planner-final.vercel.app/",
    githubUrl: "https://github.com/aqibaa/AI-Trip-Planner-Final",
  },
   {
      id: 4,
    title: "Car Market Place",
    description: "A modern Full-Stack Car Marketplace platform enabling users to buy, sell, and negotiate via real-time chat. Built with Next.js 15, Drizzle ORM, NeonDB, and Clerk.",
    image: "/images/project5.png",
    tags: ["Next-js", "React" ,"Tailwind", "SandBird Chat App", "Shadcn/ui", "Drizzle-ORM", "Clerk Auth",
 "UploadThing",],
    demoUrl: "https://car-market-place-drab.vercel.app/",
    githubUrl: "https://github.com/aqibaa/CarMarketPlace",
  },
   {
      id: 5,
    title: "My-E-Shop",
    description:"Over the past few weeks, I’ve been building a complete, production-ready e-commerce web application from scratch. My goal was to move beyond standard templates and build a highly scalable, real-world architecture that handles everything from complex product variants to secure payment webhooks.",
    image: "/images/project6.png",
    tags: ["Next-js", "Tailwind", "PostgreSQL", "Shadcn/ui", "Prisma-ORM", "Stripe",
 "cloudinary", "Nodmailer", "Framer-motion", "NeonDB", "Clerk Auth","Zustand"],
    demoUrl: "https://my-e-shop-iota.vercel.app/",
    githubUrl: "https://github.com/aqibaa/My-E-Shop",
  },
   {
      id: 6,
    title: "FlowDesk Service Delivery Tool",
    description:"Internal service-delivery and project-tracking tool for a digital agency. Two roles — admin and employee — no client portal.",
    image: "/images/project7.png",
    tags: ["Next-js", "Tailwind", "PostgreSQL", "Shadcn/ui", "Supabase", "(PostgreSQL, Auth, RLS)", "Zod", "Recharts"],
    demoUrl: "https://flowdesk-olive-two.vercel.app/",
    githubUrl: "https://github.com/aqibaa/flowdesk",
  },
   {
      id: 7,
    title: "Bugpulse",
    description:"BugPulse is a bug-tracking web app inspired by tools like Jira and Linear. It focuses on the core workflow of an issue tracker: sign in, report an issue, assign it to someone, track its status, and close it.Everything runs on the client. User accounts and bugs are persisted in the browser's localStorage, so the app works as a self-contained demo and a learning project for state management, routing and component design in Vue.",
    image: "/images/project8.png",
    tags: ["Vuejs", "Tailwind", "Pinia"],
    demoUrl: "https://bugpulse-nu.vercel.app/",
    githubUrl: "https://github.com/aqibaa/bugpulse",
  },
];

const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-50 overflow-hidden">
             
                {project.video ? (
                  <video
                    src={project.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, key) => (
                    <span key={key} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/aqibaa"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
