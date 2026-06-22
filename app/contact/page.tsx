export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Contact Me
      </h1>

      <form className="space-y-4">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 rounded-lg bg-slate-800"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-4 rounded-lg bg-slate-800"
        />

        <textarea
          rows={5}
          placeholder="Your Message"
          className="w-full p-4 rounded-lg bg-slate-800"
        />

        <button
          className="bg-cyan-500 px-6 py-3 rounded-lg"
        >
          Send Message
        </button>

      </form>
    </div>
  );
}