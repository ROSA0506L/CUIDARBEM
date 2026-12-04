import React, { useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

interface MedicationImageProps {
  src?: string;
  alt: string;
  className?: string;
  label?: string;
}

export function MedicationImage({
  src,
  alt,
  className = 'w-16 h-16 rounded-md object-cover border border-light-outline-variant shrink-0',
  label,
}: MedicationImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${className} bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col items-center justify-center text-light-primary dark:text-dark-primary p-2 text-center`}
        role="img"
        aria-label={alt}
      >
        <MaterialIcon name="medication" className="text-[28px]" filled />
        {label && (
          <span className="font-label text-[11px] leading-tight mt-1 line-clamp-1">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
