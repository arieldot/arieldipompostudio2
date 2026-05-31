import { Link } from "react-router";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    id: "trimbin",
    title: "TrimBin",
    image: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/butcher%20final%20product.jpeg",
    description: "A waste segregation system supporting appropriate meat disposal"
  },
  {
    id: "safe-halo",
    title: "Safe Halo",
    image: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/safe%20halo%20final%20image.jpeg",
    description: "A wearable safety system designed for emergency situations"
  },
  {
    id: "zensu",
    title: "Zensu",
    image: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/zensu%20outcome%20image.png",
    description: "A workplace call booth designed to improve privacy and focus in open-plan offices"
  },
];

export default function Home() {
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  const nextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-24">
        <div className="max-w-4xl">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
              <ImageWithFallback
                src="https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/Image%2010-05-2026%20at%2023.02.jpeg"
                alt="Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h1
              style={{ fontFamily: 'Condiment, cursive' }}
              className="text-5xl md:text-7xl text-[#1F1F1F]"
            >
              Ariel Di Pompo studio
            </h1>
          </div>
          <p
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="text-xl text-[#1F1F1F] mb-8"
          >
            Small interactions. Lasting behaviours.
          </p>
          <p
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="text-base text-[#1F1F1F]/70 max-w-2xl leading-relaxed"
          >
            I am a human-centred designer interested in behaviour, motivation and everyday interactions. My work uses research and experimentation to explore how design can support experiences and encourage lasting engagement.
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-7xl mx-auto px-8 pb-24">
        <h2
          style={{ fontFamily: 'Condiment, cursive' }}
          className="text-4xl text-[#1F1F1F] mb-12"
        >
          Selected Work
        </h2>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-12">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/project/${project.id}`}
              className="group"
            >
              <div className="aspect-[3/4] bg-[#F5F5F5] mb-4 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3
                style={{ fontFamily: 'Condiment, cursive' }}
                className="text-2xl text-[#97C2EC] mb-2"
              >
                {project.title}
              </h3>
              <p
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
                className="text-sm text-[#1F1F1F]/60"
              >
                {project.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          <Link
            to={`/project/${projects[currentProjectIndex].id}`}
            className="block"
          >
            <div className="aspect-[3/4] bg-[#F5F5F5] mb-4 overflow-hidden">
              <ImageWithFallback
                src={projects[currentProjectIndex].image}
                alt={projects[currentProjectIndex].title}
                className="w-full h-full object-cover"
              />
            </div>
            <h3
              style={{ fontFamily: 'Condiment, cursive' }}
              className="text-2xl text-[#97C2EC] mb-2"
            >
              {projects[currentProjectIndex].title}
            </h3>
            <p
              style={{ fontFamily: 'Spline Sans Mono, monospace' }}
              className="text-sm text-[#1F1F1F]/60"
            >
              {projects[currentProjectIndex].description}
            </p>
          </Link>

          {/* Navigation Arrows */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={prevProject}
              className="p-3 rounded-full bg-[#97C2EC]/20 hover:bg-[#97C2EC]/40 transition-colors"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-6 h-6 text-[#1F1F1F]" />
            </button>
            <div className="flex gap-2">
              {projects.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentProjectIndex ? 'bg-[#97C2EC]' : 'bg-[#1F1F1F]/20'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={nextProject}
              className="p-3 rounded-full bg-[#97C2EC]/20 hover:bg-[#97C2EC]/40 transition-colors"
              aria-label="Next project"
            >
              <ChevronRight className="w-6 h-6 text-[#1F1F1F]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
