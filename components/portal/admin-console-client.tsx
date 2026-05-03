"use client"

import { type FormEvent, useCallback, useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import {
  createBrowserApiServices,
  type Passage,
  type PassageRequest,
  type Product,
  type Question,
  type QuestionGroup,
  type QuestionGroupRequest,
  type QuestionRequest,
  type Test,
  type UserResponse,
} from "@/lib/api"
import { useAccuprimeAuth } from "@/hooks/use-accuprime-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"

export function AdminConsoleClient() {
  const t = useTranslations("Portal")

  const { isLoggedIn } = useAccuprimeAuth()

  const [tests, setTests] = useState<Test[]>([])
  const [passages, setPassages] = useState<Passage[]>([])
  const [groups, setGroups] = useState<QuestionGroup[]>([])
  const [questions, setQuestions] = useState<Question[]>([])

  async function loadTests() {
    const api = createBrowserApiServices()
    const res = await api.tests.getAll()
    setTests(res.result ?? [])
  }

  async function loadPassages() {
    const api = createBrowserApiServices()
    const res = await api.passages.getAll()
    setPassages(res.result ?? [])
  }

  async function loadGroups() {
    const api = createBrowserApiServices()
    const res = await api.questionGroups.getAll()
    setGroups(res.result ?? [])
  }

  const refreshQuestions = useCallback(async () => {
    const api = createBrowserApiServices()
    const res = await api.questions.getAll()
    setQuestions(res.result ?? [])
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      if (!isLoggedIn || cancelled) return
      try {
        await Promise.all([loadTests(), loadPassages(), loadGroups(), refreshQuestions()])
        await refreshQuestions()
      } catch {
        if (!cancelled)
          toast({ title: t("adminLoadFailed"), variant: "destructive" })
      }
    })()
    return () => {
      cancelled = true
    }
  }, [isLoggedIn, t, refreshQuestions])

  if (!isLoggedIn) {
    return (
      <Card className="mx-auto mt-10 max-w-lg border-white/15 bg-[#2a2260]/40 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white">{t("attemptNeedLoginTitle")}</CardTitle>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-fit">
            <Link href="/dang-nhap">{t("goLogin")}</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="mx-auto mt-8 max-w-5xl pb-16">
      <Tabs defaultValue="tests" className="flex flex-col gap-6">
        <TabsList className="mx-auto flex w-full max-w-3xl flex-wrap justify-start gap-1 bg-[#2a2260]/50 p-2">
          <TabsTrigger value="tests">{t("admTabTests")}</TabsTrigger>
          <TabsTrigger value="passages">{t("admTabPassages")}</TabsTrigger>
          <TabsTrigger value="groups">{t("admTabGroups")}</TabsTrigger>
          <TabsTrigger value="questions">{t("admTabQuestions")}</TabsTrigger>
          <TabsTrigger value="products">{t("admTabProducts")}</TabsTrigger>
          <TabsTrigger value="users">{t("admTabUsers")}</TabsTrigger>
        </TabsList>

        <TabsContent value="tests">
          <TestsCrudSection tests={tests} onRefresh={loadTests} t={t} />
        </TabsContent>

        <TabsContent value="passages">
          <PassagesCrudSection
            passages={passages}
            tests={tests}
            onRefresh={loadPassages}
            t={t}
          />
        </TabsContent>

        <TabsContent value="groups">
          <GroupsCrudSection passages={passages} groups={groups} onRefresh={loadGroups} t={t} />
        </TabsContent>

        <TabsContent value="questions">
          <QuestionsCrudSection groups={groups} questions={questions} onRefresh={refreshQuestions} t={t} />
        </TabsContent>

        <TabsContent value="products">
          <ProductsAdminInline t={t} />
        </TabsContent>

        <TabsContent value="users">
          <UsersCrudSection t={t} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

type TFn = ReturnType<typeof useTranslations>

function TestsCrudSection({
  tests,
  onRefresh,
  t,
}: {
  tests: Test[]
  onRefresh: () => Promise<void>
  t: TFn
}) {
  const [title, setTitle] = useState("")
  const [busy, setBusy] = useState(false)

  async function onAdd(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setBusy(true)
    try {
      const api = createBrowserApiServices()
      await api.tests.add({
        id: 0,
        title: title.trim(),
        passages: [],
      } as Test)
      setTitle("")
      await onRefresh()
      toast({ title: t("admSaved") })
    } catch {
      toast({ title: t("admSaveFailed"), variant: "destructive" })
    } finally {
      setBusy(false)
    }
  }

  async function onRemove(id: number) {
    if (!confirm(t("admConfirmDelete"))) return
    try {
      const api = createBrowserApiServices()
      await api.tests.remove(id)
      await onRefresh()
      toast({ title: t("admDeleted") })
    } catch {
      toast({ title: t("admDeleteFailed"), variant: "destructive" })
    }
  }

  return (
    <Card className="border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-white">{t("admTestsTitle")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={onAdd} className="flex flex-wrap items-end gap-2">
          <div className="space-y-1">
            <Label className="text-zinc-200">{t("admTestTitle")}</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} className="w-72 border-white/15 bg-black/25" />
          </div>
          <Button type="submit" disabled={busy}>
            {t("admAdd")}
          </Button>
        </form>
        <ul className="space-y-2 text-sm text-zinc-200">
          {tests.map((x) => (
            <li
              key={x.id}
              className="flex items-center justify-between gap-4 rounded-lg border border-white/10 px-3 py-2"
            >
              <span>
                #{x.id} · {x.title}
              </span>
              <Button variant="destructive" size="sm" type="button" onClick={() => onRemove(x.id)}>
                {t("admDelete")}
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function PassagesCrudSection({
  passages,
  tests,
  onRefresh,
  t,
}: {
  passages: Passage[]
  tests: Test[]
  onRefresh: () => Promise<void>
  t: TFn
}) {
  const [testId, setTestId] = useState("")
  const [ttl, setTtl] = useState("")
  const [body, setBody] = useState("")
  const [busy, setBusy] = useState(false)

  async function onAdd(e: FormEvent) {
    e.preventDefault()
    const tid = Number(testId)
    if (!ttl.trim() || !Number.isFinite(tid)) return
    const payload: PassageRequest = { title: ttl.trim(), content: body, testId: tid }
    setBusy(true)
    try {
      const api = createBrowserApiServices()
      await api.passages.add(payload)
      setTtl("")
      setBody("")
      await onRefresh()
      toast({ title: t("admSaved") })
    } catch {
      toast({ title: t("admSaveFailed"), variant: "destructive" })
    } finally {
      setBusy(false)
    }
  }

  async function onRemove(id: number) {
    if (!confirm(t("admConfirmDelete"))) return
    try {
      const api = createBrowserApiServices()
      await api.passages.remove(id)
      await onRefresh()
      toast({ title: t("admDeleted") })
    } catch {
      toast({ title: t("admDeleteFailed"), variant: "destructive" })
    }
  }

  return (
    <Card className="border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-white">{t("admPassagesTitle")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={onAdd} className="grid gap-4 sm:max-w-xl">
          <select
            value={testId}
            onChange={(e) => setTestId(e.target.value)}
            className="h-10 max-w-xl rounded-lg border border-white/15 bg-black/40 px-3 text-sm text-white"
          >
            <option value="">{t("admPickTest")}</option>
            {tests.map((x) => (
              <option key={x.id} value={String(x.id)}>
                #{x.id} {x.title}
              </option>
            ))}
          </select>
          <div className="space-y-1">
            <Label className="text-zinc-200">{t("admPassTitle")}</Label>
            <Input value={ttl} onChange={(e) => setTtl(e.target.value)} className="border-white/15 bg-black/25" />
          </div>
          <div className="space-y-1">
            <Label className="text-zinc-200">{t("admPassContent")}</Label>
            <Textarea value={body} onChange={(e) => setBody(e.target.value)} rows={6} className="border-white/15 bg-black/25" />
          </div>
          <Button type="submit" disabled={busy}>
            {t("admAdd")}
          </Button>
        </form>
        <ul className="space-y-2 text-sm text-zinc-200">
          {passages.map((p) => (
            <li
              key={p.id}
              className="flex items-center justify-between gap-4 rounded-lg border border-white/10 px-3 py-2"
            >
              <span className="line-clamp-2">
                #{p.id} · {p.title}
              </span>
              <Button variant="destructive" size="sm" type="button" onClick={() => onRemove(p.id)}>
                {t("admDelete")}
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function GroupsCrudSection({
  passages,
  groups,
  onRefresh,
  t,
}: {
  passages: Passage[]
  groups: QuestionGroup[]
  onRefresh: () => Promise<void>
  t: TFn
}) {
  const [passId, setPassId] = useState("")
  const [type, setType] = useState("MULTIPLE_CHOICE")
  const [instruction, setInstruction] = useState("")
  const [busy, setBusy] = useState(false)

  async function onAdd(e: FormEvent) {
    e.preventDefault()
    const pid = Number(passId)
    if (!instruction.trim() || !Number.isFinite(pid)) return
    const payload: QuestionGroupRequest = { type: type.trim(), instruction: instruction.trim(), passageId: pid }
    setBusy(true)
    try {
      const api = createBrowserApiServices()
      await api.questionGroups.add(payload)
      setInstruction("")
      await onRefresh()
      toast({ title: t("admSaved") })
    } catch {
      toast({ title: t("admSaveFailed"), variant: "destructive" })
    } finally {
      setBusy(false)
    }
  }

  async function onRemove(id: number) {
    if (!confirm(t("admConfirmDelete"))) return
    try {
      const api = createBrowserApiServices()
      await api.questionGroups.remove(id)
      await onRefresh()
      toast({ title: t("admDeleted") })
    } catch {
      toast({ title: t("admDeleteFailed"), variant: "destructive" })
    }
  }

  return (
    <Card className="border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-white">{t("admGroupsTitle")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={onAdd} className="grid gap-4 sm:max-w-xl">
          <select
            value={passId}
            onChange={(e) => setPassId(e.target.value)}
            className="h-10 rounded-lg border border-white/15 bg-black/40 px-3 text-sm text-white"
          >
            <option value="">{t("admPickPassage")}</option>
            {passages.map((p) => (
              <option key={p.id} value={String(p.id)}>
                #{p.id} {p.title.slice(0, 40)}
              </option>
            ))}
          </select>
          <div className="space-y-1">
            <Label className="text-zinc-200">{t("admGroupType")}</Label>
            <Input value={type} onChange={(e) => setType(e.target.value)} className="border-white/15 bg-black/25" />
          </div>
          <div className="space-y-1">
            <Label className="text-zinc-200">{t("admGroupInstruction")}</Label>
            <Textarea value={instruction} onChange={(e) => setInstruction(e.target.value)} rows={4} className="border-white/15 bg-black/25" />
          </div>
          <Button type="submit" disabled={busy}>
            {t("admAdd")}
          </Button>
        </form>
        <ul className="space-y-2 text-sm text-zinc-200">
          {groups.map((g) => (
            <li
              key={g.id}
              className="flex items-start justify-between gap-4 rounded-lg border border-white/10 px-3 py-2"
            >
              <span className="line-clamp-2">
                #{g.id} · {g.type} — {g.instruction}
              </span>
              <Button variant="destructive" size="sm" type="button" className="shrink-0" onClick={() => onRemove(g.id)}>
                {t("admDelete")}
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function QuestionsCrudSection({
  groups,
  questions,
  onRefresh,
  t,
}: {
  groups: QuestionGroup[]
  questions: Question[]
  onRefresh: () => Promise<void>
  t: TFn
}) {
  const [groupId, setGroupId] = useState("")
  const [content, setContent] = useState("")
  const [meta, setMeta] = useState("{}")
  const [busy, setBusy] = useState(false)

  async function onAdd(e: FormEvent) {
    e.preventDefault()
    const gid = Number(groupId)
    if (!content.trim() || !Number.isFinite(gid)) return
    let md: Record<string, unknown>
    try {
      md = JSON.parse(meta || "{}") as Record<string, unknown>
    } catch {
      toast({ title: t("admInvalidJson"), variant: "destructive" })
      return
    }
    const payload: QuestionRequest = { content: content.trim(), questionGroupId: gid, metadata: md }
    setBusy(true)
    try {
      const api = createBrowserApiServices()
      await api.questions.add(payload)
      setContent("")
      await onRefresh()
      toast({ title: t("admSaved") })
    } catch {
      toast({ title: t("admSaveFailed"), variant: "destructive" })
    } finally {
      setBusy(false)
    }
  }

  async function onRemove(id: number) {
    if (!confirm(t("admConfirmDelete"))) return
    try {
      const api = createBrowserApiServices()
      await api.questions.remove(id)
      await onRefresh()
      toast({ title: t("admDeleted") })
    } catch {
      toast({ title: t("admDeleteFailed"), variant: "destructive" })
    }
  }

  return (
    <Card className="border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-white">{t("admQuestionsTitle")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={onAdd} className="grid gap-4 sm:max-w-xl">
          <select
            value={groupId}
            onChange={(e) => setGroupId(e.target.value)}
            className="h-10 rounded-lg border border-white/15 bg-black/40 px-3 text-sm text-white"
          >
            <option value="">{t("admPickGroup")}</option>
            {groups.map((g) => (
              <option key={g.id} value={String(g.id)}>
                #{g.id} ({g.type})
              </option>
            ))}
          </select>
          <div className="space-y-1">
            <Label className="text-zinc-200">{t("admQuestionContent")}</Label>
            <Textarea value={content} onChange={(e) => setContent(e.target.value)} rows={4} className="border-white/15 bg-black/25" />
          </div>
          <div className="space-y-1">
            <Label className="text-zinc-200">metadata JSON</Label>
            <Textarea value={meta} onChange={(e) => setMeta(e.target.value)} rows={4} className="font-mono text-xs border-white/15 bg-black/25" />
          </div>
          <Button type="submit" disabled={busy}>
            {t("admAdd")}
          </Button>
        </form>
        <ul className="space-y-2 text-sm text-zinc-200">
          {questions.map((q) => (
            <li
              key={q.id}
              className="flex items-start justify-between gap-4 rounded-lg border border-white/10 px-3 py-2"
            >
              <span className="line-clamp-3">
                #{q.id} · {q.content}
              </span>
              <Button variant="destructive" size="sm" type="button" className="shrink-0" onClick={() => onRemove(q.id)}>
                {t("admDelete")}
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function ProductsAdminInline({ t }: { t: TFn }) {
  const [list, setList] = useState<Product[]>([])
  const [name, setName] = useState("")
  const [price, setPrice] = useState(0)
  const [stock, setStock] = useState(0)
  const [busy, setBusy] = useState(false)

  async function reload() {
    const api = createBrowserApiServices()
    setList(await api.products.getAll())
  }

  useEffect(() => {
    void reload()
  }, [])

  async function onAdd(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setBusy(true)
    try {
      const api = createBrowserApiServices()
      await api.products.add({
        name: name.trim(),
        price: Number(price) || 0,
        stock: Number(stock) || 0,
      })
      setName("")
      await reload()
      toast({ title: t("admSaved") })
    } catch {
      toast({ title: t("admSaveFailed"), variant: "destructive" })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-white">{t("admProductsTitle")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={onAdd} className="flex flex-wrap gap-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("admProductName")} className="max-w-[200px] border-white/15 bg-black/25" />
          <Input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-28 border-white/15 bg-black/25" />
          <Input type="number" value={stock} onChange={(e) => setStock(Number(e.target.value))} className="w-28 border-white/15 bg-black/25" />
          <Button type="submit" disabled={busy}>
            {t("admAdd")}
          </Button>
        </form>
        <ul className="space-y-1 text-sm text-zinc-300">
          {list.map((p) => (
            <li key={p.id}>
              #{p.id} · {p.name} · {p.price}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function UsersCrudSection({ t }: { t: TFn }) {
  const [users, setUsers] = useState<UserResponse[]>([])
  useEffect(() => {
    async function load() {
      try {
        const api = createBrowserApiServices()
        const res = await api.users.getAll({ page: 0, size: 100 })
        setUsers(res.result?.data ?? [])
      } catch {
        toast({ title: t("admUsersLoadFailed"), variant: "destructive" })
        setUsers([])
      }
    }
    void load()
  }, [t])

  async function onRemove(id: string) {
    if (!confirm(t("admConfirmDelete"))) return
    try {
      const api = createBrowserApiServices()
      await api.users.remove(id)
      setUsers((u) => u.filter((x) => x.id !== id))
      toast({ title: t("admDeleted") })
    } catch {
      toast({ title: t("admDeleteFailed"), variant: "destructive" })
    }
  }

  return (
    <Card className="border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-white">{t("admUsersTitle")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-zinc-200">
        <p className="text-xs text-amber-300/90">{t("admUsersWarn")}</p>
        <ul className="space-y-2">
          {users.map((u) => (
            <li key={u.id} className="flex items-center justify-between gap-2 rounded-lg border border-white/10 px-3 py-2">
              <span>
                {u.username} <span className="text-zinc-500">({u.role})</span>
              </span>
              <Button variant="destructive" size="sm" type="button" onClick={() => void onRemove(u.id)}>
                {t("admDelete")}
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

