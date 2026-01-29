"use client";

export default function Page() {
  return (
    <>
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        .animate-rgb {
          background: linear-gradient(
            270deg,
            #ff0000,
            #00ff00,
            #0000ff,
            #ff0000
          );
          background-size: 600% 600%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: rgbAnimation 6s ease infinite;
        }

        @keyframes rgbAnimation {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>

      <main className="min-h-screen w-full bg-black text-white">
        {/* Navbar */}
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            <h1 className="text-xl font-bold animate-rgb">
              Syed Samar Abbas
            </h1>
            <ul className="flex gap-6 text-sm font-medium">
              <li>
                <a href="#home" className="hover:text-cyan-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-cyan-400 transition">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-cyan-400 transition">
                  Skills
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </nav>

        {/* Home Section */}
        <section
          id="home"
          className="min-h-screen flex flex-col items-center justify-center text-center px-6"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
            Hi, I'm{" "}
            <span className="text-cyan-400">Syed Samar Abbas</span>
          </h2>
          <h3 className="text-xl md:text-2xl text-gray-300 mb-6">
            AI Automation Expert & Next.js Developer
          </h3>
          <p className="max-w-2xl text-gray-300 mb-8">
            I build smart, scalable automation systems using AI, Next.js, and
            modern web technologies to help businesses grow faster and
            smarter.
          </p>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
          >
            Contact Me
          </a>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="min-h-screen flex flex-col items-center justify-center px-6 bg-black/90"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            About Me
          </h3>
          <p className="max-w-3xl text-gray-300 text-center leading-relaxed">
            My name is Syed Samar Abbas, and I am a professional AI
            Automation Expert with strong experience in building intelligent
            systems, chatbots, workflows, and web applications using{" "}
            <span className="text-cyan-400">Next.js</span>, TypeScript, and
            modern frameworks. My mission is to automate processes and
            deliver efficient, scalable, and high-quality digital
            solutions.
          </p>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="min-h-screen flex flex-col items-center justify-center px-6"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-8">
            Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl w-full">
            {[
              "AI Automation",
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "API Integration",
              "Workflow Automation",
              "Chatbot Development",
              "Web App Development",
              "Performance Optimization",
            ].map((skill) => (
              <div
                key={skill}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 transition"
              >
                <h4 className="text-lg font-semibold text-cyan-400 mb-2">
                  {skill}
                </h4>
                <p className="text-sm text-gray-300">
                  Real-world experience and professional project
                  implementation.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="min-h-screen flex flex-col items-center justify-center px-6 bg-black/90"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Contact Me
          </h3>
          <p className="text-gray-300 mb-4 text-center max-w-xl">
            Phone: <span className="text-cyan-400">03008977030</span>
          </p>
          <p className="text-gray-300 mb-8 text-center max-w-xl">
            Want to work together or automate your business processes?
            Let’s connect!
          </p>
          <form className="w-full max-w-md space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-black border border-white/20 focus:outline-none focus:border-cyan-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-black border border-white/20 focus:outline-none focus:border-cyan-400"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full p-3 rounded-lg bg-black border border-white/20 focus:outline-none focus:border-cyan-400"
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
            >
              Send Message
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="py-6 text-center text-sm text-gray-500 border-t border-white/10">
          © {new Date().getFullYear()} Syed Samar Abbas. All rights reserved.
        </footer>
      </main>
    </>
  );
}
