export interface IButton {
  children: any;
  style?: string;
  type?: "submit" | "button";
}
export interface IProject {
  id: number;
  title: string;
  desc: string;
  img: string;
  tech: string[];
  live: string;
  github: string;
}
// title: "MERN Chat App",
//     desc: "Real-time chat application with Socket.IO, JWT authentication, and scalable backend architecture.",
//     tech: ["React", "Node", "MongoDB", "Socket.IO"],
//     img: "https://via.placeholder.com/400x250",
//     live: "#",
//     github: "#"
