"use client";

import { useTransition } from "react";
import { Button } from "../ui/button";

interface LanguageToggleProps {
  currentLocale: string;
  setCurrentLocale: (locale: string) => void;
}

export default function LanguageToggle({
  currentLocale,
  setCurrentLocale,
}: LanguageToggleProps) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    const newLocale = currentLocale === "en" ? "ar" : "en";
    startTransition(() => {
      setCurrentLocale(newLocale);
    });
  };

  return (
    <Button
      onClick={handleToggle}
      disabled={isPending}
      className="p-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
    >
      {isPending
        ? "Switching..."
        : `Switch to ${currentLocale === "en" ? "Arabic" : "English"}`}
    </Button>
  );
}
