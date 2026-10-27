import { createFileRoute } from "@tanstack/react-router";
import { LegalPolicyPage } from "@/components/site/LegalPolicyPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => pageHead({
    title: "Terms and Conditions | XPRT Insurance",
    description: "Terms for using the XPRT Insurance website, insurance quotes, applications, and SMS text messaging services.",
    path: "/terms-and-conditions",
    locale: "en",
    alternates: { en: "/terms-and-conditions", es: "/es/terms-and-conditions" },
  }),
  component: PolicyPage,
});

function PolicyPage() {
  return <LegalPolicyPage policy="terms-and-conditions" lang="en" />;
}
