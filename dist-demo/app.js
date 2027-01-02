"use strict";(()=>{var B1=Object.create;var Ud=Object.defineProperty;var z1=Object.getOwnPropertyDescriptor;var H1=Object.getOwnPropertyNames;var V1=Object.getPrototypeOf,L1=Object.prototype.hasOwnProperty;var P1=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(a){throw n=[a],a}};var za=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Gd=(e,t)=>{for(var n in t)Ud(e,n,{get:t[n],enumerable:!0})},_1=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of H1(t))!L1.call(e,l)&&l!==n&&Ud(e,l,{get:()=>t[l],enumerable:!(a=z1(t,l))||a.enumerable});return e};var _=(e,t,n)=>(n=e!=null?B1(V1(e)):{},_1(t||!e||!e.__esModule?Ud(n,"default",{value:e,enumerable:!0}):n,e));var se,P=P1(()=>{se={api:{Button:`export declare function Button(props: ButtonProps): React.JSX.Element;

type ButtonProps = Omit<ComponentProps<"button">, "onError"> & {
    tone?: Tone;
    icon?: ReactNode;
    /** Async work. The button shows it is busy, then says what happened: return the words to show.
     *  If it throws, the button shows the error message. This replaces most toasts. */
    onRun?: () => Promise<string | void>;
};

export type Tone = "plain" | "act" | "danger" | "quiet";`,IconButton:`export declare function IconButton({ icon, label, reveal, className, ...rest }: Omit<ButtonProps, "children" | "onRun" | "icon"> & {
    icon: ReactNode;
    label: string;
    reveal?: boolean;
}): React.JSX.Element;

type ButtonProps = Omit<ComponentProps<"button">, "onError"> & {
    tone?: Tone;
    icon?: ReactNode;
    /** Async work. The button shows it is busy, then says what happened: return the words to show.
     *  If it throws, the button shows the error message. This replaces most toasts. */
    onRun?: () => Promise<string | void>;
};

export type Tone = "plain" | "act" | "danger" | "quiet";`,ButtonGroup:`export declare function ButtonGroup({ label, children, onPreview, }: {
    label: string;
    children: ReactNode;
    /** Preview a direct child's button value. Null restores the committed value. */
    onPreview?: (value: string | null) => void;
}): React.JSX.Element;`,Toggle:`export declare function Toggle({ pressed, defaultPressed, onPressedChange, ...rest }: Omit<ButtonProps, "onRun"> & {
    pressed?: boolean;
    defaultPressed?: boolean;
    onPressedChange?: (p: boolean) => void;
}): React.JSX.Element;

type ButtonProps = Omit<ComponentProps<"button">, "onError"> & {
    tone?: Tone;
    icon?: ReactNode;
    /** Async work. The button shows it is busy, then says what happened: return the words to show.
     *  If it throws, the button shows the error message. This replaces most toasts. */
    onRun?: () => Promise<string | void>;
};

export type Tone = "plain" | "act" | "danger" | "quiet";`,Confirm:`export declare function Confirm({ label, icon, question, confirm, keep, done, onConfirm, onUndo, disabled, }: {
    label: string;
    icon?: ReactNode;
    question?: ReactNode;
    confirm?: string;
    keep?: string;
    done?: string;
    disabled?: boolean;
    onConfirm: () => void | Promise<void>;
    onUndo?: () => void;
}): React.JSX.Element;`,AlertDialog:`export declare function AlertDialog({ review, confirmDisabled, onDismiss, description, label, icon, question, confirm, keep, done, disabled, onConfirm, onUndo, }: ComponentProps<typeof Confirm> & {
    description?: ReactNode;
    review?: ReactNode;
    confirmDisabled?: boolean;
    onDismiss?: () => void;
}): React.JSX.Element;

export declare function Confirm({ label, icon, question, confirm, keep, done, onConfirm, onUndo, disabled, }: {
    label: string;
    icon?: ReactNode;
    question?: ReactNode;
    confirm?: string;
    keep?: string;
    done?: string;
    disabled?: boolean;
    onConfirm: () => void | Promise<void>;
    onUndo?: () => void;
}): React.JSX.Element;`,DropdownMenu:`export declare function DropdownMenu({ label, icon, iconOnly, slide, items, open, onOpenChange, align, }: {
    label: string;
    icon?: ReactNode;
    iconOnly?: boolean;
    /** Press and slide onto an action. Destructive actions still require a separate click. */
    slide?: boolean;
    items: Action[];
    open?: boolean;
    onOpenChange?: (o: boolean) => void;
    align?: "start" | "end";
}): React.JSX.Element;

export type Action = {
    /** Short description of the result, shown before committing. */
    hint?: string;
    label: string;
    icon?: ReactNode;
    onSelect: () => void;
    tone?: "danger";
    disabled?: boolean;
    keys?: string;
};`,Menubar:`export declare function Menubar({ label, menus }: {
    label: string;
    menus: {
        label: string;
        items: Action[];
    }[];
}): React.JSX.Element;

export type Action = {
    /** Short description of the result, shown before committing. */
    hint?: string;
    label: string;
    icon?: ReactNode;
    onSelect: () => void;
    tone?: "danger";
    disabled?: boolean;
    keys?: string;
};`,ContextMenu:`export declare function ContextMenu({ label, items, children, }: {
    label: string;
    items: Action[];
    children: ReactNode;
}): React.JSX.Element;

export type Action = {
    /** Short description of the result, shown before committing. */
    hint?: string;
    label: string;
    icon?: ReactNode;
    onSelect: () => void;
    tone?: "danger";
    disabled?: boolean;
    keys?: string;
};`,carry:"export declare function carry(lists: readonly string[][], id: string, list: number, index: number): string[][];",useCarry:`export declare function useCarry<E extends HTMLElement>({ lists, onMove, name, place, }: {
    lists: readonly string[][];
    onMove: (lists: string[][], id: string) => void;
    /** What to call an item when reading out a move */
    name: (id: string) => string;
    /** How to say where it is */
    place?: (list: number, index: number, count: number) => string;
}): {
    /** Put this on the element around every list */
    root: import("react").RefObject<E | null>;
    /** The order to draw right now, including the move in progress */
    lists: readonly string[][];
    held: string | undefined;
    /** Spread on each list. Its items must be direct children. */
    list: (i: number) => {
        "data-carry-list": number;
    };
    /** Spread on each item */
    item: (id: string) => {
        "data-carry": string;
        "data-held": "keys" | "pointer" | undefined;
    };
    /** Spread on the button, or the item itself, that picks it up */
    handle: (id: string) => {
        "data-carry-handle": string;
        "aria-pressed": boolean;
        onPointerDown: (e: PointerEvent<HTMLElement>) => void;
        onKeyDown: (e: KeyboardEvent<HTMLElement>) => void;
    };
    /** Render this once inside the root, so moves are read out */
    status: React.JSX.Element;
};

export declare function carry(lists: readonly string[][], id: string, list: number, index: number): string[][];`,Arrange:`export declare function Arrange({ label, items, value, defaultValue, onValueChange, numbered, }: {
    label: string;
    items: ArrangeItem[];
    /** Ids, in order */
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (ids: string[]) => void;
    /** Show each place, for a ranking */
    numbered?: boolean;
}): React.JSX.Element;

export type ArrangeItem = {
    id: string;
    label: string;
    content?: ReactNode;
    end?: ReactNode;
};`,Board:`export declare function Board({ label, columns, onColumnsChange, card, name, onOpen, add, }: {
    label: string;
    columns: BoardColumn[];
    onColumnsChange: (columns: BoardColumn[], moved: string) => void;
    card: (id: string) => ReactNode;
    /** What a card is called when it is read out */
    name: (id: string) => string;
    /** A click or Enter that is not a move */
    onOpen?: (id: string) => void;
    /** Shows an add button at the foot of each column */
    add?: {
        label: string;
        run: (column: string) => void;
    };
}): React.JSX.Element;

export type BoardColumn = {
    id: string;
    label: string;
    color?: TagColor;
    items: string[];
};`,Tree:`export declare function Tree({ label, items, value, defaultValue, onValueChange, open, defaultOpen, onOpenChange, }: {
    label: string;
    items: TreeItem[];
    /** The item you are on */
    value?: string;
    defaultValue?: string;
    onValueChange?: (id: string) => void;
    open?: string[];
    defaultOpen?: string[];
    onOpenChange?: (ids: string[]) => void;
}): React.JSX.Element;


export type TreeItem = {
    id: string;
    label: string;
    icon?: ReactNode;
    children?: TreeItem[];
    /** Buttons that show when the row is pointed at or focused. Keep the same actions reachable elsewhere. */
    actions?: ReactNode;
};`,Bubble:`export declare const Bubble: ({ children }: {
    children: ReactNode;
}) => React.JSX.Element;`,Message:`export declare const Message: ({ from, side, time, children, }: {
    from: string;
    side?: "start" | "end";
    time?: string;
    children: ReactNode;
}) => React.JSX.Element;`,Marker:`export declare const Marker: ({ children }: {
    children: ReactNode;
}) => React.JSX.Element;`,Attachment:`export declare function Attachment({ name, size, progress, onRemove, }: {
    name: string;
    size?: string;
    progress?: number;
    onRemove?: () => void;
}): React.JSX.Element;`,MessageScroller:`export declare function MessageScroller({ label, count, children, }: {
    label: string;
    count: number;
    children: ReactNode;
}): React.JSX.Element;`,Questionnaire:`export declare function Questionnaire({ questions, value, defaultValue, onValueChange, onDone, }: {
    questions: Question[];
    value?: Record<string, string>;
    defaultValue?: Record<string, string>;
    onValueChange?: (v: Record<string, string>) => void;
    onDone?: (v: Record<string, string>) => void;
}): React.JSX.Element;

export type Question = {
    id: string;
    ask: string;
    options: Option[];
};`,Trace:`export declare function Trace({ label, steps, total, format, }: {
    label: string;
    steps: TraceStep[];
    total?: number;
    format?: (ms: number) => string;
}): React.JSX.Element;


export type TraceStep = {
    id: string;
    label: string;
    start: number;
    ms: number;
    tone?: "warn";
    detail?: ReactNode;
    steps?: TraceStep[];
};`,Select:`export declare function Select({ label, options, value, defaultValue, onValueChange, name, disabled, fill, iconsOnly, soft, }: One & Strip): React.JSX.Element;

type One = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    name?: string;
    disabled?: boolean;
};

type Strip = {
    label: string;
    options: Option[];
    name?: string;
    disabled?: boolean;
    /** Stretch to the full width */ fill?: boolean;
    /** Show icons, keep the words for screen readers */ iconsOnly?: boolean;
    /** A pale body, for settings and filters that should not compete with the page */ soft?: boolean;
};

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,MultiSelect:`export declare function MultiSelect({ label, options, value, defaultValue, onValueChange, name, disabled, fill, iconsOnly, soft, max, }: Strip & {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (v: string[]) => void;
    max?: number;
}): React.JSX.Element;

type Strip = {
    label: string;
    options: Option[];
    name?: string;
    disabled?: boolean;
    /** Stretch to the full width */ fill?: boolean;
    /** Show icons, keep the words for screen readers */ iconsOnly?: boolean;
    /** A pale body, for settings and filters that should not compete with the page */ soft?: boolean;
};

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,ToggleGroup:`export declare const ToggleGroup: typeof MultiSelect;

export declare function MultiSelect({ label, options, value, defaultValue, onValueChange, name, disabled, fill, iconsOnly, soft, max, }: Strip & {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (v: string[]) => void;
    max?: number;
}): React.JSX.Element;

type Strip = {
    label: string;
    options: Option[];
    name?: string;
    disabled?: boolean;
    /** Stretch to the full width */ fill?: boolean;
    /** Show icons, keep the words for screen readers */ iconsOnly?: boolean;
    /** A pale body, for settings and filters that should not compete with the page */ soft?: boolean;
};

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,MultiCombobox:`export declare function MultiCombobox({ label, options, value, defaultValue, onValueChange, name, disabled, placeholder, rows, show, }: {
    label?: string;
    options: Option[];
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (v: string[]) => void;
    name?: string;
    disabled?: boolean;
    placeholder?: string;
    rows?: number;
    /** Tokens shown before the rest is counted */ show?: number;
}): React.JSX.Element;

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,RadioGroup:`export declare function RadioGroup({ label, options, value, defaultValue, onValueChange, name, disabled, }: One & {
    label: string;
    options: (Omit<Option, "label"> & {
        label: ReactNode;
    })[];
}): React.JSX.Element;

type One = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    name?: string;
    disabled?: boolean;
};

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,Checkbox:`export declare function Checkbox({ children, hint, indeterminate, className, ...rest }: Omit<ComponentProps<"input">, "type"> & {
    hint?: ReactNode;
    indeterminate?: boolean;
}): React.JSX.Element;`,Switch:`export declare function Switch({ label, off, on, checked, defaultChecked, onCheckedChange, ...rest }: Omit<ComponentProps<"input">, "type" | "checked" | "defaultChecked"> & {
    label: string;
    off?: string;
    on?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (c: boolean) => void;
}): React.JSX.Element;`,NativeSelect:`export declare function NativeSelect({ options, className, ...props }: ComponentProps<"select"> & {
    options: Option[];
}): React.JSX.Element;

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,useSieve:`export declare function useSieve(options: Option[], query: string, pick: (o: Option) => void, rows: number, stay?: boolean, open?: boolean): {
    onKey: (key: string) => boolean;
    render: (label: string, chosen?: string | string[]) => React.JSX.Element;
    count: React.JSX.Element;
    id: string;
    current: Option | undefined;
    activeId: string | undefined;
};

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,Picker:`export declare function Picker({ label, options, value, defaultValue, onValueChange, name, disabled, placeholder, }: One & {
    label?: string;
    options: Option[];
    placeholder?: string;
}): React.JSX.Element;

type One = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    name?: string;
    disabled?: boolean;
};

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,Combobox:`export declare function Combobox({ label, options, value, defaultValue, onValueChange, name, disabled, placeholder, rows, }: One & {
    label?: string;
    options: Option[];
    placeholder?: string;
    rows?: number;
}): React.JSX.Element;

type One = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    name?: string;
    disabled?: boolean;
};

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,Command:`export declare function Command({ label, items, placeholder, rows, autoFocus, }: {
    label: string;
    items: (Option & {
        onSelect: () => void;
    })[];
    placeholder?: string;
    rows?: number;
    autoFocus?: boolean;
}): React.JSX.Element;

export type Option = {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
    icon?: ReactNode;
};`,cx:"export declare const cx: (...a: (string | false | null | undefined)[]) => string;",clamp:"export declare const clamp: (v: number, a: number, b: number) => number;",useIsoLayoutEffect:"export declare const useIsoLayoutEffect: typeof useLayoutEffect;",useControlled:"export declare function useControlled<T>(value: T | undefined, initial: T, onChange?: (v: T) => void): readonly [T, (v: T) => void];",engineName:'export declare const engineName: () => "js" | "rust";',loadRustEngine:"export declare function loadRustEngine(source: BufferSource | Promise<Response>): Promise<boolean>;",reducedMotion:"export declare const reducedMotion: () => boolean;",makeSpring:`export declare function makeSpring(x: number, paint: () => void, k?: number, c?: number, onRest?: () => void): {
    to(v: number): void;
    jump(v: number): void;
    tune(a: number, b: number): void;
    get: () => number;
    end(): void;
};`,useSpring:`export declare function useSpring(initial: number, paint: (x: number, v: number) => void, k?: number, c?: number, onRest?: () => void): SpringApi;


export type SpringApi = {
    to(v: number): void;
    jump(v: number): void;
    kick(v: number): void;
    tune(k: number, c: number): void;
    get(): number;
};`,Calendar:`export declare function Calendar({ value, defaultValue, onValueChange, ...rest }: DateProps): React.JSX.Element;

type DateProps = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    min?: string;
    max?: string;
    locale?: string;
    weekStart?: 0 | 1;
};`,DateRange:`export declare function DateRange({ value, defaultValue, onValueChange, fold, label, ...rest }: Omit<DateProps, "value" | "defaultValue" | "onValueChange"> & {
    value?: Span;
    defaultValue?: Span;
    onValueChange?: (v: Span) => void;
    /** Show one line, and open the calendar under it */ fold?: boolean;
    label?: string;
}): React.JSX.Element;

type DateProps = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    min?: string;
    max?: string;
    locale?: string;
    weekStart?: 0 | 1;
};

export type Span = {
    from: string;
    to: string;
};`,DatePicker:`export declare function DatePicker({ locale, weekStart, ...props }: DateProps & TemporalProps): React.JSX.Element;

type DateProps = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    min?: string;
    max?: string;
    locale?: string;
    weekStart?: 0 | 1;
};

type TemporalProps = Pick<DateProps, "value" | "defaultValue" | "onValueChange" | "min" | "max"> & {
    name?: string;
    label?: string;
    disabled?: boolean;
    required?: boolean;
};`,TimeInput:`export declare function TimeInput(props: TemporalProps): React.JSX.Element;

type TemporalProps = Pick<DateProps, "value" | "defaultValue" | "onValueChange" | "min" | "max"> & {
    name?: string;
    label?: string;
    disabled?: boolean;
    required?: boolean;
};

type DateProps = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    min?: string;
    max?: string;
    locale?: string;
    weekStart?: 0 | 1;
};`,Fold:`export declare function Fold({ open, children, className, ...rest }: {
    open: boolean;
    children: ReactNode;
    className?: string;
    id?: string;
    role?: string;
    "aria-label"?: string;
}): React.JSX.Element;`,FoldX:`export declare function FoldX({ open, children }: {
    open: boolean;
    children: ReactNode;
}): React.JSX.Element;`,Collapsible:`export declare function Collapsible({ label, children, open, defaultOpen, onOpenChange, }: OpenProps & {
    label: ReactNode;
    children: ReactNode;
}): React.JSX.Element;

type OpenProps = {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
};`,Accordion:`export declare function Accordion({ items, multiple, value, defaultValue, onValueChange, }: {
    items: AccordionItem[];
    multiple?: boolean;
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (v: string[]) => void;
}): React.JSX.Element;

export type AccordionItem = {
    value: string;
    label: ReactNode;
    content: ReactNode;
};`,Tooltip:`export declare function Tooltip({ children, text, open, defaultOpen, onOpenChange, }: OpenProps & {
    children: ReactNode;
    text: ReactNode;
}): React.JSX.Element;

type OpenProps = {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
};`,Popover:`export declare function Popover({ label, children, open, defaultOpen, onOpenChange, before, after, }: OpenProps & {
    label: ReactNode;
    children: ReactNode;
    before?: ReactNode;
    after?: ReactNode;
}): React.JSX.Element;

type OpenProps = {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
};`,HoverCard:`export declare const HoverCard: typeof Popover;

export declare function Popover({ label, children, open, defaultOpen, onOpenChange, before, after, }: OpenProps & {
    label: ReactNode;
    children: ReactNode;
    before?: ReactNode;
    after?: ReactNode;
}): React.JSX.Element;

type OpenProps = {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
};`,Foresight:`export declare function Foresight({ children }: {
    children: ReactNode;
}): React.JSX.Element;`,Outcome:`export declare function Outcome({ id, label, value, format, good, }: {
    /** The name \`Preview\` uses for it */
    id: string;
    label: string;
    value: number;
    format?: (n: number) => string;
    /** Which direction is welcome. Leave out when neither is. */
    good?: "up" | "down";
}): React.JSX.Element;

export declare function Preview({ changes, children }: {
    changes: Record<string, number>;
    children: ReactNode;
}): React.JSX.Element;`,Preview:`export declare function Preview({ changes, children }: {
    changes: Record<string, number>;
    children: ReactNode;
}): React.JSX.Element;`,adjustGuess:`export declare function adjustGuess(g: Guess, part: keyof Guess, to: number, min: number, max: number): Guess;

export type Guess = {
    low: number;
    likely: number;
    high: number;
};`,Estimate:`export declare function Estimate({ label, value, defaultValue, onValueChange, min, max, step, format, disabled, }: {
    label: string;
    value?: Guess;
    defaultValue?: Guess;
    onValueChange?: (g: Guess) => void;
    min?: number;
    max?: number;
    step?: number;
    /** Include the unit, as in \`(n) => n + " days"\` */
    format?: (n: number) => string;
    disabled?: boolean;
}): React.JSX.Element;

export type Guess = {
    low: number;
    likely: number;
    high: number;
};`,triple:`export declare function triple(a: number, b: number, c: number): Triple;

export type Triple = readonly [number, number, number];`,Tradeoff:`export declare function Tradeoff({ label, names, value, defaultValue, onValueChange, disabled, }: {
    label: string;
    /** Top, bottom start, bottom end */
    names: readonly [string, string, string];
    value?: Triple;
    defaultValue?: Triple;
    onValueChange?: (v: Triple) => void;
    disabled?: boolean;
}): React.JSX.Element;

export type Triple = readonly [number, number, number];`,Gist:`export declare function Gist({ label, depths, value, defaultValue, onValueChange, }: {
    label: string;
    /** Shortest first. A blank line starts a paragraph. */
    depths: Depth[];
    value?: number;
    defaultValue?: number;
    onValueChange?: (i: number) => void;
}): React.JSX.Element;

export type Depth = {
    label: string;
    text: string;
};`,Rewind:`export declare function Rewind<T>({ label, moments, children, onRestore, }: {
    label: string;
    /** Oldest first. The last one is now. */
    moments: Moment<T>[];
    children: (value: T, moment: Moment<T>) => ReactNode;
    /** Add the restored value to \`moments\` as the newest, so nothing is lost */
    onRestore: (moment: Moment<T>) => void;
}): React.JSX.Element | null;


export type Moment<T> = {
    id: string;
    value: T;
    /** When, in words */
    when: string;
    who?: string;
    /** What changed */
    note?: string;
};`,Form:`export declare function Form({ children, submit, onSubmit, ready, label, columns, }: {
    children: ReactNode;
    submit: string;
    label: string;
    ready?: string;
    columns?: 1 | 2;
    /** Return words to show on the button. Throw to show an error. */ onSubmit: () => void | string | Promise<string | void>;
}): React.JSX.Element;`,FormSection:`export declare function FormSection({ title, hint, children, }: {
    title: string;
    hint?: ReactNode;
    children: ReactNode;
}): React.JSX.Element;`,FormField:`export declare function FormField<V>({ name, label, hint, value, check, optional, wide, group, children, }: {
    name: string;
    label: string;
    hint?: ReactNode;
    value: V;
    check?: (v: V) => string | undefined;
    optional?: boolean;
    wide?: boolean;
    /** Set when the control is a set of inputs, such as Select */ group?: boolean;
    children: ReactNode;
}): React.JSX.Element;`,Repeat:`export declare function Repeat<T>({ items, onItemsChange, blank, children, add, name, min, }: {
    items: T[];
    onItemsChange: (i: T[]) => void;
    blank: () => T;
    children: (item: T, set: (t: T) => void, index: number) => ReactNode;
    add?: string;
    name: string;
    min?: number;
}): React.JSX.Element;
`,SearchIcon:`export declare const SearchIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,PlusIcon:`export declare const PlusIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,CheckIcon:`export declare const CheckIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,CloseIcon:`export declare const CloseIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,ChevronIcon:`export declare const ChevronIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,FirstIcon:`export declare const FirstIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,LastIcon:`export declare const LastIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,BackIcon:`export declare const BackIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,DownIcon:`export declare const DownIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,UpDownIcon:`export declare const UpDownIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,SidebarIcon:`export declare const SidebarIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,TrayIcon:`export declare const TrayIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,GridIcon:`export declare const GridIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,DownloadIcon:`export declare const DownloadIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,SunIcon:`export declare const SunIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,MoonIcon:`export declare const MoonIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,TrashIcon:`export declare const TrashIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,SendIcon:`export declare const SendIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,GaugeIcon:`export declare const GaugeIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,ListIcon:`export declare const ListIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,CalendarIcon:`export declare const CalendarIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,PrinterIcon:`export declare const PrinterIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,PersonIcon:`export declare const PersonIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,FileIcon:`export declare const FileIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,CopyIcon:`export declare const CopyIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,WarnIcon:`export declare const WarnIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,ArrowDownIcon:`export declare const ArrowDownIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,EyeIcon:`export declare const EyeIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,DropIcon:`export declare const DropIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,MoreIcon:`export declare const MoreIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,SlatsIcon:`export declare const SlatsIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,StackIcon:`export declare const StackIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,CommandIcon:`export declare const CommandIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,ReturnIcon:`export declare const ReturnIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,InfoIcon:`export declare const InfoIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,ClockIcon:`export declare const ClockIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,GripIcon:`export declare const GripIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;`,HistoryIcon:`export declare const HistoryIcon: ({ size, className }: {
    size?: number;
    className?: string;
}) => React.JSX.Element;
`,Joined:`export declare function Joined({ open, onClose, anchor, copy, children, label, role, id, align, flush, className, focus, tone, reserveBelow, }: JoinedProps): React.JSX.Element | null;

export type JoinedProps = {
    open: boolean;
    onClose: () => void;
    /** What was pressed. The panel grows out of it and stays attached. */
    anchor: RefObject<HTMLElement | null>;
    /** A copy of what the anchor shows, drawn on the shared shape. Leave out when the anchor is a field people keep typing in. */
    copy?: ReactNode;
    children: ReactNode;
    label?: string;
    role?: string;
    id?: string;
    align?: "start" | "end" | "center";
    /** Same width as the anchor, for fields */ flush?: boolean;
    className?: string;
    /** Move focus into the panel when it opens */ focus?: boolean;
    reserveBelow?: boolean;
    tone?: "plain" | "ink";
};`,rove:`export declare const rove: (e: KeyboardEvent<HTMLElement>, pick?: string) => void;
`,SNAPPY:'export declare const SNAPPY = "linear(0, 0.022, 0.078, 0.155, 0.244, 0.338, 0.431, 0.52, 0.602, 0.676, 0.741, 0.798, 0.846, 0.886, 0.918, 0.945, 0.965, 0.981, 0.993, 1.002, 1.008, 1.012, 1.014, 1.015, 1.015, 1.015, 1.014, 1.012, 1.011, 1.009, 1.008, 1.007, 1.006, 1.004, 1.004, 1.003, 1)";',useMorph:"export declare function useMorph<E extends HTMLElement>(key: unknown): RefObject<E | null>;",Fuse:`export declare function Fuse({ at, one, rows, runs, radius, reach, trace, className, children, }: {
    at: unknown;
    one?: boolean;
    /** Join only along a row, never up and down */ rows?: boolean;
    /** Marked children in a row are one band that slides out to its new length, for ranges */ runs?: boolean;
    radius?: number;
    /** How far apart children can be and still join */ reach?: number;
    trace?: "hover" | "focus" | "none";
    className?: string;
    children?: ReactNode;
}): React.JSX.Element;`,useGlide:`export declare function useGlide<E extends HTMLElement>(at: unknown): RefObject<E | null>;
`,Tape:`export declare function Tape({ label, min, max, step, value, defaultValue, onValueChange, name, disabled, }: {
    label: string;
    min?: number;
    max?: number;
    step?: number;
    value?: number;
    defaultValue?: number;
    onValueChange?: (v: number) => void;
    name?: string;
    disabled?: boolean;
}): React.JSX.Element;`,Slider:`export declare function Slider({ label, min, max, step, value, defaultValue, onValueChange, name, disabled, unit, typed, }: {
    label: string;
    min?: number;
    max?: number;
    step?: number;
    value?: number;
    defaultValue?: number;
    onValueChange?: (v: number) => void;
    name?: string;
    disabled?: boolean;
    unit?: string;
    /** Show a number field beside it */ typed?: boolean;
}): React.JSX.Element;`,Progress:`export declare function Progress({ label, value, max }: {
    label: string;
    value?: number;
    max?: number;
}): React.JSX.Element;
`,Tabs:`export declare function Tabs({ tabs, value, defaultValue, onValueChange, label, }: {
    tabs: Tab[];
    label?: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
}): React.JSX.Element;

export type Tab = {
    value: string;
    label: string;
    content: ReactNode;
};`,Carousel:`export declare function Carousel({ label, children, itemWidth, }: {
    label: string;
    children: ReactNode[];
    itemWidth?: number;
}): React.JSX.Element;`,NavigationMenu:`export declare function NavigationMenu({ label, items }: {
    label: string;
    items: NavItem[];
}): React.JSX.Element;

export type NavItem = {
    label: string;
    href?: string;
    current?: boolean;
    links?: {
        label: string;
        href: string;
        hint?: string;
        current?: boolean;
    }[];
};`,Breadcrumb:`export declare function Breadcrumb({ items }: {
    items: {
        label: string;
        href?: string;
    }[];
}): React.JSX.Element;`,Pagination:`export declare function Pagination({ pages, page, defaultPage, onPageChange, }: {
    pages: number;
    page?: number;
    defaultPage?: number;
    onPageChange?: (p: number) => void;
}): React.JSX.Element | null;
`,Surface:`export declare function Surface({ padding, radius, raised, className, ...props }: BoxProps & {
    padding?: Space;
    radius?: "sm" | "md" | "lg";
    raised?: boolean;
}): React.JSX.Element;

type BoxProps = ComponentProps<"div">;

type Space = "none" | "xs" | "sm" | "md" | "lg" | "xl";`,Stack:`export declare function Stack({ gap, className, ...props }: Layout): React.JSX.Element;

type Layout = BoxProps & {
    gap?: Space;
};

type BoxProps = ComponentProps<"div">;

type Space = "none" | "xs" | "sm" | "md" | "lg" | "xl";`,Inline:`export declare function Inline({ gap, className, ...props }: Layout): React.JSX.Element;

type Layout = BoxProps & {
    gap?: Space;
};

type BoxProps = ComponentProps<"div">;

type Space = "none" | "xs" | "sm" | "md" | "lg" | "xl";`,Pressable:'export declare function Pressable({ className, ...props }: ComponentProps<"button">): React.JSX.Element;',VisuallyHidden:'export declare function VisuallyHidden({ className, ...props }: ComponentProps<"span">): React.JSX.Element;',Reveal:"export declare const Reveal: typeof Fold;",Collection:`export declare function Collection(props: CollectionProps & {
    connected?: boolean;
}): React.JSX.Element;

type CollectionProps = {
    label: string;
    name?: string;
    disabled?: boolean;
    options: readonly {
        value: string;
        label: ReactNode;
        disabled?: boolean;
    }[];
    className?: string;
} & (({
    selection?: "single";
} & Selection<string>) | ({
    selection: "multiple";
} & Selection<string[]>));

type Selection<T> = {
    value?: T;
    defaultValue?: T;
    onValueChange?: (value: T) => void;
};`,Cluster:`export declare function Cluster(props: CollectionProps): React.JSX.Element;

type CollectionProps = {
    label: string;
    name?: string;
    disabled?: boolean;
    options: readonly {
        value: string;
        label: ReactNode;
        disabled?: boolean;
    }[];
    className?: string;
} & (({
    selection?: "single";
} & Selection<string>) | ({
    selection: "multiple";
} & Selection<string[]>));

type Selection<T> = {
    value?: T;
    defaultValue?: T;
    onValueChange?: (value: T) => void;
};`,report:`export declare function report(text: string, o?: ReportOptions): void;

export type ReportOptions = {
    /** \`warn\` for a failure, \`note\` for plain information. Leave out for something that worked. */
    tone?: "warn" | "note";
    /** A second, quieter line */
    detail?: string;
    undo?: () => void;
    /** One thing to do next. Undo takes its place when both are given. */
    action?: {
        label: string;
        run: () => void;
    };
};`,toast:`export declare const toast: typeof report;

export declare function report(text: string, o?: ReportOptions): void;

export type ReportOptions = {
    /** \`warn\` for a failure, \`note\` for plain information. Leave out for something that worked. */
    tone?: "warn" | "note";
    /** A second, quieter line */
    detail?: string;
    undo?: () => void;
    /** One thing to do next. Undo takes its place when both are given. */
    action?: {
        label: string;
        run: () => void;
    };
};`,reportWork:`export declare function reportWork<T>(work: Promise<T>, say: {
    busy: string;
    done: string | ((value: T) => string);
    failed?: string | ((reason: unknown) => string);
}): Promise<T>;`,Ledger:`export declare function Ledger({ idle, }: {
    /** What the line says before anything has happened. Pass null to show nothing until then */ idle?: string | null;
}): React.JSX.Element;`,Toaster:`export declare function Toaster({ position, duration, }?: {
    position?: ToastPosition;
    duration?: number;
}): React.JSX.Element;


export type ToastPosition = \`\${"top" | "bottom"}-\${"left" | "center" | "right"}\`;`,Wipe:`export declare function Wipe({ left, right, position }: {
    left: ReactNode;
    right: ReactNode;
    position: number;
}): React.JSX.Element;`,ProofCompare:`export declare function ProofCompare({ label, before, after, beforeLabel, afterLabel, value, defaultValue, onValueChange, disabled, }: {
    label: string;
    before: ReactNode;
    after: ReactNode;
    beforeLabel?: string;
    afterLabel?: string;
    value?: number;
    defaultValue?: number;
    onValueChange?: (n: number) => void;
    disabled?: boolean;
}): React.JSX.Element;`,useCheckpoint:`export declare function useCheckpoint<T>(initial: T): {
    previous: {
        value: T;
    } | undefined;
    saved: T;
    draft: T;
    dirty: boolean;
    canUndo: boolean;
    edit: (draft: T) => void;
    discard: () => void;
    commit: () => void;
    undo: () => void;
};`,RevisionField:`export declare function RevisionField({ label, initialValue, onCommit, disabled, }: {
    label: string;
    initialValue: string;
    onCommit?: (next: string) => void;
    disabled?: boolean;
}): React.JSX.Element;`,rebalance:`export declare function rebalance(items: readonly Share[], id: string, amount: number): Share[];

export type Share = {
    id: string;
    label: string;
    amount: number;
    locked?: boolean;
};`,Allocation:`export declare function Allocation({ label, value, defaultValue, onValueChange, disabled, }: {
    label: string;
    value?: Share[];
    defaultValue?: Share[];
    onValueChange?: (v: Share[]) => void;
    disabled?: boolean;
}): React.JSX.Element;


export type Share = {
    id: string;
    label: string;
    amount: number;
    locked?: boolean;
};`,Sentence:`export declare function Sentence({ children, label }: {
    children: ReactNode;
    label: string;
}): React.JSX.Element;`,Blank:`export declare function Blank({ label, placeholder, value, onValueChange, options, children, say }: BlankProps): React.JSX.Element;


export type BlankProps = {
    label: string;
    placeholder: string;
    value: string | string[] | undefined;
    onValueChange: (v: any) => void;
    options?: {
        value: string;
        label: string;
        hint?: string;
    }[];
    /** Your own panel, such as a calendar or a slider */ children?: ReactNode;
    /** How the answer reads in the sentence */ say?: (v: any) => ReactNode;
};`,setSoftness:"export declare function setSoftness(v: number): void;",syncSoftness:"export declare const syncSoftness: (el: Element) => void;",outline:`export declare function outline(all: Blob[], rows?: boolean): string;


export type Blob = {
    x: number;
    y: number;
    w: number;
    h: number;
    r: number;
    k: number;
};`,Alert:`export declare const Alert: ({ title, tone, action, children, }: {
    title: string;
    tone?: "plain" | "note" | "warn";
    action?: ReactNode;
    children?: ReactNode;
}) => React.JSX.Element;`,AspectRatio:`export declare const AspectRatio: ({ ratio, ...p }: ComponentProps<"div"> & {
    ratio?: number;
}) => React.JSX.Element;`,Avatar:`export declare function Avatar({ name, src }: {
    name: string;
    src?: string;
}): React.JSX.Element;`,Badge:`export declare const Badge: ({ tone, color, dot, ...p }: Omit<ComponentProps<"span">, "color"> & {
    tone?: Tone;
    color?: TagColor;
    dot?: boolean;
}) => React.JSX.Element;

type Tone = "plain" | "act" | "good" | "note" | "warn";

export type TagColor = "gray" | "brown" | "orange" | "yellow" | "green" | "teal" | "blue" | "purple" | "pink" | "red";`,Card:`export declare const Card: ({ title, children, ...p }: Omit<ComponentProps<"section">, "title"> & {
    title?: ReactNode;
}) => React.JSX.Element;`,Empty:`export declare const Empty: ({ title, children }: {
    title: string;
    children?: ReactNode;
}) => React.JSX.Element;`,Item:`export declare const Item: ({ before, title, hint, after, }: {
    before?: ReactNode;
    title: ReactNode;
    hint?: ReactNode;
    after?: ReactNode;
}) => React.JSX.Element;`,Kbd:'export declare const Kbd: (p: ComponentProps<"kbd">) => React.JSX.Element;',Separator:`export declare const Separator: ({ orientation }: {
    orientation?: "horizontal" | "vertical";
}) => React.JSX.Element;`,Skeleton:`export declare const Skeleton: ({ width, height, }: {
    width?: string | number;
    height?: string | number;
}) => React.JSX.Element;`,Spinner:`export declare const Spinner: ({ label }: {
    label?: string;
}) => React.JSX.Element;`,ScrollArea:`export declare const ScrollArea: ({ label, ...p }: ComponentProps<"div"> & {
    label: string;
}) => React.JSX.Element;`,Typography:'export declare const Typography: (p: ComponentProps<"div">) => React.JSX.Element;',useDirection:'export declare const useDirection: () => "ltr" | "rtl";',Direction:`export declare const Direction: ({ dir, children }: {
    dir: "ltr" | "rtl";
    children: ReactNode;
}) => React.JSX.Element;`,CodeBlock:`export declare function CodeBlock({ code, title }: {
    code: string;
    title?: string;
}): React.JSX.Element;`,Chart:`export declare function Chart({ title, data, format, height, }: {
    title: string;
    data: {
        label: string;
        value: number;
    }[];
    format?: (n: number) => string;
    height?: number;
}): React.JSX.Element;`,Stage:`export declare function Stage({ title, children, className, }: {
    title: string;
    children: ReactNode;
    className?: string;
}): React.JSX.Element;`,Dialog:`export declare const Dialog: (p: PanelProps) => React.JSX.Element;

export type PanelProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    children: ReactNode;
    /** Compact controls alongside the title. */
    actions?: ReactNode;
    description?: string;
    /** Actions that remain visible while the body scrolls. */
    footer?: ReactNode;
    /** Where to restore focus when the original trigger may disappear. */
    returnFocusRef?: React.RefObject<HTMLElement | null>;
};`,Sheet:`export declare const Sheet: (p: PanelProps) => React.JSX.Element;

export type PanelProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    children: ReactNode;
    /** Compact controls alongside the title. */
    actions?: ReactNode;
    description?: string;
    /** Actions that remain visible while the body scrolls. */
    footer?: ReactNode;
    /** Where to restore focus when the original trigger may disappear. */
    returnFocusRef?: React.RefObject<HTMLElement | null>;
};`,Drawer:`export declare const Drawer: (p: PanelProps) => React.JSX.Element;

export type PanelProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    children: ReactNode;
    /** Compact controls alongside the title. */
    actions?: ReactNode;
    description?: string;
    /** Actions that remain visible while the body scrolls. */
    footer?: ReactNode;
    /** Where to restore focus when the original trigger may disappear. */
    returnFocusRef?: React.RefObject<HTMLElement | null>;
};`,Sidebar:`export declare function Sidebar({ label, groups, folded, defaultFolded, onFoldedChange, }: {
    label: string;
    groups: {
        label?: string;
        items: SideLink[];
    }[];
    folded?: boolean;
    defaultFolded?: boolean;
    onFoldedChange?: (f: boolean) => void;
}): React.JSX.Element;

export type SideLink = {
    label: string;
    href: string;
    icon?: ReactNode;
    badge?: ReactNode;
    current?: boolean;
    onClick?: ComponentProps<"a">["onClick"];
};`,Resizable:`export declare function Resizable({ label, start, end, value, defaultValue, min, max, onValueChange, }: {
    label: string;
    start: ReactNode;
    end: ReactNode;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    onValueChange?: (v: number) => void;
}): React.JSX.Element;`,useHotkey:`export declare function useHotkey(key: string, run: () => void): void;
`,Table:'export declare const Table: (p: ComponentProps<"table">) => React.JSX.Element;',DataTable:`export declare function DataTable<R>({ label, rows, columns, rowKey, detail, detailHeight, height, rowHeight: fullRow, minWidth: fullMin, selected, defaultSelected, onSelectedChange, selectable, compact, compactHeight, empty, }: {
    label: string;
    rows: R[];
    columns: Column<R>[];
    rowKey: (row: R) => string;
    detail?: (row: R) => ReactNode;
    detailHeight?: number;
    /** What a row shows when there is no room for columns (under 560px) */ compact?: (row: R) => ReactNode;
    compactHeight?: number;
    height?: number | string;
    rowHeight?: number;
    minWidth?: number;
    selectable?: boolean;
    selected?: ReadonlySet<string>;
    defaultSelected?: ReadonlySet<string>;
    onSelectedChange?: (s: ReadonlySet<string>) => void;
    empty?: ReactNode;
}): React.JSX.Element;


export type Column<R> = {
    key: string;
    header: string;
    width?: string;
    num?: boolean;
    /** What to sort by. Leave out for a column that cannot be sorted. */
    sort?: (row: R) => string | number;
    cell: (row: R) => ReactNode;
};`,Field:`export declare function Field({ label, hint, error, children, className, }: {
    label: ReactNode;
    hint?: ReactNode;
    error?: ReactNode;
    children: ReactNode;
    className?: string;
}): React.JSX.Element;`,useField:`export declare function useField<P extends {
    id?: string;
    "aria-describedby"?: string;
    "aria-invalid"?: unknown;
}>(p: P): P & {
    id: string | undefined;
    "aria-describedby": string | undefined;
    "aria-invalid": boolean | undefined;
};`,Label:'export declare const Label: (p: ComponentProps<"label">) => React.JSX.Element;',Box:`export declare function Box({ bad, before, after, className, children, innerRef, }: {
    innerRef?: RefObject<HTMLSpanElement | null>;
    bad?: boolean;
    before?: ReactNode;
    after?: ReactNode;
    className?: string;
    children: ReactNode;
}): React.JSX.Element;`,Input:`export declare function Input({ className, before, after, clearable, onInput, innerRef, ...props }: ComponentProps<"input"> & {
    innerRef?: RefObject<HTMLSpanElement | null>;
    before?: ReactNode;
    after?: ReactNode;
    clearable?: boolean;
}): React.JSX.Element;`,Textarea:'export declare function Textarea({ className, ...props }: ComponentProps<"textarea">): React.JSX.Element;',InputGroup:`export declare const InputGroup: typeof Input;

export declare function Input({ className, before, after, clearable, onInput, innerRef, ...props }: ComponentProps<"input"> & {
    innerRef?: RefObject<HTMLSpanElement | null>;
    before?: ReactNode;
    after?: ReactNode;
    clearable?: boolean;
}): React.JSX.Element;`,InputOTP:`export declare function InputOTP({ length, value, defaultValue, onValueChange, onComplete, ...props }: Omit<ComponentProps<"input">, "value" | "defaultValue"> & {
    length?: number;
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    onComplete?: (v: string) => void;
}): React.JSX.Element;
`},examples:{AccordionControlled:`"use client"
import { useState } from "react"
import { Accordion } from "@/components/slat/fold"

export function AccordionControlledExample({ multiple = false } = {}) {
  const [value, setValue] = useState(["a"])
  return (
    <Accordion
      items={[
        { value: "a", label: "Delivery", content: "Thursday" },
        { value: "b", label: "Pickup", content: "Friday" },
      ]}
      multiple={multiple}
      value={value}
      onValueChange={setValue}
    />
  )
}`,Accordion:`"use client"
import { Accordion } from "@/components/slat/fold"

export function AccordionExample({ multiple = false } = {}) {
  return (
    <Accordion
      items={[
        { value: "a", label: "Delivery", content: "Thursday" },
        { value: "b", label: "Pickup", content: "Friday" },
      ]}
      multiple={multiple}
      defaultValue={["a"]}
    />
  )
}`,Alert:`"use client"
import { useState } from "react"
import { Alert } from "@/components/slat/show"
import { Button } from "@/components/slat/action"

export function AlertExample({ title = "Press 2 is offline" } = {}) {
  const [moved, setMoved] = useState(false)
  return (
    <Alert
      title={moved ? "Job moved to press 1" : title}
      tone={moved ? "plain" : "warn"}
      action={<Button onClick={() => setMoved(!moved)}>{moved ? "Undo" : "Move job"}</Button>}
    >
      {moved ? "Printing can resume." : "Move the job to press 1 to continue."}
    </Alert>
  )
}`,AlertDialog:`"use client"
import { useState } from "react"
import { AlertDialog } from "@/components/slat/action"
import { TrashIcon } from "@/components/slat/icons"
import { Checkbox } from "@/components/slat/choice"

export function AlertDialogExample({ question = "Delete selected proofs?" } = {}) {
  const proofs = ["Cover", "Insert", "Index"]
  const [selected, select] = useState(proofs)
  const [removed, remove] = useState(0)
  const count = selected.length
  return (
    <AlertDialog
      icon={<TrashIcon />}
      label="Delete 3 proofs"
      question={question}
      description="Uncheck a proof to keep it in review. You can undo the deletion."
      review={proofs.map((name, i) => {
        const checked = selected.includes(name)
        return (
          <Checkbox
            key={name}
            checked={checked}
            hint={checked ? "Delete" : "Keep"}
            onChange={() => select(checked ? selected.filter((p) => p !== name) : [...selected, name])}
          >
            <svg aria-hidden="true" viewBox="0 0 48 60" width="40" height="50" fill="currentColor">
              <rect width="48" height="60" rx="3" opacity=".12" />
              <path d="M6 7h17v3H6zm0 6h10v2H6z" />
              {[0, 1, 2, 3].map((n) => (
                <path
                  key={n}
                  d={["M5 52 24 24 43 52", "M6 53V22h36", "M5 38q19 -32 38 0q-19 32 -38 0"][i]}
                  transform={\`translate(24 38) scale(\${1 - 0.21 * n}) translate(-24 -38)\`}
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
              ))}
            </svg>
            {name}
          </Checkbox>
        )
      })}
      confirm={\`Delete \${count}\`}
      confirmDisabled={!count}
      done={\`\${removed} \${removed === 1 ? "proof" : "proofs"} deleted\`}
      onDismiss={() => select(proofs)}
      onConfirm={() => remove(count)}
      onUndo={() => {
        remove(0)
        select(proofs)
      }}
    />
  )
}`,AspectRatio:`"use client"
import { AspectRatio } from "@/components/slat/show"

export function AspectRatioExample({ text = "Ready for review" } = {}) {
  return <AspectRatio ratio={16 / 9}>{text}</AspectRatio>
}`,Attachment:`"use client"
import { Attachment } from "@/components/slat/chat"

export function AttachmentExample({ name = "cover.png", progress = 62 } = {}) {
  return <Attachment name={name} progress={progress} />
}`,Avatar:`"use client"
import { Avatar } from "@/components/slat/show"

export function AvatarExample({ text = "Mara Hoti" } = {}) {
  return <Avatar name={text} />
}`,Badge:`"use client"
import { Badge } from "@/components/slat/show"

export function BadgeExample({ text = "Shipped", warning = false } = {}) {
  return <Badge tone={warning ? "warn" : "good"}>{text}</Badge>
}`,Breadcrumb:`"use client"
import { Breadcrumb } from "@/components/slat/panels"

export function BreadcrumbExample({ text = "Orders" } = {}) {
  return <Breadcrumb items={[{ label: text, href: "#orders" }, { label: "P-10004" }]} />
}`,Bubble:`"use client"
import { Bubble } from "@/components/slat/chat"

export function BubbleExample({ text = "The red looks heavy." } = {}) {
  return <Bubble>{text}</Bubble>
}`,Button:`"use client"
import { Button } from "@/components/slat/action"

export function ButtonExample({ text = "Save", disabled = false, quiet = false } = {}) {
  return (
    <Button disabled={disabled} tone={quiet ? "quiet" : "act"} onRun={async () => "Saved"}>
      {text}
    </Button>
  )
}`,ButtonGroup:`"use client"
import { useState } from "react"
import { ButtonGroup, Button } from "@/components/slat/action"

export function ButtonGroupExample({ label = "Align" } = {}) {
  const [alignment, setAlignment] = useState("Left")
  const [preview, setPreview] = useState<string | null>(null)
  const active = preview ?? alignment
  const offset = active === "Left" ? 0 : active === "Center" ? 0.5 : 1
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "var(--sl-space-3)", maxWidth: "100%" }}>
      <svg aria-hidden="true" width="100%" height="64" viewBox="0 0 200 64" fill="currentColor">
        <path d="M1 1v62M100 1v62M199 1v62" stroke="var(--sl-hair)" strokeDasharray="2 3" />
        {[72, 152, 124, 92].map((width, i) => (
          <rect
            key={width}
            x="7"
            y={i ? i * 10 + 18 : 7}
            width={width}
            height={i ? 5 : 12}
            rx="2"
            fill={i ? "var(--sl-mute)" : "var(--sl-act)"}
            opacity={i ? 0.65 : 1}
            style={{
              transform: \`translateX(\${(186 - width) * offset}px)\`,
              transition: "transform var(--sl-mid) var(--sl-bouncy)",
            }}
          />
        ))}
      </svg>
      <ButtonGroup label={label} onPreview={setPreview}>
        {["Left", "Center", "Right"].map((value) => (
          <Button
            key={value}
            value={value}
            aria-pressed={alignment === value}
            onClick={() => setAlignment(value)}
          >
            {value}
          </Button>
        ))}
      </ButtonGroup>
    </div>
  )
}`,CalendarControlled:`"use client"
import { useState } from "react"
import { Calendar } from "@/components/slat/date"

export function CalendarControlledExample({ mondayFirst = true } = {}) {
  const [value, setValue] = useState("2027-01-14")
  return <Calendar weekStart={mondayFirst ? 1 : 0} value={value} onValueChange={setValue} />
}`,Calendar:`"use client"
import { Calendar } from "@/components/slat/date"

export function CalendarExample({ mondayFirst = true } = {}) {
  return <Calendar weekStart={mondayFirst ? 1 : 0} defaultValue={"2027-01-14"} />
}`,Card:`"use client"
import { Card } from "@/components/slat/show"

export function CardExample({ title = "Cotton rag" } = {}) {
  return <Card title={title}>Ready for review</Card>
}`,Carousel:`"use client"
import { Carousel } from "@/components/slat/panels"
import { Card } from "@/components/slat/show"

export function CarouselExample({ text = "Cotton" } = {}) {
  return (
    <Carousel label="Papers" itemWidth={180}>
      {[text, "Kraft", "Card"].map((title) => (
        <Card key={title} title={title} />
      ))}
    </Carousel>
  )
}`,Chart:`"use client"
import { Chart } from "@/components/slat/show"

export function ChartExample({ text = "Prints" } = {}) {
  return (
    <Chart
      title={text}
      data={[
        { label: "Mon", value: 300 },
        { label: "Tue", value: 480 },
      ]}
    />
  )
}`,CheckboxControlled:`"use client"
import { useState } from "react"
import { Checkbox } from "@/components/slat/choice"

export function CheckboxControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState(true)
  return (
    <Checkbox
      hint="A PDF by email"
      disabled={disabled}
      checked={value}
      onChange={(e) => setValue(e.target.checked)}
    >
      Send a proof
    </Checkbox>
  )
}`,Checkbox:`"use client"
import { Checkbox } from "@/components/slat/choice"

export function CheckboxExample({ disabled = false } = {}) {
  return (
    <Checkbox hint="A PDF by email" disabled={disabled} defaultChecked={true}>
      Send a proof
    </Checkbox>
  )
}`,CodeBlock:`"use client"
import { CodeBlock } from "@/components/slat/show"

export function CodeBlockExample({ text = "npm run check" } = {}) {
  return <CodeBlock title="Terminal" code={text} />
}`,CollapsibleControlled:`"use client"
import { useState } from "react"
import { Collapsible } from "@/components/slat/fold"

export function CollapsibleControlledExample({ label = "Shipping notes" } = {}) {
  const [value, setValue] = useState(false)
  return (
    <Collapsible label={label} open={value} onOpenChange={setValue}>
      Leave at reception
    </Collapsible>
  )
}`,Collapsible:`"use client"
import { Collapsible } from "@/components/slat/fold"

export function CollapsibleExample({ label = "Shipping notes" } = {}) {
  return (
    <Collapsible label={label} defaultOpen={false}>
      Leave at reception
    </Collapsible>
  )
}`,ComboboxControlled:`"use client"
import { useState } from "react"
import { Combobox } from "@/components/slat/choice"

export function ComboboxControlledExample({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Kraft")
  return (
    <Combobox label={label} disabled={disabled} options={options} value={value} onValueChange={setValue} />
  )
}`,Combobox:`"use client"
import { Combobox } from "@/components/slat/choice"

export function ComboboxExample({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return <Combobox label={label} disabled={disabled} options={options} defaultValue={"Kraft"} />
}`,Command:`"use client"
import { useState } from "react"
import { Command } from "@/components/slat/choice"

export function CommandExample({ label = "Actions" } = {}) {
  const [action, setAction] = useState("Ready")
  const items = ["Edit", "Archive"].map((label) => ({
    label,
    value: label,
    onSelect: () => setAction(label),
  }))
  return (
    <>
      <Command label={label} items={items} />
      <p role="status">{action}</p>
    </>
  )
}`,ContextMenu:`"use client"
import { useState } from "react"
import { ContextMenu } from "@/components/slat/action"

export function ContextMenuExample({ label = "Actions" } = {}) {
  const [action, setAction] = useState("Ready")
  const items = ["Edit", "Archive"].map((label) => ({
    label,
    value: label,
    onSelect: () => setAction(label),
  }))
  return (
    <>
      <ContextMenu label={label} items={items}>
        <div tabIndex={0}>Right-click this proof</div>
      </ContextMenu>
      <p role="status">{action}</p>
    </>
  )
}`,DataTable:`"use client"
import { DataTable } from "@/components/slat/table"

export function DataTableExample({ selectable = true, detail = false } = {}) {
  return (
    <DataTable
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
}`,TimeInputControlled:`"use client"
import { useState } from "react"
import { TimeInput } from "@/components/slat/date"

export function TimeInputControlledExample({ label = "Pickup time" } = {}) {
  const [value, setValue] = useState("14:30")
  return <TimeInput label={label} value={value} onValueChange={setValue} />
}`,TimeInput:`"use client"
import { TimeInput } from "@/components/slat/date"

export function TimeInputExample({ label = "Pickup time" } = {}) {
  return <TimeInput label={label} defaultValue={"14:30"} />
}`,DatePickerControlled:`"use client"
import { useState } from "react"
import { DatePicker } from "@/components/slat/date"

export function DatePickerControlledExample({ label = "Due" } = {}) {
  const [value, setValue] = useState("2027-01-14")
  return <DatePicker label={label} value={value} onValueChange={setValue} />
}`,DatePicker:`"use client"
import { DatePicker } from "@/components/slat/date"

export function DatePickerExample({ label = "Due" } = {}) {
  return <DatePicker label={label} defaultValue={"2027-01-14"} />
}`,Dialog:`"use client"
import { useState } from "react"
import { Stage, Dialog } from "@/components/slat/stage"
import { Button } from "@/components/slat/action"

export function DialogExample({ title = "Review proof" } = {}) {
  const [open, setOpen] = useState(false)
  const [approved, setApproved] = useState(false)
  return (
    <div style={{ height: 360 }}>
      <Stage title="Orders">
        <Button onClick={() => setOpen(true)}>Open dialog</Button>
        {approved && <p role="status">Proof approved</p>}
        <Dialog
          title={title}
          open={open}
          onOpenChange={setOpen}
          footer={
            <Button
              tone="act"
              onClick={() => {
                setApproved(!approved)
                setOpen(false)
              }}
            >
              {approved ? "Reopen proof" : "Approve proof"}
            </Button>
          }
        >
          <p>Studio poster \xB7 100 copies on cotton rag</p>
        </Dialog>
      </Stage>
    </div>
  )
}`,Direction:`"use client"
import { Direction } from "@/components/slat/show"

export function DirectionExample({ rtl = true } = {}) {
  return (
    <Direction dir={rtl ? "rtl" : "ltr"}>
      <p>\u0645\u0631\u062D\u0628\u0627 Slat</p>
    </Direction>
  )
}`,Drawer:`"use client"
import { useState } from "react"
import { Stage, Drawer } from "@/components/slat/stage"
import { Button } from "@/components/slat/action"
import { TimeInput } from "@/components/slat/date"

export function DrawerExample({ title = "Pickup time" } = {}) {
  const [open, setOpen] = useState(false)
  const [time, setTime] = useState("14:30")
  return (
    <div style={{ height: 360 }}>
      <Stage title="Orders">
        <Button onClick={() => setOpen(true)}>Open drawer</Button>
        <p>Pickup \xB7 {time}</p>
        <Drawer
          title={title}
          open={open}
          onOpenChange={setOpen}
          footer={
            <Button tone="act" onClick={() => setOpen(false)}>
              Done
            </Button>
          }
        >
          <TimeInput label="Pickup time" value={time} onValueChange={setTime} />
        </Drawer>
      </Stage>
    </div>
  )
}`,DropdownMenu:`"use client"
import { useState } from "react"
import { DropdownMenu, Button } from "@/components/slat/action"
import { CopyIcon, SendIcon, TrashIcon } from "@/components/slat/icons"

export function DropdownMenuExample({ label = "Actions" } = {}) {
  const [copies, setCopies] = useState(1)
  const [archived, archive] = useState(false)
  const [previous, remember] = useState<[number, boolean] | null>(null)
  const change = (next: number, moved: boolean) => {
    remember([copies, archived])
    setCopies(next)
    archive(moved)
  }
  return (
    <div style={{ display: "grid", gap: "var(--sl-space-2)", justifyItems: "center" }}>
      <DropdownMenu
        slide
        label={label}
        items={[
          {
            label: "Copy",
            icon: <CopyIcon />,
            hint: \`\${copies} \u2192 \${copies + 1} proofs\`,
            onSelect: () => change(copies + 1, archived),
          },
          {
            label: "Move",
            icon: <SendIcon />,
            hint: archived ? "Archive \u2192 Review" : "Review \u2192 Archive",
            disabled: !copies,
            onSelect: () => change(copies, !archived),
          },
          {
            label: "Remove",
            tone: "danger",
            icon: <TrashIcon />,
            hint: \`\${copies} \u2192 \${Math.max(0, copies - 1)} remaining\`,
            disabled: !copies,
            onSelect: () => change(copies - 1, archived),
          },
        ]}
      />
      <small role="status">
        {copies} {copies === 1 ? "proof" : "proofs"} in {archived ? "archive" : "review"}
      </small>
      {previous && (
        <Button
          tone="quiet"
          onClick={() => {
            setCopies(previous[0])
            archive(previous[1])
            remember(null)
          }}
        >
          Undo
        </Button>
      )}
    </div>
  )
}`,Empty:`"use client"
import { Empty } from "@/components/slat/show"

export function EmptyExample({ title = "No proofs yet" } = {}) {
  return <Empty title={title}>Ready for review</Empty>
}`,Field:`"use client"
import { Field, Input } from "@/components/slat/text"

export function FieldExample({ label = "Name" } = {}) {
  return (
    <Field label={label} hint="As on the label">
      <Input maxLength={30} />
    </Field>
  )
}`,HoverCard:`"use client"
import { HoverCard } from "@/components/slat/fold"
import { Item } from "@/components/slat/show"

export function HoverCardExample({ label = "Mara Hoti" } = {}) {
  return (
    <HoverCard label={label}>
      <Item title="Mara Hoti" hint="Press room" />
    </HoverCard>
  )
}`,InputControlled:`"use client"
import { useState } from "react"
import { Input } from "@/components/slat/text"

export function InputControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState("Mara")
  return (
    <Input aria-label="Name" disabled={disabled} value={value} onChange={(e) => setValue(e.target.value)} />
  )
}`,Input:`"use client"
import { Input } from "@/components/slat/text"

export function InputExample({ disabled = false } = {}) {
  return <Input aria-label="Name" disabled={disabled} defaultValue={"Mara"} />
}`,InputGroupControlled:`"use client"
import { useState } from "react"
import { InputGroup } from "@/components/slat/text"

export function InputGroupControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState("340")
  return (
    <InputGroup
      aria-label="Price"
      after="EUR"
      disabled={disabled}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}`,InputGroup:`"use client"
import { InputGroup } from "@/components/slat/text"

export function InputGroupExample({ disabled = false } = {}) {
  return <InputGroup aria-label="Price" after="EUR" disabled={disabled} defaultValue={"340"} />
}`,InputOTPControlled:`"use client"
import { useState } from "react"
import { InputOTP } from "@/components/slat/text"

export function InputOTPControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState("402")
  return <InputOTP aria-label="Code" disabled={disabled} value={value} onValueChange={setValue} />
}`,InputOTP:`"use client"
import { InputOTP } from "@/components/slat/text"

export function InputOTPExample({ disabled = false } = {}) {
  return <InputOTP aria-label="Code" disabled={disabled} defaultValue={"402"} />
}`,Item:`"use client"
import { Item, Avatar } from "@/components/slat/show"

export function ItemExample({ title = "Press Room" } = {}) {
  return <Item title={title} hint="4 jobs" before={<Avatar name="Press Room" />} />
}`,Kbd:`"use client"
import { Kbd } from "@/components/slat/show"

export function KbdExample({ text = "K" } = {}) {
  return <Kbd>{text}</Kbd>
}`,Label:`"use client"
import { useId } from "react"
import { Label, Input } from "@/components/slat/text"

export function LabelExample({ text = "Copies" } = {}) {
  const id = useId()
  return (
    <>
      <Label htmlFor={id}>{text}</Label>
      <Input id={id} />
    </>
  )
}`,Marker:`"use client"
import { Marker } from "@/components/slat/chat"

export function MarkerExample({ text = "Mara joined" } = {}) {
  return <Marker>{text}</Marker>
}`,Menubar:`"use client"
import { useState } from "react"
import { Menubar } from "@/components/slat/action"

export function MenubarExample({ label = "Actions" } = {}) {
  const [action, setAction] = useState("Ready")
  const items = ["Edit", "Archive"].map((label) => ({
    label,
    value: label,
    onSelect: () => setAction(label),
  }))
  return (
    <>
      <Menubar label={label} menus={[{ label, items }]} />
      <p role="status">{action}</p>
    </>
  )
}`,Message:`"use client"
import { Message } from "@/components/slat/chat"

export function MessageExample({ from = "Mara Hoti" } = {}) {
  return (
    <Message from={from} time="14:02">
      Hi
    </Message>
  )
}`,MessageScroller:`"use client"
import { MessageScroller, Message } from "@/components/slat/chat"

export function MessageScrollerExample({ text = "Hello" } = {}) {
  return (
    <div style={{ height: 160 }}>
      <MessageScroller label="Chat" count={1}>
        <Message from="Mara">{text}</Message>
      </MessageScroller>
    </div>
  )
}`,NativeSelectControlled:`"use client"
import { useState } from "react"
import { NativeSelect } from "@/components/slat/choice"

export function NativeSelectControlledExample({ label = "Size", disabled = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Medium")
  return (
    <NativeSelect
      aria-label={label}
      disabled={disabled}
      options={options}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}`,NativeSelect:`"use client"
import { NativeSelect } from "@/components/slat/choice"

export function NativeSelectExample({ label = "Size", disabled = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  return <NativeSelect aria-label={label} disabled={disabled} options={options} defaultValue={"Medium"} />
}`,NavigationMenu:`"use client"
import { NavigationMenu } from "@/components/slat/panels"

export function NavigationMenuExample({ text = "Home" } = {}) {
  return (
    <NavigationMenu
      label="Site"
      items={[
        { label: text, href: "#home" },
        { label: "Install", href: "#install" },
      ]}
    />
  )
}`,PaginationControlled:`"use client"
import { useState } from "react"
import { Pagination } from "@/components/slat/panels"

export function PaginationControlledExample({ pages = 9 } = {}) {
  const [value, setValue] = useState(1)
  return <Pagination pages={pages} page={value} onPageChange={setValue} />
}`,Pagination:`"use client"
import { Pagination } from "@/components/slat/panels"

export function PaginationExample({ pages = 9 } = {}) {
  return <Pagination pages={pages} defaultPage={1} />
}`,Popover:`"use client"
import { Popover } from "@/components/slat/fold"

export function PopoverExample({ label = "300 gsm" } = {}) {
  return (
    <Popover before="Paper is " label={label}>
      <p>About as thick as a postcard.</p>
    </Popover>
  )
}`,Progress:`"use client"
import { Progress } from "@/components/slat/number"

export function ProgressExample({ label = "Blue plate", value = 64, indeterminate = false } = {}) {
  return <Progress label={label} value={indeterminate ? undefined : value} />
}`,Questionnaire:`"use client"
import { useState } from "react"
import { Questionnaire } from "@/components/slat/chat"

export function QuestionnaireExample({ text = "Format?" } = {}) {
  const [answer, setAnswer] = useState("")
  return (
    <>
      <Questionnaire
        questions={[
          { id: "a", ask: text, options: ["Book", "Poster"].map((label) => ({ label, value: label })) },
        ]}
        onDone={(v) => setAnswer(v.a ?? "")}
      />
      <p role="status">{answer}</p>
    </>
  )
}`,RadioGroupControlled:`"use client"
import { useState } from "react"
import { RadioGroup } from "@/components/slat/choice"

export function RadioGroupControlledExample({ label = "Size", disabled = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Medium")
  return (
    <RadioGroup
      label={label}
      disabled={disabled}
      options={options}
      value={value}
      onValueChange={setValue}
    />
  )
}`,RadioGroup:`"use client"
import { RadioGroup } from "@/components/slat/choice"

export function RadioGroupExample({ label = "Size", disabled = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  return <RadioGroup label={label} disabled={disabled} options={options} defaultValue={"Medium"} />
}`,Resizable:`"use client"
import { Resizable } from "@/components/slat/stage"

export function ResizableExample({ text = "Files" } = {}) {
  return (
    <div style={{ height: 180 }}>
      <Resizable label="Panes" start={text} end="Preview" />
    </div>
  )
}`,ScrollArea:`"use client"
import { ScrollArea } from "@/components/slat/show"

export function ScrollAreaExample({ text = "Pass" } = {}) {
  return (
    <ScrollArea label="Notes" style={{ height: 120 }}>
      {Array.from({ length: 12 }, (_, i) => (
        <p key={i}>
          {text} {i + 1}
        </p>
      ))}
    </ScrollArea>
  )
}`,SelectControlled:`"use client"
import { useState } from "react"
import { Select } from "@/components/slat/choice"

export function SelectControlledExample({ label = "Size", disabled = false, soft = false, fill = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Medium")
  return (
    <Select
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      value={value}
      onValueChange={setValue}
    />
  )
}`,Select:`"use client"
import { Select } from "@/components/slat/choice"

export function SelectExample({ label = "Size", disabled = false, soft = false, fill = false } = {}) {
  const options = ["Small", "Medium", "Large"].map((label) => ({ value: label, label }))
  return (
    <Select
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      defaultValue={"Medium"}
    />
  )
}`,Separator:`"use client"
import { Separator } from "@/components/slat/show"

export function SeparatorExample({ text = "Below" } = {}) {
  return (
    <div>
      Above
      <Separator />
      {text}
    </div>
  )
}`,Sheet:`"use client"
import { useState } from "react"
import { Stage, Sheet } from "@/components/slat/stage"
import { Button } from "@/components/slat/action"
import { RadioGroup } from "@/components/slat/choice"

export function SheetExample({ title = "Paper stock" } = {}) {
  const [open, setOpen] = useState(false)
  const [paper, setPaper] = useState("Cotton")
  return (
    <div style={{ height: 360 }}>
      <Stage title="Orders">
        <Button onClick={() => setOpen(true)}>Open sheet</Button>
        <p>Stock \xB7 {paper}</p>
        <Sheet
          title={title}
          open={open}
          onOpenChange={setOpen}
          footer={
            <Button tone="act" onClick={() => setOpen(false)}>
              Done
            </Button>
          }
        >
          <RadioGroup
            label="Paper stock"
            value={paper}
            onValueChange={setPaper}
            options={["Cotton", "Card", "Kraft"].map((value) => ({ value, label: value }))}
          />
        </Sheet>
      </Stage>
    </div>
  )
}`,Sidebar:`"use client"
import { Sidebar } from "@/components/slat/stage"

export function SidebarExample({ text = "Home" } = {}) {
  return (
    <div style={{ height: 260 }}>
      <Sidebar label="Main" groups={[{ items: [{ label: text, href: "#home" }] }]} />
    </div>
  )
}`,Skeleton:`"use client"
import { Skeleton } from "@/components/slat/show"

export function SkeletonExample({ width = "60%" } = {}) {
  return <Skeleton width={width} />
}`,SliderControlled:`"use client"
import { useState } from "react"
import { Slider } from "@/components/slat/number"

export function SliderControlledExample({ disabled = false, typed = false } = {}) {
  const [value, setValue] = useState(150)
  return (
    <Slider
      label="Copies"
      max={500}
      step={10}
      disabled={disabled}
      typed={typed}
      value={value}
      onValueChange={setValue}
    />
  )
}`,Slider:`"use client"
import { Slider } from "@/components/slat/number"

export function SliderExample({ disabled = false, typed = false } = {}) {
  return <Slider label="Copies" max={500} step={10} disabled={disabled} typed={typed} defaultValue={150} />
}`,Spinner:`"use client"
import { Spinner } from "@/components/slat/show"

export function SpinnerExample({ label = "Loading" } = {}) {
  return <Spinner label={label} />
}`,SwitchControlled:`"use client"
import { useState } from "react"
import { Switch } from "@/components/slat/choice"

export function SwitchControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState(false)
  return (
    <Switch
      label="Finish"
      off="Matte"
      on="Gloss"
      disabled={disabled}
      checked={value}
      onCheckedChange={setValue}
    />
  )
}`,Switch:`"use client"
import { Switch } from "@/components/slat/choice"

export function SwitchExample({ disabled = false } = {}) {
  return <Switch label="Finish" off="Matte" on="Gloss" disabled={disabled} defaultChecked={false} />
}`,Table:`"use client"
import { Table } from "@/components/slat/table"

export function TableExample({ text = "Cotton" } = {}) {
  return (
    <Table aria-label="Papers">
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
    </Table>
  )
}`,TabsControlled:`"use client"
import { useState } from "react"
import { Tabs } from "@/components/slat/panels"

export function TabsControlledExample({ label = "Order" } = {}) {
  const [value, setValue] = useState("p")
  return (
    <Tabs
      label={label}
      tabs={[
        { value: "p", label: "Proof", content: "Second pass" },
        { value: "d", label: "Delivery", content: "Tomorrow" },
      ]}
      value={value}
      onValueChange={setValue}
    />
  )
}`,Tabs:`"use client"
import { Tabs } from "@/components/slat/panels"

export function TabsExample({ label = "Order" } = {}) {
  return (
    <Tabs
      label={label}
      tabs={[
        { value: "p", label: "Proof", content: "Second pass" },
        { value: "d", label: "Delivery", content: "Tomorrow" },
      ]}
      defaultValue={"p"}
    />
  )
}`,TextareaControlled:`"use client"
import { useState } from "react"
import { Textarea } from "@/components/slat/text"

export function TextareaControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState("Leave at reception")
  return (
    <Textarea
      aria-label="Notes"
      disabled={disabled}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}`,Textarea:`"use client"
import { Textarea } from "@/components/slat/text"

export function TextareaExample({ disabled = false } = {}) {
  return <Textarea aria-label="Notes" disabled={disabled} defaultValue={"Leave at reception"} />
}`,Toast:`"use client"
import { Button } from "@/components/slat/action"
import { report } from "@/components/slat/report"

export function ToastExample({ text = "Proof archived" } = {}) {
  return (
    <>
      <Button onClick={() => report(text)}>Notify</Button>
    </>
  )
}`,ToggleControlled:`"use client"
import { useState } from "react"
import { Toggle } from "@/components/slat/action"

export function ToggleControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState(true)
  return (
    <Toggle disabled={disabled} pressed={value} onPressedChange={setValue}>
      Show grid
    </Toggle>
  )
}`,Toggle:`"use client"
import { Toggle } from "@/components/slat/action"

export function ToggleExample({ disabled = false } = {}) {
  return (
    <Toggle disabled={disabled} defaultPressed={true}>
      Show grid
    </Toggle>
  )
}`,ToggleGroupControlled:`"use client"
import { useState } from "react"
import { ToggleGroup } from "@/components/slat/choice"

export function ToggleGroupControlledExample({
  label = "Paper",
  disabled = false,
  soft = false,
  fill = false,
} = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState(["Cotton", "Kraft"])
  return (
    <ToggleGroup
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      value={value}
      onValueChange={setValue}
    />
  )
}`,ToggleGroup:`"use client"
import { ToggleGroup } from "@/components/slat/choice"

export function ToggleGroupExample({ label = "Paper", disabled = false, soft = false, fill = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return (
    <ToggleGroup
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      defaultValue={["Cotton", "Kraft"]}
    />
  )
}`,Tooltip:`"use client"
import { Tooltip } from "@/components/slat/fold"

export function TooltipExample({ text = "Grams per square metre" } = {}) {
  return <Tooltip text={text}>300 gsm</Tooltip>
}`,Trace:`"use client"
import { Trace } from "@/components/slat/chat"

export function TraceExample({ text = "Preflight" } = {}) {
  return <Trace label="Job" steps={[{ id: "a", label: text, start: 0, ms: 200, detail: "Completed" }]} />
}`,Typography:`"use client"
import { Typography } from "@/components/slat/show"

export function TypographyExample({ text = "Title" } = {}) {
  return (
    <Typography>
      <h3>{text}</h3>
      <p>Text</p>
    </Typography>
  )
}`,Form:`"use client"
import { useState } from "react"
import { Form, FormField } from "@/components/slat/form"
import { Input } from "@/components/slat/text"

export function FormExample({ submit = "Sign up" } = {}) {
  const [mail, setMail] = useState("")
  return (
    <Form label="Signup" submit={submit} onSubmit={() => "Saved"}>
      <FormField
        name="mail"
        label="Email"
        value={mail}
        check={(v) => (v.includes("@") ? undefined : "Add an @")}
      >
        <Input value={mail} onChange={(e) => setMail(e.target.value)} />
      </FormField>
    </Form>
  )
}`,MultiSelectControlled:`"use client"
import { useState } from "react"
import { MultiSelect } from "@/components/slat/choice"

export function MultiSelectControlledExample({
  label = "Paper",
  disabled = false,
  soft = false,
  fill = false,
} = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState(["Cotton", "Kraft"])
  return (
    <MultiSelect
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      value={value}
      onValueChange={setValue}
    />
  )
}`,MultiSelect:`"use client"
import { MultiSelect } from "@/components/slat/choice"

export function MultiSelectExample({ label = "Paper", disabled = false, soft = false, fill = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return (
    <MultiSelect
      label={label}
      disabled={disabled}
      options={options}
      soft={soft}
      fill={fill}
      defaultValue={["Cotton", "Kraft"]}
    />
  )
}`,MultiComboboxControlled:`"use client"
import { useState } from "react"
import { MultiCombobox } from "@/components/slat/choice"

export function MultiComboboxControlledExample({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState(["Cotton", "Kraft"])
  return (
    <MultiCombobox
      label={label}
      disabled={disabled}
      options={options}
      value={value}
      onValueChange={setValue}
    />
  )
}`,MultiCombobox:`"use client"
import { MultiCombobox } from "@/components/slat/choice"

export function MultiComboboxExample({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return (
    <MultiCombobox label={label} disabled={disabled} options={options} defaultValue={["Cotton", "Kraft"]} />
  )
}`,DateRangeControlled:`"use client"
import { useState } from "react"
import { DateRange } from "@/components/slat/date"

export function DateRangeControlledExample({ fold = false } = {}) {
  const [value, setValue] = useState({ from: "2027-01-14", to: "2027-01-19" })
  return <DateRange label="Dates" fold={fold} value={value} onValueChange={setValue} />
}`,DateRange:`"use client"
import { DateRange } from "@/components/slat/date"

export function DateRangeExample({ fold = false } = {}) {
  return <DateRange label="Dates" fold={fold} defaultValue={{ from: "2027-01-14", to: "2027-01-19" }} />
}`,PickerControlled:`"use client"
import { useState } from "react"
import { Picker } from "@/components/slat/choice"

export function PickerControlledExample({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  const [value, setValue] = useState("Kraft")
  return (
    <Picker label={label} disabled={disabled} options={options} value={value} onValueChange={setValue} />
  )
}`,Picker:`"use client"
import { Picker } from "@/components/slat/choice"

export function PickerExample({ label = "Paper", disabled = false } = {}) {
  const options = ["Cotton", "Kraft", "Tracing"].map((label) => ({ value: label, label }))
  return <Picker label={label} disabled={disabled} options={options} defaultValue={"Kraft"} />
}`,Sentence:`"use client"
import { useState } from "react"
import { Sentence, Blank } from "@/components/slat/sentence"

export function SentenceExample({ label = "Order" } = {}) {
  const [paper, setPaper] = useState<string>()
  return (
    <Sentence label={label}>
      Print on
      <Blank
        label="Paper"
        placeholder="which paper"
        value={paper}
        onValueChange={setPaper}
        options={["Kraft", "Cotton"].map((label) => ({ label, value: label }))}
      />
    </Sentence>
  )
}`,TapeControlled:`"use client"
import { useState } from "react"
import { Tape } from "@/components/slat/number"

export function TapeControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState(40)
  return <Tape label="Copies" max={120} disabled={disabled} value={value} onValueChange={setValue} />
}`,Tape:`"use client"
import { Tape } from "@/components/slat/number"

export function TapeExample({ disabled = false } = {}) {
  return <Tape label="Copies" max={120} disabled={disabled} defaultValue={40} />
}`,Surface:`"use client"
import { Surface } from "@/components/slat/primitives"

export function SurfaceExample({ raised = true } = {}) {
  return <Surface raised={raised}>A sheet of cotton paper</Surface>
}`,Stack:`"use client"
import { Stack } from "@/components/slat/primitives"

export function StackExample({ text = "Studio proof" } = {}) {
  return (
    <Stack gap="md">
      <strong>{text}</strong>
      <span>Second pass</span>
    </Stack>
  )
}`,Inline:`"use client"
import { Inline } from "@/components/slat/primitives"
import { Badge } from "@/components/slat/show"

export function InlineExample({ text = "Studio proof" } = {}) {
  return (
    <Inline>
      <strong>{text}</strong>
      <Badge>New</Badge>
    </Inline>
  )
}`,CollectionControlled:`"use client"
import { useState } from "react"
import { Collection } from "@/components/slat/primitives"

export function CollectionControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState("Solo")
  return (
    <Collection
      label="Plan"
      disabled={disabled}
      value={value}
      onValueChange={setValue}
      options={["Solo", "Team", "Studio"].map((label) => ({ label, value: label }))}
    />
  )
}`,Collection:`"use client"
import { Collection } from "@/components/slat/primitives"

export function CollectionExample({ disabled = false } = {}) {
  return (
    <Collection
      label="Plan"
      disabled={disabled}
      defaultValue="Solo"
      options={["Solo", "Team", "Studio"].map((label) => ({ label, value: label }))}
    />
  )
}`,ClusterControlled:`"use client"
import { useState } from "react"
import { Cluster } from "@/components/slat/primitives"

export function ClusterControlledExample({ disabled = false } = {}) {
  const [value, setValue] = useState(["Cyan", "Gold"])
  return (
    <Cluster
      label="Inks"
      selection="multiple"
      disabled={disabled}
      value={value}
      onValueChange={setValue}
      options={["Cyan", "Gold", "Black"].map((label) => ({ label, value: label }))}
    />
  )
}`,Cluster:`"use client"
import { Cluster } from "@/components/slat/primitives"

export function ClusterExample({ disabled = false } = {}) {
  return (
    <Cluster
      label="Inks"
      selection="multiple"
      disabled={disabled}
      defaultValue={["Cyan", "Gold"]}
      options={["Cyan", "Gold", "Black"].map((label) => ({ label, value: label }))}
    />
  )
}`,Pressable:`"use client"
import { useState } from "react"
import { Pressable } from "@/components/slat/primitives"

export function PressableExample({ disabled = false } = {}) {
  const [count, setCount] = useState(0)
  return (
    <Pressable disabled={disabled} onClick={() => setCount(count + 1)}>
      Prints \xB7 {count}
    </Pressable>
  )
}`,Reveal:`"use client"
import { useState } from "react"
import { Button } from "@/components/slat/action"
import { Reveal } from "@/components/slat/primitives"

export function RevealExample({ text = "Delivery on Friday" } = {}) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <Button aria-expanded={open} onClick={() => setOpen(!open)}>
        Details
      </Button>
      <Reveal open={open}>{text}</Reveal>
    </div>
  )
}`,VisuallyHidden:`"use client"
import { useState } from "react"
import { Button } from "@/components/slat/action"
import { VisuallyHidden } from "@/components/slat/primitives"

export function VisuallyHiddenExample({ text = "Add another proof" } = {}) {
  const [count, setCount] = useState(0)
  return (
    <Button onClick={() => setCount(count + 1)}>
      + {count}
      <VisuallyHidden>{text}</VisuallyHidden>
    </Button>
  )
}`,Fuse:`"use client"
import { useState } from "react"
import { Fuse } from "@/components/slat/motion"

export function FuseExample({ one = false } = {}) {
  const [active, setActive] = useState(0)
  return (
    <div style={{ display: "flex", position: "relative", gap: 6 }}>
      <Fuse one={one} at={active} />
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
}`,Joined:`"use client"
import { useRef, useState } from "react"
import { Button } from "@/components/slat/action"
import { Joined } from "@/components/slat/join"

export function JoinedExample({ label = "Paper" } = {}) {
  const anchor = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button ref={anchor} aria-expanded={open} onClick={() => setOpen(!open)}>
        {label}
      </Button>
      <Joined
        role="dialog"
        label={label}
        anchor={anchor}
        copy={label}
        focus
        open={open}
        onClose={() => setOpen(false)}
      >
        <Button onClick={() => setOpen(false)}>Use cotton</Button>
      </Joined>
    </>
  )
}`,Morph:`"use client"
import { useState } from "react"
import { useMorph } from "@/components/slat/motion"
import { Button } from "@/components/slat/action"

export function MorphExample({ text = "Print another copy" } = {}) {
  const [long, setLong] = useState(false)
  const ref = useMorph<HTMLButtonElement>(long)
  return (
    <Button ref={ref} onClick={() => setLong(!long)}>
      {long ? text : "Print"}
    </Button>
  )
}`,Glide:`"use client"
import { useState } from "react"
import { useGlide } from "@/components/slat/motion"
import { Stack } from "@/components/slat/primitives"
import { Button } from "@/components/slat/action"

export function GlideExample({ text = "Reverse" } = {}) {
  const [reverse, setReverse] = useState(false)
  const ref = useGlide<HTMLDivElement>(reverse)
  return (
    <Stack>
      <div ref={ref} style={{ display: "flex", gap: 12 }}>
        {(reverse ? ["C", "B", "A"] : ["A", "B", "C"]).map((id) => (
          <span key={id} data-key={id}>
            {id}
          </span>
        ))}
      </div>
      <Button onClick={() => setReverse(!reverse)}>{text}</Button>
    </Stack>
  )
}`,ProofCompare:`"use client"
import { ProofCompare } from "@/components/slat/review"

export function ProofCompareExample({ disabled = false, position = 50 } = {}) {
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
    <ProofCompare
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
}`,RevisionField:`"use client"
import { RevisionField } from "@/components/slat/review"

export function RevisionFieldExample({ disabled = false, title = "Midnight in June" } = {}) {
  return <RevisionField label="Edition title" key={title} initialValue={title} disabled={disabled} />
}`,Allocation:`"use client"
import { Allocation } from "@/components/slat/review"

export function AllocationExample({ disabled = false, lockBooks = false } = {}) {
  return (
    <Allocation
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
}`,Wipe:`"use client"
import { Wipe } from "@/components/slat/review"

export function WipeExample({ position = 40 } = {}) {
  return (
    <Wipe
      left={<div style={{ height: 96, background: "var(--sl-act)" }} />}
      right={<div style={{ height: 96, background: "var(--sl-body)" }} />}
      position={position}
    />
  )
}`,Checkpoint:`"use client"
import { useCheckpoint } from "@/components/slat/review"
import { Stack, Inline } from "@/components/slat/primitives"
import { Input } from "@/components/slat/text"
import { Button } from "@/components/slat/action"

export function CheckpointExample({ label = "Title" } = {}) {
  const draft = useCheckpoint("Untitled")
  return (
    <Stack>
      <Input aria-label={label} value={draft.draft} onChange={(e) => draft.edit(e.target.value)} />
      <Inline>
        <Button disabled={!draft.dirty} onClick={draft.commit}>
          Apply
        </Button>
        <Button disabled={!draft.dirty} onClick={draft.discard}>
          Discard
        </Button>
        <Button disabled={!draft.canUndo} onClick={draft.undo}>
          Undo
        </Button>
      </Inline>
      <output>Saved \xB7 {draft.saved}</output>
    </Stack>
  )
}`,Rebalance:`"use client"
import { rebalance } from "@/components/slat/review"
import { Stack } from "@/components/slat/primitives"
import { Progress } from "@/components/slat/number"

export function RebalanceExample({ amount = 40 } = {}) {
  const shares = rebalance(
    [
      { id: "a", label: "A", amount: 50 },
      { id: "b", label: "B", amount: 30 },
      { id: "c", label: "C", amount: 20 },
    ],
    "a",
    amount,
  )
  return (
    <Stack>
      {shares.map((item) => (
        <Progress key={item.id} label={item.label} value={item.amount} />
      ))}
    </Stack>
  )
}`,Arrange:`"use client"
import { Arrange } from "@/components/slat/arrange"

export function ArrangeExample({ numbered = true } = {}) {
  return (
    <Arrange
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
}`,Board:`"use client"
import { useState } from "react"
import { Board } from "@/components/slat/arrange"

export function BoardExample({ addLabel = "New job" } = {}) {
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
    <Board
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
}`,Tree:`"use client"
import { Tree } from "@/components/slat/arrange"
import { GridIcon, PrinterIcon, FileIcon, CalendarIcon, TrayIcon } from "@/components/slat/icons"

export function TreeExample({ label = "Pages" } = {}) {
  return (
    <Tree
      label={label}
      defaultValue="spring"
      defaultOpen={["studio", "jobs"]}
      items={[
        {
          id: "studio",
          label: "Studio",
          icon: <GridIcon size={16} />,
          children: [
            {
              id: "jobs",
              label: "Jobs",
              icon: <PrinterIcon size={16} />,
              children: [
                { id: "spring", label: "Spring catalog", icon: <FileIcon size={16} /> },
                { id: "zine", label: "Zine, issue 4", icon: <FileIcon size={16} /> },
              ],
            },
            { id: "calendar", label: "Press calendar", icon: <CalendarIcon size={16} /> },
          ],
        },
        {
          id: "archive",
          label: "Archive",
          icon: <TrayIcon size={16} />,
          children: [{ id: "old", label: "Proofs, 2026", icon: <FileIcon size={16} /> }],
        },
      ]}
    />
  )
}`,Foresight:`"use client"
import { useState } from "react"
import { Foresight, Outcome, Preview } from "@/components/slat/foresee"
import { Stack, Inline } from "@/components/slat/primitives"
import { Button } from "@/components/slat/action"

export function ForesightExample({ batch = 3 } = {}) {
  const [waiting, setWaiting] = useState(12)
  const [shipped, setShipped] = useState(48)
  const n = Math.min(batch, waiting)
  return (
    <Foresight>
      <Stack>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <Outcome id="waiting" label="Waiting" value={waiting} good="down" />
          <Outcome id="shipped" label="Shipped" value={shipped} />
        </div>
        <Inline>
          <Preview changes={{ waiting: -n, shipped: n }}>
            <Button
              tone="act"
              disabled={!n}
              onClick={() => {
                setWaiting(waiting - n)
                setShipped(shipped + n)
              }}
            >
              Ship {n}
            </Button>
          </Preview>
          <Preview changes={{ waiting: 5 }}>
            <Button onClick={() => setWaiting(waiting + 5)}>Import 5</Button>
          </Preview>
        </Inline>
      </Stack>
    </Foresight>
  )
}`,Estimate:`"use client"
import { Estimate } from "@/components/slat/foresee"

export function EstimateExample({ label = "Time to print", disabled = false } = {}) {
  return (
    <Estimate
      label={label}
      disabled={disabled}
      max={30}
      defaultValue={{ low: 6, likely: 10, high: 19 }}
      format={(n) => n + (n === 1 ? " day" : " days")}
    />
  )
}`,Tradeoff:`"use client"
import { Tradeoff } from "@/components/slat/foresee"

export function TradeoffExample({ label = "What matters for this run", disabled = false } = {}) {
  return (
    <Tradeoff
      label={label}
      disabled={disabled}
      names={["Quality", "Speed", "Cost"]}
      defaultValue={[50, 20, 30]}
    />
  )
}`,Gist:`"use client"
import { Gist } from "@/components/slat/foresee"

export function GistExample({ start = 0 } = {}) {
  return (
    <Gist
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
          text: "Press 2 stopped at 02:40 when the lower ink roller cracked. The night crew shut it down safely and nothing on the bed was lost. A new roller arrives on Wednesday, and fitting it takes half a day.\\n\\nThe gallery poster and the zine moved to press 1, which has room until Friday. Both still ship on time. The autumn catalog needs the wider bed, so it waits for press 2 and will be two days late. The customer knows and has agreed to the new date.",
        },
      ]}
    />
  )
}`,Rewind:`"use client"
import { useState } from "react"
import { Rewind } from "@/components/slat/foresee"

export function RewindExample({ label = "Poster title" } = {}) {
  const [moments, setMoments] = useState([
    { id: "1", value: "Night Market", when: "Monday 09:12", who: "Mara", note: "First draft" },
    { id: "2", value: "Night Market, June", when: "Monday 15:40", who: "Idris", note: "Added the month" },
    { id: "3", value: "Midnight Market", when: "Tuesday 11:05", who: "Mara", note: "Shorter" },
    { id: "4", value: "Midnight in June", when: "Today 08:30", who: "Idris", note: "Final wording" },
  ])
  return (
    <Rewind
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
    </Rewind>
  )
}`,Carry:`"use client"
import { useState } from "react"
import { useCarry } from "@/components/slat/arrange"
import { Surface } from "@/components/slat/primitives"
import { Button } from "@/components/slat/action"

export function CarryExample({ addLabel = "Cotton rag" } = {}) {
  const [lists, setLists] = useState([[addLabel, "Kraft"], ["Tracing"]])
  const c = useCarry<HTMLDivElement>({ lists, onMove: setLists, name: (id) => id })
  return (
    <div ref={c.root} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {c.lists.map((ids, i) => (
        <Surface key={i} radius="sm" padding="sm">
          <div {...c.list(i)} style={{ position: "relative", display: "grid", gap: 6, minHeight: 90 }}>
            {ids.map((id) => (
              <div key={id} {...c.item(id)}>
                <Button {...c.handle(id)} style={{ width: "100%", touchAction: "none" }}>
                  {id}
                </Button>
              </div>
            ))}
          </div>
        </Surface>
      ))}
      {c.status}
    </div>
  )
}`},patterns:{CreateAccount:`"use client"
import { useState } from "react"
import { Alert } from "@/components/slat/show"
import { Form, FormField } from "@/components/slat/form"
import { Input } from "@/components/slat/text"

export function CreateAccount() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [account, setAccount] = useState("")
  return account ? (
    <Alert title={"Welcome, " + account}>Your demo profile is ready.</Alert>
  ) : (
    <Form label="Create account" submit="Create demo profile" onSubmit={() => setAccount(name)}>
      <FormField label="Name" name="name" value={name}>
        <Input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </FormField>
      <FormField
        label="Email"
        name="email"
        value={email}
        check={(v) => (/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(v) ? undefined : "Enter a valid email")}
      >
        <Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </FormField>
    </Form>
  )
}`,Onboarding:`"use client"
import { useState } from "react"
import { Stack, Inline } from "@/components/slat/primitives"
import { Progress } from "@/components/slat/number"
import { Field, Input } from "@/components/slat/text"
import { Switch } from "@/components/slat/choice"
import { Alert } from "@/components/slat/show"
import { Button } from "@/components/slat/action"

export function Onboarding() {
  const [step, setStep] = useState(0)
  const [name, setName] = useState("")
  const [proof, setProof] = useState(true)
  return (
    <Stack>
      <Progress label="Setup" value={step + 1} max={3} />
      {step === 0 ? (
        <Field label="Studio">
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
      ) : step === 1 ? (
        <Switch
          label="Proofs"
          checked={proof}
          onCheckedChange={setProof}
          off="Skip proofs"
          on="Email proofs"
        />
      ) : (
        <Alert title={name}>{proof ? "Email proofs" : "Skip proofs"}</Alert>
      )}
      <Inline>
        {step > 0 && <Button onClick={() => setStep(step - 1)}>Back</Button>}
        {step < 2 && (
          <Button disabled={!name.trim()} onClick={() => setStep(step + 1)}>
            Continue
          </Button>
        )}
      </Inline>
    </Stack>
  )
}`,InlineEditing:`"use client"
import { useState } from "react"
import { Inline } from "@/components/slat/primitives"
import { Button } from "@/components/slat/action"
import { Input } from "@/components/slat/text"

export function InlineEditing() {
  const [name, setName] = useState("Studio poster")
  const [draft, setDraft] = useState<string>()
  return draft === undefined ? (
    <Inline>
      <strong>{name}</strong>
      <Button onClick={() => setDraft(name)}>Rename</Button>
    </Inline>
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
      <Inline>
        <Input
          aria-label="Order name"
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setDraft(undefined)
          }}
        />
        <Button type="submit">Save</Button>
        <Button onClick={() => setDraft(undefined)}>Cancel</Button>
      </Inline>
    </form>
  )
}`,ConditionalFields:`"use client"
import { useState } from "react"
import { Stack, Reveal } from "@/components/slat/primitives"
import { Checkbox } from "@/components/slat/choice"
import { Field, Textarea } from "@/components/slat/text"

export function ConditionalFields() {
  const [deliver, setDeliver] = useState(false)
  return (
    <Stack>
      <Checkbox checked={deliver} onChange={(e) => setDeliver(e.target.checked)}>
        Send by courier
      </Checkbox>
      <Reveal open={deliver}>
        <Field label="Delivery instructions">
          <Textarea disabled={!deliver} />
        </Field>
      </Reveal>
    </Stack>
  )
}`,Autosave:`"use client"
import { useState, useEffect } from "react"
import { Stack } from "@/components/slat/primitives"
import { Field, Input } from "@/components/slat/text"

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
    if (status !== "Saving\u2026") return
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
    <Stack>
      <Field label="Studio name">
        <Input
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setStatus("Saving\u2026")
          }}
        />
      </Field>
      <small role="status">{status}</small>
    </Stack>
  )
}`,Address:`"use client"
import { useState } from "react"
import { Stack } from "@/components/slat/primitives"
import { Form, FormField } from "@/components/slat/form"
import { Input } from "@/components/slat/text"

export function Address() {
  const [address, setAddress] = useState({ street: "", city: "", postal: "" })
  const [saved, setSaved] = useState("")
  return (
    <Stack>
      <Form
        label="Shipping address"
        submit="Preview label"
        onSubmit={() => setSaved(Object.values(address).join(", "))}
      >
        {(["street", "city", "postal"] as const).map((key, i) => (
          <FormField
            key={key}
            name={key}
            label={["Street", "City", "Postal code"][i]!}
            value={address[key]}
          >
            <Input
              autoComplete={["address-line1", "address-level2", "postal-code"][i]}
              value={address[key]}
              onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
            />
          </FormField>
        ))}
      </Form>
      <output>{saved}</output>
    </Stack>
  )
}`,FilterBuilder:`"use client"
import { useState } from "react"
import { Stack } from "@/components/slat/primitives"
import { MultiSelect } from "@/components/slat/choice"
import { Slider } from "@/components/slat/number"

export function FilterBuilder() {
  const [inks, setInks] = useState<string[]>([])
  const [min, setMin] = useState(0)
  const jobs = [
    { ink: "Blue", copies: 40 },
    { ink: "Gold", copies: 100 },
    { ink: "Black", copies: 80 },
  ]
  return (
    <Stack>
      <MultiSelect
        label="Ink"
        options={jobs.map(({ ink }) => ({ label: ink, value: ink }))}
        value={inks}
        onValueChange={setInks}
      />
      <Slider label="Minimum copies" value={min} onValueChange={setMin} max={100} typed />
      <output>
        {jobs.filter((j) => j.copies >= min && (!inks.length || inks.includes(j.ink))).length} orders
      </output>
    </Stack>
  )
}`,CommandCenter:`"use client"
import { useState } from "react"
import { Stack } from "@/components/slat/primitives"
import { Command } from "@/components/slat/choice"

export function CommandCenter() {
  const [page, setPage] = useState("Orders")
  return (
    <Stack>
      <Command
        label="Go to"
        items={["Orders", "Papers", "Invoices"].map((label) => ({
          value: label,
          label,
          onSelect: () => setPage(label),
        }))}
      />
      <output>Current page \xB7 {page}</output>
    </Stack>
  )
}`,BulkActions:`"use client"
import { useState } from "react"
import { Stack, Cluster, Inline } from "@/components/slat/primitives"
import { Empty } from "@/components/slat/show"
import { Button } from "@/components/slat/action"

export function BulkActions() {
  const [jobs, setJobs] = useState(["Poster", "Card", "Menu"])
  const [picked, setPicked] = useState<string[]>([])
  return (
    <Stack>
      {jobs.length ? (
        <Cluster
          label="Jobs"
          selection="multiple"
          options={jobs.map((label) => ({ value: label, label }))}
          value={picked}
          onValueChange={setPicked}
        />
      ) : (
        <Empty title="All archived" />
      )}
      <Inline>
        <Button
          disabled={!picked.length}
          onClick={() => {
            setJobs(jobs.filter((j) => !picked.includes(j)))
            setPicked([])
          }}
        >
          Archive {picked.length}
        </Button>
        <Button
          onClick={() => {
            setJobs(["Poster", "Card", "Menu"])
            setPicked([])
          }}
        >
          Reset
        </Button>
      </Inline>
    </Stack>
  )
}`,Notifications:`"use client"
import { useState } from "react"
import { Stack } from "@/components/slat/primitives"
import { Badge, Item, Empty } from "@/components/slat/show"
import { Button } from "@/components/slat/action"

export function Notifications() {
  const [unread, setUnread] = useState(["Proof approved", "Courier arrived"])
  return (
    <Stack>
      <Badge>{unread.length} unread</Badge>
      {unread.map((title) => (
        <Item
          key={title}
          title={title}
          after={
            <Button
              aria-label={"Mark read " + title}
              onClick={() => setUnread(unread.filter((t) => t !== title))}
            >
              Read
            </Button>
          }
        />
      ))}
      {!unread.length && <Empty title="All caught up" />}
    </Stack>
  )
}`,EditableTable:`"use client"
import { useState } from "react"
import { Table } from "@/components/slat/table"
import { Input } from "@/components/slat/text"

export function EditableTable() {
  const [rows, setRows] = useState([
    { name: "Poster", count: "100" },
    { name: "Menu", count: "40" },
  ])
  return (
    <Table aria-label="Print queue">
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
              <Input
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
    </Table>
  )
}`,MasterDetail:`"use client"
import { DataTable } from "@/components/slat/table"

export function MasterDetail() {
  return (
    <DataTable
      label="Orders"
      height={240}
      minWidth={240}
      rows={[
        { title: "Poster", paper: "Cotton" },
        { title: "Menu", paper: "Card" },
      ]}
      columns={[{ key: "title", header: "Job", cell: (r) => r.title }]}
      rowKey={(r) => r.title}
      detail={(r) => <p>Stock \xB7 {r.paper}</p>}
    />
  )
}`,Conversation:`"use client"
import { useState } from "react"
import { Stack } from "@/components/slat/primitives"
import { Questionnaire } from "@/components/slat/chat"

export function Conversation() {
  const [summary, setSummary] = useState("")
  return (
    <Stack>
      <Questionnaire
        questions={[
          ["Book", "Poster"],
          ["Pickup", "Courier"],
        ].map((choices, i) => ({
          id: String(i),
          ask: i ? "Delivery?" : "Format?",
          options: choices.map((label) => ({ value: label, label })),
        }))}
        onDone={(v) => setSummary(Object.values(v).join(" \xB7 "))}
      />
      <output>{summary}</output>
    </Stack>
  )
}`,ToolResponse:`"use client"
import { useState } from "react"
import { type TraceStep, Message, Trace } from "@/components/slat/chat"
import { Stack } from "@/components/slat/primitives"
import { Button } from "@/components/slat/action"

export function ToolResponse() {
  const [steps, setSteps] = useState<TraceStep[]>([])
  return (
    <Stack>
      <Message from="You">Check stock for 100 posters.</Message>
      <Button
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
      </Button>
      {steps.length > 0 && (
        <>
          <Trace label="Tools" steps={steps} />
          <Message from="Assistant">There are enough sheets for 100 posters.</Message>
        </>
      )}
    </Stack>
  )
}`,Streaming:`"use client"
import { useState, useEffect } from "react"
import { Stack } from "@/components/slat/primitives"
import { Button } from "@/components/slat/action"
import { Progress } from "@/components/slat/number"

export function Streaming() {
  const [count, setCount] = useState(0)
  const words = "Your proof is ready for review in the studio.".split(" ")
  useEffect(() => {
    if (!count || count >= words.length) return
    const timer = setTimeout(() => setCount(count + 1), 180)
    return () => clearTimeout(timer)
  }, [count, words.length])
  return (
    <Stack>
      <Button onClick={() => setCount(1)}>Stream sample</Button>
      <Progress label="Response" value={count} max={words.length} />
      <output>{words.slice(0, count).join(" ")}</output>
    </Stack>
  )
}`,UndoAction:`"use client"
import { useState } from "react"
import { Item } from "@/components/slat/show"
import { Button } from "@/components/slat/action"

export function UndoAction() {
  const [archived, setArchived] = useState(false)
  return archived ? (
    <Item title="Proof archived" after={<Button onClick={() => setArchived(false)}>Undo</Button>} />
  ) : (
    <Item title="Studio proof" after={<Button onClick={() => setArchived(true)}>Archive</Button>} />
  )
}`,ContextualEditing:`"use client"
import { useState } from "react"
import { Sentence, Blank } from "@/components/slat/sentence"

export function ContextualEditing() {
  const [stock, setStock] = useState("Cotton")
  return (
    <Sentence label="Paper choice">
      Print 100 copies on{" "}
      <Blank
        label="Stock"
        placeholder="paper"
        options={["Cotton", "Kraft", "Card"].map((label) => ({ value: label, label }))}
        value={stock}
        onValueChange={setStock}
      />
      .
    </Sentence>
  )
}`,SelectionActions:`"use client"
import { useState } from "react"
import { Stack, Reveal } from "@/components/slat/primitives"
import { DataTable } from "@/components/slat/table"
import { Button } from "@/components/slat/action"

export function SelectionActions() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set())
  const [summary, setSummary] = useState("")
  return (
    <Stack>
      <DataTable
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
      <Reveal open={selected.size > 0}>
        <Button onClick={() => setSummary(Array.from(selected).join(", "))}>
          Preview {selected.size} proofs
        </Button>
      </Reveal>
      <output>{summary}</output>
    </Stack>
  )
}`}}});var xg=za(ce=>{"use strict";P();var Xd=Symbol.for("react.transitional.element"),G1=Symbol.for("react.portal"),q1=Symbol.for("react.fragment"),I1=Symbol.for("react.strict_mode"),X1=Symbol.for("react.profiler"),j1=Symbol.for("react.consumer"),F1=Symbol.for("react.context"),J1=Symbol.for("react.forward_ref"),K1=Symbol.for("react.suspense"),Y1=Symbol.for("react.memo"),pg=Symbol.for("react.lazy"),Q1=Symbol.for("react.activity"),Z1=Symbol.for("react.view_transition"),cg=Symbol.iterator;function $1(e){return e===null||typeof e!="object"?null:(e=cg&&e[cg]||e["@@iterator"],typeof e=="function"?e:null)}var hg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},gg=Object.assign,bg={};function vi(e,t,n){this.props=e,this.context=t,this.refs=bg,this.updater=n||hg}vi.prototype.isReactComponent={};vi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};vi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function vg(){}vg.prototype=vi.prototype;function jd(e,t,n){this.props=e,this.context=t,this.refs=bg,this.updater=n||hg}var Fd=jd.prototype=new vg;Fd.constructor=jd;gg(Fd,vi.prototype);Fd.isPureReactComponent=!0;var dg=Array.isArray;function Id(){}var Ye={H:null,A:null,T:null,S:null},yg=Object.prototype.hasOwnProperty;function Jd(e,t,n){var a=n.ref;return{$$typeof:Xd,type:e,key:t,ref:a!==void 0?a:null,props:n}}function W1(e,t){return Jd(e.type,t,e.props)}function Kd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Xd}function eC(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var fg=/\/+/g;function qd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?eC(""+e.key):t.toString(36)}function tC(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Id,Id):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function bi(e,t,n,a,l){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Xd:case G1:i=!0;break;case pg:return i=e._init,bi(i(e._payload),t,n,a,l)}}if(i)return l=l(e),i=a===""?"."+qd(e,0):a,dg(l)?(n="",i!=null&&(n=i.replace(fg,"$&/")+"/"),bi(l,t,n,"",function(u){return u})):l!=null&&(Kd(l)&&(l=W1(l,n+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(fg,"$&/")+"/")+i)),t.push(l)),1;i=0;var r=a===""?".":a+":";if(dg(e))for(var s=0;s<e.length;s++)a=e[s],o=r+qd(a,s),i+=bi(a,t,n,o,l);else if(s=$1(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,o=r+qd(a,s++),i+=bi(a,t,n,o,l);else if(o==="object"){if(typeof e.then=="function")return bi(tC(e),t,n,a,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function zu(e,t,n){if(e==null)return e;var a=[],l=0;return bi(e,a,"","",function(o){return t.call(n,o,l++)}),a}function nC(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var mg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Sg(e){var t=Ye.T,n={};n.types=t!==null?t.types:null,Ye.T=n;try{var a=e(),l=Ye.S;l!==null&&l(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Id,mg)}catch(o){mg(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ye.T=t}}function Cg(e){var t=Ye.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Sg(Cg.bind(null,e))}var aC={map:zu,forEach:function(e,t,n){zu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return zu(e,function(){t++}),t},toArray:function(e){return zu(e,function(t){return t})||[]},only:function(e){if(!Kd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ce.Activity=Q1;ce.Children=aC;ce.Component=vi;ce.Fragment=q1;ce.Profiler=X1;ce.PureComponent=jd;ce.StrictMode=I1;ce.Suspense=K1;ce.ViewTransition=Z1;ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ye;ce.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ye.H.useMemoCache(e)}};ce.addTransitionType=Cg;ce.cache=function(e){return function(){return e.apply(null,arguments)}};ce.cacheSignal=function(){return null};ce.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=gg({},e.props),l=e.key;if(t!=null)for(o in t.key!==void 0&&(l=""+t.key),t)!yg.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(a[o]=t[o]);var o=arguments.length-2;if(o===1)a.children=n;else if(1<o){for(var i=Array(o),r=0;r<o;r++)i[r]=arguments[r+2];a.children=i}return Jd(e.type,l,a)};ce.createContext=function(e){return e={$$typeof:F1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:j1,_context:e},e};ce.createElement=function(e,t,n){var a,l={},o=null;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)yg.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=t[a]);var i=arguments.length-2;if(i===1)l.children=n;else if(1<i){for(var r=Array(i),s=0;s<i;s++)r[s]=arguments[s+2];l.children=r}if(e&&e.defaultProps)for(a in i=e.defaultProps,i)l[a]===void 0&&(l[a]=i[a]);return Jd(e,o,l)};ce.createRef=function(){return{current:null}};ce.forwardRef=function(e){return{$$typeof:J1,render:e}};ce.isValidElement=Kd;ce.lazy=function(e){return{$$typeof:pg,_payload:{_status:-1,_result:e},_init:nC}};ce.memo=function(e,t){return{$$typeof:Y1,type:e,compare:t===void 0?null:t}};ce.startTransition=Sg;ce.unstable_useCacheRefresh=function(){return Ye.H.useCacheRefresh()};ce.use=function(e){return Ye.H.use(e)};ce.useActionState=function(e,t,n){return Ye.H.useActionState(e,t,n)};ce.useCallback=function(e,t){return Ye.H.useCallback(e,t)};ce.useContext=function(e){return Ye.H.useContext(e)};ce.useDebugValue=function(){};ce.useDeferredValue=function(e,t){return Ye.H.useDeferredValue(e,t)};ce.useEffect=function(e,t){return Ye.H.useEffect(e,t)};ce.useEffectEvent=function(e){return Ye.H.useEffectEvent(e)};ce.useId=function(){return Ye.H.useId()};ce.useImperativeHandle=function(e,t,n){return Ye.H.useImperativeHandle(e,t,n)};ce.useInsertionEffect=function(e,t){return Ye.H.useInsertionEffect(e,t)};ce.useLayoutEffect=function(e,t){return Ye.H.useLayoutEffect(e,t)};ce.useMemo=function(e,t){return Ye.H.useMemo(e,t)};ce.useOptimistic=function(e,t){return Ye.H.useOptimistic(e,t)};ce.useReducer=function(e,t,n){return Ye.H.useReducer(e,t,n)};ce.useRef=function(e){return Ye.H.useRef(e)};ce.useState=function(e){return Ye.H.useState(e)};ce.useSyncExternalStore=function(e,t,n){return Ye.H.useSyncExternalStore(e,t,n)};ce.useTransition=function(){return Ye.H.useTransition()};ce.version="19.3.1"});var Re=za((GN,wg)=>{"use strict";P();wg.exports=xg()});var Bg=za(ot=>{"use strict";P();function $d(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,l=e[a];if(0<Hu(l,t))e[a]=t,e[n]=l,n=a;else break e}}function Ha(e){return e.length===0?null:e[0]}function Lu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,l=e.length,o=l>>>1;a<o;){var i=2*(a+1)-1,r=e[i],s=i+1,u=e[s];if(0>Hu(r,n))s<l&&0>Hu(u,r)?(e[a]=u,e[s]=n,a=s):(e[a]=r,e[i]=n,a=i);else if(s<l&&0>Hu(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function Hu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}ot.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Tg=performance,ot.unstable_now=function(){return Tg.now()}):(Yd=Date,Eg=Yd.now(),ot.unstable_now=function(){return Yd.now()-Eg});var Tg,Yd,Eg,il=[],zl=[],lC=1,ta=null,rn=3,Wd=!1,qr=!1,Ir=!1,ef=!1,Mg=typeof setTimeout=="function"?setTimeout:null,Rg=typeof clearTimeout=="function"?clearTimeout:null,Ng=typeof setImmediate<"u"?setImmediate:null;function Vu(e){for(var t=Ha(zl);t!==null;){if(t.callback===null)Lu(zl);else if(t.startTime<=e)Lu(zl),t.sortIndex=t.expirationTime,$d(il,t);else break;t=Ha(zl)}}function tf(e){if(Ir=!1,Vu(e),!qr)if(Ha(il)!==null)qr=!0,Si||(Si=!0,yi());else{var t=Ha(zl);t!==null&&nf(tf,t.startTime-e)}}var Si=!1,Xr=-1,Ag=5,Og=-1;function Dg(){return ef?!0:!(ot.unstable_now()-Og<Ag)}function Qd(){if(ef=!1,Si){var e=ot.unstable_now();Og=e;var t=!0;try{e:{qr=!1,Ir&&(Ir=!1,Rg(Xr),Xr=-1),Wd=!0;var n=rn;try{t:{for(Vu(e),ta=Ha(il);ta!==null&&!(ta.expirationTime>e&&Dg());){var a=ta.callback;if(typeof a=="function"){ta.callback=null,rn=ta.priorityLevel;var l=a(ta.expirationTime<=e);if(e=ot.unstable_now(),typeof l=="function"){ta.callback=l,Vu(e),t=!0;break t}ta===Ha(il)&&Lu(il),Vu(e)}else Lu(il);ta=Ha(il)}if(ta!==null)t=!0;else{var o=Ha(zl);o!==null&&nf(tf,o.startTime-e),t=!1}}break e}finally{ta=null,rn=n,Wd=!1}t=void 0}}finally{t?yi():Si=!1}}}var yi;typeof Ng=="function"?yi=function(){Ng(Qd)}:typeof MessageChannel<"u"?(Zd=new MessageChannel,kg=Zd.port2,Zd.port1.onmessage=Qd,yi=function(){kg.postMessage(null)}):yi=function(){Mg(Qd,0)};var Zd,kg;function nf(e,t){Xr=Mg(function(){e(ot.unstable_now())},t)}ot.unstable_IdlePriority=5;ot.unstable_ImmediatePriority=1;ot.unstable_LowPriority=4;ot.unstable_NormalPriority=3;ot.unstable_Profiling=null;ot.unstable_UserBlockingPriority=2;ot.unstable_cancelCallback=function(e){e.callback=null};ot.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ag=0<e?Math.floor(1e3/e):5};ot.unstable_getCurrentPriorityLevel=function(){return rn};ot.unstable_next=function(e){switch(rn){case 1:case 2:case 3:var t=3;break;default:t=rn}var n=rn;rn=t;try{return e()}finally{rn=n}};ot.unstable_requestPaint=function(){ef=!0};ot.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=rn;rn=e;try{return t()}finally{rn=n}};ot.unstable_scheduleCallback=function(e,t,n){var a=ot.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:lC++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>a?(e.sortIndex=n,$d(zl,e),Ha(il)===null&&e===Ha(zl)&&(Ir?(Rg(Xr),Xr=-1):Ir=!0,nf(tf,n-a))):(e.sortIndex=l,$d(il,e),qr||Wd||(qr=!0,Si||(Si=!0,yi()))),e};ot.unstable_shouldYield=Dg;ot.unstable_wrapCallback=function(e){var t=rn;return function(){var n=rn;rn=t;try{return e.apply(this,arguments)}finally{rn=n}}}});var Hg=za((jN,zg)=>{"use strict";P();zg.exports=Bg()});var Pg=za(sn=>{"use strict";P();var oC=Re();function Lg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Hl(){}var gn={d:{f:Hl,r:function(){throw Error(Lg(522))},D:Hl,C:Hl,L:Hl,m:Hl,X:Hl,S:Hl,M:Hl},p:0,findDOMNode:null},iC=Symbol.for("react.portal"),rC=Symbol.for("react.recoverable"),Vg=Symbol.for("react.optimistic_key");function sC(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:iC,key:a==null?null:a===Vg?Vg:""+a,children:e,containerInfo:t,implementation:n}}var jr=oC.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Pu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}sn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=gn;sn.browser=function(e){return{$$typeof:rC,_reason:e}};sn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Lg(299));return sC(e,t,null,n)};sn.flushSync=function(e){var t=jr.T,n=gn.p;try{if(jr.T=null,gn.p=2,e)return e()}finally{jr.T=t,gn.p=n,gn.d.f()}};sn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,gn.d.C(e,t))};sn.prefetchDNS=function(e){typeof e=="string"&&gn.d.D(e)};sn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Pu(n,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?gn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:o}):n==="script"&&gn.d.X(e,{crossOrigin:a,integrity:l,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};sn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Pu(t.as,t.crossOrigin);gn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&gn.d.M(e)};sn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Pu(n,t.crossOrigin);gn.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};sn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Pu(t.as,t.crossOrigin);gn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else gn.d.m(e)};sn.requestFormReset=function(e){gn.d.r(e)};sn.unstable_batchedUpdates=function(e,t){return e(t)};sn.useFormState=function(e,t,n){return jr.H.useFormState(e,t,n)};sn.useFormStatus=function(){return jr.H.useHostTransitionStatus()};sn.version="19.3.1"});var af=za((YN,Ug)=>{"use strict";P();function _g(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_g)}catch(e){console.error(e)}}_g(),Ug.exports=Pg()});var NS=za(yd=>{"use strict";P();var Dt=Hg(),Ev=Re(),uC=af();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Nv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ds(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function kv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Mv(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Gg(e){if(Ds(e)!==e)throw Error(z(188))}function cC(e){var t=e.alternate;if(!t){if(t=Ds(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return Gg(l),e;if(o===a)return Gg(l),t;o=o.sibling}throw Error(z(188))}if(n.return!==a.return)n=l,a=o;else{for(var i=!1,r=l.child;r;){if(r===n){i=!0,n=l,a=o;break}if(r===a){i=!0,a=l,n=o;break}r=r.sibling}if(!i){for(r=o.child;r;){if(r===n){i=!0,n=o,a=l;break}if(r===a){i=!0,a=o,n=l;break}r=r.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==a)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function Rv(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Rv(e),t!==null)return t;e=e.sibling}return null}function Dn(e,t,n,a,l,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Dn(e.child,t,n,a,l,o))return!0;e=e.sibling}return!1}function Yo(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function qg(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Av(e){var t=[null,null],n=Yo(e);return n===null||Ov(t,e,n.child,{foundSelf:!1}),t}function Ov(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Ov(e,t,n.child,a))return!0;n=n.sibling}return!1}function Ot(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var ki=null,Vf=null;function dC(e,t,n){return e===n?!0:e===t?(ki=e,!0):!1}function fC(e,t,n){return e===n?(Vf=e,!1):e===t?(Vf!==null&&(ki=e),!0):!1}function Ig(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Lf(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var o=t;o;o=n(o))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Fe=Object.assign,mC=Symbol.for("react.element"),_u=Symbol.for("react.transitional.element"),$r=Symbol.for("react.portal"),Mi=Symbol.for("react.fragment"),Dv=Symbol.for("react.strict_mode"),Pf=Symbol.for("react.profiler"),Bv=Symbol.for("react.consumer"),Ga=Symbol.for("react.context"),Jm=Symbol.for("react.forward_ref"),_f=Symbol.for("react.suspense"),Uf=Symbol.for("react.suspense_list"),Km=Symbol.for("react.memo"),_l=Symbol.for("react.lazy"),Gf=Symbol.for("react.activity"),pC=Symbol.for("react.legacy_hidden"),hC=Symbol.for("react.memo_cache_sentinel"),qf=Symbol.for("react.view_transition"),gC=Symbol.for("react.recoverable"),Xg=Symbol.iterator;function Fr(e){return e===null||typeof e!="object"?null:(e=Xg&&e[Xg]||e["@@iterator"],typeof e=="function"?e:null)}var bC=Symbol.for("react.client.reference");function If(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===bC?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Mi:return"Fragment";case Pf:return"Profiler";case Dv:return"StrictMode";case _f:return"Suspense";case Uf:return"SuspenseList";case Gf:return"Activity";case qf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case $r:return"Portal";case Ga:return e.displayName||"Context";case Bv:return(e._context.displayName||"Context")+".Consumer";case Jm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Km:return t=e.displayName||null,t!==null?t:If(e.type)||"Memo";case _l:t=e._payload,e=e._init;try{return If(e(t))}catch{}}return null}var Wr=Array.isArray,oe=Ev.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De=uC.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vo={pending:!1,data:null,method:null,action:null},Xf=[],Ri=-1;function Ka(e){return{current:e}}function Qt(e){0>Ri||(e.current=Xf[Ri],Xf[Ri]=null,Ri--)}function $e(e,t){Ri++,Xf[Ri]=e.current,e.current=t}var ja=Ka(null),gs=Ka(null),Kl=Ka(null),Ec=Ka(null);function Nc(e,t){switch($e(Kl,t),$e(gs,e),$e(ja,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?lv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=lv(t),e=tS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Qt(ja),$e(ja,e)}function Yi(){Qt(ja),Qt(gs),Qt(Kl)}function jf(e){var t=e.memoizedState;t!==null&&(or._currentValue=t.memoizedState,$e(Ec,e)),t=ja.current;var n=tS(t,e.type);t!==n&&($e(gs,e),$e(ja,n))}function kc(e){gs.current===e&&(Qt(ja),Qt(gs)),Ec.current===e&&(Qt(Ec),or._currentValue=Vo)}var lf,jg;function Ll(e){if(lf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);lf=t&&t[1]||"",jg=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+lf+e+jg}var of=!1;function rf(e,t){if(!e||of)return"";of=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(g){var f=g}Reflect.construct(e,[],p)}else{try{p.call()}catch(g){f=g}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(g){f=g}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(g){if(g&&f&&typeof g.stack=="string")return[g.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),i=o[0],r=o[1];if(i&&r){var s=i.split(`
`),u=r.split(`
`);for(l=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;l<u.length&&!u[l].includes("DetermineComponentFrameRoot");)l++;if(a===s.length||l===u.length)for(a=s.length-1,l=u.length-1;1<=a&&0<=l&&s[a]!==u[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==u[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==u[l]){var c=`
`+s[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=l);break}}}finally{of=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ll(n):""}function vC(e,t){switch(e.tag){case 26:case 27:case 5:return Ll(e.type);case 16:return Ll("Lazy");case 13:return e.child!==t&&t!==null?Ll("Suspense Fallback"):Ll("Suspense");case 19:return Ll("SuspenseList");case 0:case 15:return rf(e.type,!1);case 11:return rf(e.type.render,!1);case 1:return rf(e.type,!0);case 31:return Ll("Activity");case 30:return Ll("ViewTransition");default:return""}}function Fg(e){try{var t="",n=null;do t+=vC(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ff=Object.prototype.hasOwnProperty,Ym=Dt.unstable_scheduleCallback,sf=Dt.unstable_cancelCallback,yC=Dt.unstable_shouldYield,SC=Dt.unstable_requestPaint,Fn=Dt.unstable_now,CC=Dt.unstable_getCurrentPriorityLevel,zv=Dt.unstable_ImmediatePriority,Hv=Dt.unstable_UserBlockingPriority,Mc=Dt.unstable_NormalPriority,xC=Dt.unstable_LowPriority,Vv=Dt.unstable_IdlePriority,wC=Dt.log,TC=Dt.unstable_setDisableYieldValue,Bs=null,Jn=null;function ql(e){if(typeof wC=="function"&&TC(e),Jn&&typeof Jn.setStrictMode=="function")try{Jn.setStrictMode(Bs,e)}catch{}}var Kn=Math.clz32?Math.clz32:kC,EC=Math.log,NC=Math.LN2;function kC(e){return e>>>=0,e===0?32:31-(EC(e)/NC|0)|0}var Uu=256,Gu=262144,qu=4194304;function Oo(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ed(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var r=a&134217727;return r!==0?(a=r&~o,a!==0?l=Oo(a):(i&=r,i!==0?l=Oo(i):n||(n=r&~e,n!==0&&(l=Oo(n))))):(r=a&~o,r!==0?l=Oo(r):i!==0?l=Oo(i):n||(n=a&~e,n!==0&&(l=Oo(n)))),l===0?0:t!==0&&t!==l&&(t&o)===0&&(o=l&-l,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:l}function zs(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Lv(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Kn(n),l=1<<a;t|=e[a],n&=~l}return t}function MC(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pv(){var e=qu;return qu<<=1,(qu&62914560)===0&&(qu=4194304),e}function uf(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Hs(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function RC(e,t,n,a,l,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=i&~n;0<n;){var c=31-Kn(n),p=1<<c;r[c]=0,s[c]=-1;var f=u[c];if(f!==null)for(u[c]=null,c=0;c<f.length;c++){var d=f[c];d!==null&&(d.lane&=-536870913)}n&=~p}a!==0&&_v(e,a,0),o!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function _v(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Kn(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Uv(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Kn(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function Gv(e,t){var n=t&-t;return n=(n&42)!==0?1:Qm(n),(n&(e.suspendedLanes|t))!==0?0:n}function Qm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Zm(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function qv(){var e=De.p;return e!==0?e:(e=window.event,e===void 0?32:wS(e.type))}function Jg(e,t){var n=De.p;try{return De.p=e,t()}finally{De.p=n}}var yl=Math.random().toString(36).slice(2),Kt="__reactFiber$"+yl,Bn="__reactProps$"+yl,sr="__reactContainer$"+yl,Kg="__reactEvents$"+yl,AC="__reactListeners$"+yl,OC="__reactHandles$"+yl,Yg="__reactResources$"+yl,Vs="__reactMarker$"+yl,Rc="__reactLoad$"+yl;function td(e){delete e[Kt],delete e[Bn],delete e[AC],delete e[OC]}function zo(e){var t;if(t=e[Kt])return t;for(var n=e.parentNode;n;){if(t=n[sr]||n[Kt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fv(e);e!==null;){if(n=e[Kt])return n;e=fv(e)}return t}e=n,n=e.parentNode}return null}function ur(e){if(e=e[Kt]||e[sr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function es(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function _i(e){var t=e[Yg];return t||(t=e[Yg]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function _t(e){e[Vs]=!0}function Iv(e){e[Rc]=void 0}var Xv=new Set,jv={};function Qo(e,t){Qi(e,t),Qi(e+"Capture",t)}function Qi(e,t){for(jv[e]=t,e=0;e<t.length;e++)Xv.add(t[e])}var DC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qg={},Zg={};function BC(e){return Ff.call(Zg,e)?!0:Ff.call(Qg,e)?!1:DC.test(e)?Zg[e]=!0:(Qg[e]=!0,!1)}var Ae=!1;function $g(){var e=Ae;return Ae=!1,e}function ic(e,t,n){if(BC(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Iu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function rl(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function qn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Fv(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function zC(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Jf(e){if(!e._valueTracker){var t=Fv(e)?"checked":"value";e._valueTracker=zC(e,t,""+e[t])}}function Jv(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Fv(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var HC=/[\n"\\]/g;function ia(e){return e.replace(HC,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Kf(e,t,n,a,l,o,i,r){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+qn(t)):e.value!==""+qn(t)&&(e.value=""+qn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?cf(e,qn(e.value)):cf(e,qn(t)):n!=null?cf(e,qn(n)):a!=null&&e.removeAttribute("value"),l==null&&o!=null&&(e.defaultChecked=!!o),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+qn(r):e.removeAttribute("name")}function Kv(e,t,n,a,l,o,i,r){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){Jf(e);return}n=n!=null?""+qn(n):"",t=t!=null?""+qn(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=r?e.checked:!!a,e.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),Jf(e)}function cf(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ui(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+qn(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Yv(e,t,n){if(t!=null&&(t=""+qn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+qn(n):""}function Qv(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(z(92));if(Wr(a)){if(1<a.length)throw Error(z(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=qn(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Jf(e)}function Zi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var VC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Wg(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||VC.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Zv(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ae=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(Wg(e,l,a),Ae=!0)}else for(var o in t)t.hasOwnProperty(o)&&Wg(e,o,t[o])}function $m(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var LC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),PC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function rc(e){return PC.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qa(){}var Yf=null;function Wm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ai=null,Gi=null;function eb(e){var t=ur(e);if(t&&(e=t.stateNode)){var n=e[Bn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Kf(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ia(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[Bn]||null;if(!l)throw Error(z(90));Kf(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Jv(a)}break e;case"textarea":Yv(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ui(e,!!n.multiple,t,!1)}}}var df=!1;function $v(e,t,n){if(df)return e(t,n);df=!0;try{var a=e(t);return a}finally{if(df=!1,(Ai!==null||Gi!==null)&&(hd(),Ai&&(t=Ai,e=Gi,Gi=Ai=null,eb(t),e)))for(t=0;t<e.length;t++)eb(e[t])}}function bs(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Bn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var ml=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qf=!1;if(ml)try{Ci={},Object.defineProperty(Ci,"passive",{get:function(){Qf=!0}}),window.addEventListener("test",Ci,Ci),window.removeEventListener("test",Ci,Ci)}catch{Qf=!1}var Ci,Il=null,ep=null,sc=null;function Wv(){if(sc)return sc;var e,t=ep,n=t.length,a,l="value"in Il?Il.value:Il.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(a=1;a<=i&&t[n-a]===l[o-a];a++);return sc=l.slice(e,1<a?1-a:void 0)}function uc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Xu(){return!0}function tb(){return!1}function Sn(e){function t(n,a,l,o,i){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(o):o[r]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Xu:tb,this.isPropagationStopped=tb,this}return Fe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xu)},persist:function(){},isPersistent:Xu}),t}var uo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nd=Sn(uo),Ls=Fe({},uo,{view:0,detail:0}),_C=Sn(Ls),ff,mf,Jr,ad=Fe({},Ls,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jr&&(Jr&&e.type==="mousemove"?(ff=e.screenX-Jr.screenX,mf=e.screenY-Jr.screenY):mf=ff=0,Jr=e),ff)},movementY:function(e){return"movementY"in e?e.movementY:mf}}),nb=Sn(ad),UC=Fe({},ad,{dataTransfer:0}),GC=Sn(UC),qC=Fe({},Ls,{relatedTarget:0}),pf=Sn(qC),IC=Fe({},uo,{animationName:0,elapsedTime:0,pseudoElement:0}),XC=Sn(IC),jC=Fe({},uo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),FC=Sn(jC),JC=Fe({},uo,{data:0}),ab=Sn(JC),KC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},YC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},QC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ZC(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=QC[e])?!!t[e]:!1}function tp(){return ZC}var $C=Fe({},Ls,{key:function(e){if(e.key){var t=KC[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=uc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?YC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tp,charCode:function(e){return e.type==="keypress"?uc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?uc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),WC=Sn($C),ex=Fe({},ad,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lb=Sn(ex),tx=Fe({},uo,{submitter:0}),nx=Sn(tx),ax=Fe({},Ls,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tp}),lx=Sn(ax),ox=Fe({},uo,{propertyName:0,elapsedTime:0,pseudoElement:0}),ix=Sn(ox),rx=Fe({},ad,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sx=Sn(rx),ux=Fe({},uo,{newState:0,oldState:0,source:0}),cx=Sn(ux),dx=[9,13,27,32],np=ml&&"CompositionEvent"in window,as=null;ml&&"documentMode"in document&&(as=document.documentMode);var fx=ml&&"TextEvent"in window&&!as,ey=ml&&(!np||as&&8<as&&11>=as),ob=" ",ib=!1;function ty(e,t){switch(e){case"keyup":return dx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ny(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Oi=!1;function mx(e,t){switch(e){case"compositionend":return ny(t);case"keypress":return t.which!==32?null:(ib=!0,ob);case"textInput":return e=t.data,e===ob&&ib?null:e;default:return null}}function px(e,t){if(Oi)return e==="compositionend"||!np&&ty(e,t)?(e=Wv(),sc=ep=Il=null,Oi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ey&&t.locale!=="ko"?null:t.data;default:return null}}var hx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rb(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!hx[e.type]:t==="textarea"}function ay(e,t,n,a){Ai?Gi?Gi.push(a):Gi=[a]:Ai=a,t=Zc(t,"onChange"),0<t.length&&(n=new nd("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var ls=null,vs=null;function gx(e){$0(e,0)}function ld(e){var t=es(e);if(Jv(t))return e}function sb(e,t){if(e==="change")return t}var ly=!1;ml&&(ml?(Fu="oninput"in document,Fu||(hf=document.createElement("div"),hf.setAttribute("oninput","return;"),Fu=typeof hf.oninput=="function"),ju=Fu):ju=!1,ly=ju&&(!document.documentMode||9<document.documentMode));var ju,Fu,hf;function ub(){ls&&(ls.detachEvent("onpropertychange",oy),vs=ls=null)}function oy(e){if(e.propertyName==="value"&&ld(vs)){var t=[];ay(t,vs,e,Wm(e)),$v(gx,t)}}function bx(e,t,n){e==="focusin"?(ub(),ls=t,vs=n,ls.attachEvent("onpropertychange",oy)):e==="focusout"&&ub()}function vx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ld(vs)}function yx(e,t){if(e==="click")return ld(t)}function Sx(e,t){if(e==="input"||e==="change")return ld(t)}function Cx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Qn=typeof Object.is=="function"?Object.is:Cx;function ys(e,t){if(Qn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Ff.call(t,l)||!Qn(e[l],t[l]))return!1}return!0}function Zf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function cb(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function db(e,t){var n=cb(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=cb(n)}}function iy(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?iy(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ry(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zf(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zf(e.document)}return t}function ap(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var xx=ml&&"documentMode"in document&&11>=document.documentMode,Di=null,$f=null,os=null,Wf=!1;function fb(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Wf||Di==null||Di!==Zf(a)||(a=Di,"selectionStart"in a&&ap(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),os&&ys(os,a)||(os=a,a=Zc($f,"onSelect"),0<a.length&&(t=new nd("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Di)))}function Ro(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Bi={animationend:Ro("Animation","AnimationEnd"),animationiteration:Ro("Animation","AnimationIteration"),animationstart:Ro("Animation","AnimationStart"),transitionrun:Ro("Transition","TransitionRun"),transitionstart:Ro("Transition","TransitionStart"),transitioncancel:Ro("Transition","TransitionCancel"),transitionend:Ro("Transition","TransitionEnd")},gf={},sy={};ml&&(sy=document.createElement("div").style,"AnimationEvent"in window||(delete Bi.animationend.animation,delete Bi.animationiteration.animation,delete Bi.animationstart.animation),"TransitionEvent"in window||delete Bi.transitionend.transition);function Zo(e){if(gf[e])return gf[e];if(!Bi[e])return e;var t=Bi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in sy)return gf[e]=t[n];return e}var uy=Zo("animationend"),cy=Zo("animationiteration"),dy=Zo("animationstart"),wx=Zo("transitionrun"),Tx=Zo("transitionstart"),Ex=Zo("transitioncancel"),fy=Zo("transitionend"),my=new Map,em="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");em.push("scrollEnd");function Ta(e,t){my.set(e,t),Qo(t,[e])}var Nx=0;function pl(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=wa.identifierPrefix;var n=Nx++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function mb(e){if(e==null||typeof e=="string")return e;var t=null,n=Ki;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function Sl(e,t){return e=mb(e),t=mb(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ac=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},aa=[],zi=0,lp=0;function od(){for(var e=zi,t=lp=zi=0;t<e;){var n=aa[t];aa[t++]=null;var a=aa[t];aa[t++]=null;var l=aa[t];aa[t++]=null;var o=aa[t];if(aa[t++]=null,a!==null&&l!==null){var i=a.pending;i===null?l.next=l:(l.next=i.next,i.next=l),a.pending=l}o!==0&&py(n,l,o)}}function id(e,t,n,a){aa[zi++]=e,aa[zi++]=t,aa[zi++]=n,aa[zi++]=a,lp|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function op(e,t,n,a){return id(e,t,n,a),Oc(e)}function $o(e,t){return id(e,null,null,t),Oc(e)}function py(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(l=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,l&&t!==null&&(l=31-Kn(n),e=o.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),o):null}function Oc(e){if(50<hs)throw hs=0,yc=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Hi={};function kx(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function An(e,t,n,a){return new kx(e,t,n,a)}function ip(e){return e=e.prototype,!(!e||!e.isReactComponent)}function dl(e,t){var n=e.alternate;return n===null?(n=An(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function hy(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function cc(e,t,n,a,l,o){var i=0;if(a=e,typeof a=="function")ip(a)&&(i=1);else if(typeof a=="string")i=Ww(e,n,ja.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Gf:return e=An(31,n,t,l),e.elementType=Gf,e.lanes=o,e;case Mi:return Lo(n.children,l,o,t);case Dv:i=8,l|=24;break;case Pf:return e=An(12,n,t,l|2),e.elementType=Pf,e.lanes=o,e;case _f:return e=An(13,n,t,l),e.elementType=_f,e.lanes=o,e;case Uf:return e=An(19,n,t,l),e.elementType=Uf,e.lanes=o,e;case pC:case qf:return e=l|32,e=An(30,n,t,e),e.elementType=qf,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Ga:i=10;break e;case Bv:i=9;break e;case Jm:i=11;break e;case Km:i=14;break e;case _l:i=16,a=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),a=null}return t=An(i,n,t,l),t.elementType=e,t.type=a,t.lanes=o,t}function Lo(e,t,n,a){return e=An(7,e,a,t),e.lanes=n,e}function bf(e,t,n){return e=An(6,e,null,t),e.lanes=n,e}function gy(e){var t=An(18,null,null,0);return t.stateNode=e,t}function vf(e,t,n){return t=An(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var pb=new WeakMap;function ra(e,t){if(typeof e=="object"&&e!==null){var n=pb.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Fg(t)},pb.set(e,t),t)}return{value:e,source:t,stack:Fg(t)}}var Vi=[],Li=0,Dc=null,Ss=0,la=[],oa=0,lo=null,Ia=1,Xa="";function ul(e,t){Vi[Li++]=Ss,Vi[Li++]=Dc,Dc=e,Ss=t}function by(e,t,n){la[oa++]=Ia,la[oa++]=Xa,la[oa++]=lo,lo=e;var a=Ia;e=Xa;var l=32-Kn(a)-1;a&=~(1<<l),n+=1;var o=32-Kn(t)+l;if(30<o){var i=l-l%5;o=(a&(1<<i)-1).toString(32),a>>=i,l-=i,Ia=1<<32-Kn(t)+l|n<<l|a,Xa=o+e}else Ia=1<<o|n<<l|a,Xa=e}function rd(e){e.return!==null&&(ul(e,1),by(e,1,0))}function rp(e){for(;e===Dc;)Dc=Vi[--Li],Vi[Li]=null,Ss=Vi[--Li],Vi[Li]=null;for(;e===lo;)lo=la[--oa],la[oa]=null,Xa=la[--oa],la[oa]=null,Ia=la[--oa],la[oa]=null}function vy(e,t){la[oa++]=Ia,la[oa++]=Xa,la[oa++]=lo,Ia=t.id,Xa=t.overflow,lo=e}var Ut=null,Ze=null,be=!1,Yl=null,sa=!1,tm=Error(z(519));function oo(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Cs(ra(t,e)),tm}function hb(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Kt]=e,t[Bn]=a,n){case"dialog":we("cancel",t),we("close",t);break;case"iframe":case"object":case"embed":we("load",t);break;case"video":case"audio":for(n=0;n<Es.length;n++)we(Es[n],t);break;case"source":we("error",t);break;case"img":case"image":case"link":we("error",t),we("load",t);break;case"details":we("toggle",t);break;case"input":we("invalid",t),Kv(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":we("invalid",t);break;case"textarea":we("invalid",t),Qv(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||eS(t.textContent,n)?(a.popover!=null&&(we("beforetoggle",t),we("toggle",t)),a.onScroll!=null&&we("scroll",t),a.onScrollEnd!=null&&we("scrollend",t),a.onClick!=null&&(t.onclick=qa),t=!0):t=!1,t||oo(e,!0)}function Bc(e){for(Ut=e.return;Ut;)switch(Ut.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:Ut=Ut.return}}function xi(e){if(e!==Ut)return!1;if(!be)return Bc(e),be=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||_m(e.type,e.memoizedProps)),n=!n),n&&Ze&&oo(e),Bc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Ze=dv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Ze=dv(e)}else t===27?(t=Ze,co(e.type)?(e=Im,Im=null,Ze=e):Ze=t):Ze=Ut?ua(e.stateNode.nextSibling):null;return!0}function Go(){Ze=Ut=null,be=!1}function yf(){var e=Yl;return e!==null&&(Mn===null?Mn=e:Mn.push.apply(Mn,e),Yl=null),e}function Cs(e){Yl===null?Yl=[e]:Yl.push(e)}var nm=Ka(null),Wo=null,cl=null;function Xl(e,t,n){$e(nm,t._currentValue),t._currentValue=n}function fl(e){e._currentValue=nm.current,Qt(nm)}function dc(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function am(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var o=l.dependencies;if(o!==null){var i=l.child;o=o.firstContext;e:for(;o!==null;){var r=o;o=l;for(var s=0;s<t.length;s++)if(r.context===t[s]){o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),dc(o.return,n,e),a||(i=null);break e}o=r.next}}else if(l.tag===18){if(i=l.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),dc(i,n,e),i=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,i=l.alternate,i!==null&&(i.lanes|=n),dc(l.return,n,e),i=l.child,i=i!==null?i.sibling:null):i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===e){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}}function qo(e,t,n,a){e=null;for(var l=t,o=!1;l!==null;){if(!o){if((l.flags&524288)!==0)o=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var i=l.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var r=l.type;Qn(l.pendingProps.value,i.value)||(e!==null?e.push(r):e=[r])}}else if(l===Ec.current){if(i=l.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(or):e=[or])}l=l.return}return e!==null&&am(t,e,n,a),t.flags|=262144,e!==null}function zc(e){for(e=e.firstContext;e!==null;){if(!Qn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Io(e){Wo=e,cl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Yt(e){return yy(Wo,e)}function Ju(e,t){return Wo===null&&Io(e),yy(e,t)}function yy(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},cl===null){if(e===null)throw Error(z(308));cl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else cl=cl.next=t;return n}var Mx=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Rx=Dt.unstable_scheduleCallback,Ax=Dt.unstable_NormalPriority,Nt={$$typeof:Ga,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sp(){return{controller:new Mx,data:new Map,refCount:0}}function Ps(e){e.refCount--,e.refCount===0&&Rx(Ax,function(){e.controller.abort()})}function gb(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var ts=null;function Ox(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var is=null,lm=0,Xo=0,qi=null;function Dx(e,t){if(is===null){var n=is=[];lm=0,Xo=Vp(),qi={status:"pending",value:void 0,then:function(a){n.push(a)}}}return lm++,t.then(bb,bb),t}function bb(){if(--lm===0&&(ts=null,is!==null)){qi!==null&&(qi.status="fulfilled");var e=is;is=null,Xo=0,qi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Bx(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var vb=oe.S;oe.S=function(e,t){if(L0=Fn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Dx(e,t),ts!==null)for(var n=nr;n!==null;)gb(n,ts),n=n.next;if(n=e.types,n!==null){for(var a=nr;a!==null;)gb(a,n),a=a.next;if(Xo!==0){a=ts,a===null&&(a=ts=[]);for(var l=0;l<n.length;l++){var o=n[l];a.indexOf(o)===-1&&a.push(o)}}}vb!==null&&vb(e,t)};var Po=Ka(null);function up(){var e=Po.current;return e!==null?e:je.pooledCache}function fc(e,t){t===null?$e(Po,Po.current):$e(Po,t.pool)}function Sy(){var e=up();return e===null?null:{parent:Nt._currentValue,pool:e}}var cr=Error(z(460)),cp=Error(z(474)),sd=Error(z(542)),Hc={then:function(){}};function yb(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Cy(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(qa,qa),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Cb(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(qa,qa);else{if(e=je,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Cb(e),e}throw _o=t,cr}}function Do(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(_o=n,cr):n}}var _o=null;function Sb(){if(_o===null)throw Error(z(459));var e=_o;return _o=null,e}function Cb(e){if(e===cr||e===sd)throw Error(z(483))}var Ii=null,xs=0;function Ku(e){var t=xs;return xs+=1,Ii===null&&(Ii=[]),Cy(Ii,e,t)}function Vl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Yu(e,t){throw t.$$typeof===mC?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function xy(e){function t(h,v){if(e){var S=h.deletions;S===null?(h.deletions=[v],h.flags|=16):S.push(v)}}function n(h,v){if(!e)return null;for(;v!==null;)t(h,v),v=v.sibling;return null}function a(h){for(var v=new Map;h!==null;)h.key===null?v.set(h.index,h):v.set(h.key,h),h=h.sibling;return v}function l(h,v){return h=dl(h,v),h.index=0,h.sibling=null,h}function o(h,v,S){return h.index=S,e?(S=h.alternate,S!==null?(S=S.index,S<v?(h.flags|=2,v):S):(h.flags|=134217730,v)):(h.flags|=1048576,v)}function i(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function r(h,v,S,y){return v===null||v.tag!==6?(v=bf(S,h.mode,y),v.return=h,v):(v=l(v,S),v.return=h,v)}function s(h,v,S,y){var C=S.type;return C===Mi?(h=c(h,v,S.props.children,y,S.key),Vl(h,S),h):v!==null&&(v.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===_l&&Do(C)===v.type)?(v=l(v,S.props),Vl(v,S),v.return=h,v):(v=cc(S.type,S.key,S.props,null,h.mode,y),Vl(v,S),v.return=h,v)}function u(h,v,S,y){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=vf(S,h.mode,y),v.return=h,v):(v=l(v,S.children||[]),v.return=h,v)}function c(h,v,S,y,C){return v===null||v.tag!==7?(v=Lo(S,h.mode,y,C),v.return=h,v):(v=l(v,S),v.return=h,v)}function p(h,v,S){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=bf(""+v,h.mode,S),v.return=h,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case _u:return S=cc(v.type,v.key,v.props,null,h.mode,S),Vl(S,v),S.return=h,S;case $r:return v=vf(v,h.mode,S),v.return=h,v;case _l:return v=Do(v),p(h,v,S)}if(Wr(v)||Fr(v))return v=Lo(v,h.mode,S,null),v.return=h,v;if(typeof v.then=="function")return p(h,Ku(v),S);if(v.$$typeof===Ga)return p(h,Ju(h,v),S);Yu(h,v)}return null}function f(h,v,S,y){var C=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return C!==null?null:r(h,v,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case _u:return S.key===C?s(h,v,S,y):null;case $r:return S.key===C?u(h,v,S,y):null;case _l:return S=Do(S),f(h,v,S,y)}if(Wr(S)||Fr(S))return C!==null?null:c(h,v,S,y,null);if(typeof S.then=="function")return f(h,v,Ku(S),y);if(S.$$typeof===Ga)return f(h,v,Ju(h,S),y);Yu(h,S)}return null}function d(h,v,S,y,C){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(S)||null,r(v,h,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case _u:return h=h.get(y.key===null?S:y.key)||null,s(v,h,y,C);case $r:return h=h.get(y.key===null?S:y.key)||null,u(v,h,y,C);case _l:return y=Do(y),d(h,v,S,y,C)}if(Wr(y)||Fr(y))return h=h.get(S)||null,c(v,h,y,C,null);if(typeof y.then=="function")return d(h,v,S,Ku(y),C);if(y.$$typeof===Ga)return d(h,v,S,Ju(v,y),C);Yu(v,y)}return null}function g(h,v,S,y){for(var C=null,O=null,R=v,M=v=0,N=null;R!==null&&M<S.length;M++){R.index>M?(N=R,R=null):N=R.sibling;var T=f(h,R,S[M],y);if(T===null){R===null&&(R=N);break}e&&R&&T.alternate===null&&t(h,R),v=o(T,v,M),O===null?C=T:O.sibling=T,O=T,R=N}if(M===S.length)return n(h,R),be&&ul(h,M),C;if(R===null){for(;M<S.length;M++)R=p(h,S[M],y),R!==null&&(v=o(R,v,M),O===null?C=R:O.sibling=R,O=R);return be&&ul(h,M),C}for(R=a(R);M<S.length;M++)N=d(R,h,M,S[M],y),N!==null&&(e&&(T=N.alternate,T!==null&&R.delete(T.key===null?M:T.key)),v=o(N,v,M),O===null?C=N:O.sibling=N,O=N);return e&&R.forEach(function(b){return t(h,b)}),be&&ul(h,M),C}function x(h,v,S,y){if(S==null)throw Error(z(151));for(var C=null,O=null,R=v,M=v=0,N=null,T=S.next();R!==null&&!T.done;M++,T=S.next()){R.index>M?(N=R,R=null):N=R.sibling;var b=f(h,R,T.value,y);if(b===null){R===null&&(R=N);break}e&&R&&b.alternate===null&&t(h,R),v=o(b,v,M),O===null?C=b:O.sibling=b,O=b,R=N}if(T.done)return n(h,R),be&&ul(h,M),C;if(R===null){for(;!T.done;M++,T=S.next())T=p(h,T.value,y),T!==null&&(v=o(T,v,M),O===null?C=T:O.sibling=T,O=T);return be&&ul(h,M),C}for(R=a(R);!T.done;M++,T=S.next())T=d(R,h,M,T.value,y),T!==null&&(e&&(N=T.alternate,N!==null&&R.delete(N.key===null?M:N.key)),v=o(T,v,M),O===null?C=T:O.sibling=T,O=T);return e&&R.forEach(function(k){return t(h,k)}),be&&ul(h,M),C}function w(h,v,S,y){if(typeof S=="object"&&S!==null&&S.type===Mi&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case _u:e:{for(var C=S.key;v!==null;){if(v.key===C){if(C=S.type,C===Mi){if(v.tag===7){n(h,v.sibling),y=l(v,S.props.children),Vl(y,S),y.return=h,h=y;break e}}else if(v.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===_l&&Do(C)===v.type){n(h,v.sibling),y=l(v,S.props),Vl(y,S),y.return=h,h=y;break e}n(h,v);break}else t(h,v);v=v.sibling}S.type===Mi?(y=Lo(S.props.children,h.mode,y,S.key),Vl(y,S),y.return=h,h=y):(y=cc(S.type,S.key,S.props,null,h.mode,y),Vl(y,S),y.return=h,h=y)}return i(h);case $r:e:{for(C=S.key;v!==null;){if(v.key===C)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){n(h,v.sibling),y=l(v,S.children||[]),y.return=h,h=y;break e}else{n(h,v);break}else t(h,v);v=v.sibling}y=vf(S,h.mode,y),y.return=h,h=y}return i(h);case _l:return S=Do(S),w(h,v,S,y)}if(Wr(S))return g(h,v,S,y);if(Fr(S)){if(C=Fr(S),typeof C!="function")throw Error(z(150));return S=C.call(S),x(h,v,S,y)}if(typeof S.then=="function")return w(h,v,Ku(S),y);if(S.$$typeof===Ga)return w(h,v,Ju(h,S),y);Yu(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,v!==null&&v.tag===6?(n(h,v.sibling),y=l(v,S),y.return=h,h=y):(n(h,v),y=bf(S,h.mode,y),y.return=h,h=y),i(h)):n(h,v)}return function(h,v,S,y){try{xs=0;var C=w(h,v,S,y);return Ii=null,C}catch(R){if(R===cr||R===sd)throw R;var O=An(29,R,null,h.mode);return O.lanes=y,O.return=h,O}}}var jo=xy(!0),wy=xy(!1),Ul=!1;function dp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function om(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ql(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Zl(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Oe&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=Oc(e),py(e,null,n),t}return id(e,a,t,n),Oc(e)}function rs(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Uv(e,n)}}function Sf(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var im=!1;function ss(){if(im){var e=qi;if(e!==null)throw e}}function us(e,t,n,a){im=!1;var l=e.updateQueue;Ul=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,r=l.shared.pending;if(r!==null){l.shared.pending=null;var s=r,u=s.next;s.next=null,i===null?o=u:i.next=u,i=s;var c=e.alternate;c!==null&&(c=c.updateQueue,r=c.lastBaseUpdate,r!==i&&(r===null?c.firstBaseUpdate=u:r.next=u,c.lastBaseUpdate=s))}if(o!==null){var p=l.baseState;i=0,c=u=s=null,r=o;do{var f=r.lane&-536870913,d=f!==r.lane;if(d?(Ne&f)===f:(a&f)===f){f!==0&&f===Xo&&(im=!0),c!==null&&(c=c.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var g=e,x=r;f=t;var w=n;switch(x.tag){case 1:if(g=x.payload,typeof g=="function"){p=g.call(w,p,f);break e}p=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,f=typeof g=="function"?g.call(w,p,f):g,f==null)break e;p=Fe({},p,f);break e;case 2:Ul=!0}}f=r.callback,f!==null&&(e.flags|=64,d&&(e.flags|=8192),d=l.callbacks,d===null?l.callbacks=[f]:d.push(f))}else d={lane:f,tag:r.tag,payload:r.payload,callback:r.callback,next:null},c===null?(u=c=d,s=p):c=c.next=d,i|=f;if(r=r.next,r===null){if(r=l.shared.pending,r===null)break;d=r,r=d.next,d.next=null,l.lastBaseUpdate=d,l.shared.pending=null}}while(!0);c===null&&(s=p),l.baseState=s,l.firstBaseUpdate=u,l.lastBaseUpdate=c,o===null&&(l.shared.lanes=0),so|=i,e.lanes=i,e.memoizedState=p}}function Ty(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function Ey(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ty(n[e],t)}var io=Ka(null),Vc=Ka(0);function xb(e,t){e=vl,$e(Vc,e),$e(io,t),vl=e|t.baseLanes}function rm(){$e(Vc,vl),$e(io,io.current)}function fp(){vl=Vc.current,Qt(io),Qt(Vc)}var Wt=Ka(null),un=null;function $l(e){var t=e.alternate;$e(Zt,Zt.current&1),$e(Wt,e),un===null&&(t===null||io.current!==null||t.memoizedState!==null)&&(un=e)}function sm(e){$e(Zt,Zt.current),$e(Wt,e),un===null&&(un=e)}function Ny(e){e.tag===22?($e(Zt,Zt.current),$e(Wt,e),un===null&&(un=e)):Wl()}function Wl(){$e(Zt,Zt.current),$e(Wt,Wt.current)}function In(e){Qt(Wt),un===e&&(un=null),Qt(Zt)}var Zt=Ka(0);function ws(e,t){$e(Wt,Wt.current),$e(Zt,t)}function mp(e){Qt(Zt),Qt(Wt),un===e&&(un=null)}function Lc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||qm(n)||Up(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var hl=0,me=null,qe=null,Et=null,Pc=!1,Xi=!1,Fo=!1,_c=0,Ts=0,ji=null,zx=0;function ht(){throw Error(z(321))}function pp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Qn(e[n],t[n]))return!1;return!0}function hp(e,t,n,a,l,o){return hl=o,me=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,oe.H=e===null||e.memoizedState===null?a0:l0,Fo=!1,o=n(a,l),Fo=!1,Xi&&(o=My(t,n,a,l)),ky(e),o}function ky(e){oe.H=Uc;var t=qe!==null&&qe.next!==null;if(hl=0,Et=qe=me=null,Pc=!1,Ts=0,ji=null,t)throw Error(z(300));e===null||kt||(e=e.dependencies,e!==null&&zc(e)&&(kt=!0))}function My(e,t,n,a){me=e;var l=0;do{if(Xi&&(ji=null),Ts=0,Xi=!1,25<=l)throw Error(z(301));if(l+=1,Et=qe=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}oe.H=qx,o=t(n,a)}while(Xi);return o}function Hx(){var e=oe.H,t=e.useState()[0];return t=typeof t.then=="function"?_s(t):t,e=e.useState()[0],(qe!==null?qe.memoizedState:null)!==e&&(me.flags|=1024),t}function gp(){var e=_c!==0;return _c=0,e}function bp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function vp(e){if(Pc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Pc=!1}hl=0,Et=qe=me=null,Xi=!1,Ts=_c=0,ji=null}function yn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Et===null?me.memoizedState=Et=e:Et=Et.next=e,Et}function wt(){if(qe===null){var e=me.alternate;e=e!==null?e.memoizedState:null}else e=qe.next;var t=Et===null?me.memoizedState:Et.next;if(t!==null)Et=t,qe=e;else{if(e===null)throw me.alternate===null?Error(z(467)):Error(z(310));qe=e,e={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},Et===null?me.memoizedState=Et=e:Et=Et.next=e}return Et}function ud(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function _s(e){var t=Ts;return Ts+=1,ji===null&&(ji=[]),e=Cy(ji,e,t),t=me,(Et===null?t.memoizedState:Et.next)===null&&(t=t.alternate,oe.H=t===null||t.memoizedState===null?a0:l0),e}function cd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return _s(e);if(e.$$typeof===gC)return;if(e.$$typeof===Ga)return Yt(e)}throw Error(z(438,String(e)))}function yp(e){var t=null,n=me.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=me.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=ud(),me.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=hC;return t.index++,n}function gl(e,t){return typeof t=="function"?t(e):t}function mc(e){var t=wt();return Sp(t,qe,e)}function Sp(e,t,n){var a=e.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=n;var l=e.baseQueue,o=a.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}t.baseQueue=l=o,a.pending=null}if(o=e.baseState,l===null)e.memoizedState=o;else{t=l.next;var r=i=null,s=null,u=t,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(Ne&p)===p:(hl&p)===p){var f=u.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===Xo&&(c=!0);else if((hl&f)===f){u=u.next,f===Xo&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(r=s=p,i=o):s=s.next=p,me.lanes|=f,so|=f;p=u.action,Fo&&n(o,p),o=u.hasEagerState?u.eagerState:n(o,p)}else f={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(r=s=f,i=o):s=s.next=f,me.lanes|=p,so|=p;u=u.next}while(u!==null&&u!==t);if(s===null?i=o:s.next=r,!Qn(o,e.memoizedState)&&(kt=!0,c&&(n=qi,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,a.lastRenderedState=o}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Cf(e){var t=wt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);Qn(o,t.memoizedState)||(kt=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function Ry(e,t,n){var a=me,l=wt(),o=be;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!Qn((qe||l).memoizedState,n);if(i&&(l.memoizedState=n,kt=!0),l=l.queue,Cp(Dy.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||i||Et!==null&&(Et.memoizedState.tag&1)!==0,$i(e?9:8,{destroy:void 0},Oy.bind(null,a,l,n,t),null),e){if(a.flags|=2048,je===null)throw Error(z(349));o||(hl&127)!==0||Ay(a,t,n)}return n}function Ay(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=me.updateQueue,t===null?(t=ud(),me.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Oy(e,t,n,a){t.value=n,t.getSnapshot=a,By(t)&&zy(e)}function Dy(e,t,n){return n(function(){By(t)&&zy(e)})}function By(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Qn(e,n)}catch{return!0}}function zy(e){var t=$o(e,2);t!==null&&On(t,e,2)}function um(e){var t=yn();if(typeof e=="function"){var n=e;if(e=n(),Fo){ql(!0);try{n()}finally{ql(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gl,lastRenderedState:e},t}function Hy(e,t,n,a){return e.baseState=n,Sp(e,qe,typeof a=="function"?a:gl)}function Vx(e,t,n,a,l){if(fd(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};oe.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,Vy(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Vy(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var o=oe.T,i={};i.types=o!==null?o.types:null,oe.T=i;try{var r=n(l,a),s=oe.S;s!==null&&s(i,r),wb(e,t,r)}catch(u){cm(e,t,u)}finally{o!==null&&i.types!==null&&(o.types=i.types),oe.T=o}}else try{o=n(l,a),wb(e,t,o)}catch(u){cm(e,t,u)}}function wb(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Tb(e,t,a)},function(a){return cm(e,t,a)}):Tb(e,t,n)}function Tb(e,t,n){t.status="fulfilled",t.value=n,Ly(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Vy(e,n)))}function cm(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Ly(t),t=t.next;while(t!==a)}e.action=null}function Ly(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Py(e,t){return t}function Eb(e,t){if(be){var n=je.formState;if(n!==null){e:{var a=me;if(be){if(Ze){t:{for(var l=Ze,o=sa;l.nodeType!==8;){if(!o){l=null;break t}if(l=ua(l.nextSibling),l===null){l=null;break t}}o=l.data,l=o==="F!"||o==="F"?l:null}if(l){Ze=ua(l.nextSibling),a=l.data==="F!";break e}}oo(a)}a=!1}a&&(t=n[0])}}return n=yn(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Py,lastRenderedState:t},n.queue=a,n=e0.bind(null,me,a),a.dispatch=n,a=um(!1),o=Ep.bind(null,me,!1,a.queue),a=yn(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=Vx.bind(null,me,l,o,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Nb(e){var t=wt();return _y(t,qe,e)}function _y(e,t,n){if(t=Sp(e,t,Py)[0],e=mc(gl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=_s(t)}catch(i){throw i===cr?sd:i}else a=t;t=wt();var l=t.queue,o=l.dispatch;return n!==t.memoizedState&&(me.flags|=2048,$i(9,{destroy:void 0},Lx.bind(null,l,n),null)),[a,o,e]}function Lx(e,t){e.action=t}function kb(e){var t=wt(),n=qe;if(n!==null)return _y(t,n,e);wt(),t=t.memoizedState,n=wt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function $i(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=me.updateQueue,t===null&&(t=ud(),me.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Uy(){return wt().memoizedState}function pc(e,t,n,a){var l=yn();me.flags|=e,l.memoizedState=$i(1|t,{destroy:void 0},n,a===void 0?null:a)}function dd(e,t,n,a){var l=wt();a=a===void 0?null:a;var o=l.memoizedState.inst;qe!==null&&a!==null&&pp(a,qe.memoizedState.deps)?l.memoizedState=$i(t,o,n,a):(me.flags|=e,l.memoizedState=$i(1|t,o,n,a))}function Mb(e,t){pc(8390656,8,e,t)}function Cp(e,t){dd(2048,8,e,t)}function Px(e){me.flags|=4;var t=me.updateQueue;if(t===null)t=ud(),me.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gy(e){var t=wt().memoizedState;return Px({ref:t,nextImpl:e}),function(){if((Oe&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function qy(e,t){return dd(4,2,e,t)}function Iy(e,t){return dd(4,4,e,t)}function Xy(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function jy(e,t,n){n=n!=null?n.concat([e]):null,dd(4,4,Xy.bind(null,t,e),n)}function xp(){}function Fy(e,t){var n=wt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&pp(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Jy(e,t){var n=wt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&pp(t,a[1]))return a[0];if(a=e(),Fo){ql(!0);try{e()}finally{ql(!1)}}return n.memoizedState=[a,t],a}function wp(e,t,n){return n===void 0||(hl&1073741824)!==0&&(Ne&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=_0(),me.lanes|=e,so|=e,n)}function Ky(e,t,n,a){return Qn(n,t)?n:io.current!==null?(e=wp(e,n,a),Qn(e,t)||(kt=!0),e):(hl&106)===0||(hl&1073741824)!==0&&(Ne&261930)===0?(kt=!0,e.memoizedState=n):(e=_0(),me.lanes|=e,so|=e,t)}function Yy(e,t,n,a,l){var o=De.p;De.p=o!==0&&8>o?o:8;var i=oe.T,r={};r.types=i!==null?i.types:null,oe.T=r,Ep(e,!1,t,n);try{var s=l(),u=oe.S;if(u!==null&&u(r,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=Bx(s,a);cs(e,t,c,Yn(e))}else cs(e,t,a,Yn(e))}catch(p){cs(e,t,{then:function(){},status:"rejected",reason:p},Yn())}finally{De.p=o,i!==null&&r.types!==null&&(i.types=r.types),oe.T=i}}function _x(){}function dm(e,t,n,a){if(e.tag!==5)throw Error(z(476));var l=Qy(e).queue;Yy(e,l,t,Vo,n===null?_x:function(){return Zy(e),n(a)})}function Qy(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Vo,baseState:Vo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gl,lastRenderedState:Vo},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gl,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Zy(e){var t=Qy(e);t.next===null&&(t=e.alternate.memoizedState),cs(e,t.next.queue,{},Yn())}function Tp(){return Yt(or)}function $y(){return wt().memoizedState}function Wy(){return wt().memoizedState}function Ux(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Yn();e=Ql(n);var a=Zl(t,e,n);a!==null&&(On(a,t,n),rs(a,t,n)),t={cache:sp()},e.payload=t;return}t=t.return}}function Gx(e,t,n){var a=Yn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fd(e)?t0(t,n):(n=op(e,t,n,a),n!==null&&(On(n,e,a),n0(n,t,a)))}function e0(e,t,n){var a=Yn();cs(e,t,n,a)}function cs(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(fd(e))t0(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,r=o(i,n);if(l.hasEagerState=!0,l.eagerState=r,Qn(r,i))return id(e,t,l,0),je===null&&od(),!1}catch{}if(n=op(e,t,l,a),n!==null)return On(n,e,a),n0(n,t,a),!0}return!1}function Ep(e,t,n,a){if(a={lane:2,revertLane:Vp(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},fd(e)){if(t)throw Error(z(479))}else t=op(e,n,a,2),t!==null&&On(t,e,2)}function fd(e){var t=e.alternate;return e===me||t!==null&&t===me}function t0(e,t){Xi=Pc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function n0(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Uv(e,n)}}var Uc={readContext:Yt,use:cd,useCallback:ht,useContext:ht,useEffect:ht,useImperativeHandle:ht,useLayoutEffect:ht,useInsertionEffect:ht,useMemo:ht,useReducer:ht,useRef:ht,useState:ht,useDebugValue:ht,useDeferredValue:ht,useTransition:ht,useSyncExternalStore:ht,useId:ht,useHostTransitionStatus:ht,useFormState:ht,useActionState:ht,useOptimistic:ht,useMemoCache:ht,useCacheRefresh:ht,useEffectEvent:ht},a0={readContext:Yt,use:cd,useCallback:function(e,t){return yn().memoizedState=[e,t===void 0?null:t],e},useContext:Yt,useEffect:Mb,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,pc(4194308,4,Xy.bind(null,t,e),n)},useLayoutEffect:function(e,t){return pc(4194308,4,e,t)},useInsertionEffect:function(e,t){pc(4,2,e,t)},useMemo:function(e,t){var n=yn();t=t===void 0?null:t;var a=e();if(Fo){ql(!0);try{e()}finally{ql(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=yn();if(n!==void 0){var l=n(t);if(Fo){ql(!0);try{n(t)}finally{ql(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=Gx.bind(null,me,e),[a.memoizedState,e]},useRef:function(e){var t=yn();return e={current:e},t.memoizedState=e},useState:function(e){e=um(e);var t=e.queue,n=e0.bind(null,me,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:xp,useDeferredValue:function(e,t){var n=yn();return wp(n,e,t)},useTransition:function(){var e=um(!1);return e=Yy.bind(null,me,e.queue,!0,!1),yn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=me,l=yn();if(be){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),je===null)throw Error(z(349));(Ne&127)!==0||Ay(a,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,Mb(Dy.bind(null,a,o,e),[e]),a.flags|=2048,$i(9,{destroy:void 0},Oy.bind(null,a,o,n,t),null),n},useId:function(){var e=yn(),t=je.identifierPrefix;if(be){var n=Xa,a=Ia;n=(a&~(1<<32-Kn(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=_c++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=zx++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Tp,useFormState:Eb,useActionState:Eb,useOptimistic:function(e){var t=yn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ep.bind(null,me,!0,n),n.dispatch=t,[e,t]},useMemoCache:yp,useCacheRefresh:function(){return yn().memoizedState=Ux.bind(null,me)},useEffectEvent:function(e){var t=yn(),n={impl:e};return t.memoizedState=n,function(){if((Oe&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},l0={readContext:Yt,use:cd,useCallback:Fy,useContext:Yt,useEffect:Cp,useImperativeHandle:jy,useInsertionEffect:qy,useLayoutEffect:Iy,useMemo:Jy,useReducer:mc,useRef:Uy,useState:function(){return mc(gl)},useDebugValue:xp,useDeferredValue:function(e,t){var n=wt();return Ky(n,qe.memoizedState,e,t)},useTransition:function(){var e=mc(gl)[0],t=wt().memoizedState;return[typeof e=="boolean"?e:_s(e),t]},useSyncExternalStore:Ry,useId:$y,useHostTransitionStatus:Tp,useFormState:Nb,useActionState:Nb,useOptimistic:function(e,t){var n=wt();return Hy(n,qe,e,t)},useMemoCache:yp,useCacheRefresh:Wy,useEffectEvent:Gy},qx={readContext:Yt,use:cd,useCallback:Fy,useContext:Yt,useEffect:Cp,useImperativeHandle:jy,useInsertionEffect:qy,useLayoutEffect:Iy,useMemo:Jy,useReducer:Cf,useRef:Uy,useState:function(){return Cf(gl)},useDebugValue:xp,useDeferredValue:function(e,t){var n=wt();return qe===null?wp(n,e,t):Ky(n,qe.memoizedState,e,t)},useTransition:function(){var e=Cf(gl)[0],t=wt().memoizedState;return[typeof e=="boolean"?e:_s(e),t]},useSyncExternalStore:Ry,useId:$y,useHostTransitionStatus:Tp,useFormState:kb,useActionState:kb,useOptimistic:function(e,t){var n=wt();return qe!==null?Hy(n,qe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:yp,useCacheRefresh:Wy,useEffectEvent:Gy};function xf(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Fe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var fm={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Yn(),l=Ql(a);l.payload=t,n!=null&&(l.callback=n),t=Zl(e,l,a),t!==null&&(On(t,e,a),rs(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Yn(),l=Ql(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Zl(e,l,a),t!==null&&(On(t,e,a),rs(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Yn(),a=Ql(n);a.tag=2,t!=null&&(a.callback=t),t=Zl(e,a,n),t!==null&&(On(t,e,n),rs(t,e,n))}};function Rb(e,t,n,a,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,i):t.prototype&&t.prototype.isPureReactComponent?!ys(n,a)||!ys(l,o):!0}function Ab(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&fm.enqueueReplaceState(t,t.state,null)}function Jo(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Fe({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function o0(e){Ac(e)}function i0(e){console.error(e)}function r0(e){Ac(e)}function Gc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Ob(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function mm(e,t,n){return n=Ql(n),n.tag=3,n.payload={element:null},n.callback=function(){Gc(e,t)},n}function s0(e){return e=Ql(e),e.tag=3,e}function u0(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var o=a.value;e.payload=function(){return l(o)},e.callback=function(){Ob(t,n,a)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Ob(t,n,a),typeof l!="function"&&(eo===null?eo=new Set([this]):eo.add(this));var r=a.stack;this.componentDidCatch(a.value,{componentStack:r!==null?r:""})})}function Ix(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&qo(t,n,l,!0),n=Wt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return un===null?Yc():n.alternate===null&&gt===0&&(gt=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===Hc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Rf(e,a,l)),!1;case 22:return n.flags|=65536,a===Hc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Rf(e,a,l)),!1}throw Error(z(435,n.tag))}return Rf(e,a,l),Yc(),!1}if(be)return t=Wt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==tm&&(e=Error(z(422),{cause:a}),Cs(ra(e,n)))):(a!==tm&&(t=Error(z(423),{cause:a}),Cs(ra(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=ra(a,n),l=mm(e.stateNode,a,l),Sf(e,l),gt!==4&&(gt=2)),!1;var o=Error(z(520),{cause:a});if(o=ra(o,n),ps===null?ps=[o]:ps.push(o),gt!==4&&(gt=2),t===null)return!0;a=ra(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=mm(n.stateNode,a,e),Sf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(eo===null||!eo.has(o))))return n.flags|=65536,l&=-l,n.lanes|=l,l=s0(l),u0(l,e,n,a),Sf(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Np=Error(z(461)),kt=!1;function At(e,t,n,a){t.child=e===null?wy(t,null,n,a):jo(t,e.child,n,a)}function Db(e,t,n,a,l){n=n.render;var o=t.ref;if("ref"in a){var i={};for(var r in a)r!=="ref"&&(i[r]=a[r])}else i=a;return Io(t),a=hp(e,t,n,i,o,l),r=gp(),e!==null&&!kt?(bp(e,t,l),bl(e,t,l)):(be&&r&&rd(t),t.flags|=1,At(e,t,a,l),t.child)}function Bb(e,t,n,a,l){if(e===null){var o=n.type;return typeof o=="function"&&!ip(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,c0(e,t,o,a,l)):(e=cc(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Mp(e,l)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:ys,n(i,a)&&e.ref===t.ref)return bl(e,t,l)}return t.flags|=1,e=dl(o,a),e.ref=t.ref,e.return=t,t.child=e}function c0(e,t,n,a,l){if(e!==null){var o=e.memoizedProps;if(ys(o,a)&&e.ref===t.ref)if(kt=!1,t.pendingProps=a=o,Mp(e,l))(e.flags&131072)!==0&&(kt=!0);else return t.lanes=e.lanes,bl(e,t,l)}return pm(e,t,n,a,l)}function d0(e,t,n,a){var l=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~o}else a=0,t.child=null;return zb(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&fc(t,o!==null?o.cachePool:null),o!==null?xb(t,o):rm(),Ny(t);else return a=t.lanes=536870912,zb(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(fc(t,o.cachePool),xb(t,o),Wl(),t.memoizedState=null):(e!==null&&fc(t,null),rm(),Wl());return At(e,t,l,n),t.child}function ds(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function zb(e,t,n,a,l){var o=up();return o=o===null?null:{parent:Nt._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&fc(t,null),rm(),Ny(t),e!==null&&qo(e,t,a,!0),t.childLanes=l,null}function hc(e,t){return t=md({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Hb(e,t,n){return jo(t,e.child,null,n),e=hc(t,t.pendingProps),e.flags|=2,In(t),t.memoizedState=null,e}function Xx(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(be){if(a.mode==="hidden")return e=hc(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ds(null,e);if(sm(t),(e=Ze)?(e=dS(e,sa),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:lo!==null?{id:Ia,overflow:Xa}:null,retryLane:536870912,hydrationErrors:null},n=gy(e),n.return=t,t.child=n,Ut=t,Ze=null)):e=null,e===null)throw oo(t);return t.lanes=536870912,null}return hc(t,a)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(sm(t),l)if(t.flags&256)t.flags&=-257,t=Hb(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(kt||qo(e,t,n,!1),l=(n&e.childLanes)!==0,kt||l){if(io.current===null){if(a=je,a!==null&&(i=Gv(a,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,$o(e,i),On(a,e,i),Np;Yc()}t=Hb(e,t,n)}else e=o.treeContext,Ze=ua(i.nextSibling),Ut=t,be=!0,Yl=null,sa=!1,e!==null&&vy(t,e),t=hc(t,a),t.flags|=134221824;return t}return e=dl(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ti(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function pm(e,t,n,a,l){return Io(t),n=hp(e,t,n,a,void 0,l),a=gp(),e!==null&&!kt?(bp(e,t,l),bl(e,t,l)):(be&&a&&rd(t),t.flags|=1,At(e,t,n,l),t.child)}function Vb(e,t,n,a,l,o){return Io(t),t.updateQueue=null,n=My(t,a,n,l),ky(e),a=gp(),e!==null&&!kt?(bp(e,t,o),bl(e,t,o)):(be&&a&&rd(t),t.flags|=1,At(e,t,n,o),t.child)}function Lb(e,t,n,a,l){if(Io(t),t.stateNode===null){var o=Hi,i=n.contextType;typeof i=="object"&&i!==null&&(o=Yt(i)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=fm,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},dp(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?Yt(i):Hi,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(xf(t,n,i,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&fm.enqueueReplaceState(o,o.state,null),us(t,a,o,l),ss(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var r=t.memoizedProps,s=Jo(n,r);o.props=s;var u=o.context,c=n.contextType;i=Hi,typeof c=="object"&&c!==null&&(i=Yt(c));var p=n.getDerivedStateFromProps;c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(r||u!==i)&&Ab(t,o,a,i),Ul=!1;var f=t.memoizedState;o.state=f,us(t,a,o,l),ss(),u=t.memoizedState,r||f!==u||Ul?(typeof p=="function"&&(xf(t,n,p,a),u=t.memoizedState),(s=Ul||Rb(t,n,s,a,f,u,i))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),o.props=a,o.state=u,o.context=i,a=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,om(e,t),i=t.memoizedProps,c=Jo(n,i),o.props=c,p=t.pendingProps,f=o.context,u=n.contextType,s=Hi,typeof u=="object"&&u!==null&&(s=Yt(u)),r=n.getDerivedStateFromProps,(u=typeof r=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||f!==s)&&Ab(t,o,a,s),Ul=!1,f=t.memoizedState,o.state=f,us(t,a,o,l),ss();var d=t.memoizedState;i!==p||f!==d||Ul||e!==null&&e.dependencies!==null&&zc(e.dependencies)?(typeof r=="function"&&(xf(t,n,r,a),d=t.memoizedState),(c=Ul||Rb(t,n,c,a,f,d,s)||e!==null&&e.dependencies!==null&&zc(e.dependencies))?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,d,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,d,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=d),o.props=a,o.state=d,o.context=s,a=c):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,Ti(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=jo(t,e.child,null,l),t.child=jo(t,null,n,l)):At(e,t,n,l),t.memoizedState=o.state,e=t.child):e=bl(e,t,l),e}function Pb(e,t,n,a){return Go(),t.flags|=256,At(e,t,n,a),t.child}var hm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function gm(e){return{baseLanes:e,cachePool:Sy()}}function bm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=jn),e}function f0(e,t,n){var a=t.pendingProps,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(Zt.current&2)!==0),i&&(l=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(be){if(l?$l(t):Wl(),(e=Ze)?(e=dS(e,sa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:lo!==null?{id:Ia,overflow:Xa}:null,retryLane:536870912,hydrationErrors:null},n=gy(e),n.return=t,t.child=n,Ut=t,Ze=null)):e=null,e===null)throw oo(t);return Up(e)?t.lanes=32:t.lanes=536870912,null}return o=a.children,a=a.fallback,l?(Wl(),l=t.mode,o=md({mode:"hidden",children:o},l),a=Lo(a,l,n,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=gm(n),a.childLanes=bm(e,i,n),t.memoizedState=hm,ds(null,a)):($l(t),kp(t,o))}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(s!==null)return jx(e,t,o,i,a,s,r,n)}return l?(Wl(),l=a.fallback,o=t.mode,r=e.child,s=r.sibling,a=dl(r,{mode:"hidden",children:a.children}),a.subtreeFlags=r.subtreeFlags&1206910976,s!==null?l=dl(s,l):(l=Lo(l,o,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,ds(null,a),a=t.child,l=e.child.memoizedState,l===null?l=gm(n):(o=l.cachePool,o!==null?(r=Nt._currentValue,o=o.parent!==r?{parent:r,pool:r}:o):o=Sy(),l={baseLanes:l.baseLanes|n,cachePool:o}),a.memoizedState=l,a.childLanes=bm(e,i,n),t.memoizedState=hm,ds(e.child,a)):($l(t),n=e.child,e=n.sibling,n=dl(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function kp(e,t){return t=md({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function md(e,t){return e=An(22,e,null,t),e.lanes=0,e}function Qu(e,t,n){return jo(t,e.child,null,n),e=kp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function jx(e,t,n,a,l,o,i,r){if(n)return t.flags&256?($l(t),t.flags&=-257,Qu(e,t,r)):t.memoizedState!==null?(Wl(),t.child=e.child,t.flags|=128,null):(Wl(),o=l.fallback,i=t.mode,l=md({mode:"visible",children:l.children},i),o=Lo(o,i,r,null),o.flags|=2,l.return=t,o.return=t,l.sibling=o,t.child=l,jo(t,e.child,null,r),l=t.child,l.memoizedState=gm(r),l.childLanes=bm(e,a,r),t.memoizedState=hm,ds(null,l));if($l(t),Up(o)){if(a=o.nextSibling&&o.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(l=Error(z(419)),l.stack="",l.digest=a,Cs({value:l,source:null,stack:null})),Qu(e,t,r)}if(kt||qo(e,t,r,!1),a=(r&e.childLanes)!==0,kt||a){if(io.current!==null)return Qu(e,t,r);if(a=je,a!==null&&(l=Gv(a,r),l!==0&&l!==i.retryLane))throw i.retryLane=l,$o(e,l),On(a,e,l),Np;return qm(o)||Yc(),Qu(e,t,r)}return qm(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,Ze=ua(o.nextSibling),Ut=t,be=!0,Yl=null,sa=!1,e!==null&&vy(t,e),t=kp(t,l.children),t.flags|=134221824,t)}function _b(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),dc(e.return,t,n)}function Ub(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Lc(n)===null&&(t=e),e=e.sibling}return t}function Zu(e,t,n,a,l,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=l,i.treeForkCount=o)}function wf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function vm(e,t,n){var a=t.pendingProps,l=a.revealOrder,o=a.tail;a=a.children;var i=Zt.current;if(t.flags&128)return ws(t,i),null;var r=(i&2)!==0;if(r?(i=i&1|2,t.flags|=128):i&=1,ws(t,i),l==="backwards"&&e!==null?(wf(e),At(e,t,a,n),wf(e)):At(e,t,a,n),a=be?Ss:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_b(e,n,t);else if(e.tag===19)_b(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=Ub(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,wf(t)),Zu(t,!0,l,null,o,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Lc(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Zu(t,!0,n,null,o,a);break;case"together":Zu(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Ub(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Zu(t,!1,l,n,o,a)}return t.child}function Gb(e,t,n){var a=t.pendingProps;return Xl(t,t.type,a.value),At(e,t,a.children,n),t.child}function bl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),so|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(qo(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=dl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=dl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mp(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&zc(e)))}function Fx(e,t,n){switch(t.tag){case 3:Nc(t,t.stateNode.containerInfo),Xl(t,Nt,e.memoizedState.cache),Go();break;case 27:case 5:jf(t);break;case 4:Nc(t,t.stateNode.containerInfo);break;case 10:Xl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,sm(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return $l(t),t.flags|=128,null;a=qo(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?f0(e,t,n):($l(t),e=bl(e,t,n),e!==null?e.sibling:null)}$l(t);break;case 19:if(t.flags&128)return vm(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(qo(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return vm(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ws(t,Zt.current),a)break;return null;case 22:return t.lanes=0,d0(e,t,n,t.pendingProps);case 24:Xl(t,Nt,e.memoizedState.cache)}return bl(e,t,n)}function m0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)kt=!0;else{if(!Mp(e,n)&&(t.flags&128)===0)return kt=!1,Fx(e,t,n);kt=(e.flags&131072)!==0}else kt=!1,be&&(t.flags&1048576)!==0&&by(t,Ss,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Do(t.elementType),t.type=e,typeof e=="function")ip(e)?(a=Jo(e,a),t.tag=1,t=Lb(null,t,e,a,n)):(t.tag=0,t=pm(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===Jm){t.tag=11,t=Db(null,t,e,a,n);break e}else if(l===Km){t.tag=14,t=Bb(null,t,e,a,n);break e}else if(l===Ga){t.tag=10,t.type=e,t=Gb(null,t,n);break e}}throw t=If(e)||e,Error(z(306,t,""))}}return t;case 0:return pm(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Jo(a,t.pendingProps),Lb(e,t,a,l,n);case 3:e:{if(Nc(t,t.stateNode.containerInfo),e===null)throw Error(z(387));a=t.pendingProps;var o=t.memoizedState;l=o.element,om(e,t),us(t,a,null,n);var i=t.memoizedState;if(a=i.cache,Xl(t,Nt,a),a!==o.cache&&am(t,[Nt],n,!0),ss(),a=i.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Pb(e,t,a,n);break e}else if(a!==l){l=ra(Error(z(424)),t),Cs(l),t=Pb(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ze=ua(e.firstChild),Ut=t,be=!0,Yl=null,sa=!0,n=wy(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Go(),a===l){t=bl(e,t,n);break e}At(e,t,a,n)}t=t.child}return t;case 26:return Ti(e,t),e===null?(n=pv(t.type,null,t.pendingProps,null))?t.memoizedState=n:be||(t.stateNode=nS(t.type,t.pendingProps,Kl.current,t)):t.memoizedState=pv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return jf(t),e===null&&be&&(a=t.stateNode=fS(t.type,t.pendingProps,Kl.current),Ut=t,sa=!0,l=Ze,co(t.type)?(Im=l,Ze=ua(a.firstChild)):Ze=l),At(e,t,t.pendingProps.children,n),Ti(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&be&&((l=a=Ze)&&(a=Pw(a,t.type,t.pendingProps,sa),a!==null?(t.stateNode=a,Ut=t,Ze=ua(a.firstChild),sa=!1,l=!0):l=!1),l||oo(t)),jf(t),l=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,_m(l,o)?a=null:i!==null&&_m(l,i)&&(t.flags|=32),t.memoizedState!==null&&(l=hp(e,t,Hx,null,null,n),or._currentValue=l),Ti(e,t),At(e,t,a,n),t.child;case 6:return e===null&&be&&((e=n=Ze)&&(n=_w(n,t.pendingProps,sa),n!==null?(t.stateNode=n,Ut=t,Ze=null,e=!0):e=!1),e||oo(t)),null;case 13:return f0(e,t,n);case 4:return Nc(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=jo(t,null,a,n):At(e,t,a,n),t.child;case 11:return Db(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,Ti(e,t),At(e,t,a,n),t.child;case 8:return At(e,t,t.pendingProps.children,n),t.child;case 12:return At(e,t,t.pendingProps.children,n),t.child;case 10:return Gb(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,Io(t),l=Yt(l),a=a(l),t.flags|=1,At(e,t,a,n),t.child;case 14:return Bb(e,t,t.type,t.pendingProps,n);case 15:return c0(e,t,t.type,t.pendingProps,n);case 19:return vm(e,t,n);case 31:return Xx(e,t,n);case 22:return d0(e,t,n,t.pendingProps);case 24:return Io(t),a=Yt(Nt),e===null?(l=up(),l===null&&(l=je,o=sp(),l.pooledCache=o,o.refCount++,o!==null&&(l.pooledCacheLanes|=n),l=o),t.memoizedState={parent:a,cache:l},dp(t),Xl(t,Nt,l)):((e.lanes&n)!==0&&(om(e,t),us(t,null,null,n),ss()),l=e.memoizedState,o=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Xl(t,Nt,a)):(a=o.cache,Xl(t,Nt,a),a!==l.cache&&am(t,[Nt],n,!0))),At(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:be&&rd(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:Ti(e,t),At(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function sl(e){e.flags|=4}function Tf(e,t,n,a,l){var o;if((o=(e.mode&32)!==0)&&(o=n===null?bv(t,a):bv(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(q0())e.flags|=8192;else throw _o=Hc,cp}else e.flags&=-16777217}function qb(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!gS(t))if(q0())e.flags|=8192;else throw _o=Hc,cp}function $u(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Pv():536870912,e.lanes|=t,Wi|=t)}function Kr(e,t){if(!be)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Jx(e,t,n){var a=t.pendingProps;switch(rp(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(t),null;case 1:return Qe(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),fl(Nt),Yi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(xi(t)?sl(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,yf())),Qe(t),null;case 26:var l=t.type,o=t.memoizedState;return e===null?(sl(t),o!==null?(Qe(t),qb(t,o)):(Qe(t),Tf(t,l,null,a,n))):o?o!==e.memoizedState?(sl(t),Qe(t),qb(t,o)):(Qe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&sl(t),Qe(t),Tf(t,l,e,a,n)),null;case 27:if(kc(t),n=Kl.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&sl(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Qe(t),t.subtreeFlags&=-33554433,null}e=ja.current,xi(t)?hb(t,e):(e=fS(l,a,n),t.stateNode=e,sl(t))}return Qe(t),t.subtreeFlags&=-33554433,null;case 5:if(kc(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&sl(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Qe(t),t.subtreeFlags&=-33554433,null}if(o=ja.current,xi(t))hb(t,o);else{var i=ks(Kl.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?i.createElement(l,{is:a.is}):i.createElement(l)}}o[Kt]=t,o[Bn]=a;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch($t(o,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&sl(t)}}return Qe(t),t.subtreeFlags&=-33554433,Tf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&sl(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(z(166));if(e=Kl.current,xi(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Ut,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Kt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||eS(e.nodeValue,n)),e||oo(t,!0)}else e=ks(e).createTextNode(a),e[Kt]=t,t.stateNode=e}return Qe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=xi(t),n!==null){if(e===null){if(!a)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[Kt]=t}else Go(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Qe(t),e=!1}else n=yf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(In(t),t):(In(t),null);if((t.flags&128)!==0)throw Error(z(558))}return Qe(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=xi(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(z(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(z(317));l[Kt]=t}else Go(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Qe(t),l=!1}else l=yf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(In(t),t):(In(t),null)}return In(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),$u(t,t.updateQueue),Qe(t),null);case 4:return Yi(),e===null&&Lp(t.stateNode.containerInfo),t.flags|=67108864,Qe(t),null;case 10:return fl(t.type),Qe(t),null;case 19:if(mp(t),a=t.memoizedState,a===null)return Qe(t),null;if(l=(t.flags&128)!==0,o=a.rendering,o===null)if(l)Kr(a,!1);else{if(gt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Lc(e),o!==null){for(t.flags|=128,Kr(a,!1),e=o.updateQueue,t.updateQueue=e,$u(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)hy(n,e),n=n.sibling;return ws(t,Zt.current&1|2),be&&ul(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Fn()>Jc&&(t.flags|=128,l=!0,Kr(a,!1),t.lanes=4194304)}else{if(!l)if(e=Lc(o),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,$u(t,e),Kr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!o.alternate&&!be)return Qe(t),null}else 2*Fn()-a.renderingStartTime>Jc&&n!==536870912&&(t.flags|=128,l=!0,Kr(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Fn(),e.sibling=null,o=Zt.current,o=l?o&1|2:o&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||be?ws(t,o):(n=o,$e(Wt,t),$e(Zt,n),un===null&&(un=t)),be&&ul(t,a.treeForkCount),e}return Qe(t),null;case 22:case 23:return In(t),fp(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Qe(t),t.subtreeFlags&6&&(t.flags|=8192)):Qe(t),n=t.updateQueue,n!==null&&$u(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Qt(Po),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),fl(Nt),Qe(t),null;case 25:return null;case 30:return t.flags|=33554432,Qe(t),null}throw Error(z(156,t.tag))}function Kx(e,t){switch(rp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return fl(Nt),Yi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return kc(t),null;case 31:if(t.memoizedState!==null){if(In(t),t.alternate===null)throw Error(z(340));Go()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(In(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));Go()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return mp(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Yi(),null;case 10:return fl(t.type),null;case 22:case 23:return In(t),fp(),e!==null&&Qt(Po),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return fl(Nt),null;case 25:return null;default:return null}}function p0(e,t){switch(rp(t),t.tag){case 3:fl(Nt),Yi();break;case 26:case 27:case 5:kc(t);break;case 4:Yi();break;case 31:t.memoizedState!==null&&In(t);break;case 13:In(t);break;case 19:mp(t);break;case 10:fl(t.type);break;case 22:case 23:In(t),fp(),e!==null&&Qt(Po);break;case 24:fl(Nt)}}function Us(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var o=n.create,i=n.inst;a=o(),i.destroy=a}n=n.next}while(n!==l)}}catch(r){Ue(t,t.return,r)}}function ro(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var o=l.next;a=o;do{if((a.tag&e)===e){var i=a.inst,r=i.destroy;if(r!==void 0){i.destroy=void 0,l=t;var s=n,u=r;try{u()}catch(c){Ue(l,s,c)}}}a=a.next}while(a!==o)}}catch(c){Ue(t,t.return,c)}}function h0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ey(t,n)}catch(a){Ue(e,e.return,a)}}}function g0(e,t,n){n.props=Jo(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Ue(e,t,a)}}function _a(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,o=pl(e.memoizedProps,l);(l.ref===null||l.ref.name!==o)&&(l.ref=iS(o)),a=l.ref;break;case 7:if(e.stateNode===null){var i=new Zn(e);Dn(e.child,!1,Vw,i,void 0,void 0),e.stateNode=i}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(r){Ue(e,t,r)}}function Jt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){Ue(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){Ue(e,t,l)}else n.current=null}function qc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)cS(e.stateNode,t[n])}function Ib(e){for(var t=e.return;t!==null&&(Ap(t)&&cS(e.stateNode,t.stateNode),!Rp(t));)t=t.return}function fs(e){for(var t=e.return;t!==null&&(Ap(t)&&Lw(e.stateNode,t.stateNode),!Rp(t));)t=t.return}function Rp(e){return e.tag===5||e.tag===3||e.tag===27}function Ap(e){return e&&e.tag===7&&e.stateNode!==null}function ym(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){Ue(e,e.return,l)}}function Ef(e,t,n){try{var a=e.stateNode;vw(a,e.type,n,t),a[Bn]=t}catch(l){Ue(e,e.return,l)}}function b0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&co(e.type)||e.tag===4}function Nf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||b0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&co(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Sm(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=qa)),qc(e,a),Ae=!0;else if(l!==4&&(l===27&&(qc(e,a),a=null,co(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Sm(e,t,n,a),e=e.sibling;e!==null;)Sm(e,t,n,a),e=e.sibling}function Ic(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),qc(e,a),Ae=!0;else if(l!==4&&(l===27&&(qc(e,a),a=null,co(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ic(e,t,n,a),e=e.sibling;e!==null;)Ic(e,t,n,a),e=e.sibling}function v0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);$t(t,a,n),t[Kt]=e,t[Bn]=n}catch(o){Ue(e,e.return,o)}}var Xc=!1,Xn=null;function Xb(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Xc=!0)}var Ua=null;function jb(){var e=Ua;return Ua=null,e}var Rn=0;function dr(e,t,n,a,l){return Rn=0,y0(e.child,t,n,a,l)}function y0(e,t,n,a,l){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(a!==null){var r=Um(i);a.push(r),r.view&&(o=!0)}else o||Um(i).view&&(o=!0);Xc=!0,aS(i,Rn===0?t:t+"_"+Rn,n),Rn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||y0(e.child,t,n,a,l)&&(o=!0));e=e.sibling}return o}function Ja(e,t){for(;e!==null;)e.tag===5?lS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ja(e.child,t)),e=e.sibling}function gc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(gc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=Sl(t.default,t.share),t!=="none"&&(dr(e,n,t,null,!1)||Ja(e.child,!1))}e=e.sibling}}function Cm(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=pl(a,n),o=Sl(a.default,n.paired?a.share:a.enter);o!=="none"?dr(e,l,o,null,!1)?(gc(e),n.paired||t||er(e,a.onEnter)):Ja(e.child,!1):gc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Cm(e,t),e=e.sibling;else gc(e)}function xm(e){if(Xn!==null&&Xn.size!==0){var t=Xn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var o=Sl(n.default,n.share);if(o!=="none"&&(dr(e,a,o,null,!1)?(o=e.stateNode,l.paired=o,o.paired=l,er(e,n.onShare)):Ja(e.child,!1)),t.delete(a),t.size===0)break}}}xm(e)}e=e.sibling}}}function wm(e){if(e.tag===30){var t=e.memoizedProps,n=pl(t,e.stateNode),a=Xn!==null?Xn.get(n):void 0,l=Sl(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(dr(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,Xn.delete(n),er(e,t.onShare)):er(e,t.onExit):Ja(e.child,!1)),Xn!==null&&xm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)wm(e),e=e.sibling;else Xn!==null&&xm(e)}function S0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=pl(t,e.stateNode);t=Sl(t.default,t.update),e.flags&=-5,t!=="none"&&dr(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&S0(e);e=e.sibling}}function Tm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ja(e.child,!1))}Tm(e)}e=e.sibling}}function bc(e){if(e.tag===30)e.stateNode.paired=null,Ja(e.child,!1),Tm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)bc(e),e=e.sibling;else Tm(e)}function C0(e){for(e=e.child;e!==null;)e.tag===30?Ja(e.child,!1):(e.subtreeFlags&33554432)!==0&&C0(e),e=e.sibling}function Op(e,t,n,a,l,o,i){for(var r=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&Rn<o.length){var u=o[Rn],c=Um(s);(u.view||c.view)&&(r=!0);var p;if(p=(e.flags&4)===0)if(c.clip)p=!0;else{p=u.rect;var f=c.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&aS(s,Rn===0?n:n+"_"+Rn,l),r&&(e.flags&4)!==0||(Ua===null&&(Ua=[]),Ua.push(s,Rn===0?a:a+"_"+Rn,t.memoizedProps)),Rn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:Op(e,t.child,n,a,l,o,i)&&(r=!0));t=t.sibling}return r}function x0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=pl(n,a),o=Sl(n.default,n.update);if(t){a=a.clones;var i=a===null?null:a.map(Tw)}else i=e.memoizedState,e.memoizedState=null;a=e;var r=e.child;Rn=0,l=Op(a,r,l,l,o,i,!1),(e.flags&4)!==0&&l&&(t||er(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&x0(e,t);e=e.sibling}}var Lt=!1,He=!1,Va=!1,kf=!1,Fb=typeof WeakSet=="function"?WeakSet:Set,Pt=null,La=!1,ns=!1,jc=!1,Em=!1;function Yx(e,t,n){if(e=e.containerInfo,Lm=ir,e=ry(e),ap(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var o=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var r=0,s=-1,u=-1,c=0,p=0,f=e,d=null;t:for(;;){for(var g;f!==a||o!==0&&f.nodeType!==3||(s=r+o),f!==i||l!==0&&f.nodeType!==3||(u=r+l),f.nodeType===3&&(r+=f.nodeValue.length),(g=f.firstChild)!==null;)d=f,f=g;for(;;){if(f===e)break t;if(d===a&&++c===o&&(s=r),d===i&&++p===l&&(u=r),(g=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=g}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Pm={focusedElem:e,selectionRange:a},ir=!1,n=(n&335544064)===n,Pt=t,t=n?9270:1024;Pt!==null;){if(e=Pt,n&&(a=e.deletions,a!==null))for(o=0;o<a.length;o++)n&&wm(a[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&Xb(e),Wu(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&wm(a),Wu(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Xb(e),Wu(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,Pt=a):(n&&S0(e),Wu(n))}}Xn=null}function Wu(e){for(;Pt!==null;){var t=Pt,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var o=t.stateNode;try{var i=Jo(t.type,l);n=o.getSnapshotBeforeUpdate(i,a),o.__reactInternalSnapshotBeforeUpdate=n}catch(r){Ue(t,t.return,r)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Gm(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Gm(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=pl(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=Sl(l.default,l.update),l!=="none"&&dr(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(z(163))}if(a=t.sibling,a!==null){a.return=t.return,Pt=a;break}Pt=t.return}}function w0(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Pa(e,n),a&4&&Us(5,n);break;case 1:if(Pa(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Ue(n,n.return,i)}else{var l=Jo(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Ue(n,n.return,i)}}a&64&&h0(n),a&512&&_a(n,n.return);break;case 3:if(Pa(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ey(e,t)}catch(i){Ue(n,n.return,i)}}break;case 27:t===null&&a&4&&v0(n);case 26:case 5:Pa(e,n),t===null&&a&4&&ym(n),a&512&&_a(n,n.return);break;case 12:Pa(e,n);break;case 31:Pa(e,n),a&4&&k0(e,n);break;case 13:Pa(e,n),a&4&&M0(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=rw.bind(null,n),Uw(e,n))));break;case 22:if(a=n.memoizedState!==null||Lt,!a){var o=t!==null&&t.memoizedState!==null||He;t=Lt,l=He,Lt=a,(He=o)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Sa(e,n,a)):Pa(e,n),Lt=t,He=l}break;case 30:Pa(e,n),a&512&&_a(n,n.return);break;case 7:a&512&&_a(n,n.return);default:Pa(e,n)}}function Nm(e,t){for(e=e.child;e!==null;)T0(e,t),e=e.sibling}function T0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;l.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Ue(e,e.return,s)}km(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ae=!0}catch(s){Ue(e,e.return,s)}break;case 18:try{var r=e.stateNode;t?sv(r,!0):sv(e.stateNode,!1)}catch(s){Ue(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Nm(e,t);break;default:Nm(e,t)}}function km(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:T0(n,a);break e;case 22:n.memoizedState===null&&km(n,a);break e;default:km(n,a)}}e=e.sibling}}function E0(e){var t=e.alternate;t!==null&&(e.alternate=null,E0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&td(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var it=null,kn=!1;function ya(e,t,n){for(n=n.child;n!==null;)N0(e,t,n),n=n.sibling}function N0(e,t,n){if(Jn&&typeof Jn.onCommitFiberUnmount=="function")try{Jn.onCommitFiberUnmount(Bs,n)}catch{}switch(n.tag){case 26:He||Jt(n,t),ya(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!He&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:He||Jt(n,t),fs(n);var a=it,l=kn;co(n.type)&&(it=n.stateNode,kn=!1),ya(e,t,n),mS(n.stateNode,n.type,n.memoizedProps),it=a,kn=l;break;case 5:He||Jt(n,t),fs(n);case 6:if(n.tag===6&&fs(n),a=it,l=kn,it=null,ya(e,t,n),it=a,kn=l,it!==null)if(kn)try{(it.nodeType===9?it.body:it.nodeName==="HTML"?it.ownerDocument.body:it).removeChild(n.stateNode),Ae=!0}catch(o){Ue(n,t,o)}else try{it.removeChild(n.stateNode),Ae=!0}catch(o){Ue(n,t,o)}break;case 18:it!==null&&(kn?(e=it,rv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),rr(e)):rv(it,n.stateNode));break;case 4:a=it,l=kn,it=n.stateNode.containerInfo,kn=!0,ya(e,t,n),it=a,kn=l;break;case 0:case 11:case 14:case 15:ro(2,n,t),He||ro(4,n,t),ya(e,t,n);break;case 1:He||(Jt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&g0(n,t,a)),ya(e,t,n);break;case 21:ya(e,t,n);break;case 22:He=(a=He)||n.memoizedState!==null,ya(e,t,n),He=a;break;case 30:Jt(n,t),ya(e,t,n);break;case 7:He||Jt(n,t),ya(e,t,n);break;default:ya(e,t,n)}}function k0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{rr(e)}catch(n){Ue(t,t.return,n)}}}function M0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{rr(e)}catch(n){Ue(t,t.return,n)}}function Qx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Fb),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Fb),t;default:throw Error(z(435,e.tag))}}function ec(e,t){var n=Qx(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=sw.bind(null,e,a);a.then(l,l)}})}function bn(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var o=a[l],i=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if(co(s.type)){it=s.stateNode,kn=!1;break e}break;case 5:it=s.stateNode,kn=!1;break e;case 3:case 4:it=s.stateNode.containerInfo,kn=!0;break e}s=s.return}if(it===null)throw Error(z(160));N0(i,r,o),it=null,kn=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)R0(t,e,n),t=t.sibling}var Ca=null;function R0(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var o=0;o<a.length;o++){var i=a[o];i.ref.impl=i.nextImpl}bn(t,e,n),vn(e),l&4&&(ro(3,e,e.return),Us(3,e),ro(5,e,e.return));break;case 1:bn(t,e,n),vn(e),l&512&&(He||a===null||Jt(a,a.return)),l&64&&Lt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Ca,bn(t,e,n),vn(e),l&512&&(He||a===null||Jt(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(Lt)e.stateNode=nS(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=o.ownerDocument||o;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[Vs]||a[Kt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),$t(a,t,n),a[Kt]=e,_t(a),t=a;break e;case"link":if(o=gv("link","href",l).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}a=l.createElement(t),$t(a,t,n),l.head.appendChild(a);break;case"meta":if(o=gv("meta","content",l).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}a=l.createElement(t),$t(a,t,n),l.head.appendChild(a);break;default:throw Error(z(468,t))}a[Kt]=e,_t(a),t=a}e.stateNode=t}else Lt||Xm(o,e.type,e.stateNode);else e.stateNode=hv(o,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||He||t.parentNode.removeChild(t)):l.count--,n===null?Lt||Xm(o,e.type,e.stateNode):hv(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Ef(e,e.memoizedProps,a.memoizedProps);break;case 27:bn(t,e,n),vn(e),l&512&&(He||a===null||Jt(a,a.return)),a!==null&&l&4&&Ef(e,e.memoizedProps,a.memoizedProps);break;case 5:if(o=Va,Va=!1,bn(t,e,n),Va=o,vn(e),l&512&&(He||a===null||Jt(a,a.return)),e.flags&32){t=e.stateNode;try{Zi(t,""),Ae=!0}catch(c){Ue(e,e.return,c)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,Ef(e,t,a!==null?a.memoizedProps:t)),l&1024&&(kf=!0);break;case 6:if(bn(t,e,n),vn(e),l&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Ae=!0}catch(c){Ue(e,e.return,c)}}break;case 3:if(Ae=!1,Cc=null,o=Ca,Ca=Ms(t.containerInfo),bn(t,e,n),Ca=o,vn(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{rr(t.containerInfo)}catch(c){Ue(e,e.return,c)}kf&&(kf=!1,A0(e)),Ae=!1;break;case 4:l=Va,Va=Lt,a=$g(),o=Ca,Ca=Ms(e.stateNode.containerInfo),bn(t,e,n),vn(e),Ca=o,Ae&&ns&&(jc=!0),Ae=a,Va=l;break;case 12:bn(t,e,n),vn(e);break;case 31:bn(t,e,n),vn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ec(e,t)));break;case 13:bn(t,e,n),vn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(pd=Fn()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ec(e,t)));break;case 22:o=e.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var r=Lt,s=He,u=Va;Lt=r||o,Va=u||o,He=s||i,bn(t,e,n),He=s,Va=u,Lt=r,vn(e),l&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||a===null||i||Lt||He||(t=i||He,n=Lt,a=He,Lt=o||Lt,He=t,Pl(e,2),Lt=n,He=a),!o&&Va||Nm(e,o)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ec(e,n))));break;case 19:bn(t,e,n),vn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ec(e,t)));break;case 30:l&512&&(He||a===null||Jt(a,a.return)),l=$g(),o=ns,i=(n&335544064)===n,r=e.memoizedProps,ns=i&&Sl(r.default,r.update)!=="none",bn(t,e,n),vn(e),i&&a!==null&&Ae&&(e.flags|=4),ns=o,Ae=l;break;case 21:break;case 7:l&512&&(He||a===null||Jt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:bn(t,e,n),vn(e)}}function vn(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(b0(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(Ap(l)){var o=l.stateNode;a===null?a=[o]:a.push(o)}if(Rp(l))break;l=l.return}var i=a;if(n==null)throw Error(z(160));switch(n.tag){case 27:var r=n.stateNode,s=Nf(e);Ic(e,s,r,i);break;case 5:var u=n.stateNode;n.flags&32&&(Zi(u,""),n.flags&=-33);var c=Nf(e);Ic(e,c,u,i);break;case 3:case 4:var p=n.stateNode.containerInfo,f=Nf(e);Sm(e,f,p,i);break;default:throw Error(z(161))}}catch(d){Ue(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function A0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;A0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ir=!0,t.reset(),ir=!1),e=e.sibling}}function wi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)O0(t,e),t=t.sibling;else x0(t,!1)}function O0(e,t){var n=e.alternate;if(n===null)Cm(e,!1);else switch(e.tag){case 3:if(Em=La=!1,jb(),wi(t,e),!La&&!jc){if(e=Ua,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];lS(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Em=!0}Ua=null;break;case 5:wi(t,e);break;case 4:a=La,La=!1,wi(t,e),La&&(jc=!0),La=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Cm(e,!1):wi(t,e));break;case 30:a=La,l=jb(),La=!1,wi(t,e),La&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=pl(o,i),i=pl(n.memoizedProps,i);var r=Sl(o.default,o.update);r==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,Rn=0,t=Op(e,n,t,i,r,o,!0),Rn!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(er(e,e.memoizedProps.onUpdate),Ua=l):l!==null&&(l.push.apply(l,Ua),Ua=l),La=(e.flags&32)!==0?!0:a;break;default:wi(t,e)}}function Pa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)w0(e,t.alternate,t),t=t.sibling}function Pl(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:ro(4,n,n.return),Pl(n,a);break;case 1:Jt(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&g0(n,n.return,l),Pl(n,a);break;case 27:(a&2)!==0&&mS(n.stateNode,n.type,n.memoizedProps);case 5:Jt(n,n.return),n.tag!==5&&n.tag!==27||fs(n),Pl(n,a);break;case 6:fs(n);break;case 26:Jt(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||He||l.parentNode.removeChild(l),Pl(n,a);break;case 22:n.memoizedState===null&&Pl(n,a);break;case 30:Jt(n,n.return),Pl(n,a);break;case 7:Jt(n,n.return);default:Pl(n,a)}e=e.sibling}}function Sa(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,o=t,i=o.flags,r=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:Sa(l,o,n),Us(4,o);break;case 1:if(Sa(l,o,n),a=o,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(c){Ue(a,a.return,c)}if(a=o,l=a.updateQueue,l!==null){var s=a.stateNode;try{var u=l.shared.hiddenCallbacks;if(u!==null)for(l.shared.hiddenCallbacks=null,l=0;l<u.length;l++)Ty(u[l],s)}catch(c){Ue(a,a.return,c)}}r&&i&64&&h0(o),_a(o,o.return);break;case 27:(n&2)!==0&&v0(o);case 5:o.tag!==5&&o.tag!==27||Ib(o),Sa(l,o,n),r&&a===null&&i&4&&ym(o),_a(o,o.return);break;case 6:Ib(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||Lt||Xm(Ms(s.ownerDocument),o.type,s),Sa(l,o,n),r&&a===null&&i&4&&ym(o),_a(o,o.return);break;case 12:Sa(l,o,n);break;case 31:Sa(l,o,n),r&&i&4&&k0(l,o);break;case 13:Sa(l,o,n),r&&i&4&&M0(l,o);break;case 22:o.memoizedState===null&&Sa(l,o,n),_a(o,o.return);break;case 30:Sa(l,o,n),_a(o,o.return);break;case 7:_a(o,o.return);default:Sa(l,o,n)}t=t.sibling}}function Dp(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ps(n))}function Bp(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ps(e))}function na(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)D0(e,t,n,a),t=t.sibling;else l&&C0(t)}function D0(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&bc(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:na(e,t,n,a),o&2048&&Us(9,t);break;case 1:na(e,t,n,a);break;case 3:na(e,t,n,a),l&&Em&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&Ps(o)));break;case 12:if(o&2048){na(e,t,n,a),o=t.stateNode;try{var i=t.memoizedProps,r=i.id,s=i.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(u){Ue(t,t.return,u)}}else na(e,t,n,a);break;case 31:na(e,t,n,a);break;case 13:na(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?(l&&r!==null&&r.memoizedState===null&&bc(r),i._visibility&2?na(e,t,n,a):ms(e,t)):(l&&r!==null&&r.memoizedState!==null&&bc(t),i._visibility&2?na(e,t,n,a):(i._visibility|=2,Ei(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Dp(r,t);break;case 24:na(e,t,n,a),o&2048&&Bp(t.alternate,t);break;case 30:l&&(o=t.alternate,o!==null&&(Ja(o.child,!0),Ja(t.child,!0))),na(e,t,n,a);break;default:na(e,t,n,a)}}function Ei(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,r=n,s=a,u=i.flags;switch(i.tag){case 0:case 11:case 15:Ei(o,i,r,s,l),Us(8,i);break;case 23:break;case 22:var c=i.stateNode;i.memoizedState!==null?c._visibility&2?Ei(o,i,r,s,l):ms(o,i):(c._visibility|=2,Ei(o,i,r,s,l)),l&&u&2048&&Dp(i.alternate,i);break;case 24:Ei(o,i,r,s,l),l&&u&2048&&Bp(i.alternate,i);break;default:Ei(o,i,r,s,l)}t=t.sibling}}function ms(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:ms(n,a),l&2048&&Dp(a.alternate,a);break;case 24:ms(n,a),l&2048&&Bp(a.alternate,a);break;default:ms(n,a)}t=t.sibling}}var Bo=8192;function Ao(e,t,n){if(e.subtreeFlags&Bo)for(e=e.child;e!==null;)B0(e,t,n),e=e.sibling}function B0(e,t,n){switch(e.tag){case 26:Ao(e,t,n),e.flags&Bo&&(e.memoizedState!==null?eT(n,Ca,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&vv(n,e)));break;case 5:Ao(e,t,n),e.flags&Bo&&(e=e.stateNode,(t&335544128)===t&&vv(n,e));break;case 3:case 4:var a=Ca;Ca=Ms(e.stateNode.containerInfo),Ao(e,t,n),Ca=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Bo,Bo=16777216,Ao(e,t,n),Bo=a):Ao(e,t,n));break;case 30:if((e.flags&Bo)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,Xn===null&&(Xn=new Map),Xn.set(a,l)}Ao(e,t,n);break;default:Ao(e,t,n)}}function z0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Pt=a,V0(a,e)}z0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)H0(e),e=e.sibling}function H0(e){switch(e.tag){case 0:case 11:case 15:Yr(e),e.flags&2048&&ro(9,e,e.return);break;case 3:Yr(e);break;case 12:Yr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,vc(e)):Yr(e);break;default:Yr(e)}}function vc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Pt=a,V0(a,e)}z0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ro(8,t,t.return),vc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,vc(t));break;default:vc(t)}e=e.sibling}}function V0(e,t){for(;Pt!==null;){var n=Pt;switch(n.tag){case 0:case 11:case 15:ro(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ps(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Pt=a;else e:for(n=e;Pt!==null;){a=Pt;var l=a.sibling,o=a.return;if(E0(a),a===n){Pt=null;break e}if(l!==null){l.return=o,Pt=l;break e}Pt=o}}}var Zx={getCacheForType:function(e){var t=Yt(Nt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Yt(Nt).controller.signal}},$x=typeof WeakMap=="function"?WeakMap:Map,Oe=0,je=null,Te=null,Ne=0,Pe=0,Gn=null,jl=!1,fr=!1,zp=!1,vl=0,gt=0,so=0,Uo=0,Fc=0,jn=0,Wi=0,ps=null,Mn=null,Mm=!1,pd=0,L0=0,Jc=1/0,Kc=null,eo=null,dt=0,wa=null,Ko=null,Fa=0,Rm=0,Am=null,P0=null,Fi=null,Ji=null,Ki=null,hs=0,yc=null;function Yn(){return(Oe&2)!==0&&Ne!==0?Ne&-Ne:oe.T!==null?Vp():qv()}function _0(){if(jn===0)if((Ne&536870912)===0||be){var e=Gu;Gu<<=1,(Gu&3932160)===0&&(Gu=262144),jn=e}else jn=536870912;return e=Wt.current,e!==null&&(e.flags|=32),jn}function er(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=iS(pl(e.memoizedProps,n))),Ji===null&&(Ji=[]),Ji.push(t.bind(null,a))}}function On(e,t,n){(e===je&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)&&(tr(e,0),Fl(e,Ne,jn,!1)),Hs(e,n),((Oe&2)===0||e!==je)&&(e===je&&((Oe&2)===0&&(Uo|=n),gt===4&&Fl(e,Ne,jn,!1)),Ya(e))}function U0(e,t,n){if((Oe&6)!==0)throw Error(z(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||zs(e,t),l=a?tw(e,t):Mf(e,t,!0),o=a;do{if(l===0){fr&&!a&&Fl(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!Wx(n)){l=Mf(e,t,!1),o=!1;continue}if(l===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var r=e;l=ps;var s=r.current.memoizedState.isDehydrated;if(s&&(tr(r,i).flags|=256),i=Mf(r,i,!1),i!==2&&i!==6){if(zp&&!s){r.errorRecoveryDisabledLanes|=o,Uo|=o,l=4;break e}o=Mn,Mn=l,o!==null&&(Mn===null?Mn=o:Mn.push.apply(Mn,o))}l=i}if(o=!1,l!==2)continue}}if(l===1){tr(e,0),Fl(e,t,0,!0);break}e:{switch(a=e,o=l,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Fl(a,t,jn,!jl);break e;case 2:Mn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(l=pd+300-Fn(),10<l)){if(Fl(a,t,jn,!jl),ed(a,0,!0)!==0)break e;Fa=t,a.timeoutHandle=Pp(Jb.bind(null,a,n,Mn,Kc,Mm,t,jn,Uo,Wi,jl,o,"Throttled",-0,0),l);break e}Jb(a,n,Mn,Kc,Mm,t,jn,Uo,Wi,jl,o,null,-0,0)}}break}while(!0);Ya(e)}function Jb(e,t,n,a,l,o,i,r,s,u,c,p,f,d){e.timeoutHandle=-1;var g=t.subtreeFlags,x=(o&335544064)===o;if(p=null,(x||g&8192||(g&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qa},Xn=null,B0(t,o,p),x&&(g=p,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(g.count++,g.waitingForViewTransition=!0,g=Rs.bind(g),x.finished.then(g,g))),g=(o&62914560)===o?pd-Fn():(o&4194048)===o?L0-Fn():0,g=tT(p,g),g!==null)){Fa=o,e.cancelPendingCommit=g(Yb.bind(null,e,t,o,n,a,l,i,r,s,u,c,p,null,f,d)),Fl(e,o,i,!u);return}Yb(e,t,o,n,a,l,i,r,s,u,c,p)}function Wx(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],o=l.getSnapshot;l=l.value;try{if(!Qn(o(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Fl(e,t,n,a){t=Lv(e,t),t&=~Fc,t&=~Uo,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var o=31-Kn(l),i=1<<o;a[o]=-1,l&=~i}n!==0&&_v(e,n,t)}function hd(){return(Oe&6)===0?(Gs(0,!1),!1):!0}function Hp(){if(Te!==null){if(Pe===0)var e=Te.return;else e=Te,cl=Wo=null,vp(e),Ii=null,xs=0,e=Te;for(;e!==null;)p0(e.alternate,e),e=e.return;Te=null}}function tr(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Cw(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Fa=0,Hp(),je=e,Te=n=dl(e.current,null),Ne=t,Pe=0,Gn=null,jl=!1,fr=zs(e,t),zp=!1,Wi=jn=Fc=Uo=so=gt=0,Mn=ps=null,Mm=!1,vl=Lv(e,t),od(),n}function G0(e,t){me=null,oe.H=Uc,t===cr||t===sd?(t=Sb(),Pe=3):t===cp?(t=Sb(),Pe=4):Pe=t===Np?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Gn=t,Te===null&&(gt=1,Gc(e,ra(t,e.current)))}function q0(){var e=Wt.current;return e===null?!0:(Ne&4194048)===Ne?un===null:(Ne&62914560)===Ne||(Ne&536870912)!==0?e===un:!1}function I0(){var e=oe.H;return oe.H=Uc,e===null?Uc:e}function X0(){var e=oe.A;return oe.A=Zx,e}function Yc(){gt=4,jl||(Ne&4194048)!==Ne&&Wt.current!==null||(fr=!0),(so&134217727)===0&&(Uo&134217727)===0||je===null||Fl(je,Ne,jn,!1)}function Mf(e,t,n){var a=Oe;Oe|=2;var l=I0(),o=X0();(je!==e||Ne!==t)&&(Kc=null,tr(e,t)),t=!1;var i=gt;e:do try{if(Pe!==0&&Te!==null){var r=Te,s=Gn;switch(Pe){case 8:Hp(),i=6;break e;case 3:case 2:case 9:case 6:Wt.current===null&&(t=!0);var u=Pe;if(Pe=0,Gn=null,Pi(e,r,s,u),n&&fr){i=0;break e}break;default:u=Pe,Pe=0,Gn=null,Pi(e,r,s,u)}}ew(),i=gt;break}catch(c){G0(e,c)}while(!0);return t&&e.shellSuspendCounter++,cl=Wo=null,Oe=a,oe.H=l,oe.A=o,Te===null&&(je=null,Ne=0,od()),i}function ew(){for(;Te!==null;)j0(Te)}function tw(e,t){var n=Oe;Oe|=2;var a=I0(),l=X0();je!==e||Ne!==t?(Kc=null,Jc=Fn()+500,tr(e,t)):fr=zs(e,t);e:do try{if(Pe!==0&&Te!==null){t=Te;var o=Gn;t:switch(Pe){case 1:Pe=0,Gn=null,Pi(e,t,o,1);break;case 2:case 9:if(yb(o)){Pe=0,Gn=null,Kb(t);break}t=function(){Pe!==2&&Pe!==9||je!==e||(Pe=7),Ya(e)},o.then(t,t);break e;case 3:Pe=7;break e;case 4:Pe=5;break e;case 7:yb(o)?(Pe=0,Gn=null,Kb(t)):(Pe=0,Gn=null,Pi(e,t,o,7));break;case 5:var i=null;switch(Te.tag){case 26:i=Te.memoizedState;case 5:case 27:var r=Te;if(i?gS(i):r.stateNode.complete){Pe=0,Gn=null;var s=r.sibling;if(s!==null)Te=s;else{var u=r.return;u!==null?(Te=u,gd(u)):Te=null}break t}}Pe=0,Gn=null,Pi(e,t,o,5);break;case 6:Pe=0,Gn=null,Pi(e,t,o,6);break;case 8:Hp(),gt=6;break e;default:throw Error(z(462))}}nw();break}catch(c){G0(e,c)}while(!0);return cl=Wo=null,oe.H=a,oe.A=l,Oe=n,Te!==null?0:(je=null,Ne=0,od(),gt)}function nw(){for(;Te!==null&&!yC();)j0(Te)}function j0(e){var t=m0(e.alternate,e,vl);e.memoizedProps=e.pendingProps,t===null?gd(e):Te=t}function Kb(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Vb(n,t,t.pendingProps,t.type,void 0,Ne);break;case 11:t=Vb(n,t,t.pendingProps,t.type.render,t.ref,Ne);break;case 5:vp(t);var a=t;a===Ut&&(be?(Bc(a),a.tag===5&&a.stateNode!=null&&(Ze=a.stateNode)):(Bc(a),be=!0));default:p0(n,t),t=Te=hy(t,vl),t=m0(n,t,vl)}e.memoizedProps=e.pendingProps,t===null?gd(e):Te=t}function Pi(e,t,n,a){cl=Wo=null,vp(t),Ii=null,xs=0;var l=t.return;try{if(Ix(e,l,t,n,Ne)){gt=1,Gc(e,ra(n,e.current)),Te=null;return}}catch(o){if(l!==null)throw Te=l,o;gt=1,Gc(e,ra(n,e.current)),Te=null;return}t.flags&32768?(be||a===1?e=!0:fr||(Ne&536870912)!==0?e=!1:(jl=e=!0,(a===2||a===9||a===3||a===6)&&(a=Wt.current,a!==null&&a.tag===13&&(a.flags|=16384))),F0(t,e)):gd(t)}function gd(e){var t=e;do{if((t.flags&32768)!==0){F0(t,jl);return}e=t.return;var n=Jx(t.alternate,t,vl);if(n!==null){Te=n;return}if(t=t.sibling,t!==null){Te=t;return}Te=t=e}while(t!==null);gt===0&&(gt=5)}function F0(e,t){do{var n=Kx(e.alternate,e);if(n!==null){n.flags&=32767,Te=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Te=e;return}Te=e=n}while(e!==null);gt=6,Te=null}function Yb(e,t,n,a,l,o,i,r,s,u,c,p){e.cancelPendingCommit=null;do bd();while(dt!==0);if((Oe&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===je&&(Te=je=null,Ne=0),Ko=t,wa=e,Fa=n,Am=l,P0=a,aw(e,t,n,i,r,s,p)}}function aw(e,t,n,a,l,o,i){var r=t.lanes|t.childLanes;if(Rm=r,r|=lp,RC(e,n,r,a,l,o),Ji=null,(n&335544064)===n?(Ki=Ox(e),a=10262):(Ki=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,uw(Mc,function(){return zm(),null})):(e.callbackNode=null,e.callbackPriority=0),Xc=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=oe.T,oe.T=null,l=De.p,De.p=2,o=Oe,Oe|=4;try{Yx(e,t,n)}finally{Oe=o,De.p=l,oe.T=a}}dt=1,Xc?Fi=kw(i,e.containerInfo,Ki,Om,Dm,ow,Bm,zm,lw,null,null):(Om(),Dm(),Bm())}function lw(e){if(dt!==0){var t=wa.onRecoverableError;t(e,{componentStack:null})}}function ow(){dt===3&&(dt=0,O0(Ko,wa),dt=4)}function Om(){if(dt===1){dt=0;var e=wa,t=Ko,n=Fa,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=oe.T,oe.T=null;var l=De.p;De.p=2;var o=Oe;Oe|=4;try{ns=jc=!1,R0(t,e,n),n=Pm;var i=ry(e.containerInfo),r=n.focusedElem,s=n.selectionRange;if(i!==r&&r&&r.ownerDocument&&iy(r.ownerDocument.documentElement,r)){if(s!==null&&ap(r)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in r)r.selectionStart=u,r.selectionEnd=Math.min(c,r.value.length);else{var p=r.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var d=f.getSelection(),g=r.textContent.length,x=Math.min(s.start,g),w=s.end===void 0?x:Math.min(s.end,g);!d.extend&&x>w&&(i=w,w=x,x=i);var h=db(r,x),v=db(r,w);if(h&&v&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==v.node||d.focusOffset!==v.offset)){var S=p.createRange();S.setStart(h.node,h.offset),d.removeAllRanges(),x>w?(d.addRange(S),d.extend(v.node,v.offset)):(S.setEnd(v.node,v.offset),d.addRange(S))}}}}for(p=[],d=r;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<p.length;r++){var y=p[r];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}ir=!!Lm,Pm=Lm=null}finally{Oe=o,De.p=l,oe.T=a}}e.current=t,dt=2}}function Dm(){if(dt===2){dt=0;var e=wa,t=Ko,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=oe.T,oe.T=null;var a=De.p;De.p=2;var l=Oe;Oe|=4;try{w0(e,t.alternate,t)}finally{Oe=l,De.p=a,oe.T=n}}dt=3}}function Bm(){if(dt===4||dt===3){dt=0;var e=Fi;Fi=null,SC();var t=wa,n=Ko,a=Fa,l=P0,o=(a&335544064)===a?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?dt=5:(dt=0,Ko=wa=null,J0(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(eo=null),Zm(a),n=n.stateNode,Jn&&typeof Jn.onCommitFiberRoot=="function")try{Jn.onCommitFiberRoot(Bs,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=oe.T,o=De.p,De.p=2,oe.T=null;try{for(var i=t.onRecoverableError,r=0;r<l.length;r++){var s=l[r];i(s.value,{componentStack:s.stack})}}finally{oe.T=n,De.p=o}}if(l=Ji,i=Ki,Ki=null,l!==null&&(Ji=null,i===null&&(i=[]),e!==null))for(s=0;s<l.length;s++)n=(0,l[s])(i),n!==void 0&&e.finished.finally(n);(Fa&3)!==0&&bd(),Ya(t),o=t.pendingLanes,(a&261930)!==0&&(o&42)!==0?t===yc?hs++:(hs=0,yc=t):(hs=0,yc=null),Gs(0,!1)}}function J0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ps(t)))}function bd(){return Fi!==null&&(Fi.skipTransition(),Fi=null),Om(),Dm(),Bm(),zm()}function zm(){if(dt!==5)return!1;var e=wa,t=Rm;Rm=0;var n=Zm(Fa),a=oe.T,l=De.p;try{De.p=32>n?32:n,oe.T=null,n=Am,Am=null;var o=wa,i=Fa;if(dt=0,Ko=wa=null,Fa=0,(Oe&6)!==0)throw Error(z(331));var r=Oe;if(Oe|=4,H0(o.current),D0(o,o.current,i,n),Oe=r,Gs(0,!1),Jn&&typeof Jn.onPostCommitFiberRoot=="function")try{Jn.onPostCommitFiberRoot(Bs,o)}catch{}return!0}finally{De.p=l,oe.T=a,J0(e,t)}}function Qb(e,t,n){t=ra(n,t),t=mm(e.stateNode,t,2),e=Zl(e,t,2),e!==null&&(Hs(e,2),Ya(e))}function Ue(e,t,n){if(e.tag===3)Qb(e,e,n);else for(;t!==null;){if(t.tag===3){Qb(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(eo===null||!eo.has(a))){e=ra(n,e),n=s0(2),a=Zl(t,n,2),a!==null&&(u0(n,a,t,e),Hs(a,2),Ya(a));break}}t=t.return}}function Rf(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new $x;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(zp=!0,l.add(n),e=iw.bind(null,e,t,n),t.then(e,e))}function iw(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,je===e&&(Ne&n)===n&&((gt===4||gt===3&&(Ne&62914560)===Ne&&300>Fn()-pd)&&(Oe&2)===0?tr(e,0):Fc|=n,Wi===Ne&&(Wi=0)),Ya(e)}function K0(e,t){t===0&&(t=Pv()),e=$o(e,t),e!==null&&(Hs(e,t),Ya(e))}function rw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),K0(e,n)}function sw(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(z(314))}a!==null&&a.delete(t),K0(e,n)}function uw(e,t){return Ym(e,t)}var nr=null,Ni=null,Hm=!1,Qc=!1,Af=!1,Jl=0;function Ya(e){e!==Ni&&e.next===null&&(Ni===null?nr=Ni=e:Ni=Ni.next=e),Qc=!0,Hm||(Hm=!0,dw())}function Gs(e,t){if(!Af&&Qc){Af=!0;do for(var n=!1,a=nr;a!==null;){if(!t)if(e!==0){var l=a.pendingLanes;if(l===0)var o=0;else{var i=a.suspendedLanes,r=a.pingedLanes;o=(1<<31-Kn(42|e)+1)-1,o&=l&~(i&~r),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Zb(a,o))}else o=Ne,o=ed(a,a===je?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||zs(a,o)||(n=!0,Zb(a,o));a=a.next}while(n);Af=!1}}function cw(){Y0()}function Y0(){Qc=Hm=!1;var e=0;Jl!==0&&Sw()&&(e=Jl);for(var t=Fn(),n=null,a=nr;a!==null;){var l=a.next,o=Q0(a,t);o===0?(a.next=null,n===null?nr=l:n.next=l,l===null&&(Ni=n)):(n=a,(e!==0||(o&3)!==0)&&(Qc=!0)),a=l}dt!==0&&dt!==5||Gs(e,!1),Jl!==0&&(Jl=0)}function Q0(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Kn(o),r=1<<i,s=l[i];s===-1?((r&n)===0||(r&a)!==0)&&(l[i]=MC(r,t)):s<=t&&(e.expiredLanes|=r),o&=~r}if(t=je,n=Ne,n=ed(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&sf(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||zs(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&sf(a),Zm(n)){case 2:case 8:n=Hv;break;case 32:n=Mc;break;case 268435456:n=Vv;break;default:n=Mc}return a=Z0.bind(null,e),n=Ym(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&sf(a),e.callbackPriority=2,e.callbackNode=null,2}function Z0(e,t){if(dt!==0&&dt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(bd()&&e.callbackNode!==n)return null;var a=Ne;return a=ed(e,e===je?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(U0(e,a,t),Q0(e,Fn()),e.callbackNode!=null&&e.callbackNode===n?Z0.bind(null,e):null)}function Zb(e,t){if(bd())return null;U0(e,t,!0)}function dw(){xw(function(){(Oe&6)!==0?Ym(zv,cw):Y0()})}function Vp(){if(Jl===0){var e=Xo;e===0&&(e=Uu,Uu<<=1,(Uu&261888)===0&&(Uu=256)),Jl=e}return Jl}function $b(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:rc(e)}function fw(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var o=$b((l[Bn]||null).action),i=a.submitter;i&&(t=(t=i[Bn]||null)?$b(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var r=new nd("action","action",null,a,l);e.push({event:r,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Jl!==0){var s=new FormData(l,i);dm(n,{pending:!0,data:s,method:l.method,action:o},null,s)}}else typeof o=="function"&&(r.preventDefault(),s=new FormData(l,i),dm(n,{pending:!0,data:s,method:l.method,action:o},o,s))},currentTarget:l}]})}}for(tc=0;tc<em.length;tc++)nc=em[tc],Wb=nc.toLowerCase(),ev=nc[0].toUpperCase()+nc.slice(1),Ta(Wb,"on"+ev);var nc,Wb,ev,tc;Ta(uy,"onAnimationEnd");Ta(cy,"onAnimationIteration");Ta(dy,"onAnimationStart");Ta("dblclick","onDoubleClick");Ta("focusin","onFocus");Ta("focusout","onBlur");Ta(wx,"onTransitionRun");Ta(Tx,"onTransitionStart");Ta(Ex,"onTransitionCancel");Ta(fy,"onTransitionEnd");Qi("onMouseEnter",["mouseout","mouseover"]);Qi("onMouseLeave",["mouseout","mouseover"]);Qi("onPointerEnter",["pointerout","pointerover"]);Qi("onPointerLeave",["pointerout","pointerover"]);Qo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qo("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Es="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Es));function $0(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var i=a.length-1;0<=i;i--){var r=a[i],s=r.instance,u=r.currentTarget;if(r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=u;try{o(l)}catch(c){Ac(c)}l.currentTarget=null,o=s}else for(i=0;i<a.length;i++){if(r=a[i],s=r.instance,u=r.currentTarget,r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=u;try{o(l)}catch(c){Ac(c)}l.currentTarget=null,o=s}}}}function we(e,t){var n=t[Kg];n===void 0&&(n=t[Kg]=new Set);var a=e+"__bubble";n.has(a)||(W0(t,e,2,!1),n.add(a))}function Of(e,t,n){var a=0;t&&(a|=4),W0(n,e,a,t)}var ac="_reactListening"+Math.random().toString(36).slice(2);function Lp(e){if(!e[ac]){e[ac]=!0,Xv.forEach(function(n){n!=="selectionchange"&&(mw.has(n)||Of(n,!1,e),Of(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ac]||(t[ac]=!0,Of("selectionchange",!1,t))}}function W0(e,t,n,a){switch(wS(t)){case 2:var l=oT;break;case 8:l=iT;break;default:l=Xp}n=l.bind(null,t,n,e),l=void 0,!Qf||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Df(e,t,n,a,l){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var r=a.stateNode.containerInfo;if(r===l)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===l)return;i=i.return}for(;r!==null;){if(i=zo(r),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=o=i;continue e}r=r.parentNode}}a=a.return}$v(function(){var u=o,c=Wm(n),p=[];e:{var f=my.get(e);if(f!==void 0){var d=nd,g=e;switch(e){case"keypress":if(uc(n)===0)break e;case"keydown":case"keyup":d=WC;break;case"focusin":g="focus",d=pf;break;case"focusout":g="blur",d=pf;break;case"beforeblur":case"afterblur":d=pf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=nb;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=GC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=lx;break;case uy:case cy:case dy:d=XC;break;case fy:d=ix;break;case"scroll":case"scrollend":d=_C;break;case"wheel":d=sx;break;case"copy":case"cut":case"paste":d=FC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=lb;break;case"submit":d=nx;break;case"toggle":case"beforetoggle":d=cx}var x=(t&4)!==0,w=!x&&(e==="scroll"||e==="scrollend"),h=x?f!==null?f+"Capture":null:f;x=[];for(var v=u,S;v!==null;){var y=v;if(S=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||S===null||h===null||(y=bs(v,h),y!=null&&x.push(Ns(v,y,S))),w)break;v=v.return}0<x.length&&(f=new d(f,g,null,n,c),p.push({event:f,listeners:x}))}}if((t&7)===0){e:{if(d=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",d&&n!==Yf&&(g=n.relatedTarget||n.fromElement)&&(zo(g)||g[sr]))break e;(f||d)&&(g=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,f?(d=n.relatedTarget||n.toElement,f=u,d=d?zo(d):null,d!==null&&(w=Ds(d),x=d.tag,d!==w||x!==5&&x!==27&&x!==6)&&(d=null)):(f=null,d=u),f!==d&&(x=nb,y="onMouseLeave",h="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(x=lb,y="onPointerLeave",h="onPointerEnter",v="pointer"),w=f==null?g:es(f),S=d==null?g:es(d),g=new x(y,v+"leave",f,n,c),g.target=w,g.relatedTarget=S,y=null,zo(c)===u&&(x=new x(h,v+"enter",d,n,c),x.target=S,x.relatedTarget=w,y=x),w=y,x=f&&d?Lf(f,d,pw):null,f!==null&&tv(p,g,f,x,!1),d!==null&&w!==null&&tv(p,w,d,x,!0)))}e:{if(f=u?es(u):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var C=sb;else if(rb(f))if(ly)C=Sx;else{C=vx;var O=bx}else d=f.nodeName,!d||d.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&$m(u.elementType)&&(C=sb):C=yx;if(C&&(C=C(e,u))){ay(p,C,n,c);break e}O&&O(e,f,u)}switch(O=u?es(u):window,e){case"focusin":(rb(O)||O.contentEditable==="true")&&(Di=O,$f=u,os=null);break;case"focusout":os=$f=Di=null;break;case"mousedown":Wf=!0;break;case"contextmenu":case"mouseup":case"dragend":Wf=!1,fb(p,n,c);break;case"selectionchange":if(xx)break;case"keydown":case"keyup":fb(p,n,c)}var R;if(np)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Oi?ty(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(ey&&n.locale!=="ko"&&(Oi||M!=="onCompositionStart"?M==="onCompositionEnd"&&Oi&&(R=Wv()):(Il=c,ep="value"in Il?Il.value:Il.textContent,Oi=!0)),O=Zc(u,M),0<O.length&&(M=new ab(M,e,null,n,c),p.push({event:M,listeners:O}),R?M.data=R:(R=ny(n),R!==null&&(M.data=R)))),(R=fx?mx(e,n):px(e,n))&&(M=Zc(u,"onBeforeInput"),0<M.length&&(O=new ab("onBeforeInput","beforeinput",null,n,c),p.push({event:O,listeners:M}),O.data=R)),fw(p,e,u,n,c)}$0(p,t)})}function Ns(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Zc(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,o=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||o===null||(l=bs(e,n),l!=null&&a.unshift(Ns(e,l,o)),l=bs(e,t),l!=null&&a.push(Ns(e,l,o))),e.tag===3)return a;e=e.return}return[]}function pw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function tv(e,t,n,a,l){for(var o=t._reactName,i=[];n!==null&&n!==a;){var r=n,s=r.alternate,u=r.stateNode;if(r=r.tag,s!==null&&s===a)break;r!==5&&r!==26&&r!==27||u===null||(s=u,l?(u=bs(n,o),u!=null&&i.unshift(Ns(n,u,s))):l||(u=bs(n,o),u!=null&&i.push(Ns(n,u,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var hw=/\r\n?/g,gw=/\u0000|\uFFFD/g;function nv(e){return(typeof e=="string"?e:""+e).replace(hw,`
`).replace(gw,"")}function eS(e,t){return t=nv(t),nv(e)===t}function _e(e,t,n,a,l,o){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Zi(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Zi(e,""+a);else return;break;case"className":Iu(e,"class",a);break;case"tabIndex":Iu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Iu(e,n,a);break;case"style":Zv(e,a,o);return;case"data":if(t!=="object"){Iu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=rc(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&_e(e,t,"name",l.name,l,null),_e(e,t,"formEncType",l.formEncType,l,null),_e(e,t,"formMethod",l.formMethod,l,null),_e(e,t,"formTarget",l.formTarget,l,null)):(_e(e,t,"encType",l.encType,l,null),_e(e,t,"method",l.method,l,null),_e(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=rc(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=qa);return;case"onScroll":a!=null&&we("scroll",e);return;case"onScrollEnd":a!=null&&we("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=rc(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":we("beforetoggle",e),we("toggle",e),ic(e,"popover",a);break;case"xlinkActuate":rl(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":rl(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":rl(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":rl(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":rl(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":rl(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":rl(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":rl(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":rl(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":ic(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=LC.get(n)||n,ic(e,n,a);else return}Ae=!0}function Vm(e,t,n,a,l,o){switch(n){case"style":Zv(e,a,o);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Zi(e,a);else if(typeof a=="number"||typeof a=="bigint")Zi(e,""+a);else return;break;case"onScroll":a!=null&&we("scroll",e);return;case"onScrollEnd":a!=null&&we("scrollend",e);return;case"onClick":a!=null&&(e.onclick=qa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!jv.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),o=n.slice(2,l?n.length-7:void 0),t=e[Bn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,a,l);break e}Ae=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):ic(e,n,a)}return}Ae=!0}function $t(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",e),we("load",e);var a=!1,l=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:_e(e,t,o,i,n,null)}}l&&_e(e,t,"srcSet",n.srcSet,n,null),a&&_e(e,t,"src",n.src,n,null);return;case"input":we("invalid",e);var r=o=i=l=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var c=n[a];if(c!=null)switch(a){case"name":l=c;break;case"type":i=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":o=c;break;case"defaultValue":r=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(z(137,t));break;default:_e(e,t,a,c,n,null)}}Kv(e,o,r,s,u,i,l,!1);return;case"select":we("invalid",e),a=i=o=null;for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case"value":o=r;break;case"defaultValue":i=r;break;case"multiple":a=r;default:_e(e,t,l,r,n,null)}t=o,n=i,e.multiple=!!a,t!=null?Ui(e,!!a,t,!1):n!=null&&Ui(e,!!a,n,!0);return;case"textarea":we("invalid",e),o=l=a=null;for(i in n)if(n.hasOwnProperty(i)&&(r=n[i],r!=null))switch(i){case"value":a=r;break;case"defaultValue":l=r;break;case"children":o=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(z(91));break;default:_e(e,t,i,r,n,null)}Qv(e,a,l,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":_e(e,t,s,a,n,null));return;case"dialog":we("beforetoggle",e),we("toggle",e),we("cancel",e),we("close",e);break;case"iframe":case"object":we("load",e);break;case"video":case"audio":for(a=0;a<Es.length;a++)we(Es[a],e);break;case"image":we("error",e),we("load",e);break;case"details":we("toggle",e);break;case"embed":case"source":case"link":we("error",e),we("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:_e(e,t,u,a,n,null)}return;default:if($m(t)){for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!==void 0&&Vm(e,t,c,a,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(a=n[r],a!=null&&_e(e,t,r,a,n,null))}var bw={};function vw(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,o=null,i=null,r=null,s=null,u=null,c=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(d)||_e(e,t,d,null,a,p)}}for(var f in a){var d=a[f];if(p=n[f],a.hasOwnProperty(f)&&(d!=null||p!=null))switch(f){case"type":d!==p&&(Ae=!0),o=d;break;case"name":d!==p&&(Ae=!0),l=d;break;case"checked":d!==p&&(Ae=!0),u=d;break;case"defaultChecked":d!==p&&(Ae=!0),c=d;break;case"value":d!==p&&(Ae=!0),i=d;break;case"defaultValue":d!==p&&(Ae=!0),r=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(z(137,t));break;default:d!==p&&_e(e,t,f,d,a,p)}}Kf(e,i,r,s,u,c,o,l);return;case"select":d=i=r=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":d=s;default:a.hasOwnProperty(o)||_e(e,t,o,null,a,s)}for(l in a)if(o=a[l],s=n[l],a.hasOwnProperty(l)&&(o!=null||s!=null))switch(l){case"value":o!==s&&(Ae=!0),f=o;break;case"defaultValue":o!==s&&(Ae=!0),r=o;break;case"multiple":o!==s&&(Ae=!0),i=o;default:o!==s&&_e(e,t,l,o,a,s)}t=r,n=i,a=d,f!=null?Ui(e,!!n,f,!1):!!a!=!!n&&(t!=null?Ui(e,!!n,t,!0):Ui(e,!!n,n?[]:"",!1));return;case"textarea":d=f=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null&&!a.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:_e(e,t,r,null,a,l)}for(i in a)if(l=a[i],o=n[i],a.hasOwnProperty(i)&&(l!=null||o!=null))switch(i){case"value":l!==o&&(Ae=!0),f=l;break;case"defaultValue":l!==o&&(Ae=!0),d=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:l!==o&&_e(e,t,i,l,a,o)}Yv(e,f,d);return;case"option":for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!=null&&!a.hasOwnProperty(g)&&(g==="selected"?e.selected=!1:_e(e,t,g,null,a,f));for(s in a)f=a[s],d=n[s],a.hasOwnProperty(s)&&f!==d&&(f!=null||d!=null)&&(s==="selected"?(f!==d&&(Ae=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):_e(e,t,s,f,a,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)f=n[x],n.hasOwnProperty(x)&&f!=null&&!a.hasOwnProperty(x)&&_e(e,t,x,null,a,f);for(u in a)if(f=a[u],d=n[u],a.hasOwnProperty(u)&&f!==d&&(f!=null||d!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(z(137,t));break;default:_e(e,t,u,f,a,d)}return;default:if($m(t)){for(var w in n)f=n[w],n.hasOwnProperty(w)&&f!==void 0&&!a.hasOwnProperty(w)&&Vm(e,t,w,void 0,a,f);for(c in a)f=a[c],d=n[c],!a.hasOwnProperty(c)||f===d||f===void 0&&d===void 0||Vm(e,t,c,f,a,d);return}}for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!a.hasOwnProperty(h)&&_e(e,t,h,null,a,f);for(p in a)f=a[p],d=n[p],!a.hasOwnProperty(p)||f===d||f==null&&d==null||_e(e,t,p,f,a,d)}function av(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],o=l.transferSize,i=l.initiatorType,r=l.duration;if(o&&r&&av(i)){for(i=0,r=l.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>r)break;var c=s.transferSize,p=s.initiatorType;c&&av(p)&&(s=s.responseEnd,i+=c*(s<r?1:(r-u)/(s-u)))}if(--a,t+=8*(o+i)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Lm=null,Pm=null;function ks(e){return e.nodeType===9?e:e.ownerDocument}function lv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function tS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function nS(e,t,n,a){return n=ks(n).createElement(e),n[Kt]=a,n[Bn]=t,$t(n,e,t),_t(n),n}function _m(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Bf=null;function Sw(){var e=window.event;return e&&e.type==="popstate"?e===Bf?!1:(Bf=e,!0):(Bf=null,!1)}var Pp=typeof setTimeout=="function"?setTimeout:void 0,Cw=typeof clearTimeout=="function"?clearTimeout:void 0,ov=typeof Promise=="function"?Promise:void 0,iv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pp,xw=typeof queueMicrotask=="function"?queueMicrotask:typeof ov<"u"?function(e){return ov.resolve(null).then(e).catch(ww)}:Pp;function ww(e){setTimeout(function(){throw e})}function co(e){return e==="head"}function rv(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),rr(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Hf(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Hf(n);for(var o=n.firstChild;o;){var i=o.nextSibling,r=o.nodeName;o[Vs]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&Hf(e.ownerDocument.body);n=l}while(n);rr(t)}function sv(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function aS(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var o=t[l];0<o.width&&0<o.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function lS(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function oS(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Um(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return oS(t,n,e)}function Tw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return oS(t,n,e)}function Ew(e){return e.documentElement.clientHeight}function Nw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function kw(e,t,n,a,l,o,i,r,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var f=u.defaultView,d=f.navigation&&f.navigation.transition,g=u.fonts.status;a();var x=[];if(g==="loaded"&&(Ew(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),g=x.length,e!==null)for(var w=e.suspenseyImages,h=0,v=0;v<w.length;v++){var S=w[v];if(!S.complete){var y=S.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(h+=bS(S),h>xc){x.length=g;break}S=new Promise(Nw.bind(S)),x.push(S)}}}if(0<x.length)return f=Promise.race([Promise.all(x),new Promise(function(C){return setTimeout(C,500)})]).then(l,l),(d?Promise.allSettled([d.finished,f]):f).then(o,o);if(l(),d)return d.finished.then(o,o);o()},types:n});u.__reactViewTransition=c;var p=[];return c.ready.then(function(){for(var f=u.documentElement.getAnimations({subtree:!0}),d=0;d<f.length;d++){var g=f[d],x=g.effect,w=x.pseudoElement;if(w!=null&&w.startsWith("::view-transition")){p.push(g),g=x.getKeyframes();for(var h=w=void 0,v=!0,S=0;S<g.length;S++){var y=g[S],C=y.width;if(w===void 0)w=C;else if(w!==C){v=!1;break}if(C=y.height,h===void 0)h=C;else if(h!==C){v=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}v&&w!==void 0&&h!==void 0&&(x.setKeyframes(g),v=getComputedStyle(x.target,x.pseudoElement),v.width!==w||v.height!==h)&&(v=g[0],v.width=w,v.height=h,v=g[g.length-1],v.width=w,v.height=h,x.setKeyframes(g))}}i()},function(f){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&s(f)}finally{a(),l(),i()}}),c.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),r()}),c}catch{return a(),l(),i(),null}}function Ho(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ho.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Fe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Ho.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var o=n[l].effect;o!==null&&o.target===e&&o.pseudoElement===t&&a.push(n[l])}return a};Ho.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function iS(e){return{name:e,group:new Ho("group",e),imagePair:new Ho("image-pair",e),old:new Ho("old",e),new:new Ho("new",e)}}function Zn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Zn.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(rS(o,e,t,n)===-1){var i=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(l=i.removeEventListener.bind(i,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=ar(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:l}),Dn(this._fragmentFiber.child,!1,Mw,e,r,a)}this._eventListeners=o}};function Mw(e,t,n,a){return Ot(e).addEventListener(t,n,a),!1}Zn.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=rS(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var o=l.cleanup;l=ar(l.optionsOrUseCapture),Dn(this._fragmentFiber.child,!1,Rw,e,n,l),a.splice(t,1),o!==null&&o()}};function Rw(e,t,n,a){return Ot(e).removeEventListener(t,n,a),!1}function ar(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function uv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function rS(e,t,n,a){if(e.length===0)return-1;a=uv(a);for(var l=0;l<e.length;l++){var o=e[l];if(o.type===t&&o.listener===n&&uv(o.optionsOrUseCapture)===a)return l}return-1}Zn.prototype.dispatchEvent=function(e){var t=Yo(this._fragmentFiber);if(t===null)return!0;t=Ot(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var o=n[l];a.addEventListener(o.type,o.attachedListener,ar(o.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)o=n[l],a.removeEventListener(o.type,o.attachedListener,ar(o.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Zn.prototype.focus=function(e){Dn(this._fragmentFiber.child,!0,sS,e,void 0,void 0)};function sS(e,t){return e.tag===6?!1:(e=Ot(e),Gw(e,t))}Zn.prototype.focusLast=function(e){var t=[];Dn(this._fragmentFiber.child,!0,_p,t,void 0,void 0);for(var n=t.length-1;0<=n&&!sS(t[n],e);n--);};function _p(e,t){return t.push(e),!1}Zn.prototype.blur=function(){var e=Yo(this._fragmentFiber);e!==null&&(e=Ot(e),e=ks(e).activeElement,e!==null&&Dn(this._fragmentFiber.child,!1,Aw,e,void 0,void 0))};function Aw(e,t){return e.tag===6?!1:(e=Ot(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Zn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Dn(this._fragmentFiber.child,!1,Ow,e,void 0,void 0)};function Ow(e,t){return e.tag===6||(e=Ot(e),t.observe(e)),!1}Zn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Dn(this._fragmentFiber.child,!1,Dw,e,void 0,void 0);for(var n=t=0;n<xa.length;n++){var a=xa[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):xa[t++]=a}xa.length=t}};function Dw(e,t){return e.tag===6||(e=Ot(e),t.unobserve(e)),!1}var xa=[],zf=!1;function Bw(e,t,n){xa.push({fragmentInstance:e,observer:t,instance:n}),zf||(zf=!0,qw(function(){zf=!1;var a=xa;xa=[];for(var l=0;l<a.length;l++){var o=a[l];o.observer.unobserve(o.instance)}}))}Zn.prototype.getClientRects=function(){var e=[];return Dn(this._fragmentFiber.child,!1,zw,e,void 0,void 0),e};function zw(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Ot(e),t.push.apply(t,e.getClientRects());return!1}Zn.prototype.getRootNode=function(e){var t=Yo(this._fragmentFiber);return t===null?this:Ot(t).getRootNode(e)};Zn.prototype.compareDocumentPosition=function(e){var t=Yo(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Dn(this._fragmentFiber.child,!1,_p,n,void 0,void 0);var a=Ot(t);if(n.length===0){if(n=a,qg(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Av(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=Ot(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Ot(n[0]),l=Ot(n[n.length-1]);var o=qg(this._fragmentFiber)?t.parentElement:a;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),r=l.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=a&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||o&&l===e||s||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!o&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Hw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Hw(e,t,n,a,l){var o=zo(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=l.ownerDocument,l===o||l===o.documentElement||l===o.body;e:{for(o=t,t=Yo(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=Lf(n,o,Ig),t===null?t=!1:(Dn(t,!0,dC,o,n),o=ki,ki=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===a)&&(t=Lf(a,o,Ig),t===null?t=!1:(Dn(t,!0,fC,o,a),o=ki,Vf=ki=null,t=o!==null)),t):!1}function cv(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Zn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];Dn(this._fragmentFiber.child,!1,_p,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Av(this._fragmentFiber);if(a=n?a[1]||a[0]||Yo(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Ot(a),cv(e,n);return}if(a=Ot(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=Ot(l),cv(l,n)):Ot(l).scrollIntoView(e),a+=n?-1:1}};function Vw(e,t){return e=Ot(e),uS(e,t),!1}function uS(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function cS(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,ar(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,r=0;r<xa.length;r++){var s=xa[r];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(xa[i++]=s)}xa.length=i,o.observe(e)}),uS(e,t))}function Lw(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,ar(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?Bw(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Gm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Gm(n),td(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Pw(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Vs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=ua(e.nextSibling),e===null)break}return null}function _w(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ua(e.nextSibling),e===null))return null;return e}function dS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ua(e.nextSibling),e===null))return null;return e}function qm(e){return e.data==="$?"||e.data==="$~"}function Up(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Uw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function ua(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Im=null;function dv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return ua(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function fv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Gw(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function qw(e){iv(function(){iv(function(t){return e(t)})})}function fS(e,t,n){switch(t=ks(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function mS(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&_e(e,t,a,null,bw,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===qa&&(e.onclick=null),td(e)}function Hf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);td(e)}var ca=new Map,mv=new Set;function Ms(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Cl=De.d;De.d={f:Iw,r:Xw,D:jw,C:Fw,L:Jw,m:Kw,X:Qw,S:Yw,M:Zw};function Iw(){var e=Cl.f(),t=hd();return e||t}function Xw(e){var t=ur(e);t!==null&&t.tag===5&&t.type==="form"?Zy(t):Cl.r(e)}var mr=typeof document>"u"?null:document;function pS(e,t,n){var a=mr;if(a&&typeof t=="string"&&t){var l=ia(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),mv.has(l)||(mv.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),$t(t,"link",e),_t(t),a.head.appendChild(t)))}}function jw(e){Cl.D(e),pS("dns-prefetch",e,null)}function Fw(e,t){Cl.C(e,t),pS("preconnect",e,t)}function Jw(e,t,n){Cl.L(e,t,n);var a=mr;if(a&&e&&t){var l='link[rel="preload"][as="'+ia(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+ia(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+ia(n.imageSizes)+'"]')):l+='[href="'+ia(e)+'"]';var o=l;switch(t){case"style":o=lr(e);break;case"script":o=pr(e)}if(!(ca.has(o)||(e=Fe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ca.set(o,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(qs(o))||t==="script"&&a.querySelector(Is(o))))){var i=a.createElement("link");$t(i,"link",e),t==="style"&&(i[Rc]=!0,i.onload=i.onerror=function(){Iv(i)}),_t(i),a.head.appendChild(i)}}}function Kw(e,t){Cl.m(e,t);var n=mr;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+ia(a)+'"][href="'+ia(e)+'"]',o=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=pr(e)}if(!ca.has(o)&&(e=Fe({rel:"modulepreload",href:e},t),ca.set(o,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Is(o)))return}a=n.createElement("link"),$t(a,"link",e),_t(a),n.head.appendChild(a)}}}function Yw(e,t,n){Cl.S(e,t,n);var a=mr;if(a&&e){var l=_i(a).hoistableStyles,o=lr(e);t=t||"default";var i=l.get(o);if(!i){var r={loading:0,preload:null};if(i=a.querySelector(qs(o)))r.loading=5;else{e=Fe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ca.get(o))&&Gp(e,n);var s=i=a.createElement("link");_t(s),$t(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){r.loading|=1}),s.addEventListener("error",function(){r.loading|=2}),r.loading|=4,Sc(i,t,a)}i={type:"stylesheet",instance:i,count:1,state:r},l.set(o,i)}}}function Qw(e,t){Cl.X(e,t);var n=mr;if(n&&e){var a=_i(n).hoistableScripts,l=pr(e),o=a.get(l);o||(o=n.querySelector(Is(l)),o||(e=Fe({src:e,async:!0},t),(t=ca.get(l))&&qp(e,t),o=n.createElement("script"),_t(o),$t(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function Zw(e,t){Cl.M(e,t);var n=mr;if(n&&e){var a=_i(n).hoistableScripts,l=pr(e),o=a.get(l);o||(o=n.querySelector(Is(l)),o||(e=Fe({src:e,async:!0,type:"module"},t),(t=ca.get(l))&&qp(e,t),o=n.createElement("script"),_t(o),$t(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function pv(e,t,n,a){var l=(l=Kl.current)?Ms(l):null;if(!l)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=lr(n.href),t=_i(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=lr(n.href);var o=_i(l).hoistableStyles,i=o.get(e);if(i||(l=l.ownerDocument||l,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=l.querySelector(qs(e)))?o._p||(i.instance=o,i.state.loading=5):(o=ca.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ca.set(e,o)),$w(l,e,o,i.state))),t&&a===null)throw Error(z(528,""));return i}if(t&&a!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=pr(n),t=_i(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function lr(e){return'href="'+ia(e)+'"'}function qs(e){return'link[rel="stylesheet"]['+e+"]"}function hS(e){return Fe({},e,{"data-precedence":e.precedence,precedence:null})}function $w(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Rc]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Rc]=!0,t.onload=t.onerror=Iv.bind(null,t),$t(t,"link",n),_t(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function pr(e){return'[src="'+ia(e)+'"]'}function Is(e){return"script[async]"+e}function hv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+ia(n.href)+'"]');if(a)return t.instance=a,_t(a),a;var l=Fe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),_t(a),$t(a,"style",l),Sc(a,n.precedence,e),t.instance=a;case"stylesheet":l=lr(n.href);var o=e.querySelector(qs(l));if(o)return t.state.loading|=4,t.instance=o,_t(o),o;a=hS(n),(l=ca.get(l))&&Gp(a,l),o=(e.ownerDocument||e).createElement("link"),_t(o);var i=o;return i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),$t(o,"link",a),t.state.loading|=4,Sc(o,n.precedence,e),t.instance=o;case"script":return o=pr(n.src),(l=e.querySelector(Is(o)))?(t.instance=l,_t(l),l):(a=n,(l=ca.get(o))&&(a=Fe({},n),qp(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),_t(l),$t(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Sc(a,n.precedence,e));return t.instance}function Sc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,o=l,i=0;i<a.length;i++){var r=a[i];if(r.dataset.precedence===t)o=r;else if(o!==l)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Gp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function qp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Cc=null;function gv(e,t,n){if(Cc===null){var a=new Map,l=Cc=new Map;l.set(n,a)}else l=Cc,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var o=n[l];if(!(o[Vs]||o[Kt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var r=a.get(i);r?r.push(o):a.set(i,[o])}}return a}function Xm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Ww(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function bv(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function gS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function bS(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function vv(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=bS(t),e.suspenseyImages.push(t)),e=nT.bind(e),t.decode().then(e,e))}function eT(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=lr(a.href),o=t.querySelector(qs(l));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Rs.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,_t(o);return}o=t.ownerDocument||t,a=hS(a),(l=ca.get(l))&&Gp(a,l),o=o.createElement("link"),_t(o);var i=o;i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),$t(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Rs.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var xc=0;function tT(e,t){return e.stylesheets&&e.count===0&&wc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&xc===0&&(xc=62500*yw());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>xc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function vS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)wc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Rs(){this.count--,vS(this)}function nT(){this.imgCount--,vS(this)}var $c=null;function wc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,$c=new Map,t.forEach(aT,e),$c=null,Rs.call(e))}function aT(e,t){if(!(t.state.loading&4)){var n=$c.get(e);if(n)var a=n.get(null);else{n=new Map,$c.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<l.length;o++){var i=l[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),a=i)}a&&n.set(null,a)}l=t.instance,i=l.getAttribute("data-precedence"),o=n.get(i)||a,o===a&&n.set(null,l),n.set(i,l),this.count++,a=Rs.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),o?o.parentNode.insertBefore(l,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var or={$$typeof:Ga,Provider:null,Consumer:null,_currentValue:Vo,_currentValue2:Vo,_threadCount:0};function lT(e,t,n,a,l,o,i,r,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=uf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uf(0),this.hiddenUpdates=uf(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function yS(e,t,n,a,l,o,i,r,s,u,c,p){return e=new lT(e,t,n,i,s,u,c,p,r),t=1,o===!0&&(t|=24),o=An(3,null,null,t),e.current=o,o.stateNode=e,t=sp(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},dp(o),e}function SS(e){return e?(e=Hi,e):Hi}function CS(e,t,n,a,l,o){l=SS(l),a.context===null?a.context=l:a.pendingContext=l,a=Ql(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=Zl(e,a,t),n!==null&&(On(n,e,t),rs(n,e,t))}function yv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ip(e,t){yv(e,t),(e=e.alternate)&&yv(e,t)}function xS(e){if(e.tag===13||e.tag===31){var t=$o(e,67108864);t!==null&&On(t,e,67108864),Ip(e,67108864)}}function Sv(e){if(e.tag===13||e.tag===31){var t=Yn();t=Qm(t);var n=$o(e,t);n!==null&&On(n,e,t),Ip(e,t)}}var ir=!0;function oT(e,t,n,a){var l=oe.T;oe.T=null;var o=De.p;try{De.p=2,Xp(e,t,n,a)}finally{De.p=o,oe.T=l}}function iT(e,t,n,a){var l=oe.T;oe.T=null;var o=De.p;try{De.p=8,Xp(e,t,n,a)}finally{De.p=o,oe.T=l}}function Xp(e,t,n,a){if(ir){var l=jm(a);if(l===null)Df(e,t,a,Wc,n),Cv(e,a);else if(sT(l,e,t,n,a))a.stopPropagation();else if(Cv(e,a),t&4&&-1<rT.indexOf(e)){for(;l!==null;){var o=ur(l);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=Oo(o.pendingLanes);if(i!==0){var r=o;for(r.pendingLanes|=2,r.entangledLanes|=2;i;){var s=1<<31-Kn(i);r.entanglements[1]|=s,i&=~s}Ya(o),(Oe&6)===0&&(Jc=Fn()+500,Gs(0,!1))}}break;case 31:case 13:r=$o(o,2),r!==null&&On(r,o,2),hd(),Ip(o,2)}if(o=jm(a),o===null&&Df(e,t,a,Wc,n),o===l)break;l=o}l!==null&&a.stopPropagation()}else Df(e,t,a,null,n)}}function jm(e){return e=Wm(e),jp(e)}var Wc=null;function jp(e){if(Wc=null,e=zo(e),e!==null){var t=Ds(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=kv(t),e!==null)return e;e=null}else if(n===31){if(e=Mv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Wc=e,null}function wS(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(CC()){case zv:return 2;case Hv:return 8;case Mc:case xC:return 32;case Vv:return 268435456;default:return 32}default:return 32}}var Fm=!1,to=null,no=null,ao=null,As=new Map,Os=new Map,Gl=[],rT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cv(e,t){switch(e){case"focusin":case"focusout":to=null;break;case"dragenter":case"dragleave":no=null;break;case"mouseover":case"mouseout":ao=null;break;case"pointerover":case"pointerout":As.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Os.delete(t.pointerId)}}function Qr(e,t,n,a,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[l]},t!==null&&(t=ur(t),t!==null&&xS(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function sT(e,t,n,a,l){switch(t){case"focusin":return to=Qr(to,e,t,n,a,l),!0;case"dragenter":return no=Qr(no,e,t,n,a,l),!0;case"mouseover":return ao=Qr(ao,e,t,n,a,l),!0;case"pointerover":var o=l.pointerId;return As.set(o,Qr(As.get(o)||null,e,t,n,a,l)),!0;case"gotpointercapture":return o=l.pointerId,Os.set(o,Qr(Os.get(o)||null,e,t,n,a,l)),!0}return!1}function TS(e){var t=zo(e.target);if(t!==null){var n=Ds(t);if(n!==null){if(t=n.tag,t===13){if(t=kv(n),t!==null){e.blockedOn=t,Jg(e.priority,function(){Sv(n)});return}}else if(t===31){if(t=Mv(n),t!==null){e.blockedOn=t,Jg(e.priority,function(){Sv(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Tc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=jm(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Yf=a,n.target.dispatchEvent(a),Yf=null}else return t=ur(n),t!==null&&xS(t),e.blockedOn=n,!1;t.shift()}return!0}function xv(e,t,n){Tc(e)&&n.delete(t)}function uT(){Fm=!1,to!==null&&Tc(to)&&(to=null),no!==null&&Tc(no)&&(no=null),ao!==null&&Tc(ao)&&(ao=null),As.forEach(xv),Os.forEach(xv)}function lc(e,t){e.blockedOn===t&&(e.blockedOn=null,Fm||(Fm=!0,Dt.unstable_scheduleCallback(Dt.unstable_NormalPriority,uT)))}var oc=null;function wv(e){oc!==e&&(oc=e,Dt.unstable_scheduleCallback(Dt.unstable_NormalPriority,function(){oc===e&&(oc=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(jp(a||n)===null)continue;break}var o=ur(n);o!==null&&(e.splice(t,3),t-=3,dm(o,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function rr(e){function t(s){return lc(s,e)}to!==null&&lc(to,e),no!==null&&lc(no,e),ao!==null&&lc(ao,e),As.forEach(t),Os.forEach(t);for(var n=0;n<Gl.length;n++){var a=Gl[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Gl.length&&(n=Gl[0],n.blockedOn===null);)TS(n),n.blockedOn===null&&Gl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],o=n[a+1],i=l[Bn]||null;if(typeof o=="function")i||wv(n);else if(i){var r=null;if(o&&o.hasAttribute("formAction")){if(l=o,i=o[Bn]||null)r=i.formAction;else if(jp(l)!==null)continue}else r=i.action;typeof r=="function"?n[a+1]=r:(n.splice(a,3),a-=3),wv(n)}}}function ES(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return l=i})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Fp(e){this._internalRoot=e}vd.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,a=Yn();CS(n,a,e,t,null,null)};vd.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;CS(e.current,2,null,e,null,null),hd(),t[sr]=null}};function vd(e){this._internalRoot=e}vd.prototype.unstable_scheduleHydration=function(e){if(e){var t=qv();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Gl.length&&t!==0&&t<Gl[n].priority;n++);Gl.splice(n,0,e),n===0&&TS(e)}};var Tv=Ev.version;if(Tv!=="19.3.1")throw Error(z(527,Tv,"19.3.1"));De.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=cC(t),e=e!==null?Rv(e):null,e=e===null?null:e.stateNode,e};var cT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:oe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Zr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Zr.isDisabled&&Zr.supportsFiber))try{Bs=Zr.inject(cT),Jn=Zr}catch{}var Zr;yd.createRoot=function(e,t){if(!Nv(e))throw Error(z(299));var n=!1,a="",l=o0,o=i0,i=r0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=yS(e,1,!1,null,null,n,a,null,l,o,i,ES),e[sr]=t.current,Lp(e),new Fp(t)};yd.hydrateRoot=function(e,t,n){if(!Nv(e))throw Error(z(299));var a=!1,l="",o=o0,i=i0,r=r0,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=yS(e,1,!0,t,n??null,a,l,s,o,i,r,ES),t.context=SS(null),n=t.current,a=Yn(),a=Qm(a),l=Ql(a),l.callback=null,Zl(n,l,a),n=a,t.current.lanes=n,Hs(t,n),Ya(t),e[sr]=t.current,Lp(e),new vd(t)};yd.version="19.3.1"});var RS=za((WN,MS)=>{"use strict";P();function kS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kS)}catch(e){console.error(e)}}kS(),MS.exports=NS()});var zS=za(Cd=>{"use strict";P();var mT=Symbol.for("react.transitional.element"),pT=Symbol.for("react.fragment");function BS(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var l in t)l!=="key"&&(n[l]=t[l])}else n=t;return t=n.ref,{$$typeof:mT,type:e,key:a,ref:t!==void 0?t:null,props:n}}Cd.Fragment=pT;Cd.jsx=BS;Cd.jsxs=BS});var Y=za((ok,HS)=>{"use strict";P();HS.exports=zS()});P();var te=_(Re(),1),R1=_(RS(),1);var ba={};Gd(ba,{Accordion:()=>Cr,Alert:()=>Rl,AlertDialog:()=>hh,Allocation:()=>Mh,Arrange:()=>Ah,ArrowDownIcon:()=>rh,AspectRatio:()=>mu,Attachment:()=>Lr,Avatar:()=>$n,BackIcon:()=>wl,Badge:()=>on,Blank:()=>ol,Board:()=>Oh,Box:()=>So,Breadcrumb:()=>cu,Bubble:()=>Vr,Button:()=>X,ButtonGroup:()=>ph,Calendar:()=>ri,CalendarIcon:()=>vr,Card:()=>si,Carousel:()=>su,Chart:()=>ci,CheckIcon:()=>tn,Checkbox:()=>an,ChevronIcon:()=>cn,ClockIcon:()=>uh,CloseIcon:()=>xn,Cluster:()=>_r,CodeBlock:()=>ut,Collapsible:()=>Sr,Collection:()=>Cu,Combobox:()=>xo,Command:()=>wo,CommandIcon:()=>Ys,Confirm:()=>Td,ContextMenu:()=>tu,CopyIcon:()=>ni,DataTable:()=>tl,DatePicker:()=>Br,DateRange:()=>Ml,Dialog:()=>Or,Direction:()=>bu,DownIcon:()=>Vn,DownloadIcon:()=>lh,Drawer:()=>lu,DropIcon:()=>gT,DropdownMenu:()=>yo,Empty:()=>Aa,Estimate:()=>zh,EyeIcon:()=>Fs,Field:()=>It,FileIcon:()=>Na,FirstIcon:()=>eh,Fold:()=>Ln,FoldX:()=>ST,Foresight:()=>Bh,Form:()=>Ol,FormField:()=>Mt,FormSection:()=>Su,Fuse:()=>ft,GaugeIcon:()=>Xs,Gist:()=>Vh,GridIcon:()=>ah,GripIcon:()=>ch,HistoryIcon:()=>dh,HoverCard:()=>Zs,IconButton:()=>el,InfoIcon:()=>yr,Inline:()=>nt,Input:()=>Ce,InputGroup:()=>Tr,InputOTP:()=>Er,Item:()=>pa,Joined:()=>vt,Kbd:()=>zr,Label:()=>nu,LastIcon:()=>th,Ledger:()=>DT,ListIcon:()=>js,Marker:()=>vu,Menubar:()=>eu,Message:()=>ll,MessageScroller:()=>yu,MoonIcon:()=>ih,MoreIcon:()=>sh,MultiCombobox:()=>Mr,MultiSelect:()=>ka,NativeSelect:()=>Rr,NavigationMenu:()=>uu,Outcome:()=>Ad,Pagination:()=>Dr,PersonIcon:()=>hT,Picker:()=>kl,PlusIcon:()=>ti,Popover:()=>li,Pressable:()=>Th,Preview:()=>Od,PrinterIcon:()=>ho,Progress:()=>fa,ProofCompare:()=>Nh,Questionnaire:()=>di,RadioGroup:()=>Co,Repeat:()=>wh,Resizable:()=>iu,ReturnIcon:()=>wd,Reveal:()=>Pr,RevisionField:()=>kh,Rewind:()=>Lh,SNAPPY:()=>xr,ScrollArea:()=>gu,SearchIcon:()=>hr,Select:()=>Pn,SendIcon:()=>br,Sentence:()=>mi,Separator:()=>pu,Sheet:()=>au,Sidebar:()=>ou,SidebarIcon:()=>nh,Skeleton:()=>ui,SlatsIcon:()=>Js,Slider:()=>Ma,Spinner:()=>hu,Stack:()=>Ve,StackIcon:()=>Ks,Stage:()=>To,SunIcon:()=>oh,Surface:()=>_n,Switch:()=>fn,Table:()=>ii,Tabs:()=>oi,Tape:()=>Ar,Textarea:()=>Nl,TimeInput:()=>Eo,Toaster:()=>xh,Toggle:()=>vo,ToggleGroup:()=>kr,Tooltip:()=>Qs,Trace:()=>Al,Tradeoff:()=>Hh,TrashIcon:()=>po,TrayIcon:()=>gr,Tree:()=>Dh,Typography:()=>Hr,UpDownIcon:()=>xd,VisuallyHidden:()=>Eh,WarnIcon:()=>Tl,Wipe:()=>Md,adjustGuess:()=>d1,carry:()=>Rh,clamp:()=>ke,cx:()=>ve,engineName:()=>fT,loadRustEngine:()=>Zp,makeSpring:()=>Ea,outline:()=>dn,rebalance:()=>Ur,reducedMotion:()=>Bt,report:()=>kd,reportWork:()=>Ch,rove:()=>Za,rustField:()=>xl,setSoftness:()=>_S,syncSoftness:()=>ai,toast:()=>OT,triple:()=>f1,useCarry:()=>wu,useCheckpoint:()=>Rd,useControlled:()=>le,useDirection:()=>MT,useField:()=>El,useGlide:()=>Ws,useHotkey:()=>ru,useIsoLayoutEffect:()=>ee,useMorph:()=>wr,useSieve:()=>Ed,useSpring:()=>zn});P();P();var Cn=_(Re(),1),ve=(...e)=>e.filter(Boolean).join(" "),ke=(e,t,n)=>Math.min(n,Math.max(t,e)),ee=typeof window>"u"?Cn.useEffect:Cn.useLayoutEffect;function le(e,t,n){let[a,l]=(0,Cn.useState)(t),o=e===void 0?a:e,i=(0,Cn.useRef)(n);ee(()=>{i.current=n});let r=(0,Cn.useCallback)(s=>{l(s),i.current?.(s)},[]);return[o,r]}var Sd=8192,bt,en,Gt,fo,mo;function AS(){return bt||([bt,en,Gt,fo,mo]=Array.from({length:5},()=>new Float32Array(Sd))),$p.pop()??Qa.length}var dT=(e,t,n,a)=>{let l=n/a,o=0;for(let i=0;i<a;i++)for(let r=e;r<t;r++)en[r]+=((Gt[r]-bt[r])*fo[r]-en[r]*mo[r])*l,bt[r]+=en[r]*l;for(let i=e;i<t;i++)Math.abs(Gt[i]-bt[i])<.002&&Math.abs(en[i])<.02?(bt[i]=Gt[i],en[i]=0):o++;return o},Jp=dT,OS=!1,fT=()=>OS?"rust":"js",xl=null;async function Zp(e){try{let t=e instanceof Promise?await(await e).arrayBuffer():e,{instance:n}=await WebAssembly.instantiate(t),a=n.exports,l=[a.x,a.v,a.t,a.k,a.c].map(o=>new Float32Array(a.memory.buffer,o(),Sd));return bt&&[bt,en,Gt,fo,mo].forEach((o,i)=>l[i].set(o)),[bt,en,Gt,fo,mo]=l,Jp=a.step,xl={boxes:new Float32Array(a.memory.buffer,a.boxes(),256*6),hulls:new Float32Array(a.memory.buffer,a.hulls(),6144),cells:new Float32Array(a.memory.buffer,a.cells(),65536),soften:a.soften,run:a.field},OS=!0}catch{return!1}}var Qa=[],$p=[],ei=new Set,Kp=0,Yp=0,Bt=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Wp=e=>{bt[e]=Gt[e],en[e]=0,ei.delete(e),Qa[e]?.paint(bt[e],0),Qa[e]?.rest?.()},DS=e=>{let t=Math.min((e-Yp)/1e3||.016666666666666666,.03333333333333333);Yp=e;let n=[...ei];if(n.length*4<Qa.length)for(let a of n)Jp(a,a+1,t,8);else Jp(0,Qa.length,t,8);for(let a of n)en[a]===0&&bt[a]===Gt[a]?Wp(a):Qa[a]?.paint(bt[a],en[a]);Kp=ei.size?requestAnimationFrame(DS):0},Qp=e=>{if(Bt())return Wp(e);ei.add(e),Kp||(Yp=performance.now()-16,Kp=requestAnimationFrame(DS))};function Ea(e,t,n=420,a=34,l){let o=AS();if(o>=Sd){let i=e;return{to(r){i=r,t(),l?.()},jump(r){i=r,t()},tune(){},get:()=>i,end(){}}}return Qa[o]={paint:t,rest:l},bt[o]=Gt[o]=e,en[o]=0,fo[o]=n,mo[o]=a,{to(i){Gt[o]===i&&bt[o]===i||(Gt[o]=i,Qp(o))},jump(i){bt[o]=Gt[o]=i,en[o]=0,ei.delete(o),t()},tune(i,r){fo[o]=i,mo[o]=r},get:()=>bt[o],end(){ei.delete(o),Qa[o]=void 0,bt[o]=Gt[o]=en[o]=0,$p.push(o)}}}function zn(e,t,n=420,a=34,l){let o=(0,Cn.useRef)(-1),i=(0,Cn.useRef)(t),r=(0,Cn.useRef)(l),s=(0,Cn.useRef)({x:e,k:n,c:a}),u=(0,Cn.useRef)(null);return ee(()=>{i.current=t,r.current=l}),ee(()=>{let c=AS();if(c>=Sd){i.current(s.current.x,0);return}return Qa[c]={paint:(p,f)=>i.current(p,f),rest:()=>r.current?.()},bt[c]=Gt[c]=s.current.x,en[c]=0,fo[c]=s.current.k,mo[c]=s.current.c,o.current=c,i.current(bt[c],0),()=>{s.current.x=Gt[c],ei.delete(c),Qa[c]=void 0,bt[c]=Gt[c]=en[c]=0,$p.push(c),o.current=-1}},[]),u.current??={to(c){let p=o.current;if(p<0){s.current.x=c,i.current(c,0),r.current?.();return}Gt[p]=c,Qp(p)},jump(c){let p=o.current;if(s.current.x=c,p<0){i.current(c,0);return}Gt[p]=c,Wp(p)},kick(c){let p=o.current;p<0||Bt()||(en[p]+=c,Qp(p))},tune(c,p){let f=o.current;f>=0&&(fo[f]=c,mo[f]=p)},get(){return o.current<0?s.current.x:bt[o.current]}}}P();var $a=_(Re(),1);P();var K=_(Y(),1),Hn=e=>function({size:n=18,className:a}){return(0,K.jsx)("svg",{className:a?`sl-ico ${a}`:"sl-ico",width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.15,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e})},tt=(...e)=>Hn(e.map(t=>(0,K.jsx)("path",{d:t},t))),hr=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,K.jsx)("path",{d:"m16 16 4.2 4.2"})]})),ti=tt("M12 5v14","M5 12h14"),tn=tt("m5 12.5 4.6 4.6L19 7.5"),xn=tt("M6 6l12 12","M18 6 6 18"),cn=tt("M9 5.8l5.1 4.9q1.4 1.3 0 2.6L9 18.2"),eh=tt("M5 5v14","M18 6l-5 5q-1 1 0 2l5 5"),th=tt("M19 5v14","M6 6l5 5q1 1 0 2l-5 5"),wl=tt("M15 5.8l-5.1 4.9q-1.4 1.3 0 2.6l5.1 4.9"),Vn=tt("M5.8 9l4.9 5.1q1.3 1.4 2.6 0L18.2 9"),xd=tt("m8 9.5 4-4 4 4","m8 14.5 4 4 4-4"),nh=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"3.5",y:"5",width:"17",height:"14",rx:"3.5"}),(0,K.jsx)("path",{d:"M9.5 5v14"})]})),gr=tt("M4 13.5 6.3 6.6A2.3 2.3 0 0 1 8.5 5h7a2.3 2.3 0 0 1 2.2 1.6L20 13.5V17a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17z","M4 13.5h4.2l1.3 2.3h5l1.3-2.3H20"),ah=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,K.jsx)("rect",{x:"13.4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,K.jsx)("rect",{x:"4",y:"13.4",width:"6.6",height:"6.6",rx:"2"}),(0,K.jsx)("rect",{x:"13.4",y:"13.4",width:"6.6",height:"6.6",rx:"2"})]})),lh=tt("M12 4v11","m7.5 10.8 4.5 4.5 4.5-4.5","M5 19.5h14"),oh=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("circle",{cx:"12",cy:"12",r:"3.8"}),(0,K.jsx)("path",{d:"M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.2 1.2M17.2 17.2l1.2 1.2M5.6 18.4l1.2-1.2M17.2 6.8l1.2-1.2"})]})),ih=tt("M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"),po=tt("M4.5 7h15","M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7","m6.5 7 .8 11a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-11"),br=tt("M20 4 10.8 13.2","M20 4l-5.6 16-3.6-6.8L4 9.6z"),Xs=tt("M5.2 17.5a8.5 8.5 0 1 1 13.6 0","m12 13.5 3.4-4.2"),js=tt("M9 6.5h11","M9 12h11","M9 17.5h11","M4.6 6.5h.01","M4.6 12h.01","M4.6 17.5h.01"),vr=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"4",y:"5.5",width:"16",height:"14.5",rx:"3.5"}),(0,K.jsx)("path",{d:"M4 10.2h16M8.5 3.5v3.6M15.5 3.5v3.6"})]})),ho=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("path",{d:"M7.5 8V5.5A1.5 1.5 0 0 1 9 4h6a1.5 1.5 0 0 1 1.5 1.5V8"}),(0,K.jsx)("path",{d:"M7 16.5H6A2.5 2.5 0 0 1 3.5 14v-3.5A2.5 2.5 0 0 1 6 8h12a2.5 2.5 0 0 1 2.5 2.5V14a2.5 2.5 0 0 1-2.5 2.5h-1"}),(0,K.jsx)("rect",{x:"7.5",y:"13.5",width:"9",height:"6.5",rx:"1.5"})]})),hT=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("circle",{cx:"12",cy:"8.2",r:"3.7"}),(0,K.jsx)("path",{d:"M5 19.5c.8-3.3 3.6-5 7-5s6.200 1.700 7 5"})]})),Na=tt("M13.5 3.500H8A2.500 2.500 0 0 0 5.500 6v12A2.500 2.500 0 0 0 8 20.500h8a2.500 2.500 0 0 0 2.500-2.500V8.500z","M13.500 3.500v5h5"),ni=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"8.500",y:"8.500",width:"11.500",height:"11.500",rx:"3"}),(0,K.jsx)("path",{d:"M15.500 5.200A2.500 2.500 0 0 0 13.300 4H6.500A2.500 2.500 0 0 0 4 6.500v6.800a2.500 2.500 0 0 0 1.200 2.200"})]})),Tl=tt("M12 8.500v4.500","M12 16.500h.01","M10.200 4.800 3.300 16.700A2 2 0 0 0 5 19.700h14a2 2 0 0 0 1.700-3L13.800 4.800a2.100 2.100 0 0 0-3.600 0z"),rh=tt("M12 5v14","m6.500 13.500 5.500 5.500 5.500-5.500"),Fs=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("path",{d:"M2.800 12S6 5.800 12 5.800 21.200 12 21.200 12 18 18.200 12 18.200 2.800 12 2.800 12z"}),(0,K.jsx)("circle",{cx:"12",cy:"12",r:"2.800"}),(0,K.jsx)("path",{className:"slash",d:"M4.500 19.500 19.500 4.500"})]})),gT=tt("M12 3.500s6 6.300 6 10.500a6 6 0 0 1-12 0c0-4.200 6-10.500 6-10.500z"),sh=tt("M6 12h.01","M12 12h.01","M18 12h.01"),Js=Hn((0,K.jsxs)("g",{fill:"currentColor",stroke:"none",transform:"skewX(-10) translate(2 0)",children:[(0,K.jsx)("rect",{x:"3",y:"6",width:"5",height:"15",rx:"2.5",opacity:".55"}),(0,K.jsx)("rect",{x:"10",y:"3",width:"5",height:"18",rx:"2.5"}),(0,K.jsx)("rect",{x:"17",y:"3",width:"5",height:"12",rx:"2.5",opacity:".75"})]})),Ks=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("path",{d:"M3 8q-1-1 0-1.5l8-4q1-.5 2 0l8 4q1 .5 0 1.5l-8 4q-1 .5-2 0z",fill:"currentColor",fillOpacity:".18"}),(0,K.jsx)("path",{d:"m3 12 8 4q1 .5 2 0l8-4m-18 5 8 4q1 .5 2 0l8-4"})]})),Ys=tt("M8.5 8.5h-3a3 3 0 1 1 3-3v13a3 3 0 1 1-3-3h13a3 3 0 1 1-3 3v-13a3 3 0 1 1 3 3z"),wd=tt("M20 5v6q0 4-4 4H4","m9 9-5 5q-1 1 0 2l5 5"),yr=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"3",y:"3",width:"18",height:"18",rx:"7",fill:"currentColor",fillOpacity:".14"}),(0,K.jsx)("path",{d:"M12 11v5m0-9v.2"})]})),uh=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,K.jsx)("path",{d:"M12 6.5V12l4 2.5"})]})),ch=tt("M9 6h.01","M15 6h.01","M9 12h.01","M15 12h.01","M9 18h.01","M15 18h.01"),dh=tt("M4 4.5v4.500h4.500","M4.600 9A8.300 8.300 0 1 1 3.700 13","M12 7.800V12l3 2");P();var qt=_(Re(),1);P();var fh,mh,PS,go=.42;function _S(e){e===go||!(e>=0&&e<=1)||(go=e,GS=US())}var ai=e=>_S(parseFloat(getComputedStyle(e).getPropertyValue("--sl-soft")||"0.42"));function VS(e,t,n,a){let l=n[a+4],o=Math.abs(e-n[a])-n[a+2]+l,i=Math.abs(t-n[a+1])-n[a+3]+l;if(o<=0||i<=0)return Math.max(o,i)-l;let r=o*o,s=i*i;return Math.sqrt(Math.sqrt(r*r+s*s))*go+Math.sqrt(r+s)*(1-go)-l}function bT(e,t,n,a,l,o,i){fh??=new Float32Array(65536);for(let r=0;r<a;r++)for(let s=0;s<n;s++){let u=o+s*l,c=i+r*l,p=1e6,f=1e6;for(let d=0;d<e*6;d+=6){let g=VS(u,c,mh,d),x=mh[d+5],w=Math.max(x-Math.abs(p-g),0);p=Math.min(p,g)-w*w/x/4}for(let d=0;d<t*6;d+=6)f=Math.min(f,VS(u,c,PS,d));fh[r*n+s]=Math.max(p,f)}return fh}function vT(e,t){let n=(o,i)=>Math.abs(o-i)<.6,a=(o,i,r,s,u)=>{let c=[];for(let p of[...o].sort((f,d)=>n(f[s],d[s])?f[i]-d[i]:f[s]-d[s])){let f=c.find(d=>n(d[s],p[s])&&n(d[u],p[u])&&p[i]-d[i]-d[r]<Math.min(d.k,p.k)/3.2&&p[i]>=d[i]);f?f[r]=Math.max(p[i]+p[r],f[i]+f[r])-f[i]:c.push({...p})}return c},l=a(e,"x","w","y","h");return t?l:a(l,"y","h","x","w")}var yT=[[],[3,0],[0,1],[3,1],[1,2],[3,0,1,2],[0,2],[3,2],[2,3],[2,0],[0,1,2,3],[2,1],[1,3],[1,0],[0,3],[]],US=()=>Array.from({length:9},(e,t)=>{let n=t/8*(Math.PI/2),a=Math.cos(n),l=Math.sin(n),o=1/((a**4+l**4)**.25*go+1-go);return[a*o,l*o]}),GS=US();function LS(e){let t=Math.min(e.r,e.w/2,e.h/2),n=s=>s.toFixed(2),a=e.x+e.w,l=e.y+e.h;if(go===0){let s=`A${n(t)} ${n(t)} 0 0 1 `;return`M${n(e.x+t)} ${n(e.y)}H${n(a-t)}${s}${n(a)} ${n(e.y+t)}V${n(l-t)}${s}${n(a-t)} ${n(l)}H${n(e.x+t)}${s}${n(e.x)} ${n(l-t)}V${n(e.y+t)}${s}${n(e.x+t)} ${n(e.y)}Z`}let o=[],i=(s,u,c)=>{for(let[p,f]of GS){let[d,g]=c(p,f);o.push([s+d*t,u+g*t])}};i(e.x+e.w-t,e.y+e.h-t,(s,u)=>[s,u]),i(e.x+t,e.y+e.h-t,(s,u)=>[-u,s]),i(e.x+t,e.y+t,(s,u)=>[-s,-u]),i(e.x+e.w-t,e.y+t,(s,u)=>[u,-s]);let r=`M${n(o[0][0])} ${n(o[0][1])}`;for(let s=0;s<4;s++){s&&(r+=`L${n(o[s*9][0])} ${n(o[s*9][1])}`);for(let u=0;u<8;u++){let c=s*9+u,p=o[u?c-1:c],f=o[c],d=o[c+1],g=o[u<7?c+2:c+1];r+=`C${n(f[0]+(d[0]-p[0])/6)} ${n(f[1]+(d[1]-p[1])/6)} ${n(d[0]-(g[0]-f[0])/6)} ${n(d[1]-(g[1]-f[1])/6)} ${n(d[0])} ${n(d[1])}`}}return r+"Z"}function dn(e,t=!1){if(e.length===1)return LS(e[0]);let n=vT(e,t),a=Math.min(n.length,256);if(!a)return"";let l=(N,T)=>(!t||Math.min(N.y+N.h,T.y+T.h)-Math.max(N.y,T.y)>0)&&Math.max(N.x-T.x-T.w,T.x-N.x-N.w,N.y-T.y-T.h,T.y-N.y-N.h)<Math.min(N.k,T.k)/2;if(!n.some((N,T)=>n.some((b,k)=>k<T&&l(N,b))))return n.slice(0,a).map(LS).join("");let o=1/0,i=1/0,r=-1/0,s=-1/0;for(let N=0;N<a;N++){let T=n[N];o=Math.min(o,T.x),i=Math.min(i,T.y),r=Math.max(r,T.x+T.w),s=Math.max(s,T.y+T.h)}let u=14,c=r-o+u*2,p=s-i+u*2,f=Math.max(1.5,Math.sqrt(c*p/3e4)),d=Math.ceil(c/f)+1,g=Math.ceil(p/f)+1,x=o-u,w=i-u;if(d*g>65536)return"";let h=xl?.boxes??(mh??=new Float32Array(256*6));for(let N=0;N<a;N++){let T=n[N],b=N*6,k=T.w/2,B=T.h/2;h[b]=T.x+k,h[b+1]=T.y+B,h[b+2]=k,h[b+3]=B,h[b+4]=Math.min(T.r,k,B),h[b+5]=Math.max(T.k,.01)}let v=xl?.hulls??(PS??=new Float32Array(6144)),S=0,y=(N,T)=>{if(S>=1024)return;let b=Math.min(N.x,T.x),k=Math.min(N.y,T.y),B=(Math.max(N.x+N.w,T.x+T.w)-b)/2,D=(Math.max(N.y+N.h,T.y+T.h)-k)/2;v.set([b+B,k+D,B,D,Math.min(Math.max(N.r,T.r),Math.max(Math.min(N.w,N.h),Math.min(T.w,T.h))/2),0],S++*6)};for(let N=0;N<a;N++){let T=n[N];y(T,T);for(let b=0;b<N;b++){let k=n[b];l(T,k)&&y(T,k)}}let C;xl?(xl.soften(go),xl.run(a,S,d,g,f,x,w),C=xl.cells):C=bT(a,S,d,g,f,x,w);let O=new Map;for(let N=0;N<g-1;N++)for(let T=0;T<d-1;T++){let b=N*d+T,k=(C[b]<0?1:0)|(C[b+1]<0?2:0)|(C[b+d+1]<0?4:0)|(C[b+d]<0?8:0);if(k===0||k===15)continue;let B=[b*2,(b+1)*2+1,(b+d)*2,b*2+1],D=yT[k];for(let A=0;A<D.length;A+=2)O.set(B[D[A]],B[D[A+1]])}let R=N=>{let T=N>>1,b=T%d,k=(T-b)/d,B=C[T],D=C[N&1?T+d:T+1],A=B/(B-D);return N&1?[x+b*f,w+(k+A)*f]:[x+(b+A)*f,w+k*f]},M="";for(let N of O.keys()){if(!O.has(N))continue;let T=[];for(let D=N;D!==void 0&&O.has(D);){T.push(R(D));let A=O.get(D);O.delete(D),D=A}let b=T.filter((D,A)=>{let V=T[(A||T.length)-1],I=T[(A+1)%T.length];return Math.abs((D[0]-V[0])*(I[1]-V[1])-(D[1]-V[1])*(I[0]-V[0]))>.02});if(b.length<3)continue;let k=D=>D.toFixed(1),B=D=>{let A=b[D],V=b[(D+1)%b.length];return`${k((A[0]+V[0])/2)} ${k((A[1]+V[1])/2)}`};M+=`M${B(b.length-1)}`+b.map((D,A)=>`Q${k(D[0])} ${k(D[1])} ${B(A)}`).join("")+"Z"}return M}var bo=_(Y(),1);function vt({open:e,onClose:t,anchor:n,copy:a,children:l,label:o,role:i,id:r,align:s="start",flush:u,className:c,focus:p,tone:f="plain",reserveBelow:d}){let[g,x]=(0,qt.useState)(e);e&&!g&&x(!0);let w=(0,qt.useRef)(null),h=(0,qt.useRef)(null),v=(0,qt.useRef)(null),S=(0,qt.useRef)(null),y=(0,qt.useRef)(null),C=(0,qt.useRef)(null),O=(0,qt.useRef)(null),R=(0,qt.useRef)(t),M=(0,qt.useRef)(null);(0,qt.useLayoutEffect)(()=>{R.current=t});let N=()=>{let b=O.current,k=ke(C.current?.get()??0,0,1);if(!b||!y.current||!S.current)return;let{a:B,p:D}=b,A=(fe,ct)=>fe+(ct-fe)*k,V={x:A(B.x,D.x),y:A(B.y,D.y),w:Math.max(A(B.w,D.w),1),h:Math.max(A(B.h,D.h),1),r:A(B.r,D.r),k:D.k};u&&n.current&&n.current.style.setProperty("--sl-seam",Math.max(0,B.r-k*D.h)+"px");let I=u?dn([{x:B.x,y:Math.min(B.y,V.y),w:B.w,h:Math.max(B.y+B.h,V.y+V.h)-Math.min(B.y,V.y),r:B.r,k:0}]):a===null?dn([V]):dn([B,V]);y.current.setAttribute("d",I),S.current.style.clipPath=`path("${I}")`,h.current&&(h.current.style.opacity=String(ke((k-.25)/.5,0,1)))},T=b=>{let k=n.current,B=w.current,D=h.current;if(!k||!B||!D)return;let A=u?0:a===null?4:2,V=document.documentElement.clientWidth,I=window.visualViewport,fe=I?.offsetTop??0,ct=fe+(I?.height??innerHeight),Se=10;if(b.bottom<fe||b.top>ct||b.right<0||b.left>V){B.dataset.open==="true"&&R.current();return}D.style.removeProperty("--sl-room"),D.style.width=u?`${b.width}px`:"";let En=ct-b.bottom-A-Se,at=b.top-fe-A-Se,ea=D.scrollHeight,xe=En<Math.min(ea,440)&&at>En;D.style.setProperty("--sl-room",ke(xe?at:En,0,440)+"px"),B.dataset.side=xe?"above":"below",u&&(k.dataset.join=B.dataset.side);let{width:Vt,height:jt}=D.getBoundingClientRect();d&&B.dataset.open==="true"&&k.parentElement?.style.setProperty("--sl-spread",xe?"0px":jt+A+4+"px");let lt=s==="end"!=(getComputedStyle(k).direction==="rtl"),Nn=u?b.left:ke(s==="center"?b.left+b.width/2-Vt/2:lt?b.right-Vt:b.left,Se,Math.max(Se,V-Vt-Se)),F=xe?b.top-A-jt:b.bottom+A,ie=Math.min(b.left,Nn)-24,Le=Math.min(b.top,F)-24;B.style.left=`${ie}px`,B.style.top=`${Le}px`,B.style.width=`${Math.max(b.right,Nn+Vt)-ie+24}px`,B.style.height=`${Math.max(b.bottom,F+jt)-Le+24}px`,D.style.left=`${Nn-ie}px`,D.style.top=`${F-Le}px`,v.current&&Object.assign(v.current.style,{left:`${b.left-ie}px`,top:`${b.top-Le}px`,width:`${b.width}px`,height:`${b.height}px`,fontSize:getComputedStyle(k).fontSize,fontWeight:getComputedStyle(k).fontWeight,letterSpacing:getComputedStyle(k).letterSpacing}),ai(k);let Ft=getComputedStyle(k),Tt=Math.min(parseFloat(xe?Ft.borderBottomLeftRadius:Ft.borderTopLeftRadius)||18,b.height/2),Xe=parseFloat(getComputedStyle(D).borderTopLeftRadius)||22;O.current={a:{x:b.left-ie,y:b.top-Le,w:b.width,h:b.height,r:Tt,k:34},p:{x:Nn-ie,y:F-Le,w:Vt,h:jt,r:Xe,k:30}},N()};return(0,qt.useLayoutEffect)(()=>{if(!g||!n.current)return;let b=w.current,k=n.current;b.showPopover?.(),C.current=Ea(0,N,600,47,()=>{C.current?.get()===0&&x(!1)});let B=k.getBoundingClientRect();T(B);let D=0,A=!1,V=()=>{A=!0},I=()=>{let ct=k.getBoundingClientRect();(A||B.x!==ct.x||B.y!==ct.y||B.width!==ct.width||B.height!==ct.height)&&(B=ct,A=!1,T(B)),D=requestAnimationFrame(I)};D=requestAnimationFrame(I);let fe=new ResizeObserver(V);return fe.observe(h.current),window.visualViewport?.addEventListener("resize",V),window.visualViewport?.addEventListener("scroll",V),window.addEventListener("resize",V),()=>{cancelAnimationFrame(D),fe.disconnect(),window.visualViewport?.removeEventListener("resize",V),window.visualViewport?.removeEventListener("scroll",V),window.removeEventListener("resize",V),d&&k.parentElement?.style.removeProperty("--sl-spread"),u&&(delete k.dataset.join,k.style.removeProperty("--sl-seam")),C.current?.end(),C.current=null,b.isConnected&&b.hidePopover?.()}},[g]),(0,qt.useLayoutEffect)(()=>{if(d){let B=n.current?.parentElement;e?O.current&&w.current?.dataset.side==="below"&&B?.style.setProperty("--sl-spread",O.current.p.h+6+"px"):B?.style.removeProperty("--sl-spread")}C.current?.tune(e?600:760,e?47:52),C.current?.to(e?1:0);let b=h.current,k=B=>b?.querySelector(B);if(e&&p&&b&&!b.contains(document.activeElement)){M.current=n.current?.matches("button,a,input")?n.current:document.activeElement,(k("[data-autofocus], [data-d][tabindex='0'], [aria-selected=true]:is(button, a):not(:disabled)")??k("button:not(:disabled), a[href], input:not(:disabled), [tabindex='0']"))?.focus({preventScroll:!0});let B=document.activeElement;B instanceof HTMLElement&&b.contains(B)&&b.scrollHeight>b.clientHeight&&(b.scrollTop=B.offsetTop-(b.clientHeight-B.offsetHeight)/2)}!e&&M.current&&((w.current?.contains(document.activeElement)||document.activeElement===document.body)&&M.current.focus({preventScroll:!0}),M.current=null)},[e,g,p]),(0,qt.useEffect)(()=>{if(!e)return;let b=B=>{let D=B.target;!n.current?.contains(D)&&!w.current?.contains(D)&&R.current()},k=B=>{B.target instanceof Element&&B.target.closest("[data-escape-local]")||B.key!=="Escape"||B.defaultPrevented||w.current?.querySelector(".sl-join[data-open=true]")||(B.preventDefault(),B.stopPropagation(),R.current(),(M.current??(n.current?.matches("button, a, input")?n.current:n.current?.querySelector("input:not([type=hidden])")??n.current?.querySelector("button")))?.focus({preventScroll:!0}))};return addEventListener("focusin",b,!0),addEventListener("pointerdown",b,!0),addEventListener("keydown",k,!0),()=>{removeEventListener("focusin",b,!0),removeEventListener("pointerdown",b,!0),removeEventListener("keydown",k,!0)}},[e,n]),g?(0,bo.jsxs)("div",{ref:w,popover:"manual",className:"sl-join","data-open":e,"data-flush":u||void 0,"data-tone":f,children:[(0,bo.jsx)("svg",{"aria-hidden":"true",children:(0,bo.jsx)("path",{ref:y})}),(0,bo.jsxs)("div",{ref:S,className:"sl-join-clip",children:[a!==void 0&&(0,bo.jsx)("div",{ref:v,className:"sl-join-face","aria-hidden":"true",onPointerDown:b=>b.preventDefault(),onClick:t,children:a}),(0,bo.jsx)("div",{ref:h,id:r,role:i,"aria-label":o,className:ve("sl-join-panel",c),inert:!e,children:l})]})]}):null}var Za=(e,t="button:not(:disabled), a[href]")=>{let n=[...e.currentTarget.querySelectorAll(t)],a=n.indexOf(document.activeElement),l={ArrowDown:a+1,ArrowUp:a-1,Home:0,End:n.length-1}[e.key];l===void 0||!n.length||(e.preventDefault(),n[(l+n.length)%n.length].focus())};var rt=_(Y(),1);function Ln({open:e,children:t,className:n,...a}){return(0,rt.jsx)("div",{...a,className:ve("sl-fold",n),inert:!e,"data-open":e,children:(0,rt.jsx)("div",{children:t})})}function ST({open:e,children:t}){return(0,rt.jsx)("span",{className:"sl-foldx","data-open":e,children:(0,rt.jsx)("span",{children:t})})}function qS({label:e,children:t,on:n,set:a}){let l=(0,$a.useId)();return(0,rt.jsxs)("div",{children:[(0,rt.jsxs)("button",{type:"button",className:"sl-head","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:[(0,rt.jsx)("span",{children:e}),(0,rt.jsx)(cn,{size:16,className:"sl-turn"})]}),(0,rt.jsx)(Ln,{open:n,id:l,children:(0,rt.jsx)("div",{className:"sl-in",children:t})})]})}function Sr({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=le(n,a,l);return(0,rt.jsx)("div",{className:"sl-list-box",children:(0,rt.jsx)(qS,{label:e,on:o,set:i,children:t})})}function Cr({items:e,multiple:t,value:n,defaultValue:a=[],onValueChange:l}){let[o,i]=le(n,a,l);return(0,rt.jsx)("div",{className:"sl-list-box",children:e.map(r=>(0,rt.jsx)(qS,{label:r.label,on:o.includes(r.value),set:s=>i(s?t?[...o,r.value]:[r.value]:o.filter(u=>u!==r.value)),children:r.content},r.value))})}function Qs({children:e,text:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=le(n,a,l),r=(0,$a.useRef)(null),s=(0,$a.useId)(),u=(0,$a.useRef)(void 0),c=(p,f)=>{clearTimeout(u.current),u.current=setTimeout(()=>i(p),f)};return(0,$a.useEffect)(()=>()=>clearTimeout(u.current),[]),(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)("button",{ref:r,type:"button",className:"sl-term","aria-describedby":o?s:void 0,onPointerEnter:p=>p.pointerType==="mouse"&&c(!0,180),onPointerLeave:()=>c(!1,80),onFocus:p=>p.currentTarget.matches(":focus-visible")&&c(!0,0),onBlur:()=>c(!1,0),onClick:()=>c(!0,0),children:e}),(0,rt.jsx)(vt,{open:o,onClose:()=>i(!1),anchor:r,copy:e,id:s,role:"tooltip",align:"center",tone:"ink",className:"sl-tip",children:t})]})}function li({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l,before:o,after:i}){let[r,s]=le(n,a,l),u=(0,$a.useRef)(null),c=(0,$a.useId)();return(0,rt.jsxs)("span",{children:[o,(0,rt.jsx)("button",{ref:u,type:"button",className:"sl-term sl-term-pill","aria-expanded":r,"aria-controls":r?c:void 0,onClick:()=>s(!r),children:e}),i,(0,rt.jsx)(vt,{open:r,onClose:()=>s(!1),anchor:u,copy:e,id:c,role:"dialog",className:"sl-pop",children:t})]})}var Zs=li;P();var Je=_(Re(),1);P();var da=_(Re(),1);var Wa=_(Y(),1),xr="linear(0, 0.022, 0.078, 0.155, 0.244, 0.338, 0.431, 0.52, 0.602, 0.676, 0.741, 0.798, 0.846, 0.886, 0.918, 0.945, 0.965, 0.981, 0.993, 1.002, 1.008, 1.012, 1.014, 1.015, 1.015, 1.015, 1.014, 1.012, 1.011, 1.009, 1.008, 1.007, 1.006, 1.004, 1.004, 1.003, 1)";function wr(e){let t=(0,da.useRef)(null),n=(0,da.useRef)(0),a=(0,da.useRef)(void 0),l=(0,da.useRef)(e);return ee(()=>{let o=t.current;if(!o)return;let i=a.current?.playState==="running",r=i?o.getBoundingClientRect().width:n.current;if(l.current===e){i||(n.current=o.offsetWidth);return}l.current=e,a.current?.cancel();let s=n.current=o.offsetWidth;r&&Math.abs(r-s)>1&&!Bt()&&(a.current=o.animate([{width:`${r}px`},{width:`${s}px`}],{duration:480,easing:xr}))}),t}var $s=(e,t)=>{let n=0,a=0;for(let l=e;l&&l!==t&&(n+=l.offsetLeft,a+=l.offsetTop,!!t.contains(l.offsetParent));l=l.offsetParent);return{x:n,y:a,w:e.offsetWidth,h:e.offsetHeight}};function ft({at:e,one:t,rows:n,runs:a,radius:l=999,reach:o=42,trace:i="hover",className:r="",children:s}){let u=(0,da.useRef)(null),c=(0,da.useRef)(null),p=(0,da.useRef)(null),f=(0,da.useRef)(null),d=f.current??={bodies:new Map,bands:new Map,trip:null,hint:null,over:null,due:!1,dead:!1,stamp:-1e9,r:l},g=(C,O,R)=>{let M=C.w*O,N=C.h*O;return{x:C.x+C.w/2-M/2,y:C.y+C.h/2-N/2,w:M,h:N,r:d.r*O,k:R}},x=()=>{if(d.due=!1,d.dead||!u.current)return;let C=[];if(d.trip){let[R,M,N,T,b,k]=d.trip.map(A=>A.get()),B=Math.hypot(b-R,k-M),D=Math.min(B/(T*2.4),1);C.push(g({x:R,y:M,w:N,h:T},1-D*.07,o+14)),B>1&&C.push(g({x:b,y:k,w:N,h:T},1-D*.42,o+14))}else if(a)for(let R of d.bands.values())R.w.get()>3&&C.push({x:R.x.get(),y:R.y,w:R.w.get(),h:R.h,r:d.r,k:o});else for(let R of d.bodies.values()){let M=R.size.get();M>.04&&C.push(g(R.box,M,o))}let O=dn(C,n);if(u.current.setAttribute("d",O),p.current&&(p.current.style.clipPath=O?`path("${O}")`:"inset(100%)"),c.current&&d.hint){let[R,M,N,T,b]=d.hint.map(B=>B.get()),k=i==="focus"?5:0;c.current.setAttribute("d",b<.02?"":dn([g({x:R+k,y:M+k,w:N-k*2,h:T-k*2},1,0)])),c.current.style.opacity=String(Math.min(Math.max(b,0),1))}},w=()=>{d.due||(d.due=!0,queueMicrotask(x))},h=()=>u.current?.ownerSVGElement?.parentElement??null,v=C=>{let O=h();if(!O)return;ai(O);let R=parseFloat(getComputedStyle(O).getPropertyValue("--sl-fuse-r"));d.r=Number.isFinite(R)?Math.max(0,R):l;let M=[...O.querySelectorAll('[data-fuse="true"]')].filter(N=>N.closest("[data-fuse-root]")===O);if(t){let N=M[0];if(!N){d.trip?.forEach(B=>B.end()),d.trip=null,w();return}let T=$s(N,O),b=[T.x,T.y,T.w,T.h,T.x,T.y];d.trip||(d.trip=b.map((B,D)=>Ea(B,w,D>3?260:480,D>3?32:42)));let k=Math.abs(d.trip[0].get()-T.x)<6||Math.abs(d.trip[1].get()-T.y)<6;C&&!k&&d.trip.forEach((B,D)=>B.jump([T.x+T.w*.08,T.y+T.h*.08,T.w*.84,T.h*.84,T.x+T.w*.08,T.y+T.h*.08][D])),d.trip.forEach((B,D)=>C?B.to(b[D]):B.jump(b[D]))}else if(a){let N=new Map;for(let D of M){let A=$s(D,O),V=N.get(A.y);if(!V)N.set(A.y,A);else{let I=Math.max(V.x+V.w,A.x+A.w);V.x=Math.min(V.x,A.x),V.w=I-V.x}}let T=[...d.bands.values()].filter(D=>!D.going).map(D=>D.y),b=Math.min(...T),k=T.length>0;for(let[D,A]of N){let V=d.bands.get(D);if(V){V.going=!1,V.h=A.h,C?(V.x.to(A.x),V.w.to(A.w)):(V.x.jump(A.x),V.w.jump(A.w));continue}let I=k&&D<b,fe={x:Ea(C&&I?A.x+A.w:A.x,w,520,46),w:Ea(C&&k?0:A.w,w,520,46,()=>{fe.going&&fe.w.get()<1&&(fe.x.end(),fe.w.end(),d.bands.delete(D),w())}),y:D,h:A.h,going:!1};d.bands.set(D,fe),fe.x.to(A.x),fe.w.to(A.w)}let B=Math.min(...N.keys());for(let[D,A]of d.bands)if(!N.has(D)&&!A.going){if(!C||!N.size){A.x.end(),A.w.end(),d.bands.delete(D);continue}A.going=!0,D<B&&A.x.to(A.x.get()+A.w.get()),A.w.to(0)}}else{for(let N of M){let T=d.bodies.get(N),b=$s(N,O);if(T)T.box=b,T.size.to(1);else{let k=Ea(C?.8:1,w,420,36,()=>{k.get()===0&&(k.end(),d.bodies.delete(N),w())});d.bodies.set(N,{box:b,size:k}),k.to(1)}}for(let[N,T]of d.bodies)M.includes(N)||(C&&N.isConnected?(T.box=$s(N,O),T.size.to(0)):(T.size.end(),d.bodies.delete(N)))}w()},S=C=>{let O=h();if(!O||d.over===C)return;d.over=C;let R=C&&(i==="focus"||C.dataset.fuse!=="true");if(R){let M=$s(C,O),N=[M.x,M.y,M.w,M.h];d.hint||(d.hint=[...N,0].map((b,k)=>Ea(b,w,k===4?300:520,k===4?30:40)));let T=d.hint[4].get()<.05||Math.abs(d.hint[1].get()-M.y)>6&&Math.abs(d.hint[0].get()-M.x)>6;N.forEach((b,k)=>T?d.hint[k].jump(b):d.hint[k].to(b))}d.hint?.[4].to(R?1:0)},y=(0,da.useRef)(!1);return ee(()=>{d.stamp=performance.now();let C=d.over;C&&i==="hover"&&C.dataset.fuse==="true"&&d.hint?.[4].to(0),v(y.current&&!Bt()),y.current=!0},[e]),ee(()=>{d.dead=!1;let C=h();C.setAttribute("data-fuse-root","");let O=new ResizeObserver(()=>{if(v(!t||performance.now()-d.stamp<700),d.over&&i==="focus"){let A=d.over;d.over=null,S(A)}});O.observe(C);let R=new Set,M=()=>{for(let A of C.querySelectorAll("[data-fuse]"))R.has(A)||(R.add(A),O.observe(A))};M();let N=new MutationObserver(A=>{A.some(V=>V.type==="attributes")&&v(!1),A.some(V=>V.type==="childList")&&M()});N.observe(C.ownerDocument.documentElement,{attributes:!0,attributeFilter:["data-corners","data-style","data-density"]}),N.observe(C,{childList:!0,subtree:!0});let T=A=>{let V=A?.closest?.("[data-fuse]")??null;return V&&V.closest("[data-fuse-root]")===C&&!V.querySelector(":scope > :disabled")?V:null},b=A=>{A.pointerType==="mouse"&&S(T(A.target))},k=()=>S(null),B=A=>{let V=T(A.target);for(let I=A.target;!V&&I&&I!==C;I=I.parentElement){let fe=I.closest("[data-fuse]");fe?.closest("[data-fuse-root]")===C?V=fe:I=fe?.closest("[data-fuse-root]")??I}S(V)},D=A=>{C.contains(A.relatedTarget)||S(null)};return i==="hover"&&(C.addEventListener("pointerover",b),C.addEventListener("pointerleave",k)),i==="focus"&&(C.addEventListener("focusin",B),C.addEventListener("focusout",D)),()=>{d.dead=!0,O.disconnect(),N.disconnect(),C.removeEventListener("pointerover",b),C.removeEventListener("pointerleave",k),C.removeEventListener("focusin",B),C.removeEventListener("focusout",D),d.trip?.forEach(A=>A.end()),d.trip=null,d.hint?.forEach(A=>A.end()),d.hint=null,d.over=null,d.bodies.forEach(A=>A.size.end()),d.bodies.clear(),d.bands.forEach(A=>{A.x.end(),A.w.end()}),d.bands.clear(),y.current=!1}},[]),(0,Wa.jsxs)(Wa.Fragment,{children:[(0,Wa.jsxs)("svg",{className:`sl-fuse ${r}`,"data-ink":!!s||void 0,"aria-hidden":"true",children:[i!=="focus"&&(0,Wa.jsx)("path",{ref:c,className:"sl-ghost"}),(0,Wa.jsx)("path",{ref:u,className:"sl-body"}),i==="focus"&&(0,Wa.jsx)("path",{ref:c,className:"sl-ghost","data-trace":"focus"})]}),s&&(0,Wa.jsx)("div",{ref:p,className:"sl-ink","aria-hidden":"true",style:{clipPath:"inset(100%)"},children:s})]})}function Ws(e){let t=(0,da.useRef)(null),n=(0,da.useRef)(new Map);return ee(()=>{let a=new Map;for(let l of t.current?.querySelectorAll(":scope > [data-key]")??[]){let o=l.dataset.key,i=l.offsetLeft,r=l.offsetTop,s=n.current.get(o);a.set(o,[i,r]),!(Bt()||!n.current.size)&&(s?(s[0]!==i||s[1]!==r)&&l.animate([{transform:`translate(${s[0]-i}px, ${s[1]-r}px)`},{transform:"none"}],{duration:380,easing:xr}):l.animate([{opacity:0,transform:"scale(.85)"},{opacity:1,transform:"none"}],{duration:260,easing:xr}))}n.current=a},[e]),t}var q=_(Y(),1);function X(e){if(e.onRun)return(0,q.jsx)(CT,{...e,onRun:e.onRun});let{tone:t="plain",icon:n,className:a,children:l,onRun:o,...i}=e;return(0,q.jsx)("button",{type:"button",...i,className:ve("sl-btn",a),"data-tone":t,children:(0,q.jsxs)("span",{className:"sl-face",children:[n,l]})})}function CT({tone:e="plain",icon:t,onRun:n,onClick:a,className:l,children:o,disabled:i,...r}){let[s,u]=(0,Je.useState)({}),c=(0,Je.useRef)(void 0),p=(0,Je.useRef)(!0),f=s.busy?"busy":s.said?`said ${s.said}`:"rest",d=wr(f);return(0,Je.useEffect)(()=>(p.current=!0,()=>{p.current=!1,clearTimeout(c.current)}),[]),(0,q.jsxs)("button",{type:"button",...r,ref:d,disabled:i,className:ve("sl-btn",l),"data-tone":s.bad?"danger":e,"data-state":s.said?s.bad?"bad":"good":void 0,"aria-busy":s.busy||void 0,onClick:async g=>{if(s.busy){g.preventDefault();return}if(a?.(g),g.defaultPrevented)return;clearTimeout(c.current),u({busy:!0});let x;try{x={said:await n()||void 0}}catch(w){x={bad:!0,said:w instanceof Error?w.message:"That did not work"}}p.current&&(u(x),x.said&&(c.current=setTimeout(()=>u({}),x.bad?6e3:2600)))},children:[(0,q.jsxs)("span",{className:f==="rest"?"sl-face":"sl-face sl-swap",children:[s.busy?(0,q.jsx)("i",{className:"sl-ring"}):s.said?s.bad?(0,q.jsx)(Tl,{size:16}):(0,q.jsx)(tn,{size:16,className:"sl-draw"}):t,s.busy?(0,q.jsx)("span",{className:"sl-vh",children:"Working"}):s.said??o]},f),(0,q.jsx)("span",{className:"sl-vh",role:"status",children:s.said})]})}function el({icon:e,label:t,reveal:n,className:a,...l}){return(0,q.jsx)(X,{...l,"aria-label":t,title:n?void 0:t,className:ve("sl-icon",a),icon:e,children:n&&(0,q.jsx)("span",{className:"sl-foldx","aria-hidden":!0,children:(0,q.jsx)("span",{children:(0,q.jsx)("span",{children:t})})})})}function ph({label:e,children:t,onPreview:n}){let a=(l,o)=>{let i=l.closest("button[value]:enabled");n?.(i?.parentElement===o?i.value:null)};return(0,q.jsx)("div",{className:"sl-group",role:"group","aria-label":e,"data-preview":n?"":void 0,onPointerOver:n&&(l=>a(l.target,l.currentTarget)),onPointerLeave:n&&(()=>n(null)),onFocus:n&&(l=>a(l.target,l.currentTarget)),onBlur:n&&(l=>{l.currentTarget.contains(l.relatedTarget)||n(null)}),onKeyDown:n&&(l=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(l.key)||l.defaultPrevented)return;let o=[...l.currentTarget.querySelectorAll(":scope > button:enabled")],i=o.indexOf(l.target);if(i<0)return;l.preventDefault();let r=l.key==="ArrowRight"!==l.currentTarget.matches(":dir(rtl)");o[l.key==="Home"?0:l.key==="End"?o.length-1:(i+(r?1:-1)+o.length)%o.length]?.focus()}),children:t})}function vo({pressed:e,defaultPressed:t=!1,onPressedChange:n,...a}){let[l,o]=le(e,t,n);return(0,q.jsx)(X,{...a,className:ve("sl-toggle",a.className),"aria-pressed":l,onClick:i=>{a.onClick?.(i),i.defaultPrevented||o(!l)}})}function Td({label:e,icon:t,question:n="Are you sure?",confirm:a="Yes",keep:l="Cancel",done:o="Done",onConfirm:i,onUndo:r,disabled:s}){let[u,c]=(0,Je.useState)("idle"),p=wr(u),f=(0,Je.useRef)(!1),d=x=>{f.current=!0,c(x)};(0,Je.useEffect)(()=>{f.current&&p.current?.querySelector("button")?.focus({preventScroll:!0})},[u,p]);let g=async()=>{d("busy");try{await i(),d("done")}catch{d("bad")}};return(0,q.jsxs)("span",{ref:p,className:"sl-confirm",role:"group","aria-label":e,"data-mode":u,onKeyDown:x=>{x.key==="Escape"&&u==="ask"&&(x.stopPropagation(),d("idle"))},children:[(0,q.jsx)("span",{role:"status",className:"sl-vh",children:{idle:"",ask:n,busy:"Working",done:o,bad:"That did not work"}[u]}),(0,q.jsxs)("span",{className:f.current?"sl-face sl-swap":"sl-face",children:[u==="idle"&&(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"danger",disabled:s,onClick:()=>d("ask"),children:(0,q.jsxs)("span",{className:"sl-face",children:[t,e]})}),u==="ask"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{"aria-hidden":!0,children:n}),(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>d("idle"),children:l}),(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",onClick:g,children:a})]}),u==="busy"&&(0,q.jsx)("span",{"aria-hidden":!0,children:(0,q.jsx)("i",{className:"sl-ring"})}),u==="done"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)("span",{"aria-hidden":!0,className:"sl-ok",children:[(0,q.jsx)(tn,{size:16,className:"sl-draw"}),o]}),r&&(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>{r(),d("idle")},children:"Undo"})]}),u==="bad"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{"aria-hidden":!0,children:"That did not work"}),(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>d("ask"),children:"Try again"})]})]},u)]})}function hh({review:e,confirmDisabled:t,onDismiss:n,description:a,label:l,icon:o,question:i="Are you sure?",confirm:r="Yes",keep:s="Cancel",done:u="Done",disabled:c,onConfirm:p,onUndo:f}){let d=(0,Je.useRef)(null),g=(0,Je.useRef)(null),x=(0,Je.useId)(),[w,h]=(0,Je.useState)("ready"),v=(0,Je.useRef)(null),S=(0,Je.useRef)(null),y=(0,Je.useRef)(w);(0,Je.useEffect)(()=>{w==="done"&&v.current?.focus({preventScroll:!0}),y.current==="done"&&w==="ready"&&S.current?.focus({preventScroll:!0}),y.current=w},[w]);let C=w==="busy",O=async()=>{if(!(C||c||t)){h("busy");try{await p(),g.current?.close(),h("done")}catch{h("failed")}}};return(0,q.jsxs)(q.Fragment,{children:[w==="done"?(0,q.jsxs)("span",{className:"sl-result",ref:v,tabIndex:-1,role:"status",children:[(0,q.jsx)(tn,{}),u,f&&(0,q.jsx)(X,{onClick:()=>{f(),h("ready")},children:"Undo"})]}):(0,q.jsx)(X,{ref:S,icon:o,disabled:c,tone:"danger","aria-haspopup":"dialog",onClick:()=>{h("ready"),g.current?.showModal(),e&&d.current?.focus({preventScroll:!0})},children:l}),(0,q.jsxs)("dialog",{ref:g,className:"sl-alert-dialog",role:"alertdialog","aria-labelledby":x,"aria-describedby":a?x+"-note":void 0,onCancel:R=>{R.stopPropagation(),C?R.preventDefault():n?.()},onKeyDown:R=>{R.key==="Escape"&&R.stopPropagation()},children:[(0,q.jsxs)("div",{className:"sl-decision","aria-busy":C,children:[(0,q.jsx)("span",{"aria-hidden":!0,children:o??(0,q.jsx)(Tl,{})}),(0,q.jsx)("h2",{id:x,children:i}),a&&(0,q.jsx)("div",{id:x+"-note",className:"sl-decision-note",children:a}),e&&(0,q.jsx)("div",{className:"sl-decision-review",inert:C,children:e}),w==="failed"&&(0,q.jsx)("p",{role:"alert",children:"Couldn\u2019t complete this action. Try again."})]}),(0,q.jsxs)("footer",{className:"sl-decision-actions",children:[(0,q.jsx)(X,{ref:d,disabled:C,onClick:()=>{g.current?.close(),n?.()},children:s}),(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",disabled:C||c||t,onClick:O,children:C?"Working\u2026":r})]})]})]})}var IS=({items:e,after:t})=>e.map(n=>(0,q.jsxs)("button",{type:"button",role:"menuitem",className:"sl-item-btn","data-tone":n.tone,"data-hint":n.hint?"":void 0,disabled:n.disabled,onClick:()=>{t(),n.onSelect()},children:[n.icon,(0,q.jsxs)("span",{children:[n.label,n.hint&&(0,q.jsx)("small",{className:"sl-action-hint",children:n.hint})]}),n.keys&&(0,q.jsx)("kbd",{className:"sl-kbd",children:n.keys})]},n.label));function yo({label:e,icon:t,iconOnly:n,slide:a,items:l,open:o,onOpenChange:i,align:r}){let[s,u]=le(o,!1,i),c=(0,Je.useRef)(null),p=(0,Je.useId)(),f=(0,Je.useRef)(null),d=x=>{let w=x?.closest('button[role="menuitem"]:enabled'),h=w?.closest('[role="menu"]')?.id===p?w:null;return h!==f.current&&(f.current?.removeAttribute("data-slide"),h?.setAttribute("data-slide",""),f.current=h),h},g=(0,q.jsxs)("span",{className:"sl-face",children:[t,!n&&e,!n&&(0,q.jsx)(Vn,{size:15,className:"sl-flip"})]});return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(X,{ref:c,className:n?"sl-icon":void 0,"aria-haspopup":"menu","aria-expanded":s,"aria-controls":s?p:void 0,"aria-label":n?e:void 0,style:a?{touchAction:"pinch-zoom"}:void 0,onPointerDown:a?x=>{!x.isPrimary||x.button!==0||(x.preventDefault(),x.currentTarget.setPointerCapture(x.pointerId),x.currentTarget.focus({preventScroll:!0}),u(!s))}:void 0,onPointerMove:a?x=>{s&&x.currentTarget.hasPointerCapture(x.pointerId)&&d(document.elementFromPoint(x.clientX,x.clientY))}:void 0,onPointerUp:a?x=>{if(!s||!x.currentTarget.hasPointerCapture(x.pointerId))return;let w=document.elementFromPoint(x.clientX,x.clientY),h=d(w);h?.dataset.tone==="danger"?h.focus():h?h.click():!w?.closest(".sl-join-face")&&!x.currentTarget.contains(w)&&u(!1)}:void 0,onLostPointerCapture:a?()=>{d(null)}:void 0,onPointerCancel:a?()=>u(!1):void 0,onClick:x=>{(!a||!x.detail)&&u(!s)},onKeyDown:x=>{x.key==="ArrowDown"&&(x.preventDefault(),u(!0))},children:g}),(0,q.jsx)(vt,{open:s,onClose:()=>u(!1),anchor:c,copy:g,id:p,role:"menu",label:e,align:r,focus:!0,children:(0,q.jsx)("div",{className:"sl-menu",onKeyDown:Za,children:(0,q.jsx)(IS,{items:l,after:()=>{u(!1),c.current?.focus({preventScroll:!0})}})})})]})}function eu({label:e,menus:t}){let[n,a]=(0,Je.useState)(null);return(0,q.jsx)("div",{className:"sl-row-set",role:"group","aria-label":e,children:t.map(l=>(0,q.jsx)(yo,{...l,open:n===l.label,onOpenChange:o=>a(i=>o?l.label:i===l.label?null:i)},l.label))})}function tu({label:e,items:t,children:n}){let[a,l]=(0,Je.useState)(!1),o=(0,Je.useRef)(null),i=(0,Je.useRef)(null),r=(0,Je.useRef)(null);return(0,q.jsxs)("div",{ref:r,className:"sl-ctx","data-open":a,onKeyDown:s=>{(s.key==="ContextMenu"||s.key==="F10"&&s.shiftKey)&&(s.preventDefault(),r.current?.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0})))},onContextMenu:s=>{s.preventDefault();let u=r.current.getBoundingClientRect(),c=s.clientX===0&&s.clientY===0;o.current.style.left=`${c?24:s.clientX-u.left-7}px`,o.current.style.top=`${c?u.height/2:s.clientY-u.top-7}px`,i.current=document.activeElement,l(!0)},children:[n,(0,q.jsx)("span",{ref:o,className:"sl-ctx-dot"}),(0,q.jsx)(vt,{open:a,onClose:()=>l(!1),anchor:o,copy:null,className:"sl-context",role:"menu",label:e,focus:!0,children:(0,q.jsxs)("div",{className:"sl-menu",onKeyDown:Za,children:[(0,q.jsx)("strong",{"aria-hidden":!0,children:e}),(0,q.jsx)(IS,{items:t,after:()=>{l(!1),i.current?.focus({preventScroll:!0})}})]})})]})}P();var nn=_(Re(),1);var We=_(Y(),1),XS=(0,nn.createContext)(null);function It({label:e,hint:t,error:n,children:a,className:l}){let o=(0,nn.useId)(),i=o+"n",r=(0,nn.isValidElement)(a)?a.props.id??o:o;return(0,We.jsxs)("div",{className:ve("sl-field",l),children:[(0,We.jsx)("label",{className:"sl-label",htmlFor:r,children:e}),(0,We.jsx)(XS,{value:{id:r,note:n||t?i:void 0,bad:!!n},children:a}),(n||t)&&(0,We.jsx)("div",{id:i,role:n?"alert":void 0,className:n?"sl-err":"sl-hint",children:n||t},n?"e":"h")]})}function El(e){let t=(0,nn.use)(XS);return{...e,id:e.id??t?.id,"aria-describedby":[e["aria-describedby"],t?.note].filter(Boolean).join(" ")||void 0,"aria-invalid":e["aria-invalid"]??(t?.bad||void 0)}}var nu=e=>(0,We.jsx)("label",{...e,className:ve("sl-label",e.className)});function So({bad:e,before:t,after:n,className:a,children:l,innerRef:o}){let i=(0,nn.useRef)(null),r=o??i,s=(0,nn.useRef)(e),u=zn(0,c=>{r.current&&(r.current.style.transform=c?`translateX(${c}px)`:"")},1100,15);return ee(()=>{e&&!s.current&&u.kick(260),s.current=e},[e,u]),(0,We.jsxs)("span",{ref:r,className:ve("sl-box",a),"data-bad":e||void 0,children:[t&&(0,We.jsx)("span",{className:"sl-box-side",children:t}),l,n&&(0,We.jsx)("span",{className:"sl-box-side",children:n})]})}var xT=(e,t)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0}))};function Ce({className:e,before:t,after:n,clearable:a,onInput:l,innerRef:o,...i}){let r=El(i),s=(0,nn.useRef)(null),[u,c]=(0,nn.useState)(!1),[p,f]=(0,nn.useState)(()=>String(r.defaultValue??"").length),d=r.value===void 0?p:String(r.value).length,g=r.maxLength,x=r.type==="password",w=!r.readOnly&&!r.disabled&&(a??(!n&&!x&&(!r.type||/^(text|email|search|tel|url)$/.test(r.type)))),h=()=>s.current.previousElementSibling;return(0,nn.useEffect)(()=>{if(g===void 0||r.value!==void 0)return;let v=h(),S=v.form,y=()=>f(v.value.length),C=()=>queueMicrotask(y);return y(),S?.addEventListener("reset",C),()=>S?.removeEventListener("reset",C)},[g,r.form,r.value]),(0,We.jsxs)(So,{innerRef:o,bad:!!r["aria-invalid"],className:e,before:t,after:n,children:[(0,We.jsx)("input",{...r,type:x&&u?"text":r.type,placeholder:r.placeholder??" ",onInput:v=>{l?.(v),r.maxLength!==void 0&&r.value===void 0&&f(v.currentTarget.value.length)}}),(0,We.jsxs)("span",{ref:s,className:"sl-box-help",children:[g!==void 0&&g>=0&&!x&&(0,We.jsxs)("small",{"data-low":d>=g||void 0,children:[(0,We.jsxs)("span",{"aria-hidden":"true",children:[d," / ",g]}),(0,We.jsx)("span",{className:"sl-vh",role:"status",children:g-d<=5?`${Math.abs(g-d)} characters ${d>g?"over limit":"remaining"}`:""})]}),w&&(0,We.jsx)("button",{type:"button",className:"sl-clear","aria-label":"Clear",onPointerDown:v=>v.preventDefault(),onClick:()=>{let v=h();xT(v,""),v.focus()},children:(0,We.jsx)(xn,{size:16})}),x&&(0,We.jsx)("button",{type:"button",disabled:r.disabled,className:"sl-reveal","aria-label":u?"Hide password":"Show password","aria-pressed":u,onClick:()=>c(!u),children:(0,We.jsx)(Fs,{size:18})})]})]})}function Nl({className:e,...t}){let n=El(t);return(0,We.jsx)(So,{bad:!!n["aria-invalid"],className:e,children:(0,We.jsx)("textarea",{...n})})}var Tr=Ce;function Er({length:e=6,value:t,defaultValue:n="",onValueChange:a,onComplete:l,...o}){let[i,r]=le(t,n,a);return(0,We.jsxs)("span",{className:"sl-otp",children:[(0,We.jsx)("input",{...El(o),inputMode:"numeric",autoComplete:"one-time-code",value:i,onChange:s=>{o.onChange?.(s);let u=s.target.value.replace(/\D/g,"").slice(0,e);u!==i&&(r(u),u.length===e&&l?.(u))}}),Array.from({length:e},(s,u)=>(0,We.jsx)("b",{"aria-hidden":!0,"data-full":u<i.length,"data-on":u===Math.min(i.length,e-1),children:i[u]&&(0,We.jsx)("span",{children:i[u]},i[u])},u))]})}P();var Ee=_(Re(),1);var H=_(Y(),1),wT=({on:e})=>(0,H.jsx)("svg",{className:"sl-mark",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,H.jsx)("path",{d:e?"M2.6 7.500 5.700 10.500 11.400 3.900":"M7 3v8M3 7h8"})}),gh=({o:e,iconsOnly:t,many:n,on:a})=>(0,H.jsxs)(H.Fragment,{children:[n&&!e.icon&&(0,H.jsx)(wT,{on:a}),e.icon,!t&&(0,H.jsx)("span",{children:e.label}),e.hint&&(0,H.jsx)("small",{children:e.hint})]}),FS=({options:e,iconsOnly:t,many:n})=>e.map(a=>(0,H.jsx)("span",{className:"sl-peb",children:(0,H.jsx)(gh,{o:a,iconsOnly:t,many:n,on:!0})},a.value));function JS(e){let t=(0,Ee.useRef)(null),n=o=>document.elementFromPoint(o.clientX,o.clientY)?.closest("[data-v]"),a=(0,Ee.useRef)(!1),l=()=>{t.current=null};return{swept:a,on:{onPointerDown:o=>{!o.isPrimary||o.button!==0||(a.current=!1,t.current={x:o.clientX,y:o.clientY,on:!1,last:""})},onPointerMove:o=>{let i=t.current;if(!i||!o.buttons)return;if(!i.on){if(Math.hypot(o.clientX-i.x,o.clientY-i.y)<7)return;i.on=a.current=!0;let s=document.elementFromPoint(i.x,i.y)?.closest("[data-v]");s&&o.currentTarget.contains(s)&&(i.last=s.dataset.v,e(i.last,!0))}let r=n(o);r&&o.currentTarget.contains(r)&&r.dataset.v!==i.last&&(i.last=r.dataset.v,e(i.last,!1))},onPointerUp:l,onPointerCancel:l,onPointerLeave:l}}}function Pn({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:u}){let[c,p]=le(n,a??t.find(g=>!g.disabled)?.value??"",l),f=(0,Ee.useId)(),d=JS(g=>{!i&&g!==c&&!t.find(x=>x.value===g)?.disabled&&p(g)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-fill":r,"data-soft":u||void 0,disabled:i,"aria-label":e,...d.on,children:[(0,H.jsx)(ft,{one:!0,at:`${c} ${t.length}`,children:(0,H.jsx)(FS,{options:t,iconsOnly:s})}),t.map(g=>(0,H.jsxs)("label",{className:"sl-peb","data-v":g.value,"data-fuse":g.value===c,title:s?g.label:void 0,children:[(0,H.jsx)("input",{type:"radio",name:o??f,value:g.value,checked:g.value===c,disabled:g.disabled,onChange:()=>p(g.value)}),(0,H.jsx)(gh,{o:g,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:g.label})]},g.value))]})}function ka({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:u,max:c}){let[p,f]=le(n,a,l),d=(w,h)=>{i||t.find(v=>v.value===w)?.disabled||p.includes(w)===h||h&&c!==void 0&&p.length>=c||f(h?t.map(v=>v.value).filter(v=>v===w||p.includes(v)):p.filter(v=>v!==w))},g=(0,Ee.useRef)(!0),x=JS((w,h)=>{h&&(g.current=!p.includes(w)),d(w,g.current)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-many":"true","data-fill":r,"data-soft":u||void 0,disabled:i,"aria-label":e,...x.on,children:[(0,H.jsx)(ft,{rows:!0,at:`${p} ${t.length}`,children:(0,H.jsx)(FS,{many:!0,options:t,iconsOnly:s})}),t.map(w=>{let h=p.includes(w.value);return(0,H.jsxs)("label",{className:"sl-peb","data-v":w.value,"data-fuse":h,title:s?w.label:void 0,onClick:v=>{v.detail&&x.swept.current&&v.preventDefault()},children:[(0,H.jsx)("input",{type:"checkbox",name:o,value:w.value,checked:h,disabled:w.disabled||!h&&c!==void 0&&p.length>=c,onChange:()=>d(w.value,!h)}),(0,H.jsx)(gh,{many:!0,o:w,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:w.label})]},w.value)})]})}var kr=ka;function Mr({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,placeholder:r="Type to add",rows:s=5,show:u=6}){let[c,p]=le(n,a,l),[f,d]=(0,Ee.useState)(!1),[g,x]=(0,Ee.useState)(""),[w,h]=(0,Ee.useState)(!1),v=(0,Ee.useMemo)(()=>new Map(t.map(b=>[b.value,b])),[t]),S=(0,Ee.useRef)(null),y=(0,Ee.useRef)(null),C=b=>p(c.includes(b)?c.filter(k=>k!==b):[...c,b]),O=Ed(t,g,b=>{C(b.value),x("")},s,!0,f),R=()=>{d(!1),x(""),h(!1)},M=El({}),N=w||c.length<=u+1?c:c.slice(-u),T=Ws(N.join(" "));return(0,H.jsxs)("div",{className:"sl-combo","data-open":f,onBlur:b=>{b.currentTarget.contains(b.relatedTarget)||R()},children:[(0,H.jsx)(So,{innerRef:y,bad:!!M["aria-invalid"],className:"sl-tokens",after:f?O.count:void 0,children:(0,H.jsxs)("span",{ref:T,className:"sl-token-row",role:"group","aria-label":`${e??"Choices"}, ${c.length} picked`,children:[N.length<c.length&&(0,H.jsxs)("button",{type:"button",className:"sl-token","data-key":"more",disabled:i,onClick:()=>h(!0),children:["+",c.length-N.length]}),N.map(b=>(0,H.jsxs)("button",{type:"button","data-key":b,className:"sl-token",disabled:i,"aria-label":`Remove ${v.get(b)?.label??b}`,onClick:()=>{C(b),S.current?.focus({preventScroll:!0})},children:[(0,H.jsx)("span",{children:v.get(b)?.label??b}),(0,H.jsx)(xn,{size:12})]},b)),(0,H.jsx)("input",{...M,ref:S,"aria-label":e,role:"combobox","aria-expanded":f,"aria-controls":f?O.id:void 0,"aria-autocomplete":"list","aria-activedescendant":f?O.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:c.length?"Add more":r,value:g,onClick:()=>d(!0),onChange:b=>{d(!0),x(b.target.value)},onKeyDown:b=>{b.nativeEvent.isComposing||(b.key==="Escape"&&f?(b.stopPropagation(),R()):b.key==="Backspace"&&!g&&c.length?p(c.slice(0,-1)):!f&&b.key==="ArrowDown"?(b.preventDefault(),d(!0)):f&&O.onKey(b.key)&&b.preventDefault())}})]})}),o&&c.map(b=>(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:b},b)),(0,H.jsx)(vt,{flush:!0,open:f,onClose:R,anchor:y,children:O.render(e??"Options",c)})]})}function Co({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i}){let[r,s]=le(n,a??"",l),u=(0,Ee.useId)();return(0,H.jsxs)("div",{className:"sl-radios sl-list-box",role:"radiogroup","aria-label":e,children:[(0,H.jsx)(ft,{one:!0,at:r,radius:18}),t.map(c=>(0,H.jsxs)("label",{className:"sl-check","data-kind":"radio","data-fuse":c.value===r,children:[(0,H.jsx)("input",{type:"radio",name:o??u,value:c.value,checked:c.value===r,disabled:i||c.disabled,onChange:()=>s(c.value)}),(0,H.jsx)("i",{}),(0,H.jsxs)("span",{children:[c.label,c.hint&&(0,H.jsx)("small",{children:c.hint})]})]},c.value))]})}function an({children:e,hint:t,indeterminate:n=!1,className:a,...l}){let o=(0,Ee.useRef)(null);return ee(()=>{o.current&&(o.current.indeterminate=n)},[n]),(0,H.jsxs)("label",{className:ve("sl-check",a),children:[(0,H.jsx)("input",{...l,ref:o,type:"checkbox"}),(0,H.jsx)("i",{children:(0,H.jsxs)("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:[(0,H.jsx)("path",{className:"a",d:"m5.6 10.4 3 3 5.800-6.600"}),(0,H.jsx)("path",{className:"b",d:"M6 10h8"})]})}),(e||t)&&(0,H.jsxs)("span",{children:[e,t&&(0,H.jsx)("small",{children:t})]})]})}function fn({label:e,off:t,on:n,checked:a,defaultChecked:l=!1,onCheckedChange:o,...i}){let[r,s]=le(a,l,o),u=r?n:t;return(0,H.jsxs)("label",{className:"sl-switch",children:[(0,H.jsx)("input",{...i,type:"checkbox",role:"switch","aria-label":e,checked:r,onChange:c=>{i.onChange?.(c),s(c.target.checked)}}),(0,H.jsx)("i",{"aria-hidden":!0,children:(0,H.jsx)("b",{children:(0,H.jsx)("svg",{viewBox:"0 0 14 14",width:"12",height:"12",children:(0,H.jsx)("path",{d:"M2.6 7.500 5.700 10.500 11.400 3.900"})})})}),u&&(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-swap",children:u},u)]})}function Rr({options:e,className:t,...n}){let a=El(n);return(0,H.jsx)(So,{bad:!!a["aria-invalid"],className:t,after:(0,H.jsx)(xd,{size:16}),children:(0,H.jsx)("select",{...a,children:e.map(l=>(0,H.jsx)("option",{value:l.value,disabled:l.disabled,children:l.label},l.value))})})}var Nr=6,jS=(e,t)=>Array.isArray(e)?e.includes(t):e===t;function Ed(e,t,n,a,l=!1,o=!0){a=Math.max(1,Math.floor(a)||1);let i=(0,Ee.useDeferredValue)(t.trim().toLowerCase()),r=(0,Ee.useMemo)(()=>{if(!i)return e;let N=[],T=[],b=i.split(/\s+/);for(let k of e){let B=k.label.toLowerCase();B.startsWith(i)?N.push(k):b.every(D=>B.includes(D)||k.hint?.toLowerCase().includes(D))&&T.push(k)}return N.concat(T)},[e,i]),[s,u]=(0,Ee.useState)(0),c=Math.max(0,Math.min(s,r.length-1)),[p,f]=(0,Ee.useState)(0),d=(0,Ee.useRef)(null),g=(0,Ee.useId)(),[x,w]=(0,Ee.useState)(40),h=(0,Ee.useRef)(null);ee(()=>{let N=h.current;if(!o||!N)return;let T=()=>w(N.offsetHeight||40);T();let b=new ResizeObserver(T);return b.observe(N),()=>b.disconnect()},[o,!!r.length]);let v=(0,Ee.useMemo)(()=>Math.max(0,r.findIndex(N=>!N.disabled)),[r]);ee(()=>{if(!o)return;u(v);let N=Math.max(0,v-a+1)*x;f(N),d.current&&(d.current.scrollTop=N)},[i,v,o,a,x]);let S=N=>{let T=Math.max(0,Math.min(r.length-1,N)),b=d.current;for(;r[T]?.disabled;)T+=N>c?1:-1;r[T]&&(u(T),b&&(T*x<b.scrollTop?b.scrollTop=T*x:(T+1)*x+Nr*2>b.scrollTop+b.clientHeight&&(b.scrollTop=(T+1)*x+Nr*2-b.clientHeight),f(b.scrollTop)))},y=N=>{if(t.trim().toLowerCase()!==i&&N==="Enter")return!0;if(N==="ArrowDown")S(c+1);else if(N==="ArrowUp")S(c-1);else if(N==="PageDown")S(c+a);else if(N==="PageUp")S(c-a);else if(N==="Enter"){let T=r[c];T&&!T.disabled&&n(T)}else return!1;return!0},C=Math.max(0,Math.floor(p/x)-3),O=Math.min(r.length,C+a+7),R=(0,H.jsx)("small",{role:"status",children:r.length?(0,H.jsxs)(H.Fragment,{children:[r.length.toLocaleString(),(0,H.jsx)("span",{className:"sl-vh",children:" matches"})]}):"No match"});return{onKey:y,render:(N,T)=>r.length===0?(0,H.jsx)("div",{id:g,role:"listbox","aria-label":N,"aria-multiselectable":l||void 0,children:(0,H.jsx)("p",{role:"option","aria-disabled":"true","aria-selected":"false",className:"sl-none",children:"Nothing matches. Try fewer letters."})}):(0,H.jsx)("div",{ref:d,className:"sl-list",role:"listbox",id:g,"aria-label":N,"aria-multiselectable":l||void 0,tabIndex:-1,style:{height:Math.min(a,r.length)*x+Nr*2},onScroll:b=>f(b.currentTarget.scrollTop),children:(0,H.jsxs)("div",{role:"presentation",style:{height:r.length*x+Nr*2},children:[(0,H.jsx)("i",{className:"sl-cursor",ref:h,style:{transform:`translateY(${c*x+Nr}px)`}}),r.slice(C,O).map((b,k)=>{let B=C+k;return(0,H.jsxs)("div",{id:`${g}-${B}`,role:"option","aria-selected":jS(T,b.value),"aria-disabled":b.disabled,"aria-setsize":r.length,"aria-posinset":B+1,"data-active":B===c,className:"sl-opt",style:{top:B*x+Nr,height:x},onPointerDown:D=>D.preventDefault(),onPointerMove:()=>!b.disabled&&B!==c&&u(B),onClick:()=>!b.disabled&&n(b),children:[b.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:b.label.slice(0,1).toUpperCase()}),(0,H.jsx)("span",{children:b.label}),b.hint&&(0,H.jsx)("small",{children:b.hint}),(0,H.jsx)("i",{children:jS(T,b.value)?(0,H.jsx)(tn,{size:16,className:"sl-draw"}):B===c&&(0,H.jsx)(wd,{size:15})})]},b.value)})]})}),count:R,id:g,current:r[c],activeId:c>=C&&c<O&&!r[c]?.disabled?`${g}-${c}`:void 0}}function kl({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Choose"}){let[s,u]=le(n,a,l),[c,p]=(0,Ee.useState)(!1),f=(0,Ee.useRef)(null),d=(0,Ee.useId)(),g=El({}),x=t.find(h=>h.value===s),w=h=>{u(h.value),p(!1),f.current?.focus({preventScroll:!0})};return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("button",{ref:f,type:"button",...g,className:"sl-box sl-picker","data-open":c,"data-bad":g["aria-invalid"]||void 0,role:"combobox","aria-haspopup":"listbox","aria-expanded":c,"aria-controls":c?d:void 0,"aria-label":e?`${e}${x?`: ${x.label}`:""}`:void 0,disabled:i,onClick:()=>p(!c),onKeyDown:h=>{/^Arrow(Down|Up)$/.test(h.key)&&(h.preventDefault(),p(!0))},children:[x?.icon??(0,H.jsx)(Ks,{}),(0,H.jsx)("span",{"data-empty":!x||void 0,children:x?.label??r}),x?.hint&&(0,H.jsx)("small",{children:x.hint}),(0,H.jsx)(Vn,{size:16,className:"sl-flip"})]}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:s}),(0,H.jsx)(vt,{flush:!0,open:c,onClose:()=>p(!1),anchor:f,id:d,role:"listbox",label:e??"Options",focus:!0,children:(0,H.jsx)("div",{className:"sl-menu sl-pick-list",onKeyDown:h=>{if(h.key==="Tab"&&p(!1),Za(h,"[role=option]:not(:disabled)"),h.key.length===1&&h.key.trim()&&!h.altKey&&!h.ctrlKey&&!h.metaKey){let v=[...h.currentTarget.querySelectorAll("button:not(:disabled)")],S=v.indexOf(document.activeElement)+1;[...v.slice(S),...v.slice(0,S)].find(y=>y.textContent?.trim().toLowerCase().startsWith(h.key.toLowerCase()))?.focus()}},children:t.map(h=>(0,H.jsxs)("button",{type:"button",role:"option","aria-selected":h.value===s,disabled:h.disabled,className:"sl-item-btn",onClick:()=>w(h),children:[(0,H.jsx)("i",{className:"sl-stop","aria-hidden":!0,children:h.value===s&&(0,H.jsx)(tn,{size:14})}),h.icon,(0,H.jsx)("span",{children:h.label}),h.hint&&(0,H.jsx)("small",{children:h.hint})]},h.value))})})]})}function xo({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Type to search",rows:s=5}){let[u,c]=le(n,a,l),[p,f]=(0,Ee.useState)(!1),[d,g]=(0,Ee.useState)(""),x=(0,Ee.useMemo)(()=>t.find(y=>y.value===u),[t,u]),w=(0,Ee.useRef)(null),h=()=>{f(!1),g("")},v=Ed(t,d,y=>{c(y.value),h()},s,!1,p),S=El({});return(0,H.jsxs)("div",{className:"sl-combo","data-open":p,onBlur:y=>{y.currentTarget.contains(y.relatedTarget)||h()},children:[(0,H.jsx)(So,{innerRef:w,bad:!!S["aria-invalid"],before:p?(0,H.jsx)(hr,{size:17}):x?.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:x?.label.slice(0,1).toUpperCase()??(0,H.jsx)(hr,{size:15})}),after:p?v.count:(0,H.jsx)(xd,{size:16}),children:(0,H.jsx)("input",{...S,"aria-label":e,role:"combobox","aria-expanded":p,"aria-controls":p?v.id:void 0,"aria-autocomplete":"list","aria-activedescendant":p?v.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:x?.label??r,value:p?d:x?.label??"",onClick:()=>f(!0),onChange:y=>{f(!0),g(y.target.value)},onKeyDown:y=>{y.nativeEvent.isComposing||(y.key==="Escape"&&p?(y.stopPropagation(),h()):!p&&y.key==="ArrowDown"?(y.preventDefault(),f(!0)):p&&v.onKey(y.key)&&y.preventDefault())}})}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:u}),(0,H.jsx)(vt,{flush:!0,open:p,onClose:h,anchor:w,children:v.render(e??"Options",u)})]})}function wo({label:e,items:t,placeholder:n="Search or jump to",rows:a=8,autoFocus:l}){let[o,i]=(0,Ee.useState)(""),r=(0,Ee.useRef)(null);(0,Ee.useEffect)(()=>{l&&r.current?.focus({preventScroll:!0})},[l]);let s=Ed(t,o,u=>{i(""),u.onSelect()},a);return(0,H.jsxs)("div",{className:"sl-combo sl-command",children:[(0,H.jsx)(So,{before:(0,H.jsx)(Ys,{size:19}),after:s.count,children:(0,H.jsx)("input",{ref:r,"data-autofocus":l||void 0,role:"combobox","aria-label":e,"aria-expanded":!0,"aria-controls":s.id,"aria-autocomplete":"list","aria-activedescendant":s.activeId,autoComplete:"off",spellCheck:!1,placeholder:n,value:o,onChange:u=>i(u.target.value),onKeyDown:u=>{u.nativeEvent.isComposing||(u.key==="Escape"&&o?(u.stopPropagation(),i("")):s.onKey(u.key)&&u.preventDefault())}})}),s.render(e),(0,H.jsxs)("div",{className:"sl-command-end",children:[(0,H.jsxs)("span",{children:[(0,H.jsx)("kbd",{children:"\u2191"}),(0,H.jsx)("kbd",{children:"\u2193"})," Move"]}),(0,H.jsxs)("button",{type:"button",disabled:!s.current||s.current.disabled,onClick:()=>s.onKey("Enter"),children:[(0,H.jsx)("span",{children:s.current?.label??"Run"}),(0,H.jsx)(wd,{size:15})]})]})]})}P();var zt=_(Re(),1);var mt=_(Y(),1);function Ar({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s}){a>0||(a=1),n=Math.max(t,n);let[u,c]=le(l,o??t,i),p=ke(u,t,n),[f,d]=(0,zt.useState)(null),g=10,x=(n-t)/a,w=Math.max(...[t,n,a].map(D=>String(D).split(".")[1]?.length??0)),h=D=>+(t+ke(Math.round(D),0,x)*a).toFixed(w),v=(Math.round(-t/a)%10+10)%10,S=(0,zt.useRef)(null),y=(0,zt.useRef)(null),C=(0,zt.useRef)([]),O=(0,zt.useRef)(null),R=(D,A)=>{if(!S.current||!y.current)return;let V=S.current.clientWidth/2,I=Math.floor(D/10)-6;y.current.style.setProperty("--o",`${((V-D*g-.75)%10+10)%10}px`),y.current.style.transform=`scaleX(${1+Math.min(Math.abs(A)*.0012,.12)})`,C.current.forEach((fe,ct)=>{if(!fe)return;let Se=(I+ct)*10+v,En=Se>=0&&Se<=x;if(fe.style.visibility=En?"":"hidden",En){let at=String(h(Se));fe.textContent!==at&&(fe.textContent=at),fe.style.transform=`translateX(${V+(Se-D)*g}px)`}})},M=zn((p-t)/a,R,230,27);ee(()=>{O.current||M.to((p-t)/a)},[p,t,a,M]),(0,zt.useEffect)(()=>{let D=new ResizeObserver(()=>R(M.get(),0));return D.observe(S.current),()=>D.disconnect()});let N=D=>{let A=h(D);M.to((A-t)/a),A!==p&&c(A)},T=D=>{s||D.button!==0||(D.currentTarget.setPointerCapture(D.pointerId),O.current={x:D.clientX,from:M.get(),px:D.clientX,t:D.timeStamp,v:0,moved:!1},M.tune(1500,76))},b=D=>{let A=O.current;if(!A)return;let V=Math.max(D.timeStamp-A.t,1);A.v=A.v*.6+.4*(A.px-D.clientX)/V*1e3/g,A.px=D.clientX,A.t=D.timeStamp,Math.abs(D.clientX-A.x)>3&&(A.moved=!0);let I=A.from+(A.x-D.clientX)/g;I<0&&(I*=.3),I>x&&(I=x+(I-x)*.3),M.to(I);let fe=h(I);fe!==p&&c(fe)},k=D=>{let A=O.current;if(!A)return;O.current=null,M.tune(230,27);let V=D.currentTarget.getBoundingClientRect();A.moved?N(A.from+(A.x-A.px)/g+(D.timeStamp-A.t>80?0:A.v*.25)):N(A.from+(D.clientX-V.left-V.width/2)/g)},B=D=>{let A=Math.round((p-t)/a),V={ArrowRight:A+1,ArrowUp:A+1,ArrowLeft:A-1,ArrowDown:A-1,PageUp:A+10,PageDown:A-10,Home:0,End:x}[D.key];V!==void 0&&!s&&(D.preventDefault(),N(V))};return(0,mt.jsxs)("div",{className:"sl-num",style:{"--ch":Math.max(String(h(0)).length,String(h(x)).length)},children:[(0,mt.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:f??p,onChange:D=>{d(D.target.value);let A=+D.target.value;D.target.value!==""&&A>=t&&A<=n&&N((A-t)/a)},onBlur:()=>d(null)}),(0,mt.jsx)("div",{ref:S,className:"sl-tape",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":p,"aria-disabled":s,onPointerDown:T,onPointerMove:b,onPointerUp:k,onPointerCancel:()=>{O.current=null,M.tune(230,27),M.to((p-t)/a)},onKeyDown:B,children:(0,mt.jsx)("div",{ref:y,"aria-hidden":!0,children:Array.from({length:16},(D,A)=>(0,mt.jsx)("b",{ref:V=>{C.current[A]=V}},A))})})]})}function Ma({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s,unit:u="",typed:c=!0}){a>0||(a=1),n=Math.max(t,n);let[p,f]=le(l,o??t,i),d=ke(p,t,n),[g,x]=(0,zt.useState)(null),[w,h]=(0,zt.useState)(!1),v=(0,zt.useRef)(null),S=(0,zt.useRef)(null),y=(0,zt.useRef)(null),C=(0,zt.useRef)(null),O=(0,zt.useRef)(null),R=Math.max(...[t,n,a].map(A=>String(A).split(".")[1]?.length??0)),M=A=>ke(+(t+Math.round((A-t)/a)*a).toFixed(R),t,n),N=()=>{let A=v.current?.clientWidth??0,V=12+T.get()*(A-24),I=b.get();S.current&&(S.current.style.width=`${V}px`),y.current?.setAttribute("transform",`translate(${V} 0)`),C.current?.setAttribute("d",dn([{x:-12,y:10,w:24,h:24,r:12,k:26},...I>.03?[{x:-12-12*I,y:10-34*I,w:24+24*I,h:24+4*I,r:12,k:26}]:[]])),O.current&&(O.current.style.opacity=String(ke(I*2-1,0,1)),O.current.setAttribute("y",String(29-34*I)))},T=zn(n>t?ke((d-t)/(n-t),0,1):0,()=>k.current&&N(),700,52),b=zn(0,()=>k.current&&N(),420,30),k=(0,zt.useRef)(!1);ee(()=>{k.current=!0;let A=new ResizeObserver(N);return A.observe(v.current),N(),()=>A.disconnect()},[]),ee(()=>T.to(n>t?ke((d-t)/(n-t),0,1):0),[d,t,n,T]),ee(()=>b.to(w?1:0),[w,b]);let B=A=>{let V=v.current.getBoundingClientRect(),I=M(t+(A.clientX-V.left-12)/(V.width-24)*(n-t));I!==d&&f(I)},D=A=>{let V=Math.max(a,(n-t)/10),I={ArrowRight:d+a,ArrowUp:d+a,ArrowLeft:d-a,ArrowDown:d-a,PageUp:d+V,PageDown:d-V,Home:t,End:n}[A.key];I!==void 0&&!s&&(A.preventDefault(),f(M(I)),h(!0))};return(0,mt.jsxs)("div",{className:"sl-slide","data-typed":c||void 0,"data-disabled":s||void 0,children:[(0,mt.jsxs)("div",{ref:v,className:"sl-track",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":d,"aria-valuetext":u?`${d} ${u}`:void 0,"aria-disabled":s,onPointerDown:A=>{s||A.button!==0||(A.currentTarget.setPointerCapture(A.pointerId),h(!0),B(A))},onPointerMove:A=>{A.currentTarget.hasPointerCapture(A.pointerId)&&B(A)},onPointerUp:()=>h(!1),onPointerCancel:()=>h(!1),onKeyUp:()=>h(!1),onKeyDown:D,onBlur:()=>h(!1),children:[(0,mt.jsx)("i",{ref:S}),(0,mt.jsx)("svg",{"aria-hidden":"true",children:(0,mt.jsxs)("g",{ref:y,children:[(0,mt.jsx)("path",{ref:C}),(0,mt.jsx)("text",{ref:O,textAnchor:"middle",children:d})]})})]}),c&&(0,mt.jsxs)("span",{className:"sl-box sl-slide-n",children:[(0,mt.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:g??d,onChange:A=>{x(A.target.value);let V=+A.target.value;A.target.value!==""&&V>=t&&V<=n&&f(M(V))},onBlur:()=>x(null)}),u&&(0,mt.jsx)("small",{children:u})]})]})}function fa({label:e,value:t,max:n=100}){let a=(0,zt.useId)();return n=n>0?n:100,t!==void 0&&(t=ke(t,0,n)),(0,mt.jsxs)("div",{className:"sl-bar",children:[(0,mt.jsxs)("span",{className:"sl-count",style:{padding:0},children:[(0,mt.jsx)("span",{id:a,children:e}),t!==void 0&&(0,mt.jsxs)("span",{children:[Math.round(t/n*100),"%"]})]}),(0,mt.jsx)("div",{role:"progressbar","aria-labelledby":a,"aria-valuemin":0,"aria-valuemax":n,"aria-valuenow":t,children:(0,mt.jsx)("i",{"data-loop":t===void 0,style:t===void 0?void 0:{transform:`scaleX(${t/n})`}})})]})}P();var Ie=_(Re(),1),KS=_(af(),1);var re=_(Y(),1),YS=(0,Ie.createContext)(null);function To({title:e,children:t,className:n}){let[a,l]=(0,Ie.useState)(null),[o,i]=(0,Ie.useState)([]),r=(0,Ie.useCallback)(f=>i(d=>d.some(g=>g.id===f.id)?d.map(g=>g.id===f.id?f:g):[...d,f]),[]),s=(0,Ie.useCallback)(f=>i(d=>d.filter(g=>g.id!==f)),[]),u=o.filter(f=>f.kind==="dialog"),c=u.length?void 0:o.at(-1),p=(0,Ie.useMemo)(()=>({slot:a,stack:o,put:r,drop:s}),[a,o,r,s]);return(0,re.jsx)(YS,{value:p,children:(0,re.jsxs)("div",{className:ve("sl-stage",n),"data-beside":c?.kind==="sheet"?"end":c?.kind==="drawer"?"bottom":void 0,children:[(0,re.jsx)("div",{className:"sl-stage-main",inert:u.length>0,children:t}),(0,re.jsx)("div",{ref:l,style:{display:"contents"}}),u.map((f,d)=>{let g=d?u[d-1].title:e;return(0,re.jsxs)("button",{type:"button",className:"sl-spine","data-at":d,style:{"--at":d,"--count":u.length,zIndex:`calc(var(--sl-z-modal) + ${d*2+1})`},onClick:()=>{for(let x of[...u].reverse().slice(0,u.length-d))x.close()},"aria-label":`Back to ${g}`,children:[(0,re.jsx)(wl,{size:16}),(0,re.jsx)("span",{children:g})]},f.id)})]})})}function bh({kind:e,open:t,onOpenChange:n,title:a,children:l,actions:o,description:i,footer:r,returnFocusRef:s}){let u=(0,Ie.use)(YS);if(!u)throw new Error(`Slat: put <${e[0].toUpperCase()+e.slice(1)}> inside a <Stage>.`);let{slot:c,stack:p,put:f,drop:d}=u,g=(0,Ie.useId)(),[x,w]=(0,Ie.useState)(t),h=(0,Ie.useRef)(n);if(ee(()=>{h.current=n}),ee(()=>{t?(w(!0),f({id:g,kind:e,title:a,close:()=>h.current(!1)})):d(g)},[t,g,e,a,f,d]),ee(()=>()=>d(g),[g,d]),!x||!c)return null;let v=p.filter(C=>C.kind==="dialog"),S=v.findIndex(C=>C.id===g),y=t&&v.length>0&&v.at(-1).id!==g;return(0,KS.createPortal)((0,re.jsx)(TT,{id:g,kind:e,open:t,title:a,actions:o,description:i,footer:r,returnFocusRef:s,covered:y,depth:S,close:()=>h.current(!1),gone:()=>w(!1),children:l}),c)}function TT({id:e,kind:t,open:n,title:a,actions:l,description:o,footer:i,returnFocusRef:r,covered:s,depth:u,close:c,gone:p,children:f}){let d=(0,Ie.useRef)(null),g=(0,Ie.useRef)(null),x=(0,Ie.useRef)(Math.max(u,0)),w=(0,Ie.useRef)(null);u>=0&&(x.current=u);let[h,v]=(0,Ie.useState)(!1),S=(0,Ie.useRef)(null),y=(0,Ie.useRef)(null),C=b=>{let k=d.current;if(!k)return;let B=t==="dialog"&&k.closest(".sl-stage")?.querySelector(`:scope > .sl-spine[data-at="${x.current}"]`);B&&(B.style.opacity=String(ke((.35-b)/.35,0,1)));let D=getComputedStyle(k).direction==="rtl"?-1:1,A=`calc(${b*100}% + ${b*56}px)`,V=`calc(${b*-100}% - ${b*56}px)`;if(t==="dialog"){let I=ke(1-b,0,1);w.current?.style.setProperty("--p",String(I)),k.style.opacity=String(I),k.style.transform=`translateX(${b*D*18}%) scale(${1-.055*b})`;return}k.style.transform=Math.abs(b)<5e-4?"none":t==="drawer"?`translateY(${A})`:`translateX(${D>0?A:V})`},O=zn(1,C,300,31,()=>{O.get()===1&&S.current===!1&&p()});ee(()=>{if(n){d.current.contains(document.activeElement)||(g.current=document.activeElement),S.current=!0,O.to(0);let b=d.current;(b.querySelector("[data-autofocus]")??b).focus({preventScroll:!0})}else{S.current=!1,O.to(1),y.current=null;let b=d.current,k=r?.current??g.current;queueMicrotask(()=>{if(S.current||!(k instanceof HTMLElement)||!k.isConnected)return;let B=document.activeElement;(B===document.body||b?.contains(B)||B?.closest(".sl-spine"))&&k.focus({preventScroll:!0})})}},[n,O]),ee(()=>C(O.get()),[u]);let R=b=>{b.key==="Escape"&&!b.defaultPrevented&&(b.stopPropagation(),c())},M=b=>t==="drawer"?b.clientY:b.clientX*(getComputedStyle(d.current).direction==="rtl"?-1:1),N=()=>t==="drawer"?d.current.offsetHeight:d.current.offsetWidth,T=b=>{let k=y.current;if(y.current=null,!k?.on)return;let B=b.timeStamp-k.t>80?0:k.v,D=O.get();O.kick(B/N()),D>.35||B>650?c():O.to(0)};return(0,re.jsxs)(re.Fragment,{children:[t==="dialog"&&(0,re.jsx)("div",{ref:w,className:"sl-veil","aria-hidden":!0,style:{zIndex:`calc(var(--sl-z-modal) + ${x.current*2-1})`},onClick:n&&!s?c:void 0}),(0,re.jsxs)("section",{ref:d,role:"dialog","aria-labelledby":e,"aria-describedby":o?e+"-description":void 0,"data-expanded":h||void 0,tabIndex:-1,inert:s||!n,className:"sl-panel","data-kind":t,"data-depth":t==="dialog"?x.current:void 0,onKeyDown:R,style:{"--at":t==="dialog"?x.current+1:0,zIndex:t==="dialog"?`calc(var(--sl-z-modal) + ${x.current*2})`:"var(--sl-z-side)",outline:0},children:[(0,re.jsxs)("header",{onPointerDown:b=>{b.button!==0||!b.isPrimary||b.target.closest("button, a, input, select, textarea, .sl-panel-actions")||(b.currentTarget.setPointerCapture(b.pointerId),y.current={from:M(b),t:b.timeStamp,last:M(b),v:0,on:!1})},onPointerMove:b=>{let k=y.current;if(!k)return;let B=M(b),D=Math.max(b.timeStamp-k.t,1);if(k.v=k.v*.5+(B-k.last)/D*1e3*.5,k.last=B,k.t=b.timeStamp,!k.on&&Math.abs(B-k.from)<5)return;k.on=!0;let A=(B-k.from)/N();O.jump(A<0?A*.12:A)},onPointerUp:T,onPointerCancel:()=>{y.current=null,O.to(0)},children:[t!=="dialog"&&(0,re.jsx)("i",{className:"sl-grab","aria-hidden":!0}),(0,re.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-back","data-tone":"quiet","aria-label":"Back",onClick:c,children:(0,re.jsx)(wl,{})}),(0,re.jsxs)("div",{className:"sl-panel-heading",children:[(0,re.jsx)("h2",{id:e,children:a}),o&&(0,re.jsx)("p",{id:e+"-description",children:o})]}),l&&(0,re.jsx)("div",{className:"sl-panel-actions",children:l}),t==="drawer"&&(0,re.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-expand","aria-label":h?"Collapse drawer":"Expand drawer","aria-controls":e+"-body",onClick:()=>v(!h),children:(0,re.jsx)(Vn,{size:16})}),(0,re.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-close","aria-label":"Close",onClick:c,children:(0,re.jsx)(xn,{size:16})})]}),(0,re.jsx)("div",{className:"sl-panel-body",id:e+"-body",children:f}),i&&(0,re.jsx)("footer",{className:"sl-panel-footer",children:i})]})]})}var Or=e=>(0,re.jsx)(bh,{...e,kind:"dialog"}),au=e=>(0,re.jsx)(bh,{...e,kind:"sheet"}),lu=e=>(0,re.jsx)(bh,{...e,kind:"drawer"});function ou({label:e,groups:t,folded:n,defaultFolded:a=!1,onFoldedChange:l}){let[o,i]=le(n,a,l),r=t.flatMap(s=>s.items).find(s=>s.current)?.href;return(0,re.jsxs)("nav",{className:"sl-side","aria-label":e,"data-folded":o,children:[(0,re.jsx)(ft,{one:!0,at:r}),(0,re.jsx)("button",{type:"button",className:"sl-side-fold","aria-expanded":!o,"aria-label":o?"Widen sidebar":"Fold sidebar",onClick:()=>i(!o),children:(0,re.jsx)("i",{"aria-hidden":!0,children:(0,re.jsx)(nh,{size:20})})}),t.map((s,u)=>(0,re.jsxs)("div",{children:[s.label&&(0,re.jsx)("h3",{children:s.label}),s.items.map(c=>(0,re.jsxs)("a",{href:c.href,"data-fuse":!!c.current,title:o?c.label:void 0,"aria-current":c.current?"page":void 0,"aria-label":o?c.label:void 0,onClick:c.onClick,children:[(0,re.jsx)("i",{"aria-hidden":!0,children:c.icon??c.label.slice(0,1)}),(0,re.jsx)("span",{children:c.label}),c.badge&&(0,re.jsx)("small",{children:c.badge})]},c.href))]},u))]})}function iu({label:e,start:t,end:n,value:a,defaultValue:l=50,min:o=15,max:i=85,onValueChange:r}){let[s,u]=le(a,l,r),c=(0,Ie.useRef)(null);return(0,re.jsxs)("div",{ref:c,className:"sl-split",style:{"--at":`${s}%`},children:[(0,re.jsx)("div",{children:t}),(0,re.jsx)("div",{role:"separator",tabIndex:0,"aria-label":e,"aria-orientation":"vertical","aria-valuemin":o,"aria-valuemax":i,"aria-valuenow":Math.round(s),onPointerDown:p=>p.currentTarget.setPointerCapture(p.pointerId),onPointerMove:p=>{if(!p.currentTarget.hasPointerCapture(p.pointerId))return;let f=c.current.getBoundingClientRect(),d=(p.clientX-f.left)/f.width*100;getComputedStyle(c.current).direction==="rtl"&&(d=100-d),u(ke(d,o,i))},onKeyDown:p=>{let f=getComputedStyle(p.currentTarget).direction==="rtl"?-2:2,d={ArrowLeft:-f,ArrowRight:f,Home:-100,End:100}[p.key];d&&(p.preventDefault(),u(ke(s+d,o,i)))}}),(0,re.jsx)("div",{children:n})]})}function ru(e,t){let n=(0,Ie.useRef)(t);ee(()=>{n.current=t}),(0,Ie.useEffect)(()=>{let a=l=>{(l.metaKey||l.ctrlKey)&&l.key.toLowerCase()===e&&(l.preventDefault(),n.current())};return addEventListener("keydown",a),()=>removeEventListener("keydown",a)},[e])}P();var ln=_(Re(),1);var Q=_(Y(),1),QS=(e,t)=>e&&parseFloat(getComputedStyle(e).borderTopLeftRadius)||t;function oi({tabs:e,value:t,defaultValue:n,onValueChange:a,label:l}){let[o,i]=le(t,n??e[0]?.value??"",a),r=(0,ln.useId)(),s=e.some(y=>y.value===o)?o:e[0]?.value??"",u=(0,ln.useRef)(new Set);u.current.add(s);let c=(0,ln.useRef)(null),p=(0,ln.useRef)(null),f=(0,ln.useRef)(null),d=(0,ln.useRef)(null),g=(0,ln.useRef)(!1),x=()=>{let y=p.current,C=f.current;if(!y||!C||!d.current)return;let O=y.offsetHeight,R=Math.max(w.get()-y.scrollLeft,0),M=Math.min(w.get()+h.get()-y.scrollLeft,C.offsetWidth),N=y.querySelector("[aria-selected=true]");ai(C),d.current.setAttribute("d",dn([{x:0,y:O,w:C.offsetWidth,h:C.offsetHeight,r:QS(C,24),k:30},...M-R>20?[{x:R,y:0,w:M-R,h:O+30,r:QS(N,18),k:30}]:[]]))},w=zn(0,()=>g.current&&x(),460,40),h=zn(0,()=>g.current&&x(),460,40),v=y=>{let C=p.current?.querySelector("[aria-selected=true]");if(!C){d.current?.removeAttribute("d");return}g.current=!0,y?(w.to(C.offsetLeft),h.to(C.offsetWidth)):(w.jump(C.offsetLeft),h.jump(C.offsetWidth)),x()},S=(0,ln.useRef)(!1);return ee(()=>{v(S.current),S.current=!0},[s,e]),ee(()=>{let y=new ResizeObserver(()=>v(!1));y.observe(p.current);for(let O of p.current.children)y.observe(O);let C=new ResizeObserver(x);return C.observe(f.current),()=>{y.disconnect(),C.disconnect()}},[e.length]),(0,Q.jsxs)("div",{ref:c,className:"sl-tabs",children:[(0,Q.jsx)("svg",{"aria-hidden":"true",children:(0,Q.jsx)("path",{ref:d})}),(0,Q.jsx)("div",{ref:p,role:"tablist","aria-label":l,onScroll:x,onKeyDown:y=>{if(!e.length)return;let C=getComputedStyle(y.currentTarget).direction==="rtl"?-1:1,O=e.findIndex(N=>N.value===s),R={ArrowRight:O+C,ArrowLeft:O-C,Home:0,End:e.length-1}[y.key];if(R===void 0)return;y.preventDefault();let M=(R+e.length)%e.length;i(e[M].value),p.current.children[M].focus()},children:e.map(y=>(0,Q.jsx)("button",{type:"button",role:"tab",id:r+y.value,"aria-selected":y.value===s,"aria-controls":r,tabIndex:y.value===s?0:-1,onClick:()=>i(y.value),children:y.label},y.value))}),(0,Q.jsx)("div",{ref:f,role:"tabpanel",id:r,"aria-labelledby":r+s,tabIndex:0,children:e.map(y=>(0,Q.jsx)("div",{hidden:y.value!==s,className:y.value===s?"sl-swap":void 0,children:u.current.has(y.value)&&y.content},y.value))})]})}function su({label:e,children:t,itemWidth:n=320}){let a=(0,ln.useRef)(null),l=(0,ln.useRef)(null),[o,i]=(0,ln.useState)({start:!0,end:!1});ee(()=>{let s=a.current,u=()=>{let p=s.scrollWidth,f=Math.abs(s.scrollLeft),d=p-s.clientWidth,g=f<1,x=f>=d-1;i(w=>w.start===g&&w.end===x?w:{start:g,end:x}),l.current&&p&&(l.current.style.width=s.clientWidth/p*100+"%",l.current.style.marginInlineStart=Math.min(d,f)/p*100+"%")};u();let c=new ResizeObserver(u);return c.observe(s),s.firstElementChild&&c.observe(s.firstElementChild),s.addEventListener("scroll",u),()=>{c.disconnect(),s.removeEventListener("scroll",u)}},[t.length,n]);let r=s=>{let u=a.current,c=u.firstElementChild;if(!c)return;let p=c.offsetWidth+parseFloat(getComputedStyle(u).columnGap);u.scrollBy({left:s*p*(getComputedStyle(u).direction==="rtl"?-1:1),behavior:Bt()?"instant":"smooth"})};return(0,Q.jsxs)("section",{"aria-label":e,style:{minWidth:0},children:[(0,Q.jsx)("div",{ref:a,className:"sl-rail",tabIndex:0,role:"group","aria-label":`${e}, scrollable`,style:{"--w":`${n}px`},children:t.map((s,u)=>(0,Q.jsx)("div",{children:s},u))}),(0,Q.jsxs)("div",{className:"sl-group sl-rail-nav",children:[(0,Q.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Previous",disabled:o.start,onClick:()=>r(-1),children:(0,Q.jsx)(wl,{})}),(0,Q.jsx)("span",{"aria-hidden":"true",children:(0,Q.jsx)("i",{ref:l})}),(0,Q.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Next",disabled:o.end,onClick:()=>r(1),children:(0,Q.jsx)(cn,{})})]})]})}function uu({label:e,items:t}){let[n,a]=(0,ln.useState)(null);return(0,Q.jsx)("nav",{"aria-label":e,children:(0,Q.jsxs)("div",{className:"sl-nav",children:[(0,Q.jsx)(ft,{one:!0,at:n??"here"}),t.map(l=>l.links?(0,Q.jsx)(ET,{item:l,open:n===l.label,onOpen:o=>a(i=>o?l.label:i===l.label?null:i)},l.label):(0,Q.jsx)("a",{"data-fuse":n===null&&!!l.current,href:l.href,"aria-current":l.current?"page":void 0,children:l.label},l.label))]})})}function ET({item:e,open:t,onOpen:n}){let a=(0,ln.useRef)(null),l=(0,ln.useId)(),o=(0,Q.jsxs)(Q.Fragment,{children:[e.label,(0,Q.jsx)(Vn,{size:15,className:"sl-flip"})]});return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("button",{ref:a,type:"button","data-fuse":e.links.some(i=>i.current),"aria-expanded":t,"aria-controls":t?l:void 0,onClick:()=>n(!t),children:o}),(0,Q.jsx)(vt,{open:t,onClose:()=>n(!1),anchor:a,copy:(0,Q.jsx)("span",{className:"sl-nav-face",children:o}),id:l,role:"group",label:e.label,focus:!0,children:(0,Q.jsx)("div",{className:"sl-links",onKeyDown:Za,children:e.links.map(i=>(0,Q.jsxs)("a",{href:i.href,"aria-current":i.current?"page":void 0,onClick:()=>n(!1),children:[i.label,i.hint&&(0,Q.jsx)("small",{children:i.hint})]},i.label))})})]})}function cu({items:e}){return(0,Q.jsx)("nav",{"aria-label":"Breadcrumb",children:(0,Q.jsx)("ol",{className:"sl-crumbs",children:e.map((t,n)=>(0,Q.jsx)("li",{children:n<e.length-1?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("a",{href:t.href,children:t.label}),(0,Q.jsx)(cn,{size:14})]}):(0,Q.jsx)("span",{"aria-current":"page",children:t.label})},n))})})}function Dr({pages:e,page:t,defaultPage:n=1,onPageChange:a}){let[l,o]=le(t,n,a);if(e<1)return null;let i=Math.min(e,Math.max(1,l));return(0,Q.jsx)("nav",{"aria-label":"Pages",children:(0,Q.jsxs)("div",{className:"sl-pages",children:[(0,Q.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page 1",title:"First page",disabled:i===1,onClick:()=>o(1),children:(0,Q.jsx)(eh,{})}),(0,Q.jsx)("button",{type:"button",className:"sl-page","aria-label":"Back a page",disabled:i<=1,onClick:()=>o(i-1),children:(0,Q.jsx)(wl,{})}),(0,Q.jsxs)("label",{className:"sl-jump",title:"Drag to jump to a page",children:[(0,Q.jsx)("i",{style:{width:i/e*100+"%"}}),(0,Q.jsx)("span",{"aria-current":"page",children:i}),(0,Q.jsxs)("small",{children:["of ",e]}),(0,Q.jsx)("input",{type:"range","aria-label":"Page","aria-valuetext":i+" of "+e,min:1,max:e,value:i,onChange:r=>o(r.target.valueAsNumber)})]}),(0,Q.jsx)("button",{type:"button",className:"sl-page","aria-label":"Next page",disabled:i>=e,onClick:()=>o(i+1),children:(0,Q.jsx)(cn,{})}),(0,Q.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page "+e,title:"Last page",disabled:i===e,onClick:()=>o(e),children:(0,Q.jsx)(th,{})})]})})}P();var yt=_(Re(),1);var et=_(Y(),1),ii=e=>(0,et.jsx)("div",{className:"sl-scroll sl-sheet",tabIndex:0,role:"group","aria-label":e["aria-label"]??"Table",children:(0,et.jsx)("table",{...e,className:ve("sl-table",e.className)})}),du=42;function tl({label:e,rows:t,columns:n,rowKey:a,detail:l,detailHeight:o=128,height:i=420,rowHeight:r,minWidth:s=640,selected:u,defaultSelected:c,onSelectedChange:p,selectable:f,compact:d,compactHeight:g=68,empty:x="Nothing here yet."}){let[w,h]=(0,yt.useState)(null),[v,S]=(0,yt.useState)(null),[y,C]=(0,yt.useState)(0),[O,R]=(0,yt.useState)(!1),[M,N]=(0,yt.useState)({top:0,h:600,w:1e3}),[T,b]=le(u,c??new Set,p),[k,B]=(0,yt.useState)(48),D=!!d&&M.w<560,A=D?g:r??k,V=D?0:s,I=(0,yt.useRef)(null),fe=(0,yt.useRef)(!1),ct=(0,yt.useRef)(0),Se=(0,yt.useMemo)(()=>{let U=w&&n.find(ae=>ae.key===w.key)?.sort;if(!U)return t;let de=w.down?-1:1;return t.map(ae=>[U(ae),ae]).sort(([ae],[Ge])=>ae<Ge?-de:ae>Ge?de:0).map(([,ae])=>ae)},[t,w,n]),En=!!l,at=(0,yt.useMemo)(()=>!En||v===null?-1:Se.findIndex(U=>a(U)===v),[Se,v,a,En]);(0,yt.useEffect)(()=>{let U=I.current,de=U.querySelector(".sl-grid-measure"),ae=new ResizeObserver(()=>{B(de.offsetHeight||48),N(Ge=>({...Ge,h:U.clientHeight,w:U.clientWidth}))});return ae.observe(de),ae.observe(U),()=>ae.disconnect()},[]),(0,yt.useEffect)(()=>{I.current&&(I.current.scrollTop=0),N(U=>U.top?{...U,top:0}:U),C(0),ct.current=0},[t,w]);let ea=(0,yt.useRef)(!1);(0,yt.useEffect)(()=>{if(!ea.current||at<0)return;ea.current=!1;let U=I.current,de=at*A,ae=de+A+o+du;de<U.scrollTop?U.scrollTop=de:ae>U.scrollTop+U.clientHeight&&(U.scrollTop=Math.min(de,ae-U.clientHeight))},[at,A,o]);let xe=U=>{ea.current=U!==null,R(!0),S(U)};(0,yt.useEffect)(()=>{if(!O)return;let U=setTimeout(()=>R(!1),460);return()=>clearTimeout(U)},[O,v]);let Vt=at>=0?o:0,jt=U=>U*A+(at>=0&&U>at?Vt:0),lt=U=>{let de=Math.floor(U/A);return at>=0&&de>at?Math.max(at,Math.floor((U-Vt)/A)):de},Nn=Math.max(0,lt(M.top)-6),F=Math.min(Se.length,lt(M.top+M.h)+7);(0,yt.useEffect)(()=>{fe.current&&(fe.current=!1,I.current?.querySelector(`[data-i="${y}"]`)?.focus({preventScroll:!0}))});let ie=U=>{let de=Math.max(0,Math.min(Se.length-1,U)),ae=I.current,Ge=jt(de),hn=du;Ge<ae.scrollTop?ae.scrollTop=Ge:Ge+A+hn>ae.scrollTop+ae.clientHeight&&(ae.scrollTop=Ge+A+hn-ae.clientHeight),N(xt=>({...xt,top:ae.scrollTop})),fe.current=!0,C(de)},Le=(U,de=!1)=>{let ae=new Set(T),Ge=a(Se[U]),hn=!ae.has(Ge),[xt,Bu]=de&&ct.current<Se.length?[Math.min(ct.current,U),Math.max(ct.current,U)]:[U,U];for(let _d=xt;_d<=Bu;_d++){let ug=a(Se[_d]);hn?ae.add(ug):ae.delete(ug)}ct.current=U,b(ae)},Ft=(U,de)=>{if(U.target!==U.currentTarget){U.key==="Escape"&&v!==null&&(U.stopPropagation(),C(de),fe.current=!0,xe(null));return}let ae=Math.max(1,Math.floor(M.h/A)-2),Ge={ArrowDown:de+1,ArrowUp:de-1,PageDown:de+ae,PageUp:de-ae,Home:0,End:Se.length-1}[U.key];if(Ge!==void 0)U.preventDefault(),ie(Ge);else if(U.key==="Enter"&&l){U.preventDefault();let hn=a(Se[de]);xe(v===hn?null:hn)}else U.key===" "&&f?(U.preventDefault(),Le(de,U.shiftKey)):U.key==="Escape"&&v!==null&&(U.stopPropagation(),xe(null))},Tt=(f?D?"40px ":"52px ":"")+(D?"minmax(0, 1fr)":n.map(U=>U.width??"minmax(0, 1fr)").join(" "))+(l?D?" 32px":" 44px":""),Xe=(0,yt.useMemo)(()=>{if(!f||!T.size||!Se.length)return{all:!1,some:!1};let U=0;for(let de of Se)T.has(a(de))&&U++;return{all:U===Se.length,some:U>0}},[Se,T,f,a]),Bl=()=>{let U=new Set(T);for(let de of Se)Xe.all?U.delete(a(de)):U.add(a(de));b(U)};return(0,et.jsxs)("div",{ref:I,className:"sl-grid",role:l?"treegrid":"grid","aria-label":e,"aria-rowcount":Se.length+1,"aria-multiselectable":f||void 0,tabIndex:-1,"data-slim":D||void 0,"data-whole-rows":at<0&&M.h>du&&(M.h-du)%A===0||void 0,style:{height:i,"--sl-head-height":du+"px","--cols":Tt,"--rh":`${A}px`,"--minw":`${V}px`,"--sl-detail-in":f?"70px":"20px",containerType:"inline-size"},onScroll:U=>{let de=U.currentTarget.scrollTop;N(ae=>ae.top===de?ae:{...ae,top:de})},children:[(0,et.jsx)("i",{className:"sl-grid-measure","aria-hidden":!0}),(0,et.jsxs)("div",{className:"sl-grid-head sl-row",role:"row","aria-rowindex":1,children:[f&&(0,et.jsx)("span",{role:"columnheader","aria-label":"Select",children:(0,et.jsx)(an,{"aria-label":"Select all rows",checked:Xe.all,disabled:!Se.length,indeterminate:Xe.some&&!Xe.all,onChange:Bl})}),D?(0,et.jsx)("span",{role:"columnheader",children:e}):n.map(U=>{let de=w?.key===U.key;return(0,et.jsx)("span",{role:"columnheader","data-num":U.num,"aria-sort":de?w.down?"descending":"ascending":void 0,children:U.sort?(0,et.jsx)("button",{type:"button",onClick:()=>h(de?w.down?null:{key:U.key,down:!0}:{key:U.key,down:!1}),children:U.header}):U.header},U.key)}),l&&(0,et.jsx)("span",{role:"columnheader",children:(0,et.jsx)("span",{className:"sl-vh",children:"Details"})})]}),Se.length===0?(0,et.jsx)("div",{role:"row",children:(0,et.jsx)("div",{role:"gridcell",style:{padding:20},children:x})}):(0,et.jsx)("div",{role:"rowgroup","data-glide":O||void 0,className:"sl-grid-body",style:{height:Se.length*A+Vt},children:Se.slice(Nn,F).map((U,de)=>{let ae=Nn+de,Ge=a(U),hn=ae===at;return(0,et.jsxs)("div",{"data-i":ae,role:"row","aria-rowindex":ae+2,"aria-selected":f?T.has(Ge):void 0,"aria-expanded":l?hn:void 0,"data-open":hn,tabIndex:ae===y||y<Nn&&de===0||y>=F&&ae===F-1?0:-1,className:"sl-grid-row",style:{transform:`translateY(${jt(ae)}px)`,height:hn?A+o:A},onKeyDown:xt=>Ft(xt,ae),onFocus:xt=>{xt.target===xt.currentTarget&&C(ae)},onClick:xt=>{!l||xt.target.closest("button, a, input, label, select, textarea, .sl-grid-detail")||(C(ae),xe(hn?null:Ge))},children:[(0,et.jsxs)("div",{className:"sl-row",role:"presentation",children:[f&&(0,et.jsx)("span",{role:"gridcell",children:(0,et.jsx)(an,{"aria-label":`Select row ${ae+1}`,tabIndex:-1,checked:T.has(Ge),onChange:xt=>Le(ae,xt.nativeEvent.shiftKey)})}),D?(0,et.jsx)("span",{role:"gridcell",className:"sl-slim",children:d(U)}):n.map(xt=>(0,et.jsx)("span",{role:"gridcell","data-num":xt.num,children:xt.cell(U)},xt.key)),l&&(0,et.jsx)("span",{role:"gridcell",className:"sl-more",children:(0,et.jsx)(cn,{size:16,className:"sl-turn"})})]}),hn&&(0,et.jsx)("div",{className:"sl-grid-detail",role:"gridcell",style:{height:o},children:l(U)})]},Ge)})})]})}P();var st=_(Re(),1);var Z=_(Y(),1),Ra=864e5,al=(e,t,n)=>new Date(0).setUTCFullYear(e,t,n),fu=e=>{let[t,n,a]=e.split("-").map(Number);return al(t,n-1,a)},nl=e=>new Date(e).toISOString().slice(0,10),NT=()=>{let e=new Date;return nl(al(e.getFullYear(),e.getMonth(),e.getDate()))};function $S({min:e="0001-01-01",max:t="9999-12-31",locale:n="en-GB",weekStart:a=1,focus:l,held:o,end:i,mark:r,onPick:s,onHover:u,many:c}){let[p,f]=(0,st.useState)(""),d=F=>e&&F<e?e:t&&F>t?t:F,[g,x]=(0,st.useState)(()=>d(l||"2026-01-01")),[w,h]=(0,st.useState)("days"),[v,S]=(0,st.useState)(0),y=(0,st.useRef)(null),C=F=>{F==="years"&&S(Math.min(9988,Math.max(1,N-4))),R.current=!0,h(F)},O=(0,st.useRef)(null),R=(0,st.useRef)(!1);(0,st.useEffect)(()=>{let F=NT();f(F),l||(O.current?.contains(document.activeElement)&&(R.current=!0),x(d(F)))},[]),(0,st.useEffect)(()=>{let F=d(l||g);F!==g&&(O.current?.contains(document.activeElement)&&(R.current=!0),x(F))},[l,e,t]),ee(()=>{R.current&&(R.current=!1,(w==="days"?O.current?.querySelector(`[data-d="${g}"]`):y.current?.querySelector("[aria-pressed=true]:not(:disabled)")??y.current?.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0}))},[g,w,v]);let M=new Date(fu(g)),N=M.getUTCFullYear(),T=M.getUTCMonth(),b=al(N,T,1),k=b-(new Date(b).getUTCDay()-a+7)%7*Ra,B=F=>{let ie=new Date(al(N,T+F+1,0)).getUTCDate(),Le=al(N,T+F,Math.min(M.getUTCDate(),ie));return nl(Math.min(al(9999,11,31),Math.max(al(1,0,1),Le)))},{monthTitle:D,monthLong:A,monthShort:V,weekday:I,shortDay:fe,fullDate:ct}=(0,st.useMemo)(()=>{let F=ie=>new Intl.DateTimeFormat(n,{...ie,timeZone:"UTC"}).format;return{monthLong:F({month:"long"}),monthShort:F({month:"short"}),monthTitle:F({month:"long",year:"numeric"}),weekday:F({weekday:"long"}),shortDay:F({weekday:"short"}),fullDate:F({dateStyle:"full"})}},[n]),Se=D(b),En=F=>{let ie=fu(g),Le=(M.getUTCDay()-a+7)%7,Ft=getComputedStyle(F.currentTarget).direction==="rtl"?-1:1,Tt={Home:nl(ie-Le*Ra),End:nl(ie+(6-Le)*Ra),ArrowLeft:nl(ie-Ft*Ra),ArrowRight:nl(ie+Ft*Ra),ArrowUp:nl(ie-7*Ra),ArrowDown:nl(ie+7*Ra),PageUp:B(F.shiftKey?-12:-1),PageDown:B(F.shiftKey?12:1)}[F.key];if(Tt){F.preventDefault();let Xe=d(Tt.startsWith("+")?t:Tt);R.current=Xe!==g,x(Xe),u?.(Xe)}},at=Number(e?.slice(0,4)??1),ea=Number(t?.slice(0,4)??9999),xe=F=>d(B(F)),Vt=F=>w==="years"?F<0?v<=at:v+11>=ea:w==="months"?F<0?N<=at:N>=ea:xe(F).slice(0,7)===g.slice(0,7),jt=F=>{w==="years"?S(Math.min(9988,Math.max(1,v+F*12))):x(xe(w==="days"?F:12*F))},lt=w==="years",Nn=lt?"12 years":w==="months"?"year":"month";return(0,Z.jsxs)("div",{className:"sl-cal","data-escape-local":w!=="days"||void 0,onKeyDown:F=>{F.key==="Escape"&&w!=="days"&&(F.preventDefault(),F.stopPropagation(),C("days"))},children:[(0,Z.jsxs)("header",{children:[(0,Z.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose month, "+A(b),"aria-expanded":w==="months",onClick:()=>C(w==="months"?"days":"months"),children:[(0,Z.jsx)("span",{children:A(b)}),(0,Z.jsx)(Vn,{size:14})]}),(0,Z.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose year, "+N,"aria-expanded":lt,onClick:()=>C(lt?"days":"years"),children:[N,(0,Z.jsx)(Vn,{size:14})]}),(0,Z.jsx)("span",{className:"sl-vh","aria-live":"polite",children:lt?v+"\u2013"+(v+11):Se}),(0,Z.jsx)("button",{type:"button",className:"sl-step","aria-label":lt?"Previous 12 years":"Back a "+Nn,disabled:Vt(-1),onClick:()=>jt(-1),children:(0,Z.jsx)(wl,{})}),(0,Z.jsx)("button",{type:"button",className:"sl-step","aria-label":"Next "+Nn,disabled:Vt(1),onClick:()=>jt(1),children:(0,Z.jsx)(cn,{})})]}),w!=="days"?(0,Z.jsx)("div",{className:"sl-periods",ref:y,role:"group","aria-label":lt?"Years":"Months",onKeyDown:F=>{let ie=getComputedStyle(F.currentTarget).direction==="rtl"?-1:1,Le={ArrowLeft:-ie,ArrowRight:ie,ArrowUp:-3,ArrowDown:3}[F.key];if(!Le)return;F.preventDefault();let Ft=Array.from(F.currentTarget.querySelectorAll("button"));Ft[Ft.indexOf(F.target)+Le]?.focus()},children:Array.from({length:12},(F,ie)=>{let Le=lt?v+ie:N,Ft=lt?T:ie,Tt=al(Le,Ft,1),Xe=nl(Tt).slice(0,7);return(0,Z.jsx)("button",{type:"button","aria-pressed":lt?Le===N:ie===T,disabled:lt?Le<at||Le>ea:!!(e&&Xe<e.slice(0,7)||t&&Xe>t.slice(0,7)),"aria-label":lt?String(Le):A(Tt),onClick:()=>{x(xe((Le-N)*12+Ft-T)),C(lt?"months":"days")},children:lt?Le:V(Tt)},ie)})},w):(0,Z.jsxs)("div",{ref:O,className:"sl-month",role:"grid","aria-multiselectable":c||void 0,"aria-label":Se,onKeyDown:En,onPointerLeave:()=>u?.(null),children:[(0,Z.jsx)(ft,{at:`${b} ${r}`,one:!c,runs:c,radius:19,reach:38}),(0,Z.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(F,ie)=>(0,Z.jsx)("span",{role:"columnheader","aria-label":I(k+ie*Ra),children:fe(k+ie*Ra)},ie))}),Array.from({length:6},(F,ie)=>(0,Z.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(Le,Ft)=>{let Tt=k+(ie*7+Ft)*Ra,Xe=nl(Tt),Bl=o(Xe);return(0,Z.jsx)("div",{role:"gridcell","aria-selected":Bl,"data-end":i?.(Xe)||void 0,"data-fuse":Bl,children:(0,Z.jsx)("button",{type:"button","data-d":Xe,"data-out":new Date(Tt).getUTCMonth()!==T,tabIndex:Xe===g?0:-1,disabled:Tt<al(1,0,1)||Tt>al(9999,11,31)||Xe<e||Xe>t,"aria-current":Xe===p?"date":void 0,"aria-label":ct(Tt),onPointerEnter:U=>!U.currentTarget.disabled&&u?.(Xe),onClick:()=>s(Xe),children:new Date(Tt).getUTCDate()})},Xe)})},ie))]},b)]})}function ri({value:e,defaultValue:t="",onValueChange:n,...a}){let[l,o]=le(e,t,n);return(0,Z.jsx)($S,{...a,focus:l,mark:l,held:i=>i===l,onPick:o})}function Ml({value:e,defaultValue:t={from:"",to:""},onValueChange:n,fold:a,label:l="Dates",...o}){let[i,r]=le(e,t,n),[s,u]=(0,st.useState)(!1),c=(0,st.useId)(),p=(0,st.useRef)(null),[f,d]=(0,st.useState)(null),[g,x]=(0,st.useState)(null),w=()=>{u(!1),d(null),x(null)},h=f??i.from,v=f?g??f:i.to,[S,y]=h<=v?[h,v]:[v,h],C=S&&y?Math.round((fu(y)-fu(S))/Ra)+1:0,O=T=>new Intl.DateTimeFormat(o.locale??"en-GB",{day:"numeric",month:"short",timeZone:"UTC"}).format(fu(T)),R=f?`${O(f)}, now pick the last day`:C?`${O(S)} to ${O(y)}`:a?"Pick two days":"Pick the first day",M=(0,Z.jsx)($S,{...o,many:!0,focus:f??i.from,mark:`${S} ${y}`,held:T=>!!S&&T>=S&&T<=y,end:T=>T===S||T===y,onHover:T=>f&&x(T),onPick:T=>{if(f){let[b,k]=T<f?[T,f]:[f,T];d(null),x(null),r({from:b,to:k}),a&&u(!1)}else d(T)}}),N=C>0&&!f&&(0,Z.jsxs)("small",{children:[C," ",C===1?"day":"days"]});return a?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("button",{ref:p,type:"button",className:"sl-box sl-picker","data-open":s,"aria-expanded":s,"aria-controls":s?c:void 0,onClick:()=>s?w():u(!0),children:[(0,Z.jsxs)("b",{className:"sl-vh",children:[l,": "]}),(0,Z.jsx)("span",{"data-empty":!C||void 0,children:R}),N,(0,Z.jsx)(vr,{})]}),(0,Z.jsx)(vt,{flush:!0,open:s,onClose:w,anchor:p,id:c,focus:!0,role:"dialog",label:l,children:(0,Z.jsx)("div",{className:"sl-cal-pop",children:M})})]}):(0,Z.jsxs)("div",{className:"sl-range",children:[M,(0,Z.jsxs)("p",{role:"status",children:[(0,Z.jsx)("span",{children:R}),N]})]})}function WS({type:e,value:t,defaultValue:n="",onValueChange:a,label:l,children:o,...i}){let[r,s]=le(t,n,a),[u,c]=(0,st.useState)(!1),p=(0,st.useRef)(null),f=(0,st.useId)(),d=()=>c(!1),g=e==="date",x=g?"Calendar":"Choose time";return(0,Z.jsxs)("div",{className:"sl-combo sl-temporal","data-open":u,children:[(0,Z.jsx)(Ce,{...i,type:e,innerRef:p,value:r,"aria-label":l,onChange:w=>s(w.target.value),onKeyDown:w=>{w.altKey&&w.key==="ArrowDown"&&(w.preventDefault(),c(!0))},onClick:w=>w.preventDefault(),after:(0,Z.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet",disabled:i.disabled,"aria-label":x,"aria-haspopup":"dialog","aria-controls":u?f:void 0,"aria-expanded":u,onClick:()=>c(!u),children:g?(0,Z.jsx)(vr,{}):(0,Z.jsx)(uh,{})})}),(0,Z.jsx)(vt,{flush:!0,open:u&&!i.disabled,onClose:d,anchor:p,id:f,focus:!0,role:"dialog",label:l??x,children:o(r,s,d)})]})}function Br({locale:e,weekStart:t,...n}){return(0,Z.jsx)(WS,{...n,type:"date",children:(a,l,o)=>(0,Z.jsx)("div",{className:"sl-cal-pop",children:(0,Z.jsx)(ri,{locale:e,weekStart:t,min:n.min,max:n.max,value:a,onValueChange:i=>{l(i),o()}})})})}var vh=e=>String(e).padStart(2,"0");function ZS({label:e,count:t,value:n,disabled:a,onSelect:l}){let o=(0,st.useRef)(null);return ee(()=>{let i=o.current,r=()=>{let u=i.querySelector("[aria-checked=true]");u&&i.clientHeight&&(i.scrollTop=u.offsetTop-(i.clientHeight-u.offsetHeight)/2)};r();let s=new ResizeObserver(r);return s.observe(i),()=>s.disconnect()},[n]),(0,Z.jsxs)("div",{className:"sl-time-column",children:[(0,Z.jsx)("strong",{children:e}),(0,Z.jsx)("div",{ref:o,role:"radiogroup","aria-label":e,className:"sl-time-rail",onKeyDown:i=>{let r={ArrowUp:-1,ArrowDown:1,Home:-1,End:1}[i.key];if(!r)return;i.preventDefault();let s=i.key==="Home"?0:i.key==="End"?t-1:n+r;for(;s>=0&&s<t&&a(s);)s+=r;s>=0&&s<t&&(l(s),i.currentTarget.children[s]?.focus({preventScroll:!0}))},children:Array.from({length:t},(i,r)=>(0,Z.jsx)("button",{type:"button",role:"radio","aria-checked":r===n,tabIndex:r===n?0:-1,"data-autofocus":r===n||void 0,disabled:a(r),onClick:()=>l(r),children:vh(r)},r))})]})}function kT({value:e,min:t="00:00",max:n="23:59",set:a,close:l}){let o=p=>t<=n?p>=t&&p<=n:p>=t||p<=n,i=e&&o(e)?e:t,r=Number(i.slice(0,2)),s=Number(i.slice(3,5)),u=(p,f)=>vh(p)+":"+vh(f),c=p=>p===Number(t.slice(0,2))?t:u(p,0);return(0,Z.jsxs)("div",{className:"sl-clock",onKeyDown:p=>{p.key==="Enter"&&p.target.matches("[role=radio]")&&(p.preventDefault(),l())},children:[(0,Z.jsx)(ZS,{label:"Hours",count:24,value:r,disabled:p=>!o(c(p)),onSelect:p=>a(o(u(p,s))?u(p,s):c(p))}),(0,Z.jsx)(ZS,{label:"Minutes",count:60,value:s,disabled:p=>!o(u(r,p)),onSelect:p=>a(u(r,p))}),(0,Z.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:()=>{i!==e&&a(i),l()},children:["Done \xB7 ",i]})]})}function Eo(e){return(0,Z.jsx)(WS,{...e,type:"time",children:(t,n,a)=>(0,Z.jsx)(kT,{value:t,set:n,close:a,min:e.min,max:e.max})})}P();var ma=_(Re(),1);var ne=_(Y(),1),Rl=({title:e,tone:t="plain",action:n,children:a})=>(0,ne.jsxs)("div",{className:"sl-alert","data-tone":t,role:t==="warn"?"alert":"note",children:[(0,ne.jsx)("span",{className:"sl-signal","aria-hidden":!0,children:t==="warn"?(0,ne.jsx)(Tl,{size:21}):(0,ne.jsx)(yr,{size:21})}),(0,ne.jsxs)("div",{children:[(0,ne.jsx)("strong",{children:e}),a]}),n&&(0,ne.jsx)("div",{className:"sl-alert-action",children:n})]}),mu=({ratio:e=16/9,...t})=>(0,ne.jsx)("div",{...t,style:{aspectRatio:e,overflow:"clip",...t.style}});function $n({name:e,src:t}){let[n,a]=(0,ma.useState)(),l=e.trim().split(/\s+/).map(o=>o[0]).slice(0,2).join("");return(0,ne.jsx)("span",{className:"sl-avatar",role:"img","aria-label":e,children:t&&n!==t?(0,ne.jsx)("img",{src:t,alt:"",onError:()=>a(t)}):(0,ne.jsx)("span",{"aria-hidden":!0,children:l})})}var on=({tone:e="plain",color:t,dot:n=!t,...a})=>(0,ne.jsxs)("span",{...a,"data-tone":t?void 0:e,"data-color":t,className:ve("sl-badge",a.className),children:[n&&(0,ne.jsx)("i",{"aria-hidden":!0}),a.children]}),si=({title:e,children:t,...n})=>(0,ne.jsxs)("section",{...n,className:ve("sl-card",n.className),children:[e&&(0,ne.jsx)("h3",{children:e}),t]}),Aa=({title:e,children:t})=>(0,ne.jsxs)("div",{className:"sl-empty",children:[(0,ne.jsx)("strong",{children:e}),t]}),pa=({before:e,title:t,hint:n,after:a})=>(0,ne.jsxs)("div",{className:"sl-item",children:[e,(0,ne.jsxs)("div",{children:[t,n&&(0,ne.jsx)("small",{children:n})]}),a]}),zr=e=>(0,ne.jsx)("kbd",{...e,className:ve("sl-kbd",e.className)}),pu=({orientation:e="horizontal"})=>e==="horizontal"?(0,ne.jsx)("hr",{className:"sl-sep"}):(0,ne.jsx)("div",{role:"separator","aria-orientation":"vertical",className:"sl-sep"}),ui=({width:e="100%",height:t})=>(0,ne.jsx)("span",{className:"sl-skel","aria-hidden":!0,style:{width:e,height:t}}),hu=({label:e="Loading"})=>(0,ne.jsxs)("span",{className:"sl-spin",role:"status","aria-label":e,children:[(0,ne.jsx)("i",{}),(0,ne.jsx)("i",{}),(0,ne.jsx)("i",{})]}),gu=({label:e,...t})=>(0,ne.jsx)("div",{...t,tabIndex:0,role:"group","aria-label":e,className:ve("sl-scroll",t.className)}),Hr=e=>(0,ne.jsx)("div",{...e,className:ve("sl-prose",e.className)}),e1=(0,ma.createContext)("ltr"),MT=()=>(0,ma.use)(e1),bu=({dir:e,children:t})=>(0,ne.jsx)(e1,{value:e,children:(0,ne.jsx)("div",{dir:e,children:t})});function ut({code:e,title:t}){let[n,a]=(0,ma.useState)("");return(0,ma.useEffect)(()=>{if(!n)return;let l=setTimeout(()=>a(""),2e3);return()=>clearTimeout(l)},[n]),(0,ne.jsxs)("div",{className:"sl-code",children:[(0,ne.jsxs)("header",{children:[(0,ne.jsx)("span",{children:t}),(0,ne.jsxs)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":n||"Copy",onClick:()=>{Promise.resolve().then(()=>navigator.clipboard.writeText(e)).then(()=>a("Copied"),()=>a("Select it to copy"))},children:[n==="Copied"?(0,ne.jsx)(tn,{size:16,className:"sl-draw"}):(0,ne.jsx)(ni,{size:16}),(0,ne.jsx)("span",{className:"sl-vh",role:"status",children:n})]})]}),(0,ne.jsx)("pre",{tabIndex:0,"aria-label":t??"Code",children:e})]})}function RT({share:e}){let t=(0,ma.useRef)(null),n=zn(0,a=>{t.current&&(t.current.style.clipPath=`inset(${100-Math.max(a,0)}% 0 0 0 round 7px)`)},260,26);return ee(()=>n.to(e*100),[e,n]),(0,ne.jsx)("i",{ref:t})}function ci({title:e,data:t,format:n=String,height:a=140}){let[l,o]=(0,ma.useState)(null),i=t.reduce((u,c)=>Math.max(u,c.value),0),r=l===null?null:t[l],s=t.length<=7?t:t.filter((u,c)=>c===0||c===t.length-1);return(0,ne.jsxs)("figure",{className:"sl-chart",style:{"--ht":`${a}px`},children:[(0,ne.jsxs)("figcaption",{children:[(0,ne.jsx)("strong",{children:e}),(0,ne.jsx)("span",{"aria-live":"polite",children:r?`${r.label}: ${n(r.value)}`:t.length?`Highest: ${n(i)}`:"No data"})]}),(0,ne.jsx)("div",{"data-hot":!!r||void 0,onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||o(null)},onPointerLeave:u=>{let c=Array.from(u.currentTarget.children).indexOf(document.activeElement);o(c<0?null:c)},onKeyDown:u=>{let c={ArrowRight:1,ArrowLeft:-1}[u.key];if(c){u.preventDefault();let p=Array.from(u.currentTarget.children).indexOf(u.target),f=getComputedStyle(u.currentTarget).direction==="rtl"?-c:c;u.currentTarget.children[p+f]?.focus({preventScroll:!0})}},children:t.map((u,c)=>(0,ne.jsx)("button",{type:"button",tabIndex:c===(r?l:0)?0:-1,"data-at":c===l||void 0,"aria-label":`${u.label}: ${n(u.value)}`,onPointerMove:p=>{p.pointerType!=="touch"&&(p.movementX||p.movementY)&&o(c)},onFocus:()=>o(c),onClick:()=>o(c),children:(0,ne.jsx)(RT,{share:i?Math.max(0,u.value)/i:0})},c))}),(0,ne.jsx)("footer",{"aria-hidden":!0,"data-ends":s!==t||void 0,children:s.map((u,c)=>(0,ne.jsx)("span",{children:u.label},c))})]})}P();var Oa=_(Re(),1);var ue=_(Y(),1),Vr=({children:e})=>(0,ue.jsx)("div",{className:"sl-bubble",children:e}),ll=({from:e,side:t="start",time:n,children:a})=>(0,ue.jsxs)("article",{className:"sl-msg","data-side":t,"aria-label":`${e}${n?`, ${n}`:""}`,children:[(0,ue.jsx)($n,{name:e}),(0,ue.jsxs)("div",{children:[(0,ue.jsx)(Vr,{children:a}),n&&(0,ue.jsx)("small",{children:n})]})]}),vu=({children:e})=>(0,ue.jsx)("div",{className:"sl-marker",children:e});function Lr({name:e,size:t,progress:n,onRemove:a}){n!==void 0&&(n=Math.max(0,Math.min(n,100)));let l=n!==void 0&&n<100;return(0,ue.jsxs)("div",{className:"sl-attach",children:[(0,ue.jsx)("b",{"aria-hidden":!0,children:(0,ue.jsx)(Na,{})}),(0,ue.jsxs)("span",{title:e,children:[(0,ue.jsx)("span",{children:e}),(0,ue.jsx)("small",{children:l?`Uploading, ${n}%`:t})]}),a&&(0,ue.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":`Remove ${e}`,onClick:a,children:(0,ue.jsx)(xn,{size:16})}),l&&(0,ue.jsx)("i",{style:{transform:`scaleX(${n/100})`,width:"100%"}})]})}function yu({label:e,count:t,children:n}){let a=(0,Oa.useRef)(null),l=(0,Oa.useRef)(!0),o=(0,Oa.useRef)(t),[i,r]=(0,Oa.useState)(0),s=()=>{let u=a.current;u.scrollTop=u.scrollHeight,l.current=!0,o.current=t,r(0)};return(0,Oa.useEffect)(()=>{l.current?s():r(Math.max(0,t-o.current))},[t]),(0,ue.jsxs)("div",{className:"sl-chat",children:[(0,ue.jsx)("div",{ref:a,role:"log","aria-label":e,tabIndex:0,onScroll:u=>{let c=u.currentTarget;l.current=c.scrollHeight-c.scrollTop-c.clientHeight<40,l.current&&(o.current=t,r(0))},children:n}),i>0&&(0,ue.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:s,children:[(0,ue.jsx)(rh,{size:16}),i," new"]})]})}function di({questions:e,value:t,defaultValue:n={},onValueChange:a,onDone:l}){let[o,i]=le(t,n,a),[r,s]=(0,Oa.useState)(0),[u,c]=(0,Oa.useState)(),p=e[r],f=p&&(u??o[p.id]??p.options.find(g=>!g.disabled)?.value),d=g=>{c(void 0),s(g)};return(0,ue.jsx)("div",{className:"sl-quest",children:e.map((g,x)=>x===r?(0,ue.jsxs)("section",{"aria-label":`Question ${x+1} of ${e.length}`,children:[(0,ue.jsx)("strong",{children:g.ask}),(0,ue.jsx)(Pn,{fill:!0,label:g.ask,options:g.options,value:f,onValueChange:c}),(0,ue.jsx)("div",{children:(0,ue.jsx)("button",{type:"button",className:"sl-btn","data-tone":"act",disabled:!p?.options.some(w=>!w.disabled&&w.value===f),onClick:()=>{let w={...o,[g.id]:f};i(w);let h=e.findIndex(v=>!(v.id in w));d(h<0?e.length:h),h<0&&l?.(w)},children:x===e.length-1?"Finish":"Next"})})]},g.id):o[g.id]!==void 0?(0,ue.jsxs)("button",{type:"button","aria-label":`${g.ask} ${g.options.find(w=>w.value===o[g.id])?.label}. Change`,onClick:()=>d(x),children:[(0,ue.jsx)("span",{children:g.ask}),(0,ue.jsx)("b",{children:g.options.find(w=>w.value===o[g.id])?.label}),(0,ue.jsx)(cn,{size:16})]},g.id):null)})}function Al({label:e,steps:t,total:n,format:a=l=>l>=1e3?`${(l/1e3).toFixed(1)} s`:`${l} ms`}){let l=Math.max(1,n??t.reduce((o,i)=>Math.max(o,i.start+i.ms),0));return(0,ue.jsx)("ol",{className:"sl-trace","aria-label":e,children:t.map(o=>(0,ue.jsx)(AT,{s:o,end:l,format:a},o.id))})}function AT({s:e,end:t,format:n}){let[a,l]=(0,Oa.useState)(!1),o={className:"sl-trace-row","data-tone":e.tone,style:{"--w":`${Math.max(e.ms/t*100,1)}%`,"--l":`${e.start/t*100}%`}},i=!!(e.steps||e.detail),r=(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsxs)("span",{children:[i&&(0,ue.jsx)(cn,{size:14,className:"sl-turn"}),e.label,e.tone==="warn"&&" (failed)"]}),(0,ue.jsx)("i",{"aria-hidden":!0}),(0,ue.jsx)("span",{children:n(e.ms)})]});return(0,ue.jsxs)("li",{children:[i?(0,ue.jsx)("button",{type:"button",...o,"aria-expanded":a,onClick:()=>l(!a),children:r}):(0,ue.jsx)("div",{...o,children:r}),i&&(0,ue.jsxs)(Ln,{open:a,children:[e.detail,e.steps&&(0,ue.jsx)(Al,{label:e.label,steps:e.steps,total:t,format:n})]})]})}P();var St=_(Re(),1);var Me=_(Y(),1),fi=[],t1=[],yh=new Set,Nd=e=>{fi=e,yh.forEach(t=>t())},n1=0;function kd(e,t={}){Nd([{id:++n1,text:e,at:Date.now(),...t},...fi].slice(0,100))}var OT=kd;function Ch(e,t){let n=++n1;Nd([{id:n,text:t.busy,at:Date.now(),busy:!0},...fi].slice(0,100));let a=(l,o)=>Nd(fi.map(i=>i.id===n?{id:n,text:l,at:Date.now(),tone:o}:i));return e.then(l=>a(typeof t.done=="function"?t.done(l):t.done),l=>a(typeof t.failed=="function"?t.failed(l):t.failed??"That did not work.","warn")),e}function a1(e){return yh.add(e),()=>{yh.delete(e)}}function Sh(e){e.undo?.(),Nd(fi.map(t=>t.id===e.id?{...t,undo:void 0,text:e.text+" Undone."}:t))}function DT({idle:e="Nothing new."}){let t=(0,St.useSyncExternalStore)(a1,()=>fi,()=>t1),[n,a]=(0,St.useState)(!1),l=(0,St.useId)(),o=t[0];return(0,Me.jsxs)("section",{className:!o&&e===null?"sl-vh":"sl-ledger","aria-label":"Activity",children:[(0,Me.jsxs)("div",{children:[o&&(o.busy?(0,Me.jsx)("i",{className:"sl-ring","aria-hidden":!0}):o.tone==="warn"?(0,Me.jsx)(Tl,{size:16}):o.tone?(0,Me.jsx)(yr,{size:16}):(0,Me.jsx)(tn,{size:16,className:"sl-draw"},o.id)),(0,Me.jsx)("p",{role:"status","data-tone":o?.tone,children:(0,Me.jsx)("span",{className:o&&"sl-swap",children:o?.text??e},o?.id)}),o?.undo&&(0,Me.jsx)("button",{type:"button",onClick:()=>Sh(o),children:"Undo"}),t.length>1&&(0,Me.jsx)("button",{type:"button","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:n?"Fold":`${t.length-1} earlier`})]}),(0,Me.jsx)(Ln,{open:n&&t.length>1,id:l,children:(0,Me.jsx)("ol",{children:t.slice(1).map(i=>(0,Me.jsxs)("li",{children:[(0,Me.jsx)("time",{children:new Date(i.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}),(0,Me.jsx)("span",{"data-tone":i.tone,children:i.text}),i.undo&&(0,Me.jsx)("button",{type:"button",onClick:()=>Sh(i),children:"Undo"})]},i.id))})})]})}function xh({position:e="bottom-right",duration:t=4500}={}){let n=(0,St.useSyncExternalStore)(a1,()=>fi,()=>t1),a=(0,St.useRef)(null),[l]=(0,St.useState)(()=>Date.now()),[o,i]=(0,St.useState)(()=>new Set),[r,s]=(0,St.useState)(!1),[u,c]=(0,St.useState)(!1),p=n.filter(g=>(g.busy||g.at>=l)&&!o.has(g.id)).slice(0,3),f=p[0],d=p.length>0;return ee(()=>{let g=a.current;if(!g?.showPopover)return;let x=()=>{g.matches(":popover-open")&&g.hidePopover(),g.showPopover()};if(!d){g.matches(":popover-open")&&g.hidePopover(),s(!1);return}x();let w=()=>c(!!document.querySelector("dialog:modal")),h=v=>{v.target instanceof HTMLDialogElement&&(v.target.open&&x(),w())};return w(),document.addEventListener("toggle",h,!0),()=>document.removeEventListener("toggle",h,!0)},[d,f?.id]),(0,St.useEffect)(()=>{let g=()=>s(document.hidden);return document.addEventListener("visibilitychange",g),()=>document.removeEventListener("visibilitychange",g)},[]),(0,Me.jsxs)(Me.Fragment,{children:[(0,Me.jsx)("div",{className:"sl-vh",role:"status",children:f&&f.tone!=="warn"?[f.text,f.detail].filter(Boolean).join(" "):""}),(0,Me.jsx)("div",{className:"sl-vh",role:"alert",children:f?.tone==="warn"?[f.text,f.detail].filter(Boolean).join(" "):""}),(0,Me.jsx)("aside",{ref:a,popover:"manual",className:"sl-toaster","data-position":e,"aria-label":"Notifications",onPointerEnter:g=>g.pointerType==="mouse"&&s(!0),onPointerLeave:()=>s(!1),onFocus:()=>s(!0),onBlur:g=>!g.currentTarget.contains(g.relatedTarget)&&s(!1),children:p.map(g=>(0,Me.jsx)(BT,{report:g,held:r||u&&!!(g.undo||g.action),duration:t,gone:()=>i(x=>new Set([...x].slice(-99)).add(g.id))},g.id))})]})}function BT({report:e,held:t,duration:n,gone:a}){let l=(0,St.useRef)(null),[o,i]=(0,St.useState)(!1),r=(0,St.useRef)(n),s=(0,St.useRef)(null),u=(0,St.useRef)(a);ee(()=>{u.current=a}),ee(()=>{r.current=n},[e.at,n]),(0,St.useEffect)(()=>{if(t||e.busy||o)return;let d=Date.now(),g=setTimeout(()=>i(!0),Math.max(r.current,0));return()=>{clearTimeout(g),r.current=Math.max(r.current-(Date.now()-d),1200)}},[t,e.busy,e.at,n,o]),(0,St.useEffect)(()=>{if(!o)return;let d=setTimeout(()=>u.current(),Bt()?0:150);return()=>clearTimeout(d)},[o]);let c=d=>{l.current.style.transform=d?`translateX(${d}px)`:"",l.current.style.opacity=d?String(Math.max(1-Math.abs(d)/240,0)):""},p=d=>{if(s.current===null)return;let g=d.type==="pointercancel"?0:d.clientX-s.current;if(s.current=null,l.current.dataset.away="",Math.abs(g)<72)return c(0);c(Math.sign(g)*260),setTimeout(()=>u.current(),Bt()?0:160)},f=e.undo?{label:"Undo",run:()=>Sh(e)}:e.action;return(0,Me.jsxs)("div",{ref:l,className:"sl-toast","data-tone":e.tone,"data-leaving":o||void 0,onPointerDown:d=>{d.button||d.target.closest("button")||(s.current=d.clientX,delete l.current.dataset.away,d.currentTarget.setPointerCapture(d.pointerId))},onPointerMove:d=>s.current!==null&&c(d.clientX-s.current),onPointerUp:p,onPointerCancel:p,children:[e.busy?(0,Me.jsx)("i",{className:"sl-ring","aria-hidden":!0}):e.tone==="warn"?(0,Me.jsx)(Tl,{}):e.tone?(0,Me.jsx)(yr,{}):(0,Me.jsx)(tn,{className:"sl-draw"}),(0,Me.jsxs)("div",{children:[e.text,e.detail&&(0,Me.jsx)("small",{children:e.detail})]}),f&&!e.busy&&(0,Me.jsx)("button",{type:"button",onClick:()=>{i(!0),f.run()},children:f.label}),!e.busy&&(0,Me.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:()=>i(!0),children:(0,Me.jsx)(xn,{size:15})})]})}P();var Be=_(Re(),1);var pe=_(Y(),1),l1=(0,Be.createContext)(null);function Ol({children:e,submit:t,onSubmit:n,ready:a="Everything is in place",label:l,columns:o=2}){let[i,r]=(0,Be.useState)([]),[s,u]=(0,Be.useState)(!1),c=(0,Be.useRef)(null);ee(()=>{let M=null;for(let N of c.current?.querySelectorAll("[data-grid]")??[]){M=null;for(let T of[...N.children].filter(b=>b.classList.contains("sl-cell")))T.removeAttribute("data-alone"),T.hasAttribute("data-wide")?(M?.setAttribute("data-alone",""),M=null):M=M?null:T;M?.setAttribute("data-alone","")}});let p=(0,Be.useRef)(null),f=(0,Be.useCallback)(M=>r(N=>{let T=N.findIndex(k=>k.id===M.id);if(T<0)return[...N,M];let b=[...N];return b[T]=M,b}),[]),d=(0,Be.useCallback)(M=>r(N=>N.filter(T=>T.id!==M)),[]),g=(0,Be.useRef)(!1),x=(0,Be.useRef)(new Set);(0,Be.useEffect)(()=>{let M=()=>{g.current=!0},N=()=>{g.current=!1;for(let T of x.current)setTimeout(T);x.current.clear()};return addEventListener("pointerdown",M,!0),addEventListener("pointerup",N,!0),addEventListener("pointercancel",N,!0),()=>{removeEventListener("pointerdown",M,!0),removeEventListener("pointerup",N,!0),removeEventListener("pointercancel",N,!0)}},[]);let w=(0,Be.useCallback)(M=>{g.current?x.current.add(M):M()},[]),h=(0,Be.useMemo)(()=>({put:f,drop:d,tried:s,calm:w}),[f,d,s,w]),v=i.filter(M=>M.needed).sort((M,N)=>M.el&&N.el&&M.el.compareDocumentPosition(N.el)&2?1:-1),S=v.filter(M=>!M.done),y=!S.length,C=M=>{M.el?.scrollIntoView({block:"nearest",behavior:Bt()?"instant":"smooth"}),M.el?.querySelector("input:not([type=hidden]), select, textarea, button, [tabindex='0']")?.focus({preventScroll:!0})},O=M=>{M.preventDefault(),p.current?.click()},R=i.map(M=>M.id+M.done+M.bad).join();return(0,pe.jsx)(l1,{value:h,children:(0,pe.jsx)(o1,{value:R,children:(0,pe.jsxs)("form",{ref:c,className:"sl-form","data-columns":o,noValidate:!0,"aria-label":l,onSubmit:O,children:[(0,pe.jsx)(i1,{stamp:R,children:e}),(0,pe.jsxs)("div",{className:"sl-form-end","data-whole":y,children:[(0,pe.jsx)("div",{className:"sl-steps","aria-hidden":!0,"data-whole":y,children:v.map(M=>(0,pe.jsx)("i",{"data-on":M.done},M.id))}),(0,pe.jsxs)("div",{role:"status",children:[y?(0,pe.jsx)("strong",{className:"sl-swap",children:a},"ok"):(0,pe.jsxs)("span",{children:[S.length," left: "]},"no"),!y&&S.slice(0,3).map(M=>(0,pe.jsx)("button",{type:"button",className:"sl-term",onClick:()=>C(M),children:M.label},M.id)),S.length>3&&(0,pe.jsxs)("span",{children:["and ",S.length-3," more"]})]}),(0,pe.jsx)(X,{tone:"act",onClick:M=>{y||(M.preventDefault(),u(!0),C(S[0]))},onRun:async()=>{let M=await n();return u(!1),M},children:(0,pe.jsx)("span",{ref:M=>{p.current=M?.closest("button")??null},children:t})})]})]})})})}var o1=(0,Be.createContext)(""),i1=({stamp:e,children:t})=>(0,pe.jsxs)("div",{className:"sl-form-grid","data-grid":!0,children:[(0,pe.jsx)(ft,{at:e,radius:20,reach:40,trace:"none"}),t]});function Su({title:e,hint:t,children:n}){let a=(0,Be.use)(o1),l=(0,Be.useId)();return(0,pe.jsxs)("section",{className:"sl-form-part","aria-labelledby":l,children:[(0,pe.jsxs)("header",{children:[(0,pe.jsx)("h3",{id:l,children:e}),t&&(0,pe.jsx)("p",{children:t})]}),(0,pe.jsx)(i1,{stamp:a,children:n})]})}function Mt({name:e,label:t,hint:n,value:a,check:l,optional:o,wide:i,group:r,children:s}){let u=(0,Be.use)(l1);if(!u)throw new Error("Slat: put <FormField> inside a <Form>.");let c=(0,Be.useRef)(null),[p,f]=(0,Be.useState)(!1),d=a==null||typeof a=="string"&&!a.trim()||Array.isArray(a)&&!a.length,g=d?o?void 0:"Still needed":l?.(a),x=!d&&!g,{put:w,drop:h,tried:v}=u,S=g&&(v||p&&!d)?g:void 0,y=!!S;ee(()=>{w({id:e,label:t,done:x||!!o&&d,bad:y,needed:!o||!d,el:c.current})},[e,t,x,y,o,d,w]),ee(()=>()=>h(e),[e,h]);let C=n;return(0,pe.jsx)("div",{ref:c,className:ve("sl-cell",S&&"sl-cell-bad"),"data-wide":i||void 0,"data-fuse":x&&!S,"data-done":x||void 0,onBlur:O=>{O.currentTarget.contains(O.relatedTarget)||u.calm(()=>f(!0))},children:r?(0,pe.jsxs)("div",{className:"sl-field",children:[(0,pe.jsxs)("span",{className:"sl-label","aria-hidden":!0,children:[t,o&&(0,pe.jsx)("i",{children:"Optional"})]}),s,(S||C)&&(0,pe.jsx)("div",{role:S?"alert":void 0,className:S?"sl-err":"sl-hint",children:S||C},S?1:0)]}):(0,pe.jsx)(It,{label:o?(0,pe.jsxs)(pe.Fragment,{children:[t,(0,pe.jsx)("i",{children:"Optional"})]}):t,hint:C,error:S,children:s})})}function wh({items:e,onItemsChange:t,blank:n,children:a,add:l="Add another",name:o,min:i=0}){let r=(0,Be.useRef)([]),s=(0,Be.useRef)(0),u=(0,Be.useRef)(null);for(;r.current.length<e.length;)r.current.push(s.current++);return(0,pe.jsxs)("div",{ref:u,className:"sl-repeat",children:[e.map((c,p)=>(0,pe.jsx)(zT,{children:(0,pe.jsxs)("div",{className:"sl-repeat-row",role:"group","aria-label":`${o} ${p+1}`,children:[(0,pe.jsx)("div",{children:a(c,f=>t(e.map((d,g)=>g===p?f:d)),p)}),(0,pe.jsx)(X,{className:"sl-icon",tone:"quiet","aria-label":`Remove ${o.toLowerCase()} ${p+1}`,disabled:e.length<=i,icon:(0,pe.jsx)(xn,{size:15}),onClick:()=>{r.current.splice(p,1),t(e.filter((f,d)=>d!==p)),u.current?.querySelector(".sl-repeat-add")?.focus()}})]})},r.current[p])),(0,pe.jsx)(X,{className:"sl-repeat-add",tone:"quiet",icon:(0,pe.jsx)(ti,{size:16}),onClick:()=>{t([...e,n()]),setTimeout(()=>{let c=u.current?.querySelectorAll(".sl-repeat-row");c?.[c.length-1]?.querySelector("input")?.focus({preventScroll:!0})},50)},children:l})]})}function zT({children:e}){let[t,n]=(0,Be.useState)(!1);return(0,Be.useEffect)(()=>n(!0),[]),(0,pe.jsx)(Ln,{open:t,children:e})}P();var ha=_(Re(),1);var Ct=_(Y(),1);function mi({children:e,label:t}){let n=!1,a=0,l=[],o=[];return ha.Children.forEach(e,i=>{if(typeof i=="string")for(let r of i.split(/\s+/).filter(Boolean))o.push(n?"1":"0"),l.push((0,Ct.jsx)("span",{"data-fuse":n,children:r},a++));else if((0,ha.isValidElement)(i)){let r=i.props.value;n=Array.isArray(r)?r.length>0:r!==void 0&&r!=="",o.push(n?`1${r}`:"0"),l.push((0,Ct.jsx)("span",{"data-fuse":n,className:"sl-blank-slot",children:i},a++))}}),(0,Ct.jsxs)("div",{className:"sl-sentence",role:"group","aria-label":t,children:[(0,Ct.jsx)(ft,{at:o.join(),radius:20,reach:46,trace:"none"}),l]})}function ol({label:e,placeholder:t,value:n,onValueChange:a,options:l,children:o,say:i}){let[r,s]=(0,ha.useState)(!1),u=(0,ha.useRef)(null),c=(0,ha.useId)(),p=Array.isArray(n),f=w=>p?n.includes(w):n===w,d=p?n.length>0:!!n,g=(0,ha.useMemo)(()=>{if(!d)return t;if(i)return i(n);let w=(p?n:[n]).map(h=>l?.find(v=>v.value===h)?.label??h);return w.length>1?`${w.slice(0,-1).join(", ")} and ${w.at(-1)}`:w[0]},[n,d,p,l,t,i]),x=(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ct.jsx)("span",{children:g}),(0,Ct.jsx)(Vn,{size:18,className:"sl-flip"})]});return(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ct.jsx)("button",{ref:u,type:"button",className:"sl-blank","data-full":d,"aria-haspopup":l?"listbox":"dialog","aria-expanded":r,"aria-controls":r?c:void 0,"aria-label":`${e}: ${d?"":"not chosen, "}${typeof g=="string"?g:""}`,onClick:()=>s(!r),children:x}),(0,Ct.jsx)(vt,{open:r,onClose:()=>s(!1),anchor:u,copy:(0,Ct.jsx)("span",{className:"sl-blank",children:x}),id:c,role:l?"listbox":"dialog",label:e,focus:!0,className:"sl-blank-panel",children:l?(0,Ct.jsx)("div",{className:"sl-menu","aria-multiselectable":p||void 0,onKeyDown:w=>Za(w,"[role=option]"),children:l.map(w=>(0,Ct.jsxs)("button",{type:"button",role:"option","aria-selected":f(w.value),className:"sl-item-btn",onClick:()=>{p?a(f(w.value)?n.filter(h=>h!==w.value):[...n,w.value]):(a(w.value),s(!1),u.current?.focus({preventScroll:!0}))},children:[(0,Ct.jsx)("span",{children:w.label}),w.hint&&(0,Ct.jsx)("small",{children:w.hint}),(0,Ct.jsx)("i",{children:f(w.value)&&(0,Ct.jsx)(tn,{size:16})})]},w.value))}):o})]})}P();var r1=_(Re(),1);var ga=_(Y(),1);function _n({padding:e="md",radius:t="md",raised:n,className:a,...l}){return(0,ga.jsx)("div",{...l,className:ve("sl-surface",a),"data-padding":e,"data-radius":t,"data-raised":n})}function Ve({gap:e="sm",className:t,...n}){return(0,ga.jsx)("div",{...n,"data-gap":e,className:ve("sl-stack",t)})}function nt({gap:e="sm",className:t,...n}){return(0,ga.jsx)("div",{...n,"data-gap":e,className:ve("sl-inline",t)})}function Th({className:e,...t}){return(0,ga.jsx)("button",{type:"button",...t,className:ve("sl-pressable",e)})}function Eh({className:e,...t}){return(0,ga.jsx)("span",{...t,className:ve("sl-vh",e)})}var Pr=Ln;function Cu(e){let t=(0,r1.useId)(),n=e.selection==="multiple",[a,l]=le(e.value,e.defaultValue??(n?[]:void 0),i=>{e.selection==="multiple"?Array.isArray(i)&&e.onValueChange?.(i):typeof i=="string"&&e.onValueChange?.(i)}),o=a===void 0?[]:Array.isArray(a)?a:[a];return(0,ga.jsxs)("fieldset",{className:ve("sl-collection",e.className),disabled:e.disabled,"aria-label":e.label,children:[e.connected&&(0,ga.jsx)(ft,{one:!n,at:JSON.stringify([a,e.options.map(i=>i.value)])}),e.options.map(({value:i,label:r,disabled:s})=>(0,ga.jsxs)("label",{"data-fuse":o.includes(i),children:[(0,ga.jsx)("input",{className:"sl-vh",type:n?"checkbox":"radio",name:e.name??t,value:i,disabled:s,checked:o.includes(i),onChange:u=>l(n?u.target.checked?[...o,i]:o.filter(c=>c!==i):i)}),r]},i))]})}function _r(e){return(0,ga.jsx)(Cu,{...e,connected:!0})}P();var pi=_(Re(),1);var ye=_(Y(),1);function Md({left:e,right:t,position:n}){let a=Number.isFinite(n)?ke(n,0,100):50;return(0,ye.jsxs)("div",{className:"sl-wipe",inert:!0,children:[(0,ye.jsx)("div",{children:t}),(0,ye.jsx)("div",{style:{clipPath:`inset(0 ${100-a}% 0 0)`},children:e})]})}function Nh({label:e,before:t,after:n,beforeLabel:a="Before",afterLabel:l="After",value:o,defaultValue:i=50,onValueChange:r,disabled:s}){let[u,c]=le(o,i,r),p=Number.isFinite(u)?ke(Math.round(u),0,100):50;return(0,ye.jsxs)("figure",{className:"sl-proof",children:[(0,ye.jsxs)("div",{className:"sl-proof-frame",children:[(0,ye.jsx)(Md,{position:p,left:t,right:n}),(0,ye.jsx)("div",{"aria-hidden":!0,className:"sl-divider",style:{left:p+"%"},children:(0,ye.jsx)("b",{style:{transform:`translateX(${17-p*.34}px)`},children:"\u2039 \u203A"})}),(0,ye.jsx)("input",{type:"range",dir:"ltr","aria-label":e,"aria-valuetext":`${a} ${p}%, ${l} ${100-p}%`,value:p,disabled:s,onChange:f=>c(f.target.valueAsNumber)})]}),(0,ye.jsxs)("figcaption",{dir:"ltr",children:[(0,ye.jsx)("bdi",{children:a}),(0,ye.jsxs)("span",{children:[p,"% / ",100-p,"%"]}),(0,ye.jsx)("bdi",{children:l})]})]})}function Rd(e){let[t,n]=(0,pi.useState)({saved:e,draft:e}),a=!Object.is(t.draft,t.saved);return{previous:t.previous,saved:t.saved,draft:t.draft,dirty:a,canUndo:!!t.previous&&!a,edit:l=>n(o=>({...o,draft:l})),discard:()=>n(l=>({...l,draft:l.saved})),commit:()=>n(l=>Object.is(l.draft,l.saved)?l:{saved:l.draft,draft:l.draft,previous:{value:l.saved}}),undo:()=>n(l=>l.previous&&Object.is(l.draft,l.saved)?{saved:l.previous.value,draft:l.previous.value}:l)}}function kh({label:e,initialValue:t,onCommit:n,disabled:a}){let l=(0,pi.useId)(),o=Rd(t),i=(0,pi.useRef)(null),r=()=>{!o.dirty||a||(o.commit(),n?.(o.draft),i.current?.focus())};return(0,ye.jsxs)("div",{className:"sl-revision",children:[(0,ye.jsx)("label",{htmlFor:l,children:e}),(0,ye.jsx)(Ce,{id:l,ref:i,value:o.draft,disabled:a,"aria-describedby":l+"-state",onChange:s=>o.edit(s.target.value),onKeyDown:s=>{s.nativeEvent.isComposing||(s.key==="Enter"&&(s.preventDefault(),r()),s.key==="Escape"&&o.dirty&&(s.preventDefault(),s.stopPropagation(),o.discard()))}}),(0,ye.jsxs)("div",{className:"sl-revision-foot",children:[(0,ye.jsx)("span",{id:l+"-state",role:"status",children:o.dirty?(0,ye.jsxs)(ye.Fragment,{children:["Was ",(0,ye.jsx)("del",{children:o.saved||"Empty"})]}):o.canUndo?"Applied":"Edit to compare"}),o.dirty?(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsx)(X,{disabled:a,tone:"quiet",onClick:()=>{o.discard(),i.current?.focus()},children:"Discard"}),(0,ye.jsx)(X,{disabled:a,tone:"act",onClick:r,children:"Apply"})]}):o.canUndo&&(0,ye.jsx)(X,{tone:"quiet",disabled:a,onClick:()=>{o.undo(),n?.(o.previous.value),i.current?.focus()},children:"Undo"})]})]})}function s1(e){let t=e.reduce((n,a)=>n+a.amount,0);if(!Number.isSafeInteger(t)||e.some(n=>n.amount<0||!Number.isInteger(n.amount))||new Set(e.map(n=>n.id)).size!==e.length)throw new RangeError("Allocation needs unique IDs and non-negative integer shares with a safe total.");return t}function Ur(e,t,n){s1(e);let a=e.find(f=>f.id===t),l=e.filter(f=>f.id!==t&&!f.locked);if(!a||a.locked||!l.length||!Number.isFinite(n))return[...e];let o=l.reduce((f,d)=>f+d.amount,0),i=ke(Math.round(n),0,o+a.amount),r=o+a.amount-i,s=BigInt(o||l.length),u=l.map(f=>{let d=BigInt(r)*BigInt(o?f.amount:1);return{item:f,amount:Number(d/s),fraction:Number(d%s)}}).sort((f,d)=>d.fraction-f.fraction),c=r-u.reduce((f,d)=>f+d.amount,0),p=new Map(u.map((f,d)=>[f.item.id,f.amount+ +(d<c)]));return p.set(t,i),e.map(f=>p.has(f.id)?{...f,amount:p.get(f.id)}:f)}function Mh({label:e,value:t,defaultValue:n=[],onValueChange:a,disabled:l}){let[o,i]=le(t,n,a),r=(0,pi.useRef)(null),s=()=>{r.current=null},u=s1(o),c=o.filter(f=>!f.locked),p=c.reduce((f,d)=>f+d.amount,0);return(0,ye.jsxs)("fieldset",{className:"sl-allocation",disabled:l,children:[(0,ye.jsxs)("legend",{children:[e," \xB7 ",u]}),(0,ye.jsx)("div",{className:"sl-allocation-bar","aria-hidden":!0,children:o.map((f,d)=>(0,ye.jsx)("span",{style:{flex:f.amount,opacity:1-d%4*.22}},f.id))}),o.map(f=>(0,ye.jsxs)("div",{children:[(0,ye.jsxs)("label",{children:[(0,ye.jsx)("span",{children:f.label}),(0,ye.jsx)("input",{type:"range",min:0,max:f.locked?f.amount:p,value:f.amount,disabled:f.locked||c.length<2||!p,onPointerDown:()=>{r.current=o},onPointerUp:s,onPointerCancel:s,onLostPointerCapture:s,onBlur:s,onKeyDown:s,onChange:d=>i(Ur(r.current??o,f.id,d.target.valueAsNumber))})]}),(0,ye.jsx)("span",{children:f.amount}),(0,ye.jsx)(X,{tone:"quiet","aria-label":"Lock "+f.label,"aria-pressed":!!f.locked,onClick:()=>{s(),i(o.map(d=>d.id===f.id?{...d,locked:!d.locked}:d))},children:f.locked?"Locked":"Lock"})]},f.id))]})}P();var Ht=_(Re(),1);var Ke=_(Y(),1);function Rh(e,t,n,a){return e.map((l,o)=>{let i=l.filter(r=>r!==t);return o===n&&i.splice(Math.max(0,Math.min(a,i.length)),0,t),i})}var xu=(e,t)=>{let n=e.findIndex(a=>a.includes(t));return{list:n,index:n<0?-1:e[n].indexOf(t)}};function wu({lists:e,onMove:t,name:n,place:a=(l,o,i)=>`position ${o+1} of ${i}`}){let l=(0,Ht.useRef)(null),[o,i]=(0,Ht.useState)(null),[r,s]=(0,Ht.useState)(""),u=o?.lists??e,c=(0,Ht.useRef)({held:o,lists:e,onMove:t}),p=(0,Ht.useRef)(null),f=(0,Ht.useRef)(new Map),d=(0,Ht.useRef)(null),g=u.map(C=>C.join("\0")).join(""),x=()=>[...l.current?.querySelectorAll("[data-carry]")??[]],w=()=>{f.current=new Map(x().map(C=>[C.dataset.carry,C.getBoundingClientRect()]))},h=C=>{w(),c.current.held=C,i(C)};ee(()=>{c.current={held:o,lists:e,onMove:t}}),ee(()=>{let C=f.current;if(C.size&&!Bt())for(let O of x()){let R=C.get(O.dataset.carry);if(!R||O.dataset.held==="pointer")continue;for(let N of O.getAnimations())N.id==="carry"&&N.cancel();let M=O.getBoundingClientRect();Math.abs(R.x-M.x)+Math.abs(R.y-M.y)<1||O.animate([{transform:`translate(${R.x-M.x}px, ${R.y-M.y}px)`},{transform:"none"}],{id:"carry",duration:260,easing:xr})}if(f.current=new Map,d.current){let O=d.current;d.current=null,l.current?.querySelector(`[data-carry-handle="${CSS.escape(O)}"]`)?.focus({preventScroll:!1})}},[g,o?.id]),(0,Ht.useEffect)(()=>()=>p.current?.(),[]);let v=C=>{let O=c.current.held;if(!O)return;let{lists:R,onMove:M}=c.current,N=C&&O.lists.some((b,k)=>b.join("\0")!==R[k]?.join("\0")),T=xu(C?O.lists:R,O.id);s(`${n(O.id)} ${C?"put down":"put back"}, ${a(T.list,T.index,(C?O.lists:R)[T.list]?.length??0)}.`),h(null),N&&M(O.lists,O.id)},S=(C,O)=>{if(O.button!==0||!O.isPrimary||c.current.held)return;let R=O.target.closest("[data-carry]");if(!R)return;let M=O.clientX,N=O.clientY,T=O.pointerId,b=null,k=R.getBoundingClientRect(),B=M,D=N,A=0,V=()=>{k=R.getBoundingClientRect(),b=R.cloneNode(!0),b.removeAttribute("data-carry"),b.querySelectorAll("[id]").forEach(xe=>xe.removeAttribute("id")),b.setAttribute("aria-hidden","true"),b.setAttribute("popover","manual"),b.inert=!0,b.classList.add("sl-carried"),Object.assign(b.style,{width:k.width+"px",height:k.height+"px"}),l.current.append(b),b.showPopover?.(),h({id:C,lists:c.current.lists.map(xe=>[...xe]),by:"pointer"})},I=()=>{A=0;let xe=c.current.held;if(!xe||!b)return;let Vt=k.x+B-M,jt=k.y+D-N;b.style.transform=`translate(${Vt}px, ${jt}px) rotate(${Math.max(-2,Math.min(2,(B-M)/60))}deg)`;let lt=[...l.current.querySelectorAll("[data-carry-list]")],Nn=-1,F=1/0;lt.forEach((Ge,hn)=>{let xt=Ge.getBoundingClientRect(),Bu=Math.hypot(Math.max(xt.left-B,0,B-xt.right),Math.max(xt.top-D,0,D-xt.bottom)/4);Bu<F&&(F=Bu,Nn=hn)});let ie=lt[Nn];if(!ie)return;let Le=Number(ie.dataset.carryList),Ft=ie.getBoundingClientRect().top-ie.scrollTop,Tt=parseFloat(getComputedStyle(ie).rowGap)||0,Xe=0,Bl=0;for(let Ge of ie.querySelectorAll(":scope > [data-carry]")){if(Ge.dataset.carry===C){Xe=Ge.offsetHeight+Tt;continue}jt>Ft+Ge.offsetTop-Xe+Ge.offsetHeight/2&&Bl++}let U=xu(xe.lists,C);(U.list!==Le||U.index!==Bl)&&h({...xe,lists:Rh(xe.lists,C,Le,Bl)});let de=ie.getBoundingClientRect(),ae=D<de.top+28?-8:D>de.bottom-28?8:0;if(ae&&ie.scrollHeight>ie.clientHeight){let Ge=ie.scrollTop;ie.scrollTop+=ae,ie.scrollTop!==Ge&&fe()}},fe=()=>{A||=requestAnimationFrame(I)},ct=xe=>{if(xe.pointerId===T){if(B=xe.clientX,D=xe.clientY,!b){if(Math.hypot(B-M,D-N)<4)return;V()}fe()}},Se=xe=>{if(p.current=null,cancelAnimationFrame(A),removeEventListener("pointermove",ct),removeEventListener("pointerup",En),removeEventListener("pointercancel",at),removeEventListener("keydown",ea,!0),!b)return;let Vt=b;v(xe),requestAnimationFrame(()=>{let jt=l.current?.querySelector(`[data-carry="${CSS.escape(C)}"]`)?.getBoundingClientRect();if(!jt||Bt())return Vt.remove();let lt=Vt.animate([{},{transform:`translate(${jt.x}px, ${jt.y}px)`,boxShadow:"none"}],{duration:160,easing:"ease-out"});lt.onfinish=lt.oncancel=()=>Vt.remove()})},En=xe=>xe.pointerId===T&&Se(!0),at=xe=>xe.pointerId===T&&Se(!1),ea=xe=>{xe.key==="Escape"&&(xe.preventDefault(),xe.stopPropagation(),Se(!1))};addEventListener("pointermove",ct),addEventListener("pointerup",En),addEventListener("pointercancel",at),addEventListener("keydown",ea,!0),p.current=()=>{Se(!1),b?.remove()}},y=(C,O)=>{if(O.target!==O.currentTarget)return;let R=c.current.held;if(!R){if(O.key!==" "&&O.key!=="Enter")return;O.preventDefault();let T=xu(c.current.lists,C);h({id:C,lists:c.current.lists.map(b=>[...b]),by:"keys"}),s(`${n(C)} picked up, ${a(T.list,T.index,e[T.list]?.length??0)}. Arrow keys move it, Space puts it down, Escape puts it back.`);return}if(R.by!=="keys")return;if(O.key==="Tab")return v(!0);let M=getComputedStyle(O.currentTarget).direction==="rtl"?-1:1,N={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-M,0],ArrowRight:[M,0]}[O.key];if(N){O.preventDefault();let T=xu(R.lists,C),b=Math.max(0,Math.min(R.lists.length-1,T.list+N[0])),k=Rh(R.lists,C,b,Math.max(0,T.index+N[1])),B=xu(k,C);if(B.list===T.list&&B.index===T.index)return;d.current=C,h({...R,lists:k}),s(`${n(C)}, ${a(B.list,B.index,k[B.list].length)}.`)}else(O.key===" "||O.key==="Enter"||O.key==="Escape")&&(O.preventDefault(),O.stopPropagation(),d.current=C,v(O.key!=="Escape"))};return{root:l,lists:u,held:o?.id,list:C=>({"data-carry-list":C}),item:C=>({"data-carry":C,"data-held":o?.id===C?o.by:void 0}),handle:C=>({"data-carry-handle":C,"aria-pressed":o?.id===C,onPointerDown:O=>S(C,O),onKeyDown:O=>y(C,O)}),status:(0,Ke.jsx)("div",{className:"sl-vh",role:"status",children:r})}}function Ah({label:e,items:t,value:n,defaultValue:a,onValueChange:l,numbered:o}){let[i,r]=le(n,a??t.map(p=>p.id),l),s=new Map(t.map(p=>[p.id,p])),u=[...i.filter(p=>s.has(p)),...t.map(p=>p.id).filter(p=>!i.includes(p))],c=wu({lists:[u],onMove:([p])=>r(p),name:p=>s.get(p)?.label??p});return(0,Ke.jsxs)("div",{ref:c.root,className:"sl-arrange",children:[(0,Ke.jsx)("ol",{"aria-label":e,...c.list(0),children:c.lists[0].map((p,f)=>{let d=s.get(p);return(0,Ke.jsxs)("li",{...c.item(p),children:[(0,Ke.jsx)("button",{type:"button",className:"sl-grip","aria-label":`Move ${d.label}`,...c.handle(p),children:(0,Ke.jsx)(ch,{size:16})}),o&&(0,Ke.jsx)("b",{"aria-hidden":!0,children:f+1}),(0,Ke.jsx)("div",{children:d.content??d.label}),d.end]},p)})}),c.status]})}function Oh({label:e,columns:t,onColumnsChange:n,card:a,name:l,onOpen:o,add:i}){let r=wu({lists:t.map(c=>c.items),onMove:(c,p)=>n(t.map((f,d)=>({...f,items:c[d]})),p),name:l,place:(c,p,f)=>`${t[c]?.label}, ${p+1} of ${f}`}),s=(0,Ht.useRef)(!1),u=(0,Ht.useId)();return(0,Ke.jsxs)("div",{ref:r.root,className:"sl-board",role:"group","aria-label":e,children:[t.map((c,p)=>(0,Ke.jsxs)("section",{"data-color":c.color,"aria-labelledby":u+p,children:[(0,Ke.jsxs)("header",{children:[(0,Ke.jsx)("h3",{id:u+p,children:(0,Ke.jsx)(on,{color:c.color??"gray",dot:!0,children:c.label})}),(0,Ke.jsx)("span",{children:r.lists[p].length})]}),(0,Ke.jsx)("ul",{...r.list(p),children:r.lists[p].map(f=>{let d=r.handle(f);return(0,Ke.jsx)("li",{...r.item(f),children:(0,Ke.jsx)("div",{role:"button",tabIndex:0,"aria-label":l(f),"aria-roledescription":"card",...d,"aria-pressed":void 0,onPointerDown:g=>{g.target.closest("a, button, input")||(s.current=!1,d.onPointerDown(g))},onPointerMove:()=>{r.held&&(s.current=!0)},onClick:()=>{!s.current&&!r.held&&o?.(f)},onKeyDown:g=>{g.key==="Enter"&&!r.held&&o&&g.target===g.currentTarget?(g.preventDefault(),o(f)):d.onKeyDown(g)},children:a(f)})},f)})}),i&&(0,Ke.jsxs)("button",{type:"button",className:"sl-board-add",onClick:()=>i.run(c.id),children:["+ ",i.label]})]},c.id)),r.status]})}function Dh({label:e,items:t,value:n,defaultValue:a,onValueChange:l,open:o,defaultOpen:i=[],onOpenChange:r}){let[s,u]=le(n,a,l),[c,p]=le(o,i,r),[f,d]=(0,Ht.useState)(),g=(0,Ht.useRef)(null),x=[],w=(R,M,N)=>R.forEach((T,b)=>{x.push({item:T,depth:M,up:N,n:b+1,of:R.length}),T.children?.length&&c.includes(T.id)&&w(T.children,M+1,T.id)});w(t,0);let h=R=>R!==void 0&&x.some(M=>M.item.id===R),v=h(f)?f:h(s)?s:x[0]?.item.id,S=(0,Ht.useCallback)(R=>{R!==void 0&&(d(R),g.current?.querySelector(`[data-id="${CSS.escape(R)}"]`)?.focus())},[]),y=(0,Ht.useRef)({text:"",at:0}),C=(R,M=!c.includes(R))=>p(M?[...new Set([...c,R])]:c.filter(N=>N!==R)),O=(R,M)=>{if(R.target!==R.currentTarget||R.metaKey||R.ctrlKey||R.altKey)return;let N=x.indexOf(M),{id:T,children:b}=M.item,k=!!b?.length,B=c.includes(T),A=getComputedStyle(R.currentTarget).direction==="rtl"?{ArrowLeft:"ArrowRight",ArrowRight:"ArrowLeft"}[R.key]??R.key:R.key;if(A==="ArrowDown")S(x[N+1]?.item.id);else if(A==="ArrowUp")S(x[N-1]?.item.id);else if(A==="Home")S(x[0]?.item.id);else if(A==="End")S(x.at(-1)?.item.id);else if(A==="ArrowRight"&&k)B?S(x[N+1]?.item.id):C(T,!0);else if(A==="ArrowLeft")k&&B?C(T,!1):S(M.up);else if(A==="Enter"||A===" ")u(T);else if(A.length===1&&/\S/.test(A)){let V=y.current;V.text=R.timeStamp-V.at<600?V.text+A:A,V.at=R.timeStamp;let I=V.text.length>1?N:N+1;S([...x.slice(I),...x.slice(0,I)].find(fe=>fe.item.label.toLowerCase().startsWith(V.text.toLowerCase()))?.item.id)}else return;R.preventDefault(),R.stopPropagation()};return(0,Ke.jsx)("div",{ref:g,className:"sl-tree",role:"tree","aria-label":e,children:x.map(R=>{let{id:M,label:N,icon:T,children:b,actions:k}=R.item,B=!!b?.length,D=c.includes(M);return(0,Ke.jsxs)("div",{role:"treeitem","data-id":M,className:ve("sl-tree-row",B&&"sl-tree-parent"),"aria-level":R.depth+1,"aria-posinset":R.n,"aria-setsize":R.of,"aria-expanded":B?D:void 0,"aria-selected":s===M,tabIndex:v===M?0:-1,style:{"--depth":R.depth},onKeyDown:A=>O(A,R),onFocus:A=>A.target===A.currentTarget&&d(M),onClick:A=>{A.target.closest("button, a")||u(M)},children:[(0,Ke.jsxs)("i",{onClick:A=>{B&&(A.stopPropagation(),C(M))},children:[T&&(0,Ke.jsx)("span",{children:T}),(B||!T)&&(0,Ke.jsx)(cn,{size:14})]}),(0,Ke.jsx)("span",{children:N}),k&&(0,Ke.jsx)("div",{children:k})]},M)})})}P();var pt=_(Re(),1);var J=_(Y(),1),u1=(0,pt.createContext)(null),c1=e=>{let t=(0,pt.use)(u1);if(!t)throw new Error(`Slat: put <${e}> inside a <Foresight>.`);return t};function Bh({children:e}){let t=(0,pt.useRef)(new Map),[n,a]=(0,pt.useState)(null),l=(0,pt.useCallback)((r,s)=>{s?t.current.set(r,s):t.current.delete(r)},[]),o=(0,pt.useMemo)(()=>({changes:n,look:a,know:l}),[n,l]),i=Object.entries(n??{}).flatMap(([r,s])=>{let u=t.current.get(r);return u&&s?[`${u.label}: ${u.say(u.value)} becomes ${u.say(u.value+s)}`]:[]});return(0,J.jsxs)(u1,{value:o,children:[e,(0,J.jsx)("span",{className:"sl-vh",role:"status",children:i.join(". ")})]})}function Ad({id:e,label:t,value:n,format:a=o=>o.toLocaleString(),good:l}){let{changes:o,know:i}=c1("Outcome"),r=(0,pt.useRef)(a);ee(()=>{r.current=a}),ee(()=>(i(e,{label:t,value:n,say:u=>r.current(u)}),()=>i(e,null)),[e,t,n,i]);let s=o?.[e]??0;return(0,J.jsxs)("div",{className:"sl-outcome","data-ahead":!!s,"data-tone":s&&l?(s>0?"up":"down")===l?"good":"bad":void 0,children:[(0,J.jsx)("span",{children:t}),(0,J.jsxs)("strong",{children:[(0,J.jsx)("span",{children:a(n)}),s!==0&&(0,J.jsx)("b",{"aria-hidden":!0,children:a(n+s)},s)]})]})}function Od({changes:e,children:t}){let{look:n}=c1("Preview"),a=(0,pt.useRef)(!1),l=i=>{a.current=i,n(i?e:null)},o=JSON.stringify(e);return ee(()=>{a.current&&n(e)},[o]),ee(()=>()=>{a.current&&n(null)},[n]),(0,J.jsx)("span",{className:"sl-preview",onPointerEnter:i=>i.pointerType==="mouse"&&l(!0),onPointerLeave:()=>l(!1),onPointerDown:i=>i.pointerType!=="mouse"&&l(!0),onPointerCancel:()=>l(!1),onFocus:i=>i.target.matches(":focus-visible")&&l(!0),onBlur:()=>l(!1),onClick:()=>l(!1),children:t})}function d1(e,t,n,a,l){let o=ke(n,a,l);if(t==="low")return{...e,low:Math.min(o,e.likely)};if(t==="high")return{...e,high:Math.max(o,e.likely)};let i=o-e.likely;return{low:ke(e.low+i,a,o),likely:o,high:ke(e.high+i,o,l)}}function zh({label:e,value:t,defaultValue:n,onValueChange:a,min:l=0,max:o=100,step:i=1,format:r=u=>u.toLocaleString(),disabled:s}){let u=l+Math.round((o-l)/2/i)*i,[c,p]=le(t,n??{low:u,likely:u,high:u},a),f=(0,pt.useRef)(null),d=(0,pt.useRef)(null),g=R=>(R-l)/(o-l||1)*100,x=R=>Number((l+Math.round((R-l)/i)*i).toFixed(6)),w=R=>{let M=f.current.getBoundingClientRect(),N=(R.clientX-M.left)/M.width;return l+(getComputedStyle(f.current).direction==="rtl"?1-N:N)*(o-l)},h=(R,M)=>{let N=d1(c,R,x(M),l,o);(N.low!==c.low||N.likely!==c.likely||N.high!==c.high)&&p(N)},v=[["low","at least",l,c.likely],["likely","most likely",l,o],["high","at most",c.likely,o]],S=g(c.low),y=g(c.likely),C=g(c.high),O=(c.high-c.low)/(o-l||1);return(0,J.jsxs)("div",{className:"sl-estimate",role:"group","aria-label":e,"data-disabled":s||void 0,children:[(0,J.jsxs)("header",{children:[(0,J.jsx)("span",{children:e}),(0,J.jsx)("strong",{children:r(c.likely)})]}),(0,J.jsxs)("div",{ref:f,className:"sl-estimate-track",onPointerDown:R=>{if(s||R.button)return;let M=w(R),N=R.target.closest("[data-part]")?.dataset.part,T=N??(M<c.low?"low":M>c.high?"high":"likely");d.current={part:T,off:N||T==="likely"?M-c[T]:0},R.currentTarget.setPointerCapture(R.pointerId),R.preventDefault(),R.currentTarget.querySelector(`[data-part="${T}"]`)?.focus({preventScroll:!0}),!N&&T!=="likely"&&h(T,M)},onPointerMove:R=>!s&&d.current&&h(d.current.part,w(R)-d.current.off),onPointerUp:()=>d.current=null,onPointerCancel:()=>d.current=null,children:[(0,J.jsx)("svg",{viewBox:"0 0 100 40",preserveAspectRatio:"none","aria-hidden":!0,children:(0,J.jsx)("path",{d:`M${S} 40 C${S+(y-S)*.55} 40 ${y-(y-S)*.35} 3 ${y} 3 C${y+(C-y)*.35} 3 ${C-(C-y)*.55} 40 ${C} 40Z`})}),(0,J.jsx)("i",{}),(0,J.jsx)("i",{style:{insetInlineStart:S+"%",width:C-S+"%"}}),v.map(([R,M,N,T])=>(0,J.jsx)("div",{role:"slider","data-part":R,tabIndex:s?-1:0,"aria-label":`${e}, ${M}`,"aria-valuemin":N,"aria-valuemax":T,"aria-valuenow":c[R],"aria-valuetext":r(c[R]),"aria-disabled":s||void 0,style:{insetInlineStart:g(c[R])+"%"},onKeyDown:b=>{if(s)return;let k=getComputedStyle(b.currentTarget).direction==="rtl"?-1:1,B={ArrowRight:i*k,ArrowLeft:-i*k,ArrowUp:i,ArrowDown:-i,PageUp:i*10,PageDown:-i*10,Home:-1/0,End:1/0}[b.key];B!==void 0&&(b.preventDefault(),h(R,ke(c[R]+B,l,o)))}},R))]}),(0,J.jsxs)("footer",{children:[(0,J.jsx)("span",{children:c.low===c.high?"Exactly that":`${r(c.low)} to ${r(c.high)}`}),(0,J.jsx)("span",{children:O<.12?"Confident":O<.38?"Fairly sure":"Rough guess"})]})]})}function f1(e,t,n){let a=[e,t,n].map(s=>Math.max(s,0)),l=a[0]+a[1]+a[2];if(!l)return[34,33,33];let o=a.map(s=>s/l*100),i=o.map(Math.floor),r=[0,1,2].sort((s,u)=>o[u]-i[u]-(o[s]-i[s]));for(let s=0,u=100-i[0]-i[1]-i[2];s<u;s++)i[r[s]]++;return[i[0],i[1],i[2]]}var Un=86.6;function Hh({label:e,names:t,value:n,defaultValue:a=[34,33,33],onValueChange:l,disabled:o}){let[i,r]=le(n,a,l),s=(0,pt.useRef)(null),[u,c,p]=i.map(w=>w/100),f=u*50+p*100,d=(c+p)*Un,g=w=>{let h=s.current.getBoundingClientRect(),v=(w.clientX-h.left)/h.width*116-8,S=(w.clientY-h.top)/h.height*(Un+16)-8,y=[[50,0],[0,Un],[100,Un]],C=1-S/Un,O=(v-C*50)/100,R=[C,1-C-O,O];if(R.some(N=>N<0)){let N=1/0;for(let[T,b]of[[0,1],[1,2],[2,0]]){let[k,B]=[y[T],y[b]],D=B[0]-k[0],A=B[1]-k[1],V=ke(((v-k[0])*D+(S-k[1])*A)/(D*D+A*A),0,1),I=Math.hypot(k[0]+D*V-v,k[1]+A*V-S);I<N&&(N=I,R=[0,0,0],R[T]=1-V,R[b]=V)}}let M=f1(R[0],R[1],R[2]);M.some((N,T)=>N!==i[T])&&r(M)},x=(w,h)=>{let v=Ur(i.map((S,y)=>({id:String(y),label:t[y],amount:S})),String(w),h);r([v[0].amount,v[1].amount,v[2].amount])};return(0,J.jsxs)("fieldset",{className:"sl-tradeoff",disabled:o,children:[(0,J.jsx)("legend",{children:e}),(0,J.jsxs)("svg",{ref:s,viewBox:`-8 -8 116 ${Un+16}`,"aria-hidden":!0,onPointerDown:w=>{o||w.button||(w.currentTarget.setPointerCapture(w.pointerId),g(w))},onPointerMove:w=>!o&&w.currentTarget.hasPointerCapture(w.pointerId)&&g(w),children:[(0,J.jsx)("path",{className:"sl-tradeoff-pad",d:`M50 0 0 ${Un}H100Z`}),(0,J.jsx)("path",{className:"sl-tradeoff-grid",d:`M50 0 50 ${Un}M0 ${Un} 75 ${Un/2}M100 ${Un} 25 ${Un/2}`}),[[50,0],[0,Un],[100,Un]].map(([w,h],v)=>(0,J.jsx)("path",{className:"sl-tradeoff-pull",d:`M${w} ${h} ${f} ${d}`,style:{opacity:.16+i[v]/120}},v)),(0,J.jsx)("circle",{cx:f,cy:d,r:"4.6"})]}),(0,J.jsx)("div",{children:t.map((w,h)=>(0,J.jsxs)("label",{style:{"--v":i[h]+"%"},children:[(0,J.jsx)("span",{children:w}),(0,J.jsxs)("span",{"aria-hidden":!0,children:[i[h],"%"]}),(0,J.jsx)("input",{type:"range",min:0,max:100,value:i[h],"aria-label":w,"aria-valuetext":i[h]+" percent",onChange:v=>x(h,v.target.valueAsNumber)})]},w))})]})}function Vh({label:e,depths:t,value:n,defaultValue:a=0,onValueChange:l}){let[o,i]=le(n,a,l),r=ke(o,0,Math.max(t.length-1,0)),s=(0,pt.useId)(),u=(0,pt.useRef)(null),c=(0,pt.useRef)(0),p=t[r]?.text??"";ee(()=>{let d=u.current,g=d.offsetHeight,x=c.current;if(c.current=g,!x||x===g||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let w=d.animate([{height:x+"px"},{height:g+"px"}],{duration:240,easing:"cubic-bezier(.3,.7,.2,1)"});return()=>w.cancel()},[r]);let f=d=>{let g=Math.round(d.trim().split(/\s+/).length/230*60);return g<60?`${Math.max(5,Math.ceil(g/5)*5)} sec`:`${Math.round(g/60)} min`};return(0,J.jsxs)("section",{className:"sl-gist","aria-label":e,children:[(0,J.jsx)("div",{role:"radiogroup","aria-label":`${e}, length`,children:t.map((d,g)=>(0,J.jsxs)("label",{"data-past":g<=r,children:[(0,J.jsx)("input",{type:"radio",name:s,checked:g===r,onChange:()=>i(g)}),(0,J.jsx)("i",{"aria-hidden":!0}),(0,J.jsx)("span",{children:d.label}),(0,J.jsx)("small",{children:f(d.text)})]},d.label))}),(0,J.jsx)("div",{ref:u,className:"sl-gist-body","aria-live":"polite",children:(0,J.jsx)("div",{className:"sl-swap",children:p.split(/\n\s*\n/).map((d,g)=>(0,J.jsx)("p",{children:d},g))},r)})]})}function Lh({label:e,moments:t,children:n,onRestore:a}){let l=t.length-1,[o,i]=(0,pt.useState)(null),r=(0,pt.useRef)(null),s=o===null?l:t.findIndex(g=>g.id===o),u=s<0?l:s,c=t[u];if(!c)return null;let p=u===l,f=g=>i(g>=l?null:t[g].id);return(0,J.jsxs)("section",{className:"sl-rewind","aria-label":e,"data-live":p,onKeyDown:g=>{g.key==="Escape"&&!p&&(g.preventDefault(),g.stopPropagation(),i(null))},children:[(0,J.jsx)("div",{className:"sl-rewind-view",children:n(c.value,c)}),(0,J.jsxs)("div",{className:"sl-rewind-bar",style:{"--at":l?u/l:1},children:[(0,J.jsxs)("div",{"aria-hidden":!0,children:[t.map((g,x)=>(0,J.jsx)("i",{"data-past":x<=u,style:{"--i":l?x/l:1}},g.id)),(0,J.jsx)("b",{})]}),(0,J.jsx)("input",{ref:r,type:"range",min:0,max:l,value:u,disabled:!l,"aria-label":`${e}, history`,"aria-valuetext":[p?"Now":c.when,c.who,c.note].filter(Boolean).join(", "),onChange:g=>f(g.target.valueAsNumber)})]}),(0,J.jsxs)("footer",{children:[(0,J.jsx)(dh,{size:16}),(0,J.jsxs)("p",{children:[(0,J.jsx)("strong",{children:p?"Now":c.when}),(0,J.jsx)("span",{children:[c.who,c.note].filter(Boolean).join(" \xB7 ")})]}),!p&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(X,{tone:"quiet",onClick:()=>{i(null),r.current?.focus()},children:"Back to now"}),(0,J.jsx)(X,{tone:"act",onClick:()=>{a(c),i(null),r.current?.focus()},children:"Restore"})]})]})]})}P();P();var mn={Select:{module:"choice",description:"One of a few, all in view. Slide across it.",category:"Choose",keywords:"segmented control choose one of three options single choice switch between visible choices",primitives:["Fuse"],usage:"Use two to six short, visible choices. Switch to Picker when labels take too much space."},Picker:{module:"choice",description:"The classic select. The list stays joined to its field.",category:"Choose",keywords:"dropdown list choose one option collapsed select",primitives:["Joined"],usage:"Keep a single selection compact. Use Combobox when people need to filter the list."},"Multi Select":{module:"choice",description:"Any of a few. Press and sweep for several.",category:"Choose",keywords:"choose several options checkbox pills",primitives:["Fuse"],usage:"Show a few independent choices together. Use Multi Combobox for long lists."},Combobox:{module:"choice",description:"Type to narrow 10,000 names.",category:"Choose",keywords:"autocomplete typeahead search thousands of customers searchable dropdown",primitives:["Joined"],usage:"Let someone find one item by typing a name or identifier."},"Multi Combobox":{module:"choice",description:"Pick many from thousands, kept as tags.",category:"Choose",keywords:"autocomplete multiselect tags chips search many customers",primitives:["Joined","useGlide"],usage:"Use a searchable list when people need to collect several items and review their tags."},Checkbox:{module:"choice",description:"The tick draws itself. Mixed state too.",category:"Choose",keywords:"tick consent agree mixed boolean",primitives:[],usage:"Ask for consent or include an optional extra before submission."},"Radio Group":{module:"choice",description:"One of several, with explanations.",category:"Choose",keywords:"choose one of three options radio buttons single choice with explanations",primitives:["Fuse"],usage:"Show mutually exclusive choices with a hint explaining each trade-off."},Switch:{module:"choice",description:"The thumb slides over and draws a tick.",category:"Choose",keywords:"toggle setting enable disable boolean",primitives:[],usage:"Apply a binary setting immediately, such as enabling notifications."},Toggle:{module:"action",description:"A button that stays down.",category:"Choose",keywords:"",primitives:[],usage:"Keep one tool active until it is pressed again."},"Toggle Group":{module:"choice",description:"Several can be on.",category:"Choose",keywords:"segmented buttons multiple",primitives:["Fuse"],usage:"Group independent toolbar states, such as bold and italic."},"Native Select":{module:"choice",description:"The system picker in a matching field.",category:"Choose",keywords:"dropdown system options",primitives:[],usage:"Use the platform picker when familiar mobile behavior matters more than custom rows."},Form:{module:"form",description:"Answers take color and join. Mistakes stand apart.",category:"Fill in",keywords:"validation submit errors",primitives:["Fuse","Reveal"],usage:"Guide people through several validated answers with a shared submit action."},Sentence:{module:"sentence",description:"A form you read. Color runs through the words as you answer.",category:"Fill in",keywords:"collect information conversationally inline natural language form",primitives:["Fuse","Joined"],usage:"Collect a few values in the context of a readable request."},Field:{module:"text",description:"Name, field and note, wired up for screen readers.",category:"Fill in",keywords:"validation label hint error",primitives:[],usage:"Wrap a control to associate its label, help and validation message."},Input:{module:"text",description:"Clears itself and shows a hidden password.",category:"Fill in",keywords:"textbox password email",primitives:[],usage:"Collect a single line of text, email or password."},"Input Group":{module:"text",description:"An icon, unit or button inside the field.",category:"Fill in",keywords:"",primitives:[],usage:"Show a fixed unit or an adjacent action within a text control."},Textarea:{module:"text",description:"Grows with the text.",category:"Fill in",keywords:"multiline comment",primitives:[],usage:"Collect notes that may wrap onto several lines."},"Input OTP":{module:"text",description:"One-time codes, one real field.",category:"Fill in",keywords:"verification pin one time password code",primitives:[],usage:"Collect a short verification code while preserving paste and autofill."},Label:{module:"text",description:"A name for a control.",category:"Fill in",keywords:"",primitives:[],usage:"Associate standalone label text with an input by matching htmlFor and id."},Slider:{module:"number",description:"The value rises out of the thumb while you drag.",category:"Fill in",keywords:"range number drag",primitives:[],usage:"Adjust a bounded quantity visually. Enable typed input when precision matters."},Tape:{module:"number",description:"A dial you flick, for long ranges on touch screens.",category:"Fill in",keywords:"select a large number on mobile wheel dial",primitives:[],usage:"Navigate a wide numeric range with touch gestures."},"Date Picker":{module:"date",description:"Type a date, or open the calendar.",category:"Fill in",keywords:"calendar date input",primitives:["Fuse","Joined"],usage:"Offer typed date entry alongside a calendar."},"Time Input":{module:"date",description:"Type a time or choose hours and minutes.",category:"Fill in",keywords:"clock hours minutes",primitives:["Joined"],usage:"Capture a local time with optional business-hour limits."},"Date Range":{module:"date",description:"Two presses, and the days join.",category:"Fill in",keywords:"period interval days",primitives:["Fuse","Joined"],usage:"Choose two endpoints for a trip, project or reporting period."},Calendar:{module:"date",description:"Jump by month or year, then choose a day.",category:"Fill in",keywords:"",primitives:["Fuse"],usage:"Keep dates visible while planning around nearby days."},Button:{module:"action",description:"Runs async work and says how it went.",category:"Act",keywords:"",primitives:["useMorph"],usage:"Run a direct action and report progress or failure on the trigger."},"Button Group":{module:"action",description:"Preview a choice before applying it.",category:"Act",keywords:"",primitives:[],usage:"Give each button a value and set aria-pressed on the current choice. With onPreview, hover or use the arrow keys to try an option. Click or press Enter to apply it."},"Dropdown Menu":{module:"action",description:"A menu that grows out of its button.",category:"Act",keywords:"actions menu dropdown",primitives:["Joined"],usage:"Press and slide to choose an action in one gesture. Destructive actions require a separate click. Add hints to show what will change."},Menubar:{module:"action",description:"A row of menus.",category:"Act",keywords:"",primitives:["Joined"],usage:"Organize several groups of desktop commands in a horizontal bar."},"Context Menu":{module:"action",description:"Right-click: the menu grows from that point.",category:"Act",keywords:"",primitives:[],usage:"Offer shortcuts on an object alongside a visible alternative."},"Alert Dialog":{module:"action",description:"Confirm a decision with a safe default and optional undo.",category:"Act",keywords:"confirm a dangerous action remove delete warning modal",primitives:["useMorph"],usage:"Use review to let people change the selection. Disable confirmation when it is empty and reset it on dismissal."},Command:{module:"choice",description:"Filter actions, move with the arrow keys and run with Enter.",category:"Act",keywords:"command palette quick search shortcuts",primitives:[],usage:"Search available actions or destinations from one keyboard-friendly list."},Popover:{module:"fold",description:"More about something, joined to its words.",category:"Open",keywords:"edit without leaving the page contextual popup",primitives:["Joined"],usage:"Show a short contextual explanation or small editor next to its trigger."},Tooltip:{module:"fold",description:"A short note on hover, focus or touch.",category:"Open",keywords:"hint help hover",primitives:["Joined"],usage:"Explain a compact control without hiding essential instructions."},"Hover Card":{module:"fold",description:"A card about a person or thing. Press to open.",category:"Open",keywords:"",primitives:["Joined"],usage:"Reveal a short profile or preview without navigating away."},Accordion:{module:"fold",description:"Sections that open in place.",category:"Open",keywords:"faq expand collapse sections",primitives:["Reveal"],usage:"Group several expandable answers under scannable headings."},Collapsible:{module:"fold",description:"One section that opens in place.",category:"Open",keywords:"",primitives:["Reveal"],usage:"Keep optional details out of the initial reading path."},Dialog:{module:"stage",description:"Focus on a task. Drag the header to return.",category:"Open",keywords:"modal popup window task overlay",primitives:[],usage:"Pause the current task for a focused review. Place it inside Stage."},Sheet:{module:"stage",description:"Shares the room, so both sides stay usable.",category:"Open",keywords:"edit without leaving the page side panel inspector",primitives:[],usage:"Keep supporting information beside the main task in a Stage."},Drawer:{module:"stage",description:"Shares the room from below.",category:"Open",keywords:"bottom sheet mobile overlay",primitives:[],usage:"Open a secondary task from the bottom of a Stage."},Tabs:{module:"panels",description:"The open tab and its panel are one shape.",category:"Move around",keywords:"switch sections navigation",primitives:[],usage:"Switch between peer panels without leaving the current context."},"Navigation Menu":{module:"panels",description:"Links for a site, with groups.",category:"Move around",keywords:"",primitives:["Fuse","Joined"],usage:"Group destinations in a site header."},Breadcrumb:{module:"panels",description:"Where you are and the way back.",category:"Move around",keywords:"path hierarchy",primitives:[],usage:"Show the path from a nested page back to its parents."},Pagination:{module:"panels",description:"The current page says how many there are.",category:"Move around",keywords:"",primitives:[],usage:"Split a large result set into individually addressable pages."},Sidebar:{module:"stage",description:"Folds to icons.",category:"Move around",keywords:"navigation rail",primitives:["Fuse"],usage:"Keep application destinations available beside the current workspace."},Carousel:{module:"panels",description:"Native scrolling with Previous and Next.",category:"Move around",keywords:"slides gallery",primitives:[],usage:"Browse a horizontal sequence of related cards."},Resizable:{module:"stage",description:"Drag the bar, or use arrow keys.",category:"Move around",keywords:"split panes divider",primitives:[],usage:"Let people divide the available space between two working panes."},"Scroll Area":{module:"show",description:"Native scrolling, thin bar.",category:"Move around",keywords:"overflow scrollbars",primitives:[],usage:"Constrain long content while retaining native scrolling."},"Data Table":{module:"table",description:"Rows open in place. Neighbors join when picked.",category:"See data",keywords:"grid sortable virtualized rows bulk selection",primitives:[],usage:"Use virtual rows for large datasets, selection or expandable details."},Table:{module:"table",description:"For small, plain tables.",category:"See data",keywords:"",primitives:[],usage:"Use semantic headers and cells for a small static dataset."},Chart:{module:"show",description:"The caption reads the bar you point at.",category:"See data",keywords:"bar graph visualization",primitives:[],usage:"Compare a short sequence of measurements with readable labels."},Trace:{module:"chat",description:"What ran, when and for how long.",category:"See data",keywords:"ai tool calls timeline",primitives:["Reveal"],usage:"Explain the duration and order of steps in a job or tool call."},Progress:{module:"number",description:"How far, or just that it is moving.",category:"See data",keywords:"loading percentage status",primitives:[],usage:"Show completion when a task has a measurable total. Omit value for an unknown duration."},"Message Scroller":{module:"chat",description:"Stays at the newest unless you scroll up.",category:"Talk",keywords:"chat thread history",primitives:[],usage:"Follow new messages while preserving the position of someone reading older ones."},Message:{module:"chat",description:"Who, what and when.",category:"Talk",keywords:"",primitives:[],usage:"Show an attributed contribution with its time and sender."},Bubble:{module:"chat",description:"One message body.",category:"Talk",keywords:"",primitives:[],usage:"Group a short passage within a conversation."},Marker:{module:"chat",description:"A quiet line in a conversation.",category:"Talk",keywords:"",primitives:[],usage:"Separate dates, participants or other changes in a transcript."},Attachment:{module:"chat",description:"A file, its progress, and Remove.",category:"Talk",keywords:"",primitives:[],usage:"Show the name and progress of an uploaded file."},Questionnaire:{module:"chat",description:"Answers fold into lines you can change.",category:"Talk",keywords:"collect information conversationally wizard survey chat",primitives:[],usage:"Collect answers one question at a time and let people revisit earlier choices."},Toast:{module:"report",description:"A temporary message in one of six screen positions.",category:"Talk",keywords:"notification temporary feedback snackbar undo",primitives:[],usage:"Acknowledge a completed action without interrupting the task. Keep critical errors visible inline."},Card:{module:"show",description:"A surface with a title.",category:"Build with",keywords:"",primitives:[],usage:"Give one subject a title and a contained surface."},Item:{module:"show",description:"A row with something on each side.",category:"Build with",keywords:"",primitives:[],usage:"Pair a primary label with metadata and an optional action."},Alert:{module:"show",description:"A plain statement on a soft tint.",category:"Build with",keywords:"notification banner warning error",primitives:[],usage:"Keep a warning or important update visible near the affected content."},Badge:{module:"show",description:"A short state, in words.",category:"Build with",keywords:"tag status pill",primitives:[],usage:"Summarize a status in a few words. Include text even when using color."},Avatar:{module:"show",description:"A photo, or initials.",category:"Build with",keywords:"",primitives:[],usage:"Identify a person with a photo and a fallback based on their name."},Typography:{module:"show",description:"Headings and text that belong together.",category:"Build with",keywords:"",primitives:[],usage:"Apply a consistent hierarchy to a block of prose."},"Code Block":{module:"show",description:"Code with Copy.",category:"Build with",keywords:"copy snippet syntax",primitives:[],usage:"Provide a command or source example with a copy action."},Empty:{module:"show",description:"What to do when there is nothing.",category:"Build with",keywords:"",primitives:[],usage:"Explain an empty result and offer a useful next step."},Kbd:{module:"show",description:"A key.",category:"Build with",keywords:"",primitives:[],usage:"Show a shortcut next to the action it activates."},Spinner:{module:"show",description:"Three slats pulse in sequence while work continues.",category:"Build with",keywords:"loading busy waiting",primitives:[],usage:"Indicate short waits without a known completion percentage."},Skeleton:{module:"show",description:"Holds the space while loading.",category:"Build with",keywords:"loading placeholder shimmer",primitives:[],usage:"Reserve the expected shape of content while it loads."},Separator:{module:"show",description:"A line.",category:"Build with",keywords:"",primitives:[],usage:"Separate unrelated groups without introducing another heading."},"Aspect Ratio":{module:"show",description:"Keeps a shape while the width changes.",category:"Build with",keywords:"",primitives:[],usage:"Reserve stable proportions for media across screen sizes."},Direction:{module:"show",description:"Right-to-left layouts.",category:"Build with",keywords:"rtl language",primitives:[],usage:"Set text flow for localized content in a subtree."},"Proof Compare":{module:"review",description:"Slide across two versions of the same work.",category:"Review",keywords:"wipe image overlay compare before after designs revisions proof",primitives:["Wipe"],usage:"Compare two aligned visual layers. Drag the divider or use the arrow keys. Describe both versions in their captions."},"Revision Field":{module:"review",description:"Edit a saved value with a visible checkpoint.",category:"Review",keywords:"draft edit undo revert apply discard inline revision",primitives:["useCheckpoint"],usage:"Review a proposed change alongside its previous value. Apply to establish a checkpoint or discard the draft."},Allocation:{module:"review",description:"Lock a share and redistribute the rest.",category:"Review",keywords:"budget split rebalance fixed total distribute resources quantities",primitives:["rebalance"],usage:"Divide a fixed number of units among several recipients. Lock the quantities that must stay unchanged."},Foresight:{module:"foresee",description:"See what a button will change before you press it.",category:"Decide",keywords:"preview consequence impact what if effect before action dry run hover outcome",primitives:[],usage:"Wrap an action in Preview and the numbers it affects in Outcome. Use it when an action moves totals people care about."},Estimate:{module:"foresee",description:"A guess, and how sure you are of it.",category:"Decide",keywords:"range uncertainty confidence planning forecast three point low likely high",primitives:[],usage:"Ask for a spread instead of one false exact number. Include the unit in format."},Tradeoff:{module:"foresee",description:"Three priorities that compete for the same 100%.",category:"Decide",keywords:"triangle ternary balance weights priorities good fast cheap mix",primitives:["rebalance"],usage:"Use it when more of one thing has to mean less of another. Name three things people can weigh against each other."},Gist:{module:"foresee",description:"One text, at the length you have time for.",category:"Decide",keywords:"summary tldr semantic zoom reading time short long ai digest",primitives:[],usage:"Write each length to stand on its own, shortest first. It suits reports, release notes and generated summaries."},Rewind:{module:"foresee",description:"Scrub back through what something used to be.",category:"Decide",keywords:"version history timeline restore undo time travel scrubber revisions",primitives:[],usage:"Let people look at earlier versions safely. Restoring adds a new version, so nothing is lost."},Arrange:{module:"arrange",description:"A list people put in their own order.",category:"Arrange",keywords:"sortable reorder drag drop ranking priority list",primitives:["useCarry"],usage:"Use it for short lists where order carries meaning. Add numbers when people are ranking."},Tree:{module:"arrange",description:"Pages inside pages.",category:"Arrange",keywords:"hierarchy nested outline file explorer folders navigation",primitives:[],usage:"Show structure people already think of as nested. Keep the path to the current page open."},Board:{module:"arrange",description:"Cards that move between named columns.",category:"Arrange",keywords:"kanban columns drag drop workflow status pipeline trello",primitives:["useCarry"],usage:"Show work by stage. Keep columns few and card titles short."}};var pn=Object.keys(mn),Da=e=>e.toLowerCase().replaceAll(" ","-"),Dl=e=>"#components/"+Da(e),No=e=>e.replaceAll(" ",""),Gr=e=>e.toLowerCase().replace(/[\s_-]/g,""),Ph=[...new Set(pn.map(e=>mn[e].category))].map(e=>[e,pn.filter(t=>mn[t].category===e)]),VT=pn.map(e=>{let{keywords:t,description:n,usage:a,category:l,primitives:o}=mn[e];return{n:e,title:Gr(e),aliases:Gr(t),body:Gr([n,a,l,...o].join(" "))}});function m1(e,t=pn){let n=new Set(t),a=Gr(e);if(!a)return Ph.map(([i,r])=>[i,r.filter(s=>n.has(s))]).filter(([,i])=>i.length);let l=e.toLowerCase().split(/[^a-z0-9]+/).filter(i=>i&&!["a","an","the","of","to","for","i","want","with","and","in"].includes(i)),o=VT.filter(({n:i})=>n.has(i)).map(({n:i,title:r,aliases:s,body:u})=>{let c=r===a?100:r.startsWith(a)?90:r.includes(a)?80:s.includes(a)?70:u.includes(a)?60:l.length&&l.every(p=>r.includes(p)||s.includes(p)||u.includes(p))?40:0;return{n:i,score:c}}).filter(i=>i.score).sort((i,r)=>r.score-i.score);return o.length?[["Results",o.map(i=>i.n)]]:[]}var wn=se;function _h(e){let t=wn.examples[e].split("= {}")[0];return Object.fromEntries([...t.matchAll(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g)].map(([,n,a])=>[n,JSON.parse(a)]))}function Dd(e,t={}){let n=No(e);return wn.examples[n].replace(/(export function \w+\()([^]*?)(\) \{)/,(l,o,i,r)=>o+i.replace(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g,(s,u)=>Object.hasOwn(t,u)?u+" = "+JSON.stringify(t[u]):s)+r)}P();var Tu=(()=>{let e=7;return()=>(e=e*16807%2147483647)/2147483647})(),Uh=e=>e[Math.floor(Tu()*e.length)],LT=["North","Harbour","Olive","Paper","Stone","Linden","Copper","Maple","River","Salt","Field","Glass","Cedar","Union","Marble","Hazel","Signal","Quarry","Tidal","Ember"],PT=["Studio","Press","Gallery","Books","Theatre","Cafe","Records","School","Museum","Market"],ko=Array.from({length:1e4},(e,t)=>({value:`c${t}`,label:`${LT[t%20]} ${PT[Math.floor(t/20)%10]} ${Math.floor(t/200)+1}`,hint:Uh(["Tirana","Durres","Vlore","Shkoder","Korce"])})),Bd=Array.from({length:1e4},(e,t)=>{let n=10+Math.floor(Tu()*490);return{id:`P-${1e4+t}`,customer:ko[Math.floor(Tu()*400)].label,item:Uh(["Poster 500 by 700","Programme, 24 pages","Postcard set","Book jacket","Menu, folded","Exhibition label"]),copies:n,total:Math.round(n*(1.4+Tu()*5)),status:Uh(["Queued","Printing","Shipped"]),due:new Date(Date.UTC(2027,0,4+Math.floor(Tu()*80))).toISOString().slice(0,10)}}),zd=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((e,t)=>({label:e,value:[320,410,385,520,610,240,90][t]}));var Mu={};Gd(Mu,{Accordion:()=>UT,AccordionControlled:()=>_T,Alert:()=>GT,AlertDialog:()=>Gh,Allocation:()=>ku,Arrange:()=>Xh,AspectRatio:()=>qT,Attachment:()=>IT,Avatar:()=>XT,Badge:()=>jT,Board:()=>jh,Breadcrumb:()=>FT,Bubble:()=>JT,Button:()=>KT,ButtonGroup:()=>qh,Calendar:()=>QT,CalendarControlled:()=>YT,Card:()=>ZT,Carousel:()=>$T,Carry:()=>XE,Chart:()=>WT,Checkbox:()=>t2,CheckboxControlled:()=>e2,Checkpoint:()=>qE,Cluster:()=>BE,ClusterControlled:()=>DE,CodeBlock:()=>n2,Collapsible:()=>l2,CollapsibleControlled:()=>a2,Collection:()=>OE,CollectionControlled:()=>AE,Combobox:()=>i2,ComboboxControlled:()=>o2,Command:()=>r2,ContextMenu:()=>s2,DataTable:()=>u2,DatePicker:()=>m2,DatePickerControlled:()=>f2,DateRange:()=>CE,DateRangeControlled:()=>SE,Dialog:()=>p2,Direction:()=>h2,Drawer:()=>g2,DropdownMenu:()=>Ih,Empty:()=>b2,Estimate:()=>Kh,Field:()=>v2,Foresight:()=>Jh,Form:()=>hE,Fuse:()=>LE,Gist:()=>Qh,Glide:()=>UE,HoverCard:()=>y2,Inline:()=>RE,Input:()=>C2,InputControlled:()=>S2,InputGroup:()=>w2,InputGroupControlled:()=>x2,InputOTP:()=>E2,InputOTPControlled:()=>T2,Item:()=>N2,Joined:()=>PE,Kbd:()=>k2,Label:()=>M2,Marker:()=>R2,Menubar:()=>A2,Message:()=>O2,MessageScroller:()=>D2,Morph:()=>_E,MultiCombobox:()=>yE,MultiComboboxControlled:()=>vE,MultiSelect:()=>bE,MultiSelectControlled:()=>gE,NativeSelect:()=>z2,NativeSelectControlled:()=>B2,NavigationMenu:()=>H2,Pagination:()=>L2,PaginationControlled:()=>V2,Picker:()=>wE,PickerControlled:()=>xE,Popover:()=>P2,Pressable:()=>zE,Progress:()=>_2,ProofCompare:()=>Eu,Questionnaire:()=>U2,RadioGroup:()=>q2,RadioGroupControlled:()=>G2,Rebalance:()=>IE,Resizable:()=>I2,Reveal:()=>HE,RevisionField:()=>Nu,Rewind:()=>Zh,ScrollArea:()=>X2,Select:()=>F2,SelectControlled:()=>j2,Sentence:()=>TE,Separator:()=>J2,Sheet:()=>K2,Sidebar:()=>Y2,Skeleton:()=>Q2,Slider:()=>$2,SliderControlled:()=>Z2,Spinner:()=>W2,Stack:()=>ME,Surface:()=>kE,Switch:()=>tE,SwitchControlled:()=>eE,Table:()=>nE,Tabs:()=>lE,TabsControlled:()=>aE,Tape:()=>NE,TapeControlled:()=>EE,Textarea:()=>iE,TextareaControlled:()=>oE,TimeInput:()=>d2,TimeInputControlled:()=>c2,Toast:()=>rE,Toggle:()=>uE,ToggleControlled:()=>sE,ToggleGroup:()=>dE,ToggleGroupControlled:()=>cE,Tooltip:()=>fE,Trace:()=>mE,Tradeoff:()=>Yh,Tree:()=>Fh,Typography:()=>pE,VisuallyHidden:()=>VE,Wipe:()=>GE});P();var j=_(Re(),1);var E=_(Y(),1);function _T({multiple:e=!1}={}){let[t,n]=(0,j.useState)(["a"]);return(0,E.jsx)(Cr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,value:t,onValueChange:n})}function UT({multiple:e=!1}={}){return(0,E.jsx)(Cr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,defaultValue:["a"]})}function GT({title:e="Press 2 is offline"}={}){let[t,n]=(0,j.useState)(!1);return(0,E.jsx)(Rl,{title:t?"Job moved to press 1":e,tone:t?"plain":"warn",action:(0,E.jsx)(X,{onClick:()=>n(!t),children:t?"Undo":"Move job"}),children:t?"Printing can resume.":"Move the job to press 1 to continue."})}function Gh({question:e="Delete selected proofs?"}={}){let t=["Cover","Insert","Index"],[n,a]=(0,j.useState)(t),[l,o]=(0,j.useState)(0),i=n.length;return(0,E.jsx)(hh,{icon:(0,E.jsx)(po,{}),label:"Delete 3 proofs",question:e,description:"Uncheck a proof to keep it in review. You can undo the deletion.",review:t.map((r,s)=>{let u=n.includes(r);return(0,E.jsxs)(an,{checked:u,hint:u?"Delete":"Keep",onChange:()=>a(u?n.filter(c=>c!==r):[...n,r]),children:[(0,E.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 48 60",width:"40",height:"50",fill:"currentColor",children:[(0,E.jsx)("rect",{width:"48",height:"60",rx:"3",opacity:".12"}),(0,E.jsx)("path",{d:"M6 7h17v3H6zm0 6h10v2H6z"}),[0,1,2,3].map(c=>(0,E.jsx)("path",{d:["M5 52 24 24 43 52","M6 53V22h36","M5 38q19 -32 38 0q-19 32 -38 0"][s],transform:`translate(24 38) scale(${1-.21*c}) translate(-24 -38)`,stroke:"currentColor",strokeWidth:"2",fill:"none"},c))]}),r]},r)}),confirm:`Delete ${i}`,confirmDisabled:!i,done:`${l} ${l===1?"proof":"proofs"} deleted`,onDismiss:()=>a(t),onConfirm:()=>o(i),onUndo:()=>{o(0),a(t)}})}function qT({text:e="Ready for review"}={}){return(0,E.jsx)(mu,{ratio:16/9,children:e})}function IT({name:e="cover.png",progress:t=62}={}){return(0,E.jsx)(Lr,{name:e,progress:t})}function XT({text:e="Mara Hoti"}={}){return(0,E.jsx)($n,{name:e})}function jT({text:e="Shipped",warning:t=!1}={}){return(0,E.jsx)(on,{tone:t?"warn":"good",children:e})}function FT({text:e="Orders"}={}){return(0,E.jsx)(cu,{items:[{label:e,href:"#orders"},{label:"P-10004"}]})}function JT({text:e="The red looks heavy."}={}){return(0,E.jsx)(Vr,{children:e})}function KT({text:e="Save",disabled:t=!1,quiet:n=!1}={}){return(0,E.jsx)(X,{disabled:t,tone:n?"quiet":"act",onRun:async()=>"Saved",children:e})}function qh({label:e="Align"}={}){let[t,n]=(0,j.useState)("Left"),[a,l]=(0,j.useState)(null),o=a??t,i=o==="Left"?0:o==="Center"?.5:1;return(0,E.jsxs)("div",{style:{display:"grid",justifyItems:"center",gap:"var(--sl-space-3)",maxWidth:"100%"},children:[(0,E.jsxs)("svg",{"aria-hidden":"true",width:"100%",height:"64",viewBox:"0 0 200 64",fill:"currentColor",children:[(0,E.jsx)("path",{d:"M1 1v62M100 1v62M199 1v62",stroke:"var(--sl-hair)",strokeDasharray:"2 3"}),[72,152,124,92].map((r,s)=>(0,E.jsx)("rect",{x:"7",y:s?s*10+18:7,width:r,height:s?5:12,rx:"2",fill:s?"var(--sl-mute)":"var(--sl-act)",opacity:s?.65:1,style:{transform:`translateX(${(186-r)*i}px)`,transition:"transform var(--sl-mid) var(--sl-bouncy)"}},r))]}),(0,E.jsx)(ph,{label:e,onPreview:l,children:["Left","Center","Right"].map(r=>(0,E.jsx)(X,{value:r,"aria-pressed":t===r,onClick:()=>n(r),children:r},r))})]})}function YT({mondayFirst:e=!0}={}){let[t,n]=(0,j.useState)("2027-01-14");return(0,E.jsx)(ri,{weekStart:e?1:0,value:t,onValueChange:n})}function QT({mondayFirst:e=!0}={}){return(0,E.jsx)(ri,{weekStart:e?1:0,defaultValue:"2027-01-14"})}function ZT({title:e="Cotton rag"}={}){return(0,E.jsx)(si,{title:e,children:"Ready for review"})}function $T({text:e="Cotton"}={}){return(0,E.jsx)(su,{label:"Papers",itemWidth:180,children:[e,"Kraft","Card"].map(t=>(0,E.jsx)(si,{title:t},t))})}function WT({text:e="Prints"}={}){return(0,E.jsx)(ci,{title:e,data:[{label:"Mon",value:300},{label:"Tue",value:480}]})}function e2({disabled:e=!1}={}){let[t,n]=(0,j.useState)(!0);return(0,E.jsx)(an,{hint:"A PDF by email",disabled:e,checked:t,onChange:a=>n(a.target.checked),children:"Send a proof"})}function t2({disabled:e=!1}={}){return(0,E.jsx)(an,{hint:"A PDF by email",disabled:e,defaultChecked:!0,children:"Send a proof"})}function n2({text:e="npm run check"}={}){return(0,E.jsx)(ut,{title:"Terminal",code:e})}function a2({label:e="Shipping notes"}={}){let[t,n]=(0,j.useState)(!1);return(0,E.jsx)(Sr,{label:e,open:t,onOpenChange:n,children:"Leave at reception"})}function l2({label:e="Shipping notes"}={}){return(0,E.jsx)(Sr,{label:e,defaultOpen:!1,children:"Leave at reception"})}function o2({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)("Kraft");return(0,E.jsx)(xo,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function i2({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,E.jsx)(xo,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function r2({label:e="Actions"}={}){let[t,n]=(0,j.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(wo,{label:e,items:a}),(0,E.jsx)("p",{role:"status",children:t})]})}function s2({label:e="Actions"}={}){let[t,n]=(0,j.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(tu,{label:e,items:a,children:(0,E.jsx)("div",{tabIndex:0,children:"Right-click this proof"})}),(0,E.jsx)("p",{role:"status",children:t})]})}function u2({selectable:e=!0,detail:t=!1}={}){return(0,E.jsx)(tl,{label:"Orders",selectable:e,detail:t?n=>(0,E.jsxs)("p",{children:["Proof for ",n.id]}):void 0,height:220,minWidth:220,rows:[{id:"P01"},{id:"P02"}],columns:[{key:"id",header:"Order",cell:n=>n.id}],rowKey:n=>n.id})}function c2({label:e="Pickup time"}={}){let[t,n]=(0,j.useState)("14:30");return(0,E.jsx)(Eo,{label:e,value:t,onValueChange:n})}function d2({label:e="Pickup time"}={}){return(0,E.jsx)(Eo,{label:e,defaultValue:"14:30"})}function f2({label:e="Due"}={}){let[t,n]=(0,j.useState)("2027-01-14");return(0,E.jsx)(Br,{label:e,value:t,onValueChange:n})}function m2({label:e="Due"}={}){return(0,E.jsx)(Br,{label:e,defaultValue:"2027-01-14"})}function p2({title:e="Review proof"}={}){let[t,n]=(0,j.useState)(!1),[a,l]=(0,j.useState)(!1);return(0,E.jsx)("div",{style:{height:360},children:(0,E.jsxs)(To,{title:"Orders",children:[(0,E.jsx)(X,{onClick:()=>n(!0),children:"Open dialog"}),a&&(0,E.jsx)("p",{role:"status",children:"Proof approved"}),(0,E.jsx)(Or,{title:e,open:t,onOpenChange:n,footer:(0,E.jsx)(X,{tone:"act",onClick:()=>{l(!a),n(!1)},children:a?"Reopen proof":"Approve proof"}),children:(0,E.jsx)("p",{children:"Studio poster \xB7 100 copies on cotton rag"})})]})})}function h2({rtl:e=!0}={}){return(0,E.jsx)(bu,{dir:e?"rtl":"ltr",children:(0,E.jsx)("p",{children:"\u0645\u0631\u062D\u0628\u0627 Slat"})})}function g2({title:e="Pickup time"}={}){let[t,n]=(0,j.useState)(!1),[a,l]=(0,j.useState)("14:30");return(0,E.jsx)("div",{style:{height:360},children:(0,E.jsxs)(To,{title:"Orders",children:[(0,E.jsx)(X,{onClick:()=>n(!0),children:"Open drawer"}),(0,E.jsxs)("p",{children:["Pickup \xB7 ",a]}),(0,E.jsx)(lu,{title:e,open:t,onOpenChange:n,footer:(0,E.jsx)(X,{tone:"act",onClick:()=>n(!1),children:"Done"}),children:(0,E.jsx)(Eo,{label:"Pickup time",value:a,onValueChange:l})})]})})}function Ih({label:e="Actions"}={}){let[t,n]=(0,j.useState)(1),[a,l]=(0,j.useState)(!1),[o,i]=(0,j.useState)(null),r=(s,u)=>{i([t,a]),n(s),l(u)};return(0,E.jsxs)("div",{style:{display:"grid",gap:"var(--sl-space-2)",justifyItems:"center"},children:[(0,E.jsx)(yo,{slide:!0,label:e,items:[{label:"Copy",icon:(0,E.jsx)(ni,{}),hint:`${t} \u2192 ${t+1} proofs`,onSelect:()=>r(t+1,a)},{label:"Move",icon:(0,E.jsx)(br,{}),hint:a?"Archive \u2192 Review":"Review \u2192 Archive",disabled:!t,onSelect:()=>r(t,!a)},{label:"Remove",tone:"danger",icon:(0,E.jsx)(po,{}),hint:`${t} \u2192 ${Math.max(0,t-1)} remaining`,disabled:!t,onSelect:()=>r(t-1,a)}]}),(0,E.jsxs)("small",{role:"status",children:[t," ",t===1?"proof":"proofs"," in ",a?"archive":"review"]}),o&&(0,E.jsx)(X,{tone:"quiet",onClick:()=>{n(o[0]),l(o[1]),i(null)},children:"Undo"})]})}function b2({title:e="No proofs yet"}={}){return(0,E.jsx)(Aa,{title:e,children:"Ready for review"})}function v2({label:e="Name"}={}){return(0,E.jsx)(It,{label:e,hint:"As on the label",children:(0,E.jsx)(Ce,{maxLength:30})})}function y2({label:e="Mara Hoti"}={}){return(0,E.jsx)(Zs,{label:e,children:(0,E.jsx)(pa,{title:"Mara Hoti",hint:"Press room"})})}function S2({disabled:e=!1}={}){let[t,n]=(0,j.useState)("Mara");return(0,E.jsx)(Ce,{"aria-label":"Name",disabled:e,value:t,onChange:a=>n(a.target.value)})}function C2({disabled:e=!1}={}){return(0,E.jsx)(Ce,{"aria-label":"Name",disabled:e,defaultValue:"Mara"})}function x2({disabled:e=!1}={}){let[t,n]=(0,j.useState)("340");return(0,E.jsx)(Tr,{"aria-label":"Price",after:"EUR",disabled:e,value:t,onChange:a=>n(a.target.value)})}function w2({disabled:e=!1}={}){return(0,E.jsx)(Tr,{"aria-label":"Price",after:"EUR",disabled:e,defaultValue:"340"})}function T2({disabled:e=!1}={}){let[t,n]=(0,j.useState)("402");return(0,E.jsx)(Er,{"aria-label":"Code",disabled:e,value:t,onValueChange:n})}function E2({disabled:e=!1}={}){return(0,E.jsx)(Er,{"aria-label":"Code",disabled:e,defaultValue:"402"})}function N2({title:e="Press Room"}={}){return(0,E.jsx)(pa,{title:e,hint:"4 jobs",before:(0,E.jsx)($n,{name:"Press Room"})})}function k2({text:e="K"}={}){return(0,E.jsx)(zr,{children:e})}function M2({text:e="Copies"}={}){let t=(0,j.useId)();return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(nu,{htmlFor:t,children:e}),(0,E.jsx)(Ce,{id:t})]})}function R2({text:e="Mara joined"}={}){return(0,E.jsx)(vu,{children:e})}function A2({label:e="Actions"}={}){let[t,n]=(0,j.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(eu,{label:e,menus:[{label:e,items:a}]}),(0,E.jsx)("p",{role:"status",children:t})]})}function O2({from:e="Mara Hoti"}={}){return(0,E.jsx)(ll,{from:e,time:"14:02",children:"Hi"})}function D2({text:e="Hello"}={}){return(0,E.jsx)("div",{style:{height:160},children:(0,E.jsx)(yu,{label:"Chat",count:1,children:(0,E.jsx)(ll,{from:"Mara",children:e})})})}function B2({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)("Medium");return(0,E.jsx)(Rr,{"aria-label":e,disabled:t,options:n,value:a,onChange:o=>l(o.target.value)})}function z2({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,E.jsx)(Rr,{"aria-label":e,disabled:t,options:n,defaultValue:"Medium"})}function H2({text:e="Home"}={}){return(0,E.jsx)(uu,{label:"Site",items:[{label:e,href:"#home"},{label:"Install",href:"#install"}]})}function V2({pages:e=9}={}){let[t,n]=(0,j.useState)(1);return(0,E.jsx)(Dr,{pages:e,page:t,onPageChange:n})}function L2({pages:e=9}={}){return(0,E.jsx)(Dr,{pages:e,defaultPage:1})}function P2({label:e="300 gsm"}={}){return(0,E.jsx)(li,{before:"Paper is ",label:e,children:(0,E.jsx)("p",{children:"About as thick as a postcard."})})}function _2({label:e="Blue plate",value:t=64,indeterminate:n=!1}={}){return(0,E.jsx)(fa,{label:e,value:n?void 0:t})}function U2({text:e="Format?"}={}){let[t,n]=(0,j.useState)("");return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(di,{questions:[{id:"a",ask:e,options:["Book","Poster"].map(a=>({label:a,value:a}))}],onDone:a=>n(a.a??"")}),(0,E.jsx)("p",{role:"status",children:t})]})}function G2({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)("Medium");return(0,E.jsx)(Co,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function q2({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,E.jsx)(Co,{label:e,disabled:t,options:n,defaultValue:"Medium"})}function I2({text:e="Files"}={}){return(0,E.jsx)("div",{style:{height:180},children:(0,E.jsx)(iu,{label:"Panes",start:e,end:"Preview"})})}function X2({text:e="Pass"}={}){return(0,E.jsx)(gu,{label:"Notes",style:{height:120},children:Array.from({length:12},(t,n)=>(0,E.jsxs)("p",{children:[e," ",n+1]},n))})}function j2({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(r=>({value:r,label:r})),[o,i]=(0,j.useState)("Medium");return(0,E.jsx)(Pn,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function F2({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(o=>({value:o,label:o}));return(0,E.jsx)(Pn,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:"Medium"})}function J2({text:e="Below"}={}){return(0,E.jsxs)("div",{children:["Above",(0,E.jsx)(pu,{}),e]})}function K2({title:e="Paper stock"}={}){let[t,n]=(0,j.useState)(!1),[a,l]=(0,j.useState)("Cotton");return(0,E.jsx)("div",{style:{height:360},children:(0,E.jsxs)(To,{title:"Orders",children:[(0,E.jsx)(X,{onClick:()=>n(!0),children:"Open sheet"}),(0,E.jsxs)("p",{children:["Stock \xB7 ",a]}),(0,E.jsx)(au,{title:e,open:t,onOpenChange:n,footer:(0,E.jsx)(X,{tone:"act",onClick:()=>n(!1),children:"Done"}),children:(0,E.jsx)(Co,{label:"Paper stock",value:a,onValueChange:l,options:["Cotton","Card","Kraft"].map(o=>({value:o,label:o}))})})]})})}function Y2({text:e="Home"}={}){return(0,E.jsx)("div",{style:{height:260},children:(0,E.jsx)(ou,{label:"Main",groups:[{items:[{label:e,href:"#home"}]}]})})}function Q2({width:e="60%"}={}){return(0,E.jsx)(ui,{width:e})}function Z2({disabled:e=!1,typed:t=!1}={}){let[n,a]=(0,j.useState)(150);return(0,E.jsx)(Ma,{label:"Copies",max:500,step:10,disabled:e,typed:t,value:n,onValueChange:a})}function $2({disabled:e=!1,typed:t=!1}={}){return(0,E.jsx)(Ma,{label:"Copies",max:500,step:10,disabled:e,typed:t,defaultValue:150})}function W2({label:e="Loading"}={}){return(0,E.jsx)(hu,{label:e})}function eE({disabled:e=!1}={}){let[t,n]=(0,j.useState)(!1);return(0,E.jsx)(fn,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,checked:t,onCheckedChange:n})}function tE({disabled:e=!1}={}){return(0,E.jsx)(fn,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,defaultChecked:!1})}function nE({text:e="Cotton"}={}){return(0,E.jsxs)(ii,{"aria-label":"Papers",children:[(0,E.jsx)("thead",{children:(0,E.jsx)("tr",{children:(0,E.jsx)("th",{children:"Paper"})})}),(0,E.jsx)("tbody",{children:(0,E.jsx)("tr",{children:(0,E.jsx)("td",{children:e})})})]})}function aE({label:e="Order"}={}){let[t,n]=(0,j.useState)("p");return(0,E.jsx)(oi,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],value:t,onValueChange:n})}function lE({label:e="Order"}={}){return(0,E.jsx)(oi,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],defaultValue:"p"})}function oE({disabled:e=!1}={}){let[t,n]=(0,j.useState)("Leave at reception");return(0,E.jsx)(Nl,{"aria-label":"Notes",disabled:e,value:t,onChange:a=>n(a.target.value)})}function iE({disabled:e=!1}={}){return(0,E.jsx)(Nl,{"aria-label":"Notes",disabled:e,defaultValue:"Leave at reception"})}function rE({text:e="Proof archived"}={}){return(0,E.jsx)(E.Fragment,{children:(0,E.jsx)(X,{onClick:()=>kd(e),children:"Notify"})})}function sE({disabled:e=!1}={}){let[t,n]=(0,j.useState)(!0);return(0,E.jsx)(vo,{disabled:e,pressed:t,onPressedChange:n,children:"Show grid"})}function uE({disabled:e=!1}={}){return(0,E.jsx)(vo,{disabled:e,defaultPressed:!0,children:"Show grid"})}function cE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,j.useState)(["Cotton","Kraft"]);return(0,E.jsx)(kr,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function dE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,E.jsx)(kr,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function fE({text:e="Grams per square metre"}={}){return(0,E.jsx)(Qs,{text:e,children:"300 gsm"})}function mE({text:e="Preflight"}={}){return(0,E.jsx)(Al,{label:"Job",steps:[{id:"a",label:e,start:0,ms:200,detail:"Completed"}]})}function pE({text:e="Title"}={}){return(0,E.jsxs)(Hr,{children:[(0,E.jsx)("h3",{children:e}),(0,E.jsx)("p",{children:"Text"})]})}function hE({submit:e="Sign up"}={}){let[t,n]=(0,j.useState)("");return(0,E.jsx)(Ol,{label:"Signup",submit:e,onSubmit:()=>"Saved",children:(0,E.jsx)(Mt,{name:"mail",label:"Email",value:t,check:a=>a.includes("@")?void 0:"Add an @",children:(0,E.jsx)(Ce,{value:t,onChange:a=>n(a.target.value)})})})}function gE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,j.useState)(["Cotton","Kraft"]);return(0,E.jsx)(ka,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function bE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,E.jsx)(ka,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function vE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)(["Cotton","Kraft"]);return(0,E.jsx)(Mr,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function yE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,E.jsx)(Mr,{label:e,disabled:t,options:n,defaultValue:["Cotton","Kraft"]})}function SE({fold:e=!1}={}){let[t,n]=(0,j.useState)({from:"2027-01-14",to:"2027-01-19"});return(0,E.jsx)(Ml,{label:"Dates",fold:e,value:t,onValueChange:n})}function CE({fold:e=!1}={}){return(0,E.jsx)(Ml,{label:"Dates",fold:e,defaultValue:{from:"2027-01-14",to:"2027-01-19"}})}function xE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)("Kraft");return(0,E.jsx)(kl,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function wE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,E.jsx)(kl,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function TE({label:e="Order"}={}){let[t,n]=(0,j.useState)();return(0,E.jsxs)(mi,{label:e,children:["Print on",(0,E.jsx)(ol,{label:"Paper",placeholder:"which paper",value:t,onValueChange:n,options:["Kraft","Cotton"].map(a=>({label:a,value:a}))})]})}function EE({disabled:e=!1}={}){let[t,n]=(0,j.useState)(40);return(0,E.jsx)(Ar,{label:"Copies",max:120,disabled:e,value:t,onValueChange:n})}function NE({disabled:e=!1}={}){return(0,E.jsx)(Ar,{label:"Copies",max:120,disabled:e,defaultValue:40})}function kE({raised:e=!0}={}){return(0,E.jsx)(_n,{raised:e,children:"A sheet of cotton paper"})}function ME({text:e="Studio proof"}={}){return(0,E.jsxs)(Ve,{gap:"md",children:[(0,E.jsx)("strong",{children:e}),(0,E.jsx)("span",{children:"Second pass"})]})}function RE({text:e="Studio proof"}={}){return(0,E.jsxs)(nt,{children:[(0,E.jsx)("strong",{children:e}),(0,E.jsx)(on,{children:"New"})]})}function AE({disabled:e=!1}={}){let[t,n]=(0,j.useState)("Solo");return(0,E.jsx)(Cu,{label:"Plan",disabled:e,value:t,onValueChange:n,options:["Solo","Team","Studio"].map(a=>({label:a,value:a}))})}function OE({disabled:e=!1}={}){return(0,E.jsx)(Cu,{label:"Plan",disabled:e,defaultValue:"Solo",options:["Solo","Team","Studio"].map(t=>({label:t,value:t}))})}function DE({disabled:e=!1}={}){let[t,n]=(0,j.useState)(["Cyan","Gold"]);return(0,E.jsx)(_r,{label:"Inks",selection:"multiple",disabled:e,value:t,onValueChange:n,options:["Cyan","Gold","Black"].map(a=>({label:a,value:a}))})}function BE({disabled:e=!1}={}){return(0,E.jsx)(_r,{label:"Inks",selection:"multiple",disabled:e,defaultValue:["Cyan","Gold"],options:["Cyan","Gold","Black"].map(t=>({label:t,value:t}))})}function zE({disabled:e=!1}={}){let[t,n]=(0,j.useState)(0);return(0,E.jsxs)(Th,{disabled:e,onClick:()=>n(t+1),children:["Prints \xB7 ",t]})}function HE({text:e="Delivery on Friday"}={}){let[t,n]=(0,j.useState)(!1);return(0,E.jsxs)("div",{children:[(0,E.jsx)(X,{"aria-expanded":t,onClick:()=>n(!t),children:"Details"}),(0,E.jsx)(Pr,{open:t,children:e})]})}function VE({text:e="Add another proof"}={}){let[t,n]=(0,j.useState)(0);return(0,E.jsxs)(X,{onClick:()=>n(t+1),children:["+ ",t,(0,E.jsx)(Eh,{children:e})]})}function LE({one:e=!1}={}){let[t,n]=(0,j.useState)(0);return(0,E.jsxs)("div",{style:{display:"flex",position:"relative",gap:6},children:[(0,E.jsx)(ft,{one:e,at:t}),["A","B","C"].map((a,l)=>(0,E.jsx)("button",{type:"button",style:{position:"relative",padding:16},"data-fuse":e?l===t:l<=t,"aria-pressed":e?l===t:l<=t,onClick:()=>n(l),children:a},a))]})}function PE({label:e="Paper"}={}){let t=(0,j.useRef)(null),[n,a]=(0,j.useState)(!1);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(X,{ref:t,"aria-expanded":n,onClick:()=>a(!n),children:e}),(0,E.jsx)(vt,{role:"dialog",label:e,anchor:t,copy:e,focus:!0,open:n,onClose:()=>a(!1),children:(0,E.jsx)(X,{onClick:()=>a(!1),children:"Use cotton"})})]})}function _E({text:e="Print another copy"}={}){let[t,n]=(0,j.useState)(!1),a=wr(t);return(0,E.jsx)(X,{ref:a,onClick:()=>n(!t),children:t?e:"Print"})}function UE({text:e="Reverse"}={}){let[t,n]=(0,j.useState)(!1),a=Ws(t);return(0,E.jsxs)(Ve,{children:[(0,E.jsx)("div",{ref:a,style:{display:"flex",gap:12},children:(t?["C","B","A"]:["A","B","C"]).map(l=>(0,E.jsx)("span",{"data-key":l,children:l},l))}),(0,E.jsx)(X,{onClick:()=>n(!t),children:e})]})}function Eu({disabled:e=!1,position:t=50}={}){let n=(a,l)=>(0,E.jsxs)("div",{style:{background:a,color:l,padding:"8%",fontSize:32,fontWeight:800,letterSpacing:"-.06em",lineHeight:1.1},children:["Studio",(0,E.jsx)("br",{}),"Edition 03",(0,E.jsx)("span",{style:{display:"block",height:28,background:l,borderRadius:50,marginTop:16}})]});return(0,E.jsx)(Nh,{label:"Compare poster inks",defaultValue:t,beforeLabel:"Graphite",afterLabel:"Cobalt",before:n("#eeeae2","#24231e"),after:n("#244bea","#fff"),disabled:e},t)}function Nu({disabled:e=!1,title:t="Midnight in June"}={}){return(0,E.jsx)(kh,{label:"Edition title",initialValue:t,disabled:e},t)}function ku({disabled:e=!1,lockBooks:t=!1}={}){return(0,E.jsx)(Mh,{label:"Print run",defaultValue:[{id:"a",label:"Posters",amount:50},{id:"b",label:"Cards",amount:30},{id:"c",label:"Books",amount:20,locked:t}],disabled:e},String(t))}function GE({position:e=40}={}){return(0,E.jsx)(Md,{left:(0,E.jsx)("div",{style:{height:96,background:"var(--sl-act)"}}),right:(0,E.jsx)("div",{style:{height:96,background:"var(--sl-body)"}}),position:e})}function qE({label:e="Title"}={}){let t=Rd("Untitled");return(0,E.jsxs)(Ve,{children:[(0,E.jsx)(Ce,{"aria-label":e,value:t.draft,onChange:n=>t.edit(n.target.value)}),(0,E.jsxs)(nt,{children:[(0,E.jsx)(X,{disabled:!t.dirty,onClick:t.commit,children:"Apply"}),(0,E.jsx)(X,{disabled:!t.dirty,onClick:t.discard,children:"Discard"}),(0,E.jsx)(X,{disabled:!t.canUndo,onClick:t.undo,children:"Undo"})]}),(0,E.jsxs)("output",{children:["Saved \xB7 ",t.saved]})]})}function IE({amount:e=40}={}){let t=Ur([{id:"a",label:"A",amount:50},{id:"b",label:"B",amount:30},{id:"c",label:"C",amount:20}],"a",e);return(0,E.jsx)(Ve,{children:t.map(n=>(0,E.jsx)(fa,{label:n.label,value:n.amount},n.id))})}function Xh({numbered:e=!0}={}){return(0,E.jsx)(Ah,{label:"Press order",numbered:e,items:[{id:"a",label:"Cover, spot blue"},{id:"b",label:"Inside pages"},{id:"c",label:"Dust jacket"},{id:"d",label:"Bookmark"}]})}function jh({addLabel:e="New job"}={}){let[t,n]=(0,j.useState)({a:"Autumn catalog",b:"Gallery poster",c:"Wedding set",d:"Menu, folded",e:"Zine, issue 4"}),[a,l]=(0,j.useState)([{id:"todo",label:"To print",color:"purple",items:["a","b"]},{id:"press",label:"On press",color:"yellow",items:["c","d"]},{id:"done",label:"Shipped",color:"green",items:["e"]}]);return(0,E.jsx)(Oh,{label:"Print jobs",columns:a,onColumnsChange:o=>l(o),name:o=>t[o],card:o=>t[o],add:{label:e,run:o=>{let i="job"+Object.keys(t).length;n({...t,[i]:"Untitled job"}),l(a.map(r=>r.id===o?{...r,items:[...r.items,i]}:r))}}})}function Fh({label:e="Pages"}={}){return(0,E.jsx)(Dh,{label:e,defaultValue:"spring",defaultOpen:["studio","jobs"],items:[{id:"studio",label:"Studio",icon:(0,E.jsx)(ah,{size:16}),children:[{id:"jobs",label:"Jobs",icon:(0,E.jsx)(ho,{size:16}),children:[{id:"spring",label:"Spring catalog",icon:(0,E.jsx)(Na,{size:16})},{id:"zine",label:"Zine, issue 4",icon:(0,E.jsx)(Na,{size:16})}]},{id:"calendar",label:"Press calendar",icon:(0,E.jsx)(vr,{size:16})}]},{id:"archive",label:"Archive",icon:(0,E.jsx)(gr,{size:16}),children:[{id:"old",label:"Proofs, 2026",icon:(0,E.jsx)(Na,{size:16})}]}]})}function Jh({batch:e=3}={}){let[t,n]=(0,j.useState)(12),[a,l]=(0,j.useState)(48),o=Math.min(e,t);return(0,E.jsx)(Bh,{children:(0,E.jsxs)(Ve,{children:[(0,E.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[(0,E.jsx)(Ad,{id:"waiting",label:"Waiting",value:t,good:"down"}),(0,E.jsx)(Ad,{id:"shipped",label:"Shipped",value:a})]}),(0,E.jsxs)(nt,{children:[(0,E.jsx)(Od,{changes:{waiting:-o,shipped:o},children:(0,E.jsxs)(X,{tone:"act",disabled:!o,onClick:()=>{n(t-o),l(a+o)},children:["Ship ",o]})}),(0,E.jsx)(Od,{changes:{waiting:5},children:(0,E.jsx)(X,{onClick:()=>n(t+5),children:"Import 5"})})]})]})})}function Kh({label:e="Time to print",disabled:t=!1}={}){return(0,E.jsx)(zh,{label:e,disabled:t,max:30,defaultValue:{low:6,likely:10,high:19},format:n=>n+(n===1?" day":" days")})}function Yh({label:e="What matters for this run",disabled:t=!1}={}){return(0,E.jsx)(Hh,{label:e,disabled:t,names:["Quality","Speed","Cost"],defaultValue:[50,20,30]})}function Qh({start:e=0}={}){return(0,E.jsx)(Vh,{label:"Press report",defaultValue:e,depths:[{label:"Line",text:"Press 2 is down until Thursday, and two jobs moved to press 1."},{label:"Brief",text:"Press 2 is down until Thursday because a roller cracked overnight. The gallery poster and the zine moved to press 1. Both still ship on time. The autumn catalog waits."},{label:"Full",text:`Press 2 stopped at 02:40 when the lower ink roller cracked. The night crew shut it down safely and nothing on the bed was lost. A new roller arrives on Wednesday, and fitting it takes half a day.

The gallery poster and the zine moved to press 1, which has room until Friday. Both still ship on time. The autumn catalog needs the wider bed, so it waits for press 2 and will be two days late. The customer knows and has agreed to the new date.`}]},e)}function Zh({label:e="Poster title"}={}){let[t,n]=(0,j.useState)([{id:"1",value:"Night Market",when:"Monday 09:12",who:"Mara",note:"First draft"},{id:"2",value:"Night Market, June",when:"Monday 15:40",who:"Idris",note:"Added the month"},{id:"3",value:"Midnight Market",when:"Tuesday 11:05",who:"Mara",note:"Shorter"},{id:"4",value:"Midnight in June",when:"Today 08:30",who:"Idris",note:"Final wording"}]);return(0,E.jsx)(Lh,{label:e,moments:t,onRestore:a=>n([...t,{...a,id:String(t.length+1),when:"Just now",who:"You",note:"Restored from "+a.when}]),children:a=>(0,E.jsx)("strong",{style:{fontSize:"1.7em",letterSpacing:"-0.03em"},children:a})})}function XE({addLabel:e="Cotton rag"}={}){let[t,n]=(0,j.useState)([[e,"Kraft"],["Tracing"]]),a=wu({lists:t,onMove:n,name:l=>l});return(0,E.jsxs)("div",{ref:a.root,style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[a.lists.map((l,o)=>(0,E.jsx)(_n,{radius:"sm",padding:"sm",children:(0,E.jsx)("div",{...a.list(o),style:{position:"relative",display:"grid",gap:6,minHeight:90},children:l.map(i=>(0,E.jsx)("div",{...a.item(i),children:(0,E.jsx)(X,{...a.handle(i),style:{width:"100%",touchAction:"none"},children:i})},i))})},o)),a.status]})}P();var Xt=_(Re(),1);P();var va=_(Re(),1);var $=_(Y(),1),Hd={useCarry:"Move things within a list or between lists, with a pointer or the keyboard.",Wipe:"Reveal a percentage of one visual over another without changing their size.",rebalance:"Move whole units between shares while preserving the total and locked values.",useCheckpoint:"Stage a change, discard it or undo the last commit.",Surface:"Group content on a padded sheet with optional elevation.",Stack:"Arrange children vertically with a spacing token.",Inline:"Align children horizontally and wrap on narrow screens.",Collection:"Choose one or many rich labels with native form inputs.",Cluster:"Connect selected neighbors in a collection.",Pressable:"Apply press feedback to a native button.",Reveal:"Expand content in place and make collapsed content inert.",VisuallyHidden:"Keep a text alternative available to assistive technology.",Fuse:"Draw a shared outline behind marked siblings in a positioned container.",Joined:"Attach a top-layer panel to its trigger and restore focus on close.",useMorph:"Animate width when a label changes.",useGlide:"Animate direct children with stable data-key attributes as they move."},jE=e=>"#primitives/"+Da(e),FE={Foresight:"Tab to an action to preview it. The result is read out as well as shown, so the color is never the only sign. On touch the preview shows while you press.",Estimate:"Three sliders. Tab to the low, likely or high point and use the arrow keys, or Page Up and Page Down for larger steps. Moving the likely point carries the spread with it.",Tradeoff:"The triangle is for pointers. Each priority is also a native slider, and the other two adjust to keep the total at 100.",Gist:"Tab to the lengths and use the arrow keys. The new text is announced politely.",Rewind:"Tab to the timeline and use the arrow keys, Home or End. Escape returns to now. Looking never changes the saved value.","Arrange|Board|useCarry":"Press Space to pick an item up, use the arrow keys to move it, Space to put it down and Escape to put it back. Each move is announced.",Tree:"One Tab stop. Up and Down walk, Right opens, Left closes or goes to the parent, and typing jumps to a name.","Proof Compare":"Use arrow keys for fine changes and Home or End for a full version. Give each layer a descriptive label. The visual layers are inert.",Allocation:"Adjust shares with arrow keys. Use Space on a lock button to exclude that share. At least two unlocked shares are needed.","Revision Field":"Press Enter to apply or Escape to discard. Undo restores the previous value. The status line reports changes.",Wipe:"Only place decorative content in the inert layers. Provide equivalent text outside the overlay.","Table|Chart":"Provide a short name for the data. Use table headers or a text summary so comparison does not depend on color or pointer position.","Sidebar|Breadcrumb|Pagination":"Use descriptive destination names. Mark the current page and keep navigation in a predictable Tab order.","Native Select":"Preserve native keyboard and mobile picker behavior. Give the control a visible label.","Carousel|Scroll Area|Message Scroller":"Name the scrollable region. Make sure keyboard users can reach content outside the initial viewport.","Sentence|Questionnaire":"Give each choice a name that makes sense on its own. Use Tab to reach previous answers and Enter or Space to revise them.","Code Block|Attachment":"Give actions a specific name, such as Copy or Remove, and announce the result without moving focus.","Message|Bubble|Marker|Trace":"Keep the reading order chronological. Include a sender or step name in text. Tab to a disclosure and press Enter to expand it.","Badge|Item|Avatar|Card|Empty":"Keep the name or state in text. Avoid repeating an avatar label when the person's name is already visible beside it.",Tooltip:"Keep the trigger reachable with Tab and the information available on focus. Escape should dismiss the note.","Aspect Ratio|Direction|Separator|Typography|Kbd":"Use semantic child elements. Preserve the reading direction and check that content still fits at twice the text size.","Select|Radio Group|Collection":"Tab into the radio group, then use arrow keys to move the selection. Give the group a name.","Multi Select|Toggle Group|Checkbox|Switch|Cluster":"Tab between controls. Space changes the checked state. Keep the label stable.","Combobox|Multi Combobox|Command":"Type to filter, use \u2191 and \u2193 to highlight a result and Enter to choose it. Name the input independently of its placeholder.","Dialog|Sheet|Drawer":"Open from a named trigger. Press Escape to dismiss and check where focus returns.","Dropdown Menu|Menubar|Picker|Navigation Menu":"Open the trigger with the keyboard. Use arrow keys within the menu and Escape to dismiss.","Context Menu":"Focus the target and press Shift + F10. Provide a visible action for touch users.","Slider|Tape|Resizable":"Use arrow keys for precise adjustments. Include the unit in the accessible label.",Tabs:"Arrow keys move between tabs. Keep tab labels distinct and short.","Form|Field|Input|Textarea|Input OTP|Input Group|Label|Time Input|Date Picker":"Use Tab to follow the field order. Associate a visible label and describe validation errors in words.","Button|Toggle|Button Group|Alert Dialog|Collapsible|Accordion|Pressable|Popover|Hover Card|Reveal":"Tab to the trigger and activate with Enter or Space. Keep the focus ring visible.","Calendar|Date Range":"Provide a date format and make unavailable dates clear. Test selecting dates using only the keyboard.","Data Table":"Use Enter on a row with detail. Give sortable columns descriptive headers.","Progress|Spinner|Skeleton|Toast|Alert":"Give asynchronous updates a short status message. Avoid announcing every progress tick."};function JE(e){return Object.entries(FE).find(([t])=>t.split("|").includes(e))?.[1]??"Keep reading order consistent with the layout. Use descriptive text, avoid relying on color alone and verify any interactive children with Tab and Shift + Tab."}function $h({name:e,values:t={},controlled:n=!1}){let a=Dd(e+(n?"Controlled":""),t),l=[...a.matchAll(/from "@\/components\/slat\/(\w+)"/g)].map(i=>i[1]),o=e in mn?[Da(e),...l.filter(i=>i!==mn[e].module)]:l;return(0,$.jsxs)("div",{className:"usage",children:[(0,$.jsx)(ut,{title:"Install",code:"npx slat-ui add "+o.join(" ")}),(0,$.jsx)(ut,{title:"React \xB7 TypeScript",code:a}),e==="Toast"&&(0,$.jsxs)("p",{children:["Mount one ",(0,$.jsx)("code",{children:"<Toaster />"})," from the report module in your root layout."]})]})}function KE({children:e,active:t}){let n=(0,va.useRef)(null),[a,l]=(0,va.useState)(-1),[o,i]=(0,va.useState)([]);return(0,va.useLayoutEffect)(()=>{if(!t)return;let r=n.current,s=[],u=d=>{let g=d.target;l(s.findLastIndex(x=>g instanceof Node&&x.contains(g)))},c=()=>{let d=["item","field","pop","panel","card","pill"].map(x=>"--sl-r-"+x),g=[1,2,3,4,6].map(x=>"--sl-space-"+x);s=Array.from(r.querySelectorAll("*[class], button, input, [tabindex], [data-fuse], select, textarea, a")).filter(x=>x.getClientRects().length&&!x.closest('[aria-hidden="true"],[inert]')).slice(0,24),i(s.map(x=>{let w=getComputedStyle(x),h=x.getBoundingClientRect(),v=(S,y)=>{let C=y.filter(O=>w.getPropertyValue(O).trim()===S);return C.length?S+" ("+C.join(", ")+")":S};return[x.getAttribute("class")?.split(" ")[0]||x.localName,Math.round(h.width)+" \xD7 "+Math.round(h.height),"r "+v(w.borderTopLeftRadius,d),"pad "+v(w.padding,g),w.paddingInlineStart!==w.paddingBlockStart&&w.paddingInlineStart===w.getPropertyValue("--sl-pad").trim()?"inline --sl-pad":"","gap "+v(w.gap,g),x.tabIndex>=0&&!x.matches(":disabled")?"Focusable":"",x.dataset.fuse==="true"?"joined":""].filter(Boolean).join(" \xB7 ")}))},p=new ResizeObserver(c),f=new MutationObserver(c);return f.observe(r,{subtree:!0,attributes:!0,attributeFilter:["data-fuse","class","tabindex","disabled","aria-expanded"],childList:!0}),f.observe(document.documentElement,{attributes:!0,attributeFilter:["data-corners","data-style","data-theme","data-density","style"]}),r.addEventListener("pointerover",u),r.addEventListener("focusin",u),p.observe(r),r.firstElementChild&&p.observe(r.firstElementChild),c(),()=>{r.removeEventListener("pointerover",u),r.removeEventListener("focusin",u),p.disconnect(),f.disconnect()}},[t]),(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("div",{className:t?"demo dissect":"demo",ref:n,children:e}),t&&(0,$.jsxs)("div",{className:"measure",children:[(0,$.jsx)("b",{children:"Geometry \xB7 matching token values"}),a>=0&&(0,$.jsx)("div",{className:"reading",children:o[a]}),o.map((r,s)=>(0,$.jsx)("div",{children:r},s))]})]})}function p1(e){return e==="useMorph"?"Morph":e==="useGlide"?"Glide":e==="useCarry"?"Carry":e==="useCheckpoint"?"Checkpoint":e==="rebalance"?"Rebalance":e}function h1({name:e}){let t=Mu[p1(e)];return(0,$.jsx)(t,{})}function Wh({name:e}){let n=Object.hasOwn(mn,e)?mn[e]:void 0,a=n?No(e):p1(e),[l,o]=(0,va.useState)(!1),i=a+(l?"Controlled":""),r=Mu[i],[s,u]=(0,va.useState)(()=>_h(a)),[c,p]=(0,va.useState)("Usage"),[f,d]=(0,va.useState)(0),[g,x]=(0,va.useState)(!1),w=e==="Toast"?[wn.api.report,wn.api.reportWork,wn.api.Toaster].join(`

`):e==="Foresight"?[wn.api.Foresight,wn.api.Outcome,wn.api.Preview].join(`

`):e==="Reveal"?wn.api.Fold:wn.api[No(e)],h=Object.keys(wn.patterns).filter(y=>new RegExp("<"+No(e)+"\\b").test(wn.patterns[y])),v=n?pn.filter(y=>mn[y].category===n.category&&y!==e).sort((y,C)=>+(mn[C].module===n.module)-+(mn[y].module===n.module)).slice(0,4):pn.filter(y=>mn[y].primitives.includes(e)),S=(0,$.jsx)("div",{className:"specimen",children:(0,$.jsx)(r,{...s},i+f)});return(0,$.jsxs)("div",{className:"page handbook",children:[(0,$.jsxs)("a",{className:"crumb",href:n?"#components":"#primitives",children:["\u2190 ",n?"Components / "+n.category:"Primitives"]}),(0,$.jsx)("h1",{children:e}),(0,$.jsx)("p",{className:"soft",children:n?.usage??Hd[e]}),(0,$.jsxs)("section",{className:"bench",children:[(0,$.jsx)("div",{className:"stage-preview",children:(0,$.jsx)(KE,{active:g,children:S})}),(0,$.jsxs)("div",{className:"knobs",children:[(0,$.jsxs)(nt,{children:[(0,$.jsx)("strong",{children:"Properties"}),(0,$.jsx)(X,{tone:"quiet",onClick:()=>{u(_h(a)),d(f+1),o(!1),x(c==="Anatomy")},children:"Reset"})]}),Object.hasOwn(Mu,a+"Controlled")&&(0,$.jsx)(fn,{label:"Controlled",checked:l,onCheckedChange:o,on:"Controlled",off:"Uncontrolled"}),Object.entries(s).map(([y,C])=>typeof C=="boolean"?(0,$.jsx)(fn,{label:y,checked:C,onCheckedChange:O=>u({...s,[y]:O}),off:y,on:y},y):(0,$.jsx)(It,{label:y,children:(0,$.jsx)(Ce,{type:typeof C=="number"?"number":"text",value:C,onChange:O=>u({...s,[y]:typeof C=="number"?ke(Math.round(Number(O.target.value)),y==="pages"?1:0,100):O.target.value})})},y)),(0,$.jsx)(fn,{label:"Inspect geometry",checked:g,onCheckedChange:x,on:"Inspect geometry",off:"Inspect geometry"})]})]}),(0,$.jsx)(Pn,{label:"Documentation",value:c,onValueChange:y=>{p(y),x(y==="Anatomy")},options:["Usage","API","Anatomy","Accessibility"].map(y=>({label:y,value:y}))}),c==="Usage"?(0,$.jsx)($h,{name:n?e:a,values:s,controlled:l}):c==="API"?(0,$.jsx)(ut,{title:"TypeScript declarations",code:w}):c==="Accessibility"?(0,$.jsx)(_n,{children:(0,$.jsx)("p",{children:JE(e)})}):(0,$.jsx)(_n,{children:(0,$.jsxs)(Ve,{children:[(0,$.jsx)("strong",{children:"Live anatomy"}),(0,$.jsx)("p",{children:"Point at a layer or focus a control to highlight its measurements. Dashed edges mark controls. Dimensions are in CSS pixels."}),(0,$.jsx)(nt,{children:n?.primitives.map(y=>(0,$.jsxs)("a",{className:"chip",href:jE(y),children:[y," \u2197"]},y))}),(0,$.jsxs)("p",{children:["Inspect computed colors and spacing in ",(0,$.jsx)("a",{href:"#foundations",children:"Foundations"}),"."]})]})}),h.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("h2",{children:"In practice"}),(0,$.jsx)(nt,{children:h.map(y=>{let C=y.replace(/([a-z])([A-Z])/g,"$1 $2");return(0,$.jsxs)("a",{className:"chip",href:"#patterns/"+Da(C),children:[C," \u2197"]},y)})})]}),v.length>0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("h2",{children:n?"Related components":"Used by"}),(0,$.jsx)(nt,{children:v.map(y=>(0,$.jsxs)("a",{className:"chip",href:Dl(y),children:[y," \u2197"]},y))})]})]})}var he=_(Y(),1),{Button:YE}=ba,QE=new Set(["Form","Sentence","Board","Tradeoff","Gist"]),ZE=new Set(["Select","Checkbox","Switch","Toggle","Toggle Group","Button","Button Group","Dropdown Menu","Menubar","Alert Dialog","Popover","Tooltip","Hover Card","Navigation Menu","Breadcrumb","Pagination","Message","Bubble","Marker","Toast","Badge","Avatar","Typography","Empty","Kbd","Spinner","Direction","Input OTP"]),$E=(0,Xt.memo)(function({n:t,examples:n,saved:a,toggle:l}){let[o,i]=(0,Xt.useState)();return(0,he.jsxs)("section",{className:ve("tile",QE.has(t)&&"full"),"aria-label":t,children:[(0,he.jsxs)("header",{children:[(0,he.jsxs)("div",{children:[(0,he.jsx)("h3",{children:(0,he.jsxs)("a",{href:Dl(t),children:[t," ",(0,he.jsx)("span",{"aria-hidden":"true",children:"\u2197"})]})}),(0,he.jsx)("p",{children:mn[t].description})]}),(0,he.jsxs)("div",{className:"tools",children:[(0,he.jsx)(el,{label:a?`Unsave ${t}`:`Save ${t}`,"aria-pressed":a,tone:"quiet",onClick:()=>l(t),icon:(0,he.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 20 20","aria-hidden":"true",children:(0,he.jsx)("path",{d:"M5 17V4Q5 2.5 6.5 2.5H13.5Q15 2.5 15 4V17L10 13.5Z",fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"})})}),(0,he.jsx)(vo,{pressed:o??!1,onPressedChange:i,"aria-label":`Code for ${t}`,children:"Code"})]})]}),(0,he.jsxs)("div",{className:"sample",children:[(0,he.jsx)("div",{className:"demo",children:(0,he.jsx)("div",{className:ZE.has(t)?"":"f",children:n[t]()})}),(0,he.jsx)(Ln,{open:o??!1,children:o!==void 0&&(0,he.jsx)($h,{name:t})})]})]})});function g1({examples:e,Mark:t}){let[n,a]=(0,Xt.useState)(()=>history.state?.slatQuery??""),[l,o]=(0,Xt.useState)(Ph[0][0]),[i,r]=(0,Xt.useState)(()=>{try{let h=JSON.parse(localStorage.getItem("slat-saved")??"[]");return Array.isArray(h)?pn.filter(v=>h.includes(v)):[]}catch{return[]}}),[s,u]=(0,Xt.useState)(()=>history.state?.slatSaved??!1);(0,Xt.useEffect)(()=>{history.replaceState({...history.state,slatQuery:n,slatSaved:s},"")},[n,s]);let c=(0,Xt.useCallback)(h=>r(v=>v.includes(h)?v.filter(S=>S!==h):[...v,h]),[]);(0,Xt.useEffect)(()=>{try{localStorage.setItem("slat-saved",JSON.stringify(i))}catch{}},[i]);let p=Gr(n),f=m1(n,s?i:pn),d=f.reduce((h,[,v])=>h+v.length,0);ru("k",()=>{if(!document.querySelector(".sl-panel:not([inert]),.sl-join")){let h=document.querySelector("#find");h?.focus(),h?.select()}});let g=(0,Xt.useRef)(null),x=f.some(([h])=>h===l)?l:f[0]?.[0];(0,Xt.useEffect)(()=>{let h=g.current.closest("main"),v=g.current.querySelectorAll(".kind"),S=()=>{let y=h.getBoundingClientRect().top+Math.min(180,h.clientHeight*.3),C=v[0];for(let O of v){if(O.getBoundingClientRect().top>y)break;C=O}h.scrollTop>0&&h.scrollTop+h.clientHeight>=h.scrollHeight-1&&(C=v[v.length-1]),C&&o(C.dataset.kind)};return S(),h.addEventListener("scroll",S),()=>{h.removeEventListener("scroll",S)}},[p,s,i]),(0,Xt.useLayoutEffect)(()=>{g.current?.closest("main")?.scrollTo(0,0)},[p,s]);let w=h=>{g.current?.querySelector(`[data-kind="${h}"]`)?.scrollIntoView({behavior:Bt()?"auto":"smooth"})};return(0,he.jsxs)("div",{className:"lib",children:[(0,he.jsxs)("nav",{className:"rail","aria-label":"Kinds of component",children:[(0,he.jsx)(Ce,{id:"find","aria-label":"Find a component",placeholder:"Name or task\u2026",before:(0,he.jsx)(hr,{size:16}),value:n,onKeyDown:h=>{h.key==="Escape"&&a(""),h.key==="Enter"&&p&&!h.nativeEvent.isComposing&&f[0]?.[1][0]&&(location.hash=Dl(f[0][1][0]))},onChange:h=>a(h.target.value)}),(0,he.jsxs)("div",{className:"railset",children:[(0,he.jsx)(ft,{one:!0,at:x+String(f.length)}),f.map(([h,v])=>(0,he.jsxs)("button",{type:"button","data-fuse":h===x,"aria-current":h===x||void 0,onClick:()=>w(h),children:[h,(0,he.jsx)("small",{children:v.length})]},h))]})]}),(0,he.jsxs)("div",{className:"shelf",ref:g,children:[(0,he.jsxs)("div",{className:"library-title",children:[(0,he.jsx)("h1",{children:"Components"}),(0,he.jsx)(Pn,{label:"Collection",soft:!0,value:s?"saved":"all",onValueChange:h=>u(h==="saved"),options:[{value:"all",label:"All",hint:String(pn.length)},{value:"saved",label:"Saved",hint:String(i.length)}]})]}),(0,he.jsx)("p",{className:"lead",role:"status",children:p||s?`${d} ${d===1?"component":"components"}`:"Open a component name for props, anatomy and usage."}),!p&&!s&&(0,he.jsx)("div",{className:"suggestions",children:["Choose one","Autocomplete","Modal","Loading","Notification"].map(h=>(0,he.jsx)("button",{onClick:()=>a(h),children:h},h))}),f.map(([h,v])=>(0,he.jsxs)("section",{"data-kind":h,className:"kind",children:[(0,he.jsxs)("h2",{children:[(0,he.jsx)(t,{size:22}),h]}),(0,he.jsx)("div",{className:"tiles",children:v.map(S=>(0,he.jsx)($E,{examples:e,n:S,saved:i.includes(S),toggle:c},S))})]},h)),!d&&(0,he.jsxs)(Aa,{title:p?"No matching components":"No saved components yet",children:[(0,he.jsx)("p",{children:p?"Try a shorter word.":"Use the bookmark on any example to save it here."}),(0,he.jsx)(YE,{onClick:()=>{a(""),u(!1)},children:"Show all components"})]})]})]})}P();var b1=_(Re(),1);var W=_(Y(),1);function WE(){return(0,W.jsx)("svg",{viewBox:"0 0 490 320",className:"studio-art","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"round",strokeLinejoin:"round",children:(0,W.jsxs)("g",{transform:"translate(4 1)",children:[(0,W.jsx)("path",{d:"M90 287q27-7 88-3m42-4q33-6 92 1m-252 14q17-3 43-2",strokeWidth:"2.5"}),(0,W.jsx)("path",{d:"M161 181q-5 32-37 48l-29 32m119-78q-11 44 23 81",strokeWidth:"13"}),(0,W.jsx)("path",{fill:"currentColor",d:"M90 242q6 5 20 11l-9 18 26-3q22 0 23 13l-71 1q-4-7 11-40zm128 15 25-9 4 12q31-12 40 12l-58 7z"}),(0,W.jsxs)("g",{transform:"rotate(-11 173 148)",children:[(0,W.jsx)("path",{fill:"currentColor",d:"M83 66q44-6 141-1l19 143q-95-3-158 2z"}),(0,W.jsx)("path",{fill:"var(--sl-sheet)",d:"M98 54h142l16 144-151 2z"}),(0,W.jsx)("path",{fill:"var(--sl-sheet)",d:"M110 41q61 4 113-1l31 32q-3 64 6 112-79 6-143 0 2-69-7-143z"}),(0,W.jsx)("path",{d:"m222 42 1 32 30-2"}),(0,W.jsx)("path",{d:"M139 66h33m-32 13h17",strokeWidth:"6"}),(0,W.jsxs)("g",{fill:"currentColor",stroke:"none",children:[(0,W.jsx)("ellipse",{cx:"180",cy:"111",rx:"5",ry:"11"}),(0,W.jsx)("ellipse",{cx:"211",cy:"111",rx:"5",ry:"11"})]}),(0,W.jsx)("path",{d:"M175 133q17 27 40 1m-66-7-6 6m17-6-6 6m77-7-6 6",strokeWidth:"3"})]}),(0,W.jsx)("path",{d:"M103 106Q72 77 46 117q-21 28 5 59",strokeWidth:"10"}),(0,W.jsx)("path",{fill:"var(--sl-sheet)",d:"M55 163c-17-1-28 17-26 30 1 10 10 5 13-5-1 19 8 26 14 7 6 21 15 5 12-9 16 12 16-6 1-14z"}),(0,W.jsx)("path",{d:"M259 142q50-6 67 24",strokeWidth:"11"}),(0,W.jsxs)("g",{transform:"rotate(30 345 150)",children:[(0,W.jsx)("path",{fill:"var(--sl-act)",d:"M326 26q18-10 40 0l-1 196h-40z"}),(0,W.jsx)("path",{d:"M337 54v161m17-156v158",strokeWidth:"2.5"}),(0,W.jsx)("path",{fill:"var(--sl-sheet)",d:"M325 222l21 48 19-48-10-5-8 5-11-5z"}),(0,W.jsx)("path",{fill:"currentColor",d:"M338 252h15l-7 17z"}),(0,W.jsx)("path",{fill:"var(--sl-sheet)",d:"M326 46q24-5 40 1V26q-21-9-40 0z"}),(0,W.jsx)("path",{fill:"currentColor",d:"M326 25V14q2-12 21-11 16 1 19 10v13q-16-6-40-1z"})]}),(0,W.jsx)("path",{fill:"var(--sl-sheet)",d:"M308 146q-2-13 13-12l15 2q13 5 10 12 18 11 6 18 9 10-4 13 2 11-14 8l-15-6q-12-4-15-18z"}),(0,W.jsx)("path",{d:"m329 143 17 5m-18 8 22 9m-25 1 22 12",strokeWidth:"3"}),(0,W.jsx)("path",{stroke:"var(--sl-act)",strokeWidth:"6",d:"M284 256q65-19 101-2c19 8-63 11-55 21 6 7 72-4 107 3"}),(0,W.jsx)("path",{d:"M80 60 57 43m41 1L88 20M65 80l-22-3M424 168l24-16m-12 39 31-3M308 67l4-22",strokeWidth:"3.5"}),(0,W.jsx)("path",{fill:"var(--sl-act)",stroke:"var(--sl-act)",d:"M411 91q6 27 29 30-24 5-29 30-4-26-27-30 24-4 27-30z"}),(0,W.jsx)("path",{fill:"currentColor",d:"M303 87q1 14 14 16-13 3-15 17-3-14-15-17 12-2 16-16z"})]})})}var eN=[{name:"Sentence",label:"Print order",icon:ho},{name:"Proof Compare",label:"Compare proofs",icon:Fs},{name:"Allocation",label:"Split a run",icon:Ks},{name:"Revision Field",label:"Review edits",icon:Na}];function v1({children:e}){let[t,n]=(0,b1.useState)("Sentence");return(0,W.jsxs)("section",{className:"in introduction",children:[(0,W.jsxs)("div",{className:"hero-copy",children:[(0,W.jsxs)("div",{children:[(0,W.jsx)("h1",{children:"Components that fit together."}),(0,W.jsx)("p",{children:"A React library where selections join, menus stay attached, and every component comes with its source."}),(0,W.jsxs)("div",{className:"hero-actions",children:[(0,W.jsxs)("a",{href:"#components",children:["Explore ",pn.length," components ",(0,W.jsx)("span",{"aria-hidden":!0,children:"\u2192"})]}),(0,W.jsx)("a",{href:"#install",children:"Get started"})]})]}),(0,W.jsx)(WE,{})]}),(0,W.jsxs)("div",{className:"workbench",children:[(0,W.jsxs)("div",{className:"demo-picker",children:[(0,W.jsx)(Pn,{soft:!0,label:"Try a component",value:t,onValueChange:n,options:eN.map(({label:a,name:l,icon:o})=>({label:a,value:l,icon:(0,W.jsx)(o,{size:17})}))}),(0,W.jsxs)("a",{href:Dl(t),children:["View docs ",(0,W.jsx)("span",{"aria-hidden":!0,children:"\u2197"})]})]}),(0,W.jsxs)("div",{className:"stagecard",children:[(0,W.jsx)("div",{hidden:t!=="Sentence",children:e}),(0,W.jsx)("div",{hidden:t!=="Proof Compare",children:(0,W.jsx)(Eu,{})}),(0,W.jsx)("div",{hidden:t!=="Allocation",children:(0,W.jsx)(ku,{})}),(0,W.jsx)("div",{hidden:t!=="Revision Field",children:(0,W.jsx)(Nu,{})})]})]})]})}P();var Ou=_(Re(),1);var Ru={};Gd(Ru,{Address:()=>iN,Autosave:()=>oN,BulkActions:()=>uN,CommandCenter:()=>sN,ConditionalFields:()=>lN,ContextualEditing:()=>bN,Conversation:()=>mN,CreateAccount:()=>tN,EditableTable:()=>dN,FilterBuilder:()=>rN,InlineEditing:()=>aN,MasterDetail:()=>fN,Notifications:()=>cN,Onboarding:()=>nN,SelectionActions:()=>vN,Streaming:()=>hN,ToolResponse:()=>pN,UndoAction:()=>gN});P();var ze=_(Re(),1);var L=_(Y(),1);function tN(){let[e,t]=(0,ze.useState)(""),[n,a]=(0,ze.useState)(""),[l,o]=(0,ze.useState)("");return l?(0,L.jsx)(Rl,{title:"Welcome, "+l,children:"Your demo profile is ready."}):(0,L.jsxs)(Ol,{label:"Create account",submit:"Create demo profile",onSubmit:()=>o(n),children:[(0,L.jsx)(Mt,{label:"Name",name:"name",value:n,children:(0,L.jsx)(Ce,{autoComplete:"name",value:n,onChange:i=>a(i.target.value)})}),(0,L.jsx)(Mt,{label:"Email",name:"email",value:e,check:i=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i)?void 0:"Enter a valid email",children:(0,L.jsx)(Ce,{type:"email",autoComplete:"email",value:e,onChange:i=>t(i.target.value)})})]})}function nN(){let[e,t]=(0,ze.useState)(0),[n,a]=(0,ze.useState)(""),[l,o]=(0,ze.useState)(!0);return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(fa,{label:"Setup",value:e+1,max:3}),e===0?(0,L.jsx)(It,{label:"Studio",children:(0,L.jsx)(Ce,{value:n,onChange:i=>a(i.target.value)})}):e===1?(0,L.jsx)(fn,{label:"Proofs",checked:l,onCheckedChange:o,off:"Skip proofs",on:"Email proofs"}):(0,L.jsx)(Rl,{title:n,children:l?"Email proofs":"Skip proofs"}),(0,L.jsxs)(nt,{children:[e>0&&(0,L.jsx)(X,{onClick:()=>t(e-1),children:"Back"}),e<2&&(0,L.jsx)(X,{disabled:!n.trim(),onClick:()=>t(e+1),children:"Continue"})]})]})}function aN(){let[e,t]=(0,ze.useState)("Studio poster"),[n,a]=(0,ze.useState)();return n===void 0?(0,L.jsxs)(nt,{children:[(0,L.jsx)("strong",{children:e}),(0,L.jsx)(X,{onClick:()=>a(e),children:"Rename"})]}):(0,L.jsx)("form",{onSubmit:l=>{l.preventDefault(),n.trim()&&(t(n.trim()),a(void 0))},children:(0,L.jsxs)(nt,{children:[(0,L.jsx)(Ce,{"aria-label":"Order name",autoFocus:!0,value:n,onChange:l=>a(l.target.value),onKeyDown:l=>{l.key==="Escape"&&a(void 0)}}),(0,L.jsx)(X,{type:"submit",children:"Save"}),(0,L.jsx)(X,{onClick:()=>a(void 0),children:"Cancel"})]})})}function lN(){let[e,t]=(0,ze.useState)(!1);return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(an,{checked:e,onChange:n=>t(n.target.checked),children:"Send by courier"}),(0,L.jsx)(Pr,{open:e,children:(0,L.jsx)(It,{label:"Delivery instructions",children:(0,L.jsx)(Nl,{disabled:!e})})})]})}function oN(){let[e,t]=(0,ze.useState)(()=>{try{return localStorage.getItem("slat-demo-studio")??""}catch{return""}}),[n,a]=(0,ze.useState)("");return(0,ze.useEffect)(()=>{if(n!=="Saving\u2026")return;let l=setTimeout(()=>{try{localStorage.setItem("slat-demo-studio",e),a("Saved on this device")}catch{a("Storage unavailable")}},450);return()=>clearTimeout(l)},[e,n]),(0,L.jsxs)(Ve,{children:[(0,L.jsx)(It,{label:"Studio name",children:(0,L.jsx)(Ce,{value:e,onChange:l=>{t(l.target.value),a("Saving\u2026")}})}),(0,L.jsx)("small",{role:"status",children:n})]})}function iN(){let[e,t]=(0,ze.useState)({street:"",city:"",postal:""}),[n,a]=(0,ze.useState)("");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(Ol,{label:"Shipping address",submit:"Preview label",onSubmit:()=>a(Object.values(e).join(", ")),children:["street","city","postal"].map((l,o)=>(0,L.jsx)(Mt,{name:l,label:["Street","City","Postal code"][o],value:e[l],children:(0,L.jsx)(Ce,{autoComplete:["address-line1","address-level2","postal-code"][o],value:e[l],onChange:i=>t({...e,[l]:i.target.value})})},l))}),(0,L.jsx)("output",{children:n})]})}function rN(){let[e,t]=(0,ze.useState)([]),[n,a]=(0,ze.useState)(0),l=[{ink:"Blue",copies:40},{ink:"Gold",copies:100},{ink:"Black",copies:80}];return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(ka,{label:"Ink",options:l.map(({ink:o})=>({label:o,value:o})),value:e,onValueChange:t}),(0,L.jsx)(Ma,{label:"Minimum copies",value:n,onValueChange:a,max:100,typed:!0}),(0,L.jsxs)("output",{children:[l.filter(o=>o.copies>=n&&(!e.length||e.includes(o.ink))).length," orders"]})]})}function sN(){let[e,t]=(0,ze.useState)("Orders");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(wo,{label:"Go to",items:["Orders","Papers","Invoices"].map(n=>({value:n,label:n,onSelect:()=>t(n)}))}),(0,L.jsxs)("output",{children:["Current page \xB7 ",e]})]})}function uN(){let[e,t]=(0,ze.useState)(["Poster","Card","Menu"]),[n,a]=(0,ze.useState)([]);return(0,L.jsxs)(Ve,{children:[e.length?(0,L.jsx)(_r,{label:"Jobs",selection:"multiple",options:e.map(l=>({value:l,label:l})),value:n,onValueChange:a}):(0,L.jsx)(Aa,{title:"All archived"}),(0,L.jsxs)(nt,{children:[(0,L.jsxs)(X,{disabled:!n.length,onClick:()=>{t(e.filter(l=>!n.includes(l))),a([])},children:["Archive ",n.length]}),(0,L.jsx)(X,{onClick:()=>{t(["Poster","Card","Menu"]),a([])},children:"Reset"})]})]})}function cN(){let[e,t]=(0,ze.useState)(["Proof approved","Courier arrived"]);return(0,L.jsxs)(Ve,{children:[(0,L.jsxs)(on,{children:[e.length," unread"]}),e.map(n=>(0,L.jsx)(pa,{title:n,after:(0,L.jsx)(X,{"aria-label":"Mark read "+n,onClick:()=>t(e.filter(a=>a!==n)),children:"Read"})},n)),!e.length&&(0,L.jsx)(Aa,{title:"All caught up"})]})}function dN(){let[e,t]=(0,ze.useState)([{name:"Poster",count:"100"},{name:"Menu",count:"40"}]);return(0,L.jsxs)(ii,{"aria-label":"Print queue",children:[(0,L.jsx)("thead",{children:(0,L.jsxs)("tr",{children:[(0,L.jsx)("th",{children:"Job"}),(0,L.jsx)("th",{children:"Copies"})]})}),(0,L.jsx)("tbody",{children:e.map(({name:n,count:a},l)=>(0,L.jsxs)("tr",{children:[(0,L.jsx)("td",{children:n}),(0,L.jsx)("td",{children:(0,L.jsx)(Ce,{"aria-label":"Copies for "+n,type:"number",min:1,value:a,onChange:o=>t(e.map((i,r)=>l===r?{...i,count:o.target.value}:i))})})]},n))})]})}function fN(){return(0,L.jsx)(tl,{label:"Orders",height:240,minWidth:240,rows:[{title:"Poster",paper:"Cotton"},{title:"Menu",paper:"Card"}],columns:[{key:"title",header:"Job",cell:e=>e.title}],rowKey:e=>e.title,detail:e=>(0,L.jsxs)("p",{children:["Stock \xB7 ",e.paper]})})}function mN(){let[e,t]=(0,ze.useState)("");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(di,{questions:[["Book","Poster"],["Pickup","Courier"]].map((n,a)=>({id:String(a),ask:a?"Delivery?":"Format?",options:n.map(l=>({value:l,label:l}))})),onDone:n=>t(Object.values(n).join(" \xB7 "))}),(0,L.jsx)("output",{children:e})]})}function pN(){let[e,t]=(0,ze.useState)([]);return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(ll,{from:"You",children:"Check stock for 100 posters."}),(0,L.jsx)(X,{onClick:()=>{let n=performance.now(),a=[120,80,50].reduce((l,o)=>l+o,0);t([{label:"Count sheets",start:0,ms:Math.max(1,Math.ceil(performance.now()-n)),id:"stock",detail:a+" sheets in stock"}])},children:"Check sample inventory"}),e.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Al,{label:"Tools",steps:e}),(0,L.jsx)(ll,{from:"Assistant",children:"There are enough sheets for 100 posters."})]})]})}function hN(){let[e,t]=(0,ze.useState)(0),n="Your proof is ready for review in the studio.".split(" ");return(0,ze.useEffect)(()=>{if(!e||e>=n.length)return;let a=setTimeout(()=>t(e+1),180);return()=>clearTimeout(a)},[e,n.length]),(0,L.jsxs)(Ve,{children:[(0,L.jsx)(X,{onClick:()=>t(1),children:"Stream sample"}),(0,L.jsx)(fa,{label:"Response",value:e,max:n.length}),(0,L.jsx)("output",{children:n.slice(0,e).join(" ")})]})}function gN(){let[e,t]=(0,ze.useState)(!1);return e?(0,L.jsx)(pa,{title:"Proof archived",after:(0,L.jsx)(X,{onClick:()=>t(!1),children:"Undo"})}):(0,L.jsx)(pa,{title:"Studio proof",after:(0,L.jsx)(X,{onClick:()=>t(!0),children:"Archive"})})}function bN(){let[e,t]=(0,ze.useState)("Cotton");return(0,L.jsxs)(mi,{label:"Paper choice",children:["Print 100 copies on"," ",(0,L.jsx)(ol,{label:"Stock",placeholder:"paper",options:["Cotton","Kraft","Card"].map(n=>({value:n,label:n})),value:e,onValueChange:t}),"."]})}function vN(){let[e,t]=(0,ze.useState)(new Set),[n,a]=(0,ze.useState)("");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(tl,{label:"Proofs",height:184,minWidth:220,selectable:!0,selected:e,onSelectedChange:t,rows:["Cover","Index","Back"],columns:[{key:"proof",header:"Proof",cell:l=>l}],rowKey:l=>l}),(0,L.jsx)(Pr,{open:e.size>0,children:(0,L.jsxs)(X,{onClick:()=>a(Array.from(e).join(", ")),children:["Preview ",e.size," proofs"]})}),(0,L.jsx)("output",{children:n})]})}P();var Ba=_(Re(),1);var ge=_(Y(),1),Au={hue:["Accent hue",0,360,288],chroma:["Chroma %",0,130,100],size:["Type size",12,22,15],space:["Spacing unit",2,8,4],radius:["Card radius",8,44,30],contrast:["Surface tint %",0,18,4],depth:["Press depth %",0,16,6],reach:["Connection reach",1,96,42],stiffness:["Stiffness",100,800,420],damping:["Damping",10,65,34],speed:["Playback %",20,150,100]},y1=Object.fromEntries(Object.entries(Au).map(([e,t])=>[e,t[3]]));function yN({v:e,overlay:t,still:n,run:a}){let l=(0,Ba.useRef)(null),o=(0,Ba.useRef)(null);return(0,Ba.useEffect)(()=>{let i=e.speed/100,r=()=>{let u=248-150*ke(s.get(),0,1.1),c={x:20,y:46,w:66,h:66,r:e.radius,k:e.reach};l.current?.setAttribute("d",dn([c,{...c,x:u}])),o.current?.setAttribute("x",String(u))},s=Ea(0,r,e.stiffness*i*i,e.damping*i);return r(),n?s.jump(1):s.to(1),()=>s.end()},[e,a,n]),(0,ge.jsxs)("svg",{viewBox:"0 0 336 158",width:"100%",role:"img","aria-label":"Two surfaces coming together",children:[(0,ge.jsx)("path",{ref:l,fill:"var(--sl-act)"}),(0,ge.jsxs)("g",{visibility:t?"visible":"hidden",fill:"none",stroke:"var(--sl-ink)",strokeDasharray:"4 3",children:[(0,ge.jsx)("rect",{x:"20",y:"46",width:"66",height:"66"}),(0,ge.jsx)("rect",{ref:o,y:"46",width:"66",height:"66"})]})]})}function S1({motion:e}){let[t,n]=(0,Ba.useState)(y1),[a,l]=(0,Ba.useState)(!0),[o,i]=(0,Ba.useState)(!1),[r,s]=(0,Ba.useState)(0),[u,c]=(0,Ba.useState)("Onest"),p=u==="Onest"?'"Onest Variable", system-ui, sans-serif':u==="Serif"?"Georgia, serif":"ui-monospace, monospace",f={"--sl-hue":String(t.hue),"--sl-chroma":String(t.chroma/100),"--sl-size":t.size+"px","--sl-font":p,"--sl-r-card":t.radius+"px","--sl-press-depth":String(1-t.depth/100),"--sl-act":`light-dark(oklch(0.51 ${(t.chroma*.00205).toFixed(4)} ${t.hue}), oklch(0.52 ${(t.chroma*.0019).toFixed(4)} ${t.hue}))`,"--sl-surface-default":`color-mix(in oklab, var(--sl-act) ${t.contrast}%, var(--sl-sheet))`,...Object.fromEntries([1,2,3,4,6].map(g=>["--sl-space-"+g,g*t.space+"px"]))},d=e?["stiffness","damping","reach","radius","depth","speed"]:["hue","chroma","size","space","radius","contrast","depth"];return(0,ge.jsxs)("div",{className:"page handbook",children:[(0,ge.jsx)("h1",{children:"Playground"}),(0,ge.jsxs)(nt,{children:[(0,ge.jsx)("a",{href:"#playground",className:"chip","aria-current":e?void 0:"page",children:"Token studio"}),(0,ge.jsx)("a",{className:"chip",href:"#playground/motion","aria-current":e?"page":void 0,children:"Motion lab"})]}),(0,ge.jsxs)("section",{className:"bench",children:[(0,ge.jsx)("div",{className:"demo",style:{...f,fontFamily:p,fontSize:t.size},children:(0,ge.jsx)("div",{className:"specimen",children:e?(0,ge.jsxs)(Ve,{children:[(0,ge.jsx)(yN,{v:t,overlay:a,still:o,run:r}),(0,ge.jsxs)(nt,{children:[(0,ge.jsx)(X,{tone:"act",onClick:()=>s(r+1),children:"Replay"}),(0,ge.jsx)(fn,{label:"Geometry",checked:a,onCheckedChange:l,on:"Geometry",off:"Geometry"}),(0,ge.jsx)(fn,{label:"Reduce motion",checked:o,onCheckedChange:i,on:"Reduced",off:"Reduce motion"})]}),(0,ge.jsx)("small",{children:"Playback respects your system motion preference."})]}):(0,ge.jsx)(_n,{padding:"xl",children:(0,ge.jsxs)(Ve,{gap:"lg",children:[(0,ge.jsx)("small",{children:"STUDIO / 03"}),(0,ge.jsx)("strong",{style:{fontSize:"1.65em"},children:"Proof settings"}),(0,ge.jsx)(It,{label:"Project",children:(0,ge.jsx)(Ce,{defaultValue:"Spring catalogue"})}),(0,ge.jsx)(Pn,{label:"Stock",options:["Cotton","Card","Kraft"].map(g=>({label:g,value:g}))}),(0,ge.jsx)(an,{defaultChecked:!0,children:"Email me a proof"}),(0,ge.jsx)(X,{tone:"act",onRun:async()=>"Saved",children:"Save settings"})]})})})}),(0,ge.jsxs)("div",{className:"knobs",children:[(0,ge.jsxs)(nt,{children:[(0,ge.jsx)("strong",{children:e?"Motion":"Tokens"}),(0,ge.jsx)(X,{tone:"quiet",onClick:()=>{n(y1),c("Onest"),l(!0),i(!1)},children:"Reset"})]}),!e&&(0,ge.jsx)(kl,{label:"Typeface",value:u,onValueChange:c,options:["Onest","Serif","Mono"].map(g=>({label:g,value:g}))}),d.map(g=>(0,ge.jsxs)("label",{className:"tuner",children:[Au[g][0],(0,ge.jsx)("span",{"aria-hidden":"true",children:t[g]}),(0,ge.jsx)("input",{"aria-label":Au[g][0],type:"range",min:Au[g][1],max:Au[g][2],value:t[g],onChange:x=>n({...t,[g]:Number(x.target.value)})})]},g))]})]}),(0,ge.jsx)(ut,{title:e?"Spring and geometry settings":"Theme CSS",code:e?`const speed = ${t.speed/100}
const spring = makeSpring(0, paint, ${t.stiffness} * speed ** 2, ${t.damping} * speed)
const geometry = { r: ${t.radius}, k: ${t.reach} }
// Call spring.end() on cleanup.`:`:root {
${Object.entries(f).map(([g,x])=>"  "+g+": "+x+";").join(`
`)}
}`})]})}var G=_(Y(),1),Ld={components:"Components",foundations:"Foundations",primitives:"Primitives",patterns:"Patterns",playground:"Playground"},eg=Object.keys(Hd),SN=Object.keys(Ru),Vd=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2"),C1=e=>Da(Vd(e)),CN={Forms:["CreateAccount","Onboarding","InlineEditing","ConditionalFields","Autosave","Address"],"Application interfaces":["FilterBuilder","CommandCenter","BulkActions","Notifications","EditableTable","MasterDetail"],Interactions:["Conversation","ToolResponse","Streaming","UndoAction","ContextualEditing","SelectionActions"]};function xN({item:e}){let t=SN.find(n=>C1(n)===e);if(t){let n=Ru[t],a=wn.patterns[t];return(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("a",{className:"crumb",href:"#patterns",children:"\u2190 Patterns"}),(0,G.jsx)("h1",{children:Vd(t)}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)("div",{className:"specimen",children:(0,G.jsx)(n,{})})}),(0,G.jsx)(nt,{children:[...new Set([...a.matchAll(/<(\w+)\b/g)].map(l=>l[1]))].map(l=>{let o=pn.find(i=>No(i)===l);return o?(0,G.jsx)("a",{className:"chip",href:Dl(o),children:o},l):eg.includes(l)?(0,G.jsx)("a",{className:"chip",href:"#primitives/"+Da(l),children:l},l):null})}),(0,G.jsx)(ut,{title:"Install pattern",code:"npx slat-ui add pattern-"+e}),(0,G.jsx)(ut,{title:Vd(t),code:a})]})}return(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Patterns"}),(0,G.jsx)("p",{className:"soft",children:"Open a working example to install it or copy its source. Examples use local sample data."}),Object.entries(CN).map(([n,a])=>(0,G.jsxs)("section",{children:[(0,G.jsx)("h2",{children:n}),(0,G.jsx)("div",{className:"recipes",children:a.map(l=>{let o=Ru[l];return(0,G.jsxs)("article",{children:[(0,G.jsx)("h3",{children:(0,G.jsxs)("a",{href:"#patterns/"+C1(l),children:[Vd(l)," \u2197"]})}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)("div",{className:"specimen",children:(0,G.jsx)(o,{})})})]},l)})})]},n))]})}function wN(){let[e,t]=(0,Ou.useState)({});return(0,Ou.useEffect)(()=>{let n=document.documentElement,a=()=>{let o=getComputedStyle(n);t(Object.fromEntries(Array.from(o).filter(i=>i.startsWith("--sl-")).sort().map(i=>[i,o.getPropertyValue(i).trim()])))},l=new MutationObserver(a);return l.observe(n,{attributes:!0}),a(),()=>l.disconnect()},[]),(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Foundations"}),(0,G.jsxs)("p",{className:"soft",children:["Change appearance in the toolbar to see the active values."," ",(0,G.jsx)("a",{href:"#playground",children:"Customize tokens \u2197"})]}),(0,G.jsx)("div",{className:"swatches",children:["ground","sheet","raised","fill","body","act","ink","mute","focus","act-ink","on-act","hair","good","note","bad","bad-fill"].map(n=>(0,G.jsxs)("div",{children:[(0,G.jsx)("div",{style:{background:"var(--sl-"+n+")"}}),(0,G.jsx)("code",{children:n})]},n))}),(0,G.jsxs)("div",{className:"recipes",children:[(0,G.jsx)(_n,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Typography"}),(0,G.jsx)("strong",{style:{fontSize:"1.6em"},children:"Cotton rag, 300 gsm"}),(0,G.jsxs)("p",{children:["Body text \xB7 ",e["--sl-size"]]}),(0,G.jsxs)("small",{children:["Caption \xB7 ",e["--sl-small"]]})]})}),(0,G.jsx)(_n,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Geometry"}),["item","field","pop","card","panel"].map(n=>(0,G.jsxs)("div",{style:{background:"var(--sl-body)",color:"var(--sl-act-ink)",padding:"var(--sl-space-3)",borderRadius:"var(--sl-r-"+n+")"},children:[n," \xB7 ",e["--sl-r-"+n]]},n))]})}),(0,G.jsx)(_n,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Spacing"}),(0,G.jsxs)("p",{children:["Control height \xB7 ",e["--sl-h"]]}),(0,G.jsxs)("p",{children:["Horizontal padding \xB7 ",e["--sl-pad"]]}),[1,2,3,4,6].map(n=>(0,G.jsxs)(nt,{children:[(0,G.jsx)("span",{style:{width:"var(--sl-space-"+n+")",height:16,background:"var(--sl-act)"}}),e["--sl-space-"+n]]},n))]})}),(0,G.jsx)(_n,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Interaction"}),(0,G.jsx)("p",{children:"Selected neighbors join. Panels grow from their triggers. Use text and native controls to preserve meaning without color. Tab through previews to inspect focus."}),(0,G.jsxs)(nt,{children:[(0,G.jsx)(X,{tone:"act",children:"Primary"}),(0,G.jsx)(X,{disabled:!0,children:"Disabled"})]}),(0,G.jsx)(an,{defaultChecked:!0,children:"Selected"}),(0,G.jsx)("a",{href:"#playground/motion",children:"Explore motion \u2197"})]})})]}),(0,G.jsx)("h2",{children:"CSS properties"}),(0,G.jsx)(ut,{title:"Resolved root tokens",code:Object.entries(e).map(([n,a])=>n+": "+a+";").join(`
`)})]})}function x1({section:e,item:t,children:n}){let a=pn.find(o=>Da(o)===t),l=eg.find(o=>Da(o)===t);return(0,Ou.useEffect)(()=>{let o=document.querySelector(".sections [aria-current]");return o&&(o.parentElement.scrollLeft=o.offsetLeft-o.parentElement.clientWidth/2+o.offsetWidth/2),document.title=(a??l??Ld[e])+" \xB7 Slat",()=>{let i=document.querySelector(".sections [aria-current]");i&&(i.parentElement.scrollLeft=i.offsetLeft-i.parentElement.clientWidth/2+i.offsetWidth/2),document.title="Slat component library"}},[e,t]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("nav",{"aria-label":"Library",className:"sections",children:Object.entries(Ld).map(([o,i])=>(0,G.jsx)("a",{href:"#"+o,"aria-current":e===o?"page":void 0,children:i},o))}),e==="foundations"?(0,G.jsx)(wN,{}):e==="playground"?(0,G.jsx)(S1,{motion:t==="motion"}):e==="patterns"?(0,G.jsx)(xN,{item:t}):e==="primitives"?l?(0,G.jsx)(Wh,{name:l}):(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Primitives"}),(0,G.jsx)("p",{className:"soft",children:"Compose new controls with the same layout, geometry and motion as Slat."}),(0,G.jsx)("div",{className:"recipes",children:eg.map(o=>(0,G.jsxs)("article",{children:[(0,G.jsx)("h3",{children:(0,G.jsxs)("a",{href:"#primitives/"+Da(o),children:[o," \u2197"]})}),(0,G.jsx)("p",{className:"soft",style:{paddingInline:12},children:Hd[o]}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)(h1,{name:o})})]},o))}),(0,G.jsx)(ut,{title:"Install",code:"npx slat-ui add primitives"})]}):a?(0,G.jsx)(Wh,{name:a}):n]})}var m=_(Y(),1),{Button:Rt,Select:Mo,report:Tn}=ba,hi=e=>new Promise(t=>setTimeout(t,e)),Pd=e=>`\u20AC${e.toLocaleString("en")}`,gi=e=>new Date(e+"T00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),og={Queued:"plain",Printing:"note",Shipped:"good"},w1=e=>{let t=Number(e.id.slice(2));return t>=2e4?-t:t},ig=e=>e.id,A1=[{id:"a",label:"Check files",start:0,ms:420,steps:[{id:"a1",label:"Fonts embedded",start:0,ms:90},{id:"a2",label:"Colors in range",start:90,ms:330}]},{id:"b",label:"Make plates",start:420,ms:1900},{id:"c",label:"Send to press 2",start:2320,ms:300,tone:"warn",detail:(0,m.jsx)("p",{children:"Press 2 was offline. Retried on press 1."})},{id:"d",label:"Send to press 1",start:2620,ms:540}],T1=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?void 0:e.includes("@")?"Finish the part after the @":"Add an @, like mara@example.com",rg={who:"",mail:"",copies:0,paper:"",extras:[],span:{from:"",to:""},how:"",street:"",people:[]};function sg({start:e=rg,onDone:t,onAddCustomer:n}){let[a,l]=(0,te.useState)(e),o=i=>r=>l(s=>({...s,[i]:r}));return(0,m.jsxs)(Ol,{label:"New order",submit:"Place order",ready:"Everything is in place",onSubmit:async()=>(await hi(900),t(a,ko.find(i=>i.value===a.who)?.label??""),"Placed"),children:[(0,m.jsxs)(Su,{title:"Who is it for",children:[(0,m.jsx)(Mt,{name:"who",label:"Customer",value:a.who,hint:n?(0,m.jsxs)(m.Fragment,{children:["Not listed?"," ",(0,m.jsx)("button",{type:"button",className:"sl-term",onClick:n,children:"Add a customer"})]}):void 0,children:(0,m.jsx)(xo,{options:ko,value:a.who,onValueChange:o("who"),placeholder:"Search 10,000 names"})}),(0,m.jsx)(Mt,{name:"mail",label:"Send the proof to",value:a.mail,check:T1,children:(0,m.jsx)(Ce,{type:"email",value:a.mail,onChange:i=>o("mail")(i.target.value),placeholder:"mara@example.com"})})]}),(0,m.jsxs)(Su,{title:"What to print",children:[(0,m.jsx)(Mt,{group:!0,name:"paper",label:"Paper",value:a.paper,children:(0,m.jsx)(Mo,{label:"Paper",fill:!0,options:Wn("Newsprint","Cotton","Card","Tracing"),value:a.paper,onValueChange:o("paper")})}),(0,m.jsx)(Mt,{group:!0,name:"copies",label:"Copies",value:a.copies||"",children:(0,m.jsx)(Ma,{label:"Copies",min:0,max:500,step:10,value:a.copies,onValueChange:o("copies")})}),(0,m.jsx)(Mt,{group:!0,wide:!0,optional:!0,name:"extras",label:"Finishing",value:a.extras,children:(0,m.jsx)(ka,{label:"Finishing",options:Wn("Fold","Trim","Laminate","Round corners","Perforate","Number"),value:a.extras,onValueChange:o("extras")})})]}),(0,m.jsxs)(Su,{title:"When and where",children:[(0,m.jsx)(Mt,{group:!0,name:"span",label:"Exhibition dates",value:a.span.from,children:(0,m.jsx)(Ml,{fold:!0,label:"Exhibition dates",value:a.span,onValueChange:o("span"),min:"2027-01-01"})}),(0,m.jsx)(Mt,{group:!0,name:"how",label:"Delivery",value:a.how,children:(0,m.jsx)(Mo,{label:"Delivery",options:Wn("Pick up","Courier"),value:a.how,onValueChange:o("how")})}),a.how==="Courier"&&(0,m.jsx)(Mt,{wide:!0,name:"street",label:"Street and city",value:a.street,check:i=>i.trim().length<6?"Add the street and the city":void 0,children:(0,m.jsx)(Ce,{value:a.street,onChange:i=>o("street")(i.target.value),placeholder:"Rruga Myslym Shyri 12, Tirana"})}),(0,m.jsx)(Mt,{wide:!0,group:!0,optional:!0,name:"people",label:"Also tell",value:a.people,check:i=>i.some(r=>!r.name||T1(r.mail))?"Each person needs a name and an email":void 0,children:(0,m.jsx)(wh,{name:"Person",add:"Add a person",items:a.people,onItemsChange:o("people"),blank:()=>({name:"",mail:""}),children:(i,r,s)=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Ce,{clearable:!1,"aria-label":`Name, person ${s+1}`,placeholder:"Name",value:i.name,onChange:u=>r({...i,name:u.target.value})}),(0,m.jsx)(Ce,{clearable:!1,"aria-label":`Email, person ${s+1}`,type:"email",placeholder:"Email",value:i.mail,onChange:u=>r({...i,mail:u.target.value})})]})})})]})]})}function TN({open:e,onOpenChange:t,add:n}){let[a,l]=(0,te.useState)(!1);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Or,{open:e,onOpenChange:t,title:"New order",description:"Set up the print run and delivery.",children:(0,m.jsx)("div",{className:"formwrap",children:(0,m.jsx)(sg,{onAddCustomer:()=>l(!0),onDone:(o,i)=>{n({customer:i,copies:o.copies,due:o.span.from,item:"Poster 500 by 700"}),t(!1)}})})}),(0,m.jsx)(Or,{open:e&&a,onOpenChange:l,title:"Add a customer",children:(0,m.jsx)("div",{className:"formwrap",children:(0,m.jsx)(EN,{done:()=>l(!1)})})})]})}function EN({done:e}){let[t,n]=(0,te.useState)(""),[a,l]=(0,te.useState)(""),[o,i]=(0,te.useState)("");return(0,m.jsxs)(Ol,{label:"New customer",submit:"Save draft",onSubmit:()=>{Tn(`${t} saved as a draft.`),e()},children:[(0,m.jsx)(Mt,{name:"name",label:"Name",value:t,children:(0,m.jsx)(Ce,{"data-autofocus":!0,value:t,onChange:r=>n(r.target.value),placeholder:"Linden Press"})}),(0,m.jsx)(Mt,{name:"city",label:"City",value:a,children:(0,m.jsx)(Ce,{value:a,onChange:r=>l(r.target.value),placeholder:"Tirana"})}),(0,m.jsx)(Mt,{wide:!0,optional:!0,name:"note",label:"Notes",value:o,hint:"Your order is still open behind this. Drag this panel right to go back.",children:(0,m.jsx)(Nl,{value:o,onChange:r=>i(r.target.value)})})]})}var Wn=(...e)=>e.map(t=>({value:t,label:t}));function E1(e){let t=(0,te.useMemo)(()=>matchMedia(e),[e]),[n,a]=(0,te.useState)(t.matches);return(0,te.useEffect)(()=>{let l=()=>a(t.matches);return t.addEventListener("change",l),()=>t.removeEventListener("change",l)},[t]),n}function NN({go:e,density:t}){let[n,a]=(0,te.useState)(Bd),[l,o]=(0,te.useState)("All"),[i,r]=(0,te.useState)(""),[s,u]=(0,te.useState)(new Set),[c,p]=(0,te.useState)(null),f=E1("(max-width: 640px)"),d=E1("(pointer: coarse)"),g=(0,te.useRef)(2e4),x=(0,te.useRef)(null),w=(0,te.useRef)(null),h=(0,te.useRef)(null);ru("k",()=>{!c&&!document.querySelector("dialog[open]")&&h.current?.showModal()});let v=b=>{o(b),u(new Set)},S=[{label:"New order",icon:(0,m.jsx)(ti,{}),run:()=>p("new")},{label:"Press load",icon:(0,m.jsx)(Xs,{}),run:()=>p("load")},{label:"Job log",icon:(0,m.jsx)(js,{}),run:()=>p("log")},...["All","Queued","Printing","Shipped"].map(b=>({label:b+" orders",icon:(0,m.jsx)(gr,{}),run:()=>v(b)}))],y=ko.find(b=>b.value===i)?.label,C=(0,te.useMemo)(()=>n.filter(b=>(l==="All"||b.status===l)&&(!y||b.customer===y)),[n,l,y]),O=(0,te.useMemo)(()=>{let b={};for(let k of n)b[k.status]=(b[k.status]??0)+1;return b},[n]),R=b=>(b==="All"?n.length:O[b]??0).toLocaleString("en"),M=b=>{let k=n.filter(B=>b.has(B.id));a(n.filter(B=>!b.has(B.id))),u(new Set),Tn(`${b.size.toLocaleString()} ${b.size===1?"order":"orders"} removed.`,{undo:()=>a(B=>{let D=new Set(B.map(A=>A.id));return[...B,...k.filter(A=>!D.has(A.id))].sort((A,V)=>w1(A)-w1(V))})})},N=(b,k)=>{a(B=>B.map(D=>D.id===b?{...D,status:k}:D)),Tn(`${b} is now ${k.toLowerCase()}.`)},T=(0,te.useMemo)(()=>[{key:"id",header:"Order",width:"100px",sort:b=>b.id,cell:b=>(0,m.jsx)("b",{className:"strong",children:b.id})},{key:"customer",header:"Customer",width:"minmax(140px, 1fr)",sort:b=>b.customer,cell:b=>b.customer},{key:"item",header:"Item",width:"minmax(156px, 1.1fr)",sort:b=>b.item,cell:b=>(0,m.jsx)("span",{className:"soft",children:b.item})},{key:"status",header:"Status",width:"120px",sort:b=>b.status,cell:b=>(0,m.jsx)(on,{tone:og[b.status],children:b.status})},{key:"due",header:"Due",width:"88px",sort:b=>b.due,cell:b=>(0,m.jsx)("span",{className:"soft",children:gi(b.due)})},{key:"copies",header:"Copies",width:"84px",num:!0,sort:b=>b.copies,cell:b=>b.copies},{key:"total",header:"Total",width:"108px",num:!0,sort:b=>b.total,cell:b=>Pd(b.total)}],[]);return(0,m.jsxs)(To,{title:"Orders",children:[(0,m.jsxs)("div",{className:"page orders",children:[(0,m.jsxs)("div",{className:"top",children:[(0,m.jsxs)("div",{children:[(0,m.jsxs)("div",{className:"studio",children:[(0,m.jsx)(Js,{}),"Press room"]}),(0,m.jsx)("h1",{children:"Orders"}),(0,m.jsx)("p",{className:"soft",role:"status",children:C.length===n.length?`${n.length.toLocaleString()} orders`:`${C.length.toLocaleString()} of ${n.length.toLocaleString()} orders`})]}),(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(el,{label:"Find an action",icon:(0,m.jsx)(Ys,{}),onClick:()=>h.current?.showModal()}),(0,m.jsxs)("dialog",{className:"quick","aria-label":"Order commands",ref:h,onClick:b=>{b.target===b.currentTarget&&h.current?.close()},children:[(0,m.jsx)(wo,{label:"Order commands",placeholder:"Find an action or filter",rows:6,items:S.map(b=>({icon:b.icon,value:b.label,label:b.label,onSelect:()=>{h.current?.close(),b.run()}}))}),(0,m.jsx)(Rt,{tone:"quiet",onClick:()=>h.current?.close(),children:"Close"})]}),(0,m.jsx)(Rt,{className:"lesser",icon:(0,m.jsx)(Xs,{}),ref:x,onClick:()=>p(c==="load"?null:"load"),children:"Press load"}),(0,m.jsx)(Rt,{className:"lesser",icon:(0,m.jsx)(js,{}),ref:w,onClick:()=>p(c==="log"?null:"log"),children:"Job log"}),(0,m.jsx)(Rt,{tone:"act",icon:(0,m.jsx)(ti,{}),onClick:()=>p("new"),children:"New order"})]})]}),(0,m.jsxs)("div",{className:"filters",children:[(0,m.jsx)("fieldset",{className:"queue","aria-label":"Order status",children:["All","Queued","Printing","Shipped"].map(b=>(0,m.jsxs)("label",{children:[(0,m.jsx)("input",{type:"radio",name:"order-status",value:b,checked:l===b,onChange:()=>v(b)}),(0,m.jsx)("span",{children:b}),(0,m.jsx)("b",{children:R(b)}),(0,m.jsx)("i",{style:{width:b==="All"?"100%":(O[b]??0)/Math.max(1,n.length)*100+"%"}})]},b))}),(0,m.jsx)("div",{className:"who",children:(0,m.jsx)(xo,{label:"Customer",options:ko,value:i,onValueChange:b=>{r(b),u(new Set)},placeholder:"All customers"})}),i&&(0,m.jsx)(el,{tone:"quiet",icon:(0,m.jsx)(xn,{size:16}),label:"Clear customer",onClick:()=>{r(""),u(new Set)}})]}),(0,m.jsx)(Ln,{open:s.size>0,className:"bulkfold",children:(0,m.jsxs)("div",{className:"bulk",children:[(0,m.jsxs)("strong",{children:[s.size.toLocaleString()," selected"]}),(0,m.jsx)(Rt,{icon:(0,m.jsx)(ho,{}),onRun:async()=>(await hi(1100),"Labels sent"),children:"Print labels"}),(0,m.jsx)(Td,{icon:(0,m.jsx)(po,{}),label:"Remove",question:`Remove ${s.size.toLocaleString()} ${s.size===1?"order":"orders"}?`,confirm:"Remove",onConfirm:()=>M(s)},n.length),(0,m.jsx)(Rt,{tone:"quiet",onClick:()=>u(new Set),children:"Deselect"})]})}),(0,m.jsx)("div",{className:"tablebox",children:(0,m.jsx)(tl,{label:"Orders",rows:C,columns:T,rowKey:ig,selectable:!0,selected:s,onSelectedChange:u,height:"100%",compact:D1,minWidth:912,rowHeight:t==="spacious"?60:t==="compact"&&!d?40:52,detailHeight:f?178:112,empty:(0,m.jsx)(Aa,{title:"No orders match",children:(0,m.jsx)("p",{children:"Try another status, or clear the customer."})}),detail:b=>(0,m.jsxs)("div",{className:"detail",children:[(0,m.jsxs)("p",{className:"soft",children:[b.copies," copies for ",b.customer,", due ",gi(b.due),"."]}),(0,m.jsxs)("div",{children:[(0,m.jsx)(yo,{label:"Move to",items:["Queued","Printing","Shipped"].map(k=>({label:k,disabled:k===b.status,onSelect:()=>N(b.id,k)}))}),(0,m.jsx)(Rt,{icon:(0,m.jsx)(br,{}),onRun:async()=>{if(await hi(1e3),b.copies%3===0)throw new Error("Press 2 is offline");return"Proof sent"},children:"Send proof"}),(0,m.jsx)(Td,{icon:(0,m.jsx)(po,{}),label:"Remove",question:"Remove this order?",confirm:"Remove",onConfirm:()=>M(new Set([b.id]))})]})]})})})]}),(0,m.jsx)(TN,{open:c==="new",onOpenChange:b=>p(b?"new":null),add:b=>{let k=`P-${g.current++}`;a([{...b,id:k,status:"Queued",total:b.copies*3},...n]),o("All"),r(""),Tn(`${k} placed for ${b.customer}.`,{undo:()=>a(B=>B.filter(D=>D.id!==k))})}}),(0,m.jsx)(au,{open:c==="load",returnFocusRef:x,onOpenChange:()=>p(null),title:"Press load",description:"Production this week",footer:(0,m.jsx)(Rt,{onClick:()=>p("log"),icon:(0,m.jsx)(js,{}),children:"View job log"}),children:(0,m.jsxs)("div",{className:"stack wide",children:[(0,m.jsx)(ci,{title:"Sheets per day",data:zd,format:b=>`${b} sheets`}),(0,m.jsx)(fa,{label:"Press 1, blue plate",value:64}),(0,m.jsx)(fa,{label:"Press 2, connecting"}),(0,m.jsx)(Rl,{title:"Press 2 is reconnecting",tone:"note",children:"The last job went to press 1."})]})}),(0,m.jsx)(lu,{open:c==="log",returnFocusRef:w,onOpenChange:()=>p(null),title:"Job log",description:"P-10004 \xB7 4 steps \xB7 3.16 s",footer:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("small",{children:"Press 1 \xB7 1 retry"}),(0,m.jsx)(Rt,{icon:(0,m.jsx)(Xs,{}),onClick:()=>p("load"),children:"Press load"})]}),children:(0,m.jsx)(Al,{label:"Job log",steps:A1})})]})}var tg=({kind:e})=>{let[t,n]=(0,te.useState)(!1),[a,l]=(0,te.useState)("Cotton"),[o,i]=(0,te.useState)("14:30"),[r,s]=(0,te.useState)(!1),u=ba[e],c=e==="Sheet"?"Paper stock":e==="Drawer"?"Pickup time":"Review proof";return(0,m.jsx)("div",{className:"mini proof-stage",children:(0,m.jsxs)(To,{title:"Proof",children:[(0,m.jsxs)("div",{className:"minipage",children:[(0,m.jsxs)("div",{className:"proof-art","aria-hidden":!0,children:[(0,m.jsx)("i",{}),(0,m.jsx)("i",{}),(0,m.jsx)("i",{})]}),(0,m.jsxs)("div",{className:"proof-row",children:[(0,m.jsxs)("div",{children:[(0,m.jsx)("strong",{children:"Studio poster"}),(0,m.jsx)("small",{children:e==="Sheet"?a:e==="Drawer"?o:r?"Approved":"Proof 03"})]}),(0,m.jsxs)(Rt,{onClick:()=>n(!0),children:["Open ",e.toLowerCase()]})]})]}),(0,m.jsx)(u,{open:t,onOpenChange:n,title:c,children:e==="Sheet"?(0,m.jsx)(Co,{label:"Paper stock",options:[{label:"Cotton",hint:"300 gsm",value:"Cotton"},{label:"Tracing",hint:"90 gsm",value:"Tracing"},{label:"Card",hint:"250 gsm",value:"Card"}],value:a,onValueChange:l}):e==="Drawer"?(0,m.jsx)(Eo,{label:"Pickup time",value:o,onValueChange:i}):(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)("p",{className:"soft",children:"Studio poster \xB7 100 copies on cotton rag"}),(0,m.jsx)(Rt,{tone:"act",icon:(0,m.jsx)(tn,{}),onClick:()=>{s(!r),n(!1)},children:r?"Reopen proof":"Approve proof"})]})})]})})},kN=()=>{let[e,t]=(0,te.useState)(["Proof is ready.","The red looks heavy.","I can cut it by a tenth."]),[n,a]=(0,te.useState)(0);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("div",{className:"mini",children:(0,m.jsx)(yu,{label:"Chat",count:e.length,children:e.map((l,o)=>(0,m.jsx)(ll,{from:o%2?"Mara Hoti":"Press Room",side:o%2?"end":"start",children:l},o))})}),(0,m.jsx)(Rt,{onClick:()=>{t([...e,["Sounds good.","Sending it now.","Thank you."][n%3]]),a(n+1)},children:"Add a message"})]})},Du=[{label:"Copy",icon:(0,m.jsx)(ni,{size:16}),onSelect:()=>Tn("Copied the order.")},{label:"Move",icon:(0,m.jsx)(br,{size:16}),onSelect:()=>Tn("Moved.")},{label:"Remove",icon:(0,m.jsx)(po,{size:16}),tone:"danger",onSelect:()=>Tn("Removed.",{undo(){}})}],MN={"Proof Compare":()=>(0,m.jsx)(Eu,{}),"Revision Field":()=>(0,m.jsx)(Nu,{}),Allocation:()=>(0,m.jsx)(ku,{}),Accordion:()=>(0,m.jsx)(Cr,{defaultValue:["a"],items:[{value:"a",label:"Delivery",content:"Bike courier, Thursday."},{value:"b",label:"Returns",content:"Send it back within 14 days."}]}),Alert:()=>(0,m.jsx)(Rl,{title:"Press 2 is offline",tone:"warn",children:"Jobs are going to press 1."}),Picker:()=>(0,m.jsx)(kl,{label:"Paper",defaultValue:"Cotton",options:[["Newsprint","45 gsm"],["Cotton","300 gsm"],["Card","250 gsm"],["Tracing","90 gsm"],["Kraft","120 gsm"]].map(([e,t])=>({value:e,label:e,hint:t}))}),Sentence:()=>(0,m.jsx)(O1,{}),Tape:()=>(0,m.jsx)(Ar,{label:"Copies",min:1,max:120,defaultValue:40}),"Alert Dialog":()=>(0,m.jsx)(Gh,{}),"Aspect Ratio":()=>(0,m.jsx)(mu,{ratio:16/7,style:{background:"var(--sl-tint)",color:"var(--sl-act-ink)",borderRadius:18,display:"grid",placeItems:"center"},children:"16 by 7"}),Attachment:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(Lr,{name:"poster-final.pdf",size:"4.2 MB",onRemove:()=>Tn("File removed.")}),(0,m.jsx)(Lr,{name:"cover.png",progress:62})]}),Avatar:()=>(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)($n,{name:"Mara Hoti"}),(0,m.jsx)($n,{name:"Press Room"}),(0,m.jsx)($n,{name:"Ilir Dema"})]}),Badge:()=>(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(on,{children:"Queued"}),(0,m.jsx)(on,{tone:"note",children:"Printing"}),(0,m.jsx)(on,{tone:"good",children:"Shipped"}),(0,m.jsx)(on,{tone:"warn",children:"Late"})]}),Breadcrumb:()=>(0,m.jsx)(cu,{items:[{label:"Shop",href:"#orders"},{label:"Orders",href:"#orders"},{label:"P-10004"}]}),Bubble:()=>(0,m.jsx)(Vr,{children:"The red looks heavy."}),Button:()=>(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(Rt,{tone:"act",onRun:async()=>(await hi(900),"Saved"),children:"Save"}),(0,m.jsx)(Rt,{onRun:async()=>{throw await hi(700),new Error("No connection")},children:"Fail"}),(0,m.jsx)(el,{icon:(0,m.jsx)(ti,{}),label:"Add page",reveal:!0})]}),"Button Group":()=>(0,m.jsx)(qh,{}),Calendar:()=>(0,m.jsx)(ri,{defaultValue:"2027-01-14"}),Card:()=>(0,m.jsxs)(si,{title:"Cotton rag",style:{background:"var(--sl-sheet)"},children:[(0,m.jsxs)("div",{className:"stocks","aria-hidden":!0,children:[(0,m.jsx)("i",{}),(0,m.jsx)("i",{}),(0,m.jsx)("i",{})]}),(0,m.jsxs)("div",{className:"spec",children:[(0,m.jsx)("span",{children:"Soft, uncoated"}),(0,m.jsx)(on,{children:"300 gsm"})]})]}),Carousel:()=>(0,m.jsx)(su,{label:"Papers",itemWidth:180,children:["Newsprint","Cotton rag","Card","Tracing"].map(e=>(0,m.jsx)(si,{title:e,children:(0,m.jsx)("span",{className:"soft",children:"Sample sheet"})},e))}),Chart:()=>(0,m.jsx)(ci,{title:"Sheets per day",data:zd,height:110}),Checkbox:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(an,{defaultChecked:!0,hint:"One PDF by email",children:"Send a proof"}),(0,m.jsx)(an,{indeterminate:!0,children:"Some rows"})]}),"Code Block":()=>(0,m.jsx)(ut,{title:"Terminal",code:"npx slat-ui add select"}),Collapsible:()=>(0,m.jsx)(Sr,{label:"Shipping notes",children:"Leave it with the front desk."}),Combobox:()=>(0,m.jsx)(xo,{label:"Customer",options:ko,defaultValue:"c42",rows:4}),Command:()=>(0,m.jsx)(wo,{label:"Commands",rows:4,placeholder:"Find an action or page",items:[{label:"Open orders",value:"orders",hint:"Page",icon:(0,m.jsx)(gr,{}),onSelect:()=>{location.hash="orders"}},{label:"Install Slat",value:"install",hint:"Page",icon:(0,m.jsx)(lh,{}),onSelect:()=>{location.hash="install"}},...Du.map(e=>({...e,value:e.label,hint:"Proof"}))]}),"Context Menu":()=>(0,m.jsx)(tu,{label:"Proof actions",items:Du,children:(0,m.jsxs)("div",{tabIndex:0,className:"target",role:"group","aria-label":"Proof 3, right-click for actions",children:[(0,m.jsx)(Na,{size:24}),(0,m.jsxs)("span",{children:["Proof 03.pdf",(0,m.jsx)("small",{children:"Right-click or tap the menu"})]}),(0,m.jsx)(el,{icon:(0,m.jsx)(sh,{}),label:"Proof menu",onClick:e=>e.currentTarget.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0}))})]})}),"Data Table":()=>(0,m.jsx)(tl,{label:"Recent orders",rows:ON,rowKey:ig,height:"calc(42px + 3 * var(--sl-table-row,48px))",minWidth:232,columns:DN,detail:e=>(0,m.jsxs)("p",{children:[e.copies," copies, due ",gi(e.due)]}),detailHeight:48}),"Time Input":()=>(0,m.jsx)(Eo,{label:"Pickup time",defaultValue:"14:30"}),"Date Picker":()=>(0,m.jsx)(Br,{label:"Due",defaultValue:"2027-01-14"}),Dialog:()=>(0,m.jsx)(tg,{kind:"Dialog"}),Sheet:()=>(0,m.jsx)(tg,{kind:"Sheet"}),Drawer:()=>(0,m.jsx)(tg,{kind:"Drawer"}),Direction:()=>(0,m.jsx)(bu,{dir:"rtl",children:(0,m.jsx)(Mo,{label:"\u062D\u062C\u0645",options:Wn("\u0635\u063A\u064A\u0631","\u0645\u062A\u0648\u0633\u0637","\u0643\u0628\u064A\u0631")})}),"Dropdown Menu":()=>(0,m.jsx)(Ih,{}),Empty:()=>(0,m.jsx)(Aa,{title:"No proofs yet",children:(0,m.jsx)("p",{children:"Upload a PDF to make the first one."})}),Field:()=>(0,m.jsx)(It,{label:"Name",hint:"As it appears on the label",children:(0,m.jsx)(Ce,{defaultValue:"Linden Press",maxLength:30})}),"Hover Card":()=>(0,m.jsx)(Zs,{before:"Checked by ",label:"Mara Hoti",children:(0,m.jsx)(pa,{before:(0,m.jsx)($n,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),Input:()=>(0,m.jsxs)("div",{className:"stack pairs",children:[(0,m.jsx)(It,{label:"Email",error:"Add an @, like mara@example.com",children:(0,m.jsx)(Ce,{defaultValue:"mara.example.com"})}),(0,m.jsx)(It,{label:"Password",children:(0,m.jsx)(Ce,{type:"password",defaultValue:"linden-press",autoComplete:"off"})})]}),"Input Group":()=>(0,m.jsx)(Tr,{"aria-label":"Price",defaultValue:"340",after:(0,m.jsx)("span",{children:"euro"})}),"Input OTP":()=>(0,m.jsx)(Er,{"aria-label":"Code",defaultValue:"402"}),Item:()=>(0,m.jsx)(pa,{before:(0,m.jsx)($n,{name:"Press Room"}),title:"Press Room",hint:"4 jobs waiting",after:(0,m.jsx)(Rt,{children:"Open"})}),Kbd:()=>(0,m.jsxs)("p",{children:[(0,m.jsx)(zr,{children:"Ctrl"})," ",(0,m.jsx)(zr,{children:"K"})," opens search"]}),Label:()=>(0,m.jsxs)("div",{className:"stack tightly",children:[(0,m.jsx)(nu,{htmlFor:"lbl",children:"Copies"}),(0,m.jsx)(Ce,{id:"lbl",defaultValue:"40"})]}),Marker:()=>(0,m.jsx)(vu,{children:"Mara joined"}),Menubar:()=>(0,m.jsx)(eu,{label:"File",menus:[{label:"File",items:Du.slice(0,2)},{label:"Edit",items:Du}]}),Message:()=>(0,m.jsx)(ll,{from:"Mara Hoti",time:"14:02",children:"The red looks heavy."}),"Message Scroller":()=>(0,m.jsx)(kN,{}),"Native Select":()=>(0,m.jsx)(Rr,{"aria-label":"City",options:Wn("Tirana","Durres","Vlore")}),"Navigation Menu":()=>(0,m.jsx)(uu,{label:"Site",items:[{label:"Home",href:"#components",current:!0},{label:"Papers",links:[{label:"Cotton rag",href:"#components",hint:"300 gsm"},{label:"Card",href:"#components",hint:"250 gsm"}]},{label:"Help",href:"#install"}]}),Pagination:()=>(0,m.jsx)(Dr,{pages:9}),Popover:()=>(0,m.jsx)(li,{before:"Paper is ",label:"300 gsm",children:(0,m.jsx)("p",{children:"That is about as thick as a postcard."})}),Progress:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(fa,{label:"Blue plate",value:64}),(0,m.jsx)(fa,{label:"Connecting"})]}),Questionnaire:()=>(0,m.jsx)(di,{onDone:()=>Tn("Answers saved."),defaultValue:{a:"Poster"},questions:[{id:"a",ask:"What are you printing?",options:Wn("Poster","Book","Card")},{id:"b",ask:"How soon?",options:Wn("This week","Next week","No rush")}]}),"Radio Group":()=>(0,m.jsx)(Co,{label:"Speed",defaultValue:"n",options:[{value:"n",label:"Normal",hint:"5 days"},{value:"f",label:"Fast",hint:"2 days, costs 20 euro more"}]}),Resizable:()=>(0,m.jsx)("div",{className:"mini",children:(0,m.jsx)(iu,{label:"Panes",start:(0,m.jsx)("div",{className:"pane",children:"Files"}),end:(0,m.jsx)("div",{className:"pane",children:"Preview"})})}),"Scroll Area":()=>(0,m.jsx)(gu,{label:"Notes",className:"sl-sheet passes",children:Array.from({length:9},(e,t)=>(0,m.jsxs)("p",{children:["Pass ",t+1," checked"]},t))}),Select:()=>(0,m.jsx)(Mo,{label:"Size",options:Wn("Small","Medium","Large"),defaultValue:"Medium"}),Separator:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)("span",{children:"Above"}),(0,m.jsx)(pu,{}),(0,m.jsx)("span",{children:"Below"})]}),Sidebar:()=>(0,m.jsx)("div",{className:"mini",children:(0,m.jsx)(ou,{label:"Example",defaultFolded:!1,groups:[{items:[{label:"Orders",href:"#orders"},{label:"Components",href:"#components",current:!0}]}]})}),Skeleton:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(ui,{width:"60%"}),(0,m.jsx)(ui,{}),(0,m.jsx)(ui,{width:"80%"})]}),Slider:()=>(0,m.jsx)(Ma,{label:"Copies",min:0,max:500,step:10,defaultValue:180}),Spinner:()=>(0,m.jsx)(hu,{}),Switch:()=>(0,m.jsx)(fn,{label:"Finish",off:"Matte finish",on:"Gloss finish"}),Table:()=>(0,m.jsxs)(ii,{"aria-label":"Papers",children:[(0,m.jsx)("thead",{children:(0,m.jsxs)("tr",{children:[(0,m.jsx)("th",{children:"Paper"}),(0,m.jsx)("th",{"data-num":!0,children:"Weight"})]})}),(0,m.jsxs)("tbody",{children:[(0,m.jsxs)("tr",{children:[(0,m.jsx)("td",{children:"Cotton rag"}),(0,m.jsx)("td",{"data-num":!0,children:"300 gsm"})]}),(0,m.jsxs)("tr",{children:[(0,m.jsx)("td",{children:"Card"}),(0,m.jsx)("td",{"data-num":!0,children:"250 gsm"})]})]})]}),Tabs:()=>(0,m.jsx)(oi,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,m.jsx)("p",{children:"Second pass, three inks."})},{value:"d",label:"Delivery",content:(0,m.jsx)("p",{children:"Thursday morning."})},{value:"i",label:"Invoice",content:(0,m.jsx)("p",{children:"\u20AC340, due in 14 days."})}]}),Textarea:()=>(0,m.jsx)(It,{label:"Notes",children:(0,m.jsx)(Nl,{defaultValue:"Keep the red light."})}),Toast:()=>(0,m.jsxs)(nt,{children:[(0,m.jsx)(Rt,{onClick:()=>Tn("Proof 4 moved to the archive.",{undo(){}}),children:"With undo"}),(0,m.jsx)(Rt,{onClick:()=>{Ch(hi(1800),{busy:"Sending 3 proofs\u2026",done:"3 proofs sent."}).catch(()=>{})},children:"With work"}),(0,m.jsx)(Rt,{onClick:()=>Tn("Press 2 is offline.",{tone:"warn",detail:"Jobs are going to press 1.",action:{label:"See orders",run:()=>location.hash="orders"}}),children:"With a problem"})]}),Toggle:()=>(0,m.jsx)(vo,{defaultPressed:!0,children:"Show grid"}),Foresight:()=>(0,m.jsx)(Jh,{}),Estimate:()=>(0,m.jsx)(Kh,{}),Tradeoff:()=>(0,m.jsx)(Yh,{}),Gist:()=>(0,m.jsx)(Qh,{}),Rewind:()=>(0,m.jsx)(Zh,{}),Arrange:()=>(0,m.jsx)(Xh,{}),Board:()=>(0,m.jsx)(jh,{}),Tree:()=>(0,m.jsx)(Fh,{}),Form:()=>(0,m.jsx)(sg,{start:{...rg,who:"c42",mail:"mara@example.com",paper:"Cotton",copies:180},onDone:(e,t)=>Tn(`Order placed for ${t}.`)}),"Multi Select":()=>(0,m.jsx)(ka,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:Wn("Fold","Trim","Laminate","Round corners","Perforate","Number","Punch holes","Wrap")}),"Multi Combobox":()=>(0,m.jsx)(Mr,{label:"Customers",options:ko,defaultValue:["c42","c7","c301"],rows:4}),"Date Range":()=>(0,m.jsx)(Ml,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}}),"Toggle Group":()=>(0,m.jsx)(kr,{label:"Inks",options:Wn("Blue","Red"),defaultValue:["Blue"]}),Tooltip:()=>(0,m.jsxs)("p",{children:["Weighs ",(0,m.jsx)(Qs,{text:"Grams per square metre",children:"300 gsm"}),", point at it"]}),Trace:()=>(0,m.jsx)(Al,{label:"Job",steps:A1}),Typography:()=>(0,m.jsxs)(Hr,{children:[(0,m.jsx)("h3",{children:"Keep the red light"}),(0,m.jsxs)("p",{children:["Heavy ink dries slowly. ",(0,m.jsx)("a",{href:"#install",children:"Read more"})]})]})},N1=({size:e=28})=>(0,m.jsx)("svg",{width:e,height:e,viewBox:"0 0 28 28","aria-hidden":"true",children:(0,m.jsx)("path",{fill:"currentColor",d:dn([{x:1,y:3.5,w:18,h:10,r:5,k:7},{x:9,y:14.5,w:18,h:10,r:5,k:7}])})});function O1({big:e}){let[t,n]=(0,te.useState)(0),[a,l]=(0,te.useState)(""),[o,i]=(0,te.useState)([]),[r,s]=(0,te.useState)({from:"",to:""}),u=t>0&&a&&o.length>0&&r.from;return(0,m.jsxs)("div",{className:"order",children:[(0,m.jsxs)(mi,{label:"Print order, as a sentence",children:["Print",(0,m.jsx)(ol,{label:"Copies",placeholder:"how many",value:t?String(t):"",onValueChange:()=>{},children:(0,m.jsx)("div",{className:"blankpad",children:(0,m.jsx)(Ma,{label:"Copies",min:0,max:500,step:10,value:t,onValueChange:n})})}),"posters on",(0,m.jsx)(ol,{label:"Paper",placeholder:"which paper",value:a,onValueChange:l,options:[["cotton","300 gsm"],["newsprint","45 gsm"],["card","250 gsm"],["tracing paper","90 gsm"]].map(([c,p])=>({value:c,label:c,hint:p}))}),"then",(0,m.jsx)(ol,{label:"Finishing",placeholder:"finish them",value:o,onValueChange:i,options:Wn("fold","trim","laminate","perforate")}),"and deliver",(0,m.jsx)(ol,{label:"Delivery",placeholder:"on which days",value:r.from?r.from+r.to:"",say:()=>r.from===r.to?gi(r.from):`${gi(r.from)} to ${gi(r.to)}`,onValueChange:()=>{},children:(0,m.jsx)("div",{className:"blankpad",children:(0,m.jsx)(Ml,{value:r,onValueChange:s,min:"2027-01-01"})})})]}),(0,m.jsxs)("div",{className:"order-end",children:[(0,m.jsx)(Rt,{tone:"act",disabled:!u,onRun:async()=>(await hi(900),Tn("Your poster order was placed."),"Order placed"),children:"Place order"}),(0,m.jsx)("span",{children:u?"Reads right? Send it.":e?"Press the gray words to fill them in.":""})]})]})}function RN({go:e}){return(0,m.jsxs)("div",{className:"home",children:[(0,m.jsx)(v1,{children:(0,m.jsx)(O1,{big:!0})}),(0,m.jsx)("section",{className:"band",children:(0,m.jsxs)("div",{className:"in rules",children:[(0,m.jsxs)("article",{className:"r1",children:[(0,m.jsx)("h2",{children:"Selections take color"}),(0,m.jsx)("p",{children:"Select a finish, then drag across the others to add them."}),(0,m.jsxs)("div",{children:[(0,m.jsx)(ka,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:Wn("Fold","Trim","Laminate","Round corners","Perforate","Number")}),(0,m.jsx)(Ma,{label:"Copies",max:500,step:10,defaultValue:220}),(0,m.jsx)(fn,{label:"Send a proof",off:"Send a proof first",on:"Send a proof first",defaultChecked:!0})]})]}),(0,m.jsxs)("article",{className:"r2",children:[(0,m.jsx)("h2",{children:"Neighbors join"}),(0,m.jsx)("p",{children:"Pick a start and end date to join the days in between."}),(0,m.jsx)("div",{children:(0,m.jsx)(Ml,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}})})]}),(0,m.jsxs)("article",{className:"r3",children:[(0,m.jsx)("h2",{children:"What opens stays attached"}),(0,m.jsx)("p",{children:"Menus and lists grow out of the thing you pressed, as one shape. You never lose track of where something came from."}),(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(yo,{label:"Actions",icon:(0,m.jsx)(ho,{}),items:Du}),(0,m.jsx)(li,{before:"Checked by ",label:"Mara Hoti",children:(0,m.jsx)(pa,{before:(0,m.jsx)($n,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),(0,m.jsx)("div",{className:"w200",children:(0,m.jsx)(kl,{label:"Paper",placeholder:"Choose a paper",options:Wn("Newsprint","Cotton","Card","Tracing","Kraft")})})]})]})]})}),(0,m.jsx)("section",{className:"band tintband",children:(0,m.jsxs)("div",{className:"in formshow",children:[(0,m.jsxs)("div",{className:"say",children:[(0,m.jsx)("h2",{children:"Forms people finish"}),(0,m.jsx)("p",{children:"Every good answer joins the one before it. What\u2019s left stays gray, and a mistake stands apart in red with the fix in plain words."}),(0,m.jsxs)("ul",{children:[(0,m.jsx)("li",{children:"Errors wait until someone leaves the field"}),(0,m.jsx)("li",{children:"The footer names what\u2019s missing and takes you there"}),(0,m.jsx)("li",{children:"Fields can appear when they\u2019re needed: choose Courier"})]})]}),(0,m.jsx)(sg,{start:{...rg,who:"c42",mail:"mara@example.com",paper:"Cotton"},onDone:(t,n)=>Tn(`Order placed for ${n}.`)})]})}),(0,m.jsx)("section",{className:"band",children:(0,m.jsxs)("div",{className:"in",children:[(0,m.jsx)("h2",{children:"Explore 10,000 orders"}),(0,m.jsx)("a",{className:"orders-link",href:"#orders",children:"Open the example app \u2197"}),(0,m.jsx)("p",{className:"lead",children:"Sort a column, select a batch, or open a row for details."}),(0,m.jsxs)("div",{className:"work",children:[(0,m.jsx)("div",{className:"tablecard",children:(0,m.jsx)(tl,{label:"Orders",rows:Bd,columns:AN,rowKey:ig,selectable:!0,defaultSelected:new Set(["P-10002","P-10003","P-10004"]),height:"100%",minWidth:574,compact:D1,detailHeight:64,detail:t=>(0,m.jsxs)("p",{className:"soft",children:[t.copies," copies of ",t.item.toLowerCase(),", due ",gi(t.due),"."]})})}),(0,m.jsxs)("div",{className:"sidecards",children:[(0,m.jsx)("div",{className:"card",children:(0,m.jsx)(oi,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,m.jsx)("p",{children:"Second pass, three inks. Mara has checked the red."})},{value:"d",label:"Delivery",content:(0,m.jsx)("p",{children:"Bike courier, Thursday morning. Leave it with the front desk."})},{value:"i",label:"Invoice",content:(0,m.jsx)("p",{children:"\u20AC340, due in 14 days."})}]})}),(0,m.jsx)("div",{className:"card",children:(0,m.jsx)(ci,{title:"Sheets per day",data:zd,height:128})})]})]})]})}),(0,m.jsx)("section",{className:"band endband",children:(0,m.jsxs)("div",{className:"in",children:[(0,m.jsx)("h2",{children:"Take it apart. It\u2019s yours."}),(0,m.jsx)("p",{className:"lead",children:"React and TypeScript source in your project, one accent color to set, and nothing else to install."}),(0,m.jsxs)("div",{className:"endrow",children:[(0,m.jsx)(ut,{title:"Terminal",code:"npx slat-ui add --all"}),(0,m.jsx)(Rt,{onClick:()=>e("install"),children:"How to install"})]})]})})]})}var D1=e=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("b",{className:"strong",children:e.customer}),(0,m.jsx)(on,{tone:og[e.status],children:e.status}),(0,m.jsx)("span",{className:"soft",children:e.item}),(0,m.jsx)("span",{children:Pd(e.total)})]}),AN=[{key:"id",header:"Order",width:"100px",sort:e=>e.id,cell:e=>(0,m.jsx)("b",{className:"strong",children:e.id})},{key:"c",header:"Customer",width:"minmax(130px, 1fr)",sort:e=>e.customer,cell:e=>e.customer},{key:"s",header:"Status",width:"116px",sort:e=>e.status,cell:e=>(0,m.jsx)(on,{tone:og[e.status],children:e.status})},{key:"t",header:"Total",width:"116px",num:!0,sort:e=>e.total,cell:e=>Pd(e.total)}],ON=Bd.slice(0,40),DN=[{key:"id",header:"Order",width:"96px",sort:e=>e.id,cell:e=>(0,m.jsx)("b",{className:"strong",children:e.id})},{key:"t",header:"Total",num:!0,sort:e=>e.total,cell:e=>Pd(e.total)}],BN=()=>(0,m.jsxs)("div",{className:"page",children:[(0,m.jsxs)(Hr,{children:[(0,m.jsx)("h1",{children:"Install"}),(0,m.jsxs)("p",{children:["Install the Slat CLI from your local checkout. Run these commands in your React 19 project, replacing"," ",(0,m.jsx)("code",{children:"../slat-ui"})," with the path to Slat. The CLI copies editable TypeScript and CSS into"," ",(0,m.jsx)("code",{children:"components/slat"}),"."]})]}),(0,m.jsxs)("div",{className:"steps",children:[(0,m.jsx)(ut,{title:"Install the local CLI",code:"npm install --save-dev ../slat-ui"}),(0,m.jsx)(ut,{title:"Discover",code:`npx slat-ui list
npx slat-ui search select`}),(0,m.jsx)(ut,{title:"Add components",code:`npx slat-ui add select
npx slat-ui add data-table
npx slat-ui add --all`}),(0,m.jsx)(ut,{title:"Your root layout",code:`import "@/components/slat/slat.css"

<html data-style="paper">
<body className="sl" data-density="default" data-finish="matte">`}),(0,m.jsx)(ut,{title:"Make it yours",code:`:root {
  --sl-hue: 155;
  --sl-chroma: .72;
  --sl-r-card: 22px;
}`}),(0,m.jsx)(ut,{title:"A form \xB7 npx slat-ui add form",code:Dd("Form")}),(0,m.jsx)(ut,{title:"Rust engine, optional",code:`import { loadRustEngine } from "@/components/slat/core"

loadRustEngine(fetch("/engine.wasm"))`})]})]}),k1=["home","components","orders","install"],zN={home:"Overview",components:"Library",orders:"Example app",install:"Install"},ng=[["Violet",288,1],["Cobalt",264,1],["Rose",5,.95],["Orange",42,.85],["Green",155,.72],["Ink",270,0]],lg={get(){try{return JSON.parse(localStorage.getItem("slat")??"{}")}catch{return{}}},set(e){try{localStorage.setItem("slat",JSON.stringify(e))}catch{}}};function HN({saved:e}){let t=()=>location.hash.slice(1),[n,a]=(0,te.useState)(t),l=(0,te.useRef)(null),[o="",i=""]=n.split("/"),r=k1.includes(o)?o:Object.hasOwn(Ld,o)?"components":"home",[s,u]=(0,te.useState)(()=>e.dark??(document.documentElement.dataset.theme?document.documentElement.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches)),[c,p]=(0,te.useState)(e.style??"paper"),[f,d]=(0,te.useState)(e.corners??"round"),[g,x]=(0,te.useState)(e.density??(e.tight?"compact":"default")),[w,h]=(0,te.useState)(e.finish??"matte"),[v,S]=(0,te.useState)(e.position??"bottom-right"),[y,C]=(0,te.useState)(!1),O=(0,te.useRef)(null),[R,M]=(0,te.useState)(ng.some(k=>k[0]===e.accent)?e.accent:"Cobalt");(0,te.useEffect)(()=>{let k=()=>a(t());return addEventListener("hashchange",k),()=>removeEventListener("hashchange",k)},[]),(0,te.useLayoutEffect)(()=>{l.current?.scrollTo(0,0)},[n]),(0,te.useLayoutEffect)(()=>{let k=document.documentElement;k.dataset.still="";let B=setTimeout(()=>{delete k.dataset.still},60);return()=>clearTimeout(B)},[s,R]),(0,te.useLayoutEffect)(()=>{let k=document.documentElement,[,B,D]=ng.find(A=>A[0]===R);k.dataset.style=c,k.dataset.corners=f,k.dataset.theme=s?"dark":"light",k.dataset.density=g,k.dataset.finish=w,R==="Ink"?(k.dataset.accent="ink",k.style.removeProperty("--sl-hue"),k.style.removeProperty("--sl-chroma")):(delete k.dataset.accent,k.style.setProperty("--sl-hue",String(B)),k.style.setProperty("--sl-chroma",String(D))),window.claude?.hot?.snapshot?.(()=>({dark:s,density:g,finish:w,position:v,accent:R,style:c,corners:f}))},[s,g,w,v,R,c,f]),(0,te.useEffect)(()=>{let k=new MutationObserver(()=>{let B=document.documentElement.dataset.theme;B&&u(B==="dark")});return k.observe(document.documentElement,{attributeFilter:["data-theme"]}),()=>k.disconnect()},[]);let N=k=>lg.set({...lg.get(),...k}),T=(0,te.useCallback)(k=>{location.hash=k},[]),b=(0,m.jsx)("span",{className:"swatch"});return(0,m.jsxs)("div",{className:"site","data-view":r,children:[(0,m.jsxs)("header",{className:"nav",children:[(0,m.jsxs)("a",{className:"logo",href:"#home","aria-label":"Slat, overview",children:[(0,m.jsx)(N1,{}),(0,m.jsx)("b",{children:"Slat"})]}),(0,m.jsxs)("nav",{"aria-label":"Main",className:"links",children:[(0,m.jsx)(ft,{one:!0,at:r}),k1.map(k=>(0,m.jsx)("a",{href:`#${k}`,"data-fuse":k===r,"aria-current":k===r?"page":void 0,children:k==="orders"?(0,m.jsxs)(m.Fragment,{children:["Example",(0,m.jsx)("span",{className:"ex",children:"\xA0app"})]}):zN[k]},k))]}),(0,m.jsxs)("div",{className:"look",children:[(0,m.jsx)(el,{ref:O,icon:(0,m.jsx)(Js,{size:20}),label:"Appearance","aria-expanded":y,"aria-haspopup":"dialog",onClick:()=>C(!y)}),(0,m.jsx)(vt,{anchor:O,open:y,onClose:()=>C(!1),copy:(0,m.jsx)(Js,{size:20}),align:"end",label:"Appearance",role:"dialog",focus:!0,children:(0,m.jsxs)("div",{className:"appearance",children:[(0,m.jsx)("strong",{children:"Style"}),(0,m.jsx)(Mo,{label:"Style",value:c,onValueChange:k=>{p(k),N({style:k})},options:[{value:"paper",label:"Paper"},{value:"classic",label:"Classic"}]}),(0,m.jsx)("strong",{children:"Corners"}),(0,m.jsx)(Mo,{label:"Corners",value:f,onValueChange:k=>{d(k),N({corners:k})},options:[{value:"round",label:"Round"},{value:"soft",label:"Soft"}]}),(0,m.jsx)("strong",{children:"Density"}),(0,m.jsx)(Mo,{label:"Density",value:g,onValueChange:k=>{x(k),N({density:k})},options:["Compact","Default","Spacious"].map(k=>({value:k.toLowerCase(),label:k}))}),(0,m.jsx)("strong",{children:"Finish"}),(0,m.jsx)(Mo,{label:"Finish",value:w,onValueChange:k=>{h(k),N({finish:k})},options:[{value:"matte",label:"Matte"},{value:"glossy",label:"Glossy"}]}),(0,m.jsx)("strong",{children:"Notifications"}),(0,m.jsx)("div",{className:"positions",children:["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"].map(k=>(0,m.jsx)("button",{type:"button","aria-pressed":v===k,"aria-label":k.replace("-"," "),onClick:()=>{S(k),N({position:k}),Tn("Notifications appear here.")},children:(0,m.jsx)("i",{})},k))})]})}),(0,m.jsx)(yo,{iconOnly:!0,align:"end",label:`Accent color, ${R}`,icon:b,items:ng.map(([k,B,D])=>({label:k,icon:(0,m.jsx)("span",{className:"swatch",style:{"--h":B,"--c":D},"data-ink":k==="Ink"||void 0,"data-own":!0}),onSelect:()=>{M(k),N({accent:k})}}))}),(0,m.jsx)(el,{icon:s?(0,m.jsx)(ih,{}):(0,m.jsx)(oh,{}),label:s?"Use light theme":"Use dark theme",onClick:()=>{u(!s),N({dark:!s})}})]})]}),(0,m.jsx)("main",{ref:l,children:r==="home"?(0,m.jsx)(RN,{go:T}):r==="components"?(0,m.jsx)(x1,{section:o,item:i,children:(0,m.jsx)(g1,{examples:MN,Mark:N1})},n):r==="orders"?(0,m.jsx)(NN,{density:g,go:T}):(0,m.jsx)(BN,{})}),(0,m.jsx)(xh,{position:v})]})}Zp(Uint8Array.from(atob("AGFzbQEAAAABGwRgAAF/YAd/f39/fX19AGABfQBgBH9/fX8BfwMMCwAAAAEAAAIDAAAABQMBABcHTgwGbWVtb3J5AgAFYm94ZXMAAAFjAAEFY2VsbHMAAgVmaWVsZAADBWh1bGxzAAQBawAFBnNvZnRlbgAGBHN0ZXAABwF0AAgBdgAJAXgACgqVCwsIAEGEgMCAAAsIAEGEsMCAAAsIAEGEsMKAAAuhBgkBewF/AX0CewJ/A3sCfwF9BHsCQCADRQ0AIABBgAJLDQAgAUGACEsNACADIAJsQYCABEsNACACRQ0AIAT9E/0MAAAAAAAAgD8AAABAAABAQP3mASEHQQAhCEMAAIA/QQAqAoCAwIAAIgmT/RMhCiAJ/RMhCwNAIAggAmxBAnRBhLDCgABqIQwgBiAEIAizlJIhCUEAIQ0DQCAHIAUgBCANs5SS/RP95AEhDv0MACR0SQAkdEkAJHRJACR0SSIPIRACQCAARQ0A/QwAJHRJACR0SQAkdEkAJHRJIRBBhIDAgAAhESAAIRIDQCAQIBFBEGoqAgAiE/0TIhQgDiAR/QkCAP3lAf3gASARQQhq/QkCAP3lAf3kASIVIBMgCSARQQRqKgIAk4sgEUEMaioCAJOS/RMiFv3pAf0MAAAAAAAAAAAAAAAAAAAAACIX/egBIAogFSAX/ekBIhUgFf3mASIVIBYgF/3pASIWIBb95gEiFv3kAf3jAf3mASALIBUgFf3mASAWIBb95gH95AH94wH94wH95gH95AH95AEgFP3lASIV/egBIBFBFGr9CQIAIhYgECAV/eUB/eAB/eUBIBf96QEiFyAX/eYBIBb95wH9DAAAgL4AAIC+AACAvgAAgL795gH95AEhECARQRhqIREgEkF/aiISDQALCwJAIAFFDQD9DAAkdEkAJHRJACR0SQAkdEkhD0GUsNKAACERIAEhEgNAIA8gEUEQaioCACIT/RMiFiAOIBH9CQIA/eUB/eABIBFBCGr9CQIA/eUB/eQBIhUgEyAJIBFBBGoqAgCTiyARQQxqKgIAk5L9EyIU/ekB/QwAAAAAAAAAAAAAAAAAAAAAIhf96AEgCiAVIBf96QEiFSAV/eYBIhUgFCAX/ekBIhcgF/3mASIX/eQB/eMB/eYBIAsgFSAV/eYBIBcgF/3mAf3kAf3jAf3jAf3mAf3kAf3kASAW/eUB/egBIQ8gEUEYaiERIBJBf2oiEg0ACwsgDCANQQJ0aiAQIA/96QH9CwIAIA1BBGoiDSACSQ0ACyAIQQFqIgggA0cNAAsLCwgAQZSw0oAACwgAQZTw04AACw0AQQAgADgCgIDAgAALmQQFBn8BewN/AnsCfUEAIQQCQCABQYDAACABQYDAAEkbIgUgAE0NACADRQ0AIABBAnQhBiAAIAUgAGsiB0F8cSIIaiEJIAIgA7OVIgL9EyEKQQAhBCAHQQRJIQsDQCAAIQwCQAJAIAsNACAGIQEgCCEMA0AgAUGU8NeAAGoiDSAN/QACACIOIAogAUGU8NWAAGr9AAIAIAFBlPDZgABqIg39AAIAIg/95QEgAUGU8NOAAGr9AAIA/eYBIA4gAUGEsMCAAGr9AAIA/eYB/eUB/eYB/eQBIg79CwIAIA0gDyAKIA795gH95AH9CwIAIAFBEGohASAMQXxqIgwNAAsgCSEMIAcgCEYNAQsgDEECdCEBIAUgDGshDANAIAFBlPDXgABqIg0gDSoCACIQIAIgAUGU8NWAAGoqAgAgAUGU8NmAAGoiDSoCACIRkyABQZTw04AAaioCAJQgECABQYSwwIAAaioCAJSTlJIiEDgCACANIBEgAiAQlJI4AgAgAUEEaiEBIAxBf2oiDA0ACwsgBEEBaiIEIANHDQALIABBAnQhAUEAIQQDQAJAAkACQCABQZTw1YAAaioCACICIAFBlPDZgABqIgwqAgCTi0NvEgM7XUUNACABQZTw14AAaiINKgIAi0MK16M8XQ0BCyAEQQFqIQQMAQsgDUEANgIAIAwgAjgCAAsgAUEEaiEBIAdBf2oiBw0ACwsgBAsIAEGU8NWAAAsIAEGU8NeAAAsIAEGU8NmAAAsLDQEAQYCAwAALBD0K1z4AWQRuYW1lAAwLZW5naW5lLndhc20BOgsABWJveGVzAQFjAgVjZWxscwMFZmllbGQEBWh1bGxzBQFrBgZzb2Z0ZW4HBHN0ZXAIAXQJAXYKAXgJCAEABS5kYXRhAD4JcHJvZHVjZXJzAQxwcm9jZXNzZWQtYnkBBXJ1c3RjHjEuMTAwLjAgKDBlZjFiYzM4NiAyMDI2LTExLTA5KQCdAQ90YXJnZXRfZmVhdHVyZXMJKwtidWxrLW1lbW9yeSsPYnVsay1tZW1vcnktb3B0KxZjYWxsLWluZGlyZWN0LW92ZXJsb25nKwptdWx0aXZhbHVlKw9tdXRhYmxlLWdsb2JhbHMrE25vbnRyYXBwaW5nLWZwdG9pbnQrD3JlZmVyZW5jZS10eXBlcysIc2lnbi1leHQrB3NpbWQxMjg="),e=>e.charCodeAt(0)));var VN=(0,R1.createRoot)(document.getElementById("root")),ag=window.claude?.hot,M1=e=>VN.render((0,m.jsx)(HN,{saved:{...lg.get(),...e}}));ag?.ready?ag.ready(M1):M1(ag?.data);})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
