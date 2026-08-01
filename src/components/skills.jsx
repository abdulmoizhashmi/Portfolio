import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiMysql,
  SiPython,
  SiCplusplus,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
      { name: "React", icon: <FaReact className="text-cyan-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
      { name: "GitHub", icon: <FaGithub className="text-slate-800" /> },
    ],
  },

  {
    title: "Languages",
    skills: [
      { name: "C++", icon: <SiCplusplus className="text-blue-500" /> },
      { name: "Python", icon: <SiPython className="text-yellow-500" /> },
      { name: "MySQL", icon: <SiMysql className="text-sky-500" /> },
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-f8fafc"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
            Skills
          </h2>
          <p className="text-slate-500 mt-5 text-lg">
            Technologies I use to build modern web applications.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-white border border-sky-100 rounded-3xl p-8 shadow-lg shadow-sky-100/50"
            >
              <h3 className="text-2xl font-bold text-sky-600 mb-8">
                {group.title}
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 border border-sky-50 hover:border-sky-300 hover:-translate-y-2 hover:shadow-xl shadow-sm transition-all duration-300"
                  >
                    <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                      {skill.icon}
                    </div>
                    <p className="mt-4 text-slate-700 font-medium text-center">
                      {skill.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
