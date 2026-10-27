import { createFileRoute } from "@tanstack/react-router";
import { LegalPolicyPage } from "@/components/site/LegalPolicyPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/es/terms-and-conditions")({
  head: () => pageHead({
    title: "Términos y Condiciones | XPRT Insurance",
    description: "Términos de uso del sitio de XPRT Insurance, cotizaciones, solicitudes de seguro y servicios de mensajes de texto SMS.",
    path: "/es/terms-and-conditions",
    locale: "es",
    alternates: { en: "/terms-and-conditions", es: "/es/terms-and-conditions" },
  }),
  component: PolicyPage,
});

function PolicyPage() {
  return <LegalPolicyPage policy="terms-and-conditions" lang="es" />;
}
