import { useParams, Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const projectData: Record<string, any> = {
  "trimbin": {
    title: "TrimBin",
    subtitle: "A waste segregation system supporting appropriate meat disposal",
    hero: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/butcher%20final%20product.jpeg",
    context: "TrimBin addresses the challenge of butcher shops generate large amounts of meat waste, yet disposal practices are often shaped by fast-paced workplace routines and limited opportunities for waste segregation.",
    insight: "Observation revealed that disposal decisions were driven by workflow efficiency, with workers prioritising speed over waste separation during busy periods.",
    prototyping: {
      title: "Prototyping & Testing",
      description: "I fabricated the bin prototype using mild steel, plywood, and laser-cut components, shaping and assembling the structure through bending, spot welding, filing, sanding, and iterative measurement adjustments. Throughout the making process, I adapted the design in response to fabrication errors and material limitations, refining details such as the shelving, drawer flaps, and compartment structure to improve functionality and fit.",
      image: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/butcher%20process%20image.jpeg"
    },
    outcome: "The final TrimBin designa waste disposal system that separates meat trimmings, bloody liquid, recycling and general waste. This bin is intended to be attached to the workstation so the butcher can easily swipe their waste straight into the correct bin, therefore encouraging butchers to separate their waste correctly and is a more sustainable solution.",
    outcomeImage: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/butcher%20hero%20image.jpeg",
    reflection: "This project established observation-led research as a key part of my design process, demonstrating the importance of understanding behaviour in context."
  },
  "safe-halo": {
    title: "Safe Halo",
    subtitle: "A wearable safety system designed for emergency situations",
    hero: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/safe%20halo%20final%20image.jpeg",
    context: "Personal safety products often focus on self-defence, yet many people rely on friends and family for support during emergencies. Safe Halo was developed to provide quick access to trusted contacts in high-stress situations.",
    insight: "Research revealed that most participants would contact friends or family during an emergency, while 30% reported feeling uncomfortable with physically harming an attacker.",
    prototyping: {
      title: "Prototyping & Testing",
      description: "A range of form factors were prototyped and evaluated to test accessibility, ease of use and interaction under pressure. User feedback informed the final design direction.",
      image: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/safe%20halo%20process%20image.jpeg"
    },
    outcome: "Safe Halo is a wearable device paired with an app designed to provide rapid access to trusted contacts and tools during dangerous situations.",
    outcomeImage: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/safe%20halo%20hero%20image.jpeg",
    reflection: "This project reinforced the importance of designing around real user behaviours, demonstrating how thoughtful interactions can support decision-making under pressure."
  },
  "zensu": {
    title: "Zensu",
    subtitle: "A workplace call booth designed to improve privacy and focus in open-plan offices",
    hero: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/zensu%20outcome%20image.png",
    context: "Open-plan offices have created challenges for privacy and concentration, particularly for phone calls and video conferences. Zensu addresses this need for temporary, accessible private spaces.",
    insight: "Research revealed that 63% of respondents found privacy most difficult to achieve in work, university or school settings, while 91.7% struggled to find suitable spaces for private calls. Many respondents expressed a need for spaces that offered both privacy and reduced distractions.",
    prototyping: {
      title: "Prototyping & Testing",
      description: "Multiple prototypes were developed to test fan mechanisms, scale, user interaction and acoustic materials. User and tutor feedback helped refine the design, leading to a more compact wall-mounted booth that preserved the movement of the fan while improving usability and spatial efficiency.",
      image: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/zensu%20process.jpeg"
    },
    outcome: "Zensu is a compact call booth featuring traditional foldable Sensu fans and acoustic materials that enhance visual and acoustic privacy while creating a calm space for private conversations or decompression.",
    outcomeImage: "https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/hero%20image%20fan%20booth.png",
    reflection: "This project reinforced the importance of grounding design decisions in research and user feedback. It strengthened my interest in behaviour-focused design and demonstrated how thoughtful products can support wellbeing, privacy and emotional comfort in everyday environments."
  }
};

export default function ProjectDetail() {
  const { id } = useParams();
  const project = id ? projectData[id] : null;

  if (!project) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1
            style={{ fontFamily: 'Condiment, cursive' }}
            className="text-4xl text-[#1F1F1F] mb-4"
          >
            Project not found
          </h1>
          <Link
            to="/work"
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="text-[#97C2EC] hover:underline"
          >
            View all projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-8 pt-8">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-[#1F1F1F]/60 hover:text-[#97C2EC] transition-colors"
          style={{ fontFamily: 'Spline Sans Mono, monospace' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Work
        </Link>
      </div>

      {/* Hero Image */}
      <section className="max-w-6xl mx-auto px-8 py-12">
        <div className="aspect-[16/9] bg-[#F5F5F5] mb-12 overflow-hidden">
          <ImageWithFallback
            src={project.hero}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <h1
          style={{ fontFamily: 'Condiment, cursive' }}
          className="text-5xl md:text-7xl text-[#97C2EC] mb-4"
        >
          {project.title}
        </h1>
        <p
          style={{ fontFamily: 'Spline Sans Mono, monospace' }}
          className="text-xl text-[#1F1F1F]/70"
        >
          {project.subtitle}
        </p>
      </section>

      {/* Content Sections */}
      <section className="max-w-4xl mx-auto px-8 pb-24 space-y-16">
        {/* Context */}
        <div>
          <h2
            style={{ fontFamily: 'Condiment, cursive' }}
            className="text-3xl md:text-4xl text-[#97C2EC] mb-6"
          >
            Context
          </h2>
          <p
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="text-base text-[#1F1F1F] leading-relaxed"
          >
            {project.context}
          </p>
        </div>

        {/* User Insight */}
        <div className="bg-[#97C2EC]/10 p-12 rounded-lg">
          <h2
            style={{ fontFamily: 'Condiment, cursive' }}
            className="text-3xl md:text-4xl text-[#97C2EC] mb-6"
          >
            User Insight
          </h2>
          <p
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="text-base text-[#1F1F1F] leading-relaxed"
          >
            {project.insight}
          </p>
        </div>

        {/* Prototyping & Testing */}
        <div>
          <div className="aspect-[16/10] bg-[#F5F5F5] mb-6 overflow-hidden">
            <ImageWithFallback
              src={project.prototyping.image}
              alt={project.prototyping.title}
              className="w-full h-full object-cover"
            />
          </div>
          <h2
            style={{ fontFamily: 'Condiment, cursive' }}
            className="text-3xl md:text-4xl text-[#97C2EC] mb-6"
          >
            {project.prototyping.title}
          </h2>
          <p
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="text-base text-[#1F1F1F] leading-relaxed"
          >
            {project.prototyping.description}
          </p>
        </div>

        {/* Outcome */}
        <div>
          <div className="aspect-[16/10] bg-[#F5F5F5] mb-6 overflow-hidden">
            <ImageWithFallback
              src={project.outcomeImage}
              alt="Outcome"
              className="w-full h-full object-cover"
            />
          </div>
          <h2
            style={{ fontFamily: 'Condiment, cursive' }}
            className="text-3xl md:text-4xl text-[#97C2EC] mb-6"
          >
            Outcome
          </h2>
          <p
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="text-base text-[#1F1F1F] leading-relaxed"
          >
            {project.outcome}
          </p>
        </div>

        {/* Reflection */}
        <div className="bg-[#D6D0C2]/20 p-12 rounded-lg">
          <h2
            style={{ fontFamily: 'Condiment, cursive' }}
            className="text-3xl md:text-4xl text-[#97C2EC] mb-6"
          >
            Reflection
          </h2>
          <p
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="text-base text-[#1F1F1F] leading-relaxed"
          >
            {project.reflection}
          </p>
        </div>
      </section>

      {/* Next Project */}
      <section className="border-t border-[#1F1F1F]/10 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <Link
            to="/work"
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="inline-flex items-center gap-2 text-[#97C2EC] hover:underline"
          >
            View all projects →
          </Link>
        </div>
      </section>
    </div>
  );
}
