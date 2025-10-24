export default function Projects() {
  const projects = [
    { title: "Portfolio Website", desc: "A personal portfolio built with React and Tailwind CSS." },
    { title: "To-Do App", desc: "A task manager using React Hooks and LocalStorage." },
    { title: "Weather App", desc: "Displays live weather data using OpenWeather API." }
  ];

  return (
    <section className="py-16 bg-gray-900 text-white text-center">
      <h2 className="text-3xl font-bold mb-8">My Projects</h2>
      <div className="grid md:grid-cols-3 gap-8 px-8">
        {projects.map((p) => (
          <div key={p.title} className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2 text-blue-400">{p.title}</h3>
            <p className="text-gray-300">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
