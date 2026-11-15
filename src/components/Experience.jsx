import { Globe2 } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import SectionHeader from './common/SectionHeader';
import GlassCard from './common/GlassCard';
import { DATA } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 lg:px-20 relative z-10 scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge={DATA.experience.badge}
          title={DATA.experience.title}
          subtitle="Where I’m applying my skills and growing as an engineer."
        />

        <div className="space-y-6">
          {DATA.experience.items.map((item) => (
            <GlassCard key={`${item.company}-${item.role}`} className="relative overflow-hidden">
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-cyan-400 to-blue-500" />
              <div className="pl-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-cyan-400">{item.period}</p>
                    <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">{item.role}</h3>
                    <p className="mt-1 text-base text-gray-300">{item.company}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${item.company} website`}
                      title="Company website"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      <Globe2 className="h-4 w-4" />
                    </a>
                    <a
                      href={item.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${item.company} on LinkedIn`}
                      title="Company LinkedIn"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      <FaLinkedin className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-3 text-sm leading-relaxed text-gray-400 sm:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
