import type { Metadata } from "next";
import NotFound from "@/screens/not-found/page";

export const metadata: Metadata = { title: "Page not found" };

export default function Page() {
  return <NotFound />;
}
