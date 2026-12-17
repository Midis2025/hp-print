import type { Metadata } from "next";
import { policies } from "@/data/policies";
import { PolicyDocumentLayout } from "@/components/layout/PolicyDocumentLayout";

const policy = policies["service-disclaimer"];

export const metadata: Metadata = {
  title: `${policy.title} (Draft)`,
  description: policy.subtitle,
};

export default function ServiceDisclaimerPage() {
  return <PolicyDocumentLayout policy={policy} />;
}
