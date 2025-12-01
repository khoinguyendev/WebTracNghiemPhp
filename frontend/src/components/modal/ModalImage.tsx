import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import Button from "../ui/button";

type Props = {
  link: string;
};

const ModalImage = ({ link }: Props) => {
  const [open, setOpen] = useState(false);

  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const isDragging = useRef(false);
  const start = useRef({ x: 0, y: 0 });
  const lastPos = useRef({ x: 0, y: 0 });

  // giới hạn vị trí khi zoom > 1
  const clampPosition = (x: number, y: number) => {
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img) return { x, y };

    const rect = container.getBoundingClientRect();
    const imgRect = img.getBoundingClientRect();

    const maxX = Math.max((imgRect.width - rect.width) / 2, 0);
    const maxY = Math.max((imgRect.height - rect.height) / 2, 0);

    return {
      x: Math.min(Math.max(x, -maxX), maxX),
      y: Math.min(Math.max(y, -maxY), maxY),
    };
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((prev) => {
      let next = e.deltaY < 0 ? prev + 0.1 : prev - 0.1;
      next = Math.min(Math.max(next, 1), 5);
      if (next === 1) {
        setPosition({ x: 0, y: 0 });
        lastPos.current = { x: 0, y: 0 };
      }
      return next;
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom <= 1) return;
    isDragging.current = true;
    start.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;

    const newPos = clampPosition(lastPos.current.x + dx, lastPos.current.y + dy);
    setPosition(newPos);
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    lastPos.current = { ...position };
  };

  // const resetView = () => {
  //   setZoom(1);
  //   setPosition({ x: 0, y: 0 });
  //   lastPos.current = { x: 0, y: 0 };
  // };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="text-sm">Tip: Click vào đây để xem rõ hơn</button>
      </DialogTrigger>
      <DialogContent
        aria-label="image"
        className="max-w-[600px] md:max-w-[900px] fixed inset-0 w-screen h-[95vh] p-0 flex flex-col items-center justify-center bg-black/90"
      >
        <DialogTitle />
        <DialogDescription className="sr-only">Image preview</DialogDescription>
  
        <div
          ref={containerRef}
          className="relative flex items-center justify-center w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <img
            ref={imgRef}
            src={link}
            alt="question"
            draggable={false}
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
              transformOrigin: "center center",
              transition: isDragging.current ? "none" : "transform 0.1s ease-out",
            }}
            className="select-none pointer-events-none max-h-[90vh] object-cover"
          />
        </div>
  
        <div className="absolute bottom-4 flex justify-center gap-2">
          <Button variant="destructive" onClick={() => setOpen(false)}>
            Đóng
          </Button>
        </div>
      </DialogContent>
      
    </Dialog>
  );
};

export default ModalImage;
