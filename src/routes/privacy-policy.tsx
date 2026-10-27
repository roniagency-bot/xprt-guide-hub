import { createFileRoute } from "@tanstack/react-router";
import { LegalPolicyPage } from "@/components/site/LegalPolicyPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead({
    title: "Privacy Policy | XPRT Insurance",
    description: "How XPRT Insurance collects, uses, shares, and protects your information, including insurance and text messaging privacy.",
    path: "/privacy-policy",
    locale: "en",
    alternates: { en: "/privacy-policy", es: "/es/privacy-policy" },
  }),
  component: PolicyPage,
});

function PolicyPage() {
  return <LegalPolicyPage policy="privacy-policy" lang="en" />;
}
