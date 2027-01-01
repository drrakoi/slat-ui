# Slat

A React component library with two laws.

1. **What is yours takes color and holds together.** Gray is still open. Anything chosen or answered takes the accent color and joins its neighbors: answers in a form, days in a range, picks in a row, a tab and its panel. A mistake stands apart in red.
2. **What opens stays attached to what opened it.** Menus, lists, calendars and notes grow out of their trigger as one shape.

React 19, TypeScript, no other runtime dependencies. You own the source.

## Explore the system

Run `npm run demo` and open `dist-demo/index.html`. The demo runs from disk and supports direct hash links.

- **Library** at `#components` searches by name and intent. Try “choose one”, “autocomplete” or “confirm a dangerous action”. Press Cmd/Ctrl+K to focus search, Enter to open the first result or Escape to clear.
- **Inspector** at `#components/select` shows a live example, editable example props, generated TypeScript declarations, keyboard guidance and related components. Anatomy measures the preview DOM and shows tokens with matching values. Matching values alone cannot identify the originating CSS rule.
- **Foundations** at `#foundations` shows resolved root tokens. Use the toolbar to change theme, finish, accent and density.
- **Primitives** at `#primitives` demonstrates layout, selection, disclosure, accessible text and motion.
- **Patterns** at `#patterns` includes 18 working compositions. Each detail page has an install command and source. Account, inventory and streaming examples use sample data. Autosave writes to local storage.
- **Playground** at `#playground` exports scoped preview settings as CSS for your project. `#playground/motion` runs the spring and outline engines with adjustable parameters and respects reduced motion.

## Install

Host the `registry` folder on any static host. In your project's `components.json`:

```json
"registries": { "@slat": "https://your-site.com/slat/{name}.json" }
```

```
npx shadcn add @slat/select
npx shadcn add @slat/all
```

Or copy `src` into your project. Then, in the root layout:

```tsx
import "@/components/slat/slat.css"
<body className="sl" data-density="compact">
```

Type is Onest (`npm i @fontsource-variable/onest`, then `import "@fontsource-variable/onest"`). Set your own with `--sl-font`.

## Paper and Classic

The demo starts with the Paper style and a cobalt accent. Switch to Classic under Appearance to see the original surfaces. Existing apps retain their original styling unless the document root opts into Paper.

```html
<html data-style="paper" data-density="default">
  <body class="sl"></body>
</html>
```

The demo also sets `--sl-hue: 264` and `--sl-chroma: 1` for cobalt. Density, finish and theme remain independent of the style.

## Review controls

Install the family with `npx shadcn add @slat/review`. You can also request `@slat/proof-compare`, `@slat/revision-field` or `@slat/allocation` individually.

- **ProofCompare** uses `Wipe` to align two inert visual layers. Use descriptive captions and provide equivalent text for important visual information. Move the divider with the pointer, arrow keys, Home or End.
- **RevisionField** uses `useCheckpoint` for a local draft with one level of undo. Enter applies and Escape discards. Both Apply and Undo call `onCommit`. Pass a new React key to start a different record. The hook uses reference equality, so edit objects immutably.
- **Allocation** uses `rebalance` to redistribute whole units in proportion to unlocked shares. IDs must be unique and amounts must be non-negative integers with a safe integer total. If all other eligible shares are zero, the remainder splits evenly. Ties follow the original order.

```tsx
import { Allocation } from "@/components/slat/review"

export function PrintRun() {
  return (
    <Allocation
      label="Copies"
      defaultValue={[
        { id: "a", label: "Posters", amount: 50 },
        { id: "b", label: "Cards", amount: 30 },
        { id: "c", label: "Books", amount: 20, locked: true },
      ]}
    />
  )
}
```

## Compose primitives

Install `@slat/primitives` for Surface, Stack, Inline, Pressable, Collection, Cluster, Reveal and VisuallyHidden. For example, install a complete pattern with `npx shadcn add @slat/pattern-bulk-actions`.

```tsx
import { Cluster, Stack, Surface } from "@/components/slat/primitives"

export function InkOptions() {
  return (
    <Surface padding="lg">
      <Stack gap="md">
        <strong>Print colors</strong>
        <Cluster
          label="Print colors"
          selection="multiple"
          name="inks"
          defaultValue={["Cyan", "Gold"]}
          options={["Cyan", "Gold", "Black"].map((label) => ({ label, value: label }))}
        />
      </Stack>
    </Surface>
  )
}
```

Collection and Cluster render native radios by default. Multiple selection uses checkboxes and an array of values. Supply unique option values. Use `value` and `onValueChange` to control selection. Keep interactive controls outside option labels.

Spacing uses `none`, `xs`, `sm`, `md`, `lg` and `xl`. Customize the scale with `--sl-space-1` through `--sl-space-4` and `--sl-space-6`. Optional semantic overrides include `--sl-surface-default`, `--sl-text-primary` and `--sl-surface-selected`. Buttons accept `--sl-button-height`, `--sl-button-radius` and `--sl-press-depth` (vertical scale). Existing tokens remain the defaults.

## Look and motion

- **The body.** `Fuse` draws one outline behind every child marked `data-fuse="true"`. Neighbors grow a neck and join. Put it first in any positioned parent and change `at` when the marks change. With `one`, a single body travels between children. `rows` joins only along a row, and `runs` makes one sliding band per row, for ranges.
- **Attached panels.** `Joined` (in `join.tsx`) draws a trigger and its panel as one outline in the browser's top layer, so nothing clips it. Every menu, popover, picker and calendar uses it.
- **The ghost.** A lighter shape runs ahead to whatever the pointer is over. In a form it follows the keyboard instead (`trace="focus"`).
- **Ink.** Pass `Fuse` a second copy of the content as children, and words change color exactly where the edge of the body crosses them.
- **Color.** One accent from two numbers: `--sl-hue` (0 to 360) and `--sl-chroma` (0 to 1.3). `data-accent="ink"` is black and white. Everything else is neutral. `soft` on `Select` and `MultiSelect` gives a pale body for settings and filters.
- **Fields.** A field is one surface: name, answer and note sit inside it, and pressing anywhere starts typing. `Input` clears itself, reveals a password and counts down near `maxLength`.
- **Small screens.** Under 640px a dialog is the whole page. Give `DataTable` a `compact` row and it becomes a list under 560px.
- **Continuous corners.** Curvature eases into the straight side, in the drawn bodies and in CSS (`corner-shape`). Browsers without `corner-shape` show plain round corners of the same size.
- **Clay press.** Controls give way under the finger and keep their volume: a little wider as they get flatter.
- **Springs, not easings.** `--sl-smooth`, `--sl-snappy`, `--sl-bouncy`. `node scripts/springs.mjs` prints new ones.
- **Panels** can be dragged away by their header, and the page beneath follows the finger.
- Reduced motion and increased contrast settings are respected.

## Forms

```tsx
<Form label="New order" submit="Place order" onSubmit={save}>
  <FormField name="mail" label="Email" value={mail} check={(v) => (v.includes("@") ? undefined : "Add an @")}>
    <Input value={mail} onChange={(e) => setMail(e.target.value)} />
  </FormField>
  <FormField group name="extras" label="Finishing" optional value={extras}>
    <MultiSelect label="Finishing" options={options} value={extras} onValueChange={setExtras} />
  </FormField>
</Form>
```

Every question is a gray cell. A good answer takes the accent color and joins the answers around it; a mistake stands apart in red with the fix in words. `FormSection title="..."` groups questions. The footer counts what is left, names it and takes you there. Fields can come and go, and `Repeat` handles lists of rows. Mistakes are only pointed out after someone leaves a field or tries to submit.

For short requests, a form can be a sentence:

```tsx
<Sentence label="Print order">
  Print{" "}
  <Blank label="Copies" placeholder="how many" value={n ? String(n) : undefined}>
    <Slider label="Copies" value={n} onValueChange={setN} />
  </Blank>{" "}
  posters.
</Sentence>
```

## Structure for a large app

```tsx
<div className="app">
  <Sidebar label="Main" groups={groups} />
  {/* one Stage per main area */}
  <Stage title="Orders">
    <OrdersPage />
    <Dialog open={open} onOpenChange={setOpen} title="New order">
      <OrderForm />
    </Dialog>
  </Stage>
  <Toaster position="bottom-right" duration={4500} />
</div>
```

- `DatePicker` and `TimeInput` accept local dates (`YYYY-MM-DD`) and times (`HH:mm`). Press Alt+Down to open the attached panel. In a calendar, select the year, month, then day. Shift+Page Up and Shift+Page Down jump by year.
- `Dialog` centers a task above a progressively blurred background. Dialogs nest. `Sheet` and `Drawer` share the room.
- `Button onRun={async () => "Saved"}` shows progress, then the result or the error. Use `report()` only for background work.
- `Select` shows 2 to 6 short options at once. `Picker` joins a choice rail to the field and supports first-letter navigation. Use `Combobox` for long lists.
- `Slider` for most numbers, `Tape` for long ranges on touch screens.
- `DataTable` needs stable `columns` and `rowKey` (define them outside the component or memoize them).
- Most inputs work controlled or uncontrolled.
- Set `data-theme="light"` or `data-theme="dark"` on the root. Choose `compact`, `default`, or `spacious` with `data-density` and `matte` or `glossy` with `data-finish`. The demo saves these settings locally.
- Mount `Toaster` once and call `toast("Proof archived.", { undo: restore })`. Position accepts `top` or `bottom` followed by `-left`, `-center`, or `-right`. Duration is in milliseconds. Use `Ledger` for an inline history.
- Use `AlertDialog` for a modal decision with Cancel focused first. Use `Confirm` for an inline decision.
- In the example app, press Ctrl+K or Cmd+K to run an action or filter orders.

## Rust engine

Everything runs in JavaScript by default. `loadRustEngine(fetch("/engine.wasm"))` swaps in the 1.6 KB Rust build from `rust/`, which does the spring and shape math. It draws the same outlines; on our test shapes it was about 1.4 to 1.5 times as fast overall, outline tracing included. Rebuild with:

```
rustup target add wasm32-unknown-unknown
rustc --target wasm32-unknown-unknown -C opt-level=3 -C panic=abort -C target-feature=+simd128 --crate-type cdylib rust/engine.rs -o rust/engine.wasm
```

## Components

APIs are shorter than shadcn's and are not drop-in replacements.

| Name             | File       | How it behaves                                               |
| ---------------- | ---------- | ------------------------------------------------------------ |
| Accordion        | `fold`     | Sections that open in place.                                 |
| Alert            | `show`     | A plain statement on a soft tint.                            |
| Alert Dialog     | `action`   | Confirm a decision with a safe default and optional undo.    |
| Allocation       | `review`   | Redistribute whole units while keeping the total fixed.      |
| Aspect Ratio     | `show`     | Keeps a shape while the width changes.                       |
| Attachment       | `chat`     | A file, its progress, and Remove.                            |
| Avatar           | `show`     | A photo, or initials.                                        |
| Badge            | `show`     | A short state, in words.                                     |
| Breadcrumb       | `panels`   | Where you are and the way back.                              |
| Bubble           | `chat`     | One message body.                                            |
| Button           | `action`   | Runs async work and says how it went.                        |
| Button Group     | `action`   | Related buttons, joined.                                     |
| Calendar         | `date`     | Jump by month or year, then choose a day.                    |
| Card             | `show`     | A surface with a title.                                      |
| Carousel         | `panels`   | Native scrolling with Previous and Next.                     |
| Chart            | `show`     | The caption reads the bar you point at.                      |
| Checkbox         | `choice`   | The tick draws itself. Mixed state too.                      |
| Code Block       | `show`     | Code with Copy.                                              |
| Collapsible      | `fold`     | One section that opens in place.                             |
| Combobox         | `choice`   | Type to narrow 10,000 names.                                 |
| Command          | `choice`   | Filter actions, move with the arrow keys and run with Enter. |
| Context Menu     | `action`   | Right-click: the menu grows from that point.                 |
| Data Table       | `table`    | Rows open in place. Neighbours join when picked.             |
| Date Picker      | `date`     | Type a date, or open the calendar.                           |
| Date Range       | `date`     | Two presses, and the days join.                              |
| Dialog           | `stage`    | Focus on a task. Drag the header to return.                  |
| Direction        | `show`     | Right-to-left layouts.                                       |
| Drawer           | `stage`    | Shares the room from below.                                  |
| Dropdown Menu    | `action`   | A menu that grows out of its button.                         |
| Empty            | `show`     | What to do when there is nothing.                            |
| Field            | `text`     | Name, field and note, wired up for screen readers.           |
| Form             | `form`     | Answers take color and join. Mistakes stand apart.           |
| Hover Card       | `fold`     | A card about a person or thing. Press to open.               |
| Input            | `text`     | Clears itself and shows a hidden password.                   |
| Input Group      | `text`     | An icon, unit or button inside the field.                    |
| Input OTP        | `text`     | One-time codes, one real field.                              |
| Item             | `show`     | A row with something on each side.                           |
| Kbd              | `show`     | A key.                                                       |
| Label            | `text`     | A name for a control.                                        |
| Marker           | `chat`     | A quiet line in a conversation.                              |
| Menubar          | `action`   | A row of menus.                                              |
| Message          | `chat`     | Who, what and when.                                          |
| Message Scroller | `chat`     | Stays at the newest unless you scroll up.                    |
| Multi Combobox   | `choice`   | Pick many from thousands, kept as tags.                      |
| Multi Select     | `choice`   | Any of a few. Press and sweep for several.                   |
| Native Select    | `choice`   | The system picker in a matching field.                       |
| Navigation Menu  | `panels`   | Links for a site, with groups.                               |
| Pagination       | `panels`   | The current page says how many there are.                    |
| Picker           | `choice`   | The classic select. The list stays joined to its field.      |
| Popover          | `fold`     | More about something, joined to its words.                   |
| Progress         | `number`   | How far, or just that it is moving.                          |
| Proof Compare    | `review`   | Reveal two versions of a visual with a divider.              |
| Questionnaire    | `chat`     | Answers fold into lines you can change.                      |
| Radio Group      | `choice`   | One of several, with explanations.                           |
| Resizable        | `stage`    | Drag the bar, or use arrow keys.                             |
| Revision Field   | `review`   | Apply, discard or undo a text change.                        |
| Scroll Area      | `show`     | Native scrolling, thin bar.                                  |
| Select           | `choice`   | One of a few, all in view. Slide across it.                  |
| Sentence         | `sentence` | A form you read. Color runs through the words as you answer. |
| Separator        | `show`     | A line.                                                      |
| Sheet            | `stage`    | Shares the room, so both sides stay usable.                  |
| Sidebar          | `stage`    | Folds to icons.                                              |
| Skeleton         | `show`     | Holds the space while loading.                               |
| Slider           | `number`   | The value rises out of the thumb while you drag.             |
| Spinner          | `show`     | Three slats pulse in sequence while work continues.          |
| Switch           | `choice`   | The thumb slides over and draws a tick.                      |
| Table            | `table`    | For small, plain tables.                                     |
| Tabs             | `panels`   | The open tab and its panel are one shape.                    |
| Tape             | `number`   | A dial you flick, for long ranges on touch screens.          |
| Textarea         | `text`     | Grows with the text.                                         |
| Time Input       | `date`     | Type a time or choose hours and minutes.                     |
| Toast            | `report`   | A temporary message in one of six screen positions.          |
| Toggle           | `action`   | A button that stays down.                                    |
| Toggle Group     | `choice`   | Several can be on.                                           |
| Tooltip          | `fold`     | A short note on hover, focus or touch.                       |
| Trace            | `chat`     | What ran, when and for how long.                             |
| Typography       | `show`     | Headings and text that belong together.                      |

## Work on it

Run `npm i`, then `npm run check` for types. Edit source styles in `src/styles/`. Both `npm run demo` and `npm run registry` regenerate the standalone `src/slat.css`. Use `npm run styles` for CSS alone.

Component metadata lives in `scripts/map.json`. Add a matching gallery sample and a self-contained exported function in `demo/examples.tsx`. Use simple string, number or boolean parameter defaults for inspector controls. An optional function with the suffix `Controlled` enables the state toggle. Pattern functions in `demo/patterns.tsx` are also registry entries. The snippet builder resolves `S.Component` references to individual module imports.

Run `npm run registry`, `npm run demo` and `npm test` before shipping. Tests check generated CSS and registry files, compile the standalone examples and verify discovery and accessible markup.
