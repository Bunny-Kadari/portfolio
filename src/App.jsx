export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-sans">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32">
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full" />

        <div className="relative z-10 max-w-4xl">
          <p className="uppercase tracking-[0.4em] text-gray-400 mb-6 text-sm">
            Creative Developer Portfolio
          </p>

          <h1 className="text-7xl md:text-[9rem] font-black mb-6 leading-tight">
            Bunny <span className="text-gray-400">Kadari</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 leading-9 max-w-3xl mx-auto">
            Building futuristic digital experiences with Python Development,
            Artificial Intelligence, Web Development, and building modern
            real-world applications.
          </p>

          <div className="flex gap-5 mt-10 flex-wrap justify-center">
            <a
              href="https://github.com/Bunny-Kadari"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition duration-300 shadow-[0_0_60px_rgba(255,255,255,0.05)]"
            >
              Explore My Work
            </a>

            <a
              href="https://www.linkedin.com/in/kadari-bunny"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-500 px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-black transition duration-300"
            >
              Connect With Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="px-6 md:px-20 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-6xl font-black tracking-tight mb-8">About Me</h2>

            <p className="text-gray-300 text-lg leading-9">
              I am a motivated Computer Science student who enjoys solving
              problems and building impactful applications using Python,
              Flask, JavaScript, and modern web technologies.
            </p>

            <p className="text-gray-400 text-lg leading-9 mt-6">
              My interests include Artificial Intelligence, Backend
              Development, Computer Vision, and creating responsive user
              experiences.
            </p>
          </div>

          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-700 rounded-[2.5rem] p-10 shadow-[0_0_60px_rgba(255,255,255,0.05)]">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-4xl font-black">10+</h3>
                <p className="text-gray-400 mt-2">Technologies Learned</p>
              </div>

              <div>
                <h3 className="text-4xl font-black">3+</h3>
                <p className="text-gray-400 mt-2">Major Projects</p>
              </div>

              <div>
                <h3 className="text-4xl font-black">AI</h3>
                <p className="text-gray-400 mt-2">Focused Learning</p>
              </div>

              <div>
                <h3 className="text-4xl font-black">DSA</h3>
                <p className="text-gray-400 mt-2">Problem Solving</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 md:px-20 py-20">
        <h2 className="text-6xl font-black mb-14 text-center tracking-tight">Technical Expertise</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            'Python',
            'Java',
            'C',
            'HTML',
            'CSS',
            'JavaScript',
            'PHP',
            'SQL',
            'Flask',
            'Git',
            'GitHub',
            'Linux'
          ].map((skill) => (
            <div
              key={skill}
              className="bg-zinc-900/70 backdrop-blur-lg border border-zinc-800 rounded-3xl p-6 text-center text-xl font-bold hover:-translate-y-4 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:border-white transition duration-300 shadow-xl"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="px-6 md:px-20 py-20">
        <h2 className="text-6xl font-black mb-14 text-center tracking-tight">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-zinc-900/70 backdrop-blur-lg border border-zinc-800 rounded-[2rem] p-8 shadow-[0_0_60px_rgba(255,255,255,0.05)] hover:-translate-y-4 hover:scale-[1.02] transition duration-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.35)]">
            <h3 className="text-3xl font-bold mb-5">
              AI Attendance Management System
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              Built a Flask-based attendance management system with role-based
              authentication and SQL database integration for secure student
              attendance tracking.
            </p>
          </div>

          <div className="bg-zinc-900/70 backdrop-blur-lg border border-zinc-800 rounded-[2rem] p-8 shadow-[0_0_60px_rgba(255,255,255,0.05)] hover:-translate-y-4 hover:scale-[1.02] transition duration-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.35)]">
            <h3 className="text-3xl font-bold mb-5">
              Computer Vision Projects
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              Developed real-time face detection and image processing
              applications using Python, OpenCV, and webcam-based computer
              vision techniques.
            </p>
          </div>

          <div className="bg-zinc-900/70 backdrop-blur-lg border border-zinc-800 rounded-[2rem] p-8 shadow-[0_0_60px_rgba(255,255,255,0.05)] hover:-translate-y-4 hover:scale-[1.02] transition duration-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.35)] md:col-span-2">
            <h3 className="text-3xl font-bold mb-5">Modern College Platform</h3>

            <p className="text-gray-300 leading-8 text-lg">
              Created a responsive college website using HTML, CSS, and
              JavaScript with interactive pages for departments, events, and
              student information.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="px-6 md:px-20 py-20">
        <h2 className="text-6xl font-black mb-14 text-center tracking-tight">Education</h2>

        <div className="bg-zinc-900/70 backdrop-blur-lg border border-zinc-800 rounded-[2rem] p-10 shadow-[0_0_60px_rgba(255,255,255,0.05)] max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold">
            B.Tech in Computer Science and Engineering
          </h3>

          <p className="text-gray-300 mt-4 text-lg">
            Rajiv Gandhi University of Knowledge Technologies - Basar
          </p>

          <p className="text-gray-400 mt-3 text-lg">
            2023 - Present | CGPA: 7.01
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 md:px-20 py-20 pb-28">
        <h2 className="text-6xl font-black mb-14 text-center tracking-tight">Let's Connect</h2>

        <div className="bg-zinc-900/70 backdrop-blur-lg border border-zinc-800 rounded-[2rem] p-10 shadow-[0_0_60px_rgba(255,255,255,0.05)] max-w-4xl mx-auto text-center">
          <p className="text-xl text-gray-300 mb-5">
            📧 kadaribunny3710@gmail.com
          </p>

          <p className="text-xl text-gray-300 mb-5">
            📍 Karimnagar, Telangana
          </p>

          <p className="text-xl text-gray-300">
            📱 +91-6309758346
          </p>
        </div>
      </section>
    </div>
  );
}
