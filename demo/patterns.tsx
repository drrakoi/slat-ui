import { useEffect, useState } from "react"
import * as S from "../src"

export function CreateAccount() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [account, setAccount] = useState("")
  return account ? (
    <S.Alert title={"Welcome, " + account}>Your demo profile is ready.</S.Alert>
  ) : (
    <S.Form label="Create account" submit="Create demo profile" onSubmit={() => setAccount(name)}>
      <S.FormField label="Name" name="name" value={name}>
        <S.Input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </S.FormField>
      <S.FormField
        label="Email"
        name="email"
        value={email}
        check={(v) => (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? undefined : "Enter a valid email")}
      >
        <S.Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </S.FormField>
    </S.Form>
  )
}
export function Onboarding() {
  const [step, setStep] = useState(0)
  const [name, setName] = useState("")
  const [proof, setProof] = useState(true)
  return (
    <S.Stack>
      <S.Progress label="Setup" value={step + 1} max={3} />
      {step === 0 ? (
        <S.Field label="Studio">
          <S.Input value={name} onChange={(e) => setName(e.target.value)} />
        </S.Field>
      ) : step === 1 ? (
        <S.Switch
          label="Proofs"
          checked={proof}
          onCheckedChange={setProof}
          off="Skip proofs"
          on="Email proofs"
        />
      ) : (
        <S.Alert title={name}>{proof ? "Email proofs" : "Skip proofs"}</S.Alert>
      )}
      <S.Inline>
        {step > 0 && <S.Button onClick={() => setStep(step - 1)}>Back</S.Button>}
        {step < 2 && (
          <S.Button disabled={!name.trim()} onClick={() => setStep(step + 1)}>
            Continue
          </S.Button>
        )}
      </S.Inline>
    </S.Stack>
  )
}
export function InlineEditing() {
  const [name, setName] = useState("Studio poster")
  const [draft, setDraft] = useState<string>()
  return draft === undefined ? (
    <S.Inline>
      <strong>{name}</strong>
      <S.Button onClick={() => setDraft(name)}>Rename</S.Button>
    </S.Inline>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (draft.trim()) {
          setName(draft.trim())
          setDraft(undefined)
        }
      }}
    >
      <S.Inline>
        <S.Input
          aria-label="Order name"
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setDraft(undefined)
          }}
        />
        <S.Button type="submit">Save</S.Button>
        <S.Button onClick={() => setDraft(undefined)}>Cancel</S.Button>
      </S.Inline>
    </form>
  )
}
export function ConditionalFields() {
  const [deliver, setDeliver] = useState(false)
  return (
    <S.Stack>
      <S.Checkbox checked={deliver} onChange={(e) => setDeliver(e.target.checked)}>
        Send by courier
      </S.Checkbox>
      <S.Reveal open={deliver}>
        <S.Field label="Delivery instructions">
          <S.Textarea disabled={!deliver} />
        </S.Field>
      </S.Reveal>
    </S.Stack>
  )
}
export function Autosave() {
  const [name, setName] = useState(() => {
    try {
      return localStorage.getItem("slat-demo-studio") ?? ""
    } catch {
      return ""
    }
  })
  const [status, setStatus] = useState("")
  useEffect(() => {
    if (status !== "Saving…") return
    const timer = setTimeout(() => {
      try {
        localStorage.setItem("slat-demo-studio", name)
        setStatus("Saved on this device")
      } catch {
        setStatus("Storage unavailable")
      }
    }, 450)
    return () => clearTimeout(timer)
  }, [name, status])
  return (
    <S.Stack>
      <S.Field label="Studio name">
        <S.Input
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setStatus("Saving…")
          }}
        />
      </S.Field>
      <small role="status">{status}</small>
    </S.Stack>
  )
}
export function Address() {
  const [address, setAddress] = useState({ street: "", city: "", postal: "" })
  const [saved, setSaved] = useState("")
  return (
    <S.Stack>
      <S.Form
        label="Shipping address"
        submit="Preview label"
        onSubmit={() => setSaved(Object.values(address).join(", "))}
      >
        {(["street", "city", "postal"] as const).map((key, i) => (
          <S.FormField
            key={key}
            name={key}
            label={["Street", "City", "Postal code"][i]!}
            value={address[key]}
          >
            <S.Input
              autoComplete={["address-line1", "address-level2", "postal-code"][i]}
              value={address[key]}
              onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
            />
          </S.FormField>
        ))}
      </S.Form>
      <output>{saved}</output>
    </S.Stack>
  )
}
export function FilterBuilder() {
  const [inks, setInks] = useState<string[]>([])
  const [min, setMin] = useState(0)
  const jobs = [
    { ink: "Blue", copies: 40 },
    { ink: "Gold", copies: 100 },
    { ink: "Black", copies: 80 },
  ]
  return (
    <S.Stack>
      <S.MultiSelect
        label="Ink"
        options={jobs.map(({ ink }) => ({ label: ink, value: ink }))}
        value={inks}
        onValueChange={setInks}
      />
      <S.Slider label="Minimum copies" value={min} onValueChange={setMin} max={100} typed />
      <output>
        {jobs.filter((j) => j.copies >= min && (!inks.length || inks.includes(j.ink))).length} orders
      </output>
    </S.Stack>
  )
}
export function CommandCenter() {
  const [page, setPage] = useState("Orders")
  return (
    <S.Stack>
      <S.Command
        label="Go to"
        items={["Orders", "Papers", "Invoices"].map((label) => ({
          value: label,
          label,
          onSelect: () => setPage(label),
        }))}
      />
      <output>Current page · {page}</output>
    </S.Stack>
  )
}
export function BulkActions() {
  const [jobs, setJobs] = useState(["Poster", "Card", "Menu"])
  const [picked, setPicked] = useState<string[]>([])
  return (
    <S.Stack>
      {jobs.length ? (
        <S.Cluster
          label="Jobs"
          selection="multiple"
          options={jobs.map((label) => ({ value: label, label }))}
          value={picked}
          onValueChange={setPicked}
        />
      ) : (
        <S.Empty title="All archived" />
      )}
      <S.Inline>
        <S.Button
          disabled={!picked.length}
          onClick={() => {
            setJobs(jobs.filter((j) => !picked.includes(j)))
            setPicked([])
          }}
        >
          Archive {picked.length}
        </S.Button>
        <S.Button
          onClick={() => {
            setJobs(["Poster", "Card", "Menu"])
            setPicked([])
          }}
        >
          Reset
        </S.Button>
      </S.Inline>
    </S.Stack>
  )
}
export function Notifications() {
  const [unread, setUnread] = useState(["Proof approved", "Courier arrived"])
  return (
    <S.Stack>
      <S.Badge>{unread.length} unread</S.Badge>
      {unread.map((title) => (
        <S.Item
          key={title}
          title={title}
          after={
            <S.Button
              aria-label={"Mark read " + title}
              onClick={() => setUnread(unread.filter((t) => t !== title))}
            >
              Read
            </S.Button>
          }
        />
      ))}
      {!unread.length && <S.Empty title="All caught up" />}
    </S.Stack>
  )
}
export function EditableTable() {
  const [rows, setRows] = useState([
    { name: "Poster", count: "100" },
    { name: "Menu", count: "40" },
  ])
  return (
    <S.Table aria-label="Print queue">
      <thead>
        <tr>
          <th>Job</th>
          <th>Copies</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, count }, i) => (
          <tr key={name}>
            <td>{name}</td>
            <td>
              <S.Input
                aria-label={"Copies for " + name}
                type="number"
                min={1}
                value={count}
                onChange={(e) => setRows(rows.map((r, j) => (i === j ? { ...r, count: e.target.value } : r)))}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </S.Table>
  )
}
export function MasterDetail() {
  return (
    <S.DataTable
      label="Orders"
      height={240}
      minWidth={240}
      rows={[
        { title: "Poster", paper: "Cotton" },
        { title: "Menu", paper: "Card" },
      ]}
      columns={[{ key: "title", header: "Job", cell: (r) => r.title }]}
      rowKey={(r) => r.title}
      detail={(r) => <p>Stock · {r.paper}</p>}
    />
  )
}
export function Conversation() {
  const [summary, setSummary] = useState("")
  return (
    <S.Stack>
      <S.Questionnaire
        questions={[
          ["Book", "Poster"],
          ["Pickup", "Courier"],
        ].map((choices, i) => ({
          id: String(i),
          ask: i ? "Delivery?" : "Format?",
          options: choices.map((label) => ({ value: label, label })),
        }))}
        onDone={(v) => setSummary(Object.values(v).join(" · "))}
      />
      <output>{summary}</output>
    </S.Stack>
  )
}
export function ToolResponse() {
  const [steps, setSteps] = useState<S.TraceStep[]>([])
  return (
    <S.Stack>
      <S.Message from="You">Check stock for 100 posters.</S.Message>
      <S.Button
        onClick={() => {
          const start = performance.now()
          const available = [120, 80, 50].reduce((a, b) => a + b, 0)
          setSteps([
            {
              label: "Count sheets",
              start: 0,
              ms: Math.max(1, Math.ceil(performance.now() - start)),
              id: "stock",
              detail: available + " sheets in stock",
            },
          ])
        }}
      >
        Check sample inventory
      </S.Button>
      {steps.length > 0 && (
        <>
          <S.Trace label="Tools" steps={steps} />
          <S.Message from="Assistant">There are enough sheets for 100 posters.</S.Message>
        </>
      )}
    </S.Stack>
  )
}
export function Streaming() {
  const [count, setCount] = useState(0)
  const words = "Your proof is ready for review in the studio.".split(" ")
  useEffect(() => {
    if (!count || count >= words.length) return
    const timer = setTimeout(() => setCount(count + 1), 180)
    return () => clearTimeout(timer)
  }, [count, words.length])
  return (
    <S.Stack>
      <S.Button onClick={() => setCount(1)}>Stream sample</S.Button>
      <S.Progress label="Response" value={count} max={words.length} />
      <output>{words.slice(0, count).join(" ")}</output>
    </S.Stack>
  )
}
export function UndoAction() {
  const [archived, setArchived] = useState(false)
  return archived ? (
    <S.Item title="Proof archived" after={<S.Button onClick={() => setArchived(false)}>Undo</S.Button>} />
  ) : (
    <S.Item title="Studio proof" after={<S.Button onClick={() => setArchived(true)}>Archive</S.Button>} />
  )
}
export function ContextualEditing() {
  const [stock, setStock] = useState("Cotton")
  return (
    <S.Sentence label="Paper choice">
      Print 100 copies on{" "}
      <S.Blank
        label="Stock"
        placeholder="paper"
        options={["Cotton", "Kraft", "Card"].map((label) => ({ value: label, label }))}
        value={stock}
        onValueChange={setStock}
      />
      .
    </S.Sentence>
  )
}
export function SelectionActions() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set())
  const [summary, setSummary] = useState("")
  return (
    <S.Stack>
      <S.DataTable
        label="Proofs"
        height={184}
        minWidth={220}
        selectable
        selected={selected}
        onSelectedChange={setSelected}
        rows={["Cover", "Index", "Back"]}
        columns={[{ key: "proof", header: "Proof", cell: (v) => v }]}
        rowKey={(v) => v}
      />
      <S.Reveal open={selected.size > 0}>
        <S.Button onClick={() => setSummary(Array.from(selected).join(", "))}>
          Preview {selected.size} proofs
        </S.Button>
      </S.Reveal>
      <output>{summary}</output>
    </S.Stack>
  )
}
