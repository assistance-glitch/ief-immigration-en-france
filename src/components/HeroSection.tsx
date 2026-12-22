import { ArrowRight, ExternalLink } from 'lucide-react';
import { ASSOCIATION_INFO } from '../data/associationData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onStartOrientation: () => void;
}

export function HeroSection({ onStartOrientation }: HeroSectionProps) {
  return (
    <section id="accueil" className="border-b border-slate-200 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500 mb-5">
                <span>{ASSOCIATION_INFO.legalStatus}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Neuilly-sur-Seine</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Fondée en {ASSOCIATION_INFO.foundedYear}</span>
              </p>

              <h1
                className="font-serif font-semibold tracking-tight text-[#0F2942] leading-[1.1] max-w-xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)' }}
              >
                Vos démarches de séjour en France, accompagnées avec rigueur et humanité.
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-xl">
                Face à la dématérialisation des préfectures et aux exigences de la plateforme ANEF,
                nos juristes et conseillers vous assistent pour vos titres de séjour, visas,
                autorisations de travail et demandes de naturalisation.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartOrientation}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Demander un accompagnement</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={ASSOCIATION_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#0F2942] bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Page Facebook officielle</span>
                <ExternalLink className="w-4 h-4 text-slate-500" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/hero_ief_paris_counsel_1796918603034.jpg"
                alt="Conseillère juridique de l'association IEF Immigration en France accompagnant une personne dans l'étude de son dossier administratif"
                fallbackTitle="Accompagnement IEF Immigration en France"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bandeau opérationnel pleine largeur sous le split 2 colonnes */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-slate-500">Permanence téléphonique</p>
            <p className="mt-1 text-sm font-semibold text-[#0F2942] font-mono tabular-nums">
              {ASSOCIATION_INFO.hours}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Accueil direct</p>
            <a
              href={ASSOCIATION_INFO.phoneHref}
              className="mt-1 inline-block text-sm font-semibold text-[#1D4ED8] hover:underline font-mono tabular-nums"
            >
              {ASSOCIATION_INFO.phoneDisplay}
            </a>
          </div>
          <div>
            <p className="text-xs text-slate-500">Siège de l’association</p>
            <p className="mt-1 text-sm font-medium text-[#0F2942]">
              176 Av. Charles de Gaulle, 92200 Neuilly
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Communauté &amp; Actualités</p>
            <a
              href={ASSOCIATION_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2942] hover:text-[#1D4ED8] transition-colors"
            >
              <span>facebook.com/iefimmigration</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
