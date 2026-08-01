import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import projects from "../data/projectlist";
import { FiArrowUpRight, FiLayers } from "react-icons/fi";

function Projects() {
  const [deck, setDeck] = useState(projects);
  const [hovered, setHovered] = useState(false);

  const handleCardClick = (id) => {
    // Cycle the deck: move the clicked (top) card to the bottom
    setDeck((prevDeck) => {
      const clickedCard = prevDeck.find((p) => p.id === id);
      const remaining = prevDeck.filter((p) => p.id !== id);
      return [...remaining, clickedCard];
    });
  };

  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#0f172a] transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0f2046] dark:text-white">
            Projects
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg flex items-center justify-center gap-2">
            <FiLayers className="text-[#00a6fb]" /> Click cards to shuffle the deck
          </p>
        </div>

        {/* Deck Container (Centered) */}
        <div 
          className="relative w-full max-w-[450px] h-[380px] flex justify-center items-center cursor-pointer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <AnimatePresence mode="popLayout">
            {deck.map((project, index) => {
              // index 0 is bottom card, index 1 is top card
              const isTop = index === deck.length - 1;
              
              // Define offset/rotation states
              let rotateVal = 0;
              let xOffsetVal = 0;
              let yOffsetVal = 0;

              if (!isTop) {
                // Bottom card offset
                rotateVal = hovered ? -6 : -3;
                xOffsetVal = hovered ? -25 : -10;
                yOffsetVal = hovered ? -10 : -5;
              } else {
                // Top card offset
                rotateVal = hovered ? 6 : 3;
                xOffsetVal = hovered ? 25 : 10;
                yOffsetVal = hovered ? 10 : 5;
              }

              return (
                <motion.div
                  key={project.id}
                  style={{ zIndex: index }}
                  layout
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    rotate: rotateVal,
                    x: xOffsetVal,
                    y: yOffsetVal,
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCardClick(project.id)}
                  className="absolute w-full h-full rounded-3xl overflow-hidden bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-800 shadow-2xl transition-colors duration-300"
                >
                  {/* Card Content */}
                  <div className="p-10 flex flex-col justify-between h-[340px]">
                    <div>
                      <h3 className="text-3xl font-bold text-slate-800 dark:text-white group-hover:text-[#00a6fb] transition">
                        {project.title}
                      </h3>
                      <p className="mt-6 text-slate-500 dark:text-slate-400 leading-relaxed text-base">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Launch / Github Link */}
                    <div className="flex items-center justify-between mt-auto">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()} // Prevent card shuffle on link click
                        className="font-semibold text-lg text-[#00a6fb] hover:text-[#0f2046] dark:hover:text-white transition flex items-center gap-1"
                      >
                        GitHub Code <FiArrowUpRight />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

export default Projects;