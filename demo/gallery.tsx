import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react"
import * as S from "../src"
import { link, map, names, normalize, search, sets, type ComponentName } from "./catalog"
import { Usage } from "./inspector"

const { Button } = S
const full = new Set(["Form", "Sentence", "Board", "Tradeoff", "Gist"]),
  hug = new Set([
    "Select",
    "Checkbox",
    "Switch",
    "Toggle",
    "Toggle Group",
    "Button",
    "Button Group",
    "Dropdown Menu",
    "Menubar",
    "Alert Dialog",
    "Popover",
    "Tooltip",
    "Hover Card",
    "Navigation Menu",
    "Breadcrumb",
    "Pagination",
    "Message",
    "Bubble",
    "Marker",
    "Toast",
    "Badge",
    "Avatar",
    "Typography",
    "Empty",
    "Kbd",
    "Spinner",
    "Direction",
    "Input OTP",
  ])
const Tile = memo(function Tile({
  n,
  examples,
  saved,
  toggle,
}: {
  n: ComponentName
  examples: Examples
  saved: boolean
  toggle: (n: ComponentName) => void
}) {
  const [codeOpen, setCodeOpen] = useState<boolean>()
  return (
    <section className={S.cx("tile", full.has(n) && "full")} aria-label={n}>
      <header>
        <div>
          <h3>
            <a href={link(n)}>
              {n} <span aria-hidden="true">↗</span>
            </a>
          </h3>
          <p>{map[n].description}</p>
        </div>
        <div className="tools">
          <S.IconButton
            label={saved ? `Unsave ${n}` : `Save ${n}`}
            aria-pressed={saved}
            tone="quiet"
            onClick={() => toggle(n)}
            icon={
              <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d="M5 17V4Q5 2.5 6.5 2.5H13.5Q15 2.5 15 4V17L10 13.5Z"
                  fill={saved ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />
          <S.Toggle pressed={codeOpen ?? false} onPressedChange={setCodeOpen} aria-label={`Code for ${n}`}>
            Code
          </S.Toggle>
        </div>
      </header>
      <div className="sample">
        <div className="demo">
          <div className={hug.has(n) ? "" : "f"}>{examples[n]()}</div>
        </div>
        <S.Fold open={codeOpen ?? false}>{codeOpen !== undefined && <Usage name={n} />}</S.Fold>
      </div>
    </section>
  )
})
type Examples = Record<ComponentName, () => ReactNode>
function ComponentSearch({
  q,
  setQ,
  first,
}: {
  q: string
  setQ: (q: string) => void
  first: ComponentName | undefined
}) {
  S.useHotkey("k", () => {
    if (!document.querySelector(".sl-panel:not([inert]),.sl-join")) {
      const input = document.querySelector<HTMLInputElement>("#find")
      input?.focus()
      input?.select()
    }
  })
  return (
    <S.Input
      id="find"
      aria-label="Find a component"
      placeholder="Search components…"
      before={<S.SearchIcon size={16} />}
      value={q}
      onKeyDown={(e) => {
        if (e.key === "Escape") setQ("")
        if (e.key === "Enter" && normalize(q) && !e.nativeEvent.isComposing && first)
          location.hash = link(first)
      }}
      onChange={(e) => setQ(e.target.value)}
    />
  )
}

export function InspectorNav({ name }: { name: ComponentName }) {
  const [q, setQ] = useState("")
  const rail = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const current = rail.current?.querySelector<HTMLElement>("[aria-current]")
    if (current && !q) current.scrollIntoView({ block: "nearest", inline: "center" })
  }, [name, q])
  const category = map[name].category
  const list = normalize(q) ? (search(q)[0]?.[1] ?? []) : names.filter((n) => map[n].category === category)
  return (
    <nav className="rail inspector-nav" aria-label="Browse components">
      <ComponentSearch q={q} setQ={setQ} first={list[0]} />
      <strong>{normalize(q) ? "Search results" : category}</strong>
      <div className="railset" ref={rail}>
        {list.map((n) => (
          <a key={n} href={link(n)} aria-current={n === name ? "page" : undefined}>
            {n}
          </a>
        ))}
        {!list.length && <span role="status">No matching components</span>}
      </div>
    </nav>
  )
}

export function Gallery({ examples, Mark }: { examples: Examples; Mark: ComponentType<{ size?: number }> }) {
  const [q, setQ] = useState<string>(() => history.state?.slatQuery ?? ""),
    [here, setHere] = useState(sets[0]![0])
  const [saved, setSaved] = useState<ComponentName[]>(() => {
    try {
      const list = JSON.parse(localStorage.getItem("slat-saved") ?? "[]")
      return Array.isArray(list) ? names.filter((n) => list.includes(n)) : []
    } catch {
      return []
    }
  })
  const [onlySaved, setOnlySaved] = useState<boolean>(() => history.state?.slatSaved ?? false)
  useEffect(() => {
    history.replaceState({ ...history.state, slatQuery: q, slatSaved: onlySaved }, "")
  }, [q, onlySaved])
  const toggle = useCallback(
    (n: ComponentName) => setSaved((list) => (list.includes(n) ? list.filter((x) => x !== n) : [...list, n])),
    [],
  )
  useEffect(() => {
    try {
      localStorage.setItem("slat-saved", JSON.stringify(saved))
    } catch {}
  }, [saved])
  const query = normalize(q)
  const shown = search(q, onlySaved ? saved : names)
  const count = shown.reduce((n, [, list]) => n + list.length, 0)
  const shelf = useRef<HTMLDivElement>(null)
  const active = shown.some(([k]) => k === here) ? here : shown[0]?.[0]
  useEffect(() => {
    const main = shelf.current!.closest("main")!

    const sections = shelf.current!.querySelectorAll<HTMLElement>(".kind")
    const update = () => {
      const y = main.getBoundingClientRect().top + Math.min(180, main.clientHeight * 0.3)
      let current = sections[0]
      for (const section of sections) {
        if (section.getBoundingClientRect().top > y) break
        current = section
      }
      if (main.scrollTop > 0 && main.scrollTop + main.clientHeight >= main.scrollHeight - 1)
        current = sections[sections.length - 1]
      if (current) setHere(current.dataset.kind!)
    }
    update()
    main.addEventListener("scroll", update)
    return () => {
      main.removeEventListener("scroll", update)
    }
  }, [query, onlySaved, saved])
  useLayoutEffect(() => {
    shelf.current?.closest("main")?.scrollTo(0, 0)
  }, [query, onlySaved])
  const jump = (k: string) => {
    shelf.current
      ?.querySelector(`[data-kind="${k}"]`)
      ?.scrollIntoView({ behavior: S.reducedMotion() ? "auto" : "smooth" })
  }
  return (
    <div className="lib">
      <nav className="rail" aria-label="Kinds of component">
        <ComponentSearch q={q} setQ={setQ} first={shown[0]?.[1][0]} />
        <div className="railset">
          <S.Fuse one at={active + String(shown.length)} />
          {shown.map(([k, l]) => (
            <button
              type="button"
              key={k}
              data-fuse={k === active}
              aria-current={k === active || undefined}
              onClick={() => jump(k)}
            >
              {k}
              <small>{l.length}</small>
            </button>
          ))}
        </div>
      </nav>
      <div className="shelf" ref={shelf}>
        <div className="library-title">
          <h1>Components</h1>
          <S.Select
            label="Collection"
            soft
            value={onlySaved ? "saved" : "all"}
            onValueChange={(v) => setOnlySaved(v === "saved")}
            options={[
              { value: "all", label: "All", hint: String(names.length) },
              { value: "saved", label: "Saved", hint: String(saved.length) },
            ]}
          />
        </div>
        <p className={S.cx("lead", !query && !onlySaved && "catalog-help")} role="status">
          {query || onlySaved
            ? `${count} ${count === 1 ? "component" : "components"}`
            : "Try an example or select its name for props and usage."}
        </p>
        {!query && !onlySaved && (
          <div className="suggestions">
            {["Choose one", "Autocomplete", "Modal", "Loading", "Notification"].map((t) => (
              <button key={t} onClick={() => setQ(t)}>
                {t}
              </button>
            ))}
          </div>
        )}
        {shown.map(([k, list]) => (
          <section key={k} data-kind={k} className="kind">
            <h2>
              <Mark size={22} />
              {k}
            </h2>
            <div className="tiles">
              {list.map((n) => (
                <Tile examples={examples} key={n} n={n} saved={saved.includes(n)} toggle={toggle} />
              ))}
            </div>
          </section>
        ))}
        {!count && (
          <S.Empty title={query ? "No matching components" : "No saved components yet"}>
            <p>{query ? "Try a shorter word." : "Use the bookmark on any example to save it here."}</p>
            <Button
              onClick={() => {
                setQ("")
                setOnlySaved(false)
              }}
            >
              Show all components
            </Button>
          </S.Empty>
        )}
      </div>
    </div>
  )
}
