import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

export function AboutModal({ open, onClose }: ModalProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].modals;

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--art-frame-bg, #F5E9C7)',
          borderColor: 'var(--art-frame-border, #9D9676)'
        }}
        className="relative w-full max-w-md border-2 rounded-[26px] p-7 text-center shadow-2xl backdrop-blur-md transition-colors duration-1000"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onClose();
          }}
          aria-label={copy.aboutCloseAria}
          style={{ color: 'var(--ui-accent)' }}
          className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} p-1.5 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors`}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex justify-center mb-3">
          <div className="w-[74px] h-[122px] overflow-hidden flex items-center justify-center">
            <img
              src={resolveAssetUrl('/assets/aistudio/logo_c7a0e443.png')}
              alt={UI_COPY[lang].footer.logoAlt}
              className="w-[218%] max-w-none shrink-0"
            />
          </div>
        </div>

        <h2 id="about-modal-title" style={{ color: 'var(--ui-text-color)' }} className="text-2xl font-black mb-2">
          {copy.aboutTitle}
        </h2>

        <p style={{ color: 'var(--ui-subtext)' }} className="text-sm leading-relaxed mb-4">
          {copy.aboutDesc}
        </p>

        <div
          style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
          className="border rounded-2xl py-3 px-4 mb-4 flex items-center justify-center gap-3.5 shadow-xs"
        >
          <div
            style={{ borderColor: 'var(--ui-card-border)' }}
            className="w-16 h-16 rounded-full overflow-hidden border-2 bg-black/5 shrink-0 shadow-xs"
          >
            <img
              src={resolveAssetUrl('/assets/aistudio/image_82daf650.png')}
              alt={copy.creatorNameAlt}
              className="w-full h-full object-cover object-[52%_56%] -rotate-90 scale-110"
            />
          </div>
          <p style={{ color: 'var(--ui-text-color)' }} className="text-base font-extrabold">
            {copy.aboutCreator}
          </p>
        </div>

        <p style={{ color: 'var(--ui-subtext)' }} className="text-xs leading-relaxed mb-5">
          {copy.aboutFeatures}
        </p>

        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onClose();
          }}
          style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
          className="w-full py-2.5 rounded-full font-bold text-sm transition-colors"
        >
          {copy.close}
        </button>
      </div>
    </div>
  );
}

export function ContactModal({ open, onClose }: ModalProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].modals;

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--art-frame-bg, #F5E9C7)',
          borderColor: 'var(--art-frame-border, #9D9676)'
        }}
        className="relative w-full max-w-md border-2 rounded-[26px] p-7 text-center shadow-2xl backdrop-blur-md transition-colors duration-1000"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onClose();
          }}
          aria-label={copy.contactCloseAria}
          style={{ color: 'var(--ui-accent)' }}
          className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} p-1.5 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors`}
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="contact-modal-title" style={{ color: 'var(--ui-text-color)' }} className="text-xl font-black mb-2">
          {copy.contactTitle}
        </h2>
        <p style={{ color: 'var(--ui-subtext)' }} className="text-sm mb-4">
          {copy.contactSubtitle}
        </p>

        <div className="space-y-2.5 text-start text-sm mb-5">
          <div
            style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
            className="border rounded-xl px-4 py-2.5 flex items-center justify-between shadow-xs"
          >
            <span style={{ color: 'var(--ui-subtext)' }}>{copy.emailLabel}</span>
            <span style={{ color: 'var(--ui-text-color)' }} className="font-bold" dir="ltr">hello@artsy-edu.ir</span>
          </div>
          <div
            style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
            className="border rounded-xl px-4 py-2.5 flex items-center justify-between shadow-xs"
          >
            <span style={{ color: 'var(--ui-subtext)' }}>{copy.instagramLabel}</span>
            <span style={{ color: 'var(--ui-text-color)' }} className="font-bold" dir="ltr">@artsy.iran</span>
          </div>
          <div
            style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
            className="border rounded-xl px-4 py-2.5 flex items-center justify-between shadow-xs"
          >
            <span style={{ color: 'var(--ui-subtext)' }}>{copy.telegramLabel}</span>
            <span style={{ color: 'var(--ui-text-color)' }} className="font-bold" dir="ltr">@artsy_channel</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onClose();
          }}
          style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
          className="w-full py-2.5 rounded-full font-bold text-sm transition-colors"
        >
          {copy.gotIt}
        </button>
      </div>
    </div>
  );
}
