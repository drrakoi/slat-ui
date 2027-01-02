import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { createRoot } from "react-dom/client"
import * as S from "../src"
import { type ComponentName } from "./catalog"
import { snippet } from "./code"
import { customers, orders as seed, week, type Order } from "./data"
import {
  AlertDialog,
  Allocation,
  Arrange,
  Board,
  ButtonGroup,
  DropdownMenu,
  Estimate,
  Foresight,
  Gist,
  ProofCompare,
  RevisionField,
  Rewind,
  Tradeoff,
  Tree,
} from "./examples"
import { Gallery } from "./gallery"
import { Overview } from "./overview"
import { Sections, System } from "./system"

declare const WASM: string
const { Button, Select, report } = S
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const euro = (n: number) => `€${n.toLocaleString("en")}`
const day = (s: string) =>
  new Date(s + "T00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })
const tone = { Queued: "plain", Printing: "note", Shipped: "good" } as const

const orderPosition = (row: Order) => {
  const n = Number(row.id.slice(2))
  return n >= 20000 ? -n : n
}
const rowKey = (o: Order) => o.id
const trace: S.TraceStep[] = [
  {
    id: "a",
    label: "Check files",
    start: 0,
    ms: 420,
    steps: [
      { id: "a1", label: "Fonts embedded", start: 0, ms: 90 },
      { id: "a2", label: "Colors in range", start: 90, ms: 330 },
    ],
  },
  { id: "b", label: "Make plates", start: 420, ms: 1900 },
  {
    id: "c",
    label: "Send to press 2",
    start: 2320,
    ms: 300,
    tone: "warn",
    detail: <p>Press 2 was offline. Retried on press 1.</p>,
  },
  { id: "d", label: "Send to press 1", start: 2620, ms: 540 },
]

const mailOk = (m: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)
    ? undefined
    : m.includes("@")
      ? "Finish the part after the @"
      : "Add an @, like mara@example.com"
type Draft = {
  who: string
  mail: string
  copies: number
  paper: string
  extras: string[]
  span: S.Span
  how: string
  street: string
  people: { name: string; mail: string }[]
}
const blankDraft: Draft = {
  who: "",
  mail: "",
  copies: 0,
  paper: "",
  extras: [],
  span: { from: "", to: "" },
  how: "",
  street: "",
  people: [],
}
function OrderForm({
  start = blankDraft,
  onDone,
  onAddCustomer,
}: {
  start?: Draft
  onDone: (d: Draft, name: string) => void
  onAddCustomer?: () => void
}) {
  const [d, setD] = useState(start)
  const up =
    <K extends keyof Draft>(k: K) =>
    (v: Draft[K]) =>
      setD((o) => ({ ...o, [k]: v }))
  return (
    <S.Form
      label="New order"
      submit="Place order"
      ready="Everything is in place"
      onSubmit={async () => {
        await wait(900)
        onDone(d, customers.find((c) => c.value === d.who)?.label ?? "")
        return "Placed"
      }}
    >
      <S.FormSection title="Who is it for">
        <S.FormField
          name="who"
          label="Customer"
          value={d.who}
          hint={
            onAddCustomer ? (
              <>
                Not listed?{" "}
                <button type="button" className="sl-term" onClick={onAddCustomer}>
                  Add a customer
                </button>
              </>
            ) : undefined
          }
        >
          <S.Combobox
            options={customers}
            value={d.who}
            onValueChange={up("who")}
            placeholder="Search 10,000 names"
          />
        </S.FormField>
        <S.FormField name="mail" label="Send the proof to" value={d.mail} check={mailOk}>
          <S.Input
            type="email"
            value={d.mail}
            onChange={(e) => up("mail")(e.target.value)}
            placeholder="mara@example.com"
          />
        </S.FormField>
      </S.FormSection>
      <S.FormSection title="What to print">
        <S.FormField group name="paper" label="Paper" value={d.paper}>
          <Select
            label="Paper"
            fill
            options={opt("Newsprint", "Cotton", "Card", "Tracing")}
            value={d.paper}
            onValueChange={up("paper")}
          />
        </S.FormField>
        <S.FormField group name="copies" label="Copies" value={d.copies || ""}>
          <S.Slider
            label="Copies"
            min={0}
            max={500}
            step={10}
            value={d.copies}
            onValueChange={up("copies")}
          />
        </S.FormField>
        <S.FormField group wide optional name="extras" label="Finishing" value={d.extras}>
          <S.MultiSelect
            label="Finishing"
            options={opt("Fold", "Trim", "Laminate", "Round corners", "Perforate", "Number")}
            value={d.extras}
            onValueChange={up("extras")}
          />
        </S.FormField>
      </S.FormSection>
      <S.FormSection title="When and where">
        <S.FormField group name="span" label="Exhibition dates" value={d.span.from}>
          <S.DateRange
            fold
            label="Exhibition dates"
            value={d.span}
            onValueChange={up("span")}
            min="2027-01-01"
          />
        </S.FormField>
        <S.FormField group name="how" label="Delivery" value={d.how}>
          <Select
            label="Delivery"
            options={opt("Pick up", "Courier")}
            value={d.how}
            onValueChange={up("how")}
          />
        </S.FormField>
        {d.how === "Courier" && (
          <S.FormField
            wide
            name="street"
            label="Street and city"
            value={d.street}
            check={(v) => (v.trim().length < 6 ? "Add the street and the city" : undefined)}
          >
            <S.Input
              value={d.street}
              onChange={(e) => up("street")(e.target.value)}
              placeholder="Rruga Myslym Shyri 12, Tirana"
            />
          </S.FormField>
        )}
        <S.FormField
          wide
          group
          optional
          name="people"
          label="Also tell"
          value={d.people}
          check={(p) =>
            p.some((x) => !x.name || mailOk(x.mail)) ? "Each person needs a name and an email" : undefined
          }
        >
          <S.Repeat
            name="Person"
            add="Add a person"
            items={d.people}
            onItemsChange={up("people")}
            blank={() => ({ name: "", mail: "" })}
          >
            {(x, set, i) => (
              <>
                <S.Input
                  clearable={false}
                  aria-label={`Name, person ${i + 1}`}
                  placeholder="Name"
                  value={x.name}
                  onChange={(e) => set({ ...x, name: e.target.value })}
                />
                <S.Input
                  clearable={false}
                  aria-label={`Email, person ${i + 1}`}
                  type="email"
                  placeholder="Email"
                  value={x.mail}
                  onChange={(e) => set({ ...x, mail: e.target.value })}
                />
              </>
            )}
          </S.Repeat>
        </S.FormField>
      </S.FormSection>
    </S.Form>
  )
}
function NewOrder({
  open,
  onOpenChange,
  add,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  add: (o: Omit<Order, "id" | "status" | "total">) => void
}) {
  const [picking, setPicking] = useState(false)
  return (
    <>
      <S.Dialog
        open={open}
        onOpenChange={onOpenChange}
        title="New order"
        description="Set up the print run and delivery."
      >
        <div className="formwrap">
          <OrderForm
            onAddCustomer={() => setPicking(true)}
            onDone={(d, name) => {
              add({ customer: name, copies: d.copies, due: d.span.from, item: "Poster 500 by 700" })
              onOpenChange(false)
            }}
          />
        </div>
      </S.Dialog>
      <S.Dialog open={open && picking} onOpenChange={setPicking} title="Add a customer">
        <div className="formwrap">
          <CustomerForm done={() => setPicking(false)} />
        </div>
      </S.Dialog>
    </>
  )
}
function CustomerForm({ done }: { done: () => void }) {
  const [name, setName] = useState(""),
    [city, setCity] = useState(""),
    [note, setNote] = useState("")
  return (
    <S.Form
      label="New customer"
      submit="Save draft"
      onSubmit={() => {
        report(`${name} saved as a draft.`)
        done()
      }}
    >
      <S.FormField name="name" label="Name" value={name}>
        <S.Input
          data-autofocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Linden Press"
        />
      </S.FormField>
      <S.FormField name="city" label="City" value={city}>
        <S.Input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Tirana" />
      </S.FormField>
      <S.FormField
        wide
        optional
        name="note"
        label="Notes"
        value={note}
        hint="Your order is still open behind this. Drag this panel right to go back."
      >
        <S.Textarea value={note} onChange={(e) => setNote(e.target.value)} />
      </S.FormField>
    </S.Form>
  )
}

const opt = (...a: string[]) => a.map((l) => ({ value: l, label: l }))
function useMedia(query: string) {
  const media = useMemo(() => matchMedia(query), [query])
  const [matches, setMatches] = useState(media.matches)
  useEffect(() => {
    const update = () => setMatches(media.matches)
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [media])
  return matches
}
function Orders({ go, density }: { density: string; go: (v: string) => void }) {
  const [rows, setRows] = useState(seed),
    [status, setStatus] = useState("All"),
    [who, setWho] = useState(""),
    [sel, setSel] = useState<ReadonlySet<string>>(new Set())
  const [panel, setPanel] = useState<"new" | "load" | "log" | null>(null)
  const narrow = useMedia("(max-width: 640px)"),
    coarse = useMedia("(pointer: coarse)")
  const nextOrder = useRef(20000)
  const loadTrigger = useRef<HTMLButtonElement>(null)
  const logTrigger = useRef<HTMLButtonElement>(null)
  const command = useRef<HTMLDialogElement>(null)
  S.useHotkey("k", () => {
    if (!panel && !document.querySelector("dialog[open]")) command.current?.showModal()
  })
  const choose = (v: string) => {
    setStatus(v)
    setSel(new Set())
  }
  const commands = [
    { label: "New order", icon: <S.PlusIcon />, run: () => setPanel("new") },
    { label: "Press load", icon: <S.GaugeIcon />, run: () => setPanel("load") },
    { label: "Job log", icon: <S.ListIcon />, run: () => setPanel("log") },
    ...["All", "Queued", "Printing", "Shipped"].map((v) => ({
      label: v + " orders",
      icon: <S.TrayIcon />,
      run: () => choose(v),
    })),
  ]
  const name = customers.find((c) => c.value === who)?.label
  const shown = useMemo(
    () => rows.filter((r) => (status === "All" || r.status === status) && (!name || r.customer === name)),
    [rows, status, name],
  )
  const tally = useMemo(() => {
    const m: Record<string, number> = {}
    for (const r of rows) m[r.status] = (m[r.status] ?? 0) + 1
    return m
  }, [rows])
  const count = (v: string) => (v === "All" ? rows.length : (tally[v] ?? 0)).toLocaleString("en")
  const remove = (ids: ReadonlySet<string>) => {
    const removed = rows.filter((r) => ids.has(r.id))
    setRows(rows.filter((r) => !ids.has(r.id)))
    setSel(new Set())
    report(`${ids.size.toLocaleString()} ${ids.size === 1 ? "order" : "orders"} removed.`, {
      undo: () =>
        setRows((current) => {
          const existing = new Set(current.map((r) => r.id))
          return [...current, ...removed.filter((r) => !existing.has(r.id))].sort(
            (a, b) => orderPosition(a) - orderPosition(b),
          )
        }),
    })
  }
  const set = (id: string, s: Order["status"]) => {
    setRows((r) => r.map((o) => (o.id === id ? { ...o, status: s } : o)))
    report(`${id} is now ${s.toLowerCase()}.`)
  }
  const columns = useMemo<S.Column<Order>[]>(
    () => [
      {
        key: "id",
        header: "Order",
        width: "100px",
        sort: (r) => r.id,
        cell: (r) => <b className="strong">{r.id}</b>,
      },
      {
        key: "customer",
        header: "Customer",
        width: "minmax(140px, 1fr)",
        sort: (r) => r.customer,
        cell: (r) => r.customer,
      },
      {
        key: "item",
        header: "Item",
        width: "minmax(156px, 1.1fr)",
        sort: (r) => r.item,
        cell: (r) => <span className="soft">{r.item}</span>,
      },
      {
        key: "status",
        header: "Status",
        width: "120px",
        sort: (r) => r.status,
        cell: (r) => <S.Badge tone={tone[r.status]}>{r.status}</S.Badge>,
      },
      {
        key: "due",
        header: "Due",
        width: "88px",
        sort: (r) => r.due,
        cell: (r) => <span className="soft">{day(r.due)}</span>,
      },
      {
        key: "copies",
        header: "Copies",
        width: "84px",
        num: true,
        sort: (r) => r.copies,
        cell: (r) => r.copies,
      },
      {
        key: "total",
        header: "Total",
        width: "108px",
        num: true,
        sort: (r) => r.total,
        cell: (r) => euro(r.total),
      },
    ],
    [],
  )
  return (
    <S.Stage title="Orders">
      <div className="page orders">
        <div className="top">
          <div>
            <div className="studio">
              <S.SlatsIcon />
              Press room
            </div>
            <h1>Orders</h1>
            <p className="soft" role="status">
              {shown.length === rows.length
                ? `${rows.length.toLocaleString()} orders`
                : `${shown.length.toLocaleString()} of ${rows.length.toLocaleString()} orders`}
            </p>
          </div>
          <div className="sl-group">
            <S.IconButton
              label="Find an action"
              icon={<S.CommandIcon />}
              onClick={() => command.current?.showModal()}
            />
            <dialog
              className="quick"
              aria-label="Order commands"
              ref={command}
              onClick={(e) => {
                if (e.target === e.currentTarget) command.current?.close()
              }}
            >
              <S.Command
                label="Order commands"
                placeholder="Find an action or filter"
                rows={6}
                items={commands.map((c) => ({
                  icon: c.icon,
                  value: c.label,
                  label: c.label,
                  onSelect: () => {
                    command.current?.close()
                    c.run()
                  },
                }))}
              />
              <Button tone="quiet" onClick={() => command.current?.close()}>
                Close
              </Button>
            </dialog>
            <Button
              className="lesser"
              icon={<S.GaugeIcon />}
              ref={loadTrigger}
              onClick={() => setPanel(panel === "load" ? null : "load")}
            >
              Press load
            </Button>
            <Button
              className="lesser"
              icon={<S.ListIcon />}
              ref={logTrigger}
              onClick={() => setPanel(panel === "log" ? null : "log")}
            >
              Job log
            </Button>
            <Button tone="act" icon={<S.PlusIcon />} onClick={() => setPanel("new")}>
              New order
            </Button>
          </div>
        </div>
        <div className="filters">
          <fieldset className="queue" aria-label="Order status">
            {(["All", "Queued", "Printing", "Shipped"] as const).map((key) => (
              <label key={key}>
                <input
                  type="radio"
                  name="order-status"
                  value={key}
                  checked={status === key}
                  onChange={() => choose(key)}
                />
                <span>{key}</span>
                <b>{count(key)}</b>
                <i
                  style={{
                    width:
                      key === "All" ? "100%" : ((tally[key] ?? 0) / Math.max(1, rows.length)) * 100 + "%",
                  }}
                />
              </label>
            ))}
          </fieldset>
          <div className="who">
            <S.Combobox
              label="Customer"
              options={customers}
              value={who}
              onValueChange={(v) => {
                setWho(v)
                setSel(new Set())
              }}
              placeholder="All customers"
            />
          </div>
          {who && (
            <S.IconButton
              tone="quiet"
              icon={<S.CloseIcon size={16} />}
              label="Clear customer"
              onClick={() => {
                setWho("")
                setSel(new Set())
              }}
            />
          )}
        </div>
        <S.Fold open={sel.size > 0} className="bulkfold">
          <div className="bulk">
            <strong>{sel.size.toLocaleString()} selected</strong>
            <Button
              icon={<S.PrinterIcon />}
              onRun={async () => {
                await wait(1100)
                return "Labels sent"
              }}
            >
              Print labels
            </Button>
            <S.Confirm
              key={rows.length}
              icon={<S.TrashIcon />}
              label="Remove"
              question={`Remove ${sel.size.toLocaleString()} ${sel.size === 1 ? "order" : "orders"}?`}
              confirm="Remove"
              onConfirm={() => remove(sel)}
            />
            <Button tone="quiet" onClick={() => setSel(new Set())}>
              Deselect
            </Button>
          </div>
        </S.Fold>
        <div className="tablebox">
          <S.DataTable
            label="Orders"
            rows={shown}
            columns={columns}
            rowKey={rowKey}
            selectable
            selected={sel}
            onSelectedChange={setSel}
            height="100%"
            compact={slimRow}
            minWidth={912}
            rowHeight={density === "spacious" ? 60 : density === "compact" && !coarse ? 40 : 52}
            detailHeight={narrow ? 178 : 112}
            empty={
              <S.Empty title="No orders match">
                <p>Try another status, or clear the customer.</p>
              </S.Empty>
            }
            detail={(o) => (
              <div className="detail">
                <p className="soft">
                  {o.copies} copies for {o.customer}, due {day(o.due)}.
                </p>
                <div>
                  <S.DropdownMenu
                    label="Move to"
                    items={(["Queued", "Printing", "Shipped"] as const).map((s) => ({
                      label: s,
                      disabled: s === o.status,
                      onSelect: () => set(o.id, s),
                    }))}
                  />
                  <Button
                    icon={<S.SendIcon />}
                    onRun={async () => {
                      await wait(1000)
                      if (o.copies % 3 === 0) throw new Error("Press 2 is offline")
                      return "Proof sent"
                    }}
                  >
                    Send proof
                  </Button>
                  <S.Confirm
                    icon={<S.TrashIcon />}
                    label="Remove"
                    question="Remove this order?"
                    confirm="Remove"
                    onConfirm={() => remove(new Set([o.id]))}
                  />
                </div>
              </div>
            )}
          />
        </div>
      </div>
      <NewOrder
        open={panel === "new"}
        onOpenChange={(o) => setPanel(o ? "new" : null)}
        add={(o) => {
          const id = `P-${nextOrder.current++}`
          setRows([{ ...o, id, status: "Queued", total: o.copies * 3 }, ...rows])
          setStatus("All")
          setWho("")
          report(`${id} placed for ${o.customer}.`, {
            undo: () => setRows((r) => r.filter((x) => x.id !== id)),
          })
        }}
      />
      <S.Sheet
        open={panel === "load"}
        returnFocusRef={loadTrigger}
        onOpenChange={() => setPanel(null)}
        title="Press load"
        description="Production this week"
        footer={
          <Button onClick={() => setPanel("log")} icon={<S.ListIcon />}>
            View job log
          </Button>
        }
      >
        <div className="stack wide">
          <S.Chart title="Sheets per day" data={week} format={(n) => `${n} sheets`} />
          <S.Progress label="Press 1, blue plate" value={64} />
          <S.Progress label="Press 2, connecting" />
          <S.Alert title="Press 2 is reconnecting" tone="note">
            The last job went to press 1.
          </S.Alert>
        </div>
      </S.Sheet>
      <S.Drawer
        open={panel === "log"}
        returnFocusRef={logTrigger}
        onOpenChange={() => setPanel(null)}
        title="Job log"
        description="P-10004 · 4 steps · 3.16 s"
        footer={
          <>
            <small>Press 1 · 1 retry</small>
            <Button icon={<S.GaugeIcon />} onClick={() => setPanel("load")}>
              Press load
            </Button>
          </>
        }
      >
        <S.Trace label="Job log" steps={trace} />
      </S.Drawer>
    </S.Stage>
  )
}

const Hold = ({ kind }: { kind: "Dialog" | "Sheet" | "Drawer" }) => {
  const [open, setOpen] = useState(false)
  const [paper, setPaper] = useState("Cotton")
  const [time, setTime] = useState("14:30")
  const [approved, approve] = useState(false)
  const P = S[kind]
  const title = kind === "Sheet" ? "Paper stock" : kind === "Drawer" ? "Pickup time" : "Review proof"
  return (
    <div className="mini proof-stage">
      <S.Stage title="Proof">
        <div className="minipage">
          <div className="proof-art" aria-hidden>
            <i />
            <i />
            <i />
          </div>
          <div className="proof-row">
            <div>
              <strong>Studio poster</strong>
              <small>
                {kind === "Sheet" ? paper : kind === "Drawer" ? time : approved ? "Approved" : "Proof 03"}
              </small>
            </div>
            <Button onClick={() => setOpen(true)}>Open {kind.toLowerCase()}</Button>
          </div>
        </div>
        <P open={open} onOpenChange={setOpen} title={title}>
          {kind === "Sheet" ? (
            <S.RadioGroup
              label="Paper stock"
              options={[
                { label: "Cotton", hint: "300 gsm", value: "Cotton" },
                { label: "Tracing", hint: "90 gsm", value: "Tracing" },
                { label: "Card", hint: "250 gsm", value: "Card" },
              ]}
              value={paper}
              onValueChange={setPaper}
            />
          ) : kind === "Drawer" ? (
            <S.TimeInput label="Pickup time" value={time} onValueChange={setTime} />
          ) : (
            <div className="stack">
              <p className="soft">Studio poster · 100 copies on cotton rag</p>
              <Button
                tone="act"
                icon={<S.CheckIcon />}
                onClick={() => {
                  approve(!approved)
                  setOpen(false)
                }}
              >
                {approved ? "Reopen proof" : "Approve proof"}
              </Button>
            </div>
          )}
        </P>
      </S.Stage>
    </div>
  )
}
const Chat = () => {
  const [m, set] = useState(["Proof is ready.", "The red looks heavy.", "I can cut it by a tenth."])
  const [n, setN] = useState(0)
  return (
    <>
      <div className="mini">
        <S.MessageScroller label="Chat" count={m.length}>
          {m.map((t, i) => (
            <S.Message key={i} from={i % 2 ? "Mara Hoti" : "Press Room"} side={i % 2 ? "end" : "start"}>
              {t}
            </S.Message>
          ))}
        </S.MessageScroller>
      </div>
      <Button
        onClick={() => {
          set([...m, ["Sounds good.", "Sending it now.", "Thank you."][n % 3]!])
          setN(n + 1)
        }}
      >
        Add a message
      </Button>
    </>
  )
}
const acts: S.Action[] = [
  { label: "Copy", icon: <S.CopyIcon size={16} />, onSelect: () => report("Copied the order.") },
  { label: "Move", icon: <S.SendIcon size={16} />, onSelect: () => report("Moved.") },
  {
    label: "Remove",
    icon: <S.TrashIcon size={16} />,
    tone: "danger",
    onSelect: () => report("Removed.", { undo() {} }),
  },
]
const G: Record<ComponentName, () => ReactNode> = {
  "Proof Compare": () => <ProofCompare />,
  "Revision Field": () => <RevisionField />,
  Allocation: () => <Allocation />,
  Accordion: () => (
    <S.Accordion
      defaultValue={["a"]}
      items={[
        { value: "a", label: "Delivery", content: "Bike courier, Thursday." },
        { value: "b", label: "Returns", content: "Send it back within 14 days." },
      ]}
    />
  ),
  Alert: () => (
    <S.Alert title="Press 2 is offline" tone="warn">
      Jobs are going to press 1.
    </S.Alert>
  ),
  Picker: () => (
    <S.Picker
      label="Paper"
      defaultValue="Cotton"
      options={[
        ["Newsprint", "45 gsm"],
        ["Cotton", "300 gsm"],
        ["Card", "250 gsm"],
        ["Tracing", "90 gsm"],
        ["Kraft", "120 gsm"],
      ].map(([l, h]) => ({ value: l!, label: l!, hint: h }))}
    />
  ),
  Sentence: () => <Order />,
  Tape: () => <S.Tape label="Copies" min={1} max={120} defaultValue={40} />,
  "Alert Dialog": () => <AlertDialog />,
  "Aspect Ratio": () => (
    <S.AspectRatio
      ratio={16 / 7}
      style={{
        background: "var(--sl-tint)",
        color: "var(--sl-act-ink)",
        borderRadius: 18,
        display: "grid",
        placeItems: "center",
      }}
    >
      16 by 7
    </S.AspectRatio>
  ),
  Attachment: () => (
    <div className="stack">
      <S.Attachment name="poster-final.pdf" size="4.2 MB" onRemove={() => report("File removed.")} />
      <S.Attachment name="cover.png" progress={62} />
    </div>
  ),
  Avatar: () => (
    <div className="sl-group">
      <S.Avatar name="Mara Hoti" />
      <S.Avatar name="Press Room" />
      <S.Avatar name="Ilir Dema" />
    </div>
  ),
  Badge: () => (
    <div className="sl-group">
      <S.Badge>Queued</S.Badge>
      <S.Badge tone="note">Printing</S.Badge>
      <S.Badge tone="good">Shipped</S.Badge>
      <S.Badge tone="warn">Late</S.Badge>
    </div>
  ),
  Breadcrumb: () => (
    <S.Breadcrumb
      items={[{ label: "Shop", href: "#orders" }, { label: "Orders", href: "#orders" }, { label: "P-10004" }]}
    />
  ),
  Bubble: () => <S.Bubble>The red looks heavy.</S.Bubble>,
  Button: () => (
    <div className="sl-group">
      <Button
        tone="act"
        onRun={async () => {
          await wait(900)
          return "Saved"
        }}
      >
        Save
      </Button>
      <Button
        onRun={async () => {
          await wait(700)
          throw new Error("No connection")
        }}
      >
        Fail
      </Button>
      <S.IconButton icon={<S.PlusIcon />} label="Add page" reveal />
    </div>
  ),
  "Button Group": () => <ButtonGroup />,
  Calendar: () => <S.Calendar defaultValue="2027-01-14" />,
  Card: () => (
    <S.Card title="Cotton rag" style={{ background: "var(--sl-sheet)" }}>
      <div className="stocks" aria-hidden>
        <i />
        <i />
        <i />
      </div>
      <div className="spec">
        <span>Soft, uncoated</span>
        <S.Badge>300 gsm</S.Badge>
      </div>
    </S.Card>
  ),
  Carousel: () => (
    <S.Carousel label="Papers" itemWidth={180}>
      {["Newsprint", "Cotton rag", "Card", "Tracing"].map((t) => (
        <S.Card key={t} title={t}>
          <span className="soft">Sample sheet</span>
        </S.Card>
      ))}
    </S.Carousel>
  ),
  Chart: () => <S.Chart title="Sheets per day" data={week} height={110} />,
  Checkbox: () => (
    <div className="stack">
      <S.Checkbox defaultChecked hint="One PDF by email">
        Send a proof
      </S.Checkbox>
      <S.Checkbox indeterminate>Some rows</S.Checkbox>
    </div>
  ),
  "Code Block": () => <S.CodeBlock title="Terminal" code="npx slat-ui add select" />,
  Collapsible: () => <S.Collapsible label="Shipping notes">Leave it with the front desk.</S.Collapsible>,
  Combobox: () => <S.Combobox label="Customer" options={customers} defaultValue="c42" rows={4} />,
  Command: () => (
    <S.Command
      label="Commands"
      rows={4}
      placeholder="Find an action or page"
      items={[
        {
          label: "Open orders",
          value: "orders",
          hint: "Page",
          icon: <S.TrayIcon />,
          onSelect: () => {
            location.hash = "orders"
          },
        },
        {
          label: "Install Slat",
          value: "install",
          hint: "Page",
          icon: <S.DownloadIcon />,
          onSelect: () => {
            location.hash = "install"
          },
        },
        ...acts.map((a) => ({ ...a, value: a.label, hint: "Proof" })),
      ]}
    />
  ),
  "Context Menu": () => (
    <S.ContextMenu label="Proof actions" items={acts}>
      <div tabIndex={0} className="target" role="group" aria-label="Proof 3, right-click for actions">
        <S.FileIcon size={24} />
        <span>
          Proof 03.pdf<small>Right-click or tap the menu</small>
        </span>
        <S.IconButton
          icon={<S.MoreIcon />}
          label="Proof menu"
          onClick={(e) =>
            e.currentTarget.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }))
          }
        />
      </div>
    </S.ContextMenu>
  ),
  "Data Table": () => (
    <S.DataTable
      label="Recent orders"
      rows={few}
      rowKey={rowKey}
      height="calc(42px + 3 * var(--sl-table-row,48px))"
      minWidth={232}
      columns={fewCols}
      detail={(o) => (
        <p>
          {o.copies} copies, due {day(o.due)}
        </p>
      )}
      detailHeight={48}
    />
  ),
  "Time Input": () => <S.TimeInput label="Pickup time" defaultValue="14:30" />,
  "Date Picker": () => <S.DatePicker label="Due" defaultValue="2027-01-14" />,
  Dialog: () => <Hold kind="Dialog" />,
  Sheet: () => <Hold kind="Sheet" />,
  Drawer: () => <Hold kind="Drawer" />,
  Direction: () => (
    <S.Direction dir="rtl">
      <Select label="حجم" options={opt("صغير", "متوسط", "كبير")} />
    </S.Direction>
  ),
  "Dropdown Menu": () => <DropdownMenu />,
  Empty: () => (
    <S.Empty title="No proofs yet">
      <p>Upload a PDF to make the first one.</p>
    </S.Empty>
  ),
  Field: () => (
    <S.Field label="Name" hint="As it appears on the label">
      <S.Input defaultValue="Linden Press" maxLength={30} />
    </S.Field>
  ),
  "Hover Card": () => (
    <S.HoverCard before="Checked by " label="Mara Hoti">
      <S.Item before={<S.Avatar name="Mara Hoti" />} title="Mara Hoti" hint="Color checks, press room" />
    </S.HoverCard>
  ),
  Input: () => (
    <div className="stack pairs">
      <S.Field label="Email" error="Add an @, like mara@example.com">
        <S.Input defaultValue="mara.example.com" />
      </S.Field>
      <S.Field label="Password">
        <S.Input type="password" defaultValue="linden-press" autoComplete="off" />
      </S.Field>
    </div>
  ),
  "Input Group": () => <S.InputGroup aria-label="Price" defaultValue="340" after={<span>euro</span>} />,
  "Input OTP": () => <S.InputOTP aria-label="Code" defaultValue="402" />,
  Item: () => (
    <S.Item
      before={<S.Avatar name="Press Room" />}
      title="Press Room"
      hint="4 jobs waiting"
      after={<Button>Open</Button>}
    />
  ),
  Kbd: () => (
    <p>
      <S.Kbd>Ctrl</S.Kbd> <S.Kbd>K</S.Kbd> opens search
    </p>
  ),
  Label: () => (
    <div className="stack tightly">
      <S.Label htmlFor="lbl">Copies</S.Label>
      <S.Input id="lbl" defaultValue="40" />
    </div>
  ),
  Marker: () => <S.Marker>Mara joined</S.Marker>,
  Menubar: () => (
    <S.Menubar
      label="File"
      menus={[
        { label: "File", items: acts.slice(0, 2) },
        { label: "Edit", items: acts },
      ]}
    />
  ),
  Message: () => (
    <S.Message from="Mara Hoti" time="14:02">
      The red looks heavy.
    </S.Message>
  ),
  "Message Scroller": () => <Chat />,
  "Native Select": () => <S.NativeSelect aria-label="City" options={opt("Tirana", "Durres", "Vlore")} />,
  "Navigation Menu": () => (
    <S.NavigationMenu
      label="Site"
      items={[
        { label: "Home", href: "#components", current: true },
        {
          label: "Papers",
          links: [
            { label: "Cotton rag", href: "#components", hint: "300 gsm" },
            { label: "Card", href: "#components", hint: "250 gsm" },
          ],
        },
        { label: "Help", href: "#install" },
      ]}
    />
  ),
  Pagination: () => <S.Pagination pages={9} />,
  Popover: () => (
    <S.Popover before="Paper is " label="300 gsm">
      <p>That is about as thick as a postcard.</p>
    </S.Popover>
  ),
  Progress: () => (
    <div className="stack">
      <S.Progress label="Blue plate" value={64} />
      <S.Progress label="Connecting" />
    </div>
  ),
  Questionnaire: () => (
    <S.Questionnaire
      onDone={() => report("Answers saved.")}
      defaultValue={{ a: "Poster" }}
      questions={[
        { id: "a", ask: "What are you printing?", options: opt("Poster", "Book", "Card") },
        { id: "b", ask: "How soon?", options: opt("This week", "Next week", "No rush") },
      ]}
    />
  ),
  "Radio Group": () => (
    <S.RadioGroup
      label="Speed"
      defaultValue="n"
      options={[
        { value: "n", label: "Normal", hint: "5 days" },
        { value: "f", label: "Fast", hint: "2 days, costs 20 euro more" },
      ]}
    />
  ),
  Resizable: () => (
    <div className="mini">
      <S.Resizable
        label="Panes"
        start={<div className="pane">Files</div>}
        end={<div className="pane">Preview</div>}
      />
    </div>
  ),
  "Scroll Area": () => (
    <S.ScrollArea label="Notes" className="sl-sheet passes">
      {Array.from({ length: 9 }, (_, i) => (
        <p key={i}>Pass {i + 1} checked</p>
      ))}
    </S.ScrollArea>
  ),
  Select: () => <Select label="Size" options={opt("Small", "Medium", "Large")} defaultValue="Medium" />,
  Separator: () => (
    <div className="stack">
      <span>Above</span>
      <S.Separator />
      <span>Below</span>
    </div>
  ),
  Sidebar: () => (
    <div className="mini">
      <S.Sidebar
        label="Example"
        defaultFolded={false}
        groups={[
          {
            items: [
              { label: "Orders", href: "#orders" },
              { label: "Components", href: "#components", current: true },
            ],
          },
        ]}
      />
    </div>
  ),
  Skeleton: () => (
    <div className="stack">
      <S.Skeleton width="60%" />
      <S.Skeleton />
      <S.Skeleton width="80%" />
    </div>
  ),
  Slider: () => <S.Slider label="Copies" min={0} max={500} step={10} defaultValue={180} />,
  Spinner: () => <S.Spinner />,
  Switch: () => <S.Switch label="Finish" off="Matte finish" on="Gloss finish" />,
  Table: () => (
    <S.Table aria-label="Papers">
      <thead>
        <tr>
          <th>Paper</th>
          <th data-num>Weight</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Cotton rag</td>
          <td data-num>300 gsm</td>
        </tr>
        <tr>
          <td>Card</td>
          <td data-num>250 gsm</td>
        </tr>
      </tbody>
    </S.Table>
  ),
  Tabs: () => (
    <S.Tabs
      label="Order"
      tabs={[
        { value: "p", label: "Proof", content: <p>Second pass, three inks.</p> },
        { value: "d", label: "Delivery", content: <p>Thursday morning.</p> },
        { value: "i", label: "Invoice", content: <p>€340, due in 14 days.</p> },
      ]}
    />
  ),
  Textarea: () => (
    <S.Field label="Notes">
      <S.Textarea defaultValue="Keep the red light." />
    </S.Field>
  ),
  Toast: () => (
    <S.Inline>
      <Button onClick={() => report("Proof 4 moved to the archive.", { undo() {} })}>With undo</Button>
      <Button
        onClick={() =>
          void S.reportWork(wait(1800), { busy: "Sending 3 proofs…", done: "3 proofs sent." }).catch(() => {})
        }
      >
        With work
      </Button>
      <Button
        onClick={() =>
          report("Press 2 is offline.", {
            tone: "warn",
            detail: "Jobs are going to press 1.",
            action: { label: "See orders", run: () => (location.hash = "orders") },
          })
        }
      >
        With a problem
      </Button>
    </S.Inline>
  ),
  Toggle: () => <S.Toggle defaultPressed>Show grid</S.Toggle>,
  Foresight: () => <Foresight />,
  Estimate: () => <Estimate />,
  Tradeoff: () => <Tradeoff />,
  Gist: () => <Gist />,
  Rewind: () => <Rewind />,
  Arrange: () => <Arrange />,
  Board: () => <Board />,
  Tree: () => <Tree />,
  Form: () => (
    <OrderForm
      start={{ ...blankDraft, who: "c42", mail: "mara@example.com", paper: "Cotton", copies: 180 }}
      onDone={(_, n) => report(`Order placed for ${n}.`)}
    />
  ),
  "Multi Select": () => (
    <S.MultiSelect
      label="Finishing"
      defaultValue={["Fold", "Trim", "Number"]}
      options={opt("Fold", "Trim", "Laminate", "Round corners", "Perforate", "Number", "Punch holes", "Wrap")}
    />
  ),
  "Multi Combobox": () => (
    <S.MultiCombobox label="Customers" options={customers} defaultValue={["c42", "c7", "c301"]} rows={4} />
  ),
  "Date Range": () => <S.DateRange defaultValue={{ from: "2027-01-14", to: "2027-01-26" }} />,
  "Toggle Group": () => <S.ToggleGroup label="Inks" options={opt("Blue", "Red")} defaultValue={["Blue"]} />,
  Tooltip: () => (
    <p>
      Weighs <S.Tooltip text="Grams per square metre">300 gsm</S.Tooltip>, point at it
    </p>
  ),
  Trace: () => <S.Trace label="Job" steps={trace} />,
  Typography: () => (
    <S.Typography>
      <h3>Keep the red light</h3>
      <p>
        Heavy ink dries slowly. <a href="#install">Read more</a>
      </p>
    </S.Typography>
  ),
}
const Mark = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
    <path
      fill="currentColor"
      d={S.outline([
        { x: 1, y: 3.5, w: 18, h: 10, r: 5, k: 7 },
        { x: 9, y: 14.5, w: 18, h: 10, r: 5, k: 7 },
      ])}
    />
  </svg>
)

function Order({ big }: { big?: boolean }) {
  const [n, setN] = useState(0),
    [paper, setPaper] = useState(""),
    [fin, setFin] = useState<string[]>([]),
    [span, setSpan] = useState<S.Span>({ from: "", to: "" })
  const whole = n > 0 && paper && fin.length > 0 && span.from
  return (
    <div className="order">
      <S.Sentence label="Print order, as a sentence">
        Print
        <S.Blank label="Copies" placeholder="how many" value={n ? String(n) : ""} onValueChange={() => {}}>
          <div className="blankpad">
            <S.Slider label="Copies" min={0} max={500} step={10} value={n} onValueChange={setN} />
          </div>
        </S.Blank>
        posters on
        <S.Blank
          label="Paper"
          placeholder="which paper"
          value={paper}
          onValueChange={setPaper}
          options={[
            ["cotton", "300 gsm"],
            ["newsprint", "45 gsm"],
            ["card", "250 gsm"],
            ["tracing paper", "90 gsm"],
          ].map(([l, h]) => ({ value: l!, label: l!, hint: h }))}
        />
        then
        <S.Blank
          label="Finishing"
          placeholder="finish them"
          value={fin}
          onValueChange={setFin}
          options={opt("fold", "trim", "laminate", "perforate")}
        />
        and deliver
        <S.Blank
          label="Delivery"
          placeholder="on which days"
          value={span.from ? span.from + span.to : ""}
          say={() => (span.from === span.to ? day(span.from) : `${day(span.from)} to ${day(span.to)}`)}
          onValueChange={() => {}}
        >
          <div className="blankpad">
            <S.DateRange value={span} onValueChange={setSpan} min="2027-01-01" />
          </div>
        </S.Blank>
      </S.Sentence>
      <div className="order-end">
        <Button
          tone="act"
          disabled={!whole}
          onRun={async () => {
            await wait(900)
            report("Your poster order was placed.")
            return "Order placed"
          }}
        >
          Place order
        </Button>
        <span>{whole ? "Reads right? Send it." : big ? "Press the gray words to fill them in." : ""}</span>
      </div>
    </div>
  )
}
function Home({ go }: { go: (v: string) => void }) {
  return (
    <div className="home">
      <Overview>
        <Order big />
      </Overview>
      <section className="band">
        <div className="in rules">
          <article className="r1">
            <h2>Selections take color</h2>
            <p>Select a finish, then drag across the others to add them.</p>
            <div>
              <S.MultiSelect
                label="Finishing"
                defaultValue={["Fold", "Trim", "Number"]}
                options={opt("Fold", "Trim", "Laminate", "Round corners", "Perforate", "Number")}
              />
              <S.Slider label="Copies" max={500} step={10} defaultValue={220} />
              <S.Switch
                label="Send a proof"
                off="Send a proof first"
                on="Send a proof first"
                defaultChecked
              />
            </div>
          </article>
          <article className="r2">
            <h2>Neighbors join</h2>
            <p>Pick a start and end date to join the days in between.</p>
            <div>
              <S.DateRange defaultValue={{ from: "2027-01-14", to: "2027-01-26" }} />
            </div>
          </article>
          <article className="r3">
            <h2>What opens stays attached</h2>
            <p>
              Menus and lists grow out of the thing you pressed, as one shape. You never lose track of where
              something came from.
            </p>
            <div className="sl-group">
              <S.DropdownMenu label="Actions" icon={<S.PrinterIcon />} items={acts} />
              <S.Popover before="Checked by " label="Mara Hoti">
                <S.Item
                  before={<S.Avatar name="Mara Hoti" />}
                  title="Mara Hoti"
                  hint="Color checks, press room"
                />
              </S.Popover>
              <div className="w200">
                <S.Picker
                  label="Paper"
                  placeholder="Choose a paper"
                  options={opt("Newsprint", "Cotton", "Card", "Tracing", "Kraft")}
                />
              </div>
            </div>
          </article>
        </div>
      </section>
      <section className="band tintband">
        <div className="in formshow">
          <div className="say">
            <h2>Forms people finish</h2>
            <p>
              Every good answer joins the one before it. What’s left stays gray, and a mistake stands apart in
              red with the fix in plain words.
            </p>
            <ul>
              <li>Errors wait until someone leaves the field</li>
              <li>The footer names what’s missing and takes you there</li>
              <li>Fields can appear when they’re needed: choose Courier</li>
            </ul>
          </div>
          <OrderForm
            start={{ ...blankDraft, who: "c42", mail: "mara@example.com", paper: "Cotton" }}
            onDone={(_, n) => report(`Order placed for ${n}.`)}
          />
        </div>
      </section>
      <section className="band">
        <div className="in">
          <h2>Explore 10,000 orders</h2>
          <a className="orders-link" href="#orders">
            Open the example app ↗
          </a>
          <p className="lead">Sort a column, select a batch, or open a row for details.</p>
          <div className="work">
            <div className="tablecard">
              <S.DataTable
                label="Orders"
                rows={seed}
                columns={homeCols}
                rowKey={rowKey}
                selectable
                defaultSelected={new Set(["P-10002", "P-10003", "P-10004"])}
                height="calc(var(--sl-head-height) + var(--preview-rows) * var(--rh))"
                minWidth={560}
                compact={slimRow}
                detailHeight={64}
                detail={(o) => (
                  <p className="soft">
                    {o.copies} copies of {o.item.toLowerCase()}, due {day(o.due)}.
                  </p>
                )}
              />
            </div>
            <div className="sidecards">
              <div className="card">
                <S.Tabs
                  label="Order"
                  tabs={[
                    {
                      value: "p",
                      label: "Proof",
                      content: <p>Second pass, three inks. Mara has checked the red.</p>,
                    },
                    {
                      value: "d",
                      label: "Delivery",
                      content: <p>Bike courier, Thursday morning. Leave it with the front desk.</p>,
                    },
                    { value: "i", label: "Invoice", content: <p>€340, due in 14 days.</p> },
                  ]}
                />
              </div>
              <div className="card">
                <S.Chart title="Sheets per day" data={week} height={128} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="band endband">
        <div className="in">
          <h2>Take it apart. It’s yours.</h2>
          <p className="lead">
            React and TypeScript source in your project, one accent color to set, and nothing else to install.
          </p>
          <div className="endrow">
            <S.CodeBlock title="Terminal" code="npx slat-ui add --all" />
            <Button onClick={() => go("install")}>How to install</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
const slimRow = (r: Order) => (
  <>
    <b className="strong">{r.customer}</b>
    <S.Badge tone={tone[r.status]}>{r.status}</S.Badge>
    <span className="soft">{r.item}</span>
    <span>{euro(r.total)}</span>
  </>
)
const homeCols: S.Column<Order>[] = [
  {
    key: "id",
    header: "Order",
    width: "100px",
    sort: (r) => r.id,
    cell: (r) => <b className="strong">{r.id}</b>,
  },
  {
    key: "c",
    header: "Customer",
    width: "minmax(130px, 1fr)",
    sort: (r) => r.customer,
    cell: (r) => r.customer,
  },
  {
    key: "s",
    header: "Status",
    width: "116px",
    sort: (r) => r.status,
    cell: (r) => <S.Badge tone={tone[r.status]}>{r.status}</S.Badge>,
  },
  { key: "t", header: "Total", width: "116px", num: true, sort: (r) => r.total, cell: (r) => euro(r.total) },
]
const few = seed.slice(0, 40)
const fewCols: S.Column<Order>[] = [
  {
    key: "id",
    header: "Order",
    width: "96px",
    sort: (r) => r.id,
    cell: (r) => <b className="strong">{r.id}</b>,
  },
  { key: "t", header: "Total", num: true, sort: (r) => r.total, cell: (r) => euro(r.total) },
]
function Install({ style, density, corners, finish, contrast, accent, dark }: Appearance) {
  const [bundle, setBundle] = useState("select data-table")
  const example = bundle === "select data-table" ? "Select" : "Form"
  const [, hue, chroma] = accents.find(([label]) => label === accent)!
  return (
    <div className="page">
      <S.Typography>
        <h1>Install</h1>
        <p>
          Install the Slat CLI from your local checkout. Run these commands in your React 19 project,
          replacing <code>../slat-ui</code> with the path to Slat. The CLI copies editable TypeScript and CSS
          into <code>components/slat</code>.
        </p>
      </S.Typography>
      <div className="steps">
        <section>
          <h2>1. Install the CLI</h2>
          <S.CodeBlock title="From your project directory" code="npm install --save-dev ../slat-ui" />
          <S.CodeBlock title="Find components" code={"npx slat-ui list\nnpx slat-ui search select"} />
        </section>
        <section>
          <h2>2. Choose components</h2>
          <S.Select
            label="Components to install"
            value={bundle}
            onValueChange={setBundle}
            options={[
              { value: "select data-table", label: "Select and Data Table" },
              { value: "form", label: "Form" },
              { value: "--all", label: "All components" },
            ]}
          />
          <S.CodeBlock title="Add to your project" code={"npx slat-ui add " + bundle} />
        </section>
        <section>
          <h2>3. Apply your theme</h2>
          <p className="soft">Change the toolbar settings to update this example.</p>
          <S.CodeBlock
            title="Root layout"
            code={`import "@/components/slat/slat.css"\n\n<html
  data-style="${style}"
  data-theme="${dark ? "dark" : "light"}"
  data-corners="${corners}"
  data-density="${density}"
  data-finish="${finish}"${contrast ? '\n  data-contrast="more"' : ""}${accent === "Ink" ? '\n  data-accent="ink"' : ""}
>
  <body className="sl">{children}</body>
</html>`}
          />
          {accent !== "Ink" && (
            <S.CodeBlock
              title={accent + " accent"}
              code={`:root {\n  --sl-hue: ${hue};\n  --sl-chroma: ${chroma};\n}`}
            />
          )}
        </section>
        <section>
          <h2>4. Try a component</h2>
          <S.CodeBlock title={example} code={snippet(example)} />
          <S.CodeBlock
            title="Rust engine, optional"
            code={`import { loadRustEngine } from "@/components/slat/core"\n\nloadRustEngine(fetch("/engine.wasm"))`}
          />
        </section>
      </div>
    </div>
  )
}

const views = ["home", "components", "orders", "install"],
  titles: Record<string, string> = {
    home: "Overview",
    components: "Library",
    orders: "Example app",
    install: "Install",
  }
type Appearance = {
  style: string
  dark: boolean
  contrast: boolean
  accent: string
  corners: string
  density: string
  finish: string
}
type Saved = Partial<Appearance> & {
  tight?: boolean
  position?: S.ToastPosition
}
const accents: [string, number, number][] = [
  ["Violet", 288, 1],
  ["Cobalt", 264, 1],
  ["Rose", 5, 0.95],
  ["Orange", 42, 0.85],
  ["Green", 155, 0.72],
  ["Ink", 270, 0],
]
const keep = {
  get(): Saved {
    try {
      return JSON.parse(localStorage.getItem("slat") ?? "{}")
    } catch {
      return {}
    }
  },
  set(v: Saved) {
    try {
      localStorage.setItem("slat", JSON.stringify(v))
    } catch {}
  },
}
function App({ saved }: { saved: Saved }) {
  const read = () => location.hash.slice(1)
  const [route, setView] = useState(read),
    main = useRef<HTMLElement>(null)
  const [section = "", item = ""] = route.split("/")
  const view = views.includes(section) ? section : Object.hasOwn(Sections, section) ? "components" : "home"
  const [dark, setDark] = useState(
    () =>
      saved.dark ??
      (document.documentElement.dataset.theme
        ? document.documentElement.dataset.theme === "dark"
        : matchMedia("(prefers-color-scheme: dark)").matches),
  )
  const [contrast, setContrast] = useState(saved.contrast ?? false)
  const [style, setStyle] = useState(saved.style ?? "paper")
  const [corners, setCorners] = useState(saved.corners ?? "soft")
  const [density, setDensity] = useState(saved.density ?? (saved.tight ? "compact" : "default")),
    [finish, setFinish] = useState(saved.finish ?? "matte"),
    [position, setPosition] = useState<S.ToastPosition>(saved.position ?? "bottom-right"),
    [styling, showStyle] = useState(false),
    styleButton = useRef<HTMLButtonElement>(null),
    [accent, setAccent] = useState(accents.some((a) => a[0] === saved.accent) ? saved.accent! : "Cobalt")
  useEffect(() => {
    const f = () => setView(read())
    addEventListener("hashchange", f)
    return () => removeEventListener("hashchange", f)
  }, [])
  useLayoutEffect(() => {
    main.current?.scrollTo(0, 0)
  }, [route])
  useLayoutEffect(() => {
    const h = document.documentElement
    h.dataset.still = ""
    const t = setTimeout(() => {
      delete h.dataset.still
    }, 60)
    return () => clearTimeout(t)
  }, [dark, accent])
  useLayoutEffect(() => {
    const h = document.documentElement,
      [, hue, c] = accents.find((a) => a[0] === accent)!
    if (contrast) h.dataset.contrast = "more"
    else delete h.dataset.contrast
    h.dataset.style = style
    h.dataset.corners = corners
    h.dataset.theme = dark ? "dark" : "light"
    h.dataset.density = density
    h.dataset.finish = finish
    if (accent === "Ink") {
      h.dataset.accent = "ink"
      h.style.removeProperty("--sl-hue")
      h.style.removeProperty("--sl-chroma")
    } else {
      delete h.dataset.accent
      h.style.setProperty("--sl-hue", String(hue))
      h.style.setProperty("--sl-chroma", String(c))
    }
    ;(window as any).claude?.hot?.snapshot?.(() => ({
      dark,
      contrast,
      density,
      finish,
      position,
      accent,
      style,
      corners,
    }))
  }, [dark, contrast, density, finish, position, accent, style, corners])
  // the viewer around this page has its own light and dark: follow it when it changes
  useEffect(() => {
    const o = new MutationObserver(() => {
      const t = document.documentElement.dataset.theme
      if (t) setDark(t === "dark")
    })
    o.observe(document.documentElement, { attributeFilter: ["data-theme"] })
    return () => o.disconnect()
  }, [])
  const mine = (v: Saved) => keep.set({ ...keep.get(), ...v }),
    go = useCallback((v: string) => {
      location.hash = v
    }, [])
  const swatch = <span className="swatch" />
  return (
    <div className="site" data-view={view}>
      <header className="nav">
        <a className="logo" href="#home" aria-label="Slat, overview">
          <Mark />
          <b>Slat</b>
        </a>
        <nav aria-label="Main" className="links">
          <S.Fuse one at={view} />
          {views.map((v) => (
            <a key={v} href={`#${v}`} data-fuse={v === view} aria-current={v === view ? "page" : undefined}>
              {v === "orders" ? (
                <>
                  Example<span className="ex">&nbsp;app</span>
                </>
              ) : (
                titles[v]
              )}
            </a>
          ))}
        </nav>
        <div className="look">
          <S.IconButton
            ref={styleButton}
            icon={<S.SlatsIcon size={20} />}
            label="Appearance"
            aria-expanded={styling}
            aria-haspopup="dialog"
            onClick={() => showStyle(!styling)}
          />
          <S.Joined
            anchor={styleButton}
            open={styling}
            onClose={() => showStyle(false)}
            copy={<S.SlatsIcon size={20} />}
            align="end"
            label="Appearance"
            role="dialog"
            focus
          >
            <div className="appearance">
              <strong>Style</strong>
              <Select
                fill
                soft
                label="Style"
                value={style}
                onValueChange={(v) => {
                  setStyle(v)
                  mine({ style: v })
                }}
                options={[
                  { value: "paper", label: "Paper" },
                  { value: "classic", label: "Classic" },
                ]}
              />
              <strong>Corners</strong>
              <Select
                fill
                soft
                label="Corners"
                value={corners}
                onValueChange={(v) => {
                  setCorners(v)
                  mine({ corners: v })
                }}
                options={[
                  { value: "round", label: "Round" },
                  { value: "soft", label: "Soft" },
                ]}
              />
              <strong className="density-label">Density</strong>
              <Select
                fill
                soft
                label="Density"
                value={density}
                onValueChange={(v) => {
                  setDensity(v)
                  mine({ density: v })
                }}
                options={["Compact", "Default", "Spacious"].map((label) => ({
                  value: label.toLowerCase(),
                  label,
                }))}
              />
              <strong>Finish</strong>
              <Select
                fill
                soft
                label="Finish"
                value={finish}
                onValueChange={(v) => {
                  setFinish(v)
                  mine({ finish: v })
                }}
                options={[
                  { value: "matte", label: "Matte" },
                  { value: "glossy", label: "Glossy" },
                ]}
              />
              <S.Switch
                label="Increase contrast"
                checked={contrast}
                onCheckedChange={(v) => {
                  setContrast(v)
                  mine({ contrast: v })
                }}
                on="Increase contrast"
                off="Increase contrast"
              />
              <strong>Notifications</strong>
              <div className="positions" role="group" aria-label="Notification position">
                {(
                  [
                    "top-left",
                    "top-center",
                    "top-right",
                    "bottom-left",
                    "bottom-center",
                    "bottom-right",
                  ] as const
                ).map((pos) => (
                  <button
                    type="button"
                    key={pos}
                    aria-pressed={position === pos}
                    aria-label={pos.replace("-", " ")}
                    onClick={() => {
                      setPosition(pos)
                      mine({ position: pos })
                      report("Notifications appear here.")
                    }}
                  >
                    <i />
                  </button>
                ))}
              </div>
            </div>
          </S.Joined>
          <S.DropdownMenu
            iconOnly
            align="end"
            label={`Accent color, ${accent}`}
            icon={swatch}
            items={accents.map(([n, h, c]) => ({
              label: n,
              icon: (
                <span
                  className="swatch"
                  style={{ "--h": h, "--c": c } as React.CSSProperties}
                  data-ink={n === "Ink" || undefined}
                  data-own
                />
              ),
              onSelect: () => {
                setAccent(n)
                mine({ accent: n })
              },
            }))}
          />
          <S.IconButton
            icon={dark ? <S.MoonIcon /> : <S.SunIcon />}
            label={dark ? "Use light theme" : "Use dark theme"}
            onClick={() => {
              setDark(!dark)
              mine({ dark: !dark })
            }}
          />
        </div>
      </header>
      <main ref={main}>
        {view === "home" ? (
          <Home go={go} />
        ) : view === "components" ? (
          <System section={section} item={item} key={route}>
            <Gallery examples={G} Mark={Mark} />
          </System>
        ) : view === "orders" ? (
          <Orders density={density} go={go} />
        ) : (
          <Install {...{ style, density, corners, finish, contrast, accent, dark }} />
        )}
      </main>
      <S.Toaster position={position} />
    </div>
  )
}
S.loadRustEngine(Uint8Array.from(atob(WASM), (c) => c.charCodeAt(0)))
const root = createRoot(document.getElementById("root")!)
const hot = (window as any).claude?.hot
const start = (s?: Saved) => root.render(<App saved={{ ...keep.get(), ...s }} />)
hot?.ready ? hot.ready(start) : start(hot?.data)
