import { Clock, Users, BookOpen, Headphones, PenTool, Play } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createApiServices, type Test } from "@/lib/api";

type DifficultyKey = "easy" | "medium" | "hard";
type CategoryKey = "cambridge" | "actual" | "forecast";

type CatalogItem = {
  id: number;
  title: string;
  categoryKey: CategoryKey;
  categoryColor: string;
  duration: string;
  questions: number;
  participants: number;
  difficultyKey: DifficultyKey;
  skills: ("Listening" | "Reading" | "Writing")[];
  isNew: boolean;
  isFree: boolean;
};

function getSkillIcon(skill: string) {
  switch (skill) {
    case "Listening":
      return <Headphones className="w-3.5 h-3.5" />;
    case "Reading":
      return <BookOpen className="w-3.5 h-3.5" />;
    case "Writing":
      return <PenTool className="w-3.5 h-3.5" />;
    default:
      return null;
  }
}

function getDifficultyBadge(key: DifficultyKey) {
  switch (key) {
    case "easy":
      return "border border-emerald-400/35 bg-emerald-500/12 text-emerald-200";
    case "medium":
      return "border border-amber-400/35 bg-amber-500/14 text-amber-100";
    case "hard":
      return "border border-rose-400/35 bg-rose-500/12 text-rose-100";
    default:
      return "border border-white/14 bg-white/8 text-[#d6c9f5]";
  }
}

function toCatalogItem(test: Test, index: number): CatalogItem {
  const questionCount = test.passages.reduce(
    (acc, p) => acc + p.questionGroups.reduce((s, g) => s + g.questions.length, 0),
    0,
  );
  const categories: CategoryKey[] = ["cambridge", "actual", "forecast"];
  const categoryKey = categories[index % categories.length];
  const categoryColor =
    categoryKey === "cambridge" ? "bg-blue-500/90" : categoryKey === "actual" ? "bg-orange-500/90" : "bg-green-600/85";

  const difficultyKey: DifficultyKey =
    questionCount <= 20 ? "easy" : questionCount <= 40 ? "medium" : "hard";

  return {
    id: test.id,
    title: test.title || `Mock Test ${test.id}`,
    categoryKey,
    categoryColor,
    duration: "2h 45m",
    questions: questionCount || 0,
    participants: 0,
    difficultyKey,
    skills: ["Listening", "Reading"],
    isNew: index < 3,
    isFree: true,
  };
}

export async function TestCatalog() {
  const t = await getTranslations("MockTestCatalog");
  let tests: CatalogItem[] = [];
  try {
    const api = createApiServices();
    const response = await api.tests.getAll();
    tests = response.result.map(toCatalogItem);
  } catch {
    tests = [];
  }

  const catLabel = (k: CategoryKey) => t(`cat_${k}`);
  const diffLabel = (k: DifficultyKey) => t(`diff_${k}`);

  return (
    <section className="marketing-section relative overflow-hidden py-18 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_30%,rgba(198,118,255,0.12),transparent_42%),radial-gradient(circle_at_92%_18%,rgba(86,172,255,0.1),transparent_38%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-balance text-foreground sm:text-4xl lg:text-5xl">
            {t("heading")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            {t("subheading", { count: tests.length })}
          </p>
        </div>

        {tests.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-[#dba9ff33] bg-white/5 px-6 py-10 text-center text-sm leading-relaxed text-[#d6c9f5] shadow-[0_12px_34px_rgba(56,26,120,0.26)] backdrop-blur-sm">
            {t("loadError")}
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tests.map((test) => (
              <div
                key={test.id}
                className="group overflow-hidden rounded-2xl border border-white/70 bg-linear-to-br from-primary/10 via-transparent to-accent/8 shadow-sm shadow-primary/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/15 dark:border-white/10"
              >
                <div className="p-5 pb-4">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium text-white shadow-sm ${test.categoryColor}`}
                        >
                          {catLabel(test.categoryKey)}
                        </span>
                        {test.isNew ? (
                          <Badge
                            variant="secondary"
                            className="border-primary/35 bg-primary/15 text-xs text-primary hover:bg-primary/15"
                          >
                            {t("new")}
                          </Badge>
                        ) : null}
                      </div>
                      <h3 className="line-clamp-2 font-semibold text-foreground transition-colors group-hover:text-primary">
                        {test.title}
                      </h3>
                    </div>
                    {test.isFree ? (
                      <span className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2 py-1 text-xs font-medium text-emerald-200">
                        {t("free")}
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-full border border-[#dba9ff40] bg-primary/18 px-2 py-1 text-xs font-medium text-primary">
                        {t("premium")}
                      </span>
                    )}
                  </div>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {test.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-white/8 px-2 py-1 text-xs text-[#cdbdec]"
                      >
                        {getSkillIcon(skill)}
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#a895d4]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {test.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {t("questions", { n: test.questions })}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${getDifficultyBadge(test.difficultyKey)}`}
                    >
                      {diffLabel(test.difficultyKey)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 bg-white/4 px-5 py-4">
                  <span className="inline-flex items-center gap-1 text-sm text-[#c1c6da]">
                    <Users className="h-4 w-4" />
                    {t("attempts", { n: test.participants })}
                  </span>
                  <Button size="sm" className="gap-1.5 font-semibold text-white hover:opacity-95" asChild>
                    <Link href={`/thi-thu/${test.id}`}>
                      <Play className="h-4 w-4" />
                      {t("start")}
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tests.length > 0 ? (
          <div className="mt-14 text-center">
            <Button
              variant="outline"
              size="lg"
              className="border-white/22 bg-white/6 text-[#ece6ff] hover:bg-white/11"
            >
              {t("seeMore")}
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
