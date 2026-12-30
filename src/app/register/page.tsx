import type { Metadata } from "next";
import Register from "@/screens/register/page";
import { register } from "@/data/register";
import { REGISTER_HREF } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: register.title,
  description: register.lead,
  path: REGISTER_HREF,
});

export default function Page() {
  return <Register />;
}
