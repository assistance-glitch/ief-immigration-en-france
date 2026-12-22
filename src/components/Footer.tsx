import { ExternalLink } from 'lucide-react';
import { ASSOCIATION_INFO } from '../data/associationData';
import type { LegalTab } from './LegalNoticeModal';

interface FooterProps {
  onOpenLegal: (tab: LegalTab) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#0F2942] text-slate-200 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-semibold text-white">
              {ASSOCIATION_INFO.name}
            </p>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-sm">
              {ASSOCIATION_INFO.legalStatus}, fondée le {ASSOCIATION_INFO.foundedDate}.
              Accompagnement indépendant des ressortissants étrangers dans leurs démarches
              administratives en France.
            </p>
            <p className="mt-3 text-xs text-slate-400 font-mono tabular-nums">
              RNA {ASSOCIATION_INFO.rna} · SIREN {ASSOCIATION_INFO.siren}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-medium text-slate-400">Navigation</p>
            <ul className="space-y-2">
              <li>
                <a href="#accompagnement" className="hover:text-white transition-colors">
                  Accompagnement
                </a>
              </li>
              <li>
                <a href="#simulateur" className="hover:text-white transition-colors">
                  Préparer son dossier
                </a>
              </li>
              <li>
                <a href="#facebook" className="hover:text-white transition-colors">
                  Page Facebook
                </a>
              </li>
              <li>
                <a href="#questions" className="hover:text-white transition-colors">
                  Questions fréquentes
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Prendre rendez-vous
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs font-medium text-slate-400">Coordonnées officielles</p>
            <p className="text-slate-200">{ASSOCIATION_INFO.address}</p>
            <p className="font-mono tabular-nums text-slate-200">
              <a href={ASSOCIATION_INFO.phoneHref} className="hover:text-white">
                {ASSOCIATION_INFO.phoneDisplay}
              </a>{' '}
              ({ASSOCIATION_INFO.hours})
            </p>
            <p>
              <a
                href={`mailto:${ASSOCIATION_INFO.email}`}
                className="text-slate-200 hover:text-white break-all"
              >
                {ASSOCIATION_INFO.email}
              </a>
            </p>
            <div className="pt-2">
              <a
                href={ASSOCIATION_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:underline"
              >
                <span>facebook.com/iefimmigration</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 space-y-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('mentions')}
              className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
            >
              Mentions légales
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('rgpd')}
              className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
            >
              Confidentialité &amp; RGPD
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
            >
              Cookies &amp; traceurs
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('avertissement')}
              className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
            >
              Cadre légal
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-3 border-t border-white/10">
            <p>© {new Date().getFullYear()} {ASSOCIATION_INFO.officialName} — Tous droits réservés.</p>
            <p>Association indépendante (non affiliée à l’État, aux préfectures ni à un cabinet d’avocats).</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
