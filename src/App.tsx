/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { DossierChecklistTool } from './components/DossierChecklistTool';
import { FacebookCommunitySection } from './components/FacebookCommunitySection';
import { FaqAndContactSection } from './components/FaqAndContactSection';
import { Footer } from './components/Footer';
import { LegalNoticeModal, type LegalTab } from './components/LegalNoticeModal';

const FB_CONSENT_STORAGE_KEY = 'ief_facebook_consent_v1';

export default function App() {
  const [selectedGuideId, setSelectedGuideId] = useState('renouvellement-anef');
  const [prefilledProcedure, setPrefilledProcedure] = useState('');
  const [prefilledSummary, setPrefilledSummary] = useState('');
  const [legalOpen, setLegalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab>('mentions');
  const [facebookConsent, setFacebookConsent] = useState<boolean>(() => {
    try {
      return localStorage.getItem(FB_CONSENT_STORAGE_KEY) === 'granted';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FB_CONSENT_STORAGE_KEY, facebookConsent ? 'granted' : 'denied');
    } catch {
      // Ignore storage error
    }
  }, [facebookConsent]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectGuideFromServices = (guideId: string) => {
    setSelectedGuideId(guideId);
    scrollToSection('simulateur');
  };

  const handleTransferToContact = (procedureLabel: string, checkedSummary: string) => {
    setPrefilledProcedure(procedureLabel);
    setPrefilledSummary(checkedSummary);
    scrollToSection('contact');
  };

  const handleOpenLegal = (tab: LegalTab) => {
    setLegalTab(tab);
    setLegalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header onBookClick={() => scrollToSection('contact')} />
      <main className="flex-1">
        <HeroSection onStartOrientation={() => scrollToSection('contact')} />
        <ServicesSection onSelectGuide={handleSelectGuideFromServices} />
        <DossierChecklistTool
          selectedGuideId={selectedGuideId}
          onSelectGuideId={setSelectedGuideId}
          onTransferToContact={handleTransferToContact}
        />
        <FacebookCommunitySection
          facebookConsent={facebookConsent}
          onFacebookConsentChange={setFacebookConsent}
          onOpenLegal={handleOpenLegal}
        />
        <FaqAndContactSection
          prefilledProcedure={prefilledProcedure}
          prefilledSummary={prefilledSummary}
          onOpenLegal={handleOpenLegal}
        />
      </main>
      <Footer onOpenLegal={handleOpenLegal} />
      <LegalNoticeModal
        isOpen={legalOpen}
        activeTab={legalTab}
        onTabChange={setLegalTab}
        onClose={() => setLegalOpen(false)}
        facebookConsent={facebookConsent}
        onFacebookConsentChange={setFacebookConsent}
      />
    </div>
  );
}
