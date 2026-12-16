import React, { useEffect } from "react";
import { Paper } from "@/components/ui/paper";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt: string;
  caption?: string;
}

export const ImageModal: React.FC<ImageModalProps> = ({
  isOpen,
  onClose,
  imageSrc,
  imageAlt,
  caption,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-8"
      style={{ background: "var(--ll-overlay-dim)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={imageAlt}
    >
      <Paper
        stock="photo"
        tape="both"
        tapeKind="masking"
        tilt={0.35}
        seed={`modal-${imageAlt}`}
        className="relative w-full max-w-5xl p-4 sm:p-6 animate-sheet-drop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-line-soft">
          <p className="font-script text-2xl font-bold text-ink truncate">
            {caption || imageAlt}
          </p>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close preview"
          >
            <Icon name="x" />
          </Button>
        </div>
        <div className="mt-4 flex items-center justify-center max-h-[75vh] overflow-auto bg-paper-shade/40 p-2 rounded-sm">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-auto h-auto max-w-full max-h-[70vh] object-contain"
          />
        </div>
      </Paper>
    </div>
  );
};

export default ImageModal;
