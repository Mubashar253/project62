export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-md py-6 px-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Mubashar Hassan</h1>
        <nav className="flex gap-6 text-gray-600 font-medium">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/resume" className="hover:text-blue-600">Resume</a>
          <a href="/projects" className="hover:text-blue-600">Projects</a>
          <a href="/contact" className="hover:text-blue-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <img
          src="https://via.placeholder.com/150"
          alt="Profile"
          className="mx-auto rounded-full border-4 border-white shadow-lg mb-6"
        />
        <h2 className="text-4xl font-bold mb-2">Mubashar Hassan</h2>
        <p className="text-lg">AI Student | Web Developer | Automation Enthusiast</p>
      </section>

      {/* Resume Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        {/* Skills */}
        <div>
          <h3 className="text-2xl font-bold text-blue-700 mb-4">Skills</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Next.js 15 + TypeScript</li>
            <li>AI & Automation</li>
            <li>Tailwind CSS</li>
            <li>Web Development</li>
          </ul>
        </div>

        {/* Experience */}
        <div>
          <h3 className="text-2xl font-bold text-blue-700 mb-4">Experience</h3>
          <p className="text-gray-700">
            Worked on multiple web projects including business websites, blogs, and portfolio sites.
            Specialized in building clean, responsive, and fast web applications.
          </p>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-2xl font-bold text-blue-700 mb-4">Education</h3>
          <p className="text-gray-700">
            Student of Artificial Intelligence with a focus on modern web technologies and automation tools.
          </p>
        </div>

        {/* Projects */}
        <div>
          <h3 className="text-2xl font-bold text-blue-700 mb-4">Projects</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Business Landing Page</li>
            <li>Professional Blog</li>
            <li>Personal Portfolio</li>
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section className="text-center py-12 bg-gray-200">
        <h3 className="text-2xl font-bold mb-4">Contact Me</h3>
        <p>
          📧{" "}
          <a
            href="mailto:hassanmubashar101@gmail.com"
            className="text-blue-600 hover:underline"
          >
            hassanmubashar101@gmail.com
          </a>
        </p>
        <p>
          📱{" "}
          <a
            href="https://wa.me/923472750600"
            className="text-green-600 hover:underline"
          >
            03472750600
          </a>
        </p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} Mubashar Hassan. All Rights Reserved.
      </footer>
    </main>
  );
}
