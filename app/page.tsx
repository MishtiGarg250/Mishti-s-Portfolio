import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Linkedin, Code } from "lucide-react"

export default function TerminalPortfolio() {
  const techStack = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "PostgreSQL",
    "MongoDB",
    "Docker",
    "Git",
    "Tailwind CSS",
    "Express.js",
  ]

  const projects = [
    {
      name: "Pixel Perfect",
      description: "Pixel Perfect is a platform designed to guide learners through the Android Development roadmap while enabling them to track their progress in an interactive way.",
      tech: ["Nextjs", "Clerk", "AccentricityUi", "ShadcnUI", "tailwind","PostgresSQL","Prisma"],
      link: "https://github.com/MishtiGarg250/PixelPerfect2.0",
      demo: "https://pixel-perfect-1.vercel.app/",
    },
    {
      name: "Cirql",
      description: "Cirql is a real-time communication platform built to make online interactions more engaging and collaborative. It combines social networking with shared experiences, enabling users to connect and communicate effortlessly.",
      tech: ["Next.js", "Socket.io", "MERN", "tailwindcss","shadcnUI","Docker"],
      link: "https://github.com/username/taskapp",
      demo: "https://taskapp-demo.com",
    },
    {
      name: "CodePerfect",
      description: "CodePerfect is an interactive platform for practicing DSA (Data Structures & Algorithms) with intelligent tools to make learning efficient and engaging.",
      tech: ["MERN", "ShadcnUI", "Tailwindcss", "Gemini"],
      link: "https://github.com/username/weather",
      demo: "https://weather-demo.com",
    },
    {
      name: "Book Store Ecommerce",
      description: "A full-stack Book Store application designed to deliver a real e-commerce experience, from browsing to checkout. It provides both user-friendly features for customers and powerful tools for administrators.",
      tech: ["Reactjs", "MongoDb", "Express", "Nodejs","Stripe"],
      link: "https://github.com/username/weather",
      demo: "https://weather-demo.com",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="mb-4">
          <h1 className="text-2xl md:text-4xl font-bold text-primary mb-2">
            user@portfolio:~$ <span className="terminal-cursor">Mishti</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Full-Stack Developer | Problem Solver | Tech Enthusiast
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap gap-4 text-sm">
          <span className="terminal-prompt">about</span>
          <span className="terminal-prompt">skills</span>
          <span className="terminal-prompt">projects</span>
          <span className="terminal-prompt">contact</span>
        </nav>
      </header>

      {/* About Section */}
      <section className="mb-12">
        <h2 className="text-xl md:text-2xl font-bold text-primary mb-4 terminal-prompt">cat about.txt</h2>
        <Card className="bg-card border-border p-6">
          <p className="text-foreground leading-relaxed">
            Hi, I’m Mishti Garg, a second-year undergraduate at IIIT Allahabad with a deep interest in problem-solving and building web applications. I actively practice Data Structures and Algorithms on LeetCode to strengthen my logical and analytical thinking.
            I love developing web applications and exploring how modern technologies can shape the future of the web. My current interests lie in the integration of AI into web apps, real-time communication systems, and microservices architecture, as I enjoy working on projects that combine intelligence, interactivity, and scalability.
          </p>
        </Card>
      </section>

      {/* Tech Stack */}
      <section className="mb-12">
        <h2 className="text-xl md:text-2xl font-bold text-primary mb-4 terminal-prompt">ls -la skills/</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {techStack.map((tech, index) => (
            <Card
              key={index}
              className="bg-card border-border p-3 hover:border-primary transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="text-primary">$</span>
                <span className="text-sm font-medium">{tech}</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mb-12">
        <h2 className="text-xl md:text-2xl font-bold text-primary mb-4 terminal-prompt">
          find ./projects -type f -name "*.md"
        </h2>
        <div className="space-y-6">
          {projects.map((project, index) => (
            <Card key={index} className="bg-card border-border p-6 hover:border-primary transition-colors">
              <div className="mb-3">
                <h3 className="text-lg font-bold text-primary mb-2 terminal-prompt">{project.name}</h3>
                <p className="text-foreground mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Social Links */}
      <section className="mb-12">
        <h2 className="text-xl md:text-2xl font-bold text-primary mb-4 terminal-prompt">cat social_links.json</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-card border-border p-4 hover:border-primary transition-colors">
            <Button variant="ghost" className="w-full justify-start" asChild>
              <a href="https://github.com/MishtiGarg250" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-3" />
                <span className="terminal-prompt">github.com/MishtiGarg250</span>
              </a>
            </Button>
          </Card>

          <Card className="bg-card border-border p-4 hover:border-primary transition-colors">
            <Button variant="ghost" className="w-full justify-start" asChild>
              <a href="linkedin.com/in/mishti-garg-41aa2931b" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 mr-3" />
                <span className="terminal-prompt">linkedin.com/in/mishti-garg-41aa2931b</span>
              </a>
            </Button>
          </Card>

          <Card className="bg-card border-border p-4 hover:border-primary transition-colors">
            <Button variant="ghost" className="w-full justify-start" asChild>
              <a href="https://leetcode.com/Mishti90" target="_blank" rel="noopener noreferrer">
                <Code className="w-5 h-5 mr-3" />
                <span className="terminal-prompt">leetcode.com/Mishti90</span>
              </a>
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-muted-foreground">
        <p className="terminal-prompt">Thanks for visiting! Feel free to reach out.</p>
        <p className="text-sm mt-2">
          user@portfolio:~$ <span className="terminal-cursor"></span>
        </p>
      </footer>
    </div>
  )
}