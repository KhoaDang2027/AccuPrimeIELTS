"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const LOGO = "/acuprime.png";

type Props = {
  className?: string;
  priority?: boolean;
  /** Footer: chỉ tên thương hiệu (không ảnh) */
  variant?: "default" | "footer";
  /** Header: biểu tượng + chữ thương hiệu */
  wordmark?: boolean;
};

export function BrandLogo({
  className,
  priority,
  variant = "default",
  wordmark,
}: Props) {
  const t = useTranslations("Common");

  if (variant === "footer") {
    return (
      <span
        className={cn(
          "inline-flex max-w-full flex-row flex-nowrap items-baseline justify-center gap-1.5 leading-none md:justify-start",
          className,
        )}
      >
        <span className="font-bold tracking-tight text-xl text-white sm:text-2xl">
          {t("brandName")}
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d6c9f5] sm:text-sm">
          {t("brandTagline")}
        </span>
      </span>
    );
  }

  if (wordmark) {
    return (
      <span
        className={cn("flex min-w-0 items-center gap-2.5 sm:gap-3", className)}
      >
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-primary/15 to-primary/5 shadow-sm ring-1 ring-primary/20 sm:h-12 sm:w-12">
          <Image
            src={LOGO}
            alt=""
            width={220}
            height={44}
            sizes="48px"
            priority={priority}
            aria-hidden
            className="h-full w-full scale-[1.32] object-contain p-px sm:scale-[1.26]"
          />
        </span>
        <span className="flex min-w-0 flex-col justify-center gap-0.5 leading-none">
          <span className="truncate font-bold tracking-tight text-foreground text-base sm:text-lg">
            {t("brandName")}
          </span>
          <span className="truncate text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-primary sm:text-[0.65rem]">
            {t("brandTagline")}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xl border border-white/45 bg-white/88 px-1.5 shadow-md shadow-white/12 backdrop-blur-sm",
        className,
      )}
    >
      <Image
        src={LOGO}
        alt="AccuPrime IELTS"
        width={220}
        height={44}
        sizes="220px"
        priority={priority}
        className="h-12 w-auto max-w-[280px] object-contain object-left sm:h-14 sm:max-w-[320px]"
      />
    </span>
  );
}
