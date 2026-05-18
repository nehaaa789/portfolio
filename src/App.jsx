export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">

      {/* BACKGROUND GLOW */}

      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500 rounded-full blur-[120px] opacity-20"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500 rounded-full blur-[120px] opacity-20"></div>

      {/* NAVBAR */}

      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          <h1 className="text-2xl font-bold tracking-wide text-blue-400">
            NK.
          </h1>

          <div className="flex gap-6 text-sm md:text-base">

            <a href="#" className="hover:text-blue-400 transition">
              Home
            </a>

            <a href="#skills" className="hover:text-blue-400 transition">
              Skills
            </a>

            <a href="#projects" className="hover:text-blue-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-blue-400 transition">
              Contact
            </a>

          </div>

        </div>

      </nav>

      {/* HERO SECTION */}

      <section className="min-h-[85vh] flex flex-col justify-center items-center text-center px-6 pt-32">

        <p className="text-blue-400 mb-4 text-lg">
          Hello, I'm
        </p>

        <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight">
          Neha Kumari
        </h1>

        <p className="max-w-2xl text-slate-300 text-xl leading-relaxed">
          Computer Science Engineering student passionate about
          Java, Python, Web Development, Data Analytics,
          and building modern software projects.
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-10">

          <a
            href="#projects"
            className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-2xl font-semibold transition duration-300 hover:scale-105 shadow-lg shadow-blue-500/30"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="border border-slate-500 px-8 py-3 rounded-2xl hover:bg-white hover:text-black transition duration-300"
          >
            Resume
          </a>

        </div>

      </section>

      {/* SKILLS SECTION */}

      <section id="skills" className="px-6 py-28">

        <h2 className="text-4xl font-bold text-center mb-14">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">

          {[
            "Java",
            "Python",
            "MySQL",
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "GitHub",
            "Data Analytics",
            "OpenCV",
            "Power BI",
            "Problem Solving"
          ].map((skill) => (
            <div
              key={skill}
              className="bg-slate-900/70 border border-slate-800 p-6 rounded-2xl text-center hover:scale-105 hover:border-blue-500 transition duration-300 backdrop-blur-sm"
            >
              {skill}
            </div>
          ))}

        </div>

      </section>

      {/* PROJECTS SECTION */}

      <section id="projects" className="px-6 py-28 bg-slate-900/40">

        <h2 className="text-4xl font-bold text-center mb-14">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

          {/* PROJECT 1 */}

          <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-2xl hover:border-blue-500 transition duration-300 hover:-translate-y-2">

            <div className="flex gap-2 flex-wrap mb-4">

              <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                Java
              </span>

              <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                MySQL
              </span>

            </div>

            <h3 className="text-2xl font-bold mb-4">
              Online Event Management System
            </h3>

            <p className="text-slate-300 leading-relaxed">
              A Java and MySQL based platform for managing events,
              registrations, and event updates with a structured database system.
            </p>

            <a
              href="https://github.com/nehaaa789/online-event-management-system"
              target="_blank"
              className="inline-block mt-6 text-blue-400 hover:text-blue-300"
            >
              View Project →
            </a>

          </div>

          {/* PROJECT 2 */}

          <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-2xl hover:border-blue-500 transition duration-300 hover:-translate-y-2">

            <div className="flex gap-2 flex-wrap mb-4">

              <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
                HTML
              </span>

              <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
                CSS
              </span>

              <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
                JavaScript
              </span>

            </div>

            <h3 className="text-2xl font-bold mb-4">
              Password Manager
            </h3>

            <p className="text-slate-300 leading-relaxed">
              A secure password manager web application using
              HTML, CSS, and JavaScript with local storage functionality.
            </p>

            <a
              href="https://github.com/nehaaa789/password-manager"
              target="_blank"
              className="inline-block mt-6 text-blue-400 hover:text-blue-300"
            >
              View Project →
            </a>

          </div>

          {/* PROJECT 3 */}

          <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-2xl hover:border-blue-500 transition duration-300 hover:-translate-y-2">

            <div className="flex gap-2 flex-wrap mb-4">

              <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                Python
              </span>

              <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                Data Analytics
              </span>

            </div>

            <h3 className="text-2xl font-bold mb-4">
              Data Analytics Project
            </h3>

            <p className="text-slate-300 leading-relaxed">
              Data preprocessing, exploratory data analysis,
              and visualization using Python libraries and analytics techniques.
            </p>

            <a
              href="https://github.com/nehaaa789/data-analytics-"
              target="_blank"
              className="inline-block mt-6 text-blue-400 hover:text-blue-300"
            >
              View Project →
            </a>

          </div>

          {/* PROJECT 4 */}

          <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-2xl hover:border-blue-500 transition duration-300 hover:-translate-y-2">

            <div className="flex gap-2 flex-wrap mb-4">

              <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                Python
              </span>

              <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                OpenCV
              </span>

              <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                AI
              </span>

            </div>

            <h3 className="text-2xl font-bold mb-4">
              Virtual Mouse
            </h3>

            <p className="text-slate-300 leading-relaxed">
              AI-powered virtual mouse system using hand gesture recognition
              with Python, OpenCV, and computer vision techniques.
            </p>

            <a
              href="https://github.com/nehaaa789"
              target="_blank"
              className="inline-block mt-6 text-blue-400 hover:text-blue-300"
            >
              View Project →
            </a>

          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}

      <section id="contact" className="px-6 py-28 text-center">

        <h2 className="text-4xl font-bold mb-10">
          Contact Me
        </h2>

        <p className="text-slate-300 mb-4 text-lg">
          Email: vsnehakumari45@gmail.com
        </p>

        <p className="text-slate-300 mb-8 text-lg">
          Phone: +91 8102131452
        </p>

        <div className="flex flex-wrap justify-center gap-6">

          <a
            href="https://github.com/nehaaa789"
            target="_blank"
            className="border border-slate-600 px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition duration-300"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/neha--kumari28/"
            target="_blank"
            className="border border-slate-600 px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition duration-300"
          >
            LinkedIn
          </a>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        © 2026 Neha Kumari. All rights reserved.
      </footer>

    </div>
  )
}