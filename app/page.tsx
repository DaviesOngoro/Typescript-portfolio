import Image from "next/image";

export default function Home() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

      <Image
        src="/Screenshot (18).png"
        alt="Profile"
        width={220}
        height={220}
        className="rounded-full border-4 border-cyan-500"
      />

      <h1 className="text-5xl font-bold mt-6">
        DAVIES ONGORO
      </h1>

      <p className="text-gray-400 mt-4 max-w-xl">
        Web Developer passionate about React,
        Next.js, TypeScript and modern web
        technologies.
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="/projects"
          className="bg-cyan-500 px-6 py-3 rounded-lg"
        >
          View Projects
        </a>

        <a
          href="/contact"
          className="border border-cyan-500 px-6 py-3 rounded-lg"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}