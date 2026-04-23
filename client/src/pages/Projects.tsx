import { ProjectCard } from "../component/ProjectCard";
import type { IProject } from "../utils/TSTypes";

const Projects = () => {
  const myProjects: IProject[] = [
    {
      id: 1,
      title: "DevConnect Web App",
      desc: "DevConnect is a full-stack MERN social network designed for developer collaboration and professional networking. It features detailed user profiles, an interactive community feed with full CRUD functionality, allowing developers to share insights, post updates, and connect through a centralized etc.",
      tech: ["Next.js", "Node", "PostgreSQL", "Prisma", "Socket.IO"],
      img: "https://res.cloudinary.com/dgylu8hez/image/upload/v1776855789/devC_mvbyms.png",
      live: "",
      github: "https://github.com/ritikrathour/DevConnect",
    },
    {
      id: 2,
      title: "Multi-Vendor E-commerce",
      desc: "Built with the MERN stack, it features a sophisticated dashboard for vendors to manage inventory and sales and a dynamic user interface for shoppers. With built-in role-based authentication and order tracking, the platform provides a scalable solution for complex online marketplaces.",
      tech: ["React", "Redux", "Node", "MongoDB"],
      img: "https://res.cloudinary.com/dgylu8hez/image/upload/v1776855613/ecom_cqceby.png",
      live: "https://ritik-essentials-frontend.onrender.com/",
      github: "https://github.com/ritikrathour/ritik-essentials",
    },
    {
      id: 3,
      title: "UdhariMate Web App",
      desc: "Udhari is a specialized financial tracking web app designed to simplify debt management. It allows users to record digital ledgers, track pending payments, and view real-time balances. Featuring the platform replaces manual bookkeeping with a transparent, automated system for managing informal credit and settlements.",
      tech: ["MERN", "Socket.IO", "Redux"],
      img: "https://res.cloudinary.com/dgylu8hez/image/upload/v1776855613/udhari_sr5i7a.png",
      live: "https://udharimate-931x.onrender.com/",
      github: "https://github.com/ritikrathour/udharimate",
    },
    {
      id: 4,
      title: "Blog Web App",
      desc: "Built using the MERN stack, it features a rich-text editor for publishing articles, secure JWT authentication for user accounts, and a responsive feed with full CRUD functionality for posts and comments. The app provides a streamlined experience for writers to manage their personal brands while allowing readers to discover and interact with trending topics.",
      tech: ["React", "Node", "Express", "MongoDB"],
      img: "https://res.cloudinary.com/dgylu8hez/image/upload/v1776855789/blog_xelqps.png",
      live: "https://mern-stack-blog-app-alpha.vercel.app/",
      github: "https://github.com/ritikrathour/Mern-Blog-Web-App",
    },
  ];
  return (
    <>
      <section className="section projects" id="project">
        <div className="section_title">
          <span className="sub_title">
            VISIT MY PORTFOLIO AND KEEP YOUR FEEDBACK
          </span>
          <h2 className="title">My project</h2>
        </div>
        <div className="project_container container">
          {myProjects?.map((project) => {
            return <ProjectCard key={project.id} project={project} />;
          })}
        </div>
      </section>
    </>
  );
};
export default Projects;
