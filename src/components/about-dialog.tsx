"use client";

import { cn } from "cn";
import { InfoIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";

import { Button } from "@/components/ui/button";
import { FlexBox } from "@/components/ui/flexbox";

export function AboutDialog() {
  return (
    <DialogPrimitive.Root data-slot="dialog">
      <DialogPrimitive.Trigger data-slot="dialog-trigger" asChild>
        <Button isIcon className="hover:bg-gray-300/60">
          <InfoIcon />
          <span className="sr-only">Hakkında</span>
        </Button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal data-slot="dialog-portal">
        <DialogPrimitive.Overlay
          data-slot="dialog-overlay"
          className={cn(
            "data-[state=open]:animate-in",
            "data-[state=open]:fade-in-0",
            "data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0",
            "fixed inset-0 isolate z-2000 bg-black/10 duration-100",
            "supports-backdrop-filter:backdrop-blur-xs",
          )}
        />
        <DialogPrimitive.Content
          data-slot="dialog-content"
          className={cn(
            "data-[state=open]:animate-in",
            "data-[state=open]:fade-in-0",
            "data-[state=open]:zoom-in-95",
            "data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0",
            "data-[state=closed]:zoom-out-95",
            "fixed top-1/2 left-1/2 z-2000 grid gap-4 rounded-xl bg-gray-100 p-4 text-sm duration-100",
            "w-full max-w-[calc(100%-2rem)]",
            "-translate-x-1/2 -translate-y-1/2",
            "outline-none sm:max-w-md",
          )}>
          <DialogPrimitive.Title data-slot="dialog-title" className="text-xl leading-none font-bold">
            Atlas
          </DialogPrimitive.Title>

          <FlexBox direction="column" className="gap-2">
            <p>Bu atlas, İzmir&apos;deki önemli, tarihi ve kültürel yerleri gösteren interaktif bir haritadır.</p>
            <p>
              Proje açık kaynaklıdır. Kaynak koduna{" "}
              <Link
                href="https://github.com/caganseyrek/atlas"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-[#0078a8] underline decoration-transparent transition-colors duration-100 hover:decoration-current">
                GitHub
              </Link>{" "}
              üzerinden ulaşabilirsiniz.
            </p>
          </FlexBox>

          <FlexBox direction="column" className="gap-2">
            <span className="leading-none font-bold">Veriler</span>
            <p>
              Bu projede sunulan veriler, İzmir Büyükşehir Belediyesi&apos;nin Veriler{" "}
              <Link
                href="https://acikveri.bizizmir.com/tr"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-[#0078a8] underline decoration-transparent transition-colors duration-100 hover:decoration-current">
                Bizİzmir Açık Veri Portalı
              </Link>{" "}
              portalından temin edilmektedir.
            </p>
            <p>
              Verilerin doğruluğu, güncelliği ve eksiksizliği ilgili veri sağlayıcısının sorumluluğundadır. Verilerde
              hatalar veya güncelliğini yitirmiş bilgiler bulunabilir. Bu nedenle burada sunulan bilgiler resmî bir
              kaynak olarak değerlendirilmemelidir.
            </p>
            <p>Bu proje, İzmir Büyükşehir Belediyesi&apos;nden bağımsız, kişisel bir çalışmadır.</p>
          </FlexBox>

          <FlexBox direction="column" className="gap-2">
            <span className="leading-none font-bold">Geliştirici</span>
            <p>
              Çağan Seyrek -{" "}
              <Link
                href="https://caganseyrek.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="font-medium text-[#0078a8] underline decoration-transparent transition-colors duration-100 hover:decoration-current">
                caganseyrek.com
              </Link>
            </p>
          </FlexBox>

          <DialogPrimitive.Close data-slot="dialog-close" asChild>
            <Button isIcon className="absolute top-2 right-2">
              <XIcon />
              <span className="sr-only">Kapat</span>
            </Button>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
