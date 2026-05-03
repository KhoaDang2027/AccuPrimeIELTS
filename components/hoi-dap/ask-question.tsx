"use client"

import { Send, Sparkles } from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export function AskQuestion() {
  const t = useTranslations("QAAsk")

  return (
    <section className="marketing-section py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="rounded-2xl border border-white/70 bg-card/85 p-6 shadow-sm shadow-primary/10 backdrop-blur-sm dark:border-white/10 md:p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              {t("badge")}
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">{t("title")}</h2>
            <p className="text-muted-foreground">{t("body")}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("labelTitle")}</label>
              <input
                type="text"
                placeholder={t("phTitle")}
                className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("labelBody")}</label>
              <Textarea placeholder={t("phBody")} rows={5} className="resize-none" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("labelCat")}</label>
              <select className="w-full h-12 px-4 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="">{t("catPlaceholder")}</option>
                <option value="listening">{t("cat_listening")}</option>
                <option value="reading">{t("cat_reading")}</option>
                <option value="writing">{t("cat_writing")}</option>
                <option value="speaking">{t("cat_speaking")}</option>
                <option value="vocabulary">{t("cat_vocab")}</option>
                <option value="grammar">{t("cat_grammar")}</option>
                <option value="tips">{t("cat_tips")}</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button className="flex-1" size="lg">
                <Send className="w-4 h-4 mr-2" />
                {t("submit")}
              </Button>
              <Button variant="outline" size="lg" className="sm:w-auto">
                <Sparkles className="w-4 h-4 mr-2" />
                {t("askAI")}
              </Button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{t("tipLabel")}</span> {t("tipBody")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
