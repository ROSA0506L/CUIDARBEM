import React from 'react';

interface MobileViewportFrameProps {
  children: React.ReactNode;
  bordered?: boolean;
}

export function MobileViewportFrame({ children, bordered = false }: MobileViewportFrameProps) {
  return (
    <div className="min-h-[calc(100vh-56px)] w-full bg-light-surface-container/60 dark:bg-dark-surface-container/40 md:py-gutter-xl flex flex-col items-center justify-start">
      <div
        className={`min-h-[calc(100vh-56px)] md:min-h-[780px] w-full max-w-[390px] mx-auto bg-light-surface dark:bg-dark-surface md:rounded-xl md:border-2 md:border-light-outline-variant md:dark:border-dark-outline-variant ${
          bordered ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest' : ''
        } overflow-hidden flex flex-col`}
      >
        {children}
      </div>
    </div>
  );
}
