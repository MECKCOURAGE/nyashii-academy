import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import { Badge } from "@/components/ui/marks";
import { VERIFY_HREF } from "@/data/site";
import type { Graduate } from "@/data/types";
import { verify } from "@/data/verify";
import CertificateCard from "./components/certificate-card";
import PageLogo from "@/components/layout/page-logo";

/*
 * A graduate's public page (/verify/<Certificate ID>), which is where the QR code on a
 * certificate leads. A known ID shows the certificate. An unknown one says plainly that it is
 * not verified, so a made-up certificate cannot pass for a real one.
 */
export default function GraduateProfile({ id, graduate }: { id: string; graduate?: Graduate }) {
  return (
    <>
      <PageLogo />
    <div className="container-site grid max-w-[680px] gap-4 pt-8 pb-16">
      <p>
        <Button href={VERIFY_HREF} variant="quiet" size="sm">
          <ArrowLeftIcon size={20} />
          {verify.title}
        </Button>
      </p>

      {graduate ? (
        <CertificateCard graduate={graduate} />
      ) : (
        <Card className="grid animate-enter justify-items-start gap-4">
          <Badge tone="missing">
            <WarningCircleIcon size={20} />
            {verify.missing.badge}
          </Badge>
          <h1 className="heading-5">{verify.missing.title}</h1>
          <p className="body-3">
            <strong className="wrap-anywhere">{id}</strong>: {verify.missing.text}
          </p>
          <Button href={VERIFY_HREF}>{verify.title}</Button>
        </Card>
      )}
    </div>
    </>
  );
}
