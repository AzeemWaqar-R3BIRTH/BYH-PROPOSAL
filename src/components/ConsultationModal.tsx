import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { AGENCY_CONFIG } from '../data/byhProposalData';
import {
  validateConsultationForm,
  type ConsultationFormInput,
} from '../utils/proposalLogic';

interface ConsultationModalProps {
  isOpen: boolean;
  initialNotes?: string;
  onClose: () => void;
}

const SCOPE_OPTIONS = [
  'Full 6 Month Growth Retainer (PKR 350,000)',
  'Four Division Content & Production Engine',
  'Social Media, Local SEO & Paid Lead Generation',
  'Trade & Architect B2B Positioning Program',
];

export function ConsultationModal({ isOpen, initialNotes = '', onClose }: ConsultationModalProps) {
  const [form, setForm] = useState<ConsultationFormInput>({
    fullName: '',
    contact: '',
    projectScope: SCOPE_OPTIONS[0],
    notes: initialNotes,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationFormInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        notes: initialNotes,
      }));
    }
  }, [isOpen, initialNotes]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateConsultationForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const whatsappSummaryUrl = `${AGENCY_CONFIG.whatsappUrl}?text=${encodeURIComponent(
    `Hello Rex Media, I am ${form.fullName} from B.Y.H World. We would like to discuss: ${form.projectScope}. Contact: ${form.contact}. ${form.notes}`,
  )}`;

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-4 sm:py-6 no-print"
    >
      <div className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-lg border border-white/15 bg-[#151519] p-5 sm:p-8 text-[#F3EFE6] shadow-2xl">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close consultation modal"
          className="absolute right-4 top-4 rounded-md p-1.5 text-[#B5AFA4] hover:bg-white/10 hover:text-[#F3EFE6] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="space-y-1.5 pr-8">
              <p className="text-xs font-medium text-[#DFB55B]">
                Rex Media × B.Y.H World
              </p>
              <h2
                id="consult-modal-title"
                className="font-display text-2xl font-semibold text-[#F3EFE6]"
              >
                Book Strategy & Scope Alignment Call
              </h2>
              <p className="text-xs text-[#B5AFA4]">
                Confirm preferred scope modules and share your contact details to schedule a session with Rex Media.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="consult-name" className="block text-xs font-semibold text-[#F3EFE6]">
                Your Name
              </label>
              <input
                id="consult-name"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="e.g. Bilal / B.Y.H World Leadership"
                className="w-full rounded-md border border-white/15 bg-[#0D0D10] px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] placeholder:text-[#7A756D] focus:border-[#C8942B] focus:outline-none"
              />
              {errors.fullName && (
                <p className="text-xs text-[#F28B82]">{errors.fullName}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="consult-contact" className="block text-xs font-semibold text-[#F3EFE6]">
                WhatsApp Number or Email
              </label>
              <input
                id="consult-contact"
                type="text"
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                placeholder="+92 300 ... or your@email.com"
                className="w-full rounded-md border border-white/15 bg-[#0D0D10] px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] placeholder:text-[#7A756D] focus:border-[#C8942B] focus:outline-none"
              />
              {errors.contact && (
                <p className="text-xs text-[#F28B82]">{errors.contact}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="consult-scope" className="block text-xs font-semibold text-[#F3EFE6]">
                Priority Engagement Focus
              </label>
              <select
                id="consult-scope"
                value={form.projectScope}
                onChange={(e) => setForm({ ...form, projectScope: e.target.value })}
                className="w-full rounded-md border border-white/15 bg-[#0D0D10] px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] focus:border-[#C8942B] focus:outline-none"
              >
                {SCOPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.projectScope && (
                <p className="text-xs text-[#F28B82]">{errors.projectScope}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="consult-notes" className="block text-xs font-semibold text-[#F3EFE6]">
                Showroom / Workshop Notes (Optional)
              </label>
              <textarea
                id="consult-notes"
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Share preferred shoot dates, Karachi studio location, or priority divisions..."
                className="w-full rounded-md border border-white/15 bg-[#0D0D10] px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] placeholder:text-[#7A756D] focus:border-[#C8942B] focus:outline-none"
              />
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 sm:gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="min-h-[44px] sm:min-h-0 rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-[#F3EFE6] hover:border-[#C8942B] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] sm:min-h-0 rounded-md bg-[#C8942B] px-5 py-2.5 text-xs font-semibold text-[#111114] hover:bg-[#DFB55B] transition-colors cursor-pointer"
              >
                Confirm Request
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-5 py-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 text-[#DFB55B] shrink-0" />
              <div>
                <h2
                  id="consult-modal-title"
                  className="font-display text-2xl font-semibold text-[#F3EFE6]"
                >
                  Brief Prepared for Rex Media
                </h2>
                <p className="text-xs text-[#B5AFA4]">
                  {form.fullName} · {form.projectScope}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#B5AFA4]">
              Your scope summary is ready. Send it immediately via WhatsApp or email to lock in a strategy call with Rex Media.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappSummaryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-[#C8942B] px-5 py-2.5 text-xs font-semibold text-[#111114] hover:bg-[#DFB55B] transition-colors"
              >
                Send via WhatsApp
              </a>
              <a
                href={`mailto:${AGENCY_CONFIG.email}?subject=${encodeURIComponent(`B.Y.H World Strategy Call: ${form.fullName}`)}&body=${encodeURIComponent(`Scope: ${form.projectScope}\nContact: ${form.contact}\nNotes: ${form.notes}`)}`}
                className="inline-flex items-center justify-center rounded-md border border-white/20 bg-[#1B1B20] px-4 py-2.5 text-xs font-semibold text-[#F3EFE6] hover:border-[#C8942B]"
              >
                Email Rex Media
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="ml-auto text-xs font-medium text-[#B5AFA4] hover:text-[#F3EFE6] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
