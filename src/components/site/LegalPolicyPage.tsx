import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import type { Lang } from "@/lib/i18n";
import privacyEn from "@/data/legal/privacy-policy.en.json";
import privacyEs from "@/data/legal/privacy-policy.es.json";
import termsEn from "@/data/legal/terms-and-conditions.en.json";
import termsEs from "@/data/legal/terms-and-conditions.es.json";

export type Policy = "privacy-policy" | "terms-and-conditions";

const documents = {
  "privacy-policy": { en: privacyEn, es: privacyEs },
  "terms-and-conditions": { en: termsEn, es: termsEs },
};

function PolicyText({ text, lang }: { text: string; lang: Lang }) {
  return text.split(/(roni@xprtinsurance\.com|\(702\) 766-3394|Privacy Policy|Terms and Conditions|Política de Privacidad|Términos y Condiciones)/g).map((part, index) => {
    const className = "font-medium text-foreground underline decoration-gold underline-offset-4 hover:text-gold";
    if (part === "roni@xprtinsurance.com") return <a key={index} href="mailto:roni@xprtinsurance.com" className={className}>{part}</a>;
    if (part === "(702) 766-3394") return <a key={index} href="tel:+17027663394" className={className}>{part}</a>;
    if (part === "Privacy Policy" || part === "Política de Privacidad") return <Link key={index} to={lang === "es" ? "/es/privacy-policy" : "/privacy-policy"} className={className}>{part}</Link>;
    if (part === "Terms and Conditions" || part === "Términos y Condiciones") return <Link key={index} to={lang === "es" ? "/es/terms-and-conditions" : "/terms-and-conditions"} className={className}>{part}</Link>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function LegalPolicyPage({ policy, lang }: { policy: Policy; lang: Lang }) {
  const document = documents[policy][lang];
  const groups: { kind: string; texts: string[] }[] = [];
  for (const block of document.blocks) {
    const previous = groups.at(-1);
    if (block.kind === "bullet" && previous?.kind === "bullet") previous.texts.push(block.text);
    else groups.push({ kind: block.kind, texts: [block.text] });
  }
  return (
    <article lang={lang} className="mx-auto max-w-3xl px-5 py-14 text-base leading-relaxed text-muted-foreground md:px-8 md:py-20">
      <header className="mb-10 border-b border-border pb-8">
        <h1 className="font-display text-4xl leading-tight text-foreground md:text-5xl">{document.title}</h1>
        <p className="mt-4 text-sm">{document.date}</p>
      </header>
      <div className="space-y-4 break-words">
        {groups.map((group, index) => group.kind === "heading" ? (
          <h2 key={index} className="pt-7 font-display text-2xl leading-snug text-foreground md:text-3xl">{group.texts[0]}</h2>
        ) : group.kind === "bullet" ? (
          <ul key={index} className="list-disc space-y-3 pl-6 marker:text-gold">
            {group.texts.map((text) => <li key={text}><PolicyText text={text} lang={lang} /></li>)}
          </ul>
        ) : <p key={index}><PolicyText text={group.texts[0]} lang={lang} /></p>)}
      </div>
    </article>
  );
}