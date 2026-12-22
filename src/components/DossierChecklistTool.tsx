import { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw, ArrowRight } from 'lucide-react';
import { PROCEDURE_GUIDES } from '../data/associationData';

interface DossierChecklistToolProps {
  selectedGuideId: string;
  onSelectGuideId: (id: string) => void;
  onTransferToContact: (procedureLabel: string, checkedSummary: string) => void;
}

const STORAGE_KEY = 'ief_dossier_checklist_v1';

export function DossierChecklistTool({
  selectedGuideId,
  onSelectGuideId,
  onTransferToContact,
}: DossierChecklistToolProps) {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedMap]);

  const activeGuide =
    PROCEDURE_GUIDES.find((g) => g.id === selectedGuideId) || PROCEDURE_GUIDES[0];

  const totalItems = activeGuide.items.length;
  const completedCount = activeGuide.items.filter((item) => checkedMap[item.id]).length;
  const completionPct = Math.round((completedCount / totalItems) * 100);

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetActiveGuide = () => {
    setCheckedMap((prev) => {
      const next = { ...prev };
      activeGuide.items.forEach((item) => {
        delete next[item.id];
      });
      return next;
    });
  };

  const buildSummaryText = () => {
    const missing = activeGuide.items
      .filter((item) => !checkedMap[item.id])
      .map((item) => `- [À réunir] ${item.label}`);
    const ready = activeGuide.items
      .filter((item) => checkedMap[item.id])
      .map((item) => `- [Prêt] ${item.label}`);
    return [
      `Démarche : ${activeGuide.title}`,
      `Progression : ${completedCount}/${totalItems} pièces prêtes`,
      ...(ready.length ? ['Pièces disponibles :', ...ready] : []),
      ...(missing.length ? ['Pièces restantes :', ...missing] : []),
    ].join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="simulateur" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-slate-500">
              Outil pratique d’orientation
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F2942]">
              Vérifiez vos pièces avant votre dépôt
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Sélectionnez votre situation pour consulter la liste indicative des justificatifs
              et préparer votre rendez-vous avec nos conseillers.
            </p>
          </div>

          <div className="text-left lg:text-right shrink-0">
            <p className="text-xs text-slate-500">Avancement du dossier</p>
            <p className="mt-1 font-mono text-2xl font-medium text-[#0F2942] tabular-nums">
              {completedCount}/{totalItems} ({completionPct}%)
            </p>
          </div>
        </div>

        {/* Sélecteur segmenté fonctionnel */}
        <div
          role="tablist"
          aria-label="Choisir le type de démarche"
          className="mt-8 flex flex-wrap gap-2 p-1.5 bg-slate-200/70 rounded-xl w-full lg:w-fit"
        >
          {PROCEDURE_GUIDES.map((guide) => {
            const isActive = guide.id === activeGuide.id;
            return (
              <button
                key={guide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectGuideId(guide.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#0F2942] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                {guide.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Liste interactive */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2942]">
                  {activeGuide.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  <span>{activeGuide.platform}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>Délai conseillé : {activeGuide.typicalWindow}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={resetActiveGuide}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0F2942] border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Réinitialiser</span>
              </button>
            </div>

            {activeGuide.items.map((item) => {
              const checked = Boolean(checkedMap[item.id]);
              return (
                <label
                  key={item.id}
                  className="flex items-start gap-4 p-5 sm:px-7 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(item.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${
                      checked
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span
                      className={`block text-sm sm:text-base font-medium transition-colors ${
                        checked ? 'text-slate-400 line-through' : 'text-[#0F2942]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="block mt-1 text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>

          {/* Panneau latéral d'action */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-slate-500">Recommandation IEF</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {activeGuide.summary}
              </p>
            </div>

            <div className="pt-5 border-t border-slate-200 space-y-3">
              <button
                type="button"
                onClick={() =>
                  onTransferToContact(activeGuide.title, buildSummaryText())
                }
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Faire vérifier ce dossier</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F2942] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>Liste copiée</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-500" />
                    <span>Copier le récapitulatif</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Votre progression est enregistrée automatiquement sur cet appareil pendant votre
              préparation.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
