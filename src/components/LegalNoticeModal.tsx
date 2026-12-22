import { useEffect } from 'react';
import { X, ExternalLink, ShieldCheck } from 'lucide-react';
import { ASSOCIATION_INFO } from '../data/associationData';

export type LegalTab = 'mentions' | 'rgpd' | 'cookies' | 'avertissement';

interface LegalNoticeModalProps {
  isOpen: boolean;
  activeTab: LegalTab;
  onTabChange: (tab: LegalTab) => void;
  onClose: () => void;
  facebookConsent: boolean;
  onFacebookConsentChange: (granted: boolean) => void;
}

const TABS: { id: LegalTab; label: string }[] = [
  { id: 'mentions', label: 'Mentions légales' },
  { id: 'rgpd', label: 'Confidentialité & RGPD' },
  { id: 'cookies', label: 'Cookies & traceurs' },
  { id: 'avertissement', label: 'Cadre légal' },
];

export function LegalNoticeModal({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
  facebookConsent,
  onFacebookConsentChange,
}: LegalNoticeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F2942]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Informations réglementaires · Conformité LCEN &amp; RGPD
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#0F2942]"
            >
              Mentions légales et protection des données
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre des mentions légales"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:text-[#0F2942] hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Sections réglementaires"
          className="px-6 pt-3 border-b border-slate-200 flex items-center gap-1 overflow-x-auto bg-[#F8FAFC] shrink-0"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`px-3.5 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#1D4ED8] text-[#0F2942]'
                    : 'border-transparent text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-sm leading-relaxed text-slate-700">
          {activeTab === 'mentions' && (
            <>
              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  1. Éditeur du site
                </h3>
                <p>
                  Conformément aux dispositions de l’article 6 de la loi n° 2004-575 du 21 juin
                  2004 pour la confiance dans l’économie numérique (LCEN), il est précisé
                  l’identité de l’éditeur du site{' '}
                  <span className="font-mono text-xs text-[#0F2942]">
                    ief-immigrationenfrance.fr
                  </span>{' '}
                  :
                </p>
                <dl className="mt-3 border border-slate-200 rounded-lg divide-y divide-slate-200 bg-[#F8FAFC]">
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Dénomination</dt>
                    <dd className="font-medium text-[#0F2942]">{ASSOCIATION_INFO.officialName}</dd>
                  </div>
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Statut juridique</dt>
                    <dd className="font-medium text-[#0F2942]">{ASSOCIATION_INFO.legalStatus}</dd>
                  </div>
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Date de création</dt>
                    <dd className="font-medium text-[#0F2942]">{ASSOCIATION_INFO.foundedDate}</dd>
                  </div>
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Numéro RNA</dt>
                    <dd className="font-medium text-[#0F2942] font-mono tabular-nums">
                      {ASSOCIATION_INFO.rna}
                    </dd>
                  </div>
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">SIREN / SIRET (siège)</dt>
                    <dd className="font-medium text-[#0F2942] font-mono tabular-nums">
                      {ASSOCIATION_INFO.siren} · {ASSOCIATION_INFO.siret}
                    </dd>
                  </div>
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Code NAF / APE</dt>
                    <dd className="font-medium text-[#0F2942] font-mono tabular-nums">
                      {ASSOCIATION_INFO.ape}
                    </dd>
                  </div>
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Parution JOAFE</dt>
                    <dd className="font-medium text-[#0F2942]">
                      {ASSOCIATION_INFO.joafeDate} (n° {ASSOCIATION_INFO.joafePublication})
                    </dd>
                  </div>
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Siège social</dt>
                    <dd className="font-medium text-[#0F2942] sm:text-right">
                      {ASSOCIATION_INFO.address}
                    </dd>
                  </div>
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Contact e-mail</dt>
                    <dd className="font-medium text-[#1D4ED8]">
                      <a href={`mailto:${ASSOCIATION_INFO.email}`} className="hover:underline">
                        {ASSOCIATION_INFO.email}
                      </a>
                    </dd>
                  </div>
                  <div className="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Téléphone</dt>
                    <dd className="font-medium text-[#0F2942] font-mono tabular-nums">
                      {ASSOCIATION_INFO.phoneDisplay}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  2. Direction de la publication
                </h3>
                <p>
                  La direction de la publication est assurée par{' '}
                  <strong className="text-[#0F2942]">{ASSOCIATION_INFO.publicationDirector}</strong>,
                  en qualité de directeur de la publication de l’association{' '}
                  {ASSOCIATION_INFO.officialName}, joignable à l’adresse{' '}
                  <a
                    href={`mailto:${ASSOCIATION_INFO.email}`}
                    className="text-[#1D4ED8] hover:underline"
                  >
                    {ASSOCIATION_INFO.email}
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  3. Hébergement
                </h3>
                <p>
                  Ce site est hébergé sur l’infrastructure cloud de Google Cloud Platform (Cloud
                  Run, région Europe — Google Cloud EMEA Limited, 70 Sir John Rogerson’s Quay,
                  Dublin 2, Irlande / Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA
                  94043, États-Unis). En cas de migration vers un autre hébergeur, cette mention
                  devra être mise à jour.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  4. Propriété intellectuelle
                </h3>
                <p>
                  L’ensemble des textes, visuels, mises en page et éléments graphiques présents
                  sur ce site est protégé par le Code de la propriété intellectuelle. Toute
                  reproduction ou représentation, totale ou partielle, sans l’autorisation écrite
                  préalable de l’association {ASSOCIATION_INFO.officialName} est interdite.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  5. Droit applicable et médiation
                </h3>
                <p>
                  Le présent site est soumis au droit français. Pour toute question relative à un
                  accompagnement ou pour signaler une difficulté, vous pouvez écrire à{' '}
                  <a
                    href={`mailto:${ASSOCIATION_INFO.email}`}
                    className="text-[#1D4ED8] hover:underline"
                  >
                    {ASSOCIATION_INFO.email}
                  </a>
                  .
                </p>
              </section>
            </>
          )}

          {activeTab === 'rgpd' && (
            <>
              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  Responsable du traitement
                </h3>
                <p>
                  L’association {ASSOCIATION_INFO.officialName} ({ASSOCIATION_INFO.address} —
                  contact :{' '}
                  <a
                    href={`mailto:${ASSOCIATION_INFO.email}`}
                    className="text-[#1D4ED8] hover:underline"
                  >
                    {ASSOCIATION_INFO.email}
                  </a>
                  ) est responsable du traitement des données personnelles collectées dans le
                  cadre de ses échanges avec les usagers et adhérents, conformément au Règlement
                  (UE) 2016/679 (RGPD) et à la loi Informatique et Libertés modifiée.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  Données traitées et finalités
                </h3>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong className="text-[#0F2942]">Outil de préparation de dossier :</strong>{' '}
                    les cases cochées sont enregistrées uniquement en local dans le navigateur de
                    votre appareil (<span className="font-mono text-xs">localStorage</span>). Elles
                    ne sont transmises à aucun serveur distant.
                  </li>
                  <li>
                    <strong className="text-[#0F2942]">Formulaire de contact :</strong> le site ne
                    transmet aucune donnée automatiquement à une base de données distante. Le
                    formulaire enregistre un brouillon local sur votre appareil afin de préparer
                    votre message vers votre messagerie e-mail ({ASSOCIATION_INFO.email}) ou
                    Facebook Messenger.
                  </li>
                  <li>
                    <strong className="text-[#0F2942]">Échanges par e-mail ou téléphone :</strong>{' '}
                    les coordonnées et informations communiquées volontairement servent
                    exclusivement à répondre à votre demande d’information ou d’accompagnement
                    administratif (base légale : consentement et exécution de mesures
                    précontractuelles ou associatives).
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  Durée de conservation et destinataires
                </h3>
                <p>
                  Les données échangées avec l’association sont accessibles uniquement aux
                  membres et conseillers habilités. Elles ne sont ni vendues ni cédées à des
                  tiers et sont conservées pendant la durée strictement nécessaire au suivi de
                  votre demande (et au maximum 3 ans après le dernier contact, sauf obligation
                  légale contraire).
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  Vos droits et réclamation
                </h3>
                <p>
                  Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation,
                  d’opposition et de portabilité de vos données. Pour exercer vos droits, écrivez à{' '}
                  <a
                    href={`mailto:${ASSOCIATION_INFO.email}`}
                    className="text-[#1D4ED8] hover:underline"
                  >
                    {ASSOCIATION_INFO.email}
                  </a>
                  . Vous pouvez également introduire une réclamation auprès de la{' '}
                  <a
                    href="https://www.cnil.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline"
                  >
                    <span>CNIL (www.cnil.fr)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  .
                </p>
              </section>
            </>
          )}

          {activeTab === 'cookies' && (
            <>
              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  Gestion des cookies et traceurs tiers
                </h3>
                <p>
                  Ce site n’utilise aucun cookie publicitaire ni outil de suivi analytique. Seul
                  le stockage technique local de votre navigateur est employé pour mémoriser
                  l’avancement de votre liste de pièces, votre brouillon de demande et vos
                  préférences d’affichage.
                </p>
              </section>

              <section className="p-4 rounded-lg border border-slate-200 bg-[#F8FAFC] space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#1D4ED8]" />
                      <h4 className="font-semibold text-[#0F2942]">
                        Flux intégré Facebook (Meta Platforms Ireland Limited)
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600">
                      Conformément aux recommandations de la CNIL, le fil d’actualité Facebook est
                      bloqué par défaut. L’activer autorise votre navigateur à contacter les
                      serveurs de Meta et peut entraîner le dépôt de cookies tiers.
                    </p>
                  </div>
                  <span className="text-xs font-medium whitespace-nowrap shrink-0 text-[#0F2942]">
                    {facebookConsent ? 'Autorisé' : 'Refusé'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onFacebookConsentChange(true)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      facebookConsent
                        ? 'bg-[#0F2942] text-white'
                        : 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                    }`}
                  >
                    Autoriser le flux Facebook
                  </button>
                  <button
                    type="button"
                    onClick={() => onFacebookConsentChange(false)}
                    className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-[#0F2942] hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Refuser / Désactiver
                  </button>
                </div>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  Ressources de polices typographiques
                </h3>
                <p>
                  Les polices d’affichage sont chargées via Google Fonts afin d’assurer une
                  lecture homogène sur tous les écrans. Aucun cookie de profilage n’est déposé
                  par ce biais par l’association.
                </p>
              </section>
            </>
          )}

          {activeTab === 'avertissement' && (
            <>
              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  Association indépendante — Pas de lien avec l’administration
                </h3>
                <p>
                  {ASSOCIATION_INFO.officialName} est une association loi 1901 à but non
                  lucratif et totalement indépendante. Elle n’est ni rattachée au ministère de
                  l’Intérieur, ni affiliée à une préfecture, un consulat ou à l’OFII.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  Distinction avec la profession d’avocat
                </h3>
                <p>
                  L’association propose un accompagnement d’orientation, d’information et d’aide
                  à la constitution administrative de dossiers. Ce site ne constitue pas un
                  cabinet d’avocats : les contenus et listes de pièces sont fournis à titre
                  indicatif et ne se substituent ni aux sources officielles de l’État (telles que{' '}
                  <a
                    href="https://www.service-public.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D4ED8] hover:underline"
                  >
                    service-public.fr
                  </a>{' '}
                  et{' '}
                  <a
                    href="https://administration-etrangers-en-france.interieur.gouv.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D4ED8] hover:underline"
                  >
                    ANEF
                  </a>
                  ), ni à une consultation juridique ou une représentation en justice assurée par
                  un avocat inscrit au barreau.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2942]">
                  Exactitude et mise à jour des informations
                </h3>
                <p>
                  Le droit des étrangers évoluant régulièrement, l’association veille à mettre à
                  jour ses guides pratiques mais ne peut garantir l’exhaustivité permanente des
                  pièces exigées par chaque préfecture. Vérifiez systématiquement les consignes
                  propres à votre département avant tout dépôt.
                </p>
              </section>
            </>
          )}
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-[#F8FAFC] flex items-center justify-between gap-4 shrink-0">
          <p className="text-xs text-slate-500">
            Dernière mise à jour : décembre 2026
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0F2942] hover:bg-[#173A5E] rounded-lg transition-colors cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
