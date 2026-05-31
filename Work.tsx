import { Link } from "react-router";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const allProjects = [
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
  {
    id: "trivelle",
    title: "Trivelle",
    image: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/trivelle.jpeg",
    description: "A decorative trivet combining fuctionality and aesthetics"
  },
  {
    id: "ottoman",
    title: "Ottoman",
    image: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/ottoman.jpeg",
    description: "A collaborative furniture project transforming donated AGC furniture into a multifunctional ottoman"
  },
  {
    id: "weave",
    title: "Weave",
    image: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/weave.jpeg",
    description: "A ceramic vase inspired by the word 'weave'"
  },
];

export default function Work() {
  return (
    <div className="pt-24">
      <section className="max-w-7xl mx-auto px-8 py-24">
        <div className="mb-16">
          <h1
            style={{ fontFamily: 'Condiment, cursive' }}
            className="text-6xl text-[#1F1F1F] mb-6"
          >
            All Projects
          </h1>
          <p
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="text-base text-[#1F1F1F]/70 max-w-2xl"
          >
            A collection of human-centred design work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {allProjects.map((project) => {
            const hasDetailPage = ['trimbin', 'safe-halo', 'zensu'].includes(project.id);

            if (hasDetailPage) {
              return (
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
                    className="text-sm text-[#1F1F1F]/60 hidden md:block"
                  >
                    {project.description}
                  </p>
                </Link>
              );
            }

            return (
              <div key={project.id}>
                <div className="aspect-[3/4] bg-[#F5F5F5] mb-4 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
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
                  className="text-sm text-[#1F1F1F]/60 hidden md:block"
                >
                  {project.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
