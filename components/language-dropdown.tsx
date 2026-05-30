"use client";

import * as React from "react";
import { Languages } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/animate-ui/components/radix/dropdown-menu";
import { Button } from "@/components/ui/button";

const languages = [
  { value: "km", label: "Khmer", nativeLabel: "ខ្មែរ", flag: "🇰🇭" },
  { value: "en", label: "English", nativeLabel: "English", flag: "🇬🇧" },
  { value: "zh", label: "Chinese", nativeLabel: "中文", flag: "🇨🇳" },
];

export function LanguageDropdown() {
  const [language, setLanguage] = React.useState("en");
  const selectedLanguage =
    languages.find((item) => item.value === language) ?? languages[1];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="gap-1.5 text-black/70 hover:bg-[#1A3263]/10 hover:text-[#1A3263]"
          aria-label="Switch language"
        >
          <Languages className="size-4" />
          <span className="text-base leading-none">{selectedLanguage.flag}</span>
          <span className="hidden text-xs font-semibold uppercase sm:inline">
            {selectedLanguage.value}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
          {languages.map((item) => (
            <DropdownMenuRadioItem key={item.value} value={item.value}>
              <span className="text-base leading-none">{item.flag}</span>
              <span className="flex flex-col">
                {/* <span>{item.nativeLabel}</span> */}
                <span className="text-xs text-muted-foreground">
                  {item.label}
                </span>
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
