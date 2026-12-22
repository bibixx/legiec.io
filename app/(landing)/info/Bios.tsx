"use client";

import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { SpeakerBio } from "@/lib/cms";
import { CopyButton } from "./CopyButton";

const LANGUAGE_NAMES: Record<SpeakerBio["language"], string> = {
  en: "English",
  pl: "Polski",
};

interface BiosProps {
  bios: SpeakerBio[];
}
export const Bios = ({ bios }: BiosProps) => {
  const [selectedId, setSelectedId] = useState(bios[0]?.id);

  return (
    <section>
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="font-display font-bold text-2xl sm:text-3xl">Bio</h2>
        {bios.length > 1 && (
          <ToggleGroup
            type="single"
            aria-label="Bio language"
            value={selectedId}
            onValueChange={(id: string) => id && setSelectedId(id)}
          >
            {bios.map((bio) => (
              <ToggleGroupItem key={bio.id} value={bio.id} lang={bio.language}>
                {LANGUAGE_NAMES[bio.language]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        )}
      </div>

      {bios.map((bio) => (
        <div
          key={bio.id}
          hidden={bio.id !== selectedId}
          className="space-y-10"
        >
          <BioText title="Short" text={bio.short} language={bio.language} />
          <BioText title="Full" text={bio.full} language={bio.language} />
        </div>
      ))}
    </section>
  );
};

interface BioTextProps {
  title: string;
  text: string;
  language: string;
}
const BioText = ({ title, text, language }: BioTextProps) => (
  <div>
    <div className="flex items-center justify-between gap-4 mb-3">
      <h3 className="text-sm font-medium text-foreground/50">{title}</h3>
      <CopyButton text={text} label={`Copy ${title.toLowerCase()} bio`} />
    </div>
    <div lang={language} className="space-y-4 text-lg leading-relaxed">
      {text.split(/\n\s*\n/).map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>
  </div>
);
