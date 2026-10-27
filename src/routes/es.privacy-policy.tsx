import { createFileRoute } from "@tanstack/react-router";
import { LegalPolicyPage } from "@/components/site/LegalPolicyPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/es/privacy-policy")({
  head: () => pageHead({
    title: "Política de Privacidad | XPRT Insurance",
    description: "Cómo XPRT Insurance recopila, usa, comparte y protege su información, incluyendo seguros y mensajes de texto.",
    path: "/es/privacy-policy",
    locale: "es",
    alternates: { en: "/privacy-policy", es: "/es/privacy-policy" },
  }),
  component: PolicyPage,
});

function PolicyPage() {
  return <LegalPolicyPage policy="privacy-policy" lang="es" />;
}
