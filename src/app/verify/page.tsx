import type { Metadata } from "next";
import Verify from "@/screens/verify/page";
import { VERIFY_HREF } from "@/data/site";
import { verify } from "@/data/verify";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: verify.title,
  description: `${verify.lead} ${verify.why}`,
  path: VERIFY_HREF,
});

export default function Page() {
  return <Verify />;
}
