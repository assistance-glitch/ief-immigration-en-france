import { useState } from 'react';
import { ExternalLink, MessageCircle, ShieldCheck, EyeOff } from 'lucide-react';
import { ASSOCIATION_INFO, FACEBOOK_TOPICS } from '../data/associationData';
import { ResilientImage } from './ResilientImage';
import type { LegalTab } from './LegalNoticeModal';

type TopicFilter = 'Toutes' | 'ANEF' | 'Séjour & Visas' | 'Nationalité';

const FILTER_OPTIONS: TopicFilter[] = ['Toutes', 'ANEF', 'Séjour & Visas', 'Nationalité'];

interface FacebookCommunitySectionProps {
  facebookConsent: boolean;
  onFacebookConsentChange: (granted: boolean) => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export function FacebookCommunitySection({
  facebookConsent,
  onFacebookConsentChange,
  onOpenLegal,
}: FacebookCommunitySectionProps) {
  const [filter, setFilter] = useState<TopicFilter>('Toutes');

  const visibleTopics =
    filter === 'Toutes'
      ? FACEBOOK_TOPICS
      : FACEBOOK_TOPICS.filter((topic) => topic.category === filter);

  return (
    <section id="facebook" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bandeau éditorial communauté */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-slate-200">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-slate-500">
              <span>Communauté Facebook officielle</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>facebook.com/iefimmigration</span>
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F2942]">
              Suivez l’actualité réglementaire et nos conseils sur Facebook
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Notre page Facebook officielle relaye en continu les évolutions liées aux
              plateformes préfectorales, aux délais ANEF, aux permanences de l’association et
              aux points clés du droit au séjour en France.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={ASSOCIATION_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Rejoindre sur Facebook</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={ASSOCIATION_INFO.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#0F2942] bg-[#F8FAFC] border border-slate-200 hover:border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#1D4ED8]" />
                <span>Écrire via Messenger</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/community_workshop_neuilly_1796918604599.jpg"
                alt="Atelier d'information et d'orientation organisé par les conseillers de l'association IEF Immigration en France"
                fallbackTitle="Ateliers et permanences IEF"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Deux colonnes : rubriques Facebook filtrables + flux intégré facebook.com/iefimmigration */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-serif text-2xl font-semibold text-[#0F2942]">
                Thématiques relayées sur notre page
              </h3>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFilter(opt)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filter === opt
                        ? 'bg-white text-[#0F2942] shadow-sm'
                        : 'text-slate-600 hover:text-[#0F2942]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 divide-y divide-slate-200 border border-slate-200 rounded-xl bg-[#F8FAFC]">
              {visibleTopics.map((topic) => (
                <div key={topic.id} className="p-6">
                  <p className="text-xs font-medium text-slate-500">
                    <span>{topic.category}</span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>Page Facebook IEF</span>
                  </p>
                  <h4 className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#0F2942]">
                    {topic.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{topic.excerpt}</p>
                  <a
                    href={ASSOCIATION_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
                  >
                    <span>{topic.actionLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Flux officiel Facebook Page Plugin avec contrôle d'affichage */}
          <div className="lg:col-span-5">
            <div className="border border-slate-200 rounded-xl bg-[#F8FAFC] overflow-hidden">
              <div className="px-5 py-4 bg-white border-b border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#0F2942]">
                    Flux direct Facebook
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">@iefimmigration</p>
                </div>
                {facebookConsent && (
                  <button
                    type="button"
                    onClick={() => onFacebookConsentChange(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0F2942] border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Désactiver le flux</span>
                  </button>
                )}
              </div>

              {facebookConsent ? (
                <div className="p-4 bg-white flex flex-col items-center">
                  <div className="w-full max-w-[500px] overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                    <iframe
                      title="Fil d'actualité officiel Facebook IEF Immigration en France"
                      src={ASSOCIATION_INFO.facebookEmbedUrl}
                      width="500"
                      height="520"
                      className="w-full border-0 overflow-hidden block"
                      scrolling="no"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-3 text-xs text-slate-500 text-center leading-relaxed">
                    Flux fourni par Meta Platforms Ireland Limited. Si votre navigateur bloque les
                    contenus tiers, consultez directement{' '}
                    <a
                      href={ASSOCIATION_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#1D4ED8] hover:underline"
                    >
                      la page Facebook IEF Immigration en France
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <div className="p-7 sm:p-8 text-center space-y-4">
                  <div className="w-10 h-10 mx-auto rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#1D4ED8]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#0F2942]">
                      Contenu externe Facebook protégé
                    </p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Par respect pour votre vie privée (recommandations CNIL / RGPD), le fil
                      Facebook intégré n’est pas chargé automatiquement. L’activer transmet votre
                      adresse IP à Meta Platforms Ireland Limited et peut déposer des cookies tiers.
                    </p>
                  </div>
                  <div className="pt-2 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => onFacebookConsentChange(true)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
                    >
                      <span>Autoriser et afficher le fil Facebook</span>
                    </button>
                    <a
                      href={ASSOCIATION_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F2942] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      <span>Ouvrir facebook.com/iefimmigration</span>
                      <ExternalLink className="w-4 h-4 text-slate-500" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-500">
                    Vous pouvez modifier votre choix à tout moment dans{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('cookies')}
                      className="text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      Cookies &amp; traceurs
                    </button>
                    .
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
