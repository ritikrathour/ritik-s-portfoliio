const skills = [
  {
    name: "React.js",
    icon: "https://static.vecteezy.com/system/resources/thumbnails/060/194/936/small_2x/react-js-programing-language-3d-icon-transparent-background-free-png.png",
  },
  {
    name: "JavaScript",
    icon: "https://cdn3d.iconscout.com/3d/free/thumb/free-javascript-3d-icon-png-download-7577991.png?f=webp",
  },
  {
    name: "Node.js",
    icon: "https://i0.wp.com/andrewbeeken.co.uk/wp-content/uploads/2018/11/nodejs.jpg?fit=1200%2C675&ssl=1",
  },
  {
    name: "Express.js",
    icon: "https://ih1.redbubble.net/image.438908244.6144/bg,f8f8f8-flat,750x,075,f-pad,750x1000,f8f8f8.u2.jpg",
  },
  {
    name: "MongoDB",
    icon: "https://images.unsplash.com/photo-1658204238967-3a81a063d162?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9uZ29kYnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Prisma ORM",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJCmhOOJQDYYz3DuUxSAmsi5z5xdfMS7_k3Q&s",
  },
  {
    name: "TypeScript",
    icon: "https://cdn3d.iconscout.com/3d/free/preview/free-typescript-3d-icon-png-download-7577992.png?f=webp&h=700",
  },
  {
    name: "Socket.IO",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwyvnan-ZY02zOknscniTUik97Q8V72HDH0A&s",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn-icons-png.flaticon.com/512/5968/5968342.png",
  },
  {
    name: "TanStack Query",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3GH3M-VZGabGjRYq_NZdUpRdMfKcbB1-R2Q&s",
  },
  {
    name: "Redux Toolkit",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Jk-mkQdyVU95VTWtRxhPlrv4Qc4CfMzUrA&s",
  },
];

export const Skills = () => {
  return (
    <div className="min-h-screen p-10">
      <div className="flex flex-wrap justify-center items-center gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="group relative p-6! rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-lg hover:shadow-xl transition duration-300 cursor-pointer w-full md:w-[300px] h-[180px] flex items-center justify-center"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-xl"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center gap-2 ">
              <div className="text-4xl mb-3 group-hover:scale-110 transition">
                <img
                  className="w-[100px]! h-[100px]! bg-white/5 object-fill rounded-2xl overflow-hidden!"
                  src={skill.icon}
                  alt={skill.name}
                />
              </div>
              <h2 className="text-white font-medium text-lg">{skill.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
