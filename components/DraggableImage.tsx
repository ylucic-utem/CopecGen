import React, { useRef, useState, useEffect } from 'react';
import { LayoutImage } from '../types';

interface DraggableImageProps {
  image: LayoutImage;
  containerRef: React.RefObject<HTMLDivElement>;
  onUpdate: (id: string, updates: Partial<LayoutImage>) => void;
}

export const DraggableImage: React.FC<DraggableImageProps> = ({ image, containerRef, onUpdate }) => {
  const [isSelected, setIsSelected] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  
  // Drag state
  const isDragging = useRef(false);
  const startDragPos = useRef({ x: 0, y: 0 });
  const startImgPos = useRef({ x: 0, y: 0 });

  // Resize state
  const isResizing = useRef(false);
  const startResizePos = useRef({ x: 0, y: 0 });
  const startImgSize = useRef({ w: 0 });

  useEffect(() => {
    const handleUp = () => {
      isDragging.current = false;
      isResizing.current = false;
    };
    
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const containerWidth = containerRect.width;
      const containerHeight = containerRect.height;

      if (isDragging.current) {
        const dxPx = e.clientX - startDragPos.current.x;
        const dyPx = e.clientY - startDragPos.current.y;
        
        // Convert px delta to % delta
        const dxPct = (dxPx / containerWidth) * 100;
        const dyPct = (dyPx / containerHeight) * 100;

        onUpdate(image.id, {
          x: startImgPos.current.x + dxPct,
          y: startImgPos.current.y + dyPct,
        });
      }

      if (isResizing.current) {
         const dxPx = e.clientX - startResizePos.current.x;
         // Convert px to % width
         const dxPct = (dxPx / containerWidth) * 100;
         const newWidth = Math.max(5, startImgSize.current.w + dxPct); // Min 5% width
         
         onUpdate(image.id, {
             width: newWidth
         });
      }
    };

    window.addEventListener('mouseup', handleUp);
    window.addEventListener('mousemove', handleMove);

    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [image.id, containerRef, onUpdate]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent deselecting if clicking on image
    e.preventDefault();
    setIsSelected(true);
    isDragging.current = true;
    startDragPos.current = { x: e.clientX, y: e.clientY };
    startImgPos.current = { x: image.x, y: image.y };
  };

  const handleResizeDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    isResizing.current = true;
    isDragging.current = false; // Priority to resize
    startResizePos.current = { x: e.clientX, y: e.clientY };
    startImgSize.current = { w: image.width };
  };

  // Click outside to deselect
  useEffect(() => {
      const clickHandler = (e: MouseEvent) => {
          if (elementRef.current && !elementRef.current.contains(e.target as Node)) {
              setIsSelected(false);
          }
      };
      document.addEventListener('mousedown', clickHandler);
      return () => document.removeEventListener('mousedown', clickHandler);
  }, []);

  return (
    <div
      ref={elementRef}
      className={`absolute cursor-move group ${isSelected ? 'z-50' : 'z-10'}`}
      style={{
        left: `${image.x}%`,
        top: `${image.y}%`,
        width: `${image.width}%`,
        aspectRatio: `${image.aspectRatio}`,
      }}
      onMouseDown={handleMouseDown}
    >
      <img 
        src={image.url} 
        className={`w-full h-full object-cover pointer-events-none ${isSelected ? 'ring-2 ring-blue-500' : 'hover:ring-1 hover:ring-blue-300'}`}
        alt="Freeform"
      />
      
      {/* Resize Handle - Only visible when selected and not printing */}
      {isSelected && (
        <div 
            className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full cursor-se-resize shadow-md border-2 border-white print:hidden"
            onMouseDown={handleResizeDown}
        />
      )}
    </div>
  );
};
