import { useState } from 'react';
import { Tag, X } from 'lucide-react';

export default function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      id="promo-banner-srotovne-k9x2m4"
      className="bg-[#ea580c] text-white py-3 px-4 relative"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-sm font-medium">
        <Tag className="w-4 h-4 shrink-0" />
        <span>
          <strong>Akce – Šrotovné:</strong> Přineste staré nářadí a získejte slevu{' '}
          <strong>5 – 15 %</strong> na nový nákup!
        </span>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/20 rounded transition-colors"
          aria-label="Zavřít oznámení"
          id="promo-banner-close-v3b7n1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
