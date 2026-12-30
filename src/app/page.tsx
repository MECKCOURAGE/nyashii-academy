import type { Metadata } from "next";
import Home from "@/screens/home/page";
import { SITE_TITLE, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: SITE_TITLE, absoluteTitle: true, path: "/" });

export default function Page() {
  return <Home />;
}
