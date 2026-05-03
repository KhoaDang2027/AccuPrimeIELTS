import { Sparkles, BookOpen, Headphones, PenTool, Mic } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function PracticeHero() {
  const t = await getTranslations("PracticeHero");

  const skills = [
    {
      id: "listening" as const,
      icon: Headphones,
      name: t("skillListening"),
      color: "text-blue-500",
    },
    {
      id: "reading" as const,
      icon: BookOpen,
      name: t("skillReading"),
      color: "text-green-500",
    },
    {
      id: "writing" as const,
      icon: PenTool,
      name: t("skillWriting"),
      color: "text-orange-500",
    },
    {
      id: "speaking" as const,
      icon: Mic,
      name: t("skillSpeaking"),
      color: "text-pink-500",
    },
  ];

  return (
    <section className="marketing-section relative overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_4%,rgba(176,94,255,0.14),transparent_38%),radial-gradient(circle_at_86%_18%,rgba(86,172,255,0.12),transparent_34%)]" />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/12 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              {t("badge")}
            </div>
            <h1 className="mb-6 text-5xl font-extrabold leading-[1.03] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
              {t("title")}
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-[#d6c9f5] lg:mx-0 lg:text-lg">
              {t("body")}
            </p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-[#1a1140]/68 p-5 shadow-2xl shadow-primary/20 backdrop-blur-md">
            <div className="grid grid-cols-2 gap-3">
              {skills.map((skill) => (
                <Link
                  key={skill.id}
                  href={`/luyen-tap?skill=${skill.id}#practice-exercises`}
                  className="rounded-xl border border-white/12 bg-white/6 p-4 text-center transition-colors hover:bg-white/10 hover:border-white/20"
                >
                  <skill.icon
                    className={`mx-auto mb-2 h-6 w-6 ${skill.color}`}
                  />
                  <span className="text-sm font-medium text-[#d6c9f5]">
                    {skill.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
