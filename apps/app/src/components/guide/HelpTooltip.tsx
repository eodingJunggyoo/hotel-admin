"use client";

import { ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@myapp/ui/components/tooltip";
import { HelpCircle, Info, AlertCircle } from "lucide-react";
import { cn } from "@myapp/ui/lib/utils";

interface HelpTooltipProps {
  content: ReactNode;
  children?: ReactNode;
  variant?: "info" | "help" | "warning";
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
}

const VARIANT_CONFIG = {
  info: {
    icon: Info,
    className: "text-blue-500 hover:text-blue-600",
  },
  help: {
    icon: HelpCircle,
    className: "text-gray-500 hover:text-gray-600",
  },
  warning: {
    icon: AlertCircle,
    className: "text-amber-500 hover:text-amber-600",
  },
};

export function HelpTooltip({ content, children, variant = "help", side = "top", className }: HelpTooltipProps) {
  const config = VARIANT_CONFIG[variant];
  const Icon = config.icon;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          {children || (
            <button
              type="button"
              className={cn(
                "inline-flex items-center justify-center w-4 h-4 rounded-full transition-colors",
                config.className,
                className
              )}
            >
              <Icon className="w-3 h-3" />
            </button>
          )}
        </TooltipTrigger>
        <TooltipContent side={side} className="max-w-xs">
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
