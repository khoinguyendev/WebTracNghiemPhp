import * as React from "react";
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";

export const Collapsible = CollapsiblePrimitive.Root;
export const CollapsibleTrigger = CollapsiblePrimitive.Trigger;
export const CollapsibleContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Content>>(
  ({ className = "", ...props }, ref) => (
    <CollapsiblePrimitive.Content
      ref={ref}
      className={`overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down ${className}`}
      {...props}
    />
  )
);

CollapsibleContent.displayName = "CollapsibleContent";


