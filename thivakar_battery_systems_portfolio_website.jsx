export default function PortfolioWebsite() {
  const skills = [
    "Battery Management Systems (BMS)",
    "Battery Thermal Management Systems (BTMS)",
    "Li-ion Battery Systems",
    "SOC/SOH Estimation",
    "PyBaMM Simulation",
    "MATLAB/Simulink",
    "Electro-Thermal Modeling",
    "RUL Prediction",
    "DC-DC Converters",
    "SiC & GaN Devices",
    "CAN Bus",
    "Battery Diagnostics",
    "Predictive Maintenance",
    "NASA Battery Dataset Analysis",
  ];

  const projects = [
    {
      title: "EV Battery Anomaly Detection & Lifecycle Prediction Platform",
      desc: "Developed a multi-chemistry battery analytics platform supporting LFP, NMC, and LCO batteries with real-time SOC/SOH monitoring, anomaly detection, and RUL prediction.",
      tech: "Python, MATLAB, PyBaMM, NASA Battery Datasets",
      highlights: [
        "SOC estimation accuracy within ±3%",
        "RUL prediction within ±15 cycles",
        "Voltage, thermal, and resistance anomaly analysis",
      ],
      link: "https://1qktkvc.atoms.world/",
    },
    {
      title: "Predictive & Modular Battery Thermal Management System (BTMS)",
      desc: "Designed predictive thermal control systems using coupled electro-thermal battery models for cylindrical 18650 cells.",
      tech: "MATLAB/Simulink, PyBaMM",
      highlights: [
        "Reduced peak cell temperature by ~8°C",
        "Achieved ~15% cooling energy reduction",
        "Predictive thermal control strategy",
      ],
    },
    {
      title: "Network Aggregation & Load-Balancing System for High-Mobility Trains",
      desc: "Built dynamic multi-network aggregation simulations to improve connectivity during frequent tower handoffs.",
      tech: "MATLAB Network Simulation",
      highlights: [
        "Reduced switching delays by ~30%",
        "Improved communication reliability",
        "High-mobility network optimization",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-cyan-500/10"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-block px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-sm mb-6">
              EV Battery Systems Engineer
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              THIVAKAR <span className="text-green-400">T</span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Final-year ECE student specializing in Li-ion battery systems,
              BMS architecture, BTMS, electro-thermal modeling, SOC/SOH
              estimation, and battery intelligence systems.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-2xl bg-green-500 text-black font-semibold hover:scale-105 transition"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-2xl border border-gray-700 hover:border-green-400 hover:text-green-400 transition"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-green-500/20 rounded-full"></div>

            <div className="relative bg-gray-900/80 border border-gray-800 rounded-3xl p-8 backdrop-blur">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-black/60 rounded-2xl p-5 border border-gray-800">
                  <h3 className="text-3xl font-bold text-green-400">3+</h3>
                  <p className="text-gray-400 mt-2">Major Engineering Projects</p>
                </div>

                <div className="bg-black/60 rounded-2xl p-5 border border-gray-800">
                  <h3 className="text-3xl font-bold text-cyan-400">EV</h3>
                  <p className="text-gray-400 mt-2">Battery Systems Focus</p>
                </div>

                <div className="bg-black/60 rounded-2xl p-5 border border-gray-800">
                  <h3 className="text-3xl font-bold text-yellow-400">BMS</h3>
                  <p className="text-gray-400 mt-2">Diagnostics & Analytics</p>
                </div>

                <div className="bg-black/60 rounded-2xl p-5 border border-gray-800">
                  <h3 className="text-3xl font-bold text-pink-400">BTMS</h3>
                  <p className="text-gray-400 mt-2">Thermal Optimization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl font-bold mb-8">
              About <span className="text-green-400">Me</span>
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I focus on advanced battery engineering systems involving
              electro-thermal simulation, battery diagnostics, predictive
              analytics, and intelligent energy management.
            </p>

            <p className="text-gray-400 leading-relaxed mb-6">
              My work combines simulation, embedded systems, battery
              intelligence, and data-driven diagnostics using MATLAB,
              PyBaMM, Python, and NASA battery degradation datasets.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <p className="text-gray-300">
                  Battery Management Systems (BMS)
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
                <p className="text-gray-300">
                  Battery Thermal Management Systems (BTMS)
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <p className="text-gray-300">
                  Electro-Thermal Modeling & RUL Prediction
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-8">
              Technical <span className="text-green-400">Skills</span>
            </h2>

            <div className="flex flex-wrap gap-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="px-5 py-3 rounded-2xl border border-gray-700 bg-gray-900 hover:border-green-400 hover:-translate-y-1 transition"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-gray-950 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h2 className="text-5xl font-bold mb-16 text-center">
            Featured <span className="text-green-400">Projects</span>
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-3xl p-8 hover:border-green-400 transition hover:-translate-y-2"
              >
                <div className="mb-5 inline-block px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
                  {project.tech}
                </div>

                <h3 className="text-2xl font-bold mb-5 leading-snug">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {project.desc}
                </p>

                <div className="space-y-3 mb-6">
                  {project.highlights.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="w-2 h-2 rounded-full bg-green-400 mt-2"></div>
                      <p className="text-gray-300 text-sm">{item}</p>
                    </div>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    className="inline-flex items-center gap-2 text-green-400 hover:text-green-300"
                  >
                    Live Project →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-5xl font-bold mb-16 text-center">
          Experience & <span className="text-green-400">Education</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-green-400">
              Internship Experience
            </h3>

            <div>
              <h4 className="text-xl font-semibold mb-2">
                Network Engineering Intern
              </h4>

              <p className="text-gray-400 mb-4">
                Vaanmegam Networks | IITM Research Park | Chennai
              </p>

              <ul className="space-y-3 text-gray-300">
                <li>• Supported deployment of experimental 5G testbeds</li>
                <li>• Performed packet-level analysis using Wireshark</li>
                <li>• Assisted infrastructure stress testing</li>
                <li>• Worked with telemetry communication diagnostics</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-green-400">
              Education & Certifications
            </h3>

            <div className="mb-8">
              <h4 className="text-xl font-semibold mb-2">
                B.E Electronics & Communication Engineering
              </h4>

              <p className="text-gray-400">
                Prince Shri Venkateshwara Padmavathy Engineering College
              </p>

              <p className="text-gray-500 mt-2">CGPA: 7.92 / 10</p>
            </div>

            <a
              href="https://certfolio-showcase.lovable.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="space-y-3 text-gray-300 block border border-gray-800 rounded-2xl p-6 hover:border-green-400 hover:-translate-y-1 transition"
            >
              <p>• Electric Vehicle Fundamentals — Coursera</p>
              <p>• Embedded Systems & IoT — IITM Pravartak</p>
              <p>• 5G Network Technologies — IIT Madras</p>
              <p>• UI/UX Design — This UX</p>

              <div className="mt-4 text-green-400 font-medium">
                View Certification Portfolio →
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-gray-800 bg-gradient-to-b from-black to-gray-950"
      >
        <div className="max-w-5xl mx-auto px-6 py-24 text-center">
          <h2 className="text-5xl font-bold mb-8">
            Let's Build The Future of <span className="text-green-400">Battery Intelligence</span>
          </h2>

          <p className="text-gray-400 text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
            Interested in battery systems engineering, BMS development,
            electro-thermal simulation, battery diagnostics, or EV energy
            storage technologies? Let's connect.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href="mailto:thivakarthiyagarajann@gmail.com"
              className="bg-black border border-gray-800 rounded-3xl p-8 hover:border-green-400 hover:-translate-y-1 transition block"
            >
              <h3 className="text-xl font-semibold mb-3 text-green-400">
                Email
              </h3>
              <p className="text-gray-300 break-all">
                thivakarthiyagarajann@gmail.com
              </p>
            </a>

            <a
              href="tel:+916374903838"
              className="bg-black border border-gray-800 rounded-3xl p-8 hover:border-green-400 hover:-translate-y-1 transition block"
            >
              <h3 className="text-xl font-semibold mb-3 text-green-400">
                Mobile
              </h3>
              <p className="text-gray-300">+91 6374903838</p>
            </a>

            <a
              href="https://www.linkedin.com/in/thivakar-thiyagarajan/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black border border-gray-800 rounded-3xl p-8 hover:border-green-400 hover:-translate-y-1 transition block"
            >
              <h3 className="text-xl font-semibold mb-3 text-green-400">
                LinkedIn
              </h3>
              <p className="text-gray-300 break-all">
                linkedin.com/in/thivakar-thiyagarajan
              </p>
            </a>

            <a
              href="https://github.com/Thivakar-31"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black border border-gray-800 rounded-3xl p-8 hover:border-green-400 hover:-translate-y-1 transition block"
            >
              <h3 className="text-xl font-semibold mb-3 text-green-400">
                GitHub
              </h3>
              <p className="text-gray-300 break-all">
                github.com/Thivakar-31
              </p>
            </a>
          </div>

          <div className="mt-16 pt-10 border-t border-gray-800 text-gray-500 text-sm">
            Designed & Developed by THIVAKAR T
          </div>
        </div>
      </section>
    </div>
  );
}
