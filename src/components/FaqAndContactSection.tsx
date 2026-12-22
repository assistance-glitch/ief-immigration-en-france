import { useEffect, useState, FormEvent } from 'react';
import { ChevronDown, CheckCircle2, Mail, Phone, MapPin, MessageCircle, Trash2 } from 'lucide-react';
import { ASSOCIATION_INFO, FAQ_ITEMS } from '../data/associationData';
import type { LegalTab } from './LegalNoticeModal';

interface FaqAndContactSectionProps {
  prefilledProcedure: string;
  prefilledSummary: string;
  onOpenLegal: (tab: LegalTab) => void;
}

interface SavedInquiry {
  fullName: string;
  email: string;
  phone: string;
  procedure: string;
  submittedAt: string;
}

const INQUIRY_STORAGE_KEY = 'ief_last_inquiry_v1';

export function FaqAndContactSection({
  prefilledProcedure,
  prefilledSummary,
  onOpenLegal,
}: FaqAndContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [procedure, setProcedure] = useState('Renouvellement de titre de séjour');
  const [message, setMessage] = useState('');
  const [rgpdAccepted, setRgpdAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(() => {
    try {
      const saved = localStorage.getItem(INQUIRY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (prefilledProcedure) {
      setProcedure(prefilledProcedure);
    }
    if (prefilledSummary) {
      setMessage(prefilledSummary);
      setSubmitted(null);
    }
  }, [prefilledProcedure, prefilledSummary]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Veuillez indiquer votre nom et prénom.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse e-mail valide.';
    }
    if (phone.trim() && !/^[+\d\s().-]{8,20}$/.test(phone.trim())) {
      nextErrors.phone = 'Le numéro de téléphone saisi semble incomplet.';
    }
    if (message.trim().length < 15) {
      nextErrors.message = 'Merci de décrire brièvement votre situation (15 caractères minimum).';
    }
    if (!rgpdAccepted) {
      nextErrors.rgpd =
        'Veuillez accepter le traitement de vos informations pour préparer votre demande.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleDeleteLocalDraft = () => {
    try {
      localStorage.removeItem(INQUIRY_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setSubmitted(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record: SavedInquiry = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      procedure,
      submittedAt: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage error
    }
    setSubmitted(record);
  };

  const mailtoHref = `mailto:${ASSOCIATION_INFO.email}?subject=${encodeURIComponent(
    `Demande d'accompagnement — ${procedure}`
  )}&body=${encodeURIComponent(
    `Nom : ${fullName || 'À préciser'}\nTéléphone : ${phone || 'À préciser'}\n\nSituation :\n${message}`
  )}`;

  return (
    <>
      {/* À propos & FAQ */}
      <section id="questions" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-slate-500">
              À propos de l’association
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F2942]">
              Une équipe engagée depuis 2022 aux côtés des ressortissants étrangers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              I.E.F. Immigration en France rassemble des juristes et conseillers familiers du
              droit des étrangers et de la nationalité. Nous agissons avec méthode pour éviter les
              erreurs de procédure et rompre l’isolement face au tout-numérique.
            </p>

            <dl className="mt-8 border-t border-slate-200 divide-y divide-slate-200 text-sm">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-slate-500">Statut juridique</dt>
                <dd className="font-medium text-[#0F2942] text-right">Association loi 1901</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-slate-500">Numéro RNA</dt>
                <dd className="font-medium text-[#0F2942] font-mono tabular-nums">
                  {ASSOCIATION_INFO.rna}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-slate-500">SIREN</dt>
                <dd className="font-medium text-[#0F2942] font-mono tabular-nums">
                  {ASSOCIATION_INFO.siren}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-slate-500">Création</dt>
                <dd className="font-medium text-[#0F2942] font-mono tabular-nums">
                  {ASSOCIATION_INFO.foundedDate}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-slate-500">Permanence</dt>
                <dd className="font-medium text-[#0F2942] font-mono tabular-nums">
                  7j/7 · 09h00 – 19h00
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-slate-500 leading-relaxed">
              Association indépendante (hors service public et hors cabinet d’avocats).{' '}
              <button
                type="button"
                onClick={() => onOpenLegal('mentions')}
                className="text-[#1D4ED8] hover:underline cursor-pointer"
              >
                Consulter les mentions légales
              </button>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-serif text-2xl font-semibold text-[#0F2942]">
              Questions fréquentes
            </h3>

            <div className="mt-6 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#0F2942]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Prise de rendez-vous */}
      <section id="contact" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500">
                Contact &amp; Rendez-vous
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F2942]">
                Exposez votre situation à un conseiller
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Nous répondons à vos demandes d’orientation par téléphone 7j/7, par messagerie
                Facebook Messenger ou par courrier électronique.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#0F2942]">Siège social</p>
                  <p className="text-slate-600">{ASSOCIATION_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#0F2942]">Ligne téléphonique (7j/7 · 9h–19h)</p>
                  <a
                    href={ASSOCIATION_INFO.phoneHref}
                    className="text-[#1D4ED8] hover:underline font-mono tabular-nums"
                  >
                    {ASSOCIATION_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#0F2942]">Adresse e-mail</p>
                  <a
                    href={`mailto:${ASSOCIATION_INFO.email}`}
                    className="text-[#1D4ED8] hover:underline break-all"
                  >
                    {ASSOCIATION_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#0F2942]">Messagerie Facebook</p>
                  <a
                    href={ASSOCIATION_INFO.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D4ED8] hover:underline"
                  >
                    m.me/iefimmigration
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#0F2942]">
                      Demande préparée pour {submitted.fullName}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Enregistrée le {submitted.submittedAt} pour : {submitted.procedure}.
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-700 bg-white border border-slate-200 rounded-lg p-4">
                  Pour finaliser la transmission immédiate de votre demande auprès de la permanence,
                  envoyez ce récapitulatif via votre messagerie ou contactez-nous directement sur
                  Facebook Messenger ou par téléphone au{' '}
                  <span className="font-mono font-medium">{ASSOCIATION_INFO.phoneDisplay}</span>.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Envoyer par e-mail à l’association
                  </a>
                  <a
                    href={ASSOCIATION_INFO.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#0F2942] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Ouvrir Facebook Messenger
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-[#0F2942] cursor-pointer"
                  >
                    Modifier ma demande
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteLocalDraft}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 hover:text-red-800 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Effacer le brouillon local</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="ief-fullname"
                      className="block text-sm font-medium text-[#0F2942]"
                    >
                      Nom et prénom *
                    </label>
                    <input
                      id="ief-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex. Amira Benali"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F2942] placeholder:text-slate-400 focus:border-[#1D4ED8]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ief-email"
                      className="block text-sm font-medium text-[#0F2942]"
                    >
                      Adresse e-mail *
                    </label>
                    <input
                      id="ief-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.fr"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F2942] placeholder:text-slate-400 focus:border-[#1D4ED8]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="ief-phone"
                      className="block text-sm font-medium text-[#0F2942]"
                    >
                      Téléphone
                    </label>
                    <input
                      id="ief-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+33 6 00 00 00 00"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F2942] placeholder:text-slate-400 focus:border-[#1D4ED8]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ief-procedure"
                      className="block text-sm font-medium text-[#0F2942]"
                    >
                      Objet de la démarche
                    </label>
                    <select
                      id="ief-procedure"
                      value={procedure}
                      onChange={(e) => setProcedure(e.target.value)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F2942] focus:border-[#1D4ED8]"
                    >
                      <option value="Renouvellement de titre de séjour">
                        Renouvellement de titre de séjour
                      </option>
                      <option value="Passage vers salarié, entrepreneur ou talent">
                        Changement de statut / Autorisation de travail
                      </option>
                      <option value="Demande d’acquisition de la nationalité française">
                        Naturalisation / Nationalité française
                      </option>
                      <option value="Visa long séjour ou regroupement familial">
                        Visa long séjour / Regroupement familial
                      </option>
                      <option value="Blocage ANEF ou convocation préfecture">
                        Blocage ANEF / Suivi préfecture
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ief-message"
                    className="block text-sm font-medium text-[#0F2942]"
                  >
                    Résumé de votre situation *
                  </label>
                  <textarea
                    id="ief-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez votre département, votre titre actuel et l'échéance de votre démarche..."
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F2942] placeholder:text-slate-400 focus:border-[#1D4ED8]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                  )}
                </div>

                <div className="space-y-2 pt-1">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rgpdAccepted}
                      onChange={(e) => setRgpdAccepted(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                    />
                    <span className="text-xs leading-relaxed text-slate-600">
                      J’accepte que les informations saisies soient utilisées uniquement pour
                      préparer ma demande de contact auprès de l’association (stockage local dans
                      mon navigateur avant envoi volontaire par e-mail ou Messenger).{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('rgpd')}
                        className="text-[#1D4ED8] hover:underline font-medium cursor-pointer"
                      >
                        Politique de confidentialité &amp; RGPD
                      </button>
                      .
                    </span>
                  </label>
                  {errors.rgpd && <p className="text-xs text-red-700">{errors.rgpd}</p>}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Aucune donnée n’est envoyée à un serveur caché.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Valider ma demande
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
