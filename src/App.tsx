import { useEffect, useState } from 'react';
import { Chapter01Opportunity } from './components/Chapter01Opportunity';
import { Chapter02Audit } from './components/Chapter02Audit';
import { Chapter03Competitors } from './components/Chapter03Competitors';
import { Chapter04Architecture } from './components/Chapter04Architecture';
import { Chapter05Discovery } from './components/Chapter05Discovery';
import { Chapter06Content } from './components/Chapter06Content';
import { Chapter07Commercial } from './components/Chapter07Commercial';
import { Chapter08Activation } from './components/Chapter08Activation';
import { ConsultationModal } from './components/ConsultationModal';
import { DreamSpaceIntro } from './components/DreamSpaceIntro';
import { HeaderNav } from './components/HeaderNav';

function shouldAutostartProposal(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [introComplete, setIntroComplete] = useState<boolean>(shouldAutostartProposal);
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultNotes, setConsultNotes] = useState('');

  useEffect(() => {
    document.body.dataset.proposalState = introComplete ? 'proposal' : 'intro';
  }, [introComplete]);

  const handleCompleteIntro = () => {
    setIntroComplete(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayIntro = () => {
    setIntroComplete(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  const handleExploreArchitecture = () => {
    const el = document.getElementById('architecture');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenConsult = (prefillNotes = '') => {
    setConsultNotes(prefillNotes);
    setConsultOpen(true);
  };

  if (!introComplete) {
    return <DreamSpaceIntro onComplete={handleCompleteIntro} />;
  }

  return (
    <div className="min-h-screen bg-[#0D0D10] text-[#F3EFE6]">
      <HeaderNav onOpenConsult={() => handleOpenConsult('')} />

      <main>
        <Chapter01Opportunity
          onDownloadPdf={handleDownloadPdf}
          onExploreArchitecture={handleExploreArchitecture}
        />
        <Chapter02Audit />
        <Chapter03Competitors />
        <Chapter04Architecture />
        <Chapter05Discovery />
        <Chapter06Content />
        <Chapter07Commercial onOpenConsult={() => handleOpenConsult('')} />
        <Chapter08Activation
          onDownloadPdf={handleDownloadPdf}
          onOpenConsult={() => handleOpenConsult('')}
          onClaimAllocation={() =>
            handleOpenConsult(
              'Claiming BYHLAUNCH complimentary first Karachi workshop & finished space production shoot allocation.',
            )
          }
          onReplayIntro={handleReplayIntro}
        />
      </main>

      <ConsultationModal
        isOpen={consultOpen}
        initialNotes={consultNotes}
        onClose={() => setConsultOpen(false)}
      />
    </div>
  );
}
