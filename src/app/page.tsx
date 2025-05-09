"use client";
import { Button } from "@/components/ui/button";
import { DarkLightToggle } from "@/components/theme-toggle/ToggleTheme";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTheme } from "next-themes";
// import { useLocale, useTranslations } from "next-intl";
// import { useEffect, useState } from "react";
// import LanguageToggle from "@/components/language-toggle/LanguageToggle";

export default function Home() {
  const { theme, setTheme } = useTheme();
  // const t = useTranslations("Page");
  // const locale = useLocale();
  // const [currentLocale, setCurrentLocale] = useState(locale);

  // useEffect(() => {
  //   document.documentElement.lang = currentLocale;
  //   document.documentElement.dir = currentLocale === "ar" ? "rtl" : "ltr";
  // }, [currentLocale]);

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {/* <h1>{t("title")}</h1> */}
        {/* <p>{t("description")}</p> */}
        <h1>LogiHub Test</h1>
        <h2>LogiHub Test</h2>
        <DarkLightToggle />
        <Textarea />
        <Select onValueChange={(value) => setTheme(value)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder={theme} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select>
        <Button>Test</Button>
        <RadioGroup defaultValue="option-one">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="option-one" />
            <Label htmlFor="option-one">Option One</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Option Two</Label>
          </div>
        </RadioGroup>
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
              Yes. It adheres to the WAI-ARIA design pattern.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* <LanguageToggle
          currentLocale={currentLocale}
          setCurrentLocale={setCurrentLocale}
        /> */}
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center"></footer>
    </div>
  );
}
