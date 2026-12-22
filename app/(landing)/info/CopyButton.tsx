"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CopyButtonProps {
  text: string;
  label: string;
  iconOnly?: boolean;
}
export const CopyButton = ({ text, label, iconOnly }: CopyButtonProps) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (error) {
      console.error("Failed to copy", error);
    }
  };

  const Icon = copied ? CheckIcon : CopyIcon;

  return (
    <Button
      variant={iconOnly ? "ghost" : "secondary"}
      size={iconOnly ? "icon" : "sm"}
      onClick={onClick}
      aria-label={label}
      className="shrink-0"
    >
      <Icon aria-hidden className="size-4" />
      {!iconOnly && (
        <span className="ml-2">{copied ? "Copied" : "Copy"}</span>
      )}
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </Button>
  );
};
