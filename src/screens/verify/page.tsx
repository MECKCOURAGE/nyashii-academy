import PageHead from "@/components/ui/page-head";
import { verify } from "@/data/verify";
import VerifySearch from "./components/verify-search";
import VerifyWays from "./components/verify-ways";
import PageLogo from "@/components/layout/page-logo";

/*
 * Verify a Certificate. The two ways to check one (scan its QR code, or type its ID), then the
 * search box for a Certificate ID or a graduate's name, with the results under it. Each result
 * opens the graduate's public page (/verify/<ID>).
 */
export default function Verify() {
  return (
    <>
      <PageLogo />
      <PageHead title={verify.title} lead={`${verify.lead} ${verify.why}`} className="max-w-[880px]" />


      <div className="container-site grid max-w-[880px] gap-6 pb-16">
        <VerifyWays />
        <VerifySearch />
      </div>
    </>
  );
}
