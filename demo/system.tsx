import { useEffect, useState, type ReactNode } from "react"
import * as S from "../src"
import { link, names, slug, symbol } from "./catalog"
import { docs } from "./code"
import { InspectorNav } from "./gallery"
import { Inspector, primitives, PrimitiveSample, type Primitive } from "./inspector"
import * as patterns from "./patterns"
import { Playground } from "./studio"

export const Sections = {
  components: "Components",
  foundations: "Foundations",
  primitives: "Primitives",
  patterns: "Patterns",
  playground: "Playground",
}
const primitiveNames = Object.keys(primitives) as Primitive[]
const recipes = Object.keys(patterns) as (keyof typeof patterns)[]
const title = (s: string) => s.replace(/([a-z])([A-Z])/g, "$1 $2")
const recipeSlug = (s: string) => slug(title(s))
const groups = {
  Forms: ["CreateAccount", "Onboarding", "InlineEditing", "ConditionalFields", "Autosave", "Address"],
  "Application interfaces": [
    "FilterBuilder",
    "CommandCenter",
    "BulkActions",
    "Notifications",
    "EditableTable",
    "MasterDetail",
  ],
  Interactions: [
    "Conversation",
    "ToolResponse",
    "Streaming",
    "UndoAction",
    "ContextualEditing",
    "SelectionActions",
  ],
} satisfies Record<string, (keyof typeof patterns)[]>
function Patterns({ item }: { item: string }) {
  const recipe = recipes.find((r) => recipeSlug(r) === item)
  if (recipe) {
    const Preview = patterns[recipe]
    const code = docs.patterns[recipe]!
    return (
      <div className="page handbook">
        <a className="crumb" href="#patterns">
          ← Patterns
        </a>
        <h1>{title(recipe)}</h1>
        <div className="demo">
          <div className="specimen">
            <Preview />
          </div>
        </div>
        <S.Inline>
          {[...new Set([...code.matchAll(/<(\w+)\b/g)].map((m) => m[1]!))].map((n) => {
            const component = names.find((k) => symbol(k) === n)
            return component ? (
              <a key={n} className="chip" href={link(component)}>
                {component}
              </a>
            ) : primitiveNames.includes(n as Primitive) ? (
              <a key={n} className="chip" href={"#primitives/" + slug(n)}>
                {n}
              </a>
            ) : null
          })}
        </S.Inline>
        <S.CodeBlock title="Install pattern" code={"npx slat-ui add pattern-" + item} />
        <S.CodeBlock title={title(recipe)} code={code} />
      </div>
    )
  }
  return (
    <div className="page handbook">
      <h1>Patterns</h1>
      <p className="soft">
        Open a working example to install it or copy its source. Examples use local sample data.
      </p>
      {Object.entries(groups).map(([group, list]) => (
        <section key={group}>
          <h2>{group}</h2>
          <div className="recipes">
            {list.map((recipe) => {
              const Preview = patterns[recipe]
              return (
                <article key={recipe}>
                  <h3>
                    <a href={"#patterns/" + recipeSlug(recipe)}>{title(recipe)} ↗</a>
                  </h3>
                  <div className="demo">
                    <div className="specimen">
                      <Preview />
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
function Foundations() {
  const [tokens, setTokens] = useState<Record<string, string>>({})
  useEffect(() => {
    const root = document.documentElement
    const read = () => {
      const css = getComputedStyle(root)
      setTokens(
        Object.fromEntries(
          Array.from(css)
            .filter((k) => k.startsWith("--sl-"))
            .sort()
            .map((k) => [k, css.getPropertyValue(k).trim()]),
        ),
      )
    }
    const observer = new MutationObserver(read)
    observer.observe(root, { attributes: true })
    read()
    return () => observer.disconnect()
  }, [])
  return (
    <div className="page handbook">
      <h1>Foundations</h1>
      <p className="soft">
        Change appearance in the toolbar to see the active values.{" "}
        <a href="#playground">Customize tokens ↗</a>
      </p>
      <div className="swatches">
        {[
          "ground",
          "sheet",
          "raised",
          "fill",
          "body",
          "act",
          "ink",
          "mute",
          "focus",
          "act-ink",
          "on-act",
          "hair",
          "good",
          "note",
          "bad",
          "bad-fill",
        ].map((t) => (
          <div key={t}>
            <div style={{ background: "var(--sl-" + t + ")" }} />
            <code>{t}</code>
          </div>
        ))}
      </div>
      <div className="recipes">
        <S.Surface>
          <S.Stack>
            <h2>Typography</h2>
            <strong style={{ fontSize: "1.6em" }}>Cotton rag, 300 gsm</strong>
            <p>Body text · {tokens["--sl-size"]}</p>
            <small>Caption · {tokens["--sl-small"]}</small>
          </S.Stack>
        </S.Surface>
        <S.Surface>
          <S.Stack>
            <h2>Geometry</h2>
            {["item", "field", "pop", "card", "panel"].map((t) => (
              <div
                key={t}
                style={{
                  background: "var(--sl-body)",
                  color: "var(--sl-act-ink)",
                  padding: "var(--sl-space-3)",
                  borderRadius: "var(--sl-r-" + t + ")",
                }}
              >
                {t} · {tokens["--sl-r-" + t]}
              </div>
            ))}
          </S.Stack>
        </S.Surface>
        <S.Surface>
          <S.Stack>
            <h2>Spacing</h2>
            <p>Control height · {tokens["--sl-h"]}</p>
            <p>Horizontal padding · {tokens["--sl-pad"]}</p>
            {[1, 2, 3, 4, 6].map((t) => (
              <S.Inline key={t}>
                <span
                  style={{ width: "var(--sl-space-" + t + ")", height: 16, background: "var(--sl-act)" }}
                />
                {tokens["--sl-space-" + t]}
              </S.Inline>
            ))}
          </S.Stack>
        </S.Surface>
        <S.Surface>
          <S.Stack>
            <h2>Interaction</h2>
            <p>
              Selected neighbors join. Panels grow from their triggers. Use text and native controls to
              preserve meaning without color. Tab through previews to inspect focus.
            </p>
            <S.Inline>
              <S.Button tone="act">Primary</S.Button>
              <S.Button disabled>Disabled</S.Button>
            </S.Inline>
            <S.Checkbox defaultChecked>Selected</S.Checkbox>
            <a href="#playground/motion">Explore motion ↗</a>
          </S.Stack>
        </S.Surface>
      </div>
      <h2>CSS properties</h2>
      <S.CodeBlock
        title="Resolved root tokens"
        code={Object.entries(tokens)
          .map(([k, v]) => k + ": " + v + ";")
          .join("\n")}
      />
    </div>
  )
}
export function System({ section, item, children }: { section: string; item: string; children: ReactNode }) {
  const component = names.find((n) => slug(n) === item)
  const primitive = primitiveNames.find((n) => slug(n) === item)
  useEffect(() => {
    const active = document.querySelector<HTMLElement>(".sections [aria-current]")
    if (active)
      active.parentElement!.scrollLeft =
        active.offsetLeft - active.parentElement!.clientWidth / 2 + active.offsetWidth / 2
    document.title = (component ?? primitive ?? Sections[section as keyof typeof Sections]) + " · Slat"
    return () => {
      const active = document.querySelector<HTMLElement>(".sections [aria-current]")
      if (active)
        active.parentElement!.scrollLeft =
          active.offsetLeft - active.parentElement!.clientWidth / 2 + active.offsetWidth / 2
      document.title = "Slat component library"
    }
  }, [section, item])
  return (
    <>
      <nav aria-label="Library" className="sections">
        {Object.entries(Sections).map(([k, label]) => (
          <a key={k} href={"#" + k} aria-current={section === k ? "page" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      {section === "foundations" ? (
        <Foundations />
      ) : section === "playground" ? (
        <Playground motion={item === "motion"} />
      ) : section === "patterns" ? (
        <Patterns item={item} />
      ) : section === "primitives" ? (
        primitive ? (
          <Inspector name={primitive} />
        ) : (
          <div className="page handbook">
            <h1>Primitives</h1>
            <p className="soft">Compose new controls with the same layout, geometry and motion as Slat.</p>
            <div className="recipes">
              {primitiveNames.map((n) => (
                <article key={n}>
                  <h3>
                    <a href={"#primitives/" + slug(n)}>{n} ↗</a>
                  </h3>
                  <p className="soft" style={{ paddingInline: 12 }}>
                    {primitives[n]}
                  </p>
                  <div className="demo">
                    <PrimitiveSample name={n} />
                  </div>
                </article>
              ))}
            </div>
            <S.CodeBlock title="Install" code="npx slat-ui add primitives" />
          </div>
        )
      ) : component ? (
        <div className="lib">
          <InspectorNav name={component} />
          <Inspector name={component} />
        </div>
      ) : (
        children
      )}
    </>
  )
}
