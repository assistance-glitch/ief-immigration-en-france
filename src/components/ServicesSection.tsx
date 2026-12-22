import { ArrowUpRight } from 'lucide-react';
import { INTERVENTION_PILLARS } from '../data/associationData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectGuide: (guideId: string) => void;
}

export function ServicesSection({ onSelectGuide }: ServicesSectionProps) {
  return (
    <section id="accompagnement" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Domaines d’intervention
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F2942]">
            Un appui juridique et technique à chaque étape de votre parcours
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Nos juristes et conseillers spécialisés en droit des étrangers analysent votre
            situation afin de sécuriser vos dépôts sur les téléservices officiels.
          </p>
        </div>

        {/* Grille asymétrique : pas de triple colonne symétrique générique */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {INTERVENTION_PILLARS.map((pillar, index) => {
            const isWide = index === 0 || index === 3;
            return (
              <article
                key={pillar.id}
                className={`${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                } flex flex-col justify-between bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8`}
              >
                <div>
                  {pillar.image && (
                    <div className="mb-6 aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                      <ResilientImage
                        src={pillar.image}
                        alt={pillar.imageAlt || pillar.title}
                        fallbackTitle={pillar.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <p className="text-xs font-medium text-slate-500">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#0F2942]">
                    {pillar.number} {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5">
                    {pillar.procedures.map((proc) => (
                      <li key={proc} className="text-sm text-slate-700 flex items-baseline gap-2.5">
                        <span aria-hidden="true" className="text-[#1D4ED8] font-mono text-xs">
                          —
                        </span>
                        <span>{proc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectGuide(pillar.guideId)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Préparer les pièces de ce dossier</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
