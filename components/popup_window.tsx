import React, { useEffect, useRef } from 'react';

interface PopUps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const Troll: React.FC<PopUps> = ({ isOpen, onClose, title, children }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal(); // Opens as a modal with a backdrop
    } else {
      dialog.close();
    }
  }, [isOpen]);

  // Close when clicking outside the modal box (on the backdrop)
  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose} // Syncs state if user presses the Escape key
      onClick={handleBackdropClick}
      className="rounded-lg p-0 shadow-xl backdrop:bg-black/50"
    >
      <div className="p-6 min-w-[300px] bg-white">
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <h2 className="text-lg font-semibold">{title || 'Never Gonna Give You Up, Never Gonna Let You Down'}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black font-bold"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div>{children}</div>
      </div>
    </dialog>
  );
};
