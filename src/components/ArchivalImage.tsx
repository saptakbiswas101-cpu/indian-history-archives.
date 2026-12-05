import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { ARCHIVAL_MEDIA } from '../data/assets';
import type { MediaAsset } from '../types/archive';

interface ArchivalImageProps {
  plateKey: MediaAsset['key'];
  alt?: string;
  className?: string;
  aspectClass?: string;
  showCaption?: boolean;
  figureNumber?: string;
  overlayScrim?: boolean;
}

export function ArchivalImage({
  plateKey,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  showCaption = false,
  figureNumber,
  overlayScrim = false,
}: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);
  const asset = ARCHIVAL_MEDIA[plateKey];

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative overflow-hidden bg-[#151311] border border-[#2B2620] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={asset.url}
            alt={alt || asset.caption}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#151311] px-6 text-center">
            <BookOpen className="mb-3 h-7 w-7 text-[#C8A252]/70" strokeWidth={1.25} />
            <p className="font-display text-lg text-[#F2ECE1]">{asset.archivalPlateNumber}</p>
            <p className="mt-1 max-w-xs text-xs text-[#9C9284]">{asset.caption}</p>
          </div>
        )}
        {overlayScrim && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0C0B]/85 via-[#0D0C0B]/30 to-transparent" />
        )}
      </div>
      {showCaption && (
        <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#9C9284]">
          <span className="italic">
            {figureNumber ? `${figureNumber} — ` : ''}
            {asset.caption}
          </span>
          <span className="font-mono text-[11px] text-[#7D7468]">{asset.archivalPlateNumber}</span>
        </figcaption>
      )}
    </figure>
  );
}
