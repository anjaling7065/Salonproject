import React, { useState, useRef, useEffect } from "react";

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
  description?: string;
  key?: any;
}

export default function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  beforeLabel = "Before",
  afterLabel = "After",
  title,
  description,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {title && (
        <div className="mb-2">
          <h4 className="font-cinzel text-lg text-luxury-gold tracking-widest">{title}</h4>
          {description && <p className="font-sans text-xs text-luxury-gray mt-1 leading-relaxed">{description}</p>}
        </div>
      )}

      <div
        ref={containerRef}
        className="relative w-full aspect-video md:aspect-[16/10] overflow-hidden rounded-lg select-none border border-luxury-gold/20 shadow-xl cursor-ew-resize"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* After Image (Full background) */}
        <img
          src={afterUrl}
          alt="After Treatment"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute right-4 bottom-4 bg-luxury-beige-dark/90 text-luxury-black border border-luxury-gold/30 px-3 py-1 text-[10px] font-mono tracking-widest uppercase rounded">
          {afterLabel}
        </div>

        {/* Before Image (Clipped overlay) */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeUrl}
            alt="Before Treatment"
            className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
            style={{ width: containerRef.current?.getBoundingClientRect().width }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute left-4 bottom-4 bg-luxury-beige/95 text-luxury-black border border-luxury-gold/20 px-3 py-1 text-[10px] font-mono tracking-widest uppercase rounded">
            {beforeLabel}
          </div>
        </div>

        {/* Grab Handle */}
        <div
          className="absolute inset-y-0 w-1 bg-luxury-gold cursor-ew-resize select-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-luxury-white border-2 border-luxury-gold flex items-center justify-center shadow-lg">
            <span className="text-[10px] text-luxury-gold select-none font-bold">⇌</span>
          </div>
        </div>
      </div>
    </div>
  );
}
