import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogOverlay(props: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      {...props}
      className={`fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out ${props.className ?? ""}`}
    />
  );
}

interface DialogContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  width?: string;      // ví dụ "w-[90vw]" hoặc "w-full"
  maxWidth?: string;   // ví dụ "max-w-4xl"
}
export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className = "", children, width = "w-[90vw]", maxWidth = "max-w-lg", ...props }, ref) => (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        {...props}
        className={`fixed left-1/2 top-1/2 z-50 ${width} ${maxWidth} -translate-x-1/2 -translate-y-1/2 rounded-lg border p-6 shadow-lg card ${className}`}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
);
DialogContent.displayName = "DialogContent";
export const DialogTitle = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title> & { asChild?: boolean }
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    {...props}
    className={`text-xl font-bold tracking-tight text-primary ${className}`}
  >
    {children}
  </DialogPrimitive.Title>
))
DialogTitle.displayName = "DialogTitle"


export const DialogDescription = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description> & { asChild?: boolean }
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    {...props}
    className={`text-xl font-bold tracking-tight text-primary ${className}`}
  >
    {children}
  </DialogPrimitive.Description>
))
DialogDescription.displayName = "DialogDescription"
export function DialogHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="mt-1 text-sm muted">{description}</p>}
    </div>
  );
}


