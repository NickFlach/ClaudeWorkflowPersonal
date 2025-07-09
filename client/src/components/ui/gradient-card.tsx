import * as React from "react";
import { cn } from "@/lib/utils";

interface GradientCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "cyan" | "purple" | "amber";
  children: React.ReactNode;
}

const variantStyles = {
  default: "from-blue-500 to-cyan-500",
  cyan: "from-cyan-400 to-blue-500",
  purple: "from-purple-500 to-pink-500",
  amber: "from-amber-400 to-orange-500",
};

export function GradientCard({ 
  className, 
  variant = "default", 
  children, 
  ...props 
}: GradientCardProps) {
  return (
    <div 
      className={cn(
        "relative group cursor-pointer transition-transform hover:scale-105",
        className
      )}
      {...props}
    >
      {/* Gradient border */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-r p-[2px] rounded-xl",
        variantStyles[variant]
      )}>
        <div className="h-full w-full bg-gray-900 rounded-[10px]" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}

export function GradientCardContent({ 
  className, 
  children, 
  ...props 
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={cn("p-6 h-full", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function GradientCardHeader({ 
  className, 
  children, 
  ...props 
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={cn("flex items-center gap-3 mb-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function GradientCardIcon({ 
  className,
  variant = "default",
  children, 
  ...props 
}: React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "cyan" | "purple" | "amber" }) {
  return (
    <div 
      className={cn(
        "w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
