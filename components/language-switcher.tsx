"use client"

import { useLocale } from "next-intl"
import { usePathname, useRouter } from "@/i18n/navigation"
import { routing } from "@/i18n/routing"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useTranslations } from "next-intl"

export function LanguageSwitcher() {
  const t = useTranslations("Common")
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  return (
    <Select
      value={locale}
      onValueChange={(next) => {
        router.replace(pathname, { locale: next })
      }}
    >
      <SelectTrigger className="h-9 w-[120px] rounded-lg border-white/16 bg-white/6 text-xs text-[#e9e2ff] hover:border-[#dba9ff55]">
        <SelectValue placeholder={t("language")} />
      </SelectTrigger>
      <SelectContent>
        {routing.locales.map((loc) => (
          <SelectItem key={loc} value={loc}>
            {loc === "vi" ? t("localeVi") : t("localeEn")}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
