import { Mail, Instagram, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-24">
      <section className="max-w-4xl mx-auto px-8 py-24">
        <h1
          style={{ fontFamily: 'Condiment, cursive' }}
          className="text-4xl md:text-6xl text-[#1F1F1F] mb-12"
        >
          Let's Connect
        </h1>

        <p
          style={{ fontFamily: 'Spline Sans Mono, monospace' }}
          className="text-base text-[#1F1F1F]/70 mb-16 max-w-2xl"
        >
          I'm always interested in discussing behaviour-led design, collaborating on meaningful projects, or simply connecting with other designers and researchers.
        </p>

        <div className="space-y-8">
          <a
            href="mailto:ariel.di.pompo04@gmail.com"
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-12 bg-[#97C2EC]/20 rounded-full flex items-center justify-center group-hover:bg-[#97C2EC]/40 transition-colors">
              <Mail className="w-5 h-5 text-[#1F1F1F]" />
            </div>
            <div>
              <p
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
                className="text-sm text-[#1F1F1F]/60 mb-1"
              >
                Email
              </p>
              <p
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
                className="text-base text-[#1F1F1F] group-hover:text-[#97C2EC] transition-colors"
              >
                ariel.di.pompo04@gmail.com
              </p>
            </div>
          </a>

          <a
            href="https://www.instagram.com/byarieldipo/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-12 bg-[#97C2EC]/20 rounded-full flex items-center justify-center group-hover:bg-[#97C2EC]/40 transition-colors">
              <Instagram className="w-5 h-5 text-[#1F1F1F]" />
            </div>
            <div>
              <p
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
                className="text-sm text-[#1F1F1F]/60 mb-1"
              >
                Instagram
              </p>
              <p
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
                className="text-base text-[#1F1F1F] group-hover:text-[#97C2EC] transition-colors"
              >
                @byarieldipo
              </p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/ariel-di-pompo/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-12 bg-[#97C2EC]/20 rounded-full flex items-center justify-center group-hover:bg-[#97C2EC]/40 transition-colors">
              <Linkedin className="w-5 h-5 text-[#1F1F1F]" />
            </div>
            <div>
              <p
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
                className="text-sm text-[#1F1F1F]/60 mb-1"
              >
                LinkedIn
              </p>
              <p
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
                className="text-base text-[#1F1F1F] group-hover:text-[#97C2EC] transition-colors"
              >
                Ariel Di Pompo
              </p>
            </div>
          </a>
        </div>

        <div
          className="mt-24 pt-12 border-t border-[#1F1F1F]/10"
          style={{ fontFamily: 'Spline Sans Mono, monospace' }}
        >
          <p className="text-sm text-[#1F1F1F]/40">
            © 2026 Ariel Di Pompo. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}
