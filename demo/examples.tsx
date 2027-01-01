import { useId, useRef, useState } from "react"
import * as S from "../src"

export function AccordionControlled({ multiple = false } = {}) {
  const [value, setValue] = useState(["a"])
  return (
    <S.Accordion
      items={[
        { value: "a", label: "Delivery", content: "Thursday" },
        { value: "b", label: "Pickup", content: "Friday" },
      ]}
      multiple={multiple}
      value={value}
      onValueChange={setValue}
    />
  )
}

export function Accordion({ multiple = false } = {}) {
  return (
    <S.Accordion
      items={[
        { value: "a", label: "Delivery", content: "Thursday" },
        { value: "b", label: "Pickup", content: "Friday" },
      ]}
      multiple={multiple}
      defaultValue={["a"]}
    />
  )
}

export function Alert({ title = "Press 2 is offline" } = {}) {
  return (
    <S.Alert title={title} tone="warn">
      Ready for review
    </S.Alert>
  )
}

export function AlertDialog({ question = "Remove this proof?" } = {}) {
  const [removed, setRemoved] = useState(false)
  return (
    <>
      <S.AlertDialog
        label="Remove proof"
        question={question}
        confirm="Remove"
        onConfirm={() => setRemoved(true)}
        onUndo={() => setRemoved(false)}
      />
      <p role="status">{removed ? "Removed" : "1 proof"}</p>
    </>
  )
}

export function AspectRatio({ text = "Ready for review" } = {}) {
  return <S.AspectRatio ratio={16 / 9}>{text}</S.AspectRatio>
}

export function Attachment({ name = "cover.png", progress = 62 } = {}) {
  return <S.Attachment name={name} progress={progress} />
}

export function Avatar({ text = "Mara Hoti" } = {}) {
  return <S.Avatar name={text} />
}

export function Badge({ text = "Shipped", warning = false } = {}) {
  return <S.Badge tone={warning ? "warn" : "good"}>{text}</S.Badge>
}

export function Breadcrumb({ text = "Orders" } = {}) {
  return <S.Breadcrumb items={[{ label: text, href: "#orders" }, { label: "P-10004" }]} />
}

export function Bubble({ text = "The red looks heavy." } = {}) {
  return <S.Bubble>{text}</S.Bubble>
}

export function Button({ text = "Save", disabled = false, quiet = false } = {}) {
  return (
    <S.Button disabled={disabled} tone={quiet ? "quiet" : "act"} onRun={async () => "Saved"}>
      {text}
    </S.Button>
  )
}

export function ButtonGroup({ label = "Align" } = {}) {
  return (
    <S.ButtonGroup label={label}>
      <S.Button>Left</S.Button>
      <S.Button>Right</S.Button>
    </S.ButtonGroup>
  )
}

export function CalendarControlled({ mondayFirst = true } = {}) {
  const [value, setValue] = useState("2027-01-14")
  return <S.Calendar weekStart={mondayFirst ? 1 : 0} value={value} onValueChange={setValue} />
}

export function Calendar({ mondayFirst = true } = {}) {
  return <S.Calendar weekStart={mondayFirst ? 1 : 0} defaultValue={"2027-01-14"} />
}

export function Card({ title = "Cotton rag" } = {}) {
  return <S.Card title={title}>Ready for review</S.Card>
}

export function Carousel({ text = "Cotton" } = {}) {
  return (
    <S.Carousel label="Papers" itemWidth={180}>
      {[text, "Kraft", "Card"].map((title) => (
        <S.Card key={title} title={title} />
      ))}
    </S.Carousel>
  )
}

export function Chart({ text = "Prints" } = {}) {
  return (
    <S.Chart
      title={text}
      data={[
        { label: "Mon", value: 300 },
        { label: "Tue", value: 480 },
      ]}
    />
  )
}

export function CheckboxControlled({ disabled = false } = {}) {
  const [value, setValue] = useState(true)
  return (
    <S.Checkbox
      hint="A PDF by email"
      disabled={disabled}
      checked={value}
      onChange={(e) => setValue(e.target.checked)}
    >
      Send a proof
    </S.Checkbox>
  )
}

export function Checkbox({ disabled = false } = {}) {
  return (
    <S.Checkbox hint="A PDF by email" disabled={disabled} defaultChecked={true}>
      Send a proof
    </S.Checkbox>
  )
}

export function CodeBlock({ text = "npm run check" } = {}) {
  return <S.CodeBlock title="Terminal" code={text} />
}

export function CollapsibleControlled({ label = "Shipping notes" } = {}) {
  const [value, setValue] = useState(false)
  return (
    <S.Collapsible label={label} open={value} onOpenChange={setValue}>
      Leave at reception
    </S.Collapsible>
  )
}

export function Collapsible({ label = "Shipping notes" } = {}) {
  return (
    <S.Collapsible label={label} defaultOpen={false}>
      Leave at reception
    </S.Collapsible>
  )
}

export function ComboboxControlled({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Kraft")
  return (
    <S.Combobox label={label} disabled={disabled} options={options} value={value} onValueChange={setValue} />
  )
}

export function Combobox({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return <S.Combobox label={label} disabled={disabled} options={options} defaultValue={"Kraft"} />
}

export function Command({ label = "Actions" } = {}) {
  const [action, setAction] = useState("Ready")
  const items = ["Edit", "Archive"].map((label) => ({
    label,
    value: label,
    onSelect: () => setAction(label),
  }))
  return (
    <>
      <S.Command label={label} items={items} />
      <p role="status">{action}</p>
    </>
  )
}

export function ContextMenu({ label = "Actions" } = {}) {
  const [action, setAction] = useState("Ready")
  const items = ["Edit", "Archive"].map((label) => ({
    label,
    value: label,
    onSelect: () => setAction(label),
  }))
  return (
    <>
      <S.ContextMenu label={label} items={items}>
        <div tabIndex={0}>Right-click this proof</div>
      </S.ContextMenu>
      <p role="status">{action}</p>
    </>
  )
}

export function DataTable({ selectable = true, detail = false } = {}) {
  return (
    <S.DataTable
      label="Orders"
      selectable={selectable}
      detail={detail ? (r) => <p>Proof for {r.id}</p> : undefined}
      height={220}
      minWidth={220}
      rows={[{ id: "P01" }, { id: "P02" }]}
      columns={[{ key: "id", header: "Order", cell: (r) => r.id }]}
      rowKey={(r) => r.id}
    />
  )
}

export function TimeInputControlled({ label = "Pickup time" } = {}) {
  const [value, setValue] = useState("14:30")
  return <S.TimeInput label={label} value={value} onValueChange={setValue} />
}

export function TimeInput({ label = "Pickup time" } = {}) {
  return <S.TimeInput label={label} defaultValue={"14:30"} />
}

export function DatePickerControlled({ label = "Due" } = {}) {
  const [value, setValue] = useState("2027-01-14")
  return <S.DatePicker label={label} value={value} onValueChange={setValue} />
}

export function DatePicker({ label = "Due" } = {}) {
  return <S.DatePicker label={label} defaultValue={"2027-01-14"} />
}

export function Dialog({ title = "Review proof" } = {}) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ height: 320 }}>
      <S.Stage title="Orders">
        <S.Button onClick={() => setOpen(true)}>Review</S.Button>
        <S.Dialog title={title} open={open} onOpenChange={setOpen}>
          <S.Button onClick={() => setOpen(false)}>Done</S.Button>
        </S.Dialog>
      </S.Stage>
    </div>
  )
}

export function Direction({ rtl = true } = {}) {
  return (
    <S.Direction dir={rtl ? "rtl" : "ltr"}>
      <p>مرحبا Slat</p>
    </S.Direction>
  )
}

export function Drawer({ title = "Review proof" } = {}) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ height: 320 }}>
      <S.Stage title="Orders">
        <S.Button onClick={() => setOpen(true)}>Review</S.Button>
        <S.Drawer title={title} open={open} onOpenChange={setOpen}>
          <S.Button onClick={() => setOpen(false)}>Done</S.Button>
        </S.Drawer>
      </S.Stage>
    </div>
  )
}

export function DropdownMenu({ label = "Actions" } = {}) {
  const [action, setAction] = useState("Ready")
  const items = ["Edit", "Archive"].map((label) => ({
    label,
    value: label,
    onSelect: () => setAction(label),
  }))
  return (
    <>
      <S.DropdownMenu label={label} items={items} />
      <p role="status">{action}</p>
    </>
  )
}

export function Empty({ title = "No proofs yet" } = {}) {
  return <S.Empty title={title}>Ready for review</S.Empty>
}

export function Field({ label = "Name" } = {}) {
  return (
    <S.Field label={label} hint="As on the label">
      <S.Input maxLength={30} />
    </S.Field>
  )
}

export function HoverCard({ label = "Mara Hoti" } = {}) {
  return (
    <S.HoverCard label={label}>
      <S.Item title="Mara Hoti" hint="Press room" />
    </S.HoverCard>
  )
}

export function InputControlled({ disabled = false } = {}) {
  const [value, setValue] = useState("Mara")
  return (
    <S.Input aria-label="Name" disabled={disabled} value={value} onChange={(e) => setValue(e.target.value)} />
  )
}

export function Input({ disabled = false } = {}) {
  return <S.Input aria-label="Name" disabled={disabled} defaultValue={"Mara"} />
}

export function InputGroupControlled({ disabled = false } = {}) {
  const [value, setValue] = useState("340")
  return (
    <S.InputGroup
      aria-label="Price"
      after="EUR"
      disabled={disabled}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}

export function InputGroup({ disabled = false } = {}) {
  return <S.InputGroup aria-label="Price" after="EUR" disabled={disabled} defaultValue={"340"} />
}

export function InputOTPControlled({ disabled = false } = {}) {
  const [value, setValue] = useState("402")
  return <S.InputOTP aria-label="Code" disabled={disabled} value={value} onValueChange={setValue} />
}

export function InputOTP({ disabled = false } = {}) {
  return <S.InputOTP aria-label="Code" disabled={disabled} defaultValue={"402"} />
}

export function Item({ title = "Press Room" } = {}) {
  return <S.Item title={title} hint="4 jobs" before={<S.Avatar name="Press Room" />} />
}

export function Kbd({ text = "K" } = {}) {
  return <S.Kbd>{text}</S.Kbd>
}

export function Label({ text = "Copies" } = {}) {
  const id = useId()
  return (
    <>
      <S.Label htmlFor={id}>{text}</S.Label>
      <S.Input id={id} />
    </>
  )
}

export function Marker({ text = "Mara joined" } = {}) {
  return <S.Marker>{text}</S.Marker>
}

export function Menubar({ label = "Actions" } = {}) {
  const [action, setAction] = useState("Ready")
  const items = ["Edit", "Archive"].map((label) => ({
    label,
    value: label,
    onSelect: () => setAction(label),
  }))
  return (
    <>
      <S.Menubar label={label} menus={[{ label, items }]} />
      <p role="status">{action}</p>
    </>
  )
}

export function Message({ from = "Mara Hoti" } = {}) {
  return (
    <S.Message from={from} time="14:02">
      Hi
    </S.Message>
  )
}

export function MessageScroller({ text = "Hello" } = {}) {
  return (
    <div style={{ height: 160 }}>
      <S.MessageScroller label="Chat" count={1}>
        <S.Message from="Mara">{text}</S.Message>
      </S.MessageScroller>
    </div>
  )
}

export function NativeSelectControlled({ label = "Size", disabled = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Medium")
  return (
    <S.NativeSelect
      aria-label={label}
      disabled={disabled}
      options={options}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}

export function NativeSelect({ label = "Size", disabled = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  return <S.NativeSelect aria-label={label} disabled={disabled} options={options} defaultValue={"Medium"} />
}

export function NavigationMenu({ text = "Home" } = {}) {
  return (
    <S.NavigationMenu
      label="Site"
      items={[
        { label: text, href: "#home" },
        { label: "Install", href: "#install" },
      ]}
    />
  )
}

export function PaginationControlled({ pages = 9 } = {}) {
  const [value, setValue] = useState(1)
  return <S.Pagination pages={pages} page={value} onPageChange={setValue} />
}

export function Pagination({ pages = 9 } = {}) {
  return <S.Pagination pages={pages} defaultPage={1} />
}

export function Popover({ label = "300 gsm" } = {}) {
  return (
    <S.Popover before="Paper is " label={label}>
      <p>About as thick as a postcard.</p>
    </S.Popover>
  )
}

export function Progress({ label = "Blue plate", value = 64, indeterminate = false } = {}) {
  return <S.Progress label={label} value={indeterminate ? undefined : value} />
}

export function Questionnaire({ text = "Format?" } = {}) {
  const [answer, setAnswer] = useState("")
  return (
    <>
      <S.Questionnaire
        questions={[
          { id: "a", ask: text, options: ["Book", "Poster"].map((label) => ({ label, value: label })) },
        ]}
        onDone={(v) => setAnswer(v.a ?? "")}
      />
      <p role="status">{answer}</p>
    </>
  )
}

export function RadioGroupControlled({ label = "Size", disabled = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Medium")
  return (
    <S.RadioGroup
      label={label}
      disabled={disabled}
      options={options}
      value={value}
      onValueChange={setValue}
    />
  )
}

export function RadioGroup({ label = "Size", disabled = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  return <S.RadioGroup label={label} disabled={disabled} options={options} defaultValue={"Medium"} />
}

export function Resizable({ text = "Files" } = {}) {
  return (
    <div style={{ height: 180 }}>
      <S.Resizable label="Panes" start={text} end="Preview" />
    </div>
  )
}

export function ScrollArea({ text = "Pass" } = {}) {
  return (
    <S.ScrollArea label="Notes" style={{ height: 120 }}>
      {Array.from({ length: 12 }, (_, i) => (
        <p key={i}>
          {text} {i + 1}
        </p>
      ))}
    </S.ScrollArea>
  )
}

export function SelectControlled({ label = "Size", disabled = false, soft = false, fill = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Medium")
  return (
    <S.Select
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      value={value}
      onValueChange={setValue}
    />
  )
}

export function Select({ label = "Size", disabled = false, soft = false, fill = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  return (
    <S.Select
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      defaultValue={"Medium"}
    />
  )
}

export function Separator({ text = "Below" } = {}) {
  return (
    <div>
      Above
      <S.Separator />
      {text}
    </div>
  )
}

export function Sheet({ title = "Review proof" } = {}) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ height: 320 }}>
      <S.Stage title="Orders">
        <S.Button onClick={() => setOpen(true)}>Review</S.Button>
        <S.Sheet title={title} open={open} onOpenChange={setOpen}>
          <S.Button onClick={() => setOpen(false)}>Done</S.Button>
        </S.Sheet>
      </S.Stage>
    </div>
  )
}

export function Sidebar({ text = "Home" } = {}) {
  return (
    <div style={{ height: 260 }}>
      <S.Sidebar label="Main" groups={[{ items: [{ label: text, href: "#home" }] }]} />
    </div>
  )
}

export function Skeleton({ width = "60%" } = {}) {
  return <S.Skeleton width={width} />
}

export function SliderControlled({ disabled = false, typed = false } = {}) {
  const [value, setValue] = useState(150)
  return (
    <S.Slider
      label="Copies"
      max={500}
      step={10}
      disabled={disabled}
      typed={typed}
      value={value}
      onValueChange={setValue}
    />
  )
}

export function Slider({ disabled = false, typed = false } = {}) {
  return <S.Slider label="Copies" max={500} step={10} disabled={disabled} typed={typed} defaultValue={150} />
}

export function Spinner({ label = "Loading" } = {}) {
  return <S.Spinner label={label} />
}

export function SwitchControlled({ disabled = false } = {}) {
  const [value, setValue] = useState(false)
  return (
    <S.Switch
      label="Finish"
      off="Matte"
      on="Gloss"
      disabled={disabled}
      checked={value}
      onCheckedChange={setValue}
    />
  )
}

export function Switch({ disabled = false } = {}) {
  return <S.Switch label="Finish" off="Matte" on="Gloss" disabled={disabled} defaultChecked={false} />
}

export function Table({ text = "Cotton" } = {}) {
  return (
    <S.Table aria-label="Papers">
      <thead>
        <tr>
          <th>Paper</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{text}</td>
        </tr>
      </tbody>
    </S.Table>
  )
}

export function TabsControlled({ label = "Order" } = {}) {
  const [value, setValue] = useState("p")
  return (
    <S.Tabs
      label={label}
      tabs={[
        { value: "p", label: "Proof", content: "Second pass" },
        { value: "d", label: "Delivery", content: "Tomorrow" },
      ]}
      value={value}
      onValueChange={setValue}
    />
  )
}

export function Tabs({ label = "Order" } = {}) {
  return (
    <S.Tabs
      label={label}
      tabs={[
        { value: "p", label: "Proof", content: "Second pass" },
        { value: "d", label: "Delivery", content: "Tomorrow" },
      ]}
      defaultValue={"p"}
    />
  )
}

export function TextareaControlled({ disabled = false } = {}) {
  const [value, setValue] = useState("Leave at reception")
  return (
    <S.Textarea
      aria-label="Notes"
      disabled={disabled}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}

export function Textarea({ disabled = false } = {}) {
  return <S.Textarea aria-label="Notes" disabled={disabled} defaultValue={"Leave at reception"} />
}

export function Toast({ text = "Proof archived" } = {}) {
  return (
    <>
      <S.Button onClick={() => S.report(text)}>Notify</S.Button>
    </>
  )
}

export function ToggleControlled({ disabled = false } = {}) {
  const [value, setValue] = useState(true)
  return (
    <S.Toggle disabled={disabled} pressed={value} onPressedChange={setValue}>
      Show grid
    </S.Toggle>
  )
}

export function Toggle({ disabled = false } = {}) {
  return (
    <S.Toggle disabled={disabled} defaultPressed={true}>
      Show grid
    </S.Toggle>
  )
}

export function ToggleGroupControlled({
  label = "Paper",
  disabled = false,
  soft = false,
  fill = false,
} = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState(["Cotton", "Kraft"])
  return (
    <S.ToggleGroup
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      value={value}
      onValueChange={setValue}
    />
  )
}

export function ToggleGroup({ label = "Paper", disabled = false, soft = false, fill = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return (
    <S.ToggleGroup
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      defaultValue={["Cotton", "Kraft"]}
    />
  )
}

export function Tooltip({ text = "Grams per square metre" } = {}) {
  return <S.Tooltip text={text}>300 gsm</S.Tooltip>
}

export function Trace({ text = "Preflight" } = {}) {
  return <S.Trace label="Job" steps={[{ id: "a", label: text, start: 0, ms: 200, detail: "Completed" }]} />
}

export function Typography({ text = "Title" } = {}) {
  return (
    <S.Typography>
      <h3>{text}</h3>
      <p>Text</p>
    </S.Typography>
  )
}

export function Form({ submit = "Sign up" } = {}) {
  const [mail, setMail] = useState("")
  return (
    <S.Form label="Signup" submit={submit} onSubmit={() => "Saved"}>
      <S.FormField
        name="mail"
        label="Email"
        value={mail}
        check={(v) => (v.includes("@") ? undefined : "Add an @")}
      >
        <S.Input value={mail} onChange={(e) => setMail(e.target.value)} />
      </S.FormField>
    </S.Form>
  )
}

export function MultiSelectControlled({
  label = "Paper",
  disabled = false,
  soft = false,
  fill = false,
} = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState(["Cotton", "Kraft"])
  return (
    <S.MultiSelect
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      value={value}
      onValueChange={setValue}
    />
  )
}

export function MultiSelect({ label = "Paper", disabled = false, soft = false, fill = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return (
    <S.MultiSelect
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      defaultValue={["Cotton", "Kraft"]}
    />
  )
}

export function MultiComboboxControlled({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState(["Cotton", "Kraft"])
  return (
    <S.MultiCombobox
      label={label}
      disabled={disabled}
      options={options}
      value={value}
      onValueChange={setValue}
    />
  )
}

export function MultiCombobox({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return (
    <S.MultiCombobox label={label} disabled={disabled} options={options} defaultValue={["Cotton", "Kraft"]} />
  )
}

export function DateRangeControlled({ fold = false } = {}) {
  const [value, setValue] = useState({ from: "2027-01-14", to: "2027-01-19" })
  return <S.DateRange label="Dates" fold={fold} value={value} onValueChange={setValue} />
}

export function DateRange({ fold = false } = {}) {
  return <S.DateRange label="Dates" fold={fold} defaultValue={{ from: "2027-01-14", to: "2027-01-19" }} />
}

export function PickerControlled({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Kraft")
  return (
    <S.Picker label={label} disabled={disabled} options={options} value={value} onValueChange={setValue} />
  )
}

export function Picker({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return <S.Picker label={label} disabled={disabled} options={options} defaultValue={"Kraft"} />
}

export function Sentence({ label = "Order" } = {}) {
  const [paper, setPaper] = useState<string>()
  return (
    <S.Sentence label={label}>
      Print on
      <S.Blank
        label="Paper"
        placeholder="which paper"
        value={paper}
        onValueChange={setPaper}
        options={["Kraft", "Cotton"].map((label) => ({ label, value: label }))}
      />
    </S.Sentence>
  )
}

export function TapeControlled({ disabled = false } = {}) {
  const [value, setValue] = useState(40)
  return <S.Tape label="Copies" max={120} disabled={disabled} value={value} onValueChange={setValue} />
}

export function Tape({ disabled = false } = {}) {
  return <S.Tape label="Copies" max={120} disabled={disabled} defaultValue={40} />
}
export function Surface({ raised = true } = {}) {
  return <S.Surface raised={raised}>A sheet of cotton paper</S.Surface>
}
export function Stack({ text = "Studio proof" } = {}) {
  return (
    <S.Stack gap="md">
      <strong>{text}</strong>
      <span>Second pass</span>
    </S.Stack>
  )
}
export function Inline({ text = "Studio proof" } = {}) {
  return (
    <S.Inline>
      <strong>{text}</strong>
      <S.Badge>New</S.Badge>
    </S.Inline>
  )
}
export function CollectionControlled({ disabled = false } = {}) {
  const [value, setValue] = useState("Solo")
  return (
    <S.Collection
      label="Plan"
      disabled={disabled}
      value={value}
      onValueChange={setValue}
      options={["Solo", "Team", "Studio"].map((label) => ({ label, value: label }))}
    />
  )
}
export function Collection({ disabled = false } = {}) {
  return (
    <S.Collection
      label="Plan"
      disabled={disabled}
      defaultValue="Solo"
      options={["Solo", "Team", "Studio"].map((label) => ({ label, value: label }))}
    />
  )
}
export function ClusterControlled({ disabled = false } = {}) {
  const [value, setValue] = useState(["Cyan", "Gold"])
  return (
    <S.Cluster
      label="Inks"
      selection="multiple"
      disabled={disabled}
      value={value}
      onValueChange={setValue}
      options={["Cyan", "Gold", "Black"].map((label) => ({ label, value: label }))}
    />
  )
}
export function Cluster({ disabled = false } = {}) {
  return (
    <S.Cluster
      label="Inks"
      selection="multiple"
      disabled={disabled}
      defaultValue={["Cyan", "Gold"]}
      options={["Cyan", "Gold", "Black"].map((label) => ({ label, value: label }))}
    />
  )
}
export function Pressable({ disabled = false } = {}) {
  const [count, setCount] = useState(0)
  return (
    <S.Pressable disabled={disabled} onClick={() => setCount(count + 1)}>
      Prints · {count}
    </S.Pressable>
  )
}
export function Reveal({ text = "Delivery on Friday" } = {}) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <S.Button aria-expanded={open} onClick={() => setOpen(!open)}>
        Details
      </S.Button>
      <S.Reveal open={open}>{text}</S.Reveal>
    </div>
  )
}
export function VisuallyHidden({ text = "Add another proof" } = {}) {
  const [count, setCount] = useState(0)
  return (
    <S.Button onClick={() => setCount(count + 1)}>
      + {count}
      <S.VisuallyHidden>{text}</S.VisuallyHidden>
    </S.Button>
  )
}
export function Fuse({ one = false } = {}) {
  const [active, setActive] = useState(0)
  return (
    <div style={{ display: "flex", position: "relative", gap: 6 }}>
      <S.Fuse one={one} at={active} />
      {["A", "B", "C"].map((label, i) => (
        <button
          key={label}
          type="button"
          style={{ position: "relative", padding: 16 }}
          data-fuse={one ? i === active : i <= active}
          aria-pressed={one ? i === active : i <= active}
          onClick={() => setActive(i)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
export function Joined({ label = "Paper" } = {}) {
  const anchor = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  return (
    <>
      <S.Button ref={anchor} aria-expanded={open} onClick={() => setOpen(!open)}>
        {label}
      </S.Button>
      <S.Joined
        role="dialog"
        label={label}
        anchor={anchor}
        copy={label}
        focus
        open={open}
        onClose={() => setOpen(false)}
      >
        <S.Button onClick={() => setOpen(false)}>Use cotton</S.Button>
      </S.Joined>
    </>
  )
}
export function Morph({ text = "Print another copy" } = {}) {
  const [long, setLong] = useState(false)
  const ref = S.useMorph<HTMLButtonElement>(long)
  return (
    <S.Button ref={ref} onClick={() => setLong(!long)}>
      {long ? text : "Print"}
    </S.Button>
  )
}
export function Glide({ text = "Reverse" } = {}) {
  const [reverse, setReverse] = useState(false)
  const ref = S.useGlide<HTMLDivElement>(reverse)
  return (
    <S.Stack>
      <div ref={ref} style={{ display: "flex", gap: 12 }}>
        {(reverse ? ["C", "B", "A"] : ["A", "B", "C"]).map((id) => (
          <span key={id} data-key={id}>
            {id}
          </span>
        ))}
      </div>
      <S.Button onClick={() => setReverse(!reverse)}>{text}</S.Button>
    </S.Stack>
  )
}

export function ProofCompare({ disabled = false, position = 50 } = {}) {
  const art = (color: string, ink: string) => (
    <div
      style={{
        background: color,
        color: ink,
        padding: "8%",
        fontSize: 32,
        fontWeight: 800,
        letterSpacing: "-.06em",
        lineHeight: 1.1,
      }}
    >
      Studio
      <br />
      Edition 03
      <span style={{ display: "block", height: 28, background: ink, borderRadius: 50, marginTop: 16 }} />
    </div>
  )
  return (
    <S.ProofCompare
      key={position}
      label="Compare poster inks"
      defaultValue={position}
      beforeLabel="Graphite"
      afterLabel="Cobalt"
      before={art("#eeeae2", "#24231e")}
      after={art("#244bea", "#fff")}
      disabled={disabled}
    />
  )
}
export function RevisionField({ disabled = false, title = "Midnight in June" } = {}) {
  return <S.RevisionField label="Edition title" key={title} initialValue={title} disabled={disabled} />
}
export function Allocation({ disabled = false, lockBooks = false } = {}) {
  return (
    <S.Allocation
      key={String(lockBooks)}
      label="Print run"
      defaultValue={[
        { id: "a", label: "Posters", amount: 50 },
        { id: "b", label: "Cards", amount: 30 },
        { id: "c", label: "Books", amount: 20, locked: lockBooks },
      ]}
      disabled={disabled}
    />
  )
}
export function Wipe({ position = 40 } = {}) {
  return (
    <S.Wipe
      left={<div style={{ height: 96, background: "var(--sl-act)" }} />}
      right={<div style={{ height: 96, background: "var(--sl-body)" }} />}
      position={position}
    />
  )
}
export function Checkpoint({ label = "Title" } = {}) {
  const draft = S.useCheckpoint("Untitled")
  return (
    <S.Stack>
      <S.Input aria-label={label} value={draft.draft} onChange={(e) => draft.edit(e.target.value)} />
      <S.Inline>
        <S.Button disabled={!draft.dirty} onClick={draft.commit}>
          Apply
        </S.Button>
        <S.Button disabled={!draft.dirty} onClick={draft.discard}>
          Discard
        </S.Button>
        <S.Button disabled={!draft.canUndo} onClick={draft.undo}>
          Undo
        </S.Button>
      </S.Inline>
      <output>Saved · {draft.saved}</output>
    </S.Stack>
  )
}
export function Rebalance({ amount = 40 } = {}) {
  const shares = S.rebalance(
    [
      { id: "a", label: "A", amount: 50 },
      { id: "b", label: "B", amount: 30 },
      { id: "c", label: "C", amount: 20 },
    ],
    "a",
    amount,
  )
  return (
    <S.Stack>
      {shares.map((item) => (
        <S.Progress key={item.id} label={item.label} value={item.amount} />
      ))}
    </S.Stack>
  )
}
export function Arrange({ numbered = true } = {}) {
  return (
    <S.Arrange
      label="Press order"
      numbered={numbered}
      items={[
        { id: "a", label: "Cover, spot blue" },
        { id: "b", label: "Inside pages" },
        { id: "c", label: "Dust jacket" },
        { id: "d", label: "Bookmark" },
      ]}
    />
  )
}
export function Board({ addLabel = "New job" } = {}) {
  const [names, setNames] = useState<Record<string, string>>({
    a: "Autumn catalog",
    b: "Gallery poster",
    c: "Wedding set",
    d: "Menu, folded",
    e: "Zine, issue 4",
  })
  const [columns, setColumns] = useState([
    { id: "todo", label: "To print", color: "purple" as const, items: ["a", "b"] },
    { id: "press", label: "On press", color: "yellow" as const, items: ["c", "d"] },
    { id: "done", label: "Shipped", color: "green" as const, items: ["e"] },
  ])
  return (
    <S.Board
      label="Print jobs"
      columns={columns}
      onColumnsChange={(next) => setColumns(next as typeof columns)}
      name={(id) => names[id]!}
      card={(id) => names[id]}
      add={{
        label: addLabel,
        run: (column) => {
          const id = "job" + Object.keys(names).length
          setNames({ ...names, [id]: "Untitled job" })
          setColumns(columns.map((c) => (c.id === column ? { ...c, items: [...c.items, id] } : c)))
        },
      }}
    />
  )
}
export function Tree({ label = "Pages" } = {}) {
  return (
    <S.Tree
      label={label}
      defaultValue="spring"
      defaultOpen={["studio", "jobs"]}
      items={[
        {
          id: "studio",
          label: "Studio",
          icon: <S.GridIcon size={16} />,
          children: [
            {
              id: "jobs",
              label: "Jobs",
              icon: <S.PrinterIcon size={16} />,
              children: [
                { id: "spring", label: "Spring catalog", icon: <S.FileIcon size={16} /> },
                { id: "zine", label: "Zine, issue 4", icon: <S.FileIcon size={16} /> },
              ],
            },
            { id: "calendar", label: "Press calendar", icon: <S.CalendarIcon size={16} /> },
          ],
        },
        {
          id: "archive",
          label: "Archive",
          icon: <S.TrayIcon size={16} />,
          children: [{ id: "old", label: "Proofs, 2026", icon: <S.FileIcon size={16} /> }],
        },
      ]}
    />
  )
}
export function Foresight({ batch = 3 } = {}) {
  const [waiting, setWaiting] = useState(12)
  const [shipped, setShipped] = useState(48)
  const n = Math.min(batch, waiting)
  return (
    <S.Foresight>
      <S.Stack>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <S.Outcome id="waiting" label="Waiting" value={waiting} good="down" />
          <S.Outcome id="shipped" label="Shipped" value={shipped} />
        </div>
        <S.Inline>
          <S.Preview changes={{ waiting: -n, shipped: n }}>
            <S.Button
              tone="act"
              disabled={!n}
              onClick={() => {
                setWaiting(waiting - n)
                setShipped(shipped + n)
              }}
            >
              Ship {n}
            </S.Button>
          </S.Preview>
          <S.Preview changes={{ waiting: 5 }}>
            <S.Button onClick={() => setWaiting(waiting + 5)}>Import 5</S.Button>
          </S.Preview>
        </S.Inline>
      </S.Stack>
    </S.Foresight>
  )
}
export function Estimate({ label = "Time to print", disabled = false } = {}) {
  return (
    <S.Estimate
      label={label}
      disabled={disabled}
      max={30}
      defaultValue={{ low: 6, likely: 10, high: 19 }}
      format={(n) => n + (n === 1 ? " day" : " days")}
    />
  )
}
export function Tradeoff({ label = "What matters for this run", disabled = false } = {}) {
  return (
    <S.Tradeoff
      label={label}
      disabled={disabled}
      names={["Quality", "Speed", "Cost"]}
      defaultValue={[50, 20, 30]}
    />
  )
}
export function Gist({ start = 0 } = {}) {
  return (
    <S.Gist
      key={start}
      label="Press report"
      defaultValue={start}
      depths={[
        { label: "Line", text: "Press 2 is down until Thursday, and two jobs moved to press 1." },
        {
          label: "Brief",
          text: "Press 2 is down until Thursday because a roller cracked overnight. The gallery poster and the zine moved to press 1. Both still ship on time. The autumn catalog waits.",
        },
        {
          label: "Full",
          text: "Press 2 stopped at 02:40 when the lower ink roller cracked. The night crew shut it down safely and nothing on the bed was lost. A new roller arrives on Wednesday, and fitting it takes half a day.\n\nThe gallery poster and the zine moved to press 1, which has room until Friday. Both still ship on time. The autumn catalog needs the wider bed, so it waits for press 2 and will be two days late. The customer knows and has agreed to the new date.",
        },
      ]}
    />
  )
}
export function Rewind({ label = "Poster title" } = {}) {
  const [moments, setMoments] = useState([
    { id: "1", value: "Night Market", when: "Monday 09:12", who: "Mara", note: "First draft" },
    { id: "2", value: "Night Market, June", when: "Monday 15:40", who: "Idris", note: "Added the month" },
    { id: "3", value: "Midnight Market", when: "Tuesday 11:05", who: "Mara", note: "Shorter" },
    { id: "4", value: "Midnight in June", when: "Today 08:30", who: "Idris", note: "Final wording" },
  ])
  return (
    <S.Rewind
      label={label}
      moments={moments}
      onRestore={(m) =>
        setMoments([
          ...moments,
          {
            ...m,
            id: String(moments.length + 1),
            when: "Just now",
            who: "You",
            note: "Restored from " + m.when,
          },
        ])
      }
    >
      {(title) => <strong style={{ fontSize: "1.7em", letterSpacing: "-0.03em" }}>{title}</strong>}
    </S.Rewind>
  )
}
export function Carry({ addLabel = "Cotton rag" } = {}) {
  const [lists, setLists] = useState([[addLabel, "Kraft"], ["Tracing"]])
  const c = S.useCarry<HTMLDivElement>({ lists, onMove: setLists, name: (id) => id })
  return (
    <div ref={c.root} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {c.lists.map((ids, i) => (
        <S.Surface key={i} radius="sm" padding="sm">
          <div {...c.list(i)} style={{ position: "relative", display: "grid", gap: 6, minHeight: 90 }}>
            {ids.map((id) => (
              <div key={id} {...c.item(id)}>
                <S.Button {...c.handle(id)} style={{ width: "100%", touchAction: "none" }}>
                  {id}
                </S.Button>
              </div>
            ))}
          </div>
        </S.Surface>
      ))}
      {c.status}
    </div>
  )
}
