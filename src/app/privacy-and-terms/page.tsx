import type { Metadata } from "next";
import { hasOpenPoints, policy } from "@/data/policy";
import { POLICY_HREF } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import Policy from "@/screens/policy/page";

export const metadata: Metadata = pageMetadata({
  title: policy.title,
  description: policy.lead,
  path: POLICY_HREF,
  noIndex: hasOpenPoints,
});

export default function Page() {
  return <Policy />;
}
