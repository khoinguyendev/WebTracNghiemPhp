import * as React from "react";

type ButtonVariant = "default" | "secondary" | "ghost" | "destructive"|"warning";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2";
    const variants: Record<ButtonVariant, string> = {
      // Use standard Tailwind colors for maximum reliability, regardless of theme tokens
      default: "bg-blue-600 text-white hover:bg-blue-700",
      secondary: "bg-gray-100 text-slate-900 hover:bg-gray-200",
      ghost: "bg-transparent hover:bg-gray-100",
      destructive: "bg-red-600 text-white hover:bg-red-700",
      warning:"bg-yellow-400 text-white hover:bg-yellow-500"
    };

    return (
      <button ref={ref} className={`${base} ${variants[variant]} ${className}`} {...props} />
    );
  }
);

Button.displayName = "Button";

export default Button;


