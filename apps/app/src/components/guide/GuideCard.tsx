"use client";

import { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Button } from "@myapp/ui/components/button";
import { Badge } from "@myapp/ui/components/badge";
import { Download, ExternalLink, FileSpreadsheet, Lightbulb, CheckCircle } from "lucide-react";
import { cn } from "@myapp/ui/lib/utils";

interface GuideStep {
  title: string;
  description: string;
  completed?: boolean;
}

interface GuideCardProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  variant?: "default" | "success" | "info" | "warning";
  steps?: GuideStep[];
  actions?: Array<{
    label: string;
    href?: string;
    onClick?: () => void;
    variant?: "default" | "outline" | "secondary";
    icon?: ReactNode;
    download?: boolean;
  }>;
  className?: string;
}

const VARIANT_CONFIG = {
  default: {
    cardClass: "border-gray-200",
    iconClass: "text-gray-600",
    badgeVariant: "secondary" as const,
  },
  success: {
    cardClass: "border-green-200 bg-green-50",
    iconClass: "text-green-600",
    badgeVariant: "default" as const,
  },
  info: {
    cardClass: "border-blue-200 bg-blue-50",
    iconClass: "text-blue-600",
    badgeVariant: "default" as const,
  },
  warning: {
    cardClass: "border-amber-200 bg-amber-50",
    iconClass: "text-amber-600",
    badgeVariant: "destructive" as const,
  },
};

export function GuideCard({
  title,
  description,
  icon = <Lightbulb className="w-5 h-5" />,
  variant = "default",
  steps,
  actions,
  className,
}: GuideCardProps) {
  const config = VARIANT_CONFIG[variant];

  return (
    <Card className={cn(config.cardClass, className)}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className={config.iconClass}>{icon}</div>
          {title}
        </CardTitle>
        {description && <CardDescription className="text-sm">{description}</CardDescription>}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 단계별 가이드 */}
        {steps && steps.length > 0 && (
          <div className="space-y-3">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-xs font-medium text-gray-600 mt-0.5 flex-shrink-0">
                  {step.completed ? <CheckCircle className="w-4 h-4 text-green-600" /> : index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-sm font-medium",
                      step.completed ? "text-green-800 line-through" : "text-gray-900"
                    )}
                  >
                    {step.title}
                  </p>
                  <p className={cn("text-xs mt-1", step.completed ? "text-green-600" : "text-gray-600")}>
                    {step.description}
                  </p>
                </div>
                {step.completed && (
                  <Badge variant={config.badgeVariant} className="text-xs">
                    완료
                  </Badge>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 액션 버튼들 */}
        {actions && actions.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {actions.map((action, index) => (
              <Button
                key={index}
                variant={action.variant || "outline"}
                size="sm"
                asChild={!!action.href}
                onClick={action.onClick}
                className="flex items-center gap-2"
              >
                {action.href ? (
                  <a href={action.href} download={action.download} className="flex items-center gap-2">
                    {action.icon}
                    {action.label}
                  </a>
                ) : (
                  <>
                    {action.icon}
                    {action.label}
                  </>
                )}
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
