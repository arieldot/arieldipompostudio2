import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function About() {
  return (
    <div className="pt-24">
      <section className="max-w-5xl mx-auto px-8 py-24">
        {/* Mobile Layout - Image first, then text */}
        <div className="md:hidden">
          <h1
            style={{ fontFamily: 'Condiment, cursive' }}
            className="text-5xl text-[#1F1F1F] mb-12"
          >
            About
          </h1>

          <div className="flex justify-center mb-12">
            <div className="w-3/4 max-w-sm">
              <div className="aspect-[3/4] bg-[#F5F5F5] mb-6">
                <ImageWithFallback
                  src="https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/headshot%202.JPG"
                  alt="Ariel Di Pompo"
                  className="w-full h-full object-cover"
                />
              </div>
              <p
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
                className="text-sm text-[#1F1F1F]/60 text-center"
              >
                Based in London, England
              </p>
            </div>
          </div>

          <div
            style={{ fontFamily: 'Spline Sans Mono, monospace' }}
            className="space-y-6 text-[#1F1F1F] leading-relaxed"
          >
            <p>
              I'm Ariel Di Pompo, a product designer with a research-led and human-centred approach to design. My practice explores how products, services and experiences can influence behaviour, support wellbeing and respond to real user needs.
            </p>

            <h2
              style={{ fontFamily: 'Condiment, cursive' }}
              className="text-3xl pt-8 pb-4"
            >
              Design Approach
            </h2>

            <p>
              Through observation, user research and iterative prototyping, I investigate how people interact with the world around them and translate these insights into thoughtful design outcomes. I am particularly interested in behaviour change, accessibility and creating experiences that feel intuitive, engaging and meaningful.
            </p>

            <h2
              style={{ fontFamily: 'Condiment, cursive' }}
              className="text-3xl pt-8 pb-4"
            >
              Currently
            </h2>

            <p>
              I am currently completing a BA in Product & Furniture Design at Chelsea College of Arts, where my work has evolved from physical products to behaviour-led service design.
            </p>
          </div>
        </div>

        {/* Desktop Layout - Text on left, image on right */}
        <div className="hidden md:grid md:grid-cols-5 gap-16">
          <div className="col-span-3">
            <h1
              style={{ fontFamily: 'Condiment, cursive' }}
              className="text-6xl text-[#1F1F1F] mb-12"
            >
              About
            </h1>

            <div
              style={{ fontFamily: 'Spline Sans Mono, monospace' }}
              className="space-y-6 text-[#1F1F1F] leading-relaxed"
            >
              <p>
                I'm Ariel Di Pompo, a product designer with a research-led and human-centred approach to design. My practice explores how products, services and experiences can influence behaviour, support wellbeing and respond to real user needs.
              </p>

              <h2
                style={{ fontFamily: 'Condiment, cursive' }}
                className="text-3xl pt-8 pb-4"
              >
                Design Approach
              </h2>

              <p>
                Through observation, user research and iterative prototyping, I investigate how people interact with the world around them and translate these insights into thoughtful design outcomes. I am particularly interested in behaviour change, accessibility and creating experiences that feel intuitive, engaging and meaningful.
              </p>

              <h2
                style={{ fontFamily: 'Condiment, cursive' }}
                className="text-3xl pt-8 pb-4"
              >
                Currently
              </h2>

              <p>
                I am currently completing a BA in Product & Furniture Design at Chelsea College of Arts, where my work has evolved from physical products to behaviour-led service design.
              </p>
            </div>
          </div>

          <div className="col-span-2">
            <div className="sticky top-32">
              <div className="aspect-[3/4] bg-[#F5F5F5] mb-6">
                <ImageWithFallback
                  src="https://pub-8fb51cf21330437db5b4400209ec36ab.r2.dev/headshot%202.JPG"
                  alt="Ariel Di Pompo"
                  className="w-full h-full object-cover"
                />
              </div>
              <p
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
                className="text-sm text-[#1F1F1F]/60"
              >
                Based in London, England
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
