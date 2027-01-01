import { useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from "react"
import * as S from "../src"
import { link, map, names, slug, symbol, type ComponentName } from "./catalog"
import { defaults, docs, snippet, type Values } from "./code"
import * as examples from "./examples"

export const primitives = {
  useCarry: "Move things within a list or between lists, with a pointer or the keyboard.",
  Wipe: "Reveal a percentage of one visual over another without changing their size.",
  rebalance: "Move whole units between shares while preserving the total and locked values.",
  useCheckpoint: "Stage a change, discard it or undo the last commit.",
  Surface: "Group content on a padded sheet with optional elevation.",
  Stack: "Arrange children vertically with a spacing token.",
  Inline: "Align children horizontally and wrap on narrow screens.",
  Collection: "Choose one or many rich labels with native form inputs.",
  Cluster: "Connect selected neighbors in a collection.",
  Pressable: "Apply press feedback to a native button.",
  Reveal: "Expand content in place and make collapsed content inert.",
  VisuallyHidden: "Keep a text alternative available to assistive technology.",
  Fuse: "Draw a shared outline behind marked siblings in a positioned container.",
  Joined: "Attach a top-layer panel to its trigger and restore focus on close.",
  useMorph: "Animate width when a label changes.",
  useGlide: "Animate direct children with stable data-key attributes as they move.",
}
export type Primitive = keyof typeof primitives
const primitiveLink = (p: string) => "#primitives/" + slug(p)
const keys: Record<string, string> = {
  Foresight:
    "Tab to an action to preview it. The result is read out as well as shown, so the color is never the only sign. On touch the preview shows while you press.",
  Estimate:
    "Three sliders. Tab to the low, likely or high point and use the arrow keys, or Page Up and Page Down for larger steps. Moving the likely point carries the spread with it.",
  Tradeoff:
    "The triangle is for pointers. Each priority is also a native slider, and the other two adjust to keep the total at 100.",
  Gist: "Tab to the lengths and use the arrow keys. The new text is announced politely.",
  Rewind:
    "Tab to the timeline and use the arrow keys, Home or End. Escape returns to now. Looking never changes the saved value.",
  "Arrange|Board|useCarry":
    "Press Space to pick an item up, use the arrow keys to move it, Space to put it down and Escape to put it back. Each move is announced.",
  Tree: "One Tab stop. Up and Down walk, Right opens, Left closes or goes to the parent, and typing jumps to a name.",
  "Proof Compare":
    "Use arrow keys for fine changes and Home or End for a full version. Give each layer a descriptive label. The visual layers are inert.",
  Allocation:
    "Adjust shares with arrow keys. Use Space on a lock button to exclude that share. At least two unlocked shares are needed.",
  "Revision Field":
    "Press Enter to apply or Escape to discard. Undo restores the previous value. The status line reports changes.",
  Wipe: "Only place decorative content in the inert layers. Provide equivalent text outside the overlay.",

  "Table|Chart":
    "Provide a short name for the data. Use table headers or a text summary so comparison does not depend on color or pointer position.",
  "Sidebar|Breadcrumb|Pagination":
    "Use descriptive destination names. Mark the current page and keep navigation in a predictable Tab order.",
  "Native Select": "Preserve native keyboard and mobile picker behavior. Give the control a visible label.",
  "Carousel|Scroll Area|Message Scroller":
    "Name the scrollable region. Make sure keyboard users can reach content outside the initial viewport.",
  "Sentence|Questionnaire":
    "Give each choice a name that makes sense on its own. Use Tab to reach previous answers and Enter or Space to revise them.",
  "Code Block|Attachment":
    "Give actions a specific name, such as Copy or Remove, and announce the result without moving focus.",
  "Message|Bubble|Marker|Trace":
    "Keep the reading order chronological. Include a sender or step name in text. Tab to a disclosure and press Enter to expand it.",
  "Badge|Item|Avatar|Card|Empty":
    "Keep the name or state in text. Avoid repeating an avatar label when the person's name is already visible beside it.",
  Tooltip:
    "Keep the trigger reachable with Tab and the information available on focus. Escape should dismiss the note.",
  "Aspect Ratio|Direction|Separator|Typography|Kbd":
    "Use semantic child elements. Preserve the reading direction and check that content still fits at twice the text size.",
  "Select|Radio Group|Collection":
    "Tab into the radio group, then use arrow keys to move the selection. Give the group a name.",
  "Multi Select|Toggle Group|Checkbox|Switch|Cluster":
    "Tab between controls. Space changes the checked state. Keep the label stable.",
  "Combobox|Multi Combobox|Command":
    "Type to filter, use ↑ and ↓ to highlight a result and Enter to choose it. Name the input independently of its placeholder.",
  "Dialog|Sheet|Drawer": "Open from a named trigger. Press Escape to dismiss and check where focus returns.",
  "Dropdown Menu|Menubar|Picker|Navigation Menu":
    "Open the trigger with the keyboard. Use arrow keys within the menu and Escape to dismiss.",
  "Context Menu": "Focus the target and press Shift + F10. Provide a visible action for touch users.",
  "Slider|Tape|Resizable":
    "Use arrow keys for precise adjustments. Include the unit in the accessible label.",
  Tabs: "Arrow keys move between tabs. Keep tab labels distinct and short.",
  "Form|Field|Input|Textarea|Input OTP|Input Group|Label|Time Input|Date Picker":
    "Use Tab to follow the field order. Associate a visible label and describe validation errors in words.",
  "Button|Toggle|Button Group|Alert Dialog|Collapsible|Accordion|Pressable|Popover|Hover Card|Reveal":
    "Tab to the trigger and activate with Enter or Space. Keep the focus ring visible.",
  "Calendar|Date Range":
    "Provide a date format and make unavailable dates clear. Test selecting dates using only the keyboard.",
  "Data Table": "Use Enter on a row with detail. Give sortable columns descriptive headers.",
  "Progress|Spinner|Skeleton|Toast|Alert":
    "Give asynchronous updates a short status message. Avoid announcing every progress tick.",
}
function guidance(name: string) {
  return (
    Object.entries(keys).find(([k]) => k.split("|").includes(name))?.[1] ??
    "Keep reading order consistent with the layout. Use descriptive text, avoid relying on color alone and verify any interactive children with Tab and Shift + Tab."
  )
}
export function Usage({
  name,
  values = {},
  controlled = false,
}: {
  name: string
  values?: Values
  controlled?: boolean
}) {
  const code = snippet(name + (controlled ? "Controlled" : ""), values)
  const modules = [...code.matchAll(/from "@\/components\/slat\/(\w+)"/g)].map((m) => m[1]!)
  const install =
    name in map ? [slug(name), ...modules.filter((m) => m !== map[name as ComponentName].module)] : modules
  return (
    <div className="usage">
      <S.CodeBlock title="Install" code={"npx slat-ui add " + install.join(" ")} />
      <S.CodeBlock title="React · TypeScript" code={code} />
      {name === "Toast" && (
        <p>
          Mount one <code>&lt;Toaster /&gt;</code> from the report module in your root layout.
        </p>
      )}
    </div>
  )
}
function Anatomy({ children, active }: { children: ReactNode; active: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const [highlight, highlightPart] = useState(-1)
  const [parts, setParts] = useState<string[]>([])
  useLayoutEffect(() => {
    if (!active) return
    const el = root.current!
    let nodes: HTMLElement[] = []
    const point = (event: Event) => {
      const target = event.target
      highlightPart(nodes.findLastIndex((node) => target instanceof Node && node.contains(target)))
    }
    const scan = () => {
      const corners = ["item", "field", "pop", "panel", "card", "pill"].map((key) => "--sl-r-" + key)
      const spaces = [1, 2, 3, 4, 6].map((step) => "--sl-space-" + step)
      nodes = Array.from(
        el.querySelectorAll<HTMLElement>(
          "*[class], button, input, [tabindex], [data-fuse], select, textarea, a",
        ),
      )
        .filter((e) => e.getClientRects().length && !e.closest('[aria-hidden="true"],[inert]'))
        .slice(0, 24)
      setParts(
        nodes.map((e) => {
          const style = getComputedStyle(e),
            box = e.getBoundingClientRect()
          const describe = (value: string, tokens: string[]) => {
            const matches = tokens.filter((key) => style.getPropertyValue(key).trim() === value)
            return matches.length ? value + " (" + matches.join(", ") + ")" : value
          }
          return [
            e.getAttribute("class")?.split(" ")[0] || e.localName,
            Math.round(box.width) + " × " + Math.round(box.height),
            "r " + describe(style.borderTopLeftRadius, corners),
            "pad " + describe(style.padding, spaces),
            style.paddingInlineStart !== style.paddingBlockStart &&
            style.paddingInlineStart === style.getPropertyValue("--sl-pad").trim()
              ? "inline --sl-pad"
              : "",
            "gap " + describe(style.gap, spaces),
            e.tabIndex >= 0 && !e.matches(":disabled") ? "Focusable" : "",
            e.dataset.fuse === "true" ? "joined" : "",
          ]
            .filter(Boolean)
            .join(" · ")
        }),
      )
    }
    const observer = new ResizeObserver(scan)
    const changes = new MutationObserver(scan)
    changes.observe(el, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-fuse", "class", "tabindex", "disabled", "aria-expanded"],
      childList: true,
    })
    changes.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-corners", "data-style", "data-theme", "data-density", "style"],
    })
    el.addEventListener("pointerover", point)
    el.addEventListener("focusin", point)
    observer.observe(el)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    scan()
    return () => {
      el.removeEventListener("pointerover", point)
      el.removeEventListener("focusin", point)
      observer.disconnect()
      changes.disconnect()
    }
  }, [active])
  return (
    <>
      <div className={active ? "demo dissect" : "demo"} ref={root}>
        {children}
      </div>
      {active && (
        <div className="measure">
          <b>Geometry · matching token values</b>
          {highlight >= 0 && <div className="reading">{parts[highlight]}</div>}
          {parts.map((p, i) => (
            <div key={i}>{p}</div>
          ))}
        </div>
      )}
    </>
  )
}
function sampleName(name: Primitive) {
  if (name === "useMorph") return "Morph"
  if (name === "useGlide") return "Glide"
  if (name === "useCarry") return "Carry"
  if (name === "useCheckpoint") return "Checkpoint"
  if (name === "rebalance") return "Rebalance"
  return name
}
export function PrimitiveSample({ name }: { name: Primitive }) {
  const Sample = examples[sampleName(name)]
  return <Sample />
}
export function Inspector({ name }: { name: ComponentName | Primitive }) {
  const isComponent = Object.hasOwn(map, name)
  const entry = isComponent ? map[name as ComponentName] : undefined
  const id = entry ? symbol(name) : sampleName(name as Primitive)
  const [controlled, setControlled] = useState(false)
  const key = id + (controlled ? "Controlled" : "")
  const Preview = examples[key as keyof typeof examples] as ComponentType<Values>
  const [values, change] = useState(() => defaults(id))
  const [tab, setTab] = useState("Usage")
  const [reset, setReset] = useState(0)
  const [inspect, setInspect] = useState(false)
  const api =
    name === "Toast"
      ? [docs.api.report, docs.api.reportWork, docs.api.Toaster].join("\n\n")
      : name === "Foresight"
        ? [docs.api.Foresight, docs.api.Outcome, docs.api.Preview].join("\n\n")
        : name === "Reveal"
          ? docs.api.Fold
          : docs.api[symbol(name)]
  const uses = Object.keys(docs.patterns).filter((k) =>
    new RegExp("<" + symbol(name) + "\\b").test(docs.patterns[k]!),
  )
  const related = entry
    ? names
        .filter((n) => map[n].category === entry.category && n !== name)
        .sort((a, b) => Number(map[b].module === entry.module) - Number(map[a].module === entry.module))
        .slice(0, 4)
    : names.filter((n) => (map[n].primitives as string[]).includes(name))
  const preview = (
    <div className="specimen">
      <Preview key={key + reset} {...values} />
    </div>
  )
  return (
    <div className="page handbook">
      <a className="crumb" href={entry ? "#components" : "#primitives"}>
        ← {entry ? "Components / " + entry.category : "Primitives"}
      </a>
      <h1>{name}</h1>
      <p className="soft">{entry?.usage ?? primitives[name as Primitive]}</p>
      <section className="bench">
        <div className="stage-preview">
          <Anatomy active={inspect}>{preview}</Anatomy>
        </div>
        <div className="knobs">
          <S.Inline>
            <strong>Properties</strong>
            <S.Button
              tone="quiet"
              onClick={() => {
                change(defaults(id))
                setReset(reset + 1)
                setControlled(false)
                setInspect(tab === "Anatomy")
              }}
            >
              Reset
            </S.Button>
          </S.Inline>
          {Object.hasOwn(examples, id + "Controlled") && (
            <S.Switch
              label="Controlled"
              checked={controlled}
              onCheckedChange={setControlled}
              on="Controlled"
              off="Uncontrolled"
            />
          )}
          {Object.entries(values).map(([k, v]) =>
            typeof v === "boolean" ? (
              <S.Switch
                key={k}
                label={k}
                checked={v}
                onCheckedChange={(x) => change({ ...values, [k]: x })}
                off={k}
                on={k}
              />
            ) : (
              <S.Field key={k} label={k}>
                <S.Input
                  type={typeof v === "number" ? "number" : "text"}
                  value={v}
                  onChange={(e) =>
                    change({
                      ...values,
                      [k]:
                        typeof v === "number"
                          ? S.clamp(Math.round(Number(e.target.value)), k === "pages" ? 1 : 0, 100)
                          : e.target.value,
                    })
                  }
                />
              </S.Field>
            ),
          )}
          <S.Switch
            label="Inspect geometry"
            checked={inspect}
            onCheckedChange={setInspect}
            on="Inspect geometry"
            off="Inspect geometry"
          />
        </div>
      </section>
      <S.Select
        label="Documentation"
        value={tab}
        onValueChange={(v) => {
          setTab(v)
          setInspect(v === "Anatomy")
        }}
        options={["Usage", "API", "Anatomy", "Accessibility"].map((label) => ({ label, value: label }))}
      />
      {tab === "Usage" ? (
        <Usage name={entry ? name : id} values={values} controlled={controlled} />
      ) : tab === "API" ? (
        <S.CodeBlock title="TypeScript declarations" code={api!} />
      ) : tab === "Accessibility" ? (
        <S.Surface>
          <p>{guidance(name)}</p>
        </S.Surface>
      ) : (
        <S.Surface>
          <S.Stack>
            <strong>Live anatomy</strong>
            <p>
              Point at a layer or focus a control to highlight its measurements. Dashed edges mark controls.
              Dimensions are in CSS pixels.
            </p>
            <S.Inline>
              {entry?.primitives.map((p) => (
                <a className="chip" href={primitiveLink(p)} key={p}>
                  {p} ↗
                </a>
              ))}
            </S.Inline>
            <p>
              Inspect computed colors and spacing in <a href="#foundations">Foundations</a>.
            </p>
          </S.Stack>
        </S.Surface>
      )}
      {uses.length > 0 && (
        <>
          <h2>In practice</h2>
          <S.Inline>
            {uses.map((key) => {
              const title = key.replace(/([a-z])([A-Z])/g, "$1 $2")
              return (
                <a key={key} className="chip" href={"#patterns/" + slug(title)}>
                  {title} ↗
                </a>
              )
            })}
          </S.Inline>
        </>
      )}
      {related.length > 0 && (
        <>
          <h2>{entry ? "Related components" : "Used by"}</h2>
          <S.Inline>
            {related.map((n) => (
              <a className="chip" key={n} href={link(n)}>
                {n} ↗
              </a>
            ))}
          </S.Inline>
        </>
      )}
    </div>
  )
}
