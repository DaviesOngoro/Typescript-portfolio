import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Anime Project One",
      image: "/Screenshot (15).png",
    },
    {
      title: "Anime Project Two",
      image: "/Screenshot (16).png",
    },
    {
      title: "Anime Project Three",
      image: "/Screenshot (17).png",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Projects
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
          >
            <Image
              src={project.image}
              alt={project.title}
              width={500}
              height={300}
            />

            <div className="p-4">
              <h2 className="text-xl font-bold">
                {project.title}
              </h2>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}