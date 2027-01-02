"use strict";(()=>{var V1=Object.create;var Ud=Object.defineProperty;var L1=Object.getOwnPropertyDescriptor;var P1=Object.getOwnPropertyNames;var _1=Object.getPrototypeOf,U1=Object.prototype.hasOwnProperty;var G1=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(a){throw n=[a],a}};var Ha=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Gd=(e,t)=>{for(var n in t)Ud(e,n,{get:t[n],enumerable:!0})},q1=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of P1(t))!U1.call(e,l)&&l!==n&&Ud(e,l,{get:()=>t[l],enumerable:!(a=L1(t,l))||a.enumerable});return e};var U=(e,t,n)=>(n=e!=null?V1(_1(e)):{},q1(t||!e||!e.__esModule?Ud(n,"default",{value:e,enumerable:!0}):n,e));var ce,P=G1(()=>{ce={api:{Button:`export declare function Button(props: ButtonProps): React.JSX.Element;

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
}`}}});var wg=Ha(fe=>{"use strict";P();var Xd=Symbol.for("react.transitional.element"),X1=Symbol.for("react.portal"),j1=Symbol.for("react.fragment"),F1=Symbol.for("react.strict_mode"),J1=Symbol.for("react.profiler"),K1=Symbol.for("react.consumer"),Y1=Symbol.for("react.context"),Q1=Symbol.for("react.forward_ref"),Z1=Symbol.for("react.suspense"),$1=Symbol.for("react.memo"),hg=Symbol.for("react.lazy"),W1=Symbol.for("react.activity"),eC=Symbol.for("react.view_transition"),dg=Symbol.iterator;function tC(e){return e===null||typeof e!="object"?null:(e=dg&&e[dg]||e["@@iterator"],typeof e=="function"?e:null)}var gg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},bg=Object.assign,vg={};function Si(e,t,n){this.props=e,this.context=t,this.refs=vg,this.updater=n||gg}Si.prototype.isReactComponent={};Si.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Si.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function yg(){}yg.prototype=Si.prototype;function jd(e,t,n){this.props=e,this.context=t,this.refs=vg,this.updater=n||gg}var Fd=jd.prototype=new yg;Fd.constructor=jd;bg(Fd,Si.prototype);Fd.isPureReactComponent=!0;var fg=Array.isArray;function Id(){}var Ke={H:null,A:null,T:null,S:null},Sg=Object.prototype.hasOwnProperty;function Jd(e,t,n){var a=n.ref;return{$$typeof:Xd,type:e,key:t,ref:a!==void 0?a:null,props:n}}function nC(e,t){return Jd(e.type,t,e.props)}function Kd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Xd}function aC(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var mg=/\/+/g;function qd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?aC(""+e.key):t.toString(36)}function lC(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Id,Id):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function yi(e,t,n,a,l){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Xd:case X1:i=!0;break;case hg:return i=e._init,yi(i(e._payload),t,n,a,l)}}if(i)return l=l(e),i=a===""?"."+qd(e,0):a,fg(l)?(n="",i!=null&&(n=i.replace(mg,"$&/")+"/"),yi(l,t,n,"",function(u){return u})):l!=null&&(Kd(l)&&(l=nC(l,n+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(mg,"$&/")+"/")+i)),t.push(l)),1;i=0;var r=a===""?".":a+":";if(fg(e))for(var s=0;s<e.length;s++)a=e[s],o=r+qd(a,s),i+=yi(a,t,n,o,l);else if(s=tC(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,o=r+qd(a,s++),i+=yi(a,t,n,o,l);else if(o==="object"){if(typeof e.then=="function")return yi(lC(e),t,n,a,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Bu(e,t,n){if(e==null)return e;var a=[],l=0;return yi(e,a,"","",function(o){return t.call(n,o,l++)}),a}function oC(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var pg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Cg(e){var t=Ke.T,n={};n.types=t!==null?t.types:null,Ke.T=n;try{var a=e(),l=Ke.S;l!==null&&l(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Id,pg)}catch(o){pg(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ke.T=t}}function xg(e){var t=Ke.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Cg(xg.bind(null,e))}var iC={map:Bu,forEach:function(e,t,n){Bu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Bu(e,function(){t++}),t},toArray:function(e){return Bu(e,function(t){return t})||[]},only:function(e){if(!Kd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};fe.Activity=W1;fe.Children=iC;fe.Component=Si;fe.Fragment=j1;fe.Profiler=J1;fe.PureComponent=jd;fe.StrictMode=F1;fe.Suspense=Z1;fe.ViewTransition=eC;fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ke;fe.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ke.H.useMemoCache(e)}};fe.addTransitionType=xg;fe.cache=function(e){return function(){return e.apply(null,arguments)}};fe.cacheSignal=function(){return null};fe.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=bg({},e.props),l=e.key;if(t!=null)for(o in t.key!==void 0&&(l=""+t.key),t)!Sg.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(a[o]=t[o]);var o=arguments.length-2;if(o===1)a.children=n;else if(1<o){for(var i=Array(o),r=0;r<o;r++)i[r]=arguments[r+2];a.children=i}return Jd(e.type,l,a)};fe.createContext=function(e){return e={$$typeof:Y1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:K1,_context:e},e};fe.createElement=function(e,t,n){var a,l={},o=null;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)Sg.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=t[a]);var i=arguments.length-2;if(i===1)l.children=n;else if(1<i){for(var r=Array(i),s=0;s<i;s++)r[s]=arguments[s+2];l.children=r}if(e&&e.defaultProps)for(a in i=e.defaultProps,i)l[a]===void 0&&(l[a]=i[a]);return Jd(e,o,l)};fe.createRef=function(){return{current:null}};fe.forwardRef=function(e){return{$$typeof:Q1,render:e}};fe.isValidElement=Kd;fe.lazy=function(e){return{$$typeof:hg,_payload:{_status:-1,_result:e},_init:oC}};fe.memo=function(e,t){return{$$typeof:$1,type:e,compare:t===void 0?null:t}};fe.startTransition=Cg;fe.unstable_useCacheRefresh=function(){return Ke.H.useCacheRefresh()};fe.use=function(e){return Ke.H.use(e)};fe.useActionState=function(e,t,n){return Ke.H.useActionState(e,t,n)};fe.useCallback=function(e,t){return Ke.H.useCallback(e,t)};fe.useContext=function(e){return Ke.H.useContext(e)};fe.useDebugValue=function(){};fe.useDeferredValue=function(e,t){return Ke.H.useDeferredValue(e,t)};fe.useEffect=function(e,t){return Ke.H.useEffect(e,t)};fe.useEffectEvent=function(e){return Ke.H.useEffectEvent(e)};fe.useId=function(){return Ke.H.useId()};fe.useImperativeHandle=function(e,t,n){return Ke.H.useImperativeHandle(e,t,n)};fe.useInsertionEffect=function(e,t){return Ke.H.useInsertionEffect(e,t)};fe.useLayoutEffect=function(e,t){return Ke.H.useLayoutEffect(e,t)};fe.useMemo=function(e,t){return Ke.H.useMemo(e,t)};fe.useOptimistic=function(e,t){return Ke.H.useOptimistic(e,t)};fe.useReducer=function(e,t,n){return Ke.H.useReducer(e,t,n)};fe.useRef=function(e){return Ke.H.useRef(e)};fe.useState=function(e){return Ke.H.useState(e)};fe.useSyncExternalStore=function(e,t,n){return Ke.H.useSyncExternalStore(e,t,n)};fe.useTransition=function(){return Ke.H.useTransition()};fe.version="19.3.1"});var Re=Ha((XN,Tg)=>{"use strict";P();Tg.exports=wg()});var zg=Ha(lt=>{"use strict";P();function $d(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,l=e[a];if(0<zu(l,t))e[a]=t,e[n]=l,n=a;else break e}}function Va(e){return e.length===0?null:e[0]}function Vu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,l=e.length,o=l>>>1;a<o;){var i=2*(a+1)-1,r=e[i],s=i+1,u=e[s];if(0>zu(r,n))s<l&&0>zu(u,r)?(e[a]=u,e[s]=n,a=s):(e[a]=r,e[i]=n,a=i);else if(s<l&&0>zu(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function zu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}lt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Eg=performance,lt.unstable_now=function(){return Eg.now()}):(Yd=Date,Ng=Yd.now(),lt.unstable_now=function(){return Yd.now()-Ng});var Eg,Yd,Ng,sl=[],Hl=[],rC=1,ea=null,dn=3,Wd=!1,Ir=!1,Xr=!1,ef=!1,Rg=typeof setTimeout=="function"?setTimeout:null,Ag=typeof clearTimeout=="function"?clearTimeout:null,kg=typeof setImmediate<"u"?setImmediate:null;function Hu(e){for(var t=Va(Hl);t!==null;){if(t.callback===null)Vu(Hl);else if(t.startTime<=e)Vu(Hl),t.sortIndex=t.expirationTime,$d(sl,t);else break;t=Va(Hl)}}function tf(e){if(Xr=!1,Hu(e),!Ir)if(Va(sl)!==null)Ir=!0,xi||(xi=!0,Ci());else{var t=Va(Hl);t!==null&&nf(tf,t.startTime-e)}}var xi=!1,jr=-1,Og=5,Dg=-1;function Bg(){return ef?!0:!(lt.unstable_now()-Dg<Og)}function Qd(){if(ef=!1,xi){var e=lt.unstable_now();Dg=e;var t=!0;try{e:{Ir=!1,Xr&&(Xr=!1,Ag(jr),jr=-1),Wd=!0;var n=dn;try{t:{for(Hu(e),ea=Va(sl);ea!==null&&!(ea.expirationTime>e&&Bg());){var a=ea.callback;if(typeof a=="function"){ea.callback=null,dn=ea.priorityLevel;var l=a(ea.expirationTime<=e);if(e=lt.unstable_now(),typeof l=="function"){ea.callback=l,Hu(e),t=!0;break t}ea===Va(sl)&&Vu(sl),Hu(e)}else Vu(sl);ea=Va(sl)}if(ea!==null)t=!0;else{var o=Va(Hl);o!==null&&nf(tf,o.startTime-e),t=!1}}break e}finally{ea=null,dn=n,Wd=!1}t=void 0}}finally{t?Ci():xi=!1}}}var Ci;typeof kg=="function"?Ci=function(){kg(Qd)}:typeof MessageChannel<"u"?(Zd=new MessageChannel,Mg=Zd.port2,Zd.port1.onmessage=Qd,Ci=function(){Mg.postMessage(null)}):Ci=function(){Rg(Qd,0)};var Zd,Mg;function nf(e,t){jr=Rg(function(){e(lt.unstable_now())},t)}lt.unstable_IdlePriority=5;lt.unstable_ImmediatePriority=1;lt.unstable_LowPriority=4;lt.unstable_NormalPriority=3;lt.unstable_Profiling=null;lt.unstable_UserBlockingPriority=2;lt.unstable_cancelCallback=function(e){e.callback=null};lt.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Og=0<e?Math.floor(1e3/e):5};lt.unstable_getCurrentPriorityLevel=function(){return dn};lt.unstable_next=function(e){switch(dn){case 1:case 2:case 3:var t=3;break;default:t=dn}var n=dn;dn=t;try{return e()}finally{dn=n}};lt.unstable_requestPaint=function(){ef=!0};lt.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=dn;dn=e;try{return t()}finally{dn=n}};lt.unstable_scheduleCallback=function(e,t,n){var a=lt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:rC++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>a?(e.sortIndex=n,$d(Hl,e),Va(sl)===null&&e===Va(Hl)&&(Xr?(Ag(jr),jr=-1):Xr=!0,nf(tf,n-a))):(e.sortIndex=l,$d(sl,e),Ir||Wd||(Ir=!0,xi||(xi=!0,Ci()))),e};lt.unstable_shouldYield=Bg;lt.unstable_wrapCallback=function(e){var t=dn;return function(){var n=dn;dn=t;try{return e.apply(this,arguments)}finally{dn=n}}}});var Vg=Ha((KN,Hg)=>{"use strict";P();Hg.exports=zg()});var _g=Ha(fn=>{"use strict";P();var sC=Re();function Pg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Vl(){}var bn={d:{f:Vl,r:function(){throw Error(Pg(522))},D:Vl,C:Vl,L:Vl,m:Vl,X:Vl,S:Vl,M:Vl},p:0,findDOMNode:null},uC=Symbol.for("react.portal"),cC=Symbol.for("react.recoverable"),Lg=Symbol.for("react.optimistic_key");function dC(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:uC,key:a==null?null:a===Lg?Lg:""+a,children:e,containerInfo:t,implementation:n}}var Fr=sC.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Lu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=bn;fn.browser=function(e){return{$$typeof:cC,_reason:e}};fn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Pg(299));return dC(e,t,null,n)};fn.flushSync=function(e){var t=Fr.T,n=bn.p;try{if(Fr.T=null,bn.p=2,e)return e()}finally{Fr.T=t,bn.p=n,bn.d.f()}};fn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,bn.d.C(e,t))};fn.prefetchDNS=function(e){typeof e=="string"&&bn.d.D(e)};fn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Lu(n,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?bn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:o}):n==="script"&&bn.d.X(e,{crossOrigin:a,integrity:l,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};fn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Lu(t.as,t.crossOrigin);bn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&bn.d.M(e)};fn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Lu(n,t.crossOrigin);bn.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};fn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Lu(t.as,t.crossOrigin);bn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else bn.d.m(e)};fn.requestFormReset=function(e){bn.d.r(e)};fn.unstable_batchedUpdates=function(e,t){return e(t)};fn.useFormState=function(e,t,n){return Fr.H.useFormState(e,t,n)};fn.useFormStatus=function(){return Fr.H.useHostTransitionStatus()};fn.version="19.3.1"});var af=Ha(($N,Gg)=>{"use strict";P();function Ug(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ug)}catch(e){console.error(e)}}Ug(),Gg.exports=_g()});var kS=Ha(vd=>{"use strict";P();var zt=Vg(),Nv=Re(),fC=af();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function kv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bs(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Mv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Rv(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function qg(e){if(Bs(e)!==e)throw Error(z(188))}function mC(e){var t=e.alternate;if(!t){if(t=Bs(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return qg(l),e;if(o===a)return qg(l),t;o=o.sibling}throw Error(z(188))}if(n.return!==a.return)n=l,a=o;else{for(var i=!1,r=l.child;r;){if(r===n){i=!0,n=l,a=o;break}if(r===a){i=!0,a=l,n=o;break}r=r.sibling}if(!i){for(r=o.child;r;){if(r===n){i=!0,n=o,a=l;break}if(r===a){i=!0,a=o,n=l;break}r=r.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==a)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function Av(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Av(e),t!==null)return t;e=e.sibling}return null}function Dn(e,t,n,a,l,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Dn(e.child,t,n,a,l,o))return!0;e=e.sibling}return!1}function Qo(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ig(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Ov(e){var t=[null,null],n=Qo(e);return n===null||Dv(t,e,n.child,{foundSelf:!1}),t}function Dv(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Dv(e,t,n.child,a))return!0;n=n.sibling}return!1}function Bt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var Ri=null,Vf=null;function pC(e,t,n){return e===n?!0:e===t?(Ri=e,!0):!1}function hC(e,t,n){return e===n?(Vf=e,!1):e===t?(Vf!==null&&(Ri=e),!0):!1}function Xg(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Lf(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var o=t;o;o=n(o))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Xe=Object.assign,gC=Symbol.for("react.element"),Pu=Symbol.for("react.transitional.element"),Wr=Symbol.for("react.portal"),Ai=Symbol.for("react.fragment"),Bv=Symbol.for("react.strict_mode"),Pf=Symbol.for("react.profiler"),zv=Symbol.for("react.consumer"),qa=Symbol.for("react.context"),Jm=Symbol.for("react.forward_ref"),_f=Symbol.for("react.suspense"),Uf=Symbol.for("react.suspense_list"),Km=Symbol.for("react.memo"),Ul=Symbol.for("react.lazy"),Gf=Symbol.for("react.activity"),bC=Symbol.for("react.legacy_hidden"),vC=Symbol.for("react.memo_cache_sentinel"),qf=Symbol.for("react.view_transition"),yC=Symbol.for("react.recoverable"),jg=Symbol.iterator;function Jr(e){return e===null||typeof e!="object"?null:(e=jg&&e[jg]||e["@@iterator"],typeof e=="function"?e:null)}var SC=Symbol.for("react.client.reference");function If(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===SC?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ai:return"Fragment";case Pf:return"Profiler";case Bv:return"StrictMode";case _f:return"Suspense";case Uf:return"SuspenseList";case Gf:return"Activity";case qf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Wr:return"Portal";case qa:return e.displayName||"Context";case zv:return(e._context.displayName||"Context")+".Consumer";case Jm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Km:return t=e.displayName||null,t!==null?t:If(e.type)||"Memo";case Ul:t=e._payload,e=e._init;try{return If(e(t))}catch{}}return null}var es=Array.isArray,re=Nv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De=fC.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Lo={pending:!1,data:null,method:null,action:null},Xf=[],Oi=-1;function Ya(e){return{current:e}}function $t(e){0>Oi||(e.current=Xf[Oi],Xf[Oi]=null,Oi--)}function Ze(e,t){Oi++,Xf[Oi]=e.current,e.current=t}var Fa=Ya(null),bs=Ya(null),Yl=Ya(null),Tc=Ya(null);function Ec(e,t){switch(Ze(Yl,t),Ze(bs,e),Ze(Fa,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ov(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ov(t),e=nS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}$t(Fa),Ze(Fa,e)}function Zi(){$t(Fa),$t(bs),$t(Yl)}function jf(e){var t=e.memoizedState;t!==null&&(rr._currentValue=t.memoizedState,Ze(Tc,e)),t=Fa.current;var n=nS(t,e.type);t!==n&&(Ze(bs,e),Ze(Fa,n))}function Nc(e){bs.current===e&&($t(Fa),$t(bs)),Tc.current===e&&($t(Tc),rr._currentValue=Lo)}var lf,Fg;function Pl(e){if(lf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);lf=t&&t[1]||"",Fg=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+lf+e+Fg}var of=!1;function rf(e,t){if(!e||of)return"";of=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(b){var f=b}Reflect.construct(e,[],p)}else{try{p.call()}catch(b){f=b}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(b){f=b}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(b){if(b&&f&&typeof b.stack=="string")return[b.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),i=o[0],r=o[1];if(i&&r){var s=i.split(`
`),u=r.split(`
`);for(l=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;l<u.length&&!u[l].includes("DetermineComponentFrameRoot");)l++;if(a===s.length||l===u.length)for(a=s.length-1,l=u.length-1;1<=a&&0<=l&&s[a]!==u[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==u[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==u[l]){var c=`
`+s[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=l);break}}}finally{of=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Pl(n):""}function CC(e,t){switch(e.tag){case 26:case 27:case 5:return Pl(e.type);case 16:return Pl("Lazy");case 13:return e.child!==t&&t!==null?Pl("Suspense Fallback"):Pl("Suspense");case 19:return Pl("SuspenseList");case 0:case 15:return rf(e.type,!1);case 11:return rf(e.type.render,!1);case 1:return rf(e.type,!0);case 31:return Pl("Activity");case 30:return Pl("ViewTransition");default:return""}}function Jg(e){try{var t="",n=null;do t+=CC(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ff=Object.prototype.hasOwnProperty,Ym=zt.unstable_scheduleCallback,sf=zt.unstable_cancelCallback,xC=zt.unstable_shouldYield,wC=zt.unstable_requestPaint,Fn=zt.unstable_now,TC=zt.unstable_getCurrentPriorityLevel,Hv=zt.unstable_ImmediatePriority,Vv=zt.unstable_UserBlockingPriority,kc=zt.unstable_NormalPriority,EC=zt.unstable_LowPriority,Lv=zt.unstable_IdlePriority,NC=zt.log,kC=zt.unstable_setDisableYieldValue,zs=null,Jn=null;function Il(e){if(typeof NC=="function"&&kC(e),Jn&&typeof Jn.setStrictMode=="function")try{Jn.setStrictMode(zs,e)}catch{}}var Kn=Math.clz32?Math.clz32:AC,MC=Math.log,RC=Math.LN2;function AC(e){return e>>>=0,e===0?32:31-(MC(e)/RC|0)|0}var _u=256,Uu=262144,Gu=4194304;function Do(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Wc(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var r=a&134217727;return r!==0?(a=r&~o,a!==0?l=Do(a):(i&=r,i!==0?l=Do(i):n||(n=r&~e,n!==0&&(l=Do(n))))):(r=a&~o,r!==0?l=Do(r):i!==0?l=Do(i):n||(n=a&~e,n!==0&&(l=Do(n)))),l===0?0:t!==0&&t!==l&&(t&o)===0&&(o=l&-l,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:l}function Hs(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Pv(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Kn(n),l=1<<a;t|=e[a],n&=~l}return t}function OC(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _v(){var e=Gu;return Gu<<=1,(Gu&62914560)===0&&(Gu=4194304),e}function uf(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Vs(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function DC(e,t,n,a,l,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=i&~n;0<n;){var c=31-Kn(n),p=1<<c;r[c]=0,s[c]=-1;var f=u[c];if(f!==null)for(u[c]=null,c=0;c<f.length;c++){var d=f[c];d!==null&&(d.lane&=-536870913)}n&=~p}a!==0&&Uv(e,a,0),o!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function Uv(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Kn(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Gv(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Kn(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function qv(e,t){var n=t&-t;return n=(n&42)!==0?1:Qm(n),(n&(e.suspendedLanes|t))!==0?0:n}function Qm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Zm(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Iv(){var e=De.p;return e!==0?e:(e=window.event,e===void 0?32:TS(e.type))}function Kg(e,t){var n=De.p;try{return De.p=e,t()}finally{De.p=n}}var Cl=Math.random().toString(36).slice(2),Qt="__reactFiber$"+Cl,Bn="__reactProps$"+Cl,cr="__reactContainer$"+Cl,Yg="__reactEvents$"+Cl,BC="__reactListeners$"+Cl,zC="__reactHandles$"+Cl,Qg="__reactResources$"+Cl,Ls="__reactMarker$"+Cl,Mc="__reactLoad$"+Cl;function ed(e){delete e[Qt],delete e[Bn],delete e[BC],delete e[zC]}function Ho(e){var t;if(t=e[Qt])return t;for(var n=e.parentNode;n;){if(t=n[cr]||n[Qt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=mv(e);e!==null;){if(n=e[Qt])return n;e=mv(e)}return t}e=n,n=e.parentNode}return null}function dr(e){if(e=e[Qt]||e[cr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ts(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function Gi(e){var t=e[Qg];return t||(t=e[Qg]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function It(e){e[Ls]=!0}function Xv(e){e[Mc]=void 0}var jv=new Set,Fv={};function Zo(e,t){$i(e,t),$i(e+"Capture",t)}function $i(e,t){for(Fv[e]=t,e=0;e<t.length;e++)jv.add(t[e])}var HC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Zg={},$g={};function VC(e){return Ff.call($g,e)?!0:Ff.call(Zg,e)?!1:HC.test(e)?$g[e]=!0:(Zg[e]=!0,!1)}var Ae=!1;function Wg(){var e=Ae;return Ae=!1,e}function oc(e,t,n){if(VC(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function qu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function ul(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function qn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Jv(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function LC(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Jf(e){if(!e._valueTracker){var t=Jv(e)?"checked":"value";e._valueTracker=LC(e,t,""+e[t])}}function Kv(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Jv(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var PC=/[\n"\\]/g;function oa(e){return e.replace(PC,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Kf(e,t,n,a,l,o,i,r){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+qn(t)):e.value!==""+qn(t)&&(e.value=""+qn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?cf(e,qn(e.value)):cf(e,qn(t)):n!=null?cf(e,qn(n)):a!=null&&e.removeAttribute("value"),l==null&&o!=null&&(e.defaultChecked=!!o),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+qn(r):e.removeAttribute("name")}function Yv(e,t,n,a,l,o,i,r){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){Jf(e);return}n=n!=null?""+qn(n):"",t=t!=null?""+qn(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=r?e.checked:!!a,e.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),Jf(e)}function cf(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function qi(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+qn(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Qv(e,t,n){if(t!=null&&(t=""+qn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+qn(n):""}function Zv(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(z(92));if(es(a)){if(1<a.length)throw Error(z(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=qn(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Jf(e)}function Wi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _C=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function eb(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||_C.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function $v(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ae=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(eb(e,l,a),Ae=!0)}else for(var o in t)t.hasOwnProperty(o)&&eb(e,o,t[o])}function $m(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var UC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),GC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ic(e){return GC.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ia(){}var Yf=null;function Wm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Di=null,Ii=null;function tb(e){var t=dr(e);if(t&&(e=t.stateNode)){var n=e[Bn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Kf(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+oa(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[Bn]||null;if(!l)throw Error(z(90));Kf(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Kv(a)}break e;case"textarea":Qv(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&qi(e,!!n.multiple,t,!1)}}}var df=!1;function Wv(e,t,n){if(df)return e(t,n);df=!0;try{var a=e(t);return a}finally{if(df=!1,(Di!==null||Ii!==null)&&(pd(),Di&&(t=Di,e=Ii,Ii=Di=null,tb(t),e)))for(t=0;t<e.length;t++)tb(e[t])}}function vs(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Bn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var hl=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qf=!1;if(hl)try{wi={},Object.defineProperty(wi,"passive",{get:function(){Qf=!0}}),window.addEventListener("test",wi,wi),window.removeEventListener("test",wi,wi)}catch{Qf=!1}var wi,Xl=null,ep=null,rc=null;function ey(){if(rc)return rc;var e,t=ep,n=t.length,a,l="value"in Xl?Xl.value:Xl.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(a=1;a<=i&&t[n-a]===l[o-a];a++);return rc=l.slice(e,1<a?1-a:void 0)}function sc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Iu(){return!0}function nb(){return!1}function Cn(e){function t(n,a,l,o,i){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(o):o[r]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Iu:nb,this.isPropagationStopped=nb,this}return Xe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Iu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Iu)},persist:function(){},isPersistent:Iu}),t}var co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},td=Cn(co),Ps=Xe({},co,{view:0,detail:0}),qC=Cn(Ps),ff,mf,Kr,nd=Xe({},Ps,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Kr&&(Kr&&e.type==="mousemove"?(ff=e.screenX-Kr.screenX,mf=e.screenY-Kr.screenY):mf=ff=0,Kr=e),ff)},movementY:function(e){return"movementY"in e?e.movementY:mf}}),ab=Cn(nd),IC=Xe({},nd,{dataTransfer:0}),XC=Cn(IC),jC=Xe({},Ps,{relatedTarget:0}),pf=Cn(jC),FC=Xe({},co,{animationName:0,elapsedTime:0,pseudoElement:0}),JC=Cn(FC),KC=Xe({},co,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),YC=Cn(KC),QC=Xe({},co,{data:0}),lb=Cn(QC),ZC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$C={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},WC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ex(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=WC[e])?!!t[e]:!1}function tp(){return ex}var tx=Xe({},Ps,{key:function(e){if(e.key){var t=ZC[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=sc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?$C[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tp,charCode:function(e){return e.type==="keypress"?sc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?sc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),nx=Cn(tx),ax=Xe({},nd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ob=Cn(ax),lx=Xe({},co,{submitter:0}),ox=Cn(lx),ix=Xe({},Ps,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tp}),rx=Cn(ix),sx=Xe({},co,{propertyName:0,elapsedTime:0,pseudoElement:0}),ux=Cn(sx),cx=Xe({},nd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),dx=Cn(cx),fx=Xe({},co,{newState:0,oldState:0,source:0}),mx=Cn(fx),px=[9,13,27,32],np=hl&&"CompositionEvent"in window,ls=null;hl&&"documentMode"in document&&(ls=document.documentMode);var hx=hl&&"TextEvent"in window&&!ls,ty=hl&&(!np||ls&&8<ls&&11>=ls),ib=" ",rb=!1;function ny(e,t){switch(e){case"keyup":return px.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ay(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Bi=!1;function gx(e,t){switch(e){case"compositionend":return ay(t);case"keypress":return t.which!==32?null:(rb=!0,ib);case"textInput":return e=t.data,e===ib&&rb?null:e;default:return null}}function bx(e,t){if(Bi)return e==="compositionend"||!np&&ny(e,t)?(e=ey(),rc=ep=Xl=null,Bi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ty&&t.locale!=="ko"?null:t.data;default:return null}}var vx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sb(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!vx[e.type]:t==="textarea"}function ly(e,t,n,a){Di?Ii?Ii.push(a):Ii=[a]:Di=a,t=Qc(t,"onChange"),0<t.length&&(n=new td("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var os=null,ys=null;function yx(e){W0(e,0)}function ad(e){var t=ts(e);if(Kv(t))return e}function ub(e,t){if(e==="change")return t}var oy=!1;hl&&(hl?(ju="oninput"in document,ju||(hf=document.createElement("div"),hf.setAttribute("oninput","return;"),ju=typeof hf.oninput=="function"),Xu=ju):Xu=!1,oy=Xu&&(!document.documentMode||9<document.documentMode));var Xu,ju,hf;function cb(){os&&(os.detachEvent("onpropertychange",iy),ys=os=null)}function iy(e){if(e.propertyName==="value"&&ad(ys)){var t=[];ly(t,ys,e,Wm(e)),Wv(yx,t)}}function Sx(e,t,n){e==="focusin"?(cb(),os=t,ys=n,os.attachEvent("onpropertychange",iy)):e==="focusout"&&cb()}function Cx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ad(ys)}function xx(e,t){if(e==="click")return ad(t)}function wx(e,t){if(e==="input"||e==="change")return ad(t)}function Tx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Qn=typeof Object.is=="function"?Object.is:Tx;function Ss(e,t){if(Qn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Ff.call(t,l)||!Qn(e[l],t[l]))return!1}return!0}function Zf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function db(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function fb(e,t){var n=db(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=db(n)}}function ry(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ry(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function sy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zf(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zf(e.document)}return t}function ap(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Ex=hl&&"documentMode"in document&&11>=document.documentMode,zi=null,$f=null,is=null,Wf=!1;function mb(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Wf||zi==null||zi!==Zf(a)||(a=zi,"selectionStart"in a&&ap(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),is&&Ss(is,a)||(is=a,a=Qc($f,"onSelect"),0<a.length&&(t=new td("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=zi)))}function Ao(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Hi={animationend:Ao("Animation","AnimationEnd"),animationiteration:Ao("Animation","AnimationIteration"),animationstart:Ao("Animation","AnimationStart"),transitionrun:Ao("Transition","TransitionRun"),transitionstart:Ao("Transition","TransitionStart"),transitioncancel:Ao("Transition","TransitionCancel"),transitionend:Ao("Transition","TransitionEnd")},gf={},uy={};hl&&(uy=document.createElement("div").style,"AnimationEvent"in window||(delete Hi.animationend.animation,delete Hi.animationiteration.animation,delete Hi.animationstart.animation),"TransitionEvent"in window||delete Hi.transitionend.transition);function $o(e){if(gf[e])return gf[e];if(!Hi[e])return e;var t=Hi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in uy)return gf[e]=t[n];return e}var cy=$o("animationend"),dy=$o("animationiteration"),fy=$o("animationstart"),Nx=$o("transitionrun"),kx=$o("transitionstart"),Mx=$o("transitioncancel"),my=$o("transitionend"),py=new Map,em="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");em.push("scrollEnd");function Ea(e,t){py.set(e,t),Zo(t,[e])}var Rx=0;function gl(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ta.identifierPrefix;var n=Rx++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function pb(e){if(e==null||typeof e=="string")return e;var t=null,n=Qi;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function xl(e,t){return e=pb(e),t=pb(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Rc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},na=[],Vi=0,lp=0;function ld(){for(var e=Vi,t=lp=Vi=0;t<e;){var n=na[t];na[t++]=null;var a=na[t];na[t++]=null;var l=na[t];na[t++]=null;var o=na[t];if(na[t++]=null,a!==null&&l!==null){var i=a.pending;i===null?l.next=l:(l.next=i.next,i.next=l),a.pending=l}o!==0&&hy(n,l,o)}}function od(e,t,n,a){na[Vi++]=e,na[Vi++]=t,na[Vi++]=n,na[Vi++]=a,lp|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function op(e,t,n,a){return od(e,t,n,a),Ac(e)}function Wo(e,t){return od(e,null,null,t),Ac(e)}function hy(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(l=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,l&&t!==null&&(l=31-Kn(n),e=o.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),o):null}function Ac(e){if(50<gs)throw gs=0,vc=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Li={};function Ax(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function An(e,t,n,a){return new Ax(e,t,n,a)}function ip(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ml(e,t){var n=e.alternate;return n===null?(n=An(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function gy(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function uc(e,t,n,a,l,o){var i=0;if(a=e,typeof a=="function")ip(a)&&(i=1);else if(typeof a=="string")i=nT(e,n,Fa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Gf:return e=An(31,n,t,l),e.elementType=Gf,e.lanes=o,e;case Ai:return Po(n.children,l,o,t);case Bv:i=8,l|=24;break;case Pf:return e=An(12,n,t,l|2),e.elementType=Pf,e.lanes=o,e;case _f:return e=An(13,n,t,l),e.elementType=_f,e.lanes=o,e;case Uf:return e=An(19,n,t,l),e.elementType=Uf,e.lanes=o,e;case bC:case qf:return e=l|32,e=An(30,n,t,e),e.elementType=qf,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case qa:i=10;break e;case zv:i=9;break e;case Jm:i=11;break e;case Km:i=14;break e;case Ul:i=16,a=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),a=null}return t=An(i,n,t,l),t.elementType=e,t.type=a,t.lanes=o,t}function Po(e,t,n,a){return e=An(7,e,a,t),e.lanes=n,e}function bf(e,t,n){return e=An(6,e,null,t),e.lanes=n,e}function by(e){var t=An(18,null,null,0);return t.stateNode=e,t}function vf(e,t,n){return t=An(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var hb=new WeakMap;function ia(e,t){if(typeof e=="object"&&e!==null){var n=hb.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Jg(t)},hb.set(e,t),t)}return{value:e,source:t,stack:Jg(t)}}var Pi=[],_i=0,Oc=null,Cs=0,aa=[],la=0,oo=null,Xa=1,ja="";function dl(e,t){Pi[_i++]=Cs,Pi[_i++]=Oc,Oc=e,Cs=t}function vy(e,t,n){aa[la++]=Xa,aa[la++]=ja,aa[la++]=oo,oo=e;var a=Xa;e=ja;var l=32-Kn(a)-1;a&=~(1<<l),n+=1;var o=32-Kn(t)+l;if(30<o){var i=l-l%5;o=(a&(1<<i)-1).toString(32),a>>=i,l-=i,Xa=1<<32-Kn(t)+l|n<<l|a,ja=o+e}else Xa=1<<o|n<<l|a,ja=e}function id(e){e.return!==null&&(dl(e,1),vy(e,1,0))}function rp(e){for(;e===Oc;)Oc=Pi[--_i],Pi[_i]=null,Cs=Pi[--_i],Pi[_i]=null;for(;e===oo;)oo=aa[--la],aa[la]=null,ja=aa[--la],aa[la]=null,Xa=aa[--la],aa[la]=null}function yy(e,t){aa[la++]=Xa,aa[la++]=ja,aa[la++]=oo,Xa=t.id,ja=t.overflow,oo=e}var Xt=null,Qe=null,ve=!1,Ql=null,ra=!1,tm=Error(z(519));function io(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xs(ia(t,e)),tm}function gb(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Qt]=e,t[Bn]=a,n){case"dialog":xe("cancel",t),xe("close",t);break;case"iframe":case"object":case"embed":xe("load",t);break;case"video":case"audio":for(n=0;n<Ns.length;n++)xe(Ns[n],t);break;case"source":xe("error",t);break;case"img":case"image":case"link":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"input":xe("invalid",t),Yv(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":xe("invalid",t);break;case"textarea":xe("invalid",t),Zv(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||tS(t.textContent,n)?(a.popover!=null&&(xe("beforetoggle",t),xe("toggle",t)),a.onScroll!=null&&xe("scroll",t),a.onScrollEnd!=null&&xe("scrollend",t),a.onClick!=null&&(t.onclick=Ia),t=!0):t=!1,t||io(e,!0)}function Dc(e){for(Xt=e.return;Xt;)switch(Xt.tag){case 5:case 31:case 13:ra=!1;return;case 27:case 3:ra=!0;return;default:Xt=Xt.return}}function Ti(e){if(e!==Xt)return!1;if(!ve)return Dc(e),ve=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||_m(e.type,e.memoizedProps)),n=!n),n&&Qe&&io(e),Dc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Qe=fv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Qe=fv(e)}else t===27?(t=Qe,fo(e.type)?(e=Im,Im=null,Qe=e):Qe=t):Qe=Xt?sa(e.stateNode.nextSibling):null;return!0}function qo(){Qe=Xt=null,ve=!1}function yf(){var e=Ql;return e!==null&&(Mn===null?Mn=e:Mn.push.apply(Mn,e),Ql=null),e}function xs(e){Ql===null?Ql=[e]:Ql.push(e)}var nm=Ya(null),ei=null,fl=null;function jl(e,t,n){Ze(nm,t._currentValue),t._currentValue=n}function pl(e){e._currentValue=nm.current,$t(nm)}function cc(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function am(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var o=l.dependencies;if(o!==null){var i=l.child;o=o.firstContext;e:for(;o!==null;){var r=o;o=l;for(var s=0;s<t.length;s++)if(r.context===t[s]){o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),cc(o.return,n,e),a||(i=null);break e}o=r.next}}else if(l.tag===18){if(i=l.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),cc(i,n,e),i=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,i=l.alternate,i!==null&&(i.lanes|=n),cc(l.return,n,e),i=l.child,i=i!==null?i.sibling:null):i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===e){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}}function Io(e,t,n,a){e=null;for(var l=t,o=!1;l!==null;){if(!o){if((l.flags&524288)!==0)o=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var i=l.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var r=l.type;Qn(l.pendingProps.value,i.value)||(e!==null?e.push(r):e=[r])}}else if(l===Tc.current){if(i=l.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(rr):e=[rr])}l=l.return}return e!==null&&am(t,e,n,a),t.flags|=262144,e!==null}function Bc(e){for(e=e.firstContext;e!==null;){if(!Qn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Xo(e){ei=e,fl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Zt(e){return Sy(ei,e)}function Fu(e,t){return ei===null&&Xo(e),Sy(e,t)}function Sy(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},fl===null){if(e===null)throw Error(z(308));fl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else fl=fl.next=t;return n}var Ox=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Dx=zt.unstable_scheduleCallback,Bx=zt.unstable_NormalPriority,Nt={$$typeof:qa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sp(){return{controller:new Ox,data:new Map,refCount:0}}function _s(e){e.refCount--,e.refCount===0&&Dx(Bx,function(){e.controller.abort()})}function bb(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var ns=null;function zx(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var rs=null,lm=0,jo=0,Xi=null;function Hx(e,t){if(rs===null){var n=rs=[];lm=0,jo=Vp(),Xi={status:"pending",value:void 0,then:function(a){n.push(a)}}}return lm++,t.then(vb,vb),t}function vb(){if(--lm===0&&(ns=null,rs!==null)){Xi!==null&&(Xi.status="fulfilled");var e=rs;rs=null,jo=0,Xi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Vx(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var yb=re.S;re.S=function(e,t){if(P0=Fn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Hx(e,t),ns!==null)for(var n=lr;n!==null;)bb(n,ns),n=n.next;if(n=e.types,n!==null){for(var a=lr;a!==null;)bb(a,n),a=a.next;if(jo!==0){a=ns,a===null&&(a=ns=[]);for(var l=0;l<n.length;l++){var o=n[l];a.indexOf(o)===-1&&a.push(o)}}}yb!==null&&yb(e,t)};var _o=Ya(null);function up(){var e=_o.current;return e!==null?e:Ie.pooledCache}function dc(e,t){t===null?Ze(_o,_o.current):Ze(_o,t.pool)}function Cy(){var e=up();return e===null?null:{parent:Nt._currentValue,pool:e}}var fr=Error(z(460)),cp=Error(z(474)),rd=Error(z(542)),zc={then:function(){}};function Sb(e){return e=e.status,e==="fulfilled"||e==="rejected"}function xy(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ia,Ia),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,xb(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(Ia,Ia);else{if(e=Ie,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,xb(e),e}throw Uo=t,fr}}function Bo(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Uo=n,fr):n}}var Uo=null;function Cb(){if(Uo===null)throw Error(z(459));var e=Uo;return Uo=null,e}function xb(e){if(e===fr||e===rd)throw Error(z(483))}var ji=null,ws=0;function Ju(e){var t=ws;return ws+=1,ji===null&&(ji=[]),xy(ji,e,t)}function Ll(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ku(e,t){throw t.$$typeof===gC?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function wy(e){function t(h,v){if(e){var S=h.deletions;S===null?(h.deletions=[v],h.flags|=16):S.push(v)}}function n(h,v){if(!e)return null;for(;v!==null;)t(h,v),v=v.sibling;return null}function a(h){for(var v=new Map;h!==null;)h.key===null?v.set(h.index,h):v.set(h.key,h),h=h.sibling;return v}function l(h,v){return h=ml(h,v),h.index=0,h.sibling=null,h}function o(h,v,S){return h.index=S,e?(S=h.alternate,S!==null?(S=S.index,S<v?(h.flags|=2,v):S):(h.flags|=134217730,v)):(h.flags|=1048576,v)}function i(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function r(h,v,S,y){return v===null||v.tag!==6?(v=bf(S,h.mode,y),v.return=h,v):(v=l(v,S),v.return=h,v)}function s(h,v,S,y){var C=S.type;return C===Ai?(h=c(h,v,S.props.children,y,S.key),Ll(h,S),h):v!==null&&(v.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ul&&Bo(C)===v.type)?(v=l(v,S.props),Ll(v,S),v.return=h,v):(v=uc(S.type,S.key,S.props,null,h.mode,y),Ll(v,S),v.return=h,v)}function u(h,v,S,y){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=vf(S,h.mode,y),v.return=h,v):(v=l(v,S.children||[]),v.return=h,v)}function c(h,v,S,y,C){return v===null||v.tag!==7?(v=Po(S,h.mode,y,C),v.return=h,v):(v=l(v,S),v.return=h,v)}function p(h,v,S){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=bf(""+v,h.mode,S),v.return=h,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Pu:return S=uc(v.type,v.key,v.props,null,h.mode,S),Ll(S,v),S.return=h,S;case Wr:return v=vf(v,h.mode,S),v.return=h,v;case Ul:return v=Bo(v),p(h,v,S)}if(es(v)||Jr(v))return v=Po(v,h.mode,S,null),v.return=h,v;if(typeof v.then=="function")return p(h,Ju(v),S);if(v.$$typeof===qa)return p(h,Fu(h,v),S);Ku(h,v)}return null}function f(h,v,S,y){var C=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return C!==null?null:r(h,v,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Pu:return S.key===C?s(h,v,S,y):null;case Wr:return S.key===C?u(h,v,S,y):null;case Ul:return S=Bo(S),f(h,v,S,y)}if(es(S)||Jr(S))return C!==null?null:c(h,v,S,y,null);if(typeof S.then=="function")return f(h,v,Ju(S),y);if(S.$$typeof===qa)return f(h,v,Fu(h,S),y);Ku(h,S)}return null}function d(h,v,S,y,C){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(S)||null,r(v,h,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Pu:return h=h.get(y.key===null?S:y.key)||null,s(v,h,y,C);case Wr:return h=h.get(y.key===null?S:y.key)||null,u(v,h,y,C);case Ul:return y=Bo(y),d(h,v,S,y,C)}if(es(y)||Jr(y))return h=h.get(S)||null,c(v,h,y,C,null);if(typeof y.then=="function")return d(h,v,S,Ju(y),C);if(y.$$typeof===qa)return d(h,v,S,Fu(v,y),C);Ku(v,y)}return null}function b(h,v,S,y){for(var C=null,O=null,A=v,R=v=0,N=null;A!==null&&R<S.length;R++){A.index>R?(N=A,A=null):N=A.sibling;var T=f(h,A,S[R],y);if(T===null){A===null&&(A=N);break}e&&A&&T.alternate===null&&t(h,A),v=o(T,v,R),O===null?C=T:O.sibling=T,O=T,A=N}if(R===S.length)return n(h,A),ve&&dl(h,R),C;if(A===null){for(;R<S.length;R++)A=p(h,S[R],y),A!==null&&(v=o(A,v,R),O===null?C=A:O.sibling=A,O=A);return ve&&dl(h,R),C}for(A=a(A);R<S.length;R++)N=d(A,h,R,S[R],y),N!==null&&(e&&(T=N.alternate,T!==null&&A.delete(T.key===null?R:T.key)),v=o(N,v,R),O===null?C=N:O.sibling=N,O=N);return e&&A.forEach(function(g){return t(h,g)}),ve&&dl(h,R),C}function x(h,v,S,y){if(S==null)throw Error(z(151));for(var C=null,O=null,A=v,R=v=0,N=null,T=S.next();A!==null&&!T.done;R++,T=S.next()){A.index>R?(N=A,A=null):N=A.sibling;var g=f(h,A,T.value,y);if(g===null){A===null&&(A=N);break}e&&A&&g.alternate===null&&t(h,A),v=o(g,v,R),O===null?C=g:O.sibling=g,O=g,A=N}if(T.done)return n(h,A),ve&&dl(h,R),C;if(A===null){for(;!T.done;R++,T=S.next())T=p(h,T.value,y),T!==null&&(v=o(T,v,R),O===null?C=T:O.sibling=T,O=T);return ve&&dl(h,R),C}for(A=a(A);!T.done;R++,T=S.next())T=d(A,h,R,T.value,y),T!==null&&(e&&(N=T.alternate,N!==null&&A.delete(N.key===null?R:N.key)),v=o(T,v,R),O===null?C=T:O.sibling=T,O=T);return e&&A.forEach(function(D){return t(h,D)}),ve&&dl(h,R),C}function w(h,v,S,y){if(typeof S=="object"&&S!==null&&S.type===Ai&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Pu:e:{for(var C=S.key;v!==null;){if(v.key===C){if(C=S.type,C===Ai){if(v.tag===7){n(h,v.sibling),y=l(v,S.props.children),Ll(y,S),y.return=h,h=y;break e}}else if(v.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ul&&Bo(C)===v.type){n(h,v.sibling),y=l(v,S.props),Ll(y,S),y.return=h,h=y;break e}n(h,v);break}else t(h,v);v=v.sibling}S.type===Ai?(y=Po(S.props.children,h.mode,y,S.key),Ll(y,S),y.return=h,h=y):(y=uc(S.type,S.key,S.props,null,h.mode,y),Ll(y,S),y.return=h,h=y)}return i(h);case Wr:e:{for(C=S.key;v!==null;){if(v.key===C)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){n(h,v.sibling),y=l(v,S.children||[]),y.return=h,h=y;break e}else{n(h,v);break}else t(h,v);v=v.sibling}y=vf(S,h.mode,y),y.return=h,h=y}return i(h);case Ul:return S=Bo(S),w(h,v,S,y)}if(es(S))return b(h,v,S,y);if(Jr(S)){if(C=Jr(S),typeof C!="function")throw Error(z(150));return S=C.call(S),x(h,v,S,y)}if(typeof S.then=="function")return w(h,v,Ju(S),y);if(S.$$typeof===qa)return w(h,v,Fu(h,S),y);Ku(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,v!==null&&v.tag===6?(n(h,v.sibling),y=l(v,S),y.return=h,h=y):(n(h,v),y=bf(S,h.mode,y),y.return=h,h=y),i(h)):n(h,v)}return function(h,v,S,y){try{ws=0;var C=w(h,v,S,y);return ji=null,C}catch(A){if(A===fr||A===rd)throw A;var O=An(29,A,null,h.mode);return O.lanes=y,O.return=h,O}}}var Fo=wy(!0),Ty=wy(!1),Gl=!1;function dp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function om(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Zl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function $l(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Oe&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=Ac(e),hy(e,null,n),t}return od(e,a,t,n),Ac(e)}function ss(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Gv(e,n)}}function Sf(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var im=!1;function us(){if(im){var e=Xi;if(e!==null)throw e}}function cs(e,t,n,a){im=!1;var l=e.updateQueue;Gl=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,r=l.shared.pending;if(r!==null){l.shared.pending=null;var s=r,u=s.next;s.next=null,i===null?o=u:i.next=u,i=s;var c=e.alternate;c!==null&&(c=c.updateQueue,r=c.lastBaseUpdate,r!==i&&(r===null?c.firstBaseUpdate=u:r.next=u,c.lastBaseUpdate=s))}if(o!==null){var p=l.baseState;i=0,c=u=s=null,r=o;do{var f=r.lane&-536870913,d=f!==r.lane;if(d?(Ne&f)===f:(a&f)===f){f!==0&&f===jo&&(im=!0),c!==null&&(c=c.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var b=e,x=r;f=t;var w=n;switch(x.tag){case 1:if(b=x.payload,typeof b=="function"){p=b.call(w,p,f);break e}p=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=x.payload,f=typeof b=="function"?b.call(w,p,f):b,f==null)break e;p=Xe({},p,f);break e;case 2:Gl=!0}}f=r.callback,f!==null&&(e.flags|=64,d&&(e.flags|=8192),d=l.callbacks,d===null?l.callbacks=[f]:d.push(f))}else d={lane:f,tag:r.tag,payload:r.payload,callback:r.callback,next:null},c===null?(u=c=d,s=p):c=c.next=d,i|=f;if(r=r.next,r===null){if(r=l.shared.pending,r===null)break;d=r,r=d.next,d.next=null,l.lastBaseUpdate=d,l.shared.pending=null}}while(!0);c===null&&(s=p),l.baseState=s,l.firstBaseUpdate=u,l.lastBaseUpdate=c,o===null&&(l.shared.lanes=0),uo|=i,e.lanes=i,e.memoizedState=p}}function Ey(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function Ny(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ey(n[e],t)}var ro=Ya(null),Hc=Ya(0);function wb(e,t){e=Sl,Ze(Hc,e),Ze(ro,t),Sl=e|t.baseLanes}function rm(){Ze(Hc,Sl),Ze(ro,ro.current)}function fp(){Sl=Hc.current,$t(ro),$t(Hc)}var tn=Ya(null),mn=null;function Wl(e){var t=e.alternate;Ze(Wt,Wt.current&1),Ze(tn,e),mn===null&&(t===null||ro.current!==null||t.memoizedState!==null)&&(mn=e)}function sm(e){Ze(Wt,Wt.current),Ze(tn,e),mn===null&&(mn=e)}function ky(e){e.tag===22?(Ze(Wt,Wt.current),Ze(tn,e),mn===null&&(mn=e)):eo()}function eo(){Ze(Wt,Wt.current),Ze(tn,tn.current)}function In(e){$t(tn),mn===e&&(mn=null),$t(Wt)}var Wt=Ya(0);function Ts(e,t){Ze(tn,tn.current),Ze(Wt,t)}function mp(e){$t(Wt),$t(tn),mn===e&&(mn=null)}function Vc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||qm(n)||Up(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var bl=0,pe=null,Ge=null,Et=null,Lc=!1,Fi=!1,Jo=!1,Pc=0,Es=0,Ji=null,Lx=0;function gt(){throw Error(z(321))}function pp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Qn(e[n],t[n]))return!1;return!0}function hp(e,t,n,a,l,o){return bl=o,pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,re.H=e===null||e.memoizedState===null?l0:o0,Jo=!1,o=n(a,l),Jo=!1,Fi&&(o=Ry(t,n,a,l)),My(e),o}function My(e){re.H=_c;var t=Ge!==null&&Ge.next!==null;if(bl=0,Et=Ge=pe=null,Lc=!1,Es=0,Ji=null,t)throw Error(z(300));e===null||kt||(e=e.dependencies,e!==null&&Bc(e)&&(kt=!0))}function Ry(e,t,n,a){pe=e;var l=0;do{if(Fi&&(Ji=null),Es=0,Fi=!1,25<=l)throw Error(z(301));if(l+=1,Et=Ge=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}re.H=jx,o=t(n,a)}while(Fi);return o}function Px(){var e=re.H,t=e.useState()[0];return t=typeof t.then=="function"?Us(t):t,e=e.useState()[0],(Ge!==null?Ge.memoizedState:null)!==e&&(pe.flags|=1024),t}function gp(){var e=Pc!==0;return Pc=0,e}function bp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function vp(e){if(Lc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Lc=!1}bl=0,Et=Ge=pe=null,Fi=!1,Es=Pc=0,Ji=null}function Sn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Et===null?pe.memoizedState=Et=e:Et=Et.next=e,Et}function xt(){if(Ge===null){var e=pe.alternate;e=e!==null?e.memoizedState:null}else e=Ge.next;var t=Et===null?pe.memoizedState:Et.next;if(t!==null)Et=t,Ge=e;else{if(e===null)throw pe.alternate===null?Error(z(467)):Error(z(310));Ge=e,e={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},Et===null?pe.memoizedState=Et=e:Et=Et.next=e}return Et}function sd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Us(e){var t=Es;return Es+=1,Ji===null&&(Ji=[]),e=xy(Ji,e,t),t=pe,(Et===null?t.memoizedState:Et.next)===null&&(t=t.alternate,re.H=t===null||t.memoizedState===null?l0:o0),e}function ud(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Us(e);if(e.$$typeof===yC)return;if(e.$$typeof===qa)return Zt(e)}throw Error(z(438,String(e)))}function yp(e){var t=null,n=pe.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=pe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=sd(),pe.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=vC;return t.index++,n}function vl(e,t){return typeof t=="function"?t(e):t}function fc(e){var t=xt();return Sp(t,Ge,e)}function Sp(e,t,n){var a=e.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=n;var l=e.baseQueue,o=a.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}t.baseQueue=l=o,a.pending=null}if(o=e.baseState,l===null)e.memoizedState=o;else{t=l.next;var r=i=null,s=null,u=t,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(Ne&p)===p:(bl&p)===p){var f=u.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===jo&&(c=!0);else if((bl&f)===f){u=u.next,f===jo&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(r=s=p,i=o):s=s.next=p,pe.lanes|=f,uo|=f;p=u.action,Jo&&n(o,p),o=u.hasEagerState?u.eagerState:n(o,p)}else f={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(r=s=f,i=o):s=s.next=f,pe.lanes|=p,uo|=p;u=u.next}while(u!==null&&u!==t);if(s===null?i=o:s.next=r,!Qn(o,e.memoizedState)&&(kt=!0,c&&(n=Xi,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,a.lastRenderedState=o}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Cf(e){var t=xt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);Qn(o,t.memoizedState)||(kt=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function Ay(e,t,n){var a=pe,l=xt(),o=ve;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!Qn((Ge||l).memoizedState,n);if(i&&(l.memoizedState=n,kt=!0),l=l.queue,Cp(By.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||i||Et!==null&&(Et.memoizedState.tag&1)!==0,er(e?9:8,{destroy:void 0},Dy.bind(null,a,l,n,t),null),e){if(a.flags|=2048,Ie===null)throw Error(z(349));o||(bl&127)!==0||Oy(a,t,n)}return n}function Oy(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=pe.updateQueue,t===null?(t=sd(),pe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Dy(e,t,n,a){t.value=n,t.getSnapshot=a,zy(t)&&Hy(e)}function By(e,t,n){return n(function(){zy(t)&&Hy(e)})}function zy(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Qn(e,n)}catch{return!0}}function Hy(e){var t=Wo(e,2);t!==null&&On(t,e,2)}function um(e){var t=Sn();if(typeof e=="function"){var n=e;if(e=n(),Jo){Il(!0);try{n()}finally{Il(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vl,lastRenderedState:e},t}function Vy(e,t,n,a){return e.baseState=n,Sp(e,Ge,typeof a=="function"?a:vl)}function _x(e,t,n,a,l){if(dd(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};re.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,Ly(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Ly(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var o=re.T,i={};i.types=o!==null?o.types:null,re.T=i;try{var r=n(l,a),s=re.S;s!==null&&s(i,r),Tb(e,t,r)}catch(u){cm(e,t,u)}finally{o!==null&&i.types!==null&&(o.types=i.types),re.T=o}}else try{o=n(l,a),Tb(e,t,o)}catch(u){cm(e,t,u)}}function Tb(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Eb(e,t,a)},function(a){return cm(e,t,a)}):Eb(e,t,n)}function Eb(e,t,n){t.status="fulfilled",t.value=n,Py(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ly(e,n)))}function cm(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Py(t),t=t.next;while(t!==a)}e.action=null}function Py(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function _y(e,t){return t}function Nb(e,t){if(ve){var n=Ie.formState;if(n!==null){e:{var a=pe;if(ve){if(Qe){t:{for(var l=Qe,o=ra;l.nodeType!==8;){if(!o){l=null;break t}if(l=sa(l.nextSibling),l===null){l=null;break t}}o=l.data,l=o==="F!"||o==="F"?l:null}if(l){Qe=sa(l.nextSibling),a=l.data==="F!";break e}}io(a)}a=!1}a&&(t=n[0])}}return n=Sn(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_y,lastRenderedState:t},n.queue=a,n=t0.bind(null,pe,a),a.dispatch=n,a=um(!1),o=Ep.bind(null,pe,!1,a.queue),a=Sn(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=_x.bind(null,pe,l,o,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function kb(e){var t=xt();return Uy(t,Ge,e)}function Uy(e,t,n){if(t=Sp(e,t,_y)[0],e=fc(vl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Us(t)}catch(i){throw i===fr?rd:i}else a=t;t=xt();var l=t.queue,o=l.dispatch;return n!==t.memoizedState&&(pe.flags|=2048,er(9,{destroy:void 0},Ux.bind(null,l,n),null)),[a,o,e]}function Ux(e,t){e.action=t}function Mb(e){var t=xt(),n=Ge;if(n!==null)return Uy(t,n,e);xt(),t=t.memoizedState,n=xt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function er(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=pe.updateQueue,t===null&&(t=sd(),pe.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Gy(){return xt().memoizedState}function mc(e,t,n,a){var l=Sn();pe.flags|=e,l.memoizedState=er(1|t,{destroy:void 0},n,a===void 0?null:a)}function cd(e,t,n,a){var l=xt();a=a===void 0?null:a;var o=l.memoizedState.inst;Ge!==null&&a!==null&&pp(a,Ge.memoizedState.deps)?l.memoizedState=er(t,o,n,a):(pe.flags|=e,l.memoizedState=er(1|t,o,n,a))}function Rb(e,t){mc(8390656,8,e,t)}function Cp(e,t){cd(2048,8,e,t)}function Gx(e){pe.flags|=4;var t=pe.updateQueue;if(t===null)t=sd(),pe.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function qy(e){var t=xt().memoizedState;return Gx({ref:t,nextImpl:e}),function(){if((Oe&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function Iy(e,t){return cd(4,2,e,t)}function Xy(e,t){return cd(4,4,e,t)}function jy(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Fy(e,t,n){n=n!=null?n.concat([e]):null,cd(4,4,jy.bind(null,t,e),n)}function xp(){}function Jy(e,t){var n=xt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&pp(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Ky(e,t){var n=xt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&pp(t,a[1]))return a[0];if(a=e(),Jo){Il(!0);try{e()}finally{Il(!1)}}return n.memoizedState=[a,t],a}function wp(e,t,n){return n===void 0||(bl&1073741824)!==0&&(Ne&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=U0(),pe.lanes|=e,uo|=e,n)}function Yy(e,t,n,a){return Qn(n,t)?n:ro.current!==null?(e=wp(e,n,a),Qn(e,t)||(kt=!0),e):(bl&106)===0||(bl&1073741824)!==0&&(Ne&261930)===0?(kt=!0,e.memoizedState=n):(e=U0(),pe.lanes|=e,uo|=e,t)}function Qy(e,t,n,a,l){var o=De.p;De.p=o!==0&&8>o?o:8;var i=re.T,r={};r.types=i!==null?i.types:null,re.T=r,Ep(e,!1,t,n);try{var s=l(),u=re.S;if(u!==null&&u(r,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=Vx(s,a);ds(e,t,c,Yn(e))}else ds(e,t,a,Yn(e))}catch(p){ds(e,t,{then:function(){},status:"rejected",reason:p},Yn())}finally{De.p=o,i!==null&&r.types!==null&&(i.types=r.types),re.T=i}}function qx(){}function dm(e,t,n,a){if(e.tag!==5)throw Error(z(476));var l=Zy(e).queue;Qy(e,l,t,Lo,n===null?qx:function(){return $y(e),n(a)})}function Zy(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Lo,baseState:Lo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vl,lastRenderedState:Lo},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vl,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function $y(e){var t=Zy(e);t.next===null&&(t=e.alternate.memoizedState),ds(e,t.next.queue,{},Yn())}function Tp(){return Zt(rr)}function Wy(){return xt().memoizedState}function e0(){return xt().memoizedState}function Ix(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Yn();e=Zl(n);var a=$l(t,e,n);a!==null&&(On(a,t,n),ss(a,t,n)),t={cache:sp()},e.payload=t;return}t=t.return}}function Xx(e,t,n){var a=Yn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},dd(e)?n0(t,n):(n=op(e,t,n,a),n!==null&&(On(n,e,a),a0(n,t,a)))}function t0(e,t,n){var a=Yn();ds(e,t,n,a)}function ds(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(dd(e))n0(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,r=o(i,n);if(l.hasEagerState=!0,l.eagerState=r,Qn(r,i))return od(e,t,l,0),Ie===null&&ld(),!1}catch{}if(n=op(e,t,l,a),n!==null)return On(n,e,a),a0(n,t,a),!0}return!1}function Ep(e,t,n,a){if(a={lane:2,revertLane:Vp(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dd(e)){if(t)throw Error(z(479))}else t=op(e,n,a,2),t!==null&&On(t,e,2)}function dd(e){var t=e.alternate;return e===pe||t!==null&&t===pe}function n0(e,t){Fi=Lc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function a0(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Gv(e,n)}}var _c={readContext:Zt,use:ud,useCallback:gt,useContext:gt,useEffect:gt,useImperativeHandle:gt,useLayoutEffect:gt,useInsertionEffect:gt,useMemo:gt,useReducer:gt,useRef:gt,useState:gt,useDebugValue:gt,useDeferredValue:gt,useTransition:gt,useSyncExternalStore:gt,useId:gt,useHostTransitionStatus:gt,useFormState:gt,useActionState:gt,useOptimistic:gt,useMemoCache:gt,useCacheRefresh:gt,useEffectEvent:gt},l0={readContext:Zt,use:ud,useCallback:function(e,t){return Sn().memoizedState=[e,t===void 0?null:t],e},useContext:Zt,useEffect:Rb,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,mc(4194308,4,jy.bind(null,t,e),n)},useLayoutEffect:function(e,t){return mc(4194308,4,e,t)},useInsertionEffect:function(e,t){mc(4,2,e,t)},useMemo:function(e,t){var n=Sn();t=t===void 0?null:t;var a=e();if(Jo){Il(!0);try{e()}finally{Il(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Sn();if(n!==void 0){var l=n(t);if(Jo){Il(!0);try{n(t)}finally{Il(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=Xx.bind(null,pe,e),[a.memoizedState,e]},useRef:function(e){var t=Sn();return e={current:e},t.memoizedState=e},useState:function(e){e=um(e);var t=e.queue,n=t0.bind(null,pe,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:xp,useDeferredValue:function(e,t){var n=Sn();return wp(n,e,t)},useTransition:function(){var e=um(!1);return e=Qy.bind(null,pe,e.queue,!0,!1),Sn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=pe,l=Sn();if(ve){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Ie===null)throw Error(z(349));(Ne&127)!==0||Oy(a,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,Rb(By.bind(null,a,o,e),[e]),a.flags|=2048,er(9,{destroy:void 0},Dy.bind(null,a,o,n,t),null),n},useId:function(){var e=Sn(),t=Ie.identifierPrefix;if(ve){var n=ja,a=Xa;n=(a&~(1<<32-Kn(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Pc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Lx++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Tp,useFormState:Nb,useActionState:Nb,useOptimistic:function(e){var t=Sn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ep.bind(null,pe,!0,n),n.dispatch=t,[e,t]},useMemoCache:yp,useCacheRefresh:function(){return Sn().memoizedState=Ix.bind(null,pe)},useEffectEvent:function(e){var t=Sn(),n={impl:e};return t.memoizedState=n,function(){if((Oe&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},o0={readContext:Zt,use:ud,useCallback:Jy,useContext:Zt,useEffect:Cp,useImperativeHandle:Fy,useInsertionEffect:Iy,useLayoutEffect:Xy,useMemo:Ky,useReducer:fc,useRef:Gy,useState:function(){return fc(vl)},useDebugValue:xp,useDeferredValue:function(e,t){var n=xt();return Yy(n,Ge.memoizedState,e,t)},useTransition:function(){var e=fc(vl)[0],t=xt().memoizedState;return[typeof e=="boolean"?e:Us(e),t]},useSyncExternalStore:Ay,useId:Wy,useHostTransitionStatus:Tp,useFormState:kb,useActionState:kb,useOptimistic:function(e,t){var n=xt();return Vy(n,Ge,e,t)},useMemoCache:yp,useCacheRefresh:e0,useEffectEvent:qy},jx={readContext:Zt,use:ud,useCallback:Jy,useContext:Zt,useEffect:Cp,useImperativeHandle:Fy,useInsertionEffect:Iy,useLayoutEffect:Xy,useMemo:Ky,useReducer:Cf,useRef:Gy,useState:function(){return Cf(vl)},useDebugValue:xp,useDeferredValue:function(e,t){var n=xt();return Ge===null?wp(n,e,t):Yy(n,Ge.memoizedState,e,t)},useTransition:function(){var e=Cf(vl)[0],t=xt().memoizedState;return[typeof e=="boolean"?e:Us(e),t]},useSyncExternalStore:Ay,useId:Wy,useHostTransitionStatus:Tp,useFormState:Mb,useActionState:Mb,useOptimistic:function(e,t){var n=xt();return Ge!==null?Vy(n,Ge,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:yp,useCacheRefresh:e0,useEffectEvent:qy};function xf(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Xe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var fm={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Yn(),l=Zl(a);l.payload=t,n!=null&&(l.callback=n),t=$l(e,l,a),t!==null&&(On(t,e,a),ss(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Yn(),l=Zl(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=$l(e,l,a),t!==null&&(On(t,e,a),ss(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Yn(),a=Zl(n);a.tag=2,t!=null&&(a.callback=t),t=$l(e,a,n),t!==null&&(On(t,e,n),ss(t,e,n))}};function Ab(e,t,n,a,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,i):t.prototype&&t.prototype.isPureReactComponent?!Ss(n,a)||!Ss(l,o):!0}function Ob(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&fm.enqueueReplaceState(t,t.state,null)}function Ko(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Xe({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function i0(e){Rc(e)}function r0(e){console.error(e)}function s0(e){Rc(e)}function Uc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Db(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function mm(e,t,n){return n=Zl(n),n.tag=3,n.payload={element:null},n.callback=function(){Uc(e,t)},n}function u0(e){return e=Zl(e),e.tag=3,e}function c0(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var o=a.value;e.payload=function(){return l(o)},e.callback=function(){Db(t,n,a)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Db(t,n,a),typeof l!="function"&&(to===null?to=new Set([this]):to.add(this));var r=a.stack;this.componentDidCatch(a.value,{componentStack:r!==null?r:""})})}function Fx(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Io(t,n,l,!0),n=tn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return mn===null?Kc():n.alternate===null&&bt===0&&(bt=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===zc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Rf(e,a,l)),!1;case 22:return n.flags|=65536,a===zc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Rf(e,a,l)),!1}throw Error(z(435,n.tag))}return Rf(e,a,l),Kc(),!1}if(ve)return t=tn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==tm&&(e=Error(z(422),{cause:a}),xs(ia(e,n)))):(a!==tm&&(t=Error(z(423),{cause:a}),xs(ia(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=ia(a,n),l=mm(e.stateNode,a,l),Sf(e,l),bt!==4&&(bt=2)),!1;var o=Error(z(520),{cause:a});if(o=ia(o,n),hs===null?hs=[o]:hs.push(o),bt!==4&&(bt=2),t===null)return!0;a=ia(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=mm(n.stateNode,a,e),Sf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(to===null||!to.has(o))))return n.flags|=65536,l&=-l,n.lanes|=l,l=u0(l),c0(l,e,n,a),Sf(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Np=Error(z(461)),kt=!1;function Dt(e,t,n,a){t.child=e===null?Ty(t,null,n,a):Fo(t,e.child,n,a)}function Bb(e,t,n,a,l){n=n.render;var o=t.ref;if("ref"in a){var i={};for(var r in a)r!=="ref"&&(i[r]=a[r])}else i=a;return Xo(t),a=hp(e,t,n,i,o,l),r=gp(),e!==null&&!kt?(bp(e,t,l),yl(e,t,l)):(ve&&r&&id(t),t.flags|=1,Dt(e,t,a,l),t.child)}function zb(e,t,n,a,l){if(e===null){var o=n.type;return typeof o=="function"&&!ip(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,d0(e,t,o,a,l)):(e=uc(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Mp(e,l)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ss,n(i,a)&&e.ref===t.ref)return yl(e,t,l)}return t.flags|=1,e=ml(o,a),e.ref=t.ref,e.return=t,t.child=e}function d0(e,t,n,a,l){if(e!==null){var o=e.memoizedProps;if(Ss(o,a)&&e.ref===t.ref)if(kt=!1,t.pendingProps=a=o,Mp(e,l))(e.flags&131072)!==0&&(kt=!0);else return t.lanes=e.lanes,yl(e,t,l)}return pm(e,t,n,a,l)}function f0(e,t,n,a){var l=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~o}else a=0,t.child=null;return Hb(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&dc(t,o!==null?o.cachePool:null),o!==null?wb(t,o):rm(),ky(t);else return a=t.lanes=536870912,Hb(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(dc(t,o.cachePool),wb(t,o),eo(),t.memoizedState=null):(e!==null&&dc(t,null),rm(),eo());return Dt(e,t,l,n),t.child}function fs(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hb(e,t,n,a,l){var o=up();return o=o===null?null:{parent:Nt._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&dc(t,null),rm(),ky(t),e!==null&&Io(e,t,a,!0),t.childLanes=l,null}function pc(e,t){return t=fd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Vb(e,t,n){return Fo(t,e.child,null,n),e=pc(t,t.pendingProps),e.flags|=2,In(t),t.memoizedState=null,e}function Jx(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ve){if(a.mode==="hidden")return e=pc(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},fs(null,e);if(sm(t),(e=Qe)?(e=fS(e,ra),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oo!==null?{id:Xa,overflow:ja}:null,retryLane:536870912,hydrationErrors:null},n=by(e),n.return=t,t.child=n,Xt=t,Qe=null)):e=null,e===null)throw io(t);return t.lanes=536870912,null}return pc(t,a)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(sm(t),l)if(t.flags&256)t.flags&=-257,t=Vb(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(kt||Io(e,t,n,!1),l=(n&e.childLanes)!==0,kt||l){if(ro.current===null){if(a=Ie,a!==null&&(i=qv(a,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,Wo(e,i),On(a,e,i),Np;Kc()}t=Vb(e,t,n)}else e=o.treeContext,Qe=sa(i.nextSibling),Xt=t,ve=!0,Ql=null,ra=!1,e!==null&&yy(t,e),t=pc(t,a),t.flags|=134221824;return t}return e=ml(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ni(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function pm(e,t,n,a,l){return Xo(t),n=hp(e,t,n,a,void 0,l),a=gp(),e!==null&&!kt?(bp(e,t,l),yl(e,t,l)):(ve&&a&&id(t),t.flags|=1,Dt(e,t,n,l),t.child)}function Lb(e,t,n,a,l,o){return Xo(t),t.updateQueue=null,n=Ry(t,a,n,l),My(e),a=gp(),e!==null&&!kt?(bp(e,t,o),yl(e,t,o)):(ve&&a&&id(t),t.flags|=1,Dt(e,t,n,o),t.child)}function Pb(e,t,n,a,l){if(Xo(t),t.stateNode===null){var o=Li,i=n.contextType;typeof i=="object"&&i!==null&&(o=Zt(i)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=fm,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},dp(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?Zt(i):Li,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(xf(t,n,i,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&fm.enqueueReplaceState(o,o.state,null),cs(t,a,o,l),us(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var r=t.memoizedProps,s=Ko(n,r);o.props=s;var u=o.context,c=n.contextType;i=Li,typeof c=="object"&&c!==null&&(i=Zt(c));var p=n.getDerivedStateFromProps;c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(r||u!==i)&&Ob(t,o,a,i),Gl=!1;var f=t.memoizedState;o.state=f,cs(t,a,o,l),us(),u=t.memoizedState,r||f!==u||Gl?(typeof p=="function"&&(xf(t,n,p,a),u=t.memoizedState),(s=Gl||Ab(t,n,s,a,f,u,i))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),o.props=a,o.state=u,o.context=i,a=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,om(e,t),i=t.memoizedProps,c=Ko(n,i),o.props=c,p=t.pendingProps,f=o.context,u=n.contextType,s=Li,typeof u=="object"&&u!==null&&(s=Zt(u)),r=n.getDerivedStateFromProps,(u=typeof r=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||f!==s)&&Ob(t,o,a,s),Gl=!1,f=t.memoizedState,o.state=f,cs(t,a,o,l),us();var d=t.memoizedState;i!==p||f!==d||Gl||e!==null&&e.dependencies!==null&&Bc(e.dependencies)?(typeof r=="function"&&(xf(t,n,r,a),d=t.memoizedState),(c=Gl||Ab(t,n,c,a,f,d,s)||e!==null&&e.dependencies!==null&&Bc(e.dependencies))?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,d,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,d,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=d),o.props=a,o.state=d,o.context=s,a=c):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,Ni(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=Fo(t,e.child,null,l),t.child=Fo(t,null,n,l)):Dt(e,t,n,l),t.memoizedState=o.state,e=t.child):e=yl(e,t,l),e}function _b(e,t,n,a){return qo(),t.flags|=256,Dt(e,t,n,a),t.child}var hm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function gm(e){return{baseLanes:e,cachePool:Cy()}}function bm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=jn),e}function m0(e,t,n){var a=t.pendingProps,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(Wt.current&2)!==0),i&&(l=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(ve){if(l?Wl(t):eo(),(e=Qe)?(e=fS(e,ra),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oo!==null?{id:Xa,overflow:ja}:null,retryLane:536870912,hydrationErrors:null},n=by(e),n.return=t,t.child=n,Xt=t,Qe=null)):e=null,e===null)throw io(t);return Up(e)?t.lanes=32:t.lanes=536870912,null}return o=a.children,a=a.fallback,l?(eo(),l=t.mode,o=fd({mode:"hidden",children:o},l),a=Po(a,l,n,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=gm(n),a.childLanes=bm(e,i,n),t.memoizedState=hm,fs(null,a)):(Wl(t),kp(t,o))}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(s!==null)return Kx(e,t,o,i,a,s,r,n)}return l?(eo(),l=a.fallback,o=t.mode,r=e.child,s=r.sibling,a=ml(r,{mode:"hidden",children:a.children}),a.subtreeFlags=r.subtreeFlags&1206910976,s!==null?l=ml(s,l):(l=Po(l,o,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,fs(null,a),a=t.child,l=e.child.memoizedState,l===null?l=gm(n):(o=l.cachePool,o!==null?(r=Nt._currentValue,o=o.parent!==r?{parent:r,pool:r}:o):o=Cy(),l={baseLanes:l.baseLanes|n,cachePool:o}),a.memoizedState=l,a.childLanes=bm(e,i,n),t.memoizedState=hm,fs(e.child,a)):(Wl(t),n=e.child,e=n.sibling,n=ml(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function kp(e,t){return t=fd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function fd(e,t){return e=An(22,e,null,t),e.lanes=0,e}function Yu(e,t,n){return Fo(t,e.child,null,n),e=kp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Kx(e,t,n,a,l,o,i,r){if(n)return t.flags&256?(Wl(t),t.flags&=-257,Yu(e,t,r)):t.memoizedState!==null?(eo(),t.child=e.child,t.flags|=128,null):(eo(),o=l.fallback,i=t.mode,l=fd({mode:"visible",children:l.children},i),o=Po(o,i,r,null),o.flags|=2,l.return=t,o.return=t,l.sibling=o,t.child=l,Fo(t,e.child,null,r),l=t.child,l.memoizedState=gm(r),l.childLanes=bm(e,a,r),t.memoizedState=hm,fs(null,l));if(Wl(t),Up(o)){if(a=o.nextSibling&&o.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(l=Error(z(419)),l.stack="",l.digest=a,xs({value:l,source:null,stack:null})),Yu(e,t,r)}if(kt||Io(e,t,r,!1),a=(r&e.childLanes)!==0,kt||a){if(ro.current!==null)return Yu(e,t,r);if(a=Ie,a!==null&&(l=qv(a,r),l!==0&&l!==i.retryLane))throw i.retryLane=l,Wo(e,l),On(a,e,l),Np;return qm(o)||Kc(),Yu(e,t,r)}return qm(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,Qe=sa(o.nextSibling),Xt=t,ve=!0,Ql=null,ra=!1,e!==null&&yy(t,e),t=kp(t,l.children),t.flags|=134221824,t)}function Ub(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),cc(e.return,t,n)}function Gb(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Vc(n)===null&&(t=e),e=e.sibling}return t}function Qu(e,t,n,a,l,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=l,i.treeForkCount=o)}function wf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function vm(e,t,n){var a=t.pendingProps,l=a.revealOrder,o=a.tail;a=a.children;var i=Wt.current;if(t.flags&128)return Ts(t,i),null;var r=(i&2)!==0;if(r?(i=i&1|2,t.flags|=128):i&=1,Ts(t,i),l==="backwards"&&e!==null?(wf(e),Dt(e,t,a,n),wf(e)):Dt(e,t,a,n),a=ve?Cs:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ub(e,n,t);else if(e.tag===19)Ub(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=Gb(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,wf(t)),Qu(t,!0,l,null,o,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Vc(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Qu(t,!0,n,null,o,a);break;case"together":Qu(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Gb(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Qu(t,!1,l,n,o,a)}return t.child}function qb(e,t,n){var a=t.pendingProps;return jl(t,t.type,a.value),Dt(e,t,a.children,n),t.child}function yl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),uo|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Io(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=ml(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ml(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mp(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Bc(e)))}function Yx(e,t,n){switch(t.tag){case 3:Ec(t,t.stateNode.containerInfo),jl(t,Nt,e.memoizedState.cache),qo();break;case 27:case 5:jf(t);break;case 4:Ec(t,t.stateNode.containerInfo);break;case 10:jl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,sm(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Wl(t),t.flags|=128,null;a=Io(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?m0(e,t,n):(Wl(t),e=yl(e,t,n),e!==null?e.sibling:null)}Wl(t);break;case 19:if(t.flags&128)return vm(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Io(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return vm(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Ts(t,Wt.current),a)break;return null;case 22:return t.lanes=0,f0(e,t,n,t.pendingProps);case 24:jl(t,Nt,e.memoizedState.cache)}return yl(e,t,n)}function p0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)kt=!0;else{if(!Mp(e,n)&&(t.flags&128)===0)return kt=!1,Yx(e,t,n);kt=(e.flags&131072)!==0}else kt=!1,ve&&(t.flags&1048576)!==0&&vy(t,Cs,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Bo(t.elementType),t.type=e,typeof e=="function")ip(e)?(a=Ko(e,a),t.tag=1,t=Pb(null,t,e,a,n)):(t.tag=0,t=pm(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===Jm){t.tag=11,t=Bb(null,t,e,a,n);break e}else if(l===Km){t.tag=14,t=zb(null,t,e,a,n);break e}else if(l===qa){t.tag=10,t.type=e,t=qb(null,t,n);break e}}throw t=If(e)||e,Error(z(306,t,""))}}return t;case 0:return pm(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Ko(a,t.pendingProps),Pb(e,t,a,l,n);case 3:e:{if(Ec(t,t.stateNode.containerInfo),e===null)throw Error(z(387));a=t.pendingProps;var o=t.memoizedState;l=o.element,om(e,t),cs(t,a,null,n);var i=t.memoizedState;if(a=i.cache,jl(t,Nt,a),a!==o.cache&&am(t,[Nt],n,!0),us(),a=i.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=_b(e,t,a,n);break e}else if(a!==l){l=ia(Error(z(424)),t),xs(l),t=_b(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Qe=sa(e.firstChild),Xt=t,ve=!0,Ql=null,ra=!0,n=Ty(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(qo(),a===l){t=yl(e,t,n);break e}Dt(e,t,a,n)}t=t.child}return t;case 26:return Ni(e,t),e===null?(n=hv(t.type,null,t.pendingProps,null))?t.memoizedState=n:ve||(t.stateNode=aS(t.type,t.pendingProps,Yl.current,t)):t.memoizedState=hv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return jf(t),e===null&&ve&&(a=t.stateNode=mS(t.type,t.pendingProps,Yl.current),Xt=t,ra=!0,l=Qe,fo(t.type)?(Im=l,Qe=sa(a.firstChild)):Qe=l),Dt(e,t,t.pendingProps.children,n),Ni(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ve&&((l=a=Qe)&&(a=Gw(a,t.type,t.pendingProps,ra),a!==null?(t.stateNode=a,Xt=t,Qe=sa(a.firstChild),ra=!1,l=!0):l=!1),l||io(t)),jf(t),l=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,_m(l,o)?a=null:i!==null&&_m(l,i)&&(t.flags|=32),t.memoizedState!==null&&(l=hp(e,t,Px,null,null,n),rr._currentValue=l),Ni(e,t),Dt(e,t,a,n),t.child;case 6:return e===null&&ve&&((e=n=Qe)&&(n=qw(n,t.pendingProps,ra),n!==null?(t.stateNode=n,Xt=t,Qe=null,e=!0):e=!1),e||io(t)),null;case 13:return m0(e,t,n);case 4:return Ec(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Fo(t,null,a,n):Dt(e,t,a,n),t.child;case 11:return Bb(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,Ni(e,t),Dt(e,t,a,n),t.child;case 8:return Dt(e,t,t.pendingProps.children,n),t.child;case 12:return Dt(e,t,t.pendingProps.children,n),t.child;case 10:return qb(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,Xo(t),l=Zt(l),a=a(l),t.flags|=1,Dt(e,t,a,n),t.child;case 14:return zb(e,t,t.type,t.pendingProps,n);case 15:return d0(e,t,t.type,t.pendingProps,n);case 19:return vm(e,t,n);case 31:return Jx(e,t,n);case 22:return f0(e,t,n,t.pendingProps);case 24:return Xo(t),a=Zt(Nt),e===null?(l=up(),l===null&&(l=Ie,o=sp(),l.pooledCache=o,o.refCount++,o!==null&&(l.pooledCacheLanes|=n),l=o),t.memoizedState={parent:a,cache:l},dp(t),jl(t,Nt,l)):((e.lanes&n)!==0&&(om(e,t),cs(t,null,null,n),us()),l=e.memoizedState,o=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),jl(t,Nt,a)):(a=o.cache,jl(t,Nt,a),a!==l.cache&&am(t,[Nt],n,!0))),Dt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:ve&&id(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:Ni(e,t),Dt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function cl(e){e.flags|=4}function Tf(e,t,n,a,l){var o;if((o=(e.mode&32)!==0)&&(o=n===null?vv(t,a):vv(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(I0())e.flags|=8192;else throw Uo=zc,cp}else e.flags&=-16777217}function Ib(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!bS(t))if(I0())e.flags|=8192;else throw Uo=zc,cp}function Zu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?_v():536870912,e.lanes|=t,tr|=t)}function Yr(e,t){if(!ve)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ye(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Qx(e,t,n){var a=t.pendingProps;switch(rp(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(t),null;case 1:return Ye(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),pl(Nt),Zi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ti(t)?cl(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,yf())),Ye(t),null;case 26:var l=t.type,o=t.memoizedState;return e===null?(cl(t),o!==null?(Ye(t),Ib(t,o)):(Ye(t),Tf(t,l,null,a,n))):o?o!==e.memoizedState?(cl(t),Ye(t),Ib(t,o)):(Ye(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&cl(t),Ye(t),Tf(t,l,e,a,n)),null;case 27:if(Nc(t),n=Yl.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&cl(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Ye(t),t.subtreeFlags&=-33554433,null}e=Fa.current,Ti(t)?gb(t,e):(e=mS(l,a,n),t.stateNode=e,cl(t))}return Ye(t),t.subtreeFlags&=-33554433,null;case 5:if(Nc(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&cl(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Ye(t),t.subtreeFlags&=-33554433,null}if(o=Fa.current,Ti(t))gb(t,o);else{var i=Ms(Yl.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?i.createElement(l,{is:a.is}):i.createElement(l)}}o[Qt]=t,o[Bn]=a;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(en(o,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&cl(t)}}return Ye(t),t.subtreeFlags&=-33554433,Tf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&cl(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(z(166));if(e=Yl.current,Ti(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Xt,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Qt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||tS(e.nodeValue,n)),e||io(t,!0)}else e=Ms(e).createTextNode(a),e[Qt]=t,t.stateNode=e}return Ye(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ti(t),n!==null){if(e===null){if(!a)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[Qt]=t}else qo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ye(t),e=!1}else n=yf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(In(t),t):(In(t),null);if((t.flags&128)!==0)throw Error(z(558))}return Ye(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ti(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(z(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(z(317));l[Qt]=t}else qo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ye(t),l=!1}else l=yf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(In(t),t):(In(t),null)}return In(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Zu(t,t.updateQueue),Ye(t),null);case 4:return Zi(),e===null&&Lp(t.stateNode.containerInfo),t.flags|=67108864,Ye(t),null;case 10:return pl(t.type),Ye(t),null;case 19:if(mp(t),a=t.memoizedState,a===null)return Ye(t),null;if(l=(t.flags&128)!==0,o=a.rendering,o===null)if(l)Yr(a,!1);else{if(bt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Vc(e),o!==null){for(t.flags|=128,Yr(a,!1),e=o.updateQueue,t.updateQueue=e,Zu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)gy(n,e),n=n.sibling;return Ts(t,Wt.current&1|2),ve&&dl(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Fn()>Fc&&(t.flags|=128,l=!0,Yr(a,!1),t.lanes=4194304)}else{if(!l)if(e=Vc(o),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Zu(t,e),Yr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!o.alternate&&!ve)return Ye(t),null}else 2*Fn()-a.renderingStartTime>Fc&&n!==536870912&&(t.flags|=128,l=!0,Yr(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Fn(),e.sibling=null,o=Wt.current,o=l?o&1|2:o&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||ve?Ts(t,o):(n=o,Ze(tn,t),Ze(Wt,n),mn===null&&(mn=t)),ve&&dl(t,a.treeForkCount),e}return Ye(t),null;case 22:case 23:return In(t),fp(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ye(t),t.subtreeFlags&6&&(t.flags|=8192)):Ye(t),n=t.updateQueue,n!==null&&Zu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&$t(_o),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),pl(Nt),Ye(t),null;case 25:return null;case 30:return t.flags|=33554432,Ye(t),null}throw Error(z(156,t.tag))}function Zx(e,t){switch(rp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return pl(Nt),Zi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Nc(t),null;case 31:if(t.memoizedState!==null){if(In(t),t.alternate===null)throw Error(z(340));qo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(In(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));qo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return mp(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Zi(),null;case 10:return pl(t.type),null;case 22:case 23:return In(t),fp(),e!==null&&$t(_o),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return pl(Nt),null;case 25:return null;default:return null}}function h0(e,t){switch(rp(t),t.tag){case 3:pl(Nt),Zi();break;case 26:case 27:case 5:Nc(t);break;case 4:Zi();break;case 31:t.memoizedState!==null&&In(t);break;case 13:In(t);break;case 19:mp(t);break;case 10:pl(t.type);break;case 22:case 23:In(t),fp(),e!==null&&$t(_o);break;case 24:pl(Nt)}}function Gs(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var o=n.create,i=n.inst;a=o(),i.destroy=a}n=n.next}while(n!==l)}}catch(r){_e(t,t.return,r)}}function so(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var o=l.next;a=o;do{if((a.tag&e)===e){var i=a.inst,r=i.destroy;if(r!==void 0){i.destroy=void 0,l=t;var s=n,u=r;try{u()}catch(c){_e(l,s,c)}}}a=a.next}while(a!==o)}}catch(c){_e(t,t.return,c)}}function g0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ny(t,n)}catch(a){_e(e,e.return,a)}}}function b0(e,t,n){n.props=Ko(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){_e(e,t,a)}}function Ua(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,o=gl(e.memoizedProps,l);(l.ref===null||l.ref.name!==o)&&(l.ref=rS(o)),a=l.ref;break;case 7:if(e.stateNode===null){var i=new Zn(e);Dn(e.child,!1,_w,i,void 0,void 0),e.stateNode=i}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(r){_e(e,t,r)}}function Yt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){_e(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){_e(e,t,l)}else n.current=null}function Gc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)dS(e.stateNode,t[n])}function Xb(e){for(var t=e.return;t!==null&&(Ap(t)&&dS(e.stateNode,t.stateNode),!Rp(t));)t=t.return}function ms(e){for(var t=e.return;t!==null&&(Ap(t)&&Uw(e.stateNode,t.stateNode),!Rp(t));)t=t.return}function Rp(e){return e.tag===5||e.tag===3||e.tag===27}function Ap(e){return e&&e.tag===7&&e.stateNode!==null}function ym(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){_e(e,e.return,l)}}function Ef(e,t,n){try{var a=e.stateNode;Cw(a,e.type,n,t),a[Bn]=t}catch(l){_e(e,e.return,l)}}function v0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fo(e.type)||e.tag===4}function Nf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||v0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fo(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Sm(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ia)),Gc(e,a),Ae=!0;else if(l!==4&&(l===27&&(Gc(e,a),a=null,fo(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Sm(e,t,n,a),e=e.sibling;e!==null;)Sm(e,t,n,a),e=e.sibling}function qc(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),Gc(e,a),Ae=!0;else if(l!==4&&(l===27&&(Gc(e,a),a=null,fo(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(qc(e,t,n,a),e=e.sibling;e!==null;)qc(e,t,n,a),e=e.sibling}function y0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);en(t,a,n),t[Qt]=e,t[Bn]=n}catch(o){_e(e,e.return,o)}}var Ic=!1,Xn=null;function jb(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ic=!0)}var Ga=null;function Fb(){var e=Ga;return Ga=null,e}var Rn=0;function mr(e,t,n,a,l){return Rn=0,S0(e.child,t,n,a,l)}function S0(e,t,n,a,l){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(a!==null){var r=Um(i);a.push(r),r.view&&(o=!0)}else o||Um(i).view&&(o=!0);Ic=!0,lS(i,Rn===0?t:t+"_"+Rn,n),Rn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||S0(e.child,t,n,a,l)&&(o=!0));e=e.sibling}return o}function Ka(e,t){for(;e!==null;)e.tag===5?oS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ka(e.child,t)),e=e.sibling}function hc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(hc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=xl(t.default,t.share),t!=="none"&&(mr(e,n,t,null,!1)||Ka(e.child,!1))}e=e.sibling}}function Cm(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=gl(a,n),o=xl(a.default,n.paired?a.share:a.enter);o!=="none"?mr(e,l,o,null,!1)?(hc(e),n.paired||t||nr(e,a.onEnter)):Ka(e.child,!1):hc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Cm(e,t),e=e.sibling;else hc(e)}function xm(e){if(Xn!==null&&Xn.size!==0){var t=Xn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var o=xl(n.default,n.share);if(o!=="none"&&(mr(e,a,o,null,!1)?(o=e.stateNode,l.paired=o,o.paired=l,nr(e,n.onShare)):Ka(e.child,!1)),t.delete(a),t.size===0)break}}}xm(e)}e=e.sibling}}}function wm(e){if(e.tag===30){var t=e.memoizedProps,n=gl(t,e.stateNode),a=Xn!==null?Xn.get(n):void 0,l=xl(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(mr(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,Xn.delete(n),nr(e,t.onShare)):nr(e,t.onExit):Ka(e.child,!1)),Xn!==null&&xm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)wm(e),e=e.sibling;else Xn!==null&&xm(e)}function C0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=gl(t,e.stateNode);t=xl(t.default,t.update),e.flags&=-5,t!=="none"&&mr(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&C0(e);e=e.sibling}}function Tm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ka(e.child,!1))}Tm(e)}e=e.sibling}}function gc(e){if(e.tag===30)e.stateNode.paired=null,Ka(e.child,!1),Tm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gc(e),e=e.sibling;else Tm(e)}function x0(e){for(e=e.child;e!==null;)e.tag===30?Ka(e.child,!1):(e.subtreeFlags&33554432)!==0&&x0(e),e=e.sibling}function Op(e,t,n,a,l,o,i){for(var r=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&Rn<o.length){var u=o[Rn],c=Um(s);(u.view||c.view)&&(r=!0);var p;if(p=(e.flags&4)===0)if(c.clip)p=!0;else{p=u.rect;var f=c.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&lS(s,Rn===0?n:n+"_"+Rn,l),r&&(e.flags&4)!==0||(Ga===null&&(Ga=[]),Ga.push(s,Rn===0?a:a+"_"+Rn,t.memoizedProps)),Rn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:Op(e,t.child,n,a,l,o,i)&&(r=!0));t=t.sibling}return r}function w0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=gl(n,a),o=xl(n.default,n.update);if(t){a=a.clones;var i=a===null?null:a.map(kw)}else i=e.memoizedState,e.memoizedState=null;a=e;var r=e.child;Rn=0,l=Op(a,r,l,l,o,i,!1),(e.flags&4)!==0&&l&&(t||nr(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&w0(e,t);e=e.sibling}}var Gt=!1,He=!1,La=!1,kf=!1,Jb=typeof WeakSet=="function"?WeakSet:Set,qt=null,Pa=!1,as=!1,Xc=!1,Em=!1;function $x(e,t,n){if(e=e.containerInfo,Lm=sr,e=sy(e),ap(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var o=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var r=0,s=-1,u=-1,c=0,p=0,f=e,d=null;t:for(;;){for(var b;f!==a||o!==0&&f.nodeType!==3||(s=r+o),f!==i||l!==0&&f.nodeType!==3||(u=r+l),f.nodeType===3&&(r+=f.nodeValue.length),(b=f.firstChild)!==null;)d=f,f=b;for(;;){if(f===e)break t;if(d===a&&++c===o&&(s=r),d===i&&++p===l&&(u=r),(b=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=b}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Pm={focusedElem:e,selectionRange:a},sr=!1,n=(n&335544064)===n,qt=t,t=n?9270:1024;qt!==null;){if(e=qt,n&&(a=e.deletions,a!==null))for(o=0;o<a.length;o++)n&&wm(a[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&jb(e),$u(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&wm(a),$u(n);continue}else if(a!==null&&a.memoizedState!==null){n&&jb(e),$u(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,qt=a):(n&&C0(e),$u(n))}}Xn=null}function $u(e){for(;qt!==null;){var t=qt,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var o=t.stateNode;try{var i=Ko(t.type,l);n=o.getSnapshotBeforeUpdate(i,a),o.__reactInternalSnapshotBeforeUpdate=n}catch(r){_e(t,t.return,r)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Gm(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Gm(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=gl(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=xl(l.default,l.update),l!=="none"&&mr(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(z(163))}if(a=t.sibling,a!==null){a.return=t.return,qt=a;break}qt=t.return}}function T0(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:_a(e,n),a&4&&Gs(5,n);break;case 1:if(_a(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){_e(n,n.return,i)}else{var l=Ko(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){_e(n,n.return,i)}}a&64&&g0(n),a&512&&Ua(n,n.return);break;case 3:if(_a(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ny(e,t)}catch(i){_e(n,n.return,i)}}break;case 27:t===null&&a&4&&y0(n);case 26:case 5:_a(e,n),t===null&&a&4&&ym(n),a&512&&Ua(n,n.return);break;case 12:_a(e,n);break;case 31:_a(e,n),a&4&&M0(e,n);break;case 13:_a(e,n),a&4&&R0(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=cw.bind(null,n),Iw(e,n))));break;case 22:if(a=n.memoizedState!==null||Gt,!a){var o=t!==null&&t.memoizedState!==null||He;t=Gt,l=He,Gt=a,(He=o)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Ca(e,n,a)):_a(e,n),Gt=t,He=l}break;case 30:_a(e,n),a&512&&Ua(n,n.return);break;case 7:a&512&&Ua(n,n.return);default:_a(e,n)}}function Nm(e,t){for(e=e.child;e!==null;)E0(e,t),e=e.sibling}function E0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;l.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){_e(e,e.return,s)}km(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ae=!0}catch(s){_e(e,e.return,s)}break;case 18:try{var r=e.stateNode;t?uv(r,!0):uv(e.stateNode,!1)}catch(s){_e(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Nm(e,t);break;default:Nm(e,t)}}function km(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:E0(n,a);break e;case 22:n.memoizedState===null&&km(n,a);break e;default:km(n,a)}}e=e.sibling}}function N0(e){var t=e.alternate;t!==null&&(e.alternate=null,N0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ed(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ot=null,kn=!1;function Sa(e,t,n){for(n=n.child;n!==null;)k0(e,t,n),n=n.sibling}function k0(e,t,n){if(Jn&&typeof Jn.onCommitFiberUnmount=="function")try{Jn.onCommitFiberUnmount(zs,n)}catch{}switch(n.tag){case 26:He||Yt(n,t),Sa(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!He&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:He||Yt(n,t),ms(n);var a=ot,l=kn;fo(n.type)&&(ot=n.stateNode,kn=!1),Sa(e,t,n),pS(n.stateNode,n.type,n.memoizedProps),ot=a,kn=l;break;case 5:He||Yt(n,t),ms(n);case 6:if(n.tag===6&&ms(n),a=ot,l=kn,ot=null,Sa(e,t,n),ot=a,kn=l,ot!==null)if(kn)try{(ot.nodeType===9?ot.body:ot.nodeName==="HTML"?ot.ownerDocument.body:ot).removeChild(n.stateNode),Ae=!0}catch(o){_e(n,t,o)}else try{ot.removeChild(n.stateNode),Ae=!0}catch(o){_e(n,t,o)}break;case 18:ot!==null&&(kn?(e=ot,sv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ur(e)):sv(ot,n.stateNode));break;case 4:a=ot,l=kn,ot=n.stateNode.containerInfo,kn=!0,Sa(e,t,n),ot=a,kn=l;break;case 0:case 11:case 14:case 15:so(2,n,t),He||so(4,n,t),Sa(e,t,n);break;case 1:He||(Yt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&b0(n,t,a)),Sa(e,t,n);break;case 21:Sa(e,t,n);break;case 22:He=(a=He)||n.memoizedState!==null,Sa(e,t,n),He=a;break;case 30:Yt(n,t),Sa(e,t,n);break;case 7:He||Yt(n,t),Sa(e,t,n);break;default:Sa(e,t,n)}}function M0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ur(e)}catch(n){_e(t,t.return,n)}}}function R0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ur(e)}catch(n){_e(t,t.return,n)}}function Wx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Jb),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Jb),t;default:throw Error(z(435,e.tag))}}function Wu(e,t){var n=Wx(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=dw.bind(null,e,a);a.then(l,l)}})}function vn(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var o=a[l],i=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if(fo(s.type)){ot=s.stateNode,kn=!1;break e}break;case 5:ot=s.stateNode,kn=!1;break e;case 3:case 4:ot=s.stateNode.containerInfo,kn=!0;break e}s=s.return}if(ot===null)throw Error(z(160));k0(i,r,o),ot=null,kn=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)A0(t,e,n),t=t.sibling}var xa=null;function A0(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var o=0;o<a.length;o++){var i=a[o];i.ref.impl=i.nextImpl}vn(t,e,n),yn(e),l&4&&(so(3,e,e.return),Gs(3,e),so(5,e,e.return));break;case 1:vn(t,e,n),yn(e),l&512&&(He||a===null||Yt(a,a.return)),l&64&&Gt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=xa,vn(t,e,n),yn(e),l&512&&(He||a===null||Yt(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(Gt)e.stateNode=aS(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=o.ownerDocument||o;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[Ls]||a[Qt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),en(a,t,n),a[Qt]=e,It(a),t=a;break e;case"link":if(o=bv("link","href",l).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}a=l.createElement(t),en(a,t,n),l.head.appendChild(a);break;case"meta":if(o=bv("meta","content",l).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}a=l.createElement(t),en(a,t,n),l.head.appendChild(a);break;default:throw Error(z(468,t))}a[Qt]=e,It(a),t=a}e.stateNode=t}else Gt||Xm(o,e.type,e.stateNode);else e.stateNode=gv(o,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||He||t.parentNode.removeChild(t)):l.count--,n===null?Gt||Xm(o,e.type,e.stateNode):gv(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Ef(e,e.memoizedProps,a.memoizedProps);break;case 27:vn(t,e,n),yn(e),l&512&&(He||a===null||Yt(a,a.return)),a!==null&&l&4&&Ef(e,e.memoizedProps,a.memoizedProps);break;case 5:if(o=La,La=!1,vn(t,e,n),La=o,yn(e),l&512&&(He||a===null||Yt(a,a.return)),e.flags&32){t=e.stateNode;try{Wi(t,""),Ae=!0}catch(c){_e(e,e.return,c)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,Ef(e,t,a!==null?a.memoizedProps:t)),l&1024&&(kf=!0);break;case 6:if(vn(t,e,n),yn(e),l&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Ae=!0}catch(c){_e(e,e.return,c)}}break;case 3:if(Ae=!1,Sc=null,o=xa,xa=Rs(t.containerInfo),vn(t,e,n),xa=o,yn(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{ur(t.containerInfo)}catch(c){_e(e,e.return,c)}kf&&(kf=!1,O0(e)),Ae=!1;break;case 4:l=La,La=Gt,a=Wg(),o=xa,xa=Rs(e.stateNode.containerInfo),vn(t,e,n),yn(e),xa=o,Ae&&as&&(Xc=!0),Ae=a,La=l;break;case 12:vn(t,e,n),yn(e);break;case 31:vn(t,e,n),yn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Wu(e,t)));break;case 13:vn(t,e,n),yn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(md=Fn()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Wu(e,t)));break;case 22:o=e.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var r=Gt,s=He,u=La;Gt=r||o,La=u||o,He=s||i,vn(t,e,n),He=s,La=u,Gt=r,yn(e),l&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||a===null||i||Gt||He||(t=i||He,n=Gt,a=He,Gt=o||Gt,He=t,_l(e,2),Gt=n,He=a),!o&&La||Nm(e,o)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Wu(e,n))));break;case 19:vn(t,e,n),yn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Wu(e,t)));break;case 30:l&512&&(He||a===null||Yt(a,a.return)),l=Wg(),o=as,i=(n&335544064)===n,r=e.memoizedProps,as=i&&xl(r.default,r.update)!=="none",vn(t,e,n),yn(e),i&&a!==null&&Ae&&(e.flags|=4),as=o,Ae=l;break;case 21:break;case 7:l&512&&(He||a===null||Yt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:vn(t,e,n),yn(e)}}function yn(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(v0(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(Ap(l)){var o=l.stateNode;a===null?a=[o]:a.push(o)}if(Rp(l))break;l=l.return}var i=a;if(n==null)throw Error(z(160));switch(n.tag){case 27:var r=n.stateNode,s=Nf(e);qc(e,s,r,i);break;case 5:var u=n.stateNode;n.flags&32&&(Wi(u,""),n.flags&=-33);var c=Nf(e);qc(e,c,u,i);break;case 3:case 4:var p=n.stateNode.containerInfo,f=Nf(e);Sm(e,f,p,i);break;default:throw Error(z(161))}}catch(d){_e(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function O0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;O0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,sr=!0,t.reset(),sr=!1),e=e.sibling}}function Ei(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)D0(t,e),t=t.sibling;else w0(t,!1)}function D0(e,t){var n=e.alternate;if(n===null)Cm(e,!1);else switch(e.tag){case 3:if(Em=Pa=!1,Fb(),Ei(t,e),!Pa&&!Xc){if(e=Ga,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];oS(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Em=!0}Ga=null;break;case 5:Ei(t,e);break;case 4:a=Pa,Pa=!1,Ei(t,e),Pa&&(Xc=!0),Pa=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Cm(e,!1):Ei(t,e));break;case 30:a=Pa,l=Fb(),Pa=!1,Ei(t,e),Pa&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=gl(o,i),i=gl(n.memoizedProps,i);var r=xl(o.default,o.update);r==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,Rn=0,t=Op(e,n,t,i,r,o,!0),Rn!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(nr(e,e.memoizedProps.onUpdate),Ga=l):l!==null&&(l.push.apply(l,Ga),Ga=l),Pa=(e.flags&32)!==0?!0:a;break;default:Ei(t,e)}}function _a(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)T0(e,t.alternate,t),t=t.sibling}function _l(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:so(4,n,n.return),_l(n,a);break;case 1:Yt(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&b0(n,n.return,l),_l(n,a);break;case 27:(a&2)!==0&&pS(n.stateNode,n.type,n.memoizedProps);case 5:Yt(n,n.return),n.tag!==5&&n.tag!==27||ms(n),_l(n,a);break;case 6:ms(n);break;case 26:Yt(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||He||l.parentNode.removeChild(l),_l(n,a);break;case 22:n.memoizedState===null&&_l(n,a);break;case 30:Yt(n,n.return),_l(n,a);break;case 7:Yt(n,n.return);default:_l(n,a)}e=e.sibling}}function Ca(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,o=t,i=o.flags,r=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:Ca(l,o,n),Gs(4,o);break;case 1:if(Ca(l,o,n),a=o,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(c){_e(a,a.return,c)}if(a=o,l=a.updateQueue,l!==null){var s=a.stateNode;try{var u=l.shared.hiddenCallbacks;if(u!==null)for(l.shared.hiddenCallbacks=null,l=0;l<u.length;l++)Ey(u[l],s)}catch(c){_e(a,a.return,c)}}r&&i&64&&g0(o),Ua(o,o.return);break;case 27:(n&2)!==0&&y0(o);case 5:o.tag!==5&&o.tag!==27||Xb(o),Ca(l,o,n),r&&a===null&&i&4&&ym(o),Ua(o,o.return);break;case 6:Xb(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||Gt||Xm(Rs(s.ownerDocument),o.type,s),Ca(l,o,n),r&&a===null&&i&4&&ym(o),Ua(o,o.return);break;case 12:Ca(l,o,n);break;case 31:Ca(l,o,n),r&&i&4&&M0(l,o);break;case 13:Ca(l,o,n),r&&i&4&&R0(l,o);break;case 22:o.memoizedState===null&&Ca(l,o,n),Ua(o,o.return);break;case 30:Ca(l,o,n),Ua(o,o.return);break;case 7:Ua(o,o.return);default:Ca(l,o,n)}t=t.sibling}}function Dp(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&_s(n))}function Bp(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&_s(e))}function ta(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)B0(e,t,n,a),t=t.sibling;else l&&x0(t)}function B0(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&gc(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:ta(e,t,n,a),o&2048&&Gs(9,t);break;case 1:ta(e,t,n,a);break;case 3:ta(e,t,n,a),l&&Em&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&_s(o)));break;case 12:if(o&2048){ta(e,t,n,a),o=t.stateNode;try{var i=t.memoizedProps,r=i.id,s=i.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(u){_e(t,t.return,u)}}else ta(e,t,n,a);break;case 31:ta(e,t,n,a);break;case 13:ta(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?(l&&r!==null&&r.memoizedState===null&&gc(r),i._visibility&2?ta(e,t,n,a):ps(e,t)):(l&&r!==null&&r.memoizedState!==null&&gc(t),i._visibility&2?ta(e,t,n,a):(i._visibility|=2,ki(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Dp(r,t);break;case 24:ta(e,t,n,a),o&2048&&Bp(t.alternate,t);break;case 30:l&&(o=t.alternate,o!==null&&(Ka(o.child,!0),Ka(t.child,!0))),ta(e,t,n,a);break;default:ta(e,t,n,a)}}function ki(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,r=n,s=a,u=i.flags;switch(i.tag){case 0:case 11:case 15:ki(o,i,r,s,l),Gs(8,i);break;case 23:break;case 22:var c=i.stateNode;i.memoizedState!==null?c._visibility&2?ki(o,i,r,s,l):ps(o,i):(c._visibility|=2,ki(o,i,r,s,l)),l&&u&2048&&Dp(i.alternate,i);break;case 24:ki(o,i,r,s,l),l&&u&2048&&Bp(i.alternate,i);break;default:ki(o,i,r,s,l)}t=t.sibling}}function ps(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:ps(n,a),l&2048&&Dp(a.alternate,a);break;case 24:ps(n,a),l&2048&&Bp(a.alternate,a);break;default:ps(n,a)}t=t.sibling}}var zo=8192;function Oo(e,t,n){if(e.subtreeFlags&zo)for(e=e.child;e!==null;)z0(e,t,n),e=e.sibling}function z0(e,t,n){switch(e.tag){case 26:Oo(e,t,n),e.flags&zo&&(e.memoizedState!==null?aT(n,xa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&yv(n,e)));break;case 5:Oo(e,t,n),e.flags&zo&&(e=e.stateNode,(t&335544128)===t&&yv(n,e));break;case 3:case 4:var a=xa;xa=Rs(e.stateNode.containerInfo),Oo(e,t,n),xa=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=zo,zo=16777216,Oo(e,t,n),zo=a):Oo(e,t,n));break;case 30:if((e.flags&zo)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,Xn===null&&(Xn=new Map),Xn.set(a,l)}Oo(e,t,n);break;default:Oo(e,t,n)}}function H0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Qr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];qt=a,L0(a,e)}H0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)V0(e),e=e.sibling}function V0(e){switch(e.tag){case 0:case 11:case 15:Qr(e),e.flags&2048&&so(9,e,e.return);break;case 3:Qr(e);break;case 12:Qr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,bc(e)):Qr(e);break;default:Qr(e)}}function bc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];qt=a,L0(a,e)}H0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:so(8,t,t.return),bc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,bc(t));break;default:bc(t)}e=e.sibling}}function L0(e,t){for(;qt!==null;){var n=qt;switch(n.tag){case 0:case 11:case 15:so(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:_s(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,qt=a;else e:for(n=e;qt!==null;){a=qt;var l=a.sibling,o=a.return;if(N0(a),a===n){qt=null;break e}if(l!==null){l.return=o,qt=l;break e}qt=o}}}var ew={getCacheForType:function(e){var t=Zt(Nt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Zt(Nt).controller.signal}},tw=typeof WeakMap=="function"?WeakMap:Map,Oe=0,Ie=null,we=null,Ne=0,Le=0,Gn=null,Fl=!1,pr=!1,zp=!1,Sl=0,bt=0,uo=0,Go=0,jc=0,jn=0,tr=0,hs=null,Mn=null,Mm=!1,md=0,P0=0,Fc=1/0,Jc=null,to=null,dt=0,Ta=null,Yo=null,Ja=0,Rm=0,Am=null,_0=null,Ki=null,Yi=null,Qi=null,gs=0,vc=null;function Yn(){return(Oe&2)!==0&&Ne!==0?Ne&-Ne:re.T!==null?Vp():Iv()}function U0(){if(jn===0)if((Ne&536870912)===0||ve){var e=Uu;Uu<<=1,(Uu&3932160)===0&&(Uu=262144),jn=e}else jn=536870912;return e=tn.current,e!==null&&(e.flags|=32),jn}function nr(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=rS(gl(e.memoizedProps,n))),Yi===null&&(Yi=[]),Yi.push(t.bind(null,a))}}function On(e,t,n){(e===Ie&&(Le===2||Le===9)||e.cancelPendingCommit!==null)&&(ar(e,0),Jl(e,Ne,jn,!1)),Vs(e,n),((Oe&2)===0||e!==Ie)&&(e===Ie&&((Oe&2)===0&&(Go|=n),bt===4&&Jl(e,Ne,jn,!1)),Qa(e))}function G0(e,t,n){if((Oe&6)!==0)throw Error(z(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Hs(e,t),l=a?lw(e,t):Mf(e,t,!0),o=a;do{if(l===0){pr&&!a&&Jl(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!nw(n)){l=Mf(e,t,!1),o=!1;continue}if(l===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var r=e;l=hs;var s=r.current.memoizedState.isDehydrated;if(s&&(ar(r,i).flags|=256),i=Mf(r,i,!1),i!==2&&i!==6){if(zp&&!s){r.errorRecoveryDisabledLanes|=o,Go|=o,l=4;break e}o=Mn,Mn=l,o!==null&&(Mn===null?Mn=o:Mn.push.apply(Mn,o))}l=i}if(o=!1,l!==2)continue}}if(l===1){ar(e,0),Jl(e,t,0,!0);break}e:{switch(a=e,o=l,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Jl(a,t,jn,!Fl);break e;case 2:Mn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(l=md+300-Fn(),10<l)){if(Jl(a,t,jn,!Fl),Wc(a,0,!0)!==0)break e;Ja=t,a.timeoutHandle=Pp(Kb.bind(null,a,n,Mn,Jc,Mm,t,jn,Go,tr,Fl,o,"Throttled",-0,0),l);break e}Kb(a,n,Mn,Jc,Mm,t,jn,Go,tr,Fl,o,null,-0,0)}}break}while(!0);Qa(e)}function Kb(e,t,n,a,l,o,i,r,s,u,c,p,f,d){e.timeoutHandle=-1;var b=t.subtreeFlags,x=(o&335544064)===o;if(p=null,(x||b&8192||(b&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ia},Xn=null,z0(t,o,p),x&&(b=p,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(b.count++,b.waitingForViewTransition=!0,b=As.bind(b),x.finished.then(b,b))),b=(o&62914560)===o?md-Fn():(o&4194048)===o?P0-Fn():0,b=lT(p,b),b!==null)){Ja=o,e.cancelPendingCommit=b(Qb.bind(null,e,t,o,n,a,l,i,r,s,u,c,p,null,f,d)),Jl(e,o,i,!u);return}Qb(e,t,o,n,a,l,i,r,s,u,c,p)}function nw(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],o=l.getSnapshot;l=l.value;try{if(!Qn(o(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Jl(e,t,n,a){t=Pv(e,t),t&=~jc,t&=~Go,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var o=31-Kn(l),i=1<<o;a[o]=-1,l&=~i}n!==0&&Uv(e,n,t)}function pd(){return(Oe&6)===0?(qs(0,!1),!1):!0}function Hp(){if(we!==null){if(Le===0)var e=we.return;else e=we,fl=ei=null,vp(e),ji=null,ws=0,e=we;for(;e!==null;)h0(e.alternate,e),e=e.return;we=null}}function ar(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Tw(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ja=0,Hp(),Ie=e,we=n=ml(e.current,null),Ne=t,Le=0,Gn=null,Fl=!1,pr=Hs(e,t),zp=!1,tr=jn=jc=Go=uo=bt=0,Mn=hs=null,Mm=!1,Sl=Pv(e,t),ld(),n}function q0(e,t){pe=null,re.H=_c,t===fr||t===rd?(t=Cb(),Le=3):t===cp?(t=Cb(),Le=4):Le=t===Np?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Gn=t,we===null&&(bt=1,Uc(e,ia(t,e.current)))}function I0(){var e=tn.current;return e===null?!0:(Ne&4194048)===Ne?mn===null:(Ne&62914560)===Ne||(Ne&536870912)!==0?e===mn:!1}function X0(){var e=re.H;return re.H=_c,e===null?_c:e}function j0(){var e=re.A;return re.A=ew,e}function Kc(){bt=4,Fl||(Ne&4194048)!==Ne&&tn.current!==null||(pr=!0),(uo&134217727)===0&&(Go&134217727)===0||Ie===null||Jl(Ie,Ne,jn,!1)}function Mf(e,t,n){var a=Oe;Oe|=2;var l=X0(),o=j0();(Ie!==e||Ne!==t)&&(Jc=null,ar(e,t)),t=!1;var i=bt;e:do try{if(Le!==0&&we!==null){var r=we,s=Gn;switch(Le){case 8:Hp(),i=6;break e;case 3:case 2:case 9:case 6:tn.current===null&&(t=!0);var u=Le;if(Le=0,Gn=null,Ui(e,r,s,u),n&&pr){i=0;break e}break;default:u=Le,Le=0,Gn=null,Ui(e,r,s,u)}}aw(),i=bt;break}catch(c){q0(e,c)}while(!0);return t&&e.shellSuspendCounter++,fl=ei=null,Oe=a,re.H=l,re.A=o,we===null&&(Ie=null,Ne=0,ld()),i}function aw(){for(;we!==null;)F0(we)}function lw(e,t){var n=Oe;Oe|=2;var a=X0(),l=j0();Ie!==e||Ne!==t?(Jc=null,Fc=Fn()+500,ar(e,t)):pr=Hs(e,t);e:do try{if(Le!==0&&we!==null){t=we;var o=Gn;t:switch(Le){case 1:Le=0,Gn=null,Ui(e,t,o,1);break;case 2:case 9:if(Sb(o)){Le=0,Gn=null,Yb(t);break}t=function(){Le!==2&&Le!==9||Ie!==e||(Le=7),Qa(e)},o.then(t,t);break e;case 3:Le=7;break e;case 4:Le=5;break e;case 7:Sb(o)?(Le=0,Gn=null,Yb(t)):(Le=0,Gn=null,Ui(e,t,o,7));break;case 5:var i=null;switch(we.tag){case 26:i=we.memoizedState;case 5:case 27:var r=we;if(i?bS(i):r.stateNode.complete){Le=0,Gn=null;var s=r.sibling;if(s!==null)we=s;else{var u=r.return;u!==null?(we=u,hd(u)):we=null}break t}}Le=0,Gn=null,Ui(e,t,o,5);break;case 6:Le=0,Gn=null,Ui(e,t,o,6);break;case 8:Hp(),bt=6;break e;default:throw Error(z(462))}}ow();break}catch(c){q0(e,c)}while(!0);return fl=ei=null,re.H=a,re.A=l,Oe=n,we!==null?0:(Ie=null,Ne=0,ld(),bt)}function ow(){for(;we!==null&&!xC();)F0(we)}function F0(e){var t=p0(e.alternate,e,Sl);e.memoizedProps=e.pendingProps,t===null?hd(e):we=t}function Yb(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Lb(n,t,t.pendingProps,t.type,void 0,Ne);break;case 11:t=Lb(n,t,t.pendingProps,t.type.render,t.ref,Ne);break;case 5:vp(t);var a=t;a===Xt&&(ve?(Dc(a),a.tag===5&&a.stateNode!=null&&(Qe=a.stateNode)):(Dc(a),ve=!0));default:h0(n,t),t=we=gy(t,Sl),t=p0(n,t,Sl)}e.memoizedProps=e.pendingProps,t===null?hd(e):we=t}function Ui(e,t,n,a){fl=ei=null,vp(t),ji=null,ws=0;var l=t.return;try{if(Fx(e,l,t,n,Ne)){bt=1,Uc(e,ia(n,e.current)),we=null;return}}catch(o){if(l!==null)throw we=l,o;bt=1,Uc(e,ia(n,e.current)),we=null;return}t.flags&32768?(ve||a===1?e=!0:pr||(Ne&536870912)!==0?e=!1:(Fl=e=!0,(a===2||a===9||a===3||a===6)&&(a=tn.current,a!==null&&a.tag===13&&(a.flags|=16384))),J0(t,e)):hd(t)}function hd(e){var t=e;do{if((t.flags&32768)!==0){J0(t,Fl);return}e=t.return;var n=Qx(t.alternate,t,Sl);if(n!==null){we=n;return}if(t=t.sibling,t!==null){we=t;return}we=t=e}while(t!==null);bt===0&&(bt=5)}function J0(e,t){do{var n=Zx(e.alternate,e);if(n!==null){n.flags&=32767,we=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){we=e;return}we=e=n}while(e!==null);bt=6,we=null}function Qb(e,t,n,a,l,o,i,r,s,u,c,p){e.cancelPendingCommit=null;do gd();while(dt!==0);if((Oe&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===Ie&&(we=Ie=null,Ne=0),Yo=t,Ta=e,Ja=n,Am=l,_0=a,iw(e,t,n,i,r,s,p)}}function iw(e,t,n,a,l,o,i){var r=t.lanes|t.childLanes;if(Rm=r,r|=lp,DC(e,n,r,a,l,o),Yi=null,(n&335544064)===n?(Qi=zx(e),a=10262):(Qi=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,fw(kc,function(){return zm(),null})):(e.callbackNode=null,e.callbackPriority=0),Ic=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=re.T,re.T=null,l=De.p,De.p=2,o=Oe,Oe|=4;try{$x(e,t,n)}finally{Oe=o,De.p=l,re.T=a}}dt=1,Ic?Ki=Aw(i,e.containerInfo,Qi,Om,Dm,sw,Bm,zm,rw,null,null):(Om(),Dm(),Bm())}function rw(e){if(dt!==0){var t=Ta.onRecoverableError;t(e,{componentStack:null})}}function sw(){dt===3&&(dt=0,D0(Yo,Ta),dt=4)}function Om(){if(dt===1){dt=0;var e=Ta,t=Yo,n=Ja,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=re.T,re.T=null;var l=De.p;De.p=2;var o=Oe;Oe|=4;try{as=Xc=!1,A0(t,e,n),n=Pm;var i=sy(e.containerInfo),r=n.focusedElem,s=n.selectionRange;if(i!==r&&r&&r.ownerDocument&&ry(r.ownerDocument.documentElement,r)){if(s!==null&&ap(r)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in r)r.selectionStart=u,r.selectionEnd=Math.min(c,r.value.length);else{var p=r.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var d=f.getSelection(),b=r.textContent.length,x=Math.min(s.start,b),w=s.end===void 0?x:Math.min(s.end,b);!d.extend&&x>w&&(i=w,w=x,x=i);var h=fb(r,x),v=fb(r,w);if(h&&v&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==v.node||d.focusOffset!==v.offset)){var S=p.createRange();S.setStart(h.node,h.offset),d.removeAllRanges(),x>w?(d.addRange(S),d.extend(v.node,v.offset)):(S.setEnd(v.node,v.offset),d.addRange(S))}}}}for(p=[],d=r;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<p.length;r++){var y=p[r];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}sr=!!Lm,Pm=Lm=null}finally{Oe=o,De.p=l,re.T=a}}e.current=t,dt=2}}function Dm(){if(dt===2){dt=0;var e=Ta,t=Yo,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=re.T,re.T=null;var a=De.p;De.p=2;var l=Oe;Oe|=4;try{T0(e,t.alternate,t)}finally{Oe=l,De.p=a,re.T=n}}dt=3}}function Bm(){if(dt===4||dt===3){dt=0;var e=Ki;Ki=null,wC();var t=Ta,n=Yo,a=Ja,l=_0,o=(a&335544064)===a?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?dt=5:(dt=0,Yo=Ta=null,K0(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(to=null),Zm(a),n=n.stateNode,Jn&&typeof Jn.onCommitFiberRoot=="function")try{Jn.onCommitFiberRoot(zs,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=re.T,o=De.p,De.p=2,re.T=null;try{for(var i=t.onRecoverableError,r=0;r<l.length;r++){var s=l[r];i(s.value,{componentStack:s.stack})}}finally{re.T=n,De.p=o}}if(l=Yi,i=Qi,Qi=null,l!==null&&(Yi=null,i===null&&(i=[]),e!==null))for(s=0;s<l.length;s++)n=(0,l[s])(i),n!==void 0&&e.finished.finally(n);(Ja&3)!==0&&gd(),Qa(t),o=t.pendingLanes,(a&261930)!==0&&(o&42)!==0?t===vc?gs++:(gs=0,vc=t):(gs=0,vc=null),qs(0,!1)}}function K0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,_s(t)))}function gd(){return Ki!==null&&(Ki.skipTransition(),Ki=null),Om(),Dm(),Bm(),zm()}function zm(){if(dt!==5)return!1;var e=Ta,t=Rm;Rm=0;var n=Zm(Ja),a=re.T,l=De.p;try{De.p=32>n?32:n,re.T=null,n=Am,Am=null;var o=Ta,i=Ja;if(dt=0,Yo=Ta=null,Ja=0,(Oe&6)!==0)throw Error(z(331));var r=Oe;if(Oe|=4,V0(o.current),B0(o,o.current,i,n),Oe=r,qs(0,!1),Jn&&typeof Jn.onPostCommitFiberRoot=="function")try{Jn.onPostCommitFiberRoot(zs,o)}catch{}return!0}finally{De.p=l,re.T=a,K0(e,t)}}function Zb(e,t,n){t=ia(n,t),t=mm(e.stateNode,t,2),e=$l(e,t,2),e!==null&&(Vs(e,2),Qa(e))}function _e(e,t,n){if(e.tag===3)Zb(e,e,n);else for(;t!==null;){if(t.tag===3){Zb(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(to===null||!to.has(a))){e=ia(n,e),n=u0(2),a=$l(t,n,2),a!==null&&(c0(n,a,t,e),Vs(a,2),Qa(a));break}}t=t.return}}function Rf(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new tw;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(zp=!0,l.add(n),e=uw.bind(null,e,t,n),t.then(e,e))}function uw(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ie===e&&(Ne&n)===n&&((bt===4||bt===3&&(Ne&62914560)===Ne&&300>Fn()-md)&&(Oe&2)===0?ar(e,0):jc|=n,tr===Ne&&(tr=0)),Qa(e)}function Y0(e,t){t===0&&(t=_v()),e=Wo(e,t),e!==null&&(Vs(e,t),Qa(e))}function cw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Y0(e,n)}function dw(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(z(314))}a!==null&&a.delete(t),Y0(e,n)}function fw(e,t){return Ym(e,t)}var lr=null,Mi=null,Hm=!1,Yc=!1,Af=!1,Kl=0;function Qa(e){e!==Mi&&e.next===null&&(Mi===null?lr=Mi=e:Mi=Mi.next=e),Yc=!0,Hm||(Hm=!0,pw())}function qs(e,t){if(!Af&&Yc){Af=!0;do for(var n=!1,a=lr;a!==null;){if(!t)if(e!==0){var l=a.pendingLanes;if(l===0)var o=0;else{var i=a.suspendedLanes,r=a.pingedLanes;o=(1<<31-Kn(42|e)+1)-1,o&=l&~(i&~r),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,$b(a,o))}else o=Ne,o=Wc(a,a===Ie?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||Hs(a,o)||(n=!0,$b(a,o));a=a.next}while(n);Af=!1}}function mw(){Q0()}function Q0(){Yc=Hm=!1;var e=0;Kl!==0&&ww()&&(e=Kl);for(var t=Fn(),n=null,a=lr;a!==null;){var l=a.next,o=Z0(a,t);o===0?(a.next=null,n===null?lr=l:n.next=l,l===null&&(Mi=n)):(n=a,(e!==0||(o&3)!==0)&&(Yc=!0)),a=l}dt!==0&&dt!==5||qs(e,!1),Kl!==0&&(Kl=0)}function Z0(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Kn(o),r=1<<i,s=l[i];s===-1?((r&n)===0||(r&a)!==0)&&(l[i]=OC(r,t)):s<=t&&(e.expiredLanes|=r),o&=~r}if(t=Ie,n=Ne,n=Wc(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Le===2||Le===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&sf(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Hs(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&sf(a),Zm(n)){case 2:case 8:n=Vv;break;case 32:n=kc;break;case 268435456:n=Lv;break;default:n=kc}return a=$0.bind(null,e),n=Ym(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&sf(a),e.callbackPriority=2,e.callbackNode=null,2}function $0(e,t){if(dt!==0&&dt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(gd()&&e.callbackNode!==n)return null;var a=Ne;return a=Wc(e,e===Ie?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(G0(e,a,t),Z0(e,Fn()),e.callbackNode!=null&&e.callbackNode===n?$0.bind(null,e):null)}function $b(e,t){if(gd())return null;G0(e,t,!0)}function pw(){Ew(function(){(Oe&6)!==0?Ym(Hv,mw):Q0()})}function Vp(){if(Kl===0){var e=jo;e===0&&(e=_u,_u<<=1,(_u&261888)===0&&(_u=256)),Kl=e}return Kl}function Wb(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ic(e)}function hw(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var o=Wb((l[Bn]||null).action),i=a.submitter;i&&(t=(t=i[Bn]||null)?Wb(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var r=new td("action","action",null,a,l);e.push({event:r,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Kl!==0){var s=new FormData(l,i);dm(n,{pending:!0,data:s,method:l.method,action:o},null,s)}}else typeof o=="function"&&(r.preventDefault(),s=new FormData(l,i),dm(n,{pending:!0,data:s,method:l.method,action:o},o,s))},currentTarget:l}]})}}for(ec=0;ec<em.length;ec++)tc=em[ec],ev=tc.toLowerCase(),tv=tc[0].toUpperCase()+tc.slice(1),Ea(ev,"on"+tv);var tc,ev,tv,ec;Ea(cy,"onAnimationEnd");Ea(dy,"onAnimationIteration");Ea(fy,"onAnimationStart");Ea("dblclick","onDoubleClick");Ea("focusin","onFocus");Ea("focusout","onBlur");Ea(Nx,"onTransitionRun");Ea(kx,"onTransitionStart");Ea(Mx,"onTransitionCancel");Ea(my,"onTransitionEnd");$i("onMouseEnter",["mouseout","mouseover"]);$i("onMouseLeave",["mouseout","mouseover"]);$i("onPointerEnter",["pointerout","pointerover"]);$i("onPointerLeave",["pointerout","pointerover"]);Zo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Zo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Zo("onBeforeInput",["compositionend","keypress","textInput","paste"]);Zo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Zo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Zo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ns="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ns));function W0(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var i=a.length-1;0<=i;i--){var r=a[i],s=r.instance,u=r.currentTarget;if(r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=u;try{o(l)}catch(c){Rc(c)}l.currentTarget=null,o=s}else for(i=0;i<a.length;i++){if(r=a[i],s=r.instance,u=r.currentTarget,r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=u;try{o(l)}catch(c){Rc(c)}l.currentTarget=null,o=s}}}}function xe(e,t){var n=t[Yg];n===void 0&&(n=t[Yg]=new Set);var a=e+"__bubble";n.has(a)||(eS(t,e,2,!1),n.add(a))}function Of(e,t,n){var a=0;t&&(a|=4),eS(n,e,a,t)}var nc="_reactListening"+Math.random().toString(36).slice(2);function Lp(e){if(!e[nc]){e[nc]=!0,jv.forEach(function(n){n!=="selectionchange"&&(gw.has(n)||Of(n,!1,e),Of(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[nc]||(t[nc]=!0,Of("selectionchange",!1,t))}}function eS(e,t,n,a){switch(TS(t)){case 2:var l=sT;break;case 8:l=uT;break;default:l=Xp}n=l.bind(null,t,n,e),l=void 0,!Qf||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Df(e,t,n,a,l){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var r=a.stateNode.containerInfo;if(r===l)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===l)return;i=i.return}for(;r!==null;){if(i=Ho(r),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=o=i;continue e}r=r.parentNode}}a=a.return}Wv(function(){var u=o,c=Wm(n),p=[];e:{var f=py.get(e);if(f!==void 0){var d=td,b=e;switch(e){case"keypress":if(sc(n)===0)break e;case"keydown":case"keyup":d=nx;break;case"focusin":b="focus",d=pf;break;case"focusout":b="blur",d=pf;break;case"beforeblur":case"afterblur":d=pf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=ab;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=XC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=rx;break;case cy:case dy:case fy:d=JC;break;case my:d=ux;break;case"scroll":case"scrollend":d=qC;break;case"wheel":d=dx;break;case"copy":case"cut":case"paste":d=YC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=ob;break;case"submit":d=ox;break;case"toggle":case"beforetoggle":d=mx}var x=(t&4)!==0,w=!x&&(e==="scroll"||e==="scrollend"),h=x?f!==null?f+"Capture":null:f;x=[];for(var v=u,S;v!==null;){var y=v;if(S=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||S===null||h===null||(y=vs(v,h),y!=null&&x.push(ks(v,y,S))),w)break;v=v.return}0<x.length&&(f=new d(f,b,null,n,c),p.push({event:f,listeners:x}))}}if((t&7)===0){e:{if(d=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",d&&n!==Yf&&(b=n.relatedTarget||n.fromElement)&&(Ho(b)||b[cr]))break e;(f||d)&&(b=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,f?(d=n.relatedTarget||n.toElement,f=u,d=d?Ho(d):null,d!==null&&(w=Bs(d),x=d.tag,d!==w||x!==5&&x!==27&&x!==6)&&(d=null)):(f=null,d=u),f!==d&&(x=ab,y="onMouseLeave",h="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(x=ob,y="onPointerLeave",h="onPointerEnter",v="pointer"),w=f==null?b:ts(f),S=d==null?b:ts(d),b=new x(y,v+"leave",f,n,c),b.target=w,b.relatedTarget=S,y=null,Ho(c)===u&&(x=new x(h,v+"enter",d,n,c),x.target=S,x.relatedTarget=w,y=x),w=y,x=f&&d?Lf(f,d,bw):null,f!==null&&nv(p,b,f,x,!1),d!==null&&w!==null&&nv(p,w,d,x,!0)))}e:{if(f=u?ts(u):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var C=ub;else if(sb(f))if(oy)C=wx;else{C=Cx;var O=Sx}else d=f.nodeName,!d||d.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&$m(u.elementType)&&(C=ub):C=xx;if(C&&(C=C(e,u))){ly(p,C,n,c);break e}O&&O(e,f,u)}switch(O=u?ts(u):window,e){case"focusin":(sb(O)||O.contentEditable==="true")&&(zi=O,$f=u,is=null);break;case"focusout":is=$f=zi=null;break;case"mousedown":Wf=!0;break;case"contextmenu":case"mouseup":case"dragend":Wf=!1,mb(p,n,c);break;case"selectionchange":if(Ex)break;case"keydown":case"keyup":mb(p,n,c)}var A;if(np)e:{switch(e){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else Bi?ny(e,n)&&(R="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(ty&&n.locale!=="ko"&&(Bi||R!=="onCompositionStart"?R==="onCompositionEnd"&&Bi&&(A=ey()):(Xl=c,ep="value"in Xl?Xl.value:Xl.textContent,Bi=!0)),O=Qc(u,R),0<O.length&&(R=new lb(R,e,null,n,c),p.push({event:R,listeners:O}),A?R.data=A:(A=ay(n),A!==null&&(R.data=A)))),(A=hx?gx(e,n):bx(e,n))&&(R=Qc(u,"onBeforeInput"),0<R.length&&(O=new lb("onBeforeInput","beforeinput",null,n,c),p.push({event:O,listeners:R}),O.data=A)),hw(p,e,u,n,c)}W0(p,t)})}function ks(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Qc(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,o=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||o===null||(l=vs(e,n),l!=null&&a.unshift(ks(e,l,o)),l=vs(e,t),l!=null&&a.push(ks(e,l,o))),e.tag===3)return a;e=e.return}return[]}function bw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function nv(e,t,n,a,l){for(var o=t._reactName,i=[];n!==null&&n!==a;){var r=n,s=r.alternate,u=r.stateNode;if(r=r.tag,s!==null&&s===a)break;r!==5&&r!==26&&r!==27||u===null||(s=u,l?(u=vs(n,o),u!=null&&i.unshift(ks(n,u,s))):l||(u=vs(n,o),u!=null&&i.push(ks(n,u,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var vw=/\r\n?/g,yw=/\u0000|\uFFFD/g;function av(e){return(typeof e=="string"?e:""+e).replace(vw,`
`).replace(yw,"")}function tS(e,t){return t=av(t),av(e)===t}function Pe(e,t,n,a,l,o){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Wi(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Wi(e,""+a);else return;break;case"className":qu(e,"class",a);break;case"tabIndex":qu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":qu(e,n,a);break;case"style":$v(e,a,o);return;case"data":if(t!=="object"){qu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ic(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Pe(e,t,"name",l.name,l,null),Pe(e,t,"formEncType",l.formEncType,l,null),Pe(e,t,"formMethod",l.formMethod,l,null),Pe(e,t,"formTarget",l.formTarget,l,null)):(Pe(e,t,"encType",l.encType,l,null),Pe(e,t,"method",l.method,l,null),Pe(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ic(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Ia);return;case"onScroll":a!=null&&xe("scroll",e);return;case"onScrollEnd":a!=null&&xe("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=ic(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":xe("beforetoggle",e),xe("toggle",e),oc(e,"popover",a);break;case"xlinkActuate":ul(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":ul(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":ul(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":ul(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":ul(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":ul(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":ul(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":ul(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":ul(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":oc(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=UC.get(n)||n,oc(e,n,a);else return}Ae=!0}function Vm(e,t,n,a,l,o){switch(n){case"style":$v(e,a,o);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Wi(e,a);else if(typeof a=="number"||typeof a=="bigint")Wi(e,""+a);else return;break;case"onScroll":a!=null&&xe("scroll",e);return;case"onScrollEnd":a!=null&&xe("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Ia);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fv.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),o=n.slice(2,l?n.length-7:void 0),t=e[Bn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,a,l);break e}Ae=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):oc(e,n,a)}return}Ae=!0}function en(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",e),xe("load",e);var a=!1,l=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Pe(e,t,o,i,n,null)}}l&&Pe(e,t,"srcSet",n.srcSet,n,null),a&&Pe(e,t,"src",n.src,n,null);return;case"input":xe("invalid",e);var r=o=i=l=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var c=n[a];if(c!=null)switch(a){case"name":l=c;break;case"type":i=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":o=c;break;case"defaultValue":r=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(z(137,t));break;default:Pe(e,t,a,c,n,null)}}Yv(e,o,r,s,u,i,l,!1);return;case"select":xe("invalid",e),a=i=o=null;for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case"value":o=r;break;case"defaultValue":i=r;break;case"multiple":a=r;default:Pe(e,t,l,r,n,null)}t=o,n=i,e.multiple=!!a,t!=null?qi(e,!!a,t,!1):n!=null&&qi(e,!!a,n,!0);return;case"textarea":xe("invalid",e),o=l=a=null;for(i in n)if(n.hasOwnProperty(i)&&(r=n[i],r!=null))switch(i){case"value":a=r;break;case"defaultValue":l=r;break;case"children":o=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(z(91));break;default:Pe(e,t,i,r,n,null)}Zv(e,a,l,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Pe(e,t,s,a,n,null));return;case"dialog":xe("beforetoggle",e),xe("toggle",e),xe("cancel",e),xe("close",e);break;case"iframe":case"object":xe("load",e);break;case"video":case"audio":for(a=0;a<Ns.length;a++)xe(Ns[a],e);break;case"image":xe("error",e),xe("load",e);break;case"details":xe("toggle",e);break;case"embed":case"source":case"link":xe("error",e),xe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Pe(e,t,u,a,n,null)}return;default:if($m(t)){for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!==void 0&&Vm(e,t,c,a,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(a=n[r],a!=null&&Pe(e,t,r,a,n,null))}var Sw={};function Cw(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,o=null,i=null,r=null,s=null,u=null,c=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(d)||Pe(e,t,d,null,a,p)}}for(var f in a){var d=a[f];if(p=n[f],a.hasOwnProperty(f)&&(d!=null||p!=null))switch(f){case"type":d!==p&&(Ae=!0),o=d;break;case"name":d!==p&&(Ae=!0),l=d;break;case"checked":d!==p&&(Ae=!0),u=d;break;case"defaultChecked":d!==p&&(Ae=!0),c=d;break;case"value":d!==p&&(Ae=!0),i=d;break;case"defaultValue":d!==p&&(Ae=!0),r=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(z(137,t));break;default:d!==p&&Pe(e,t,f,d,a,p)}}Kf(e,i,r,s,u,c,o,l);return;case"select":d=i=r=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":d=s;default:a.hasOwnProperty(o)||Pe(e,t,o,null,a,s)}for(l in a)if(o=a[l],s=n[l],a.hasOwnProperty(l)&&(o!=null||s!=null))switch(l){case"value":o!==s&&(Ae=!0),f=o;break;case"defaultValue":o!==s&&(Ae=!0),r=o;break;case"multiple":o!==s&&(Ae=!0),i=o;default:o!==s&&Pe(e,t,l,o,a,s)}t=r,n=i,a=d,f!=null?qi(e,!!n,f,!1):!!a!=!!n&&(t!=null?qi(e,!!n,t,!0):qi(e,!!n,n?[]:"",!1));return;case"textarea":d=f=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null&&!a.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:Pe(e,t,r,null,a,l)}for(i in a)if(l=a[i],o=n[i],a.hasOwnProperty(i)&&(l!=null||o!=null))switch(i){case"value":l!==o&&(Ae=!0),f=l;break;case"defaultValue":l!==o&&(Ae=!0),d=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:l!==o&&Pe(e,t,i,l,a,o)}Qv(e,f,d);return;case"option":for(var b in n)f=n[b],n.hasOwnProperty(b)&&f!=null&&!a.hasOwnProperty(b)&&(b==="selected"?e.selected=!1:Pe(e,t,b,null,a,f));for(s in a)f=a[s],d=n[s],a.hasOwnProperty(s)&&f!==d&&(f!=null||d!=null)&&(s==="selected"?(f!==d&&(Ae=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):Pe(e,t,s,f,a,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)f=n[x],n.hasOwnProperty(x)&&f!=null&&!a.hasOwnProperty(x)&&Pe(e,t,x,null,a,f);for(u in a)if(f=a[u],d=n[u],a.hasOwnProperty(u)&&f!==d&&(f!=null||d!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(z(137,t));break;default:Pe(e,t,u,f,a,d)}return;default:if($m(t)){for(var w in n)f=n[w],n.hasOwnProperty(w)&&f!==void 0&&!a.hasOwnProperty(w)&&Vm(e,t,w,void 0,a,f);for(c in a)f=a[c],d=n[c],!a.hasOwnProperty(c)||f===d||f===void 0&&d===void 0||Vm(e,t,c,f,a,d);return}}for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!a.hasOwnProperty(h)&&Pe(e,t,h,null,a,f);for(p in a)f=a[p],d=n[p],!a.hasOwnProperty(p)||f===d||f==null&&d==null||Pe(e,t,p,f,a,d)}function lv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],o=l.transferSize,i=l.initiatorType,r=l.duration;if(o&&r&&lv(i)){for(i=0,r=l.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>r)break;var c=s.transferSize,p=s.initiatorType;c&&lv(p)&&(s=s.responseEnd,i+=c*(s<r?1:(r-u)/(s-u)))}if(--a,t+=8*(o+i)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Lm=null,Pm=null;function Ms(e){return e.nodeType===9?e:e.ownerDocument}function ov(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function nS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function aS(e,t,n,a){return n=Ms(n).createElement(e),n[Qt]=a,n[Bn]=t,en(n,e,t),It(n),n}function _m(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Bf=null;function ww(){var e=window.event;return e&&e.type==="popstate"?e===Bf?!1:(Bf=e,!0):(Bf=null,!1)}var Pp=typeof setTimeout=="function"?setTimeout:void 0,Tw=typeof clearTimeout=="function"?clearTimeout:void 0,iv=typeof Promise=="function"?Promise:void 0,rv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pp,Ew=typeof queueMicrotask=="function"?queueMicrotask:typeof iv<"u"?function(e){return iv.resolve(null).then(e).catch(Nw)}:Pp;function Nw(e){setTimeout(function(){throw e})}function fo(e){return e==="head"}function sv(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),ur(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Hf(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Hf(n);for(var o=n.firstChild;o;){var i=o.nextSibling,r=o.nodeName;o[Ls]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&Hf(e.ownerDocument.body);n=l}while(n);ur(t)}function uv(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function lS(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var o=t[l];0<o.width&&0<o.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function oS(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function iS(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Um(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return iS(t,n,e)}function kw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return iS(t,n,e)}function Mw(e){return e.documentElement.clientHeight}function Rw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Aw(e,t,n,a,l,o,i,r,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var f=u.defaultView,d=f.navigation&&f.navigation.transition,b=u.fonts.status;a();var x=[];if(b==="loaded"&&(Mw(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),b=x.length,e!==null)for(var w=e.suspenseyImages,h=0,v=0;v<w.length;v++){var S=w[v];if(!S.complete){var y=S.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(h+=vS(S),h>Cc){x.length=b;break}S=new Promise(Rw.bind(S)),x.push(S)}}}if(0<x.length)return f=Promise.race([Promise.all(x),new Promise(function(C){return setTimeout(C,500)})]).then(l,l),(d?Promise.allSettled([d.finished,f]):f).then(o,o);if(l(),d)return d.finished.then(o,o);o()},types:n});u.__reactViewTransition=c;var p=[];return c.ready.then(function(){for(var f=u.documentElement.getAnimations({subtree:!0}),d=0;d<f.length;d++){var b=f[d],x=b.effect,w=x.pseudoElement;if(w!=null&&w.startsWith("::view-transition")){p.push(b),b=x.getKeyframes();for(var h=w=void 0,v=!0,S=0;S<b.length;S++){var y=b[S],C=y.width;if(w===void 0)w=C;else if(w!==C){v=!1;break}if(C=y.height,h===void 0)h=C;else if(h!==C){v=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}v&&w!==void 0&&h!==void 0&&(x.setKeyframes(b),v=getComputedStyle(x.target,x.pseudoElement),v.width!==w||v.height!==h)&&(v=b[0],v.width=w,v.height=h,v=b[b.length-1],v.width=w,v.height=h,x.setKeyframes(b))}}i()},function(f){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&s(f)}finally{a(),l(),i()}}),c.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),r()}),c}catch{return a(),l(),i(),null}}function Vo(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Vo.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Xe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Vo.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var o=n[l].effect;o!==null&&o.target===e&&o.pseudoElement===t&&a.push(n[l])}return a};Vo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function rS(e){return{name:e,group:new Vo("group",e),imagePair:new Vo("image-pair",e),old:new Vo("old",e),new:new Vo("new",e)}}function Zn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Zn.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(sS(o,e,t,n)===-1){var i=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(l=i.removeEventListener.bind(i,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=or(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:l}),Dn(this._fragmentFiber.child,!1,Ow,e,r,a)}this._eventListeners=o}};function Ow(e,t,n,a){return Bt(e).addEventListener(t,n,a),!1}Zn.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=sS(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var o=l.cleanup;l=or(l.optionsOrUseCapture),Dn(this._fragmentFiber.child,!1,Dw,e,n,l),a.splice(t,1),o!==null&&o()}};function Dw(e,t,n,a){return Bt(e).removeEventListener(t,n,a),!1}function or(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function cv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function sS(e,t,n,a){if(e.length===0)return-1;a=cv(a);for(var l=0;l<e.length;l++){var o=e[l];if(o.type===t&&o.listener===n&&cv(o.optionsOrUseCapture)===a)return l}return-1}Zn.prototype.dispatchEvent=function(e){var t=Qo(this._fragmentFiber);if(t===null)return!0;t=Bt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var o=n[l];a.addEventListener(o.type,o.attachedListener,or(o.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)o=n[l],a.removeEventListener(o.type,o.attachedListener,or(o.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Zn.prototype.focus=function(e){Dn(this._fragmentFiber.child,!0,uS,e,void 0,void 0)};function uS(e,t){return e.tag===6?!1:(e=Bt(e),Xw(e,t))}Zn.prototype.focusLast=function(e){var t=[];Dn(this._fragmentFiber.child,!0,_p,t,void 0,void 0);for(var n=t.length-1;0<=n&&!uS(t[n],e);n--);};function _p(e,t){return t.push(e),!1}Zn.prototype.blur=function(){var e=Qo(this._fragmentFiber);e!==null&&(e=Bt(e),e=Ms(e).activeElement,e!==null&&Dn(this._fragmentFiber.child,!1,Bw,e,void 0,void 0))};function Bw(e,t){return e.tag===6?!1:(e=Bt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Zn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Dn(this._fragmentFiber.child,!1,zw,e,void 0,void 0)};function zw(e,t){return e.tag===6||(e=Bt(e),t.observe(e)),!1}Zn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Dn(this._fragmentFiber.child,!1,Hw,e,void 0,void 0);for(var n=t=0;n<wa.length;n++){var a=wa[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):wa[t++]=a}wa.length=t}};function Hw(e,t){return e.tag===6||(e=Bt(e),t.unobserve(e)),!1}var wa=[],zf=!1;function Vw(e,t,n){wa.push({fragmentInstance:e,observer:t,instance:n}),zf||(zf=!0,jw(function(){zf=!1;var a=wa;wa=[];for(var l=0;l<a.length;l++){var o=a[l];o.observer.unobserve(o.instance)}}))}Zn.prototype.getClientRects=function(){var e=[];return Dn(this._fragmentFiber.child,!1,Lw,e,void 0,void 0),e};function Lw(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Bt(e),t.push.apply(t,e.getClientRects());return!1}Zn.prototype.getRootNode=function(e){var t=Qo(this._fragmentFiber);return t===null?this:Bt(t).getRootNode(e)};Zn.prototype.compareDocumentPosition=function(e){var t=Qo(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Dn(this._fragmentFiber.child,!1,_p,n,void 0,void 0);var a=Bt(t);if(n.length===0){if(n=a,Ig(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Ov(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=Bt(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Bt(n[0]),l=Bt(n[n.length-1]);var o=Ig(this._fragmentFiber)?t.parentElement:a;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),r=l.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=a&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||o&&l===e||s||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!o&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Pw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Pw(e,t,n,a,l){var o=Ho(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=l.ownerDocument,l===o||l===o.documentElement||l===o.body;e:{for(o=t,t=Qo(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=Lf(n,o,Xg),t===null?t=!1:(Dn(t,!0,pC,o,n),o=Ri,Ri=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===a)&&(t=Lf(a,o,Xg),t===null?t=!1:(Dn(t,!0,hC,o,a),o=Ri,Vf=Ri=null,t=o!==null)),t):!1}function dv(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Zn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];Dn(this._fragmentFiber.child,!1,_p,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Ov(this._fragmentFiber);if(a=n?a[1]||a[0]||Qo(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Bt(a),dv(e,n);return}if(a=Bt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=Bt(l),dv(l,n)):Bt(l).scrollIntoView(e),a+=n?-1:1}};function _w(e,t){return e=Bt(e),cS(e,t),!1}function cS(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function dS(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,or(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,r=0;r<wa.length;r++){var s=wa[r];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(wa[i++]=s)}wa.length=i,o.observe(e)}),cS(e,t))}function Uw(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,or(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?Vw(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Gm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Gm(n),ed(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Gw(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Ls])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=sa(e.nextSibling),e===null)break}return null}function qw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=sa(e.nextSibling),e===null))return null;return e}function fS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=sa(e.nextSibling),e===null))return null;return e}function qm(e){return e.data==="$?"||e.data==="$~"}function Up(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Iw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function sa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Im=null;function fv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return sa(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function mv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Xw(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function jw(e){rv(function(){rv(function(t){return e(t)})})}function mS(e,t,n){switch(t=Ms(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function pS(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&Pe(e,t,a,null,Sw,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ia&&(e.onclick=null),ed(e)}function Hf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ed(e)}var ua=new Map,pv=new Set;function Rs(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var wl=De.d;De.d={f:Fw,r:Jw,D:Kw,C:Yw,L:Qw,m:Zw,X:Ww,S:$w,M:eT};function Fw(){var e=wl.f(),t=pd();return e||t}function Jw(e){var t=dr(e);t!==null&&t.tag===5&&t.type==="form"?$y(t):wl.r(e)}var hr=typeof document>"u"?null:document;function hS(e,t,n){var a=hr;if(a&&typeof t=="string"&&t){var l=oa(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),pv.has(l)||(pv.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),en(t,"link",e),It(t),a.head.appendChild(t)))}}function Kw(e){wl.D(e),hS("dns-prefetch",e,null)}function Yw(e,t){wl.C(e,t),hS("preconnect",e,t)}function Qw(e,t,n){wl.L(e,t,n);var a=hr;if(a&&e&&t){var l='link[rel="preload"][as="'+oa(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+oa(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+oa(n.imageSizes)+'"]')):l+='[href="'+oa(e)+'"]';var o=l;switch(t){case"style":o=ir(e);break;case"script":o=gr(e)}if(!(ua.has(o)||(e=Xe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ua.set(o,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(Is(o))||t==="script"&&a.querySelector(Xs(o))))){var i=a.createElement("link");en(i,"link",e),t==="style"&&(i[Mc]=!0,i.onload=i.onerror=function(){Xv(i)}),It(i),a.head.appendChild(i)}}}function Zw(e,t){wl.m(e,t);var n=hr;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+oa(a)+'"][href="'+oa(e)+'"]',o=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=gr(e)}if(!ua.has(o)&&(e=Xe({rel:"modulepreload",href:e},t),ua.set(o,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Xs(o)))return}a=n.createElement("link"),en(a,"link",e),It(a),n.head.appendChild(a)}}}function $w(e,t,n){wl.S(e,t,n);var a=hr;if(a&&e){var l=Gi(a).hoistableStyles,o=ir(e);t=t||"default";var i=l.get(o);if(!i){var r={loading:0,preload:null};if(i=a.querySelector(Is(o)))r.loading=5;else{e=Xe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ua.get(o))&&Gp(e,n);var s=i=a.createElement("link");It(s),en(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){r.loading|=1}),s.addEventListener("error",function(){r.loading|=2}),r.loading|=4,yc(i,t,a)}i={type:"stylesheet",instance:i,count:1,state:r},l.set(o,i)}}}function Ww(e,t){wl.X(e,t);var n=hr;if(n&&e){var a=Gi(n).hoistableScripts,l=gr(e),o=a.get(l);o||(o=n.querySelector(Xs(l)),o||(e=Xe({src:e,async:!0},t),(t=ua.get(l))&&qp(e,t),o=n.createElement("script"),It(o),en(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function eT(e,t){wl.M(e,t);var n=hr;if(n&&e){var a=Gi(n).hoistableScripts,l=gr(e),o=a.get(l);o||(o=n.querySelector(Xs(l)),o||(e=Xe({src:e,async:!0,type:"module"},t),(t=ua.get(l))&&qp(e,t),o=n.createElement("script"),It(o),en(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function hv(e,t,n,a){var l=(l=Yl.current)?Rs(l):null;if(!l)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=ir(n.href),t=Gi(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ir(n.href);var o=Gi(l).hoistableStyles,i=o.get(e);if(i||(l=l.ownerDocument||l,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=l.querySelector(Is(e)))?o._p||(i.instance=o,i.state.loading=5):(o=ua.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ua.set(e,o)),tT(l,e,o,i.state))),t&&a===null)throw Error(z(528,""));return i}if(t&&a!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=gr(n),t=Gi(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function ir(e){return'href="'+oa(e)+'"'}function Is(e){return'link[rel="stylesheet"]['+e+"]"}function gS(e){return Xe({},e,{"data-precedence":e.precedence,precedence:null})}function tT(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Mc]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Mc]=!0,t.onload=t.onerror=Xv.bind(null,t),en(t,"link",n),It(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function gr(e){return'[src="'+oa(e)+'"]'}function Xs(e){return"script[async]"+e}function gv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+oa(n.href)+'"]');if(a)return t.instance=a,It(a),a;var l=Xe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),It(a),en(a,"style",l),yc(a,n.precedence,e),t.instance=a;case"stylesheet":l=ir(n.href);var o=e.querySelector(Is(l));if(o)return t.state.loading|=4,t.instance=o,It(o),o;a=gS(n),(l=ua.get(l))&&Gp(a,l),o=(e.ownerDocument||e).createElement("link"),It(o);var i=o;return i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),en(o,"link",a),t.state.loading|=4,yc(o,n.precedence,e),t.instance=o;case"script":return o=gr(n.src),(l=e.querySelector(Xs(o)))?(t.instance=l,It(l),l):(a=n,(l=ua.get(o))&&(a=Xe({},n),qp(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),It(l),en(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,yc(a,n.precedence,e));return t.instance}function yc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,o=l,i=0;i<a.length;i++){var r=a[i];if(r.dataset.precedence===t)o=r;else if(o!==l)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Gp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function qp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Sc=null;function bv(e,t,n){if(Sc===null){var a=new Map,l=Sc=new Map;l.set(n,a)}else l=Sc,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var o=n[l];if(!(o[Ls]||o[Qt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var r=a.get(i);r?r.push(o):a.set(i,[o])}}return a}function Xm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function nT(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function vv(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function bS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function vS(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function yv(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=vS(t),e.suspenseyImages.push(t)),e=oT.bind(e),t.decode().then(e,e))}function aT(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=ir(a.href),o=t.querySelector(Is(l));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=As.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,It(o);return}o=t.ownerDocument||t,a=gS(a),(l=ua.get(l))&&Gp(a,l),o=o.createElement("link"),It(o);var i=o;i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),en(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=As.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Cc=0;function lT(e,t){return e.stylesheets&&e.count===0&&xc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&xc(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Cc===0&&(Cc=62500*xw());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xc(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Cc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function yS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function As(){this.count--,yS(this)}function oT(){this.imgCount--,yS(this)}var Zc=null;function xc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Zc=new Map,t.forEach(iT,e),Zc=null,As.call(e))}function iT(e,t){if(!(t.state.loading&4)){var n=Zc.get(e);if(n)var a=n.get(null);else{n=new Map,Zc.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<l.length;o++){var i=l[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),a=i)}a&&n.set(null,a)}l=t.instance,i=l.getAttribute("data-precedence"),o=n.get(i)||a,o===a&&n.set(null,l),n.set(i,l),this.count++,a=As.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),o?o.parentNode.insertBefore(l,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var rr={$$typeof:qa,Provider:null,Consumer:null,_currentValue:Lo,_currentValue2:Lo,_threadCount:0};function rT(e,t,n,a,l,o,i,r,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=uf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uf(0),this.hiddenUpdates=uf(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function SS(e,t,n,a,l,o,i,r,s,u,c,p){return e=new rT(e,t,n,i,s,u,c,p,r),t=1,o===!0&&(t|=24),o=An(3,null,null,t),e.current=o,o.stateNode=e,t=sp(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},dp(o),e}function CS(e){return e?(e=Li,e):Li}function xS(e,t,n,a,l,o){l=CS(l),a.context===null?a.context=l:a.pendingContext=l,a=Zl(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=$l(e,a,t),n!==null&&(On(n,e,t),ss(n,e,t))}function Sv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ip(e,t){Sv(e,t),(e=e.alternate)&&Sv(e,t)}function wS(e){if(e.tag===13||e.tag===31){var t=Wo(e,67108864);t!==null&&On(t,e,67108864),Ip(e,67108864)}}function Cv(e){if(e.tag===13||e.tag===31){var t=Yn();t=Qm(t);var n=Wo(e,t);n!==null&&On(n,e,t),Ip(e,t)}}var sr=!0;function sT(e,t,n,a){var l=re.T;re.T=null;var o=De.p;try{De.p=2,Xp(e,t,n,a)}finally{De.p=o,re.T=l}}function uT(e,t,n,a){var l=re.T;re.T=null;var o=De.p;try{De.p=8,Xp(e,t,n,a)}finally{De.p=o,re.T=l}}function Xp(e,t,n,a){if(sr){var l=jm(a);if(l===null)Df(e,t,a,$c,n),xv(e,a);else if(dT(l,e,t,n,a))a.stopPropagation();else if(xv(e,a),t&4&&-1<cT.indexOf(e)){for(;l!==null;){var o=dr(l);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=Do(o.pendingLanes);if(i!==0){var r=o;for(r.pendingLanes|=2,r.entangledLanes|=2;i;){var s=1<<31-Kn(i);r.entanglements[1]|=s,i&=~s}Qa(o),(Oe&6)===0&&(Fc=Fn()+500,qs(0,!1))}}break;case 31:case 13:r=Wo(o,2),r!==null&&On(r,o,2),pd(),Ip(o,2)}if(o=jm(a),o===null&&Df(e,t,a,$c,n),o===l)break;l=o}l!==null&&a.stopPropagation()}else Df(e,t,a,null,n)}}function jm(e){return e=Wm(e),jp(e)}var $c=null;function jp(e){if($c=null,e=Ho(e),e!==null){var t=Bs(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Mv(t),e!==null)return e;e=null}else if(n===31){if(e=Rv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return $c=e,null}function TS(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(TC()){case Hv:return 2;case Vv:return 8;case kc:case EC:return 32;case Lv:return 268435456;default:return 32}default:return 32}}var Fm=!1,no=null,ao=null,lo=null,Os=new Map,Ds=new Map,ql=[],cT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function xv(e,t){switch(e){case"focusin":case"focusout":no=null;break;case"dragenter":case"dragleave":ao=null;break;case"mouseover":case"mouseout":lo=null;break;case"pointerover":case"pointerout":Os.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ds.delete(t.pointerId)}}function Zr(e,t,n,a,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[l]},t!==null&&(t=dr(t),t!==null&&wS(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function dT(e,t,n,a,l){switch(t){case"focusin":return no=Zr(no,e,t,n,a,l),!0;case"dragenter":return ao=Zr(ao,e,t,n,a,l),!0;case"mouseover":return lo=Zr(lo,e,t,n,a,l),!0;case"pointerover":var o=l.pointerId;return Os.set(o,Zr(Os.get(o)||null,e,t,n,a,l)),!0;case"gotpointercapture":return o=l.pointerId,Ds.set(o,Zr(Ds.get(o)||null,e,t,n,a,l)),!0}return!1}function ES(e){var t=Ho(e.target);if(t!==null){var n=Bs(t);if(n!==null){if(t=n.tag,t===13){if(t=Mv(n),t!==null){e.blockedOn=t,Kg(e.priority,function(){Cv(n)});return}}else if(t===31){if(t=Rv(n),t!==null){e.blockedOn=t,Kg(e.priority,function(){Cv(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=jm(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Yf=a,n.target.dispatchEvent(a),Yf=null}else return t=dr(n),t!==null&&wS(t),e.blockedOn=n,!1;t.shift()}return!0}function wv(e,t,n){wc(e)&&n.delete(t)}function fT(){Fm=!1,no!==null&&wc(no)&&(no=null),ao!==null&&wc(ao)&&(ao=null),lo!==null&&wc(lo)&&(lo=null),Os.forEach(wv),Ds.forEach(wv)}function ac(e,t){e.blockedOn===t&&(e.blockedOn=null,Fm||(Fm=!0,zt.unstable_scheduleCallback(zt.unstable_NormalPriority,fT)))}var lc=null;function Tv(e){lc!==e&&(lc=e,zt.unstable_scheduleCallback(zt.unstable_NormalPriority,function(){lc===e&&(lc=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(jp(a||n)===null)continue;break}var o=dr(n);o!==null&&(e.splice(t,3),t-=3,dm(o,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function ur(e){function t(s){return ac(s,e)}no!==null&&ac(no,e),ao!==null&&ac(ao,e),lo!==null&&ac(lo,e),Os.forEach(t),Ds.forEach(t);for(var n=0;n<ql.length;n++){var a=ql[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ql.length&&(n=ql[0],n.blockedOn===null);)ES(n),n.blockedOn===null&&ql.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],o=n[a+1],i=l[Bn]||null;if(typeof o=="function")i||Tv(n);else if(i){var r=null;if(o&&o.hasAttribute("formAction")){if(l=o,i=o[Bn]||null)r=i.formAction;else if(jp(l)!==null)continue}else r=i.action;typeof r=="function"?n[a+1]=r:(n.splice(a,3),a-=3),Tv(n)}}}function NS(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return l=i})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Fp(e){this._internalRoot=e}bd.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,a=Yn();xS(n,a,e,t,null,null)};bd.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;xS(e.current,2,null,e,null,null),pd(),t[cr]=null}};function bd(e){this._internalRoot=e}bd.prototype.unstable_scheduleHydration=function(e){if(e){var t=Iv();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ql.length&&t!==0&&t<ql[n].priority;n++);ql.splice(n,0,e),n===0&&ES(e)}};var Ev=Nv.version;if(Ev!=="19.3.1")throw Error(z(527,Ev,"19.3.1"));De.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=mC(t),e=e!==null?Av(e):null,e=e===null?null:e.stateNode,e};var mT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:re,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&($r=__REACT_DEVTOOLS_GLOBAL_HOOK__,!$r.isDisabled&&$r.supportsFiber))try{zs=$r.inject(mT),Jn=$r}catch{}var $r;vd.createRoot=function(e,t){if(!kv(e))throw Error(z(299));var n=!1,a="",l=i0,o=r0,i=s0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=SS(e,1,!1,null,null,n,a,null,l,o,i,NS),e[cr]=t.current,Lp(e),new Fp(t)};vd.hydrateRoot=function(e,t,n){if(!kv(e))throw Error(z(299));var a=!1,l="",o=i0,i=r0,r=s0,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=SS(e,1,!0,t,n??null,a,l,s,o,i,r,NS),t.context=CS(null),n=t.current,a=Yn(),a=Qm(a),l=Zl(a),l.callback=null,$l(n,l,a),n=a,t.current.lanes=n,Vs(t,n),Qa(t),e[cr]=t.current,Lp(e),new bd(t)};vd.version="19.3.1"});var AS=Ha((nk,RS)=>{"use strict";P();function MS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(MS)}catch(e){console.error(e)}}MS(),RS.exports=kS()});var HS=Ha(Sd=>{"use strict";P();var gT=Symbol.for("react.transitional.element"),bT=Symbol.for("react.fragment");function zS(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var l in t)l!=="key"&&(n[l]=t[l])}else n=t;return t=n.ref,{$$typeof:gT,type:e,key:a,ref:t!==void 0?t:null,props:n}}Sd.Fragment=bT;Sd.jsx=zS;Sd.jsxs=zS});var Q=Ha((sk,VS)=>{"use strict";P();VS.exports=HS()});P();var ne=U(Re(),1),O1=U(AS(),1);var ga={};Gd(ga,{Accordion:()=>wr,Alert:()=>Ol,AlertDialog:()=>hh,Allocation:()=>Rh,Arrange:()=>Oh,ArrowDownIcon:()=>rh,AspectRatio:()=>mu,Attachment:()=>_r,Avatar:()=>$n,BackIcon:()=>El,Badge:()=>un,Blank:()=>il,Board:()=>Dh,Box:()=>Co,Breadcrumb:()=>du,Bubble:()=>Pr,Button:()=>X,ButtonGroup:()=>ph,Calendar:()=>si,CalendarIcon:()=>Sr,Card:()=>ui,Carousel:()=>uu,Chart:()=>di,CheckIcon:()=>an,Checkbox:()=>on,ChevronIcon:()=>pn,ClockIcon:()=>uh,CloseIcon:()=>wn,Cluster:()=>Gr,CodeBlock:()=>st,Collapsible:()=>xr,Collection:()=>Cu,Combobox:()=>wo,Command:()=>To,CommandIcon:()=>Qs,Confirm:()=>wd,ContextMenu:()=>nu,CopyIcon:()=>ai,DataTable:()=>nl,DatePicker:()=>Hr,DateRange:()=>Al,Dialog:()=>Br,Direction:()=>bu,DownIcon:()=>Vn,DownloadIcon:()=>lh,Drawer:()=>ou,DropIcon:()=>yT,DropdownMenu:()=>So,Empty:()=>Oa,Estimate:()=>Hh,EyeIcon:()=>Js,Field:()=>Jt,FileIcon:()=>ka,FirstIcon:()=>eh,Fold:()=>Ln,FoldX:()=>wT,Foresight:()=>zh,Form:()=>Bl,FormField:()=>Mt,FormSection:()=>Su,Fuse:()=>ft,GaugeIcon:()=>js,Gist:()=>Lh,GridIcon:()=>ah,GripIcon:()=>ch,HistoryIcon:()=>dh,HoverCard:()=>$s,IconButton:()=>tl,InfoIcon:()=>Cr,Inline:()=>tt,Input:()=>Ce,InputGroup:()=>Nr,InputOTP:()=>kr,Item:()=>ma,Joined:()=>yt,Kbd:()=>Vr,Label:()=>au,LastIcon:()=>th,Ledger:()=>HT,ListIcon:()=>Fs,Marker:()=>vu,Menubar:()=>tu,Message:()=>ol,MessageScroller:()=>yu,MoonIcon:()=>ih,MoreIcon:()=>sh,MultiCombobox:()=>Ar,MultiSelect:()=>Ma,NativeSelect:()=>Or,NavigationMenu:()=>cu,Outcome:()=>Rd,Pagination:()=>zr,PersonIcon:()=>vT,Picker:()=>Rl,PlusIcon:()=>ni,Popover:()=>oi,Pressable:()=>Eh,Preview:()=>Ad,PrinterIcon:()=>go,Progress:()=>da,ProofCompare:()=>kh,Questionnaire:()=>fi,RadioGroup:()=>xo,Repeat:()=>Th,Resizable:()=>ru,ReturnIcon:()=>xd,Reveal:()=>Ur,RevisionField:()=>Mh,Rewind:()=>Ph,SNAPPY:()=>Tr,ScrollArea:()=>gu,SearchIcon:()=>br,Select:()=>gn,SendIcon:()=>yr,Sentence:()=>pi,Separator:()=>pu,Sheet:()=>lu,Sidebar:()=>iu,SidebarIcon:()=>nh,Skeleton:()=>ci,SlatsIcon:()=>Ks,Slider:()=>Ra,Spinner:()=>hu,Stack:()=>Ve,StackIcon:()=>Ys,Stage:()=>Eo,SunIcon:()=>oh,Surface:()=>Pn,Switch:()=>rn,Table:()=>ri,Tabs:()=>ii,Tape:()=>Dr,Textarea:()=>Ml,TimeInput:()=>No,Toaster:()=>wh,Toggle:()=>yo,ToggleGroup:()=>Rr,Tooltip:()=>Zs,Trace:()=>Dl,Tradeoff:()=>Vh,TrashIcon:()=>ho,TrayIcon:()=>vr,Tree:()=>Bh,Typography:()=>Lr,UpDownIcon:()=>Cd,VisuallyHidden:()=>Nh,WarnIcon:()=>Nl,Wipe:()=>kd,adjustGuess:()=>f1,carry:()=>Ah,clamp:()=>ke,cx:()=>ge,engineName:()=>hT,loadRustEngine:()=>Zp,makeSpring:()=>Na,outline:()=>hn,rebalance:()=>qr,reducedMotion:()=>Ht,report:()=>Nd,reportWork:()=>xh,rove:()=>$a,rustField:()=>Tl,setSoftness:()=>US,syncSoftness:()=>li,toast:()=>zT,triple:()=>m1,useCarry:()=>wu,useCheckpoint:()=>Md,useControlled:()=>oe,useDirection:()=>OT,useField:()=>kl,useGlide:()=>eu,useHotkey:()=>su,useIsoLayoutEffect:()=>te,useMorph:()=>Er,useSieve:()=>Td,useSpring:()=>zn});P();P();var xn=U(Re(),1),ge=(...e)=>e.filter(Boolean).join(" "),ke=(e,t,n)=>Math.min(n,Math.max(t,e)),te=typeof window>"u"?xn.useEffect:xn.useLayoutEffect;function oe(e,t,n){let[a,l]=(0,xn.useState)(t),o=e===void 0?a:e,i=(0,xn.useRef)(n);te(()=>{i.current=n});let r=(0,xn.useCallback)(s=>{l(s),i.current?.(s)},[]);return[o,r]}var yd=8192,vt,nn,jt,mo,po;function OS(){return vt||([vt,nn,jt,mo,po]=Array.from({length:5},()=>new Float32Array(yd))),$p.pop()??Za.length}var pT=(e,t,n,a)=>{let l=n/a,o=0;for(let i=0;i<a;i++)for(let r=e;r<t;r++)nn[r]+=((jt[r]-vt[r])*mo[r]-nn[r]*po[r])*l,vt[r]+=nn[r]*l;for(let i=e;i<t;i++)Math.abs(jt[i]-vt[i])<.002&&Math.abs(nn[i])<.02?(vt[i]=jt[i],nn[i]=0):o++;return o},Jp=pT,DS=!1,hT=()=>DS?"rust":"js",Tl=null;async function Zp(e){try{let t=e instanceof Promise?await(await e).arrayBuffer():e,{instance:n}=await WebAssembly.instantiate(t),a=n.exports,l=[a.x,a.v,a.t,a.k,a.c].map(o=>new Float32Array(a.memory.buffer,o(),yd));return vt&&[vt,nn,jt,mo,po].forEach((o,i)=>l[i].set(o)),[vt,nn,jt,mo,po]=l,Jp=a.step,Tl={boxes:new Float32Array(a.memory.buffer,a.boxes(),256*6),hulls:new Float32Array(a.memory.buffer,a.hulls(),6144),cells:new Float32Array(a.memory.buffer,a.cells(),65536),soften:a.soften,run:a.field},DS=!0}catch{return!1}}var Za=[],$p=[],ti=new Set,Kp=0,Yp=0,Ht=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Wp=e=>{vt[e]=jt[e],nn[e]=0,ti.delete(e),Za[e]?.paint(vt[e],0),Za[e]?.rest?.()},BS=e=>{let t=Math.min((e-Yp)/1e3||.016666666666666666,.03333333333333333);Yp=e;let n=[...ti];if(n.length*4<Za.length)for(let a of n)Jp(a,a+1,t,8);else Jp(0,Za.length,t,8);for(let a of n)nn[a]===0&&vt[a]===jt[a]?Wp(a):Za[a]?.paint(vt[a],nn[a]);Kp=ti.size?requestAnimationFrame(BS):0},Qp=e=>{if(Ht())return Wp(e);ti.add(e),Kp||(Yp=performance.now()-16,Kp=requestAnimationFrame(BS))};function Na(e,t,n=420,a=34,l){let o=OS();if(o>=yd){let i=e;return{to(r){i=r,t(),l?.()},jump(r){i=r,t()},tune(){},get:()=>i,end(){}}}return Za[o]={paint:t,rest:l},vt[o]=jt[o]=e,nn[o]=0,mo[o]=n,po[o]=a,{to(i){jt[o]===i&&vt[o]===i||(jt[o]=i,Qp(o))},jump(i){vt[o]=jt[o]=i,nn[o]=0,ti.delete(o),t()},tune(i,r){mo[o]=i,po[o]=r},get:()=>vt[o],end(){ti.delete(o),Za[o]=void 0,vt[o]=jt[o]=nn[o]=0,$p.push(o)}}}function zn(e,t,n=420,a=34,l){let o=(0,xn.useRef)(-1),i=(0,xn.useRef)(t),r=(0,xn.useRef)(l),s=(0,xn.useRef)({x:e,k:n,c:a}),u=(0,xn.useRef)(null);return te(()=>{i.current=t,r.current=l}),te(()=>{let c=OS();if(c>=yd){i.current(s.current.x,0);return}return Za[c]={paint:(p,f)=>i.current(p,f),rest:()=>r.current?.()},vt[c]=jt[c]=s.current.x,nn[c]=0,mo[c]=s.current.k,po[c]=s.current.c,o.current=c,i.current(vt[c],0),()=>{s.current.x=jt[c],ti.delete(c),Za[c]=void 0,vt[c]=jt[c]=nn[c]=0,$p.push(c),o.current=-1}},[]),u.current??={to(c){let p=o.current;if(p<0){s.current.x=c,i.current(c,0),r.current?.();return}jt[p]=c,Qp(p)},jump(c){let p=o.current;if(s.current.x=c,p<0){i.current(c,0);return}jt[p]=c,Wp(p)},kick(c){let p=o.current;p<0||Ht()||(nn[p]+=c,Qp(p))},tune(c,p){let f=o.current;f>=0&&(mo[f]=c,po[f]=p)},get(){return o.current<0?s.current.x:vt[o.current]}}}P();var Wa=U(Re(),1);P();var K=U(Q(),1),Hn=e=>function({size:n=18,className:a}){return(0,K.jsx)("svg",{className:a?`sl-ico ${a}`:"sl-ico",width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.15,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e})},et=(...e)=>Hn(e.map(t=>(0,K.jsx)("path",{d:t},t))),br=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,K.jsx)("path",{d:"m16 16 4.2 4.2"})]})),ni=et("M12 5v14","M5 12h14"),an=et("m5 12.5 4.6 4.6L19 7.5"),wn=et("M6 6l12 12","M18 6 6 18"),pn=et("M9 5.8l5.1 4.9q1.4 1.3 0 2.6L9 18.2"),eh=et("M5 5v14","M18 6l-5 5q-1 1 0 2l5 5"),th=et("M19 5v14","M6 6l5 5q1 1 0 2l-5 5"),El=et("M15 5.8l-5.1 4.9q-1.4 1.3 0 2.6l5.1 4.9"),Vn=et("M5.8 9l4.9 5.1q1.3 1.4 2.6 0L18.2 9"),Cd=et("m8 9.5 4-4 4 4","m8 14.5 4 4 4-4"),nh=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"3.5",y:"5",width:"17",height:"14",rx:"3.5"}),(0,K.jsx)("path",{d:"M9.5 5v14"})]})),vr=et("M4 13.5 6.3 6.6A2.3 2.3 0 0 1 8.5 5h7a2.3 2.3 0 0 1 2.2 1.6L20 13.5V17a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17z","M4 13.5h4.2l1.3 2.3h5l1.3-2.3H20"),ah=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,K.jsx)("rect",{x:"13.4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,K.jsx)("rect",{x:"4",y:"13.4",width:"6.6",height:"6.6",rx:"2"}),(0,K.jsx)("rect",{x:"13.4",y:"13.4",width:"6.6",height:"6.6",rx:"2"})]})),lh=et("M12 4v11","m7.5 10.8 4.5 4.5 4.5-4.5","M5 19.5h14"),oh=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("circle",{cx:"12",cy:"12",r:"3.8"}),(0,K.jsx)("path",{d:"M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.2 1.2M17.2 17.2l1.2 1.2M5.6 18.4l1.2-1.2M17.2 6.8l1.2-1.2"})]})),ih=et("M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"),ho=et("M4.5 7h15","M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7","m6.5 7 .8 11a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-11"),yr=et("M20 4 10.8 13.2","M20 4l-5.6 16-3.6-6.8L4 9.6z"),js=et("M5.2 17.5a8.5 8.5 0 1 1 13.6 0","m12 13.5 3.4-4.2"),Fs=et("M9 6.5h11","M9 12h11","M9 17.5h11","M4.6 6.5h.01","M4.6 12h.01","M4.6 17.5h.01"),Sr=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"4",y:"5.5",width:"16",height:"14.5",rx:"3.5"}),(0,K.jsx)("path",{d:"M4 10.2h16M8.5 3.5v3.6M15.5 3.5v3.6"})]})),go=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("path",{d:"M7.5 8V5.5A1.5 1.5 0 0 1 9 4h6a1.5 1.5 0 0 1 1.5 1.5V8"}),(0,K.jsx)("path",{d:"M7 16.5H6A2.5 2.5 0 0 1 3.5 14v-3.5A2.5 2.5 0 0 1 6 8h12a2.5 2.5 0 0 1 2.5 2.5V14a2.5 2.5 0 0 1-2.5 2.5h-1"}),(0,K.jsx)("rect",{x:"7.5",y:"13.5",width:"9",height:"6.5",rx:"1.5"})]})),vT=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("circle",{cx:"12",cy:"8.2",r:"3.7"}),(0,K.jsx)("path",{d:"M5 19.5c.8-3.3 3.6-5 7-5s6.200 1.700 7 5"})]})),ka=et("M13.5 3.500H8A2.500 2.500 0 0 0 5.500 6v12A2.500 2.500 0 0 0 8 20.500h8a2.500 2.500 0 0 0 2.500-2.500V8.500z","M13.500 3.500v5h5"),ai=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"8.500",y:"8.500",width:"11.500",height:"11.500",rx:"3"}),(0,K.jsx)("path",{d:"M15.500 5.200A2.500 2.500 0 0 0 13.300 4H6.500A2.500 2.500 0 0 0 4 6.500v6.800a2.500 2.500 0 0 0 1.200 2.200"})]})),Nl=et("M12 8.500v4.500","M12 16.500h.01","M10.200 4.800 3.300 16.700A2 2 0 0 0 5 19.700h14a2 2 0 0 0 1.700-3L13.800 4.800a2.100 2.100 0 0 0-3.600 0z"),rh=et("M12 5v14","m6.500 13.500 5.500 5.500 5.500-5.500"),Js=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("path",{d:"M2.800 12S6 5.800 12 5.800 21.200 12 21.200 12 18 18.200 12 18.200 2.800 12 2.800 12z"}),(0,K.jsx)("circle",{cx:"12",cy:"12",r:"2.800"}),(0,K.jsx)("path",{className:"slash",d:"M4.500 19.500 19.500 4.500"})]})),yT=et("M12 3.500s6 6.300 6 10.500a6 6 0 0 1-12 0c0-4.200 6-10.500 6-10.500z"),sh=et("M6 12h.01","M12 12h.01","M18 12h.01"),Ks=Hn((0,K.jsxs)("g",{fill:"currentColor",stroke:"none",transform:"skewX(-10) translate(2 0)",children:[(0,K.jsx)("rect",{x:"3",y:"6",width:"5",height:"15",rx:"2.5",opacity:".55"}),(0,K.jsx)("rect",{x:"10",y:"3",width:"5",height:"18",rx:"2.5"}),(0,K.jsx)("rect",{x:"17",y:"3",width:"5",height:"12",rx:"2.5",opacity:".75"})]})),Ys=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("path",{d:"M3 8q-1-1 0-1.5l8-4q1-.5 2 0l8 4q1 .5 0 1.5l-8 4q-1 .5-2 0z",fill:"currentColor",fillOpacity:".18"}),(0,K.jsx)("path",{d:"m3 12 8 4q1 .5 2 0l8-4m-18 5 8 4q1 .5 2 0l8-4"})]})),Qs=et("M8.5 8.5h-3a3 3 0 1 1 3-3v13a3 3 0 1 1-3-3h13a3 3 0 1 1-3 3v-13a3 3 0 1 1 3 3z"),xd=et("M20 5v6q0 4-4 4H4","m9 9-5 5q-1 1 0 2l5 5"),Cr=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("rect",{x:"3",y:"3",width:"18",height:"18",rx:"7",fill:"currentColor",fillOpacity:".14"}),(0,K.jsx)("path",{d:"M12 11v5m0-9v.2"})]})),uh=Hn((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,K.jsx)("path",{d:"M12 6.5V12l4 2.5"})]})),ch=et("M9 6h.01","M15 6h.01","M9 12h.01","M15 12h.01","M9 18h.01","M15 18h.01"),dh=et("M4 4.5v4.500h4.500","M4.600 9A8.300 8.300 0 1 1 3.700 13","M12 7.800V12l3 2");P();var Ft=U(Re(),1);P();var fh,mh,_S,bo=.42;function US(e){e===bo||!(e>=0&&e<=1)||(bo=e,qS=GS())}var li=e=>US(parseFloat(getComputedStyle(e).getPropertyValue("--sl-soft")||"0.42"));function LS(e,t,n,a){let l=n[a+4],o=Math.abs(e-n[a])-n[a+2]+l,i=Math.abs(t-n[a+1])-n[a+3]+l;if(o<=0||i<=0)return Math.max(o,i)-l;let r=o*o,s=i*i;return Math.sqrt(Math.sqrt(r*r+s*s))*bo+Math.sqrt(r+s)*(1-bo)-l}function ST(e,t,n,a,l,o,i){fh??=new Float32Array(65536);for(let r=0;r<a;r++)for(let s=0;s<n;s++){let u=o+s*l,c=i+r*l,p=1e6,f=1e6;for(let d=0;d<e*6;d+=6){let b=LS(u,c,mh,d),x=mh[d+5],w=Math.max(x-Math.abs(p-b),0);p=Math.min(p,b)-w*w/x/4}for(let d=0;d<t*6;d+=6)f=Math.min(f,LS(u,c,_S,d));fh[r*n+s]=Math.max(p,f)}return fh}function CT(e,t){let n=(o,i)=>Math.abs(o-i)<.6,a=(o,i,r,s,u)=>{let c=[];for(let p of[...o].sort((f,d)=>n(f[s],d[s])?f[i]-d[i]:f[s]-d[s])){let f=c.find(d=>n(d[s],p[s])&&n(d[u],p[u])&&p[i]-d[i]-d[r]<Math.min(d.k,p.k)/3.2&&p[i]>=d[i]);f?f[r]=Math.max(p[i]+p[r],f[i]+f[r])-f[i]:c.push({...p})}return c},l=a(e,"x","w","y","h");return t?l:a(l,"y","h","x","w")}var xT=[[],[3,0],[0,1],[3,1],[1,2],[3,0,1,2],[0,2],[3,2],[2,3],[2,0],[0,1,2,3],[2,1],[1,3],[1,0],[0,3],[]],GS=()=>Array.from({length:9},(e,t)=>{let n=t/8*(Math.PI/2),a=Math.cos(n),l=Math.sin(n),o=1/((a**4+l**4)**.25*bo+1-bo);return[a*o,l*o]}),qS=GS();function PS(e){let t=Math.min(e.r,e.w/2,e.h/2),n=s=>s.toFixed(2),a=e.x+e.w,l=e.y+e.h;if(bo===0){let s=`A${n(t)} ${n(t)} 0 0 1 `;return`M${n(e.x+t)} ${n(e.y)}H${n(a-t)}${s}${n(a)} ${n(e.y+t)}V${n(l-t)}${s}${n(a-t)} ${n(l)}H${n(e.x+t)}${s}${n(e.x)} ${n(l-t)}V${n(e.y+t)}${s}${n(e.x+t)} ${n(e.y)}Z`}let o=[],i=(s,u,c)=>{for(let[p,f]of qS){let[d,b]=c(p,f);o.push([s+d*t,u+b*t])}};i(e.x+e.w-t,e.y+e.h-t,(s,u)=>[s,u]),i(e.x+t,e.y+e.h-t,(s,u)=>[-u,s]),i(e.x+t,e.y+t,(s,u)=>[-s,-u]),i(e.x+e.w-t,e.y+t,(s,u)=>[u,-s]);let r=`M${n(o[0][0])} ${n(o[0][1])}`;for(let s=0;s<4;s++){s&&(r+=`L${n(o[s*9][0])} ${n(o[s*9][1])}`);for(let u=0;u<8;u++){let c=s*9+u,p=o[u?c-1:c],f=o[c],d=o[c+1],b=o[u<7?c+2:c+1];r+=`C${n(f[0]+(d[0]-p[0])/6)} ${n(f[1]+(d[1]-p[1])/6)} ${n(d[0]-(b[0]-f[0])/6)} ${n(d[1]-(b[1]-f[1])/6)} ${n(d[0])} ${n(d[1])}`}}return r+"Z"}function hn(e,t=!1){if(e.length===1)return PS(e[0]);let n=CT(e,t),a=Math.min(n.length,256);if(!a)return"";let l=(N,T)=>(!t||Math.min(N.y+N.h,T.y+T.h)-Math.max(N.y,T.y)>0)&&Math.max(N.x-T.x-T.w,T.x-N.x-N.w,N.y-T.y-T.h,T.y-N.y-N.h)<Math.min(N.k,T.k)/2;if(!n.some((N,T)=>n.some((g,D)=>D<T&&l(N,g))))return n.slice(0,a).map(PS).join("");let o=1/0,i=1/0,r=-1/0,s=-1/0;for(let N=0;N<a;N++){let T=n[N];o=Math.min(o,T.x),i=Math.min(i,T.y),r=Math.max(r,T.x+T.w),s=Math.max(s,T.y+T.h)}let u=14,c=r-o+u*2,p=s-i+u*2,f=Math.max(1.5,Math.sqrt(c*p/3e4)),d=Math.ceil(c/f)+1,b=Math.ceil(p/f)+1,x=o-u,w=i-u;if(d*b>65536)return"";let h=Tl?.boxes??(mh??=new Float32Array(256*6));for(let N=0;N<a;N++){let T=n[N],g=N*6,D=T.w/2,B=T.h/2;h[g]=T.x+D,h[g+1]=T.y+B,h[g+2]=D,h[g+3]=B,h[g+4]=Math.min(T.r,D,B),h[g+5]=Math.max(T.k,.01)}let v=Tl?.hulls??(_S??=new Float32Array(6144)),S=0,y=(N,T)=>{if(S>=1024)return;let g=Math.min(N.x,T.x),D=Math.min(N.y,T.y),B=(Math.max(N.x+N.w,T.x+T.w)-g)/2,M=(Math.max(N.y+N.h,T.y+T.h)-D)/2;v.set([g+B,D+M,B,M,Math.min(Math.max(N.r,T.r),Math.max(Math.min(N.w,N.h),Math.min(T.w,T.h))/2),0],S++*6)};for(let N=0;N<a;N++){let T=n[N];y(T,T);for(let g=0;g<N;g++){let D=n[g];l(T,D)&&y(T,D)}}let C;Tl?(Tl.soften(bo),Tl.run(a,S,d,b,f,x,w),C=Tl.cells):C=ST(a,S,d,b,f,x,w);let O=new Map;for(let N=0;N<b-1;N++)for(let T=0;T<d-1;T++){let g=N*d+T,D=(C[g]<0?1:0)|(C[g+1]<0?2:0)|(C[g+d+1]<0?4:0)|(C[g+d]<0?8:0);if(D===0||D===15)continue;let B=[g*2,(g+1)*2+1,(g+d)*2,g*2+1],M=xT[D];for(let k=0;k<M.length;k+=2)O.set(B[M[k]],B[M[k+1]])}let A=N=>{let T=N>>1,g=T%d,D=(T-g)/d,B=C[T],M=C[N&1?T+d:T+1],k=B/(B-M);return N&1?[x+g*f,w+(D+k)*f]:[x+(g+k)*f,w+D*f]},R="";for(let N of O.keys()){if(!O.has(N))continue;let T=[];for(let M=N;M!==void 0&&O.has(M);){T.push(A(M));let k=O.get(M);O.delete(M),M=k}let g=T.filter((M,k)=>{let V=T[(k||T.length)-1],I=T[(k+1)%T.length];return Math.abs((M[0]-V[0])*(I[1]-V[1])-(M[1]-V[1])*(I[0]-V[0]))>.02});if(g.length<3)continue;let D=M=>M.toFixed(1),B=M=>{let k=g[M],V=g[(M+1)%g.length];return`${D((k[0]+V[0])/2)} ${D((k[1]+V[1])/2)}`};R+=`M${B(g.length-1)}`+g.map((M,k)=>`Q${D(M[0])} ${D(M[1])} ${B(k)}`).join("")+"Z"}return R}var vo=U(Q(),1);function yt({open:e,onClose:t,anchor:n,copy:a,children:l,label:o,role:i,id:r,align:s="start",flush:u,className:c,focus:p,tone:f="plain",reserveBelow:d}){let[b,x]=(0,Ft.useState)(e);e&&!b&&x(!0);let w=(0,Ft.useRef)(null),h=(0,Ft.useRef)(null),v=(0,Ft.useRef)(null),S=(0,Ft.useRef)(null),y=(0,Ft.useRef)(null),C=(0,Ft.useRef)(null),O=(0,Ft.useRef)(null),A=(0,Ft.useRef)(t),R=(0,Ft.useRef)(null);(0,Ft.useLayoutEffect)(()=>{A.current=t});let N=()=>{let g=O.current,D=ke(C.current?.get()??0,0,1);if(!g||!y.current||!S.current)return;let{a:B,p:M}=g,k=(me,ut)=>me+(ut-me)*D,V={x:k(B.x,M.x),y:k(B.y,M.y),w:Math.max(k(B.w,M.w),1),h:Math.max(k(B.h,M.h),1),r:k(B.r,M.r),k:M.k};u&&n.current&&n.current.style.setProperty("--sl-seam",Math.max(0,B.r-D*M.h)+"px");let I=u?hn([{x:B.x,y:Math.min(B.y,V.y),w:B.w,h:Math.max(B.y+B.h,V.y+V.h)-Math.min(B.y,V.y),r:B.r,k:0}]):a===null?hn([V]):hn([B,V]);y.current.setAttribute("d",I),S.current.style.clipPath=`path("${I}")`,h.current&&(h.current.style.opacity=String(ke((D-.25)/.5,0,1)))},T=g=>{let D=n.current,B=w.current,M=h.current;if(!D||!B||!M)return;let k=u?0:a===null?4:2,V=document.documentElement.clientWidth,I=window.visualViewport,me=I?.offsetTop??0,ut=me+(I?.height??innerHeight),Se=10;if(g.bottom<me||g.top>ut||g.right<0||g.left>V){B.dataset.open==="true"&&A.current();return}M.style.removeProperty("--sl-room"),M.style.width=u?`${g.width}px`:"";let Nn=ut-g.bottom-k-Se,Je=g.top-me-k-Se,va=M.scrollHeight,Ee=Nn<Math.min(va,440)&&Je>Nn;M.style.setProperty("--sl-room",ke(Ee?Je:Nn,0,440)+"px"),B.dataset.side=Ee?"above":"below",u&&(D.dataset.join=B.dataset.side);let{width:At,height:Pt}=M.getBoundingClientRect();d&&B.dataset.open==="true"&&D.parentElement?.style.setProperty("--sl-spread",Ee?"0px":Pt+k+4+"px");let nt=s==="end"!=(getComputedStyle(D).direction==="rtl"),Un=u?g.left:ke(s==="center"?g.left+g.width/2-At/2:nt?g.right-At:g.left,Se,Math.max(Se,V-At-Se)),F=Ee?g.top-k-Pt:g.bottom+k,le=Math.min(g.left,Un)-24,Ue=Math.min(g.top,F)-24;B.style.left=`${le}px`,B.style.top=`${Ue}px`,B.style.width=`${Math.max(g.right,Un+At)-le+24}px`,B.style.height=`${Math.max(g.bottom,F+Pt)-Ue+24}px`,M.style.left=`${Un-le}px`,M.style.top=`${F-Ue}px`,v.current&&Object.assign(v.current.style,{left:`${g.left-le}px`,top:`${g.top-Ue}px`,width:`${g.width}px`,height:`${g.height}px`,fontSize:getComputedStyle(D).fontSize,fontWeight:getComputedStyle(D).fontWeight,letterSpacing:getComputedStyle(D).letterSpacing}),li(D);let _t=getComputedStyle(D),Tt=Math.min(parseFloat(Ee?_t.borderBottomLeftRadius:_t.borderTopLeftRadius)||18,g.height/2),at=parseFloat(getComputedStyle(M).borderTopLeftRadius)||22;O.current={a:{x:g.left-le,y:g.top-Ue,w:g.width,h:g.height,r:Tt,k:34},p:{x:Un-le,y:F-Ue,w:At,h:Pt,r:at,k:30}},N()};return(0,Ft.useLayoutEffect)(()=>{if(!b||!n.current)return;let g=w.current,D=n.current;g.showPopover?.(),C.current=Na(0,N,600,47,()=>{C.current?.get()===0&&x(!1)});let B=D.getBoundingClientRect();T(B);let M=0,k=!1,V=()=>{k=!0},I=()=>{let ut=D.getBoundingClientRect();(k||B.x!==ut.x||B.y!==ut.y||B.width!==ut.width||B.height!==ut.height)&&(B=ut,k=!1,T(B)),M=requestAnimationFrame(I)};M=requestAnimationFrame(I);let me=new ResizeObserver(V);return me.observe(h.current),window.visualViewport?.addEventListener("resize",V),window.visualViewport?.addEventListener("scroll",V),window.addEventListener("resize",V),()=>{cancelAnimationFrame(M),me.disconnect(),window.visualViewport?.removeEventListener("resize",V),window.visualViewport?.removeEventListener("scroll",V),window.removeEventListener("resize",V),d&&D.parentElement?.style.removeProperty("--sl-spread"),u&&(delete D.dataset.join,D.style.removeProperty("--sl-seam")),C.current?.end(),C.current=null,g.isConnected&&g.hidePopover?.()}},[b]),(0,Ft.useLayoutEffect)(()=>{if(d){let B=n.current?.parentElement;e?O.current&&w.current?.dataset.side==="below"&&B?.style.setProperty("--sl-spread",O.current.p.h+6+"px"):B?.style.removeProperty("--sl-spread")}C.current?.tune(e?600:760,e?47:52),C.current?.to(e?1:0);let g=h.current,D=B=>g?.querySelector(B);if(e&&p&&g&&!g.contains(document.activeElement)){R.current=n.current?.matches("button,a,input")?n.current:document.activeElement,(D("[data-autofocus], [data-d][tabindex='0'], [aria-selected=true]:is(button, a):not(:disabled)")??D("button:not(:disabled), a[href], input:not(:disabled), [tabindex='0']"))?.focus({preventScroll:!0});let B=document.activeElement;B instanceof HTMLElement&&g.contains(B)&&g.scrollHeight>g.clientHeight&&(g.scrollTop=B.offsetTop-(g.clientHeight-B.offsetHeight)/2)}!e&&R.current&&((w.current?.contains(document.activeElement)||document.activeElement===document.body)&&R.current.focus({preventScroll:!0}),R.current=null)},[e,b,p]),(0,Ft.useEffect)(()=>{if(!e)return;let g=B=>{let M=B.target;!n.current?.contains(M)&&!w.current?.contains(M)&&A.current()},D=B=>{B.target instanceof Element&&B.target.closest("[data-escape-local]")||B.key!=="Escape"||B.defaultPrevented||w.current?.querySelector(".sl-join[data-open=true]")||(B.preventDefault(),B.stopPropagation(),A.current(),(R.current??(n.current?.matches("button, a, input")?n.current:n.current?.querySelector("input:not([type=hidden])")??n.current?.querySelector("button")))?.focus({preventScroll:!0}))};return addEventListener("focusin",g,!0),addEventListener("pointerdown",g,!0),addEventListener("keydown",D,!0),()=>{removeEventListener("focusin",g,!0),removeEventListener("pointerdown",g,!0),removeEventListener("keydown",D,!0)}},[e,n]),b?(0,vo.jsxs)("div",{ref:w,popover:"manual",className:"sl-join","data-open":e,"data-flush":u||void 0,"data-tone":f,children:[(0,vo.jsx)("svg",{"aria-hidden":"true",children:(0,vo.jsx)("path",{ref:y})}),(0,vo.jsxs)("div",{ref:S,className:"sl-join-clip",children:[a!==void 0&&(0,vo.jsx)("div",{ref:v,className:"sl-join-face","aria-hidden":"true",onPointerDown:g=>g.preventDefault(),onClick:t,children:a}),(0,vo.jsx)("div",{ref:h,id:r,role:i,"aria-label":o,className:ge("sl-join-panel",c),inert:!e,children:l})]})]}):null}var $a=(e,t="button:not(:disabled), a[href]")=>{let n=[...e.currentTarget.querySelectorAll(t)],a=n.indexOf(document.activeElement),l={ArrowDown:a+1,ArrowUp:a-1,Home:0,End:n.length-1}[e.key];l===void 0||!n.length||(e.preventDefault(),n[(l+n.length)%n.length].focus())};var it=U(Q(),1);function Ln({open:e,children:t,className:n,...a}){return(0,it.jsx)("div",{...a,className:ge("sl-fold",n),inert:!e,"data-open":e,children:(0,it.jsx)("div",{children:t})})}function wT({open:e,children:t}){return(0,it.jsx)("span",{className:"sl-foldx","data-open":e,children:(0,it.jsx)("span",{children:t})})}function IS({label:e,children:t,on:n,set:a}){let l=(0,Wa.useId)();return(0,it.jsxs)("div",{children:[(0,it.jsxs)("button",{type:"button",className:"sl-head","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:[(0,it.jsx)("span",{children:e}),(0,it.jsx)(pn,{size:16,className:"sl-turn"})]}),(0,it.jsx)(Ln,{open:n,id:l,children:(0,it.jsx)("div",{className:"sl-in",children:t})})]})}function xr({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=oe(n,a,l);return(0,it.jsx)("div",{className:"sl-list-box",children:(0,it.jsx)(IS,{label:e,on:o,set:i,children:t})})}function wr({items:e,multiple:t,value:n,defaultValue:a=[],onValueChange:l}){let[o,i]=oe(n,a,l);return(0,it.jsx)("div",{className:"sl-list-box",children:e.map(r=>(0,it.jsx)(IS,{label:r.label,on:o.includes(r.value),set:s=>i(s?t?[...o,r.value]:[r.value]:o.filter(u=>u!==r.value)),children:r.content},r.value))})}function Zs({children:e,text:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=oe(n,a,l),r=(0,Wa.useRef)(null),s=(0,Wa.useId)(),u=(0,Wa.useRef)(void 0),c=(p,f)=>{clearTimeout(u.current),u.current=setTimeout(()=>i(p),f)};return(0,Wa.useEffect)(()=>()=>clearTimeout(u.current),[]),(0,it.jsxs)(it.Fragment,{children:[(0,it.jsx)("button",{ref:r,type:"button",className:"sl-term","aria-describedby":o?s:void 0,onPointerEnter:p=>p.pointerType==="mouse"&&c(!0,180),onPointerLeave:()=>c(!1,80),onFocus:p=>p.currentTarget.matches(":focus-visible")&&c(!0,0),onBlur:()=>c(!1,0),onClick:()=>c(!0,0),children:e}),(0,it.jsx)(yt,{open:o,onClose:()=>i(!1),anchor:r,copy:e,id:s,role:"tooltip",align:"center",tone:"ink",className:"sl-tip",children:t})]})}function oi({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l,before:o,after:i}){let[r,s]=oe(n,a,l),u=(0,Wa.useRef)(null),c=(0,Wa.useId)();return(0,it.jsxs)("span",{children:[o,(0,it.jsx)("button",{ref:u,type:"button",className:"sl-term sl-term-pill","aria-expanded":r,"aria-controls":r?c:void 0,onClick:()=>s(!r),children:e}),i,(0,it.jsx)(yt,{open:r,onClose:()=>s(!1),anchor:u,copy:e,id:c,role:"dialog",className:"sl-pop",children:t})]})}var $s=oi;P();var je=U(Re(),1);P();var ca=U(Re(),1);var el=U(Q(),1),Tr="linear(0, 0.022, 0.078, 0.155, 0.244, 0.338, 0.431, 0.52, 0.602, 0.676, 0.741, 0.798, 0.846, 0.886, 0.918, 0.945, 0.965, 0.981, 0.993, 1.002, 1.008, 1.012, 1.014, 1.015, 1.015, 1.015, 1.014, 1.012, 1.011, 1.009, 1.008, 1.007, 1.006, 1.004, 1.004, 1.003, 1)";function Er(e){let t=(0,ca.useRef)(null),n=(0,ca.useRef)(0),a=(0,ca.useRef)(void 0),l=(0,ca.useRef)(e);return te(()=>{let o=t.current;if(!o)return;let i=a.current?.playState==="running",r=i?o.getBoundingClientRect().width:n.current;if(l.current===e){i||(n.current=o.offsetWidth);return}l.current=e,a.current?.cancel();let s=n.current=o.offsetWidth;r&&Math.abs(r-s)>1&&!Ht()&&(a.current=o.animate([{width:`${r}px`},{width:`${s}px`}],{duration:480,easing:Tr}))}),t}var Ws=(e,t)=>{let n=0,a=0;for(let l=e;l&&l!==t&&(n+=l.offsetLeft,a+=l.offsetTop,!!t.contains(l.offsetParent));l=l.offsetParent);return{x:n,y:a,w:e.offsetWidth,h:e.offsetHeight}};function ft({at:e,one:t,rows:n,runs:a,radius:l=999,reach:o=42,trace:i="hover",className:r="",children:s}){let u=(0,ca.useRef)(null),c=(0,ca.useRef)(null),p=(0,ca.useRef)(null),f=(0,ca.useRef)(null),d=f.current??={bodies:new Map,bands:new Map,trip:null,hint:null,over:null,due:!1,dead:!1,stamp:-1e9,r:l},b=(C,O,A)=>{let R=C.w*O,N=C.h*O;return{x:C.x+C.w/2-R/2,y:C.y+C.h/2-N/2,w:R,h:N,r:d.r*O,k:A}},x=()=>{if(d.due=!1,d.dead||!u.current)return;let C=[];if(d.trip){let[A,R,N,T,g,D]=d.trip.map(k=>k.get()),B=Math.hypot(g-A,D-R),M=Math.min(B/(T*2.4),1);C.push(b({x:A,y:R,w:N,h:T},1-M*.07,o+14)),B>1&&C.push(b({x:g,y:D,w:N,h:T},1-M*.42,o+14))}else if(a)for(let A of d.bands.values())A.w.get()>3&&C.push({x:A.x.get(),y:A.y,w:A.w.get(),h:A.h,r:d.r,k:o});else for(let A of d.bodies.values()){let R=A.size.get();R>.04&&C.push(b(A.box,R,o))}let O=hn(C,n);if(u.current.setAttribute("d",O),p.current&&(p.current.style.clipPath=O?`path("${O}")`:"inset(100%)"),c.current&&d.hint){let[A,R,N,T,g]=d.hint.map(B=>B.get()),D=i==="focus"?5:0;c.current.setAttribute("d",g<.02?"":hn([b({x:A+D,y:R+D,w:N-D*2,h:T-D*2},1,0)])),c.current.style.opacity=String(Math.min(Math.max(g,0),1))}},w=()=>{d.due||(d.due=!0,queueMicrotask(x))},h=()=>u.current?.ownerSVGElement?.parentElement??null,v=C=>{let O=h();if(!O)return;li(O);let A=parseFloat(getComputedStyle(O).getPropertyValue("--sl-fuse-r"));d.r=Number.isFinite(A)?Math.max(0,A):l;let R=[...O.querySelectorAll('[data-fuse="true"]')].filter(N=>N.closest("[data-fuse-root]")===O);if(t){let N=R[0];if(!N){d.trip?.forEach(B=>B.end()),d.trip=null,w();return}let T=Ws(N,O),g=[T.x,T.y,T.w,T.h,T.x,T.y];d.trip||(d.trip=g.map((B,M)=>Na(B,w,M>3?260:480,M>3?32:42)));let D=Math.abs(d.trip[0].get()-T.x)<6||Math.abs(d.trip[1].get()-T.y)<6;C&&!D&&d.trip.forEach((B,M)=>B.jump([T.x+T.w*.08,T.y+T.h*.08,T.w*.84,T.h*.84,T.x+T.w*.08,T.y+T.h*.08][M])),d.trip.forEach((B,M)=>C?B.to(g[M]):B.jump(g[M]))}else if(a){let N=new Map;for(let M of R){let k=Ws(M,O),V=N.get(k.y);if(!V)N.set(k.y,k);else{let I=Math.max(V.x+V.w,k.x+k.w);V.x=Math.min(V.x,k.x),V.w=I-V.x}}let T=[...d.bands.values()].filter(M=>!M.going).map(M=>M.y),g=Math.min(...T),D=T.length>0;for(let[M,k]of N){let V=d.bands.get(M);if(V){V.going=!1,V.h=k.h,C?(V.x.to(k.x),V.w.to(k.w)):(V.x.jump(k.x),V.w.jump(k.w));continue}let I=D&&M<g,me={x:Na(C&&I?k.x+k.w:k.x,w,520,46),w:Na(C&&D?0:k.w,w,520,46,()=>{me.going&&me.w.get()<1&&(me.x.end(),me.w.end(),d.bands.delete(M),w())}),y:M,h:k.h,going:!1};d.bands.set(M,me),me.x.to(k.x),me.w.to(k.w)}let B=Math.min(...N.keys());for(let[M,k]of d.bands)if(!N.has(M)&&!k.going){if(!C||!N.size){k.x.end(),k.w.end(),d.bands.delete(M);continue}k.going=!0,M<B&&k.x.to(k.x.get()+k.w.get()),k.w.to(0)}}else{for(let N of R){let T=d.bodies.get(N),g=Ws(N,O);if(T)T.box=g,T.size.to(1);else{let D=Na(C?.8:1,w,420,36,()=>{D.get()===0&&(D.end(),d.bodies.delete(N),w())});d.bodies.set(N,{box:g,size:D}),D.to(1)}}for(let[N,T]of d.bodies)R.includes(N)||(C&&N.isConnected?(T.box=Ws(N,O),T.size.to(0)):(T.size.end(),d.bodies.delete(N)))}w()},S=C=>{let O=h();if(!O||d.over===C)return;d.over=C;let A=C&&(i==="focus"||C.dataset.fuse!=="true");if(A){let R=Ws(C,O),N=[R.x,R.y,R.w,R.h];d.hint||(d.hint=[...N,0].map((g,D)=>Na(g,w,D===4?300:520,D===4?30:40)));let T=d.hint[4].get()<.05||Math.abs(d.hint[1].get()-R.y)>6&&Math.abs(d.hint[0].get()-R.x)>6;N.forEach((g,D)=>T?d.hint[D].jump(g):d.hint[D].to(g))}d.hint?.[4].to(A?1:0)},y=(0,ca.useRef)(!1);return te(()=>{d.stamp=performance.now();let C=d.over;C&&i==="hover"&&C.dataset.fuse==="true"&&d.hint?.[4].to(0),v(y.current&&!Ht()),y.current=!0},[e]),te(()=>{d.dead=!1;let C=h();C.setAttribute("data-fuse-root","");let O=new ResizeObserver(()=>{if(v(!t||performance.now()-d.stamp<700),d.over&&i==="focus"){let k=d.over;d.over=null,S(k)}});O.observe(C);let A=new Set,R=()=>{for(let k of C.querySelectorAll("[data-fuse]"))A.has(k)||(A.add(k),O.observe(k))};R();let N=new MutationObserver(k=>{k.some(V=>V.type==="attributes")&&v(!1),k.some(V=>V.type==="childList")&&R()});N.observe(C.ownerDocument.documentElement,{attributes:!0,attributeFilter:["data-corners","data-style","data-density"]}),N.observe(C,{childList:!0,subtree:!0});let T=k=>{let V=k?.closest?.("[data-fuse]")??null;return V&&V.closest("[data-fuse-root]")===C&&!V.querySelector(":scope > :disabled")?V:null},g=k=>{k.pointerType==="mouse"&&S(T(k.target))},D=()=>S(null),B=k=>{let V=T(k.target);for(let I=k.target;!V&&I&&I!==C;I=I.parentElement){let me=I.closest("[data-fuse]");me?.closest("[data-fuse-root]")===C?V=me:I=me?.closest("[data-fuse-root]")??I}S(V)},M=k=>{C.contains(k.relatedTarget)||S(null)};return i==="hover"&&(C.addEventListener("pointerover",g),C.addEventListener("pointerleave",D)),i==="focus"&&(C.addEventListener("focusin",B),C.addEventListener("focusout",M)),()=>{d.dead=!0,O.disconnect(),N.disconnect(),C.removeEventListener("pointerover",g),C.removeEventListener("pointerleave",D),C.removeEventListener("focusin",B),C.removeEventListener("focusout",M),d.trip?.forEach(k=>k.end()),d.trip=null,d.hint?.forEach(k=>k.end()),d.hint=null,d.over=null,d.bodies.forEach(k=>k.size.end()),d.bodies.clear(),d.bands.forEach(k=>{k.x.end(),k.w.end()}),d.bands.clear(),y.current=!1}},[]),(0,el.jsxs)(el.Fragment,{children:[(0,el.jsxs)("svg",{className:`sl-fuse ${r}`,"data-ink":!!s||void 0,"aria-hidden":"true",children:[i!=="focus"&&(0,el.jsx)("path",{ref:c,className:"sl-ghost"}),(0,el.jsx)("path",{ref:u,className:"sl-body"}),i==="focus"&&(0,el.jsx)("path",{ref:c,className:"sl-ghost","data-trace":"focus"})]}),s&&(0,el.jsx)("div",{ref:p,className:"sl-ink","aria-hidden":"true",style:{clipPath:"inset(100%)"},children:s})]})}function eu(e){let t=(0,ca.useRef)(null),n=(0,ca.useRef)(new Map);return te(()=>{let a=new Map;for(let l of t.current?.querySelectorAll(":scope > [data-key]")??[]){let o=l.dataset.key,i=l.offsetLeft,r=l.offsetTop,s=n.current.get(o);a.set(o,[i,r]),!(Ht()||!n.current.size)&&(s?(s[0]!==i||s[1]!==r)&&l.animate([{transform:`translate(${s[0]-i}px, ${s[1]-r}px)`},{transform:"none"}],{duration:380,easing:Tr}):l.animate([{opacity:0,transform:"scale(.85)"},{opacity:1,transform:"none"}],{duration:260,easing:Tr}))}n.current=a},[e]),t}var q=U(Q(),1);function X(e){if(e.onRun)return(0,q.jsx)(TT,{...e,onRun:e.onRun});let{tone:t="plain",icon:n,className:a,children:l,onRun:o,...i}=e;return(0,q.jsx)("button",{type:"button",...i,className:ge("sl-btn",a),"data-tone":t,children:(0,q.jsxs)("span",{className:"sl-face",children:[n,l]})})}function TT({tone:e="plain",icon:t,onRun:n,onClick:a,className:l,children:o,disabled:i,...r}){let[s,u]=(0,je.useState)({}),c=(0,je.useRef)(void 0),p=(0,je.useRef)(!0),f=s.busy?"busy":s.said?`said ${s.said}`:"rest",d=Er(f);return(0,je.useEffect)(()=>(p.current=!0,()=>{p.current=!1,clearTimeout(c.current)}),[]),(0,q.jsxs)("button",{type:"button",...r,ref:d,disabled:i,className:ge("sl-btn",l),"data-tone":s.bad?"danger":e,"data-state":s.said?s.bad?"bad":"good":void 0,"aria-busy":s.busy||void 0,onClick:async b=>{if(s.busy){b.preventDefault();return}if(a?.(b),b.defaultPrevented)return;clearTimeout(c.current),u({busy:!0});let x;try{x={said:await n()||void 0}}catch(w){x={bad:!0,said:w instanceof Error?w.message:"That did not work"}}p.current&&(u(x),x.said&&(c.current=setTimeout(()=>u({}),x.bad?6e3:2600)))},children:[(0,q.jsxs)("span",{className:f==="rest"?"sl-face":"sl-face sl-swap",children:[s.busy?(0,q.jsx)("i",{className:"sl-ring"}):s.said?s.bad?(0,q.jsx)(Nl,{size:16}):(0,q.jsx)(an,{size:16,className:"sl-draw"}):t,s.busy?(0,q.jsx)("span",{className:"sl-vh",children:"Working"}):s.said??o]},f),(0,q.jsx)("span",{className:"sl-vh",role:"status",children:s.said})]})}function tl({icon:e,label:t,reveal:n,className:a,...l}){return(0,q.jsx)(X,{...l,"aria-label":t,title:n?void 0:t,className:ge("sl-icon",a),icon:e,children:n&&(0,q.jsx)("span",{className:"sl-foldx","aria-hidden":!0,children:(0,q.jsx)("span",{children:(0,q.jsx)("span",{children:t})})})})}function ph({label:e,children:t,onPreview:n}){let a=(l,o)=>{let i=l.closest("button[value]:enabled");n?.(i?.parentElement===o?i.value:null)};return(0,q.jsx)("div",{className:"sl-group",role:"group","aria-label":e,"data-preview":n?"":void 0,onPointerOver:n&&(l=>a(l.target,l.currentTarget)),onPointerLeave:n&&(()=>n(null)),onFocus:n&&(l=>a(l.target,l.currentTarget)),onBlur:n&&(l=>{l.currentTarget.contains(l.relatedTarget)||n(null)}),onKeyDown:n&&(l=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(l.key)||l.defaultPrevented)return;let o=[...l.currentTarget.querySelectorAll(":scope > button:enabled")],i=o.indexOf(l.target);if(i<0)return;l.preventDefault();let r=l.key==="ArrowRight"!==l.currentTarget.matches(":dir(rtl)");o[l.key==="Home"?0:l.key==="End"?o.length-1:(i+(r?1:-1)+o.length)%o.length]?.focus()}),children:t})}function yo({pressed:e,defaultPressed:t=!1,onPressedChange:n,...a}){let[l,o]=oe(e,t,n);return(0,q.jsx)(X,{...a,className:ge("sl-toggle",a.className),"aria-pressed":l,onClick:i=>{a.onClick?.(i),i.defaultPrevented||o(!l)}})}function wd({label:e,icon:t,question:n="Are you sure?",confirm:a="Yes",keep:l="Cancel",done:o="Done",onConfirm:i,onUndo:r,disabled:s}){let[u,c]=(0,je.useState)("idle"),p=Er(u),f=(0,je.useRef)(!1),d=x=>{f.current=!0,c(x)};(0,je.useEffect)(()=>{f.current&&p.current?.querySelector("button")?.focus({preventScroll:!0})},[u,p]);let b=async()=>{d("busy");try{await i(),d("done")}catch{d("bad")}};return(0,q.jsxs)("span",{ref:p,className:"sl-confirm",role:"group","aria-label":e,"data-mode":u,onKeyDown:x=>{x.key==="Escape"&&u==="ask"&&(x.stopPropagation(),d("idle"))},children:[(0,q.jsx)("span",{role:"status",className:"sl-vh",children:{idle:"",ask:n,busy:"Working",done:o,bad:"That did not work"}[u]}),(0,q.jsxs)("span",{className:f.current?"sl-face sl-swap":"sl-face",children:[u==="idle"&&(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"danger",disabled:s,onClick:()=>d("ask"),children:(0,q.jsxs)("span",{className:"sl-face",children:[t,e]})}),u==="ask"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{"aria-hidden":!0,children:n}),(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>d("idle"),children:l}),(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",onClick:b,children:a})]}),u==="busy"&&(0,q.jsx)("span",{"aria-hidden":!0,children:(0,q.jsx)("i",{className:"sl-ring"})}),u==="done"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)("span",{"aria-hidden":!0,className:"sl-ok",children:[(0,q.jsx)(an,{size:16,className:"sl-draw"}),o]}),r&&(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>{r(),d("idle")},children:"Undo"})]}),u==="bad"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{"aria-hidden":!0,children:"That did not work"}),(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>d("ask"),children:"Try again"})]})]},u)]})}function hh({review:e,confirmDisabled:t,onDismiss:n,description:a,label:l,icon:o,question:i="Are you sure?",confirm:r="Yes",keep:s="Cancel",done:u="Done",disabled:c,onConfirm:p,onUndo:f}){let d=(0,je.useRef)(null),b=(0,je.useRef)(null),x=(0,je.useId)(),[w,h]=(0,je.useState)("ready"),v=(0,je.useRef)(null),S=(0,je.useRef)(null),y=(0,je.useRef)(w);(0,je.useEffect)(()=>{w==="done"&&v.current?.focus({preventScroll:!0}),y.current==="done"&&w==="ready"&&S.current?.focus({preventScroll:!0}),y.current=w},[w]);let C=w==="busy",O=async()=>{if(!(C||c||t)){h("busy");try{await p(),b.current?.close(),h("done")}catch{h("failed")}}};return(0,q.jsxs)(q.Fragment,{children:[w==="done"?(0,q.jsxs)("span",{className:"sl-result",ref:v,tabIndex:-1,role:"status",children:[(0,q.jsx)(an,{}),u,f&&(0,q.jsx)(X,{onClick:()=>{f(),h("ready")},children:"Undo"})]}):(0,q.jsx)(X,{ref:S,icon:o,disabled:c,tone:"danger","aria-haspopup":"dialog",onClick:()=>{h("ready"),b.current?.showModal(),e&&d.current?.focus({preventScroll:!0})},children:l}),(0,q.jsxs)("dialog",{ref:b,className:"sl-alert-dialog",role:"alertdialog","aria-labelledby":x,"aria-describedby":a?x+"-note":void 0,onCancel:A=>{A.stopPropagation(),C?A.preventDefault():n?.()},onKeyDown:A=>{A.key==="Escape"&&A.stopPropagation()},children:[(0,q.jsxs)("div",{className:"sl-decision","aria-busy":C,children:[(0,q.jsx)("span",{"aria-hidden":!0,children:o??(0,q.jsx)(Nl,{})}),(0,q.jsx)("h2",{id:x,children:i}),a&&(0,q.jsx)("div",{id:x+"-note",className:"sl-decision-note",children:a}),e&&(0,q.jsx)("div",{className:"sl-decision-review",inert:C,children:e}),w==="failed"&&(0,q.jsx)("p",{role:"alert",children:"Couldn\u2019t complete this action. Try again."})]}),(0,q.jsxs)("footer",{className:"sl-decision-actions",children:[(0,q.jsx)(X,{ref:d,disabled:C,onClick:()=>{b.current?.close(),n?.()},children:s}),(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",disabled:C||c||t,onClick:O,children:C?"Working\u2026":r})]})]})]})}var XS=({items:e,after:t})=>e.map(n=>(0,q.jsxs)("button",{type:"button",role:"menuitem",className:"sl-item-btn","data-tone":n.tone,"data-hint":n.hint?"":void 0,disabled:n.disabled,onClick:()=>{t(),n.onSelect()},children:[n.icon,(0,q.jsxs)("span",{children:[n.label,n.hint&&(0,q.jsx)("small",{className:"sl-action-hint",children:n.hint})]}),n.keys&&(0,q.jsx)("kbd",{className:"sl-kbd",children:n.keys})]},n.label));function So({label:e,icon:t,iconOnly:n,slide:a,items:l,open:o,onOpenChange:i,align:r}){let[s,u]=oe(o,!1,i),c=(0,je.useRef)(null),p=(0,je.useId)(),f=(0,je.useRef)(null),d=x=>{let w=x?.closest('button[role="menuitem"]:enabled'),h=w?.closest('[role="menu"]')?.id===p?w:null;return h!==f.current&&(f.current?.removeAttribute("data-slide"),h?.setAttribute("data-slide",""),f.current=h),h},b=(0,q.jsxs)("span",{className:"sl-face",children:[t,!n&&e,!n&&(0,q.jsx)(Vn,{size:15,className:"sl-flip"})]});return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(X,{ref:c,className:n?"sl-icon":void 0,"aria-haspopup":"menu","aria-expanded":s,"aria-controls":s?p:void 0,"aria-label":n?e:void 0,style:a?{touchAction:"pinch-zoom"}:void 0,onPointerDown:a?x=>{!x.isPrimary||x.button!==0||(x.preventDefault(),x.currentTarget.setPointerCapture(x.pointerId),x.currentTarget.focus({preventScroll:!0}),u(!s))}:void 0,onPointerMove:a?x=>{s&&x.currentTarget.hasPointerCapture(x.pointerId)&&d(document.elementFromPoint(x.clientX,x.clientY))}:void 0,onPointerUp:a?x=>{if(!s||!x.currentTarget.hasPointerCapture(x.pointerId))return;let w=document.elementFromPoint(x.clientX,x.clientY),h=d(w);h?.dataset.tone==="danger"?h.focus():h?h.click():!w?.closest(".sl-join-face")&&!x.currentTarget.contains(w)&&u(!1)}:void 0,onLostPointerCapture:a?()=>{d(null)}:void 0,onPointerCancel:a?()=>u(!1):void 0,onClick:x=>{(!a||!x.detail)&&u(!s)},onKeyDown:x=>{x.key==="ArrowDown"&&(x.preventDefault(),u(!0))},children:b}),(0,q.jsx)(yt,{open:s,onClose:()=>u(!1),anchor:c,copy:b,id:p,role:"menu",label:e,align:r,focus:!0,children:(0,q.jsx)("div",{className:"sl-menu",onKeyDown:$a,children:(0,q.jsx)(XS,{items:l,after:()=>{u(!1),c.current?.focus({preventScroll:!0})}})})})]})}function tu({label:e,menus:t}){let[n,a]=(0,je.useState)(null);return(0,q.jsx)("div",{className:"sl-row-set",role:"group","aria-label":e,children:t.map(l=>(0,q.jsx)(So,{...l,open:n===l.label,onOpenChange:o=>a(i=>o?l.label:i===l.label?null:i)},l.label))})}function nu({label:e,items:t,children:n}){let[a,l]=(0,je.useState)(!1),o=(0,je.useRef)(null),i=(0,je.useRef)(null),r=(0,je.useRef)(null);return(0,q.jsxs)("div",{ref:r,className:"sl-ctx","data-open":a,onKeyDown:s=>{(s.key==="ContextMenu"||s.key==="F10"&&s.shiftKey)&&(s.preventDefault(),r.current?.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0})))},onContextMenu:s=>{s.preventDefault();let u=r.current.getBoundingClientRect(),c=s.clientX===0&&s.clientY===0;o.current.style.left=`${c?24:s.clientX-u.left-7}px`,o.current.style.top=`${c?u.height/2:s.clientY-u.top-7}px`,i.current=document.activeElement,l(!0)},children:[n,(0,q.jsx)("span",{ref:o,className:"sl-ctx-dot"}),(0,q.jsx)(yt,{open:a,onClose:()=>l(!1),anchor:o,copy:null,className:"sl-context",role:"menu",label:e,focus:!0,children:(0,q.jsxs)("div",{className:"sl-menu",onKeyDown:$a,children:[(0,q.jsx)("strong",{"aria-hidden":!0,children:e}),(0,q.jsx)(XS,{items:t,after:()=>{l(!1),i.current?.focus({preventScroll:!0})}})]})})]})}P();var ln=U(Re(),1);var $e=U(Q(),1),jS=(0,ln.createContext)(null);function Jt({label:e,hint:t,error:n,children:a,className:l}){let o=(0,ln.useId)(),i=o+"n",r=(0,ln.isValidElement)(a)?a.props.id??o:o;return(0,$e.jsxs)("div",{className:ge("sl-field",l),children:[(0,$e.jsx)("label",{className:"sl-label",htmlFor:r,children:e}),(0,$e.jsx)(jS,{value:{id:r,note:n||t?i:void 0,bad:!!n},children:a}),(n||t)&&(0,$e.jsx)("div",{id:i,role:n?"alert":void 0,className:n?"sl-err":"sl-hint",children:n||t},n?"e":"h")]})}function kl(e){let t=(0,ln.use)(jS);return{...e,id:e.id??t?.id,"aria-describedby":[e["aria-describedby"],t?.note].filter(Boolean).join(" ")||void 0,"aria-invalid":e["aria-invalid"]??(t?.bad||void 0)}}var au=e=>(0,$e.jsx)("label",{...e,className:ge("sl-label",e.className)});function Co({bad:e,before:t,after:n,className:a,children:l,innerRef:o}){let i=(0,ln.useRef)(null),r=o??i,s=(0,ln.useRef)(e),u=zn(0,c=>{r.current&&(r.current.style.transform=c?`translateX(${c}px)`:"")},1100,15);return te(()=>{e&&!s.current&&u.kick(260),s.current=e},[e,u]),(0,$e.jsxs)("span",{ref:r,className:ge("sl-box",a),"data-bad":e||void 0,children:[t&&(0,$e.jsx)("span",{className:"sl-box-side",children:t}),l,n&&(0,$e.jsx)("span",{className:"sl-box-side",children:n})]})}var ET=(e,t)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0}))};function Ce({className:e,before:t,after:n,clearable:a,onInput:l,innerRef:o,...i}){let r=kl(i),s=(0,ln.useRef)(null),[u,c]=(0,ln.useState)(!1),[p,f]=(0,ln.useState)(()=>String(r.defaultValue??"").length),d=r.value===void 0?p:String(r.value).length,b=r.maxLength,x=r.type==="password",w=!r.readOnly&&!r.disabled&&(a??(!n&&!x&&(!r.type||/^(text|email|search|tel|url)$/.test(r.type)))),h=()=>s.current.previousElementSibling;return(0,ln.useEffect)(()=>{if(b===void 0||r.value!==void 0)return;let v=h(),S=v.form,y=()=>f(v.value.length),C=()=>queueMicrotask(y);return y(),S?.addEventListener("reset",C),()=>S?.removeEventListener("reset",C)},[b,r.form,r.value]),(0,$e.jsxs)(Co,{innerRef:o,bad:!!r["aria-invalid"],className:e,before:t,after:n,children:[(0,$e.jsx)("input",{...r,type:x&&u?"text":r.type,placeholder:r.placeholder??" ",onInput:v=>{l?.(v),r.maxLength!==void 0&&r.value===void 0&&f(v.currentTarget.value.length)}}),(0,$e.jsxs)("span",{ref:s,className:"sl-box-help",children:[b!==void 0&&b>=0&&!x&&(0,$e.jsxs)("small",{"data-low":d>=b||void 0,children:[(0,$e.jsxs)("span",{"aria-hidden":"true",children:[d," / ",b]}),(0,$e.jsx)("span",{className:"sl-vh",role:"status",children:b-d<=5?`${Math.abs(b-d)} characters ${d>b?"over limit":"remaining"}`:""})]}),w&&(0,$e.jsx)("button",{type:"button",className:"sl-clear","aria-label":"Clear",onPointerDown:v=>v.preventDefault(),onClick:()=>{let v=h();ET(v,""),v.focus()},children:(0,$e.jsx)(wn,{size:16})}),x&&(0,$e.jsx)("button",{type:"button",disabled:r.disabled,className:"sl-reveal","aria-label":u?"Hide password":"Show password","aria-pressed":u,onClick:()=>c(!u),children:(0,$e.jsx)(Js,{size:18})})]})]})}function Ml({className:e,...t}){let n=kl(t);return(0,$e.jsx)(Co,{bad:!!n["aria-invalid"],className:e,children:(0,$e.jsx)("textarea",{...n})})}var Nr=Ce;function kr({length:e=6,value:t,defaultValue:n="",onValueChange:a,onComplete:l,...o}){let[i,r]=oe(t,n,a);return(0,$e.jsxs)("span",{className:"sl-otp",children:[(0,$e.jsx)("input",{...kl(o),inputMode:"numeric",autoComplete:"one-time-code",value:i,onChange:s=>{o.onChange?.(s);let u=s.target.value.replace(/\D/g,"").slice(0,e);u!==i&&(r(u),u.length===e&&l?.(u))}}),Array.from({length:e},(s,u)=>(0,$e.jsx)("b",{"aria-hidden":!0,"data-full":u<i.length,"data-on":u===Math.min(i.length,e-1),children:i[u]&&(0,$e.jsx)("span",{children:i[u]},i[u])},u))]})}P();var Te=U(Re(),1);var H=U(Q(),1),NT=({on:e})=>(0,H.jsx)("svg",{className:"sl-mark",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,H.jsx)("path",{d:e?"M2.6 7.500 5.700 10.500 11.400 3.900":"M7 3v8M3 7h8"})}),gh=({o:e,iconsOnly:t,many:n,on:a})=>(0,H.jsxs)(H.Fragment,{children:[n&&!e.icon&&(0,H.jsx)(NT,{on:a}),e.icon,!t&&(0,H.jsx)("span",{children:e.label}),e.hint&&(0,H.jsx)("small",{children:e.hint})]}),JS=({options:e,iconsOnly:t,many:n})=>e.map(a=>(0,H.jsx)("span",{className:"sl-peb",children:(0,H.jsx)(gh,{o:a,iconsOnly:t,many:n,on:!0})},a.value));function KS(e){let t=(0,Te.useRef)(null),n=o=>document.elementFromPoint(o.clientX,o.clientY)?.closest("[data-v]"),a=(0,Te.useRef)(!1),l=()=>{t.current=null};return{swept:a,on:{onPointerDown:o=>{!o.isPrimary||o.button!==0||(a.current=!1,t.current={x:o.clientX,y:o.clientY,on:!1,last:""})},onPointerMove:o=>{let i=t.current;if(!i||!o.buttons)return;if(!i.on){if(Math.hypot(o.clientX-i.x,o.clientY-i.y)<7)return;i.on=a.current=!0;let s=document.elementFromPoint(i.x,i.y)?.closest("[data-v]");s&&o.currentTarget.contains(s)&&(i.last=s.dataset.v,e(i.last,!0))}let r=n(o);r&&o.currentTarget.contains(r)&&r.dataset.v!==i.last&&(i.last=r.dataset.v,e(i.last,!1))},onPointerUp:l,onPointerCancel:l,onPointerLeave:l}}}function gn({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:u}){let[c,p]=oe(n,a??t.find(b=>!b.disabled)?.value??"",l),f=(0,Te.useId)(),d=KS(b=>{!i&&b!==c&&!t.find(x=>x.value===b)?.disabled&&p(b)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-fill":r,"data-soft":u||void 0,disabled:i,"aria-label":e,...d.on,children:[(0,H.jsx)(ft,{one:!0,at:`${c} ${t.length}`,children:(0,H.jsx)(JS,{options:t,iconsOnly:s})}),t.map(b=>(0,H.jsxs)("label",{className:"sl-peb","data-v":b.value,"data-fuse":b.value===c,title:s?b.label:void 0,children:[(0,H.jsx)("input",{type:"radio",name:o??f,value:b.value,checked:b.value===c,disabled:b.disabled,onChange:()=>p(b.value)}),(0,H.jsx)(gh,{o:b,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:b.label})]},b.value))]})}function Ma({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:u,max:c}){let[p,f]=oe(n,a,l),d=(w,h)=>{i||t.find(v=>v.value===w)?.disabled||p.includes(w)===h||h&&c!==void 0&&p.length>=c||f(h?t.map(v=>v.value).filter(v=>v===w||p.includes(v)):p.filter(v=>v!==w))},b=(0,Te.useRef)(!0),x=KS((w,h)=>{h&&(b.current=!p.includes(w)),d(w,b.current)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-many":"true","data-fill":r,"data-soft":u||void 0,disabled:i,"aria-label":e,...x.on,children:[(0,H.jsx)(ft,{rows:!0,at:`${p} ${t.length}`,children:(0,H.jsx)(JS,{many:!0,options:t,iconsOnly:s})}),t.map(w=>{let h=p.includes(w.value);return(0,H.jsxs)("label",{className:"sl-peb","data-v":w.value,"data-fuse":h,title:s?w.label:void 0,onClick:v=>{v.detail&&x.swept.current&&v.preventDefault()},children:[(0,H.jsx)("input",{type:"checkbox",name:o,value:w.value,checked:h,disabled:w.disabled||!h&&c!==void 0&&p.length>=c,onChange:()=>d(w.value,!h)}),(0,H.jsx)(gh,{many:!0,o:w,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:w.label})]},w.value)})]})}var Rr=Ma;function Ar({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,placeholder:r="Type to add",rows:s=5,show:u=6}){let[c,p]=oe(n,a,l),[f,d]=(0,Te.useState)(!1),[b,x]=(0,Te.useState)(""),[w,h]=(0,Te.useState)(!1),v=(0,Te.useMemo)(()=>new Map(t.map(g=>[g.value,g])),[t]),S=(0,Te.useRef)(null),y=(0,Te.useRef)(null),C=g=>p(c.includes(g)?c.filter(D=>D!==g):[...c,g]),O=Td(t,b,g=>{C(g.value),x("")},s,!0,f),A=()=>{d(!1),x(""),h(!1)},R=kl({}),N=w||c.length<=u+1?c:c.slice(-u),T=eu(N.join(" "));return(0,H.jsxs)("div",{className:"sl-combo","data-open":f,onBlur:g=>{g.currentTarget.contains(g.relatedTarget)||A()},children:[(0,H.jsx)(Co,{innerRef:y,bad:!!R["aria-invalid"],className:"sl-tokens",after:f?O.count:void 0,children:(0,H.jsxs)("span",{ref:T,className:"sl-token-row",role:"group","aria-label":`${e??"Choices"}, ${c.length} picked`,children:[N.length<c.length&&(0,H.jsxs)("button",{type:"button",className:"sl-token","data-key":"more",disabled:i,onClick:()=>h(!0),children:["+",c.length-N.length]}),N.map(g=>(0,H.jsxs)("button",{type:"button","data-key":g,className:"sl-token",disabled:i,"aria-label":`Remove ${v.get(g)?.label??g}`,onClick:()=>{C(g),S.current?.focus({preventScroll:!0})},children:[(0,H.jsx)("span",{children:v.get(g)?.label??g}),(0,H.jsx)(wn,{size:12})]},g)),(0,H.jsx)("input",{...R,ref:S,"aria-label":e,role:"combobox","aria-expanded":f,"aria-controls":f?O.id:void 0,"aria-autocomplete":"list","aria-activedescendant":f?O.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:c.length?"Add more":r,value:b,onClick:()=>d(!0),onChange:g=>{d(!0),x(g.target.value)},onKeyDown:g=>{g.nativeEvent.isComposing||(g.key==="Escape"&&f?(g.stopPropagation(),A()):g.key==="Backspace"&&!b&&c.length?p(c.slice(0,-1)):!f&&g.key==="ArrowDown"?(g.preventDefault(),d(!0)):f&&O.onKey(g.key)&&g.preventDefault())}})]})}),o&&c.map(g=>(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:g},g)),(0,H.jsx)(yt,{flush:!0,open:f,onClose:A,anchor:y,children:O.render(e??"Options",c)})]})}function xo({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i}){let[r,s]=oe(n,a??"",l),u=(0,Te.useId)();return(0,H.jsxs)("div",{className:"sl-radios sl-list-box",role:"radiogroup","aria-label":e,children:[(0,H.jsx)(ft,{one:!0,at:r,radius:18}),t.map(c=>(0,H.jsxs)("label",{className:"sl-check","data-kind":"radio","data-fuse":c.value===r,children:[(0,H.jsx)("input",{type:"radio",name:o??u,value:c.value,checked:c.value===r,disabled:i||c.disabled,onChange:()=>s(c.value)}),(0,H.jsx)("i",{}),(0,H.jsxs)("span",{children:[c.label,c.hint&&(0,H.jsx)("small",{children:c.hint})]})]},c.value))]})}function on({children:e,hint:t,indeterminate:n=!1,className:a,...l}){let o=(0,Te.useRef)(null);return te(()=>{o.current&&(o.current.indeterminate=n)},[n]),(0,H.jsxs)("label",{className:ge("sl-check",a),children:[(0,H.jsx)("input",{...l,ref:o,type:"checkbox"}),(0,H.jsx)("i",{children:(0,H.jsxs)("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:[(0,H.jsx)("path",{className:"a",d:"m5.6 10.4 3 3 5.800-6.600"}),(0,H.jsx)("path",{className:"b",d:"M6 10h8"})]})}),(e||t)&&(0,H.jsxs)("span",{children:[e,t&&(0,H.jsx)("small",{children:t})]})]})}function rn({label:e,off:t,on:n,checked:a,defaultChecked:l=!1,onCheckedChange:o,...i}){let[r,s]=oe(a,l,o),u=r?n:t;return(0,H.jsxs)("label",{className:"sl-switch",children:[(0,H.jsx)("input",{...i,type:"checkbox",role:"switch","aria-label":e,checked:r,onChange:c=>{i.onChange?.(c),s(c.target.checked)}}),(0,H.jsx)("i",{"aria-hidden":!0,children:(0,H.jsx)("b",{children:(0,H.jsx)("svg",{viewBox:"0 0 14 14",width:"12",height:"12",children:(0,H.jsx)("path",{d:"M2.6 7.500 5.700 10.500 11.400 3.900"})})})}),u&&(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-swap",children:u},u)]})}function Or({options:e,className:t,...n}){let a=kl(n);return(0,H.jsx)(Co,{bad:!!a["aria-invalid"],className:t,after:(0,H.jsx)(Cd,{size:16}),children:(0,H.jsx)("select",{...a,children:e.map(l=>(0,H.jsx)("option",{value:l.value,disabled:l.disabled,children:l.label},l.value))})})}var Mr=6,FS=(e,t)=>Array.isArray(e)?e.includes(t):e===t;function Td(e,t,n,a,l=!1,o=!0){a=Math.max(1,Math.floor(a)||1);let i=(0,Te.useDeferredValue)(t.trim().toLowerCase()),r=(0,Te.useMemo)(()=>{if(!i)return e;let N=[],T=[],g=i.split(/\s+/);for(let D of e){let B=D.label.toLowerCase();B.startsWith(i)?N.push(D):g.every(M=>B.includes(M)||D.hint?.toLowerCase().includes(M))&&T.push(D)}return N.concat(T)},[e,i]),[s,u]=(0,Te.useState)(0),c=Math.max(0,Math.min(s,r.length-1)),[p,f]=(0,Te.useState)(0),d=(0,Te.useRef)(null),b=(0,Te.useId)(),[x,w]=(0,Te.useState)(40),h=(0,Te.useRef)(null);te(()=>{let N=h.current;if(!o||!N)return;let T=()=>w(N.offsetHeight||40);T();let g=new ResizeObserver(T);return g.observe(N),()=>g.disconnect()},[o,!!r.length]);let v=(0,Te.useMemo)(()=>Math.max(0,r.findIndex(N=>!N.disabled)),[r]);te(()=>{if(!o)return;u(v);let N=Math.max(0,v-a+1)*x;f(N),d.current&&(d.current.scrollTop=N)},[i,v,o,a,x]);let S=N=>{let T=Math.max(0,Math.min(r.length-1,N)),g=d.current;for(;r[T]?.disabled;)T+=N>c?1:-1;r[T]&&(u(T),g&&(T*x<g.scrollTop?g.scrollTop=T*x:(T+1)*x+Mr*2>g.scrollTop+g.clientHeight&&(g.scrollTop=(T+1)*x+Mr*2-g.clientHeight),f(g.scrollTop)))},y=N=>{if(t.trim().toLowerCase()!==i&&N==="Enter")return!0;if(N==="ArrowDown")S(c+1);else if(N==="ArrowUp")S(c-1);else if(N==="PageDown")S(c+a);else if(N==="PageUp")S(c-a);else if(N==="Enter"){let T=r[c];T&&!T.disabled&&n(T)}else return!1;return!0},C=Math.max(0,Math.floor(p/x)-3),O=Math.min(r.length,C+a+7),A=(0,H.jsx)("small",{role:"status",children:r.length?(0,H.jsxs)(H.Fragment,{children:[r.length.toLocaleString(),(0,H.jsx)("span",{className:"sl-vh",children:" matches"})]}):"No match"});return{onKey:y,render:(N,T)=>r.length===0?(0,H.jsx)("div",{id:b,role:"listbox","aria-label":N,"aria-multiselectable":l||void 0,children:(0,H.jsx)("p",{role:"option","aria-disabled":"true","aria-selected":"false",className:"sl-none",children:"Nothing matches. Try fewer letters."})}):(0,H.jsx)("div",{ref:d,className:"sl-list",role:"listbox",id:b,"aria-label":N,"aria-multiselectable":l||void 0,tabIndex:-1,style:{height:Math.min(a,r.length)*x+Mr*2},onScroll:g=>f(g.currentTarget.scrollTop),children:(0,H.jsxs)("div",{role:"presentation",style:{height:r.length*x+Mr*2},children:[(0,H.jsx)("i",{className:"sl-cursor",ref:h,style:{transform:`translateY(${c*x+Mr}px)`}}),r.slice(C,O).map((g,D)=>{let B=C+D;return(0,H.jsxs)("div",{id:`${b}-${B}`,role:"option","aria-selected":FS(T,g.value),"aria-disabled":g.disabled,"aria-setsize":r.length,"aria-posinset":B+1,"data-active":B===c,className:"sl-opt",style:{top:B*x+Mr,height:x},onPointerDown:M=>M.preventDefault(),onPointerMove:()=>!g.disabled&&B!==c&&u(B),onClick:()=>!g.disabled&&n(g),children:[g.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:g.label.slice(0,1).toUpperCase()}),(0,H.jsx)("span",{children:g.label}),g.hint&&(0,H.jsx)("small",{children:g.hint}),(0,H.jsx)("i",{children:FS(T,g.value)?(0,H.jsx)(an,{size:16,className:"sl-draw"}):B===c&&(0,H.jsx)(xd,{size:15})})]},g.value)})]})}),count:A,id:b,current:r[c],activeId:c>=C&&c<O&&!r[c]?.disabled?`${b}-${c}`:void 0}}function Rl({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Choose"}){let[s,u]=oe(n,a,l),[c,p]=(0,Te.useState)(!1),f=(0,Te.useRef)(null),d=(0,Te.useId)(),b=kl({}),x=t.find(h=>h.value===s),w=h=>{u(h.value),p(!1),f.current?.focus({preventScroll:!0})};return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("button",{ref:f,type:"button",...b,className:"sl-box sl-picker","data-open":c,"data-bad":b["aria-invalid"]||void 0,role:"combobox","aria-haspopup":"listbox","aria-expanded":c,"aria-controls":c?d:void 0,"aria-label":e?`${e}${x?`: ${x.label}`:""}`:void 0,disabled:i,onClick:()=>p(!c),onKeyDown:h=>{/^Arrow(Down|Up)$/.test(h.key)&&(h.preventDefault(),p(!0))},children:[x?.icon??(0,H.jsx)(Ys,{}),(0,H.jsx)("span",{"data-empty":!x||void 0,children:x?.label??r}),x?.hint&&(0,H.jsx)("small",{children:x.hint}),(0,H.jsx)(Vn,{size:16,className:"sl-flip"})]}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:s}),(0,H.jsx)(yt,{flush:!0,open:c,onClose:()=>p(!1),anchor:f,id:d,role:"listbox",label:e??"Options",focus:!0,children:(0,H.jsx)("div",{className:"sl-menu sl-pick-list",onKeyDown:h=>{if(h.key==="Tab"&&p(!1),$a(h,"[role=option]:not(:disabled)"),h.key.length===1&&h.key.trim()&&!h.altKey&&!h.ctrlKey&&!h.metaKey){let v=[...h.currentTarget.querySelectorAll("button:not(:disabled)")],S=v.indexOf(document.activeElement)+1;[...v.slice(S),...v.slice(0,S)].find(y=>y.textContent?.trim().toLowerCase().startsWith(h.key.toLowerCase()))?.focus()}},children:t.map(h=>(0,H.jsxs)("button",{type:"button",role:"option","aria-selected":h.value===s,disabled:h.disabled,className:"sl-item-btn",onClick:()=>w(h),children:[(0,H.jsx)("i",{className:"sl-stop","aria-hidden":!0,children:h.value===s&&(0,H.jsx)(an,{size:14})}),h.icon,(0,H.jsx)("span",{children:h.label}),h.hint&&(0,H.jsx)("small",{children:h.hint})]},h.value))})})]})}function wo({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Type to search",rows:s=5}){let[u,c]=oe(n,a,l),[p,f]=(0,Te.useState)(!1),[d,b]=(0,Te.useState)(""),x=(0,Te.useMemo)(()=>t.find(y=>y.value===u),[t,u]),w=(0,Te.useRef)(null),h=()=>{f(!1),b("")},v=Td(t,d,y=>{c(y.value),h()},s,!1,p),S=kl({});return(0,H.jsxs)("div",{className:"sl-combo","data-open":p,onBlur:y=>{y.currentTarget.contains(y.relatedTarget)||h()},children:[(0,H.jsx)(Co,{innerRef:w,bad:!!S["aria-invalid"],before:p?(0,H.jsx)(br,{size:17}):x?.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:x?.label.slice(0,1).toUpperCase()??(0,H.jsx)(br,{size:15})}),after:p?v.count:(0,H.jsx)(Cd,{size:16}),children:(0,H.jsx)("input",{...S,"aria-label":e,role:"combobox","aria-expanded":p,"aria-controls":p?v.id:void 0,"aria-autocomplete":"list","aria-activedescendant":p?v.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:x?.label??r,value:p?d:x?.label??"",onClick:()=>f(!0),onChange:y=>{f(!0),b(y.target.value)},onKeyDown:y=>{y.nativeEvent.isComposing||(y.key==="Escape"&&p?(y.stopPropagation(),h()):!p&&y.key==="ArrowDown"?(y.preventDefault(),f(!0)):p&&v.onKey(y.key)&&y.preventDefault())}})}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:u}),(0,H.jsx)(yt,{flush:!0,open:p,onClose:h,anchor:w,children:v.render(e??"Options",u)})]})}function To({label:e,items:t,placeholder:n="Search or jump to",rows:a=8,autoFocus:l}){let[o,i]=(0,Te.useState)(""),r=(0,Te.useRef)(null);(0,Te.useEffect)(()=>{l&&r.current?.focus({preventScroll:!0})},[l]);let s=Td(t,o,u=>{i(""),u.onSelect()},a);return(0,H.jsxs)("div",{className:"sl-combo sl-command",children:[(0,H.jsx)(Co,{before:(0,H.jsx)(Qs,{size:19}),after:s.count,children:(0,H.jsx)("input",{ref:r,"data-autofocus":l||void 0,role:"combobox","aria-label":e,"aria-expanded":!0,"aria-controls":s.id,"aria-autocomplete":"list","aria-activedescendant":s.activeId,autoComplete:"off",spellCheck:!1,placeholder:n,value:o,onChange:u=>i(u.target.value),onKeyDown:u=>{u.nativeEvent.isComposing||(u.key==="Escape"&&o?(u.stopPropagation(),i("")):s.onKey(u.key)&&u.preventDefault())}})}),s.render(e),(0,H.jsxs)("div",{className:"sl-command-end",children:[(0,H.jsxs)("span",{children:[(0,H.jsx)("kbd",{children:"\u2191"}),(0,H.jsx)("kbd",{children:"\u2193"})," Move"]}),(0,H.jsxs)("button",{type:"button",disabled:!s.current||s.current.disabled,onClick:()=>s.onKey("Enter"),children:[(0,H.jsx)("span",{children:s.current?.label??"Run"}),(0,H.jsx)(xd,{size:15})]})]})]})}P();var Vt=U(Re(),1);var mt=U(Q(),1);function Dr({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s}){a>0||(a=1),n=Math.max(t,n);let[u,c]=oe(l,o??t,i),p=ke(u,t,n),[f,d]=(0,Vt.useState)(null),b=10,x=(n-t)/a,w=Math.max(...[t,n,a].map(M=>String(M).split(".")[1]?.length??0)),h=M=>+(t+ke(Math.round(M),0,x)*a).toFixed(w),v=(Math.round(-t/a)%10+10)%10,S=(0,Vt.useRef)(null),y=(0,Vt.useRef)(null),C=(0,Vt.useRef)([]),O=(0,Vt.useRef)(null),A=(M,k)=>{if(!S.current||!y.current)return;let V=S.current.clientWidth/2,I=Math.floor(M/10)-6;y.current.style.setProperty("--o",`${((V-M*b-.75)%10+10)%10}px`),y.current.style.transform=`scaleX(${1+Math.min(Math.abs(k)*.0012,.12)})`,C.current.forEach((me,ut)=>{if(!me)return;let Se=(I+ut)*10+v,Nn=Se>=0&&Se<=x;if(me.style.visibility=Nn?"":"hidden",Nn){let Je=String(h(Se));me.textContent!==Je&&(me.textContent=Je),me.style.transform=`translateX(${V+(Se-M)*b}px)`}})},R=zn((p-t)/a,A,230,27);te(()=>{O.current||R.to((p-t)/a)},[p,t,a,R]),(0,Vt.useEffect)(()=>{let M=new ResizeObserver(()=>A(R.get(),0));return M.observe(S.current),()=>M.disconnect()});let N=M=>{let k=h(M);R.to((k-t)/a),k!==p&&c(k)},T=M=>{s||M.button!==0||(M.currentTarget.setPointerCapture(M.pointerId),O.current={x:M.clientX,from:R.get(),px:M.clientX,t:M.timeStamp,v:0,moved:!1},R.tune(1500,76))},g=M=>{let k=O.current;if(!k)return;let V=Math.max(M.timeStamp-k.t,1);k.v=k.v*.6+.4*(k.px-M.clientX)/V*1e3/b,k.px=M.clientX,k.t=M.timeStamp,Math.abs(M.clientX-k.x)>3&&(k.moved=!0);let I=k.from+(k.x-M.clientX)/b;I<0&&(I*=.3),I>x&&(I=x+(I-x)*.3),R.to(I);let me=h(I);me!==p&&c(me)},D=M=>{let k=O.current;if(!k)return;O.current=null,R.tune(230,27);let V=M.currentTarget.getBoundingClientRect();k.moved?N(k.from+(k.x-k.px)/b+(M.timeStamp-k.t>80?0:k.v*.25)):N(k.from+(M.clientX-V.left-V.width/2)/b)},B=M=>{let k=Math.round((p-t)/a),V={ArrowRight:k+1,ArrowUp:k+1,ArrowLeft:k-1,ArrowDown:k-1,PageUp:k+10,PageDown:k-10,Home:0,End:x}[M.key];V!==void 0&&!s&&(M.preventDefault(),N(V))};return(0,mt.jsxs)("div",{className:"sl-num",style:{"--ch":Math.max(String(h(0)).length,String(h(x)).length)},children:[(0,mt.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:f??p,onChange:M=>{d(M.target.value);let k=+M.target.value;M.target.value!==""&&k>=t&&k<=n&&N((k-t)/a)},onBlur:()=>d(null)}),(0,mt.jsx)("div",{ref:S,className:"sl-tape",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":p,"aria-disabled":s,onPointerDown:T,onPointerMove:g,onPointerUp:D,onPointerCancel:()=>{O.current=null,R.tune(230,27),R.to((p-t)/a)},onKeyDown:B,children:(0,mt.jsx)("div",{ref:y,"aria-hidden":!0,children:Array.from({length:16},(M,k)=>(0,mt.jsx)("b",{ref:V=>{C.current[k]=V}},k))})})]})}function Ra({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s,unit:u="",typed:c=!0}){a>0||(a=1),n=Math.max(t,n);let[p,f]=oe(l,o??t,i),d=ke(p,t,n),[b,x]=(0,Vt.useState)(null),[w,h]=(0,Vt.useState)(!1),v=(0,Vt.useRef)(null),S=(0,Vt.useRef)(null),y=(0,Vt.useRef)(null),C=(0,Vt.useRef)(null),O=(0,Vt.useRef)(null),A=Math.max(...[t,n,a].map(k=>String(k).split(".")[1]?.length??0)),R=k=>ke(+(t+Math.round((k-t)/a)*a).toFixed(A),t,n),N=()=>{let k=v.current?.clientWidth??0,V=12+T.get()*(k-24),I=g.get();S.current&&(S.current.style.width=`${V}px`),y.current?.setAttribute("transform",`translate(${V} 0)`),C.current?.setAttribute("d",hn([{x:-12,y:10,w:24,h:24,r:12,k:26},...I>.03?[{x:-12-12*I,y:10-34*I,w:24+24*I,h:24+4*I,r:12,k:26}]:[]])),O.current&&(O.current.style.opacity=String(ke(I*2-1,0,1)),O.current.setAttribute("y",String(29-34*I)))},T=zn(n>t?ke((d-t)/(n-t),0,1):0,()=>D.current&&N(),700,52),g=zn(0,()=>D.current&&N(),420,30),D=(0,Vt.useRef)(!1);te(()=>{D.current=!0;let k=new ResizeObserver(N);return k.observe(v.current),N(),()=>k.disconnect()},[]),te(()=>T.to(n>t?ke((d-t)/(n-t),0,1):0),[d,t,n,T]),te(()=>g.to(w?1:0),[w,g]);let B=k=>{let V=v.current.getBoundingClientRect(),I=R(t+(k.clientX-V.left-12)/(V.width-24)*(n-t));I!==d&&f(I)},M=k=>{let V=Math.max(a,(n-t)/10),I={ArrowRight:d+a,ArrowUp:d+a,ArrowLeft:d-a,ArrowDown:d-a,PageUp:d+V,PageDown:d-V,Home:t,End:n}[k.key];I!==void 0&&!s&&(k.preventDefault(),f(R(I)),h(!0))};return(0,mt.jsxs)("div",{className:"sl-slide","data-typed":c||void 0,"data-disabled":s||void 0,children:[(0,mt.jsxs)("div",{ref:v,className:"sl-track",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":d,"aria-valuetext":u?`${d} ${u}`:void 0,"aria-disabled":s,onPointerDown:k=>{s||k.button!==0||(k.currentTarget.setPointerCapture(k.pointerId),h(!0),B(k))},onPointerMove:k=>{k.currentTarget.hasPointerCapture(k.pointerId)&&B(k)},onPointerUp:()=>h(!1),onPointerCancel:()=>h(!1),onKeyUp:()=>h(!1),onKeyDown:M,onBlur:()=>h(!1),children:[(0,mt.jsx)("i",{ref:S}),(0,mt.jsx)("svg",{"aria-hidden":"true",children:(0,mt.jsxs)("g",{ref:y,children:[(0,mt.jsx)("path",{ref:C}),(0,mt.jsx)("text",{ref:O,textAnchor:"middle",children:d})]})})]}),c&&(0,mt.jsxs)("span",{className:"sl-box sl-slide-n",children:[(0,mt.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:b??d,onChange:k=>{x(k.target.value);let V=+k.target.value;k.target.value!==""&&V>=t&&V<=n&&f(R(V))},onBlur:()=>x(null)}),u&&(0,mt.jsx)("small",{children:u})]})]})}function da({label:e,value:t,max:n=100}){let a=(0,Vt.useId)();return n=n>0?n:100,t!==void 0&&(t=ke(t,0,n)),(0,mt.jsxs)("div",{className:"sl-bar",children:[(0,mt.jsxs)("span",{className:"sl-count",style:{padding:0},children:[(0,mt.jsx)("span",{id:a,children:e}),t!==void 0&&(0,mt.jsxs)("span",{children:[Math.round(t/n*100),"%"]})]}),(0,mt.jsx)("div",{role:"progressbar","aria-labelledby":a,"aria-valuemin":0,"aria-valuemax":n,"aria-valuenow":t,children:(0,mt.jsx)("i",{"data-loop":t===void 0,style:t===void 0?void 0:{transform:`scaleX(${t/n})`}})})]})}P();var qe=U(Re(),1),YS=U(af(),1);var ue=U(Q(),1),QS=(0,qe.createContext)(null);function Eo({title:e,children:t,className:n}){let[a,l]=(0,qe.useState)(null),[o,i]=(0,qe.useState)([]),r=(0,qe.useCallback)(f=>i(d=>d.some(b=>b.id===f.id)?d.map(b=>b.id===f.id?f:b):[...d,f]),[]),s=(0,qe.useCallback)(f=>i(d=>d.filter(b=>b.id!==f)),[]),u=o.filter(f=>f.kind==="dialog"),c=u.length?void 0:o.at(-1),p=(0,qe.useMemo)(()=>({slot:a,stack:o,put:r,drop:s}),[a,o,r,s]);return(0,ue.jsx)(QS,{value:p,children:(0,ue.jsxs)("div",{className:ge("sl-stage",n),"data-beside":c?.kind==="sheet"?"end":c?.kind==="drawer"?"bottom":void 0,children:[(0,ue.jsx)("div",{className:"sl-stage-main",inert:u.length>0,children:t}),(0,ue.jsx)("div",{ref:l,style:{display:"contents"}}),u.map((f,d)=>{let b=d?u[d-1].title:e;return(0,ue.jsxs)("button",{type:"button",className:"sl-spine","data-at":d,style:{"--at":d,"--count":u.length,zIndex:`calc(var(--sl-z-modal) + ${d*2+1})`},onClick:()=>{for(let x of[...u].reverse().slice(0,u.length-d))x.close()},"aria-label":`Back to ${b}`,children:[(0,ue.jsx)(El,{size:16}),(0,ue.jsx)("span",{children:b})]},f.id)})]})})}function bh({kind:e,open:t,onOpenChange:n,title:a,children:l,actions:o,description:i,footer:r,returnFocusRef:s}){let u=(0,qe.use)(QS);if(!u)throw new Error(`Slat: put <${e[0].toUpperCase()+e.slice(1)}> inside a <Stage>.`);let{slot:c,stack:p,put:f,drop:d}=u,b=(0,qe.useId)(),[x,w]=(0,qe.useState)(t),h=(0,qe.useRef)(n);if(te(()=>{h.current=n}),te(()=>{t?(w(!0),f({id:b,kind:e,title:a,close:()=>h.current(!1)})):d(b)},[t,b,e,a,f,d]),te(()=>()=>d(b),[b,d]),!x||!c)return null;let v=p.filter(C=>C.kind==="dialog"),S=v.findIndex(C=>C.id===b),y=t&&v.length>0&&v.at(-1).id!==b;return(0,YS.createPortal)((0,ue.jsx)(kT,{id:b,kind:e,open:t,title:a,actions:o,description:i,footer:r,returnFocusRef:s,covered:y,depth:S,close:()=>h.current(!1),gone:()=>w(!1),children:l}),c)}function kT({id:e,kind:t,open:n,title:a,actions:l,description:o,footer:i,returnFocusRef:r,covered:s,depth:u,close:c,gone:p,children:f}){let d=(0,qe.useRef)(null),b=(0,qe.useRef)(null),x=(0,qe.useRef)(Math.max(u,0)),w=(0,qe.useRef)(null);u>=0&&(x.current=u);let[h,v]=(0,qe.useState)(!1),S=(0,qe.useRef)(null),y=(0,qe.useRef)(null),C=g=>{let D=d.current;if(!D)return;let B=t==="dialog"&&D.closest(".sl-stage")?.querySelector(`:scope > .sl-spine[data-at="${x.current}"]`);B&&(B.style.opacity=String(ke((.35-g)/.35,0,1)));let M=getComputedStyle(D).direction==="rtl"?-1:1,k=`calc(${g*100}% + ${g*56}px)`,V=`calc(${g*-100}% - ${g*56}px)`;if(t==="dialog"){let I=ke(1-g,0,1);w.current?.style.setProperty("--p",String(I)),D.style.opacity=String(I),D.style.transform=`translateX(${g*M*18}%) scale(${1-.055*g})`;return}D.style.transform=Math.abs(g)<5e-4?"none":t==="drawer"?`translateY(${k})`:`translateX(${M>0?k:V})`},O=zn(1,C,300,31,()=>{O.get()===1&&S.current===!1&&p()});te(()=>{if(n){d.current.contains(document.activeElement)||(b.current=document.activeElement),S.current=!0,O.to(0);let g=d.current;(g.querySelector("[data-autofocus]")??g).focus({preventScroll:!0})}else{S.current=!1,O.to(1),y.current=null;let g=d.current,D=r?.current??b.current;queueMicrotask(()=>{if(S.current||!(D instanceof HTMLElement)||!D.isConnected)return;let B=document.activeElement;(B===document.body||g?.contains(B)||B?.closest(".sl-spine"))&&D.focus({preventScroll:!0})})}},[n,O]),te(()=>C(O.get()),[u]);let A=g=>{g.key==="Escape"&&!g.defaultPrevented&&(g.stopPropagation(),c())},R=g=>t==="drawer"?g.clientY:g.clientX*(getComputedStyle(d.current).direction==="rtl"?-1:1),N=()=>t==="drawer"?d.current.offsetHeight:d.current.offsetWidth,T=g=>{let D=y.current;if(y.current=null,!D?.on)return;let B=g.timeStamp-D.t>80?0:D.v,M=O.get();O.kick(B/N()),M>.35||B>650?c():O.to(0)};return(0,ue.jsxs)(ue.Fragment,{children:[t==="dialog"&&(0,ue.jsx)("div",{ref:w,className:"sl-veil","aria-hidden":!0,style:{zIndex:`calc(var(--sl-z-modal) + ${x.current*2-1})`},onClick:n&&!s?c:void 0}),(0,ue.jsxs)("section",{ref:d,role:"dialog","aria-labelledby":e,"aria-describedby":o?e+"-description":void 0,"data-expanded":h||void 0,tabIndex:-1,inert:s||!n,className:"sl-panel","data-kind":t,"data-depth":t==="dialog"?x.current:void 0,onKeyDown:A,style:{"--at":t==="dialog"?x.current+1:0,zIndex:t==="dialog"?`calc(var(--sl-z-modal) + ${x.current*2})`:"var(--sl-z-side)",outline:0},children:[(0,ue.jsxs)("header",{onPointerDown:g=>{g.button!==0||!g.isPrimary||g.target.closest("button, a, input, select, textarea, .sl-panel-actions")||(g.currentTarget.setPointerCapture(g.pointerId),y.current={from:R(g),t:g.timeStamp,last:R(g),v:0,on:!1})},onPointerMove:g=>{let D=y.current;if(!D)return;let B=R(g),M=Math.max(g.timeStamp-D.t,1);if(D.v=D.v*.5+(B-D.last)/M*1e3*.5,D.last=B,D.t=g.timeStamp,!D.on&&Math.abs(B-D.from)<5)return;D.on=!0;let k=(B-D.from)/N();O.jump(k<0?k*.12:k)},onPointerUp:T,onPointerCancel:()=>{y.current=null,O.to(0)},children:[t!=="dialog"&&(0,ue.jsx)("i",{className:"sl-grab","aria-hidden":!0}),(0,ue.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-back","data-tone":"quiet","aria-label":"Back",onClick:c,children:(0,ue.jsx)(El,{})}),(0,ue.jsxs)("div",{className:"sl-panel-heading",children:[(0,ue.jsx)("h2",{id:e,children:a}),o&&(0,ue.jsx)("p",{id:e+"-description",children:o})]}),l&&(0,ue.jsx)("div",{className:"sl-panel-actions",children:l}),t==="drawer"&&(0,ue.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-expand","aria-label":h?"Collapse drawer":"Expand drawer","aria-controls":e+"-body",onClick:()=>v(!h),children:(0,ue.jsx)(Vn,{size:16})}),(0,ue.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-close","aria-label":"Close",onClick:c,children:(0,ue.jsx)(wn,{size:16})})]}),(0,ue.jsx)("div",{className:"sl-panel-body",id:e+"-body",children:f}),i&&(0,ue.jsx)("footer",{className:"sl-panel-footer",children:i})]})]})}var Br=e=>(0,ue.jsx)(bh,{...e,kind:"dialog"}),lu=e=>(0,ue.jsx)(bh,{...e,kind:"sheet"}),ou=e=>(0,ue.jsx)(bh,{...e,kind:"drawer"});function iu({label:e,groups:t,folded:n,defaultFolded:a=!1,onFoldedChange:l}){let[o,i]=oe(n,a,l),r=t.flatMap(s=>s.items).find(s=>s.current)?.href;return(0,ue.jsxs)("nav",{className:"sl-side","aria-label":e,"data-folded":o,children:[(0,ue.jsx)(ft,{one:!0,at:r}),(0,ue.jsx)("button",{type:"button",className:"sl-side-fold","aria-expanded":!o,"aria-label":o?"Widen sidebar":"Fold sidebar",onClick:()=>i(!o),children:(0,ue.jsx)("i",{"aria-hidden":!0,children:(0,ue.jsx)(nh,{size:20})})}),t.map((s,u)=>(0,ue.jsxs)("div",{children:[s.label&&(0,ue.jsx)("h3",{children:s.label}),s.items.map(c=>(0,ue.jsxs)("a",{href:c.href,"data-fuse":!!c.current,title:o?c.label:void 0,"aria-current":c.current?"page":void 0,"aria-label":o?c.label:void 0,onClick:c.onClick,children:[(0,ue.jsx)("i",{"aria-hidden":!0,children:c.icon??c.label.slice(0,1)}),(0,ue.jsx)("span",{children:c.label}),c.badge&&(0,ue.jsx)("small",{children:c.badge})]},c.href))]},u))]})}function ru({label:e,start:t,end:n,value:a,defaultValue:l=50,min:o=15,max:i=85,onValueChange:r}){let[s,u]=oe(a,l,r),c=(0,qe.useRef)(null);return(0,ue.jsxs)("div",{ref:c,className:"sl-split",style:{"--at":`${s}%`},children:[(0,ue.jsx)("div",{children:t}),(0,ue.jsx)("div",{role:"separator",tabIndex:0,"aria-label":e,"aria-orientation":"vertical","aria-valuemin":o,"aria-valuemax":i,"aria-valuenow":Math.round(s),onPointerDown:p=>p.currentTarget.setPointerCapture(p.pointerId),onPointerMove:p=>{if(!p.currentTarget.hasPointerCapture(p.pointerId))return;let f=c.current.getBoundingClientRect(),d=(p.clientX-f.left)/f.width*100;getComputedStyle(c.current).direction==="rtl"&&(d=100-d),u(ke(d,o,i))},onKeyDown:p=>{let f=getComputedStyle(p.currentTarget).direction==="rtl"?-2:2,d={ArrowLeft:-f,ArrowRight:f,Home:-100,End:100}[p.key];d&&(p.preventDefault(),u(ke(s+d,o,i)))}}),(0,ue.jsx)("div",{children:n})]})}function su(e,t){let n=(0,qe.useRef)(t);te(()=>{n.current=t}),(0,qe.useEffect)(()=>{let a=l=>{(l.metaKey||l.ctrlKey)&&l.key.toLowerCase()===e&&(l.preventDefault(),n.current())};return addEventListener("keydown",a),()=>removeEventListener("keydown",a)},[e])}P();var sn=U(Re(),1);var Z=U(Q(),1),ZS=(e,t)=>e&&parseFloat(getComputedStyle(e).borderTopLeftRadius)||t;function ii({tabs:e,value:t,defaultValue:n,onValueChange:a,label:l}){let[o,i]=oe(t,n??e[0]?.value??"",a),r=(0,sn.useId)(),s=e.some(y=>y.value===o)?o:e[0]?.value??"",u=(0,sn.useRef)(new Set);u.current.add(s);let c=(0,sn.useRef)(null),p=(0,sn.useRef)(null),f=(0,sn.useRef)(null),d=(0,sn.useRef)(null),b=(0,sn.useRef)(!1),x=()=>{let y=p.current,C=f.current;if(!y||!C||!d.current)return;let O=y.offsetHeight,A=Math.max(w.get()-y.scrollLeft,0),R=Math.min(w.get()+h.get()-y.scrollLeft,C.offsetWidth),N=y.querySelector("[aria-selected=true]");li(C),d.current.setAttribute("d",hn([{x:0,y:O,w:C.offsetWidth,h:C.offsetHeight,r:ZS(C,24),k:30},...R-A>20?[{x:A,y:0,w:R-A,h:O+30,r:ZS(N,18),k:30}]:[]]))},w=zn(0,()=>b.current&&x(),460,40),h=zn(0,()=>b.current&&x(),460,40),v=y=>{let C=p.current?.querySelector("[aria-selected=true]");if(!C){d.current?.removeAttribute("d");return}b.current=!0,y?(w.to(C.offsetLeft),h.to(C.offsetWidth)):(w.jump(C.offsetLeft),h.jump(C.offsetWidth)),x()},S=(0,sn.useRef)(!1);return te(()=>{v(S.current),S.current=!0},[s,e]),te(()=>{let y=new ResizeObserver(()=>v(!1));y.observe(p.current);for(let O of p.current.children)y.observe(O);let C=new ResizeObserver(x);return C.observe(f.current),()=>{y.disconnect(),C.disconnect()}},[e.length]),(0,Z.jsxs)("div",{ref:c,className:"sl-tabs",children:[(0,Z.jsx)("svg",{"aria-hidden":"true",children:(0,Z.jsx)("path",{ref:d})}),(0,Z.jsx)("div",{ref:p,role:"tablist","aria-label":l,onScroll:x,onKeyDown:y=>{if(!e.length)return;let C=getComputedStyle(y.currentTarget).direction==="rtl"?-1:1,O=e.findIndex(N=>N.value===s),A={ArrowRight:O+C,ArrowLeft:O-C,Home:0,End:e.length-1}[y.key];if(A===void 0)return;y.preventDefault();let R=(A+e.length)%e.length;i(e[R].value),p.current.children[R].focus()},children:e.map(y=>(0,Z.jsx)("button",{type:"button",role:"tab",id:r+y.value,"aria-selected":y.value===s,"aria-controls":r,tabIndex:y.value===s?0:-1,onClick:()=>i(y.value),children:y.label},y.value))}),(0,Z.jsx)("div",{ref:f,role:"tabpanel",id:r,"aria-labelledby":r+s,tabIndex:0,children:e.map(y=>(0,Z.jsx)("div",{hidden:y.value!==s,className:y.value===s?"sl-swap":void 0,children:u.current.has(y.value)&&y.content},y.value))})]})}function uu({label:e,children:t,itemWidth:n=320}){let a=(0,sn.useRef)(null),l=(0,sn.useRef)(null),[o,i]=(0,sn.useState)({start:!0,end:!1});te(()=>{let s=a.current,u=()=>{let p=s.scrollWidth,f=Math.abs(s.scrollLeft),d=p-s.clientWidth,b=f<1,x=f>=d-1;i(w=>w.start===b&&w.end===x?w:{start:b,end:x}),l.current&&p&&(l.current.style.width=s.clientWidth/p*100+"%",l.current.style.marginInlineStart=Math.min(d,f)/p*100+"%")};u();let c=new ResizeObserver(u);return c.observe(s),s.firstElementChild&&c.observe(s.firstElementChild),s.addEventListener("scroll",u),()=>{c.disconnect(),s.removeEventListener("scroll",u)}},[t.length,n]);let r=s=>{let u=a.current,c=u.firstElementChild;if(!c)return;let p=c.offsetWidth+parseFloat(getComputedStyle(u).columnGap);u.scrollBy({left:s*p*(getComputedStyle(u).direction==="rtl"?-1:1),behavior:Ht()?"instant":"smooth"})};return(0,Z.jsxs)("section",{"aria-label":e,style:{minWidth:0},children:[(0,Z.jsx)("div",{ref:a,className:"sl-rail",tabIndex:0,role:"group","aria-label":`${e}, scrollable`,style:{"--w":`${n}px`},children:t.map((s,u)=>(0,Z.jsx)("div",{children:s},u))}),(0,Z.jsxs)("div",{className:"sl-group sl-rail-nav",children:[(0,Z.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Previous",disabled:o.start,onClick:()=>r(-1),children:(0,Z.jsx)(El,{})}),(0,Z.jsx)("span",{"aria-hidden":"true",children:(0,Z.jsx)("i",{ref:l})}),(0,Z.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Next",disabled:o.end,onClick:()=>r(1),children:(0,Z.jsx)(pn,{})})]})]})}function cu({label:e,items:t}){let[n,a]=(0,sn.useState)(null);return(0,Z.jsx)("nav",{"aria-label":e,children:(0,Z.jsxs)("div",{className:"sl-nav",children:[(0,Z.jsx)(ft,{one:!0,at:n??"here"}),t.map(l=>l.links?(0,Z.jsx)(MT,{item:l,open:n===l.label,onOpen:o=>a(i=>o?l.label:i===l.label?null:i)},l.label):(0,Z.jsx)("a",{"data-fuse":n===null&&!!l.current,href:l.href,"aria-current":l.current?"page":void 0,children:l.label},l.label))]})})}function MT({item:e,open:t,onOpen:n}){let a=(0,sn.useRef)(null),l=(0,sn.useId)(),o=(0,Z.jsxs)(Z.Fragment,{children:[e.label,(0,Z.jsx)(Vn,{size:15,className:"sl-flip"})]});return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("button",{ref:a,type:"button","data-fuse":e.links.some(i=>i.current),"aria-expanded":t,"aria-controls":t?l:void 0,onClick:()=>n(!t),children:o}),(0,Z.jsx)(yt,{open:t,onClose:()=>n(!1),anchor:a,copy:(0,Z.jsx)("span",{className:"sl-nav-face",children:o}),id:l,role:"group",label:e.label,focus:!0,children:(0,Z.jsx)("div",{className:"sl-links",onKeyDown:$a,children:e.links.map(i=>(0,Z.jsxs)("a",{href:i.href,"aria-current":i.current?"page":void 0,onClick:()=>n(!1),children:[i.label,i.hint&&(0,Z.jsx)("small",{children:i.hint})]},i.label))})})]})}function du({items:e}){return(0,Z.jsx)("nav",{"aria-label":"Breadcrumb",children:(0,Z.jsx)("ol",{className:"sl-crumbs",children:e.map((t,n)=>(0,Z.jsx)("li",{children:n<e.length-1?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("a",{href:t.href,children:t.label}),(0,Z.jsx)(pn,{size:14})]}):(0,Z.jsx)("span",{"aria-current":"page",children:t.label})},n))})})}function zr({pages:e,page:t,defaultPage:n=1,onPageChange:a}){let[l,o]=oe(t,n,a);if(e<1)return null;let i=Math.min(e,Math.max(1,l));return(0,Z.jsx)("nav",{"aria-label":"Pages",children:(0,Z.jsxs)("div",{className:"sl-pages",children:[(0,Z.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page 1",title:"First page",disabled:i===1,onClick:()=>o(1),children:(0,Z.jsx)(eh,{})}),(0,Z.jsx)("button",{type:"button",className:"sl-page","aria-label":"Back a page",disabled:i<=1,onClick:()=>o(i-1),children:(0,Z.jsx)(El,{})}),(0,Z.jsxs)("label",{className:"sl-jump",title:"Drag to jump to a page",children:[(0,Z.jsx)("i",{style:{width:i/e*100+"%"}}),(0,Z.jsx)("span",{"aria-current":"page",children:i}),(0,Z.jsxs)("small",{children:["of ",e]}),(0,Z.jsx)("input",{type:"range","aria-label":"Page","aria-valuetext":i+" of "+e,min:1,max:e,value:i,onChange:r=>o(r.target.valueAsNumber)})]}),(0,Z.jsx)("button",{type:"button",className:"sl-page","aria-label":"Next page",disabled:i>=e,onClick:()=>o(i+1),children:(0,Z.jsx)(pn,{})}),(0,Z.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page "+e,title:"Last page",disabled:i===e,onClick:()=>o(e),children:(0,Z.jsx)(th,{})})]})})}P();var pt=U(Re(),1);var We=U(Q(),1),ri=e=>(0,We.jsx)("div",{className:"sl-scroll sl-sheet",tabIndex:0,role:"group","aria-label":e["aria-label"]??"Table",children:(0,We.jsx)("table",{...e,className:ge("sl-table",e.className)})}),vh=42;function nl({label:e,rows:t,columns:n,rowKey:a,detail:l,detailHeight:o=128,height:i=420,rowHeight:r,minWidth:s=640,selected:u,defaultSelected:c,onSelectedChange:p,selectable:f,compact:d,compactHeight:b=68,empty:x="Nothing here yet."}){let[w,h]=(0,pt.useState)(null),[v,S]=(0,pt.useState)(null),[y,C]=(0,pt.useState)(0),[O,A]=(0,pt.useState)(!1),[R,N]=(0,pt.useState)({top:0,h:600,w:1e3}),[T,g]=oe(u,c??new Set,p),[D,B]=(0,pt.useState)(48),M=!!d&&R.w<560,k=M?b:r??D,V=M?0:s,I=(0,pt.useRef)(null),me=(0,pt.useRef)(!1),ut=(0,pt.useRef)(0),Se=(0,pt.useMemo)(()=>{let _=w&&n.find(Y=>Y.key===w.key)?.sort;if(!_)return t;let se=w.down?-1:1;return t.map(Y=>[_(Y),Y]).sort(([Y],[ct])=>Y<ct?-se:Y>ct?se:0).map(([,Y])=>Y)},[t,w,n]),Nn=!!l,Je=(0,pt.useMemo)(()=>!Nn||v===null?-1:Se.findIndex(_=>a(_)===v),[Se,v,a,Nn]);(0,pt.useEffect)(()=>{let _=I.current,se=_.querySelector(".sl-grid-measure"),Y=new ResizeObserver(()=>{B(se.offsetHeight||48),N(ct=>({...ct,h:_.clientHeight,w:_.clientWidth}))});return Y.observe(se),Y.observe(_),()=>Y.disconnect()},[]),(0,pt.useEffect)(()=>{I.current&&(I.current.scrollTop=0),N(_=>_.top?{..._,top:0}:_),C(0),ut.current=0},[t,w]);let va=(0,pt.useRef)(k);te(()=>{let _=I.current,se=va.current;if(va.current=k,se===k||!_.scrollTop)return;let Y=Je<0?0:Math.min(o,Math.max(0,_.scrollTop-(Je+1)*se));_.scrollTop=(_.scrollTop-Y)/se*k+Y,N(ct=>({...ct,top:_.scrollTop}))},[k,Je,o]);let Ee=(0,pt.useRef)(!1);(0,pt.useEffect)(()=>{if(!Ee.current||Je<0)return;Ee.current=!1;let _=I.current,se=Je*k,Y=se+k+o+vh;se<_.scrollTop?_.scrollTop=se:Y>_.scrollTop+_.clientHeight&&(_.scrollTop=Math.min(se,Y-_.clientHeight))},[Je,k,o]);let At=_=>{Ee.current=_!==null,A(!0),S(_)};(0,pt.useEffect)(()=>{if(!O)return;let _=setTimeout(()=>A(!1),460);return()=>clearTimeout(_)},[O,v]);let Pt=Je>=0?o:0,nt=_=>_*k+(Je>=0&&_>Je?Pt:0),Un=_=>{let se=Math.floor(_/k);return Je>=0&&se>Je?Math.max(Je,Math.floor((_-Pt)/k)):se},F=Math.max(0,Un(R.top)-6),le=Math.min(Se.length,Un(R.top+R.h)+7);(0,pt.useEffect)(()=>{me.current&&(me.current=!1,I.current?.querySelector(`[data-i="${y}"]`)?.focus({preventScroll:!0}))});let Ue=_=>{let se=Math.max(0,Math.min(Se.length-1,_)),Y=I.current,ct=nt(se),Ut=vh;ct<Y.scrollTop?Y.scrollTop=ct:ct+k+Ut>Y.scrollTop+Y.clientHeight&&(Y.scrollTop=ct+k+Ut-Y.clientHeight),N(Ot=>({...Ot,top:Y.scrollTop})),me.current=!0,C(se)},_t=(_,se=!1)=>{let Y=new Set(T),ct=a(Se[_]),Ut=!Y.has(ct),[Ot,H1]=se&&ut.current<Se.length?[Math.min(ut.current,_),Math.max(ut.current,_)]:[_,_];for(let _d=Ot;_d<=H1;_d++){let cg=a(Se[_d]);Ut?Y.add(cg):Y.delete(cg)}ut.current=_,g(Y)},Tt=(_,se)=>{if(_.target!==_.currentTarget){_.key==="Escape"&&v!==null&&(_.stopPropagation(),C(se),me.current=!0,At(null));return}let Y=Math.max(1,Math.floor(R.h/k)-2),ct={ArrowDown:se+1,ArrowUp:se-1,PageDown:se+Y,PageUp:se-Y,Home:0,End:Se.length-1}[_.key];if(ct!==void 0)_.preventDefault(),Ue(ct);else if(_.key==="Enter"&&l){_.preventDefault();let Ut=a(Se[se]);At(v===Ut?null:Ut)}else _.key===" "&&f?(_.preventDefault(),_t(se,_.shiftKey)):_.key==="Escape"&&v!==null&&(_.stopPropagation(),At(null))},at=(f?M?"40px ":"52px ":"")+(M?"minmax(0, 1fr)":n.map(_=>_.width??"minmax(0, 1fr)").join(" "))+(l?M?" 32px":" 44px":""),ya=(0,pt.useMemo)(()=>{if(!f||!T.size||!Se.length)return{all:!1,some:!1};let _=0;for(let se of Se)T.has(a(se))&&_++;return{all:_===Se.length,some:_>0}},[Se,T,f,a]),vi=()=>{let _=new Set(T);for(let se of Se)ya.all?_.delete(a(se)):_.add(a(se));g(_)};return(0,We.jsxs)("div",{ref:I,className:"sl-grid",role:l?"treegrid":"grid","aria-label":e,"aria-rowcount":Se.length+1,"aria-multiselectable":f||void 0,tabIndex:-1,"data-slim":M||void 0,style:{height:i,"--sl-head-height":vh+"px","--cols":at,"--rh":`${k}px`,"--minw":`${V}px`,"--sl-detail-in":f?"70px":"20px",containerType:"inline-size"},onScroll:_=>{let se=Math.max(0,_.currentTarget.scrollTop);N(Y=>Math.floor(Y.top/k)===Math.floor(se/k)?Y:{...Y,top:se})},children:[(0,We.jsx)("i",{className:"sl-grid-measure","aria-hidden":!0}),(0,We.jsxs)("div",{className:"sl-grid-head sl-row",role:"row","aria-rowindex":1,children:[f&&(0,We.jsx)("span",{role:"columnheader","aria-label":"Select",children:(0,We.jsx)(on,{"aria-label":"Select all rows",checked:ya.all,disabled:!Se.length,indeterminate:ya.some&&!ya.all,onChange:vi})}),M?(0,We.jsx)("span",{role:"columnheader",children:e}):n.map(_=>{let se=w?.key===_.key;return(0,We.jsx)("span",{role:"columnheader","data-num":_.num,"aria-sort":se?w.down?"descending":"ascending":void 0,children:_.sort?(0,We.jsx)("button",{type:"button",onClick:()=>h(se?w.down?null:{key:_.key,down:!0}:{key:_.key,down:!1}),children:_.header}):_.header},_.key)}),l&&(0,We.jsx)("span",{role:"columnheader",children:(0,We.jsx)("span",{className:"sl-vh",children:"Details"})})]}),Se.length===0?(0,We.jsx)("div",{role:"row",children:(0,We.jsx)("div",{role:"gridcell",style:{padding:20},children:x})}):(0,We.jsx)("div",{role:"rowgroup","data-glide":O||void 0,className:"sl-grid-body",style:{height:Se.length*k+Pt},children:Se.slice(F,le).map((_,se)=>{let Y=F+se,ct=a(_),Ut=Y===Je;return(0,We.jsxs)("div",{"data-i":Y,role:"row","aria-rowindex":Y+2,"aria-selected":f?T.has(ct):void 0,"aria-expanded":l?Ut:void 0,"data-open":Ut,tabIndex:Y===y||y<F&&se===0||y>=le&&Y===le-1?0:-1,className:"sl-grid-row",style:{transform:`translateY(${nt(Y)}px)`,height:Ut?k+o:k},onKeyDown:Ot=>Tt(Ot,Y),onFocus:Ot=>{Ot.target===Ot.currentTarget&&C(Y)},onClick:Ot=>{!l||Ot.target.closest("button, a, input, label, select, textarea, .sl-grid-detail")||(C(Y),At(Ut?null:ct))},children:[(0,We.jsxs)("div",{className:"sl-row",role:"presentation",children:[f&&(0,We.jsx)("span",{role:"gridcell",children:(0,We.jsx)(on,{"aria-label":`Select row ${Y+1}`,tabIndex:-1,checked:T.has(ct),onChange:Ot=>_t(Y,Ot.nativeEvent.shiftKey)})}),M?(0,We.jsx)("span",{role:"gridcell",className:"sl-slim",children:d(_)}):n.map(Ot=>(0,We.jsx)("span",{role:"gridcell","data-num":Ot.num,children:Ot.cell(_)},Ot.key)),l&&(0,We.jsx)("span",{role:"gridcell",className:"sl-more",children:(0,We.jsx)(pn,{size:16,className:"sl-turn"})})]}),Ut&&(0,We.jsx)("div",{className:"sl-grid-detail",role:"gridcell",style:{height:o},children:l(_)})]},ct)})})]})}P();var rt=U(Re(),1);var W=U(Q(),1),Aa=864e5,ll=(e,t,n)=>new Date(0).setUTCFullYear(e,t,n),fu=e=>{let[t,n,a]=e.split("-").map(Number);return ll(t,n-1,a)},al=e=>new Date(e).toISOString().slice(0,10),RT=()=>{let e=new Date;return al(ll(e.getFullYear(),e.getMonth(),e.getDate()))};function WS({min:e="0001-01-01",max:t="9999-12-31",locale:n="en-GB",weekStart:a=1,focus:l,held:o,end:i,mark:r,onPick:s,onHover:u,many:c}){let[p,f]=(0,rt.useState)(""),d=F=>e&&F<e?e:t&&F>t?t:F,[b,x]=(0,rt.useState)(()=>d(l||"2026-01-01")),[w,h]=(0,rt.useState)("days"),[v,S]=(0,rt.useState)(0),y=(0,rt.useRef)(null),C=F=>{F==="years"&&S(Math.min(9988,Math.max(1,N-4))),A.current=!0,h(F)},O=(0,rt.useRef)(null),A=(0,rt.useRef)(!1);(0,rt.useEffect)(()=>{let F=RT();f(F),l||(O.current?.contains(document.activeElement)&&(A.current=!0),x(d(F)))},[]),(0,rt.useEffect)(()=>{let F=d(l||b);F!==b&&(O.current?.contains(document.activeElement)&&(A.current=!0),x(F))},[l,e,t]),te(()=>{A.current&&(A.current=!1,(w==="days"?O.current?.querySelector(`[data-d="${b}"]`):y.current?.querySelector("[aria-pressed=true]:not(:disabled)")??y.current?.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0}))},[b,w,v]);let R=new Date(fu(b)),N=R.getUTCFullYear(),T=R.getUTCMonth(),g=ll(N,T,1),D=g-(new Date(g).getUTCDay()-a+7)%7*Aa,B=F=>{let le=new Date(ll(N,T+F+1,0)).getUTCDate(),Ue=ll(N,T+F,Math.min(R.getUTCDate(),le));return al(Math.min(ll(9999,11,31),Math.max(ll(1,0,1),Ue)))},{monthTitle:M,monthLong:k,monthShort:V,weekday:I,shortDay:me,fullDate:ut}=(0,rt.useMemo)(()=>{let F=le=>new Intl.DateTimeFormat(n,{...le,timeZone:"UTC"}).format;return{monthLong:F({month:"long"}),monthShort:F({month:"short"}),monthTitle:F({month:"long",year:"numeric"}),weekday:F({weekday:"long"}),shortDay:F({weekday:"short"}),fullDate:F({dateStyle:"full"})}},[n]),Se=M(g),Nn=F=>{let le=fu(b),Ue=(R.getUTCDay()-a+7)%7,_t=getComputedStyle(F.currentTarget).direction==="rtl"?-1:1,Tt={Home:al(le-Ue*Aa),End:al(le+(6-Ue)*Aa),ArrowLeft:al(le-_t*Aa),ArrowRight:al(le+_t*Aa),ArrowUp:al(le-7*Aa),ArrowDown:al(le+7*Aa),PageUp:B(F.shiftKey?-12:-1),PageDown:B(F.shiftKey?12:1)}[F.key];if(Tt){F.preventDefault();let at=d(Tt.startsWith("+")?t:Tt);A.current=at!==b,x(at),u?.(at)}},Je=Number(e?.slice(0,4)??1),va=Number(t?.slice(0,4)??9999),Ee=F=>d(B(F)),At=F=>w==="years"?F<0?v<=Je:v+11>=va:w==="months"?F<0?N<=Je:N>=va:Ee(F).slice(0,7)===b.slice(0,7),Pt=F=>{w==="years"?S(Math.min(9988,Math.max(1,v+F*12))):x(Ee(w==="days"?F:12*F))},nt=w==="years",Un=nt?"12 years":w==="months"?"year":"month";return(0,W.jsxs)("div",{className:"sl-cal","data-escape-local":w!=="days"||void 0,onKeyDown:F=>{F.key==="Escape"&&w!=="days"&&(F.preventDefault(),F.stopPropagation(),C("days"))},children:[(0,W.jsxs)("header",{children:[(0,W.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose month, "+k(g),"aria-expanded":w==="months",onClick:()=>C(w==="months"?"days":"months"),children:[(0,W.jsx)("span",{children:k(g)}),(0,W.jsx)(Vn,{size:14})]}),(0,W.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose year, "+N,"aria-expanded":nt,onClick:()=>C(nt?"days":"years"),children:[N,(0,W.jsx)(Vn,{size:14})]}),(0,W.jsx)("span",{className:"sl-vh","aria-live":"polite",children:nt?v+"\u2013"+(v+11):Se}),(0,W.jsx)("button",{type:"button",className:"sl-step","aria-label":nt?"Previous 12 years":"Back a "+Un,disabled:At(-1),onClick:()=>Pt(-1),children:(0,W.jsx)(El,{})}),(0,W.jsx)("button",{type:"button",className:"sl-step","aria-label":"Next "+Un,disabled:At(1),onClick:()=>Pt(1),children:(0,W.jsx)(pn,{})})]}),w!=="days"?(0,W.jsx)("div",{className:"sl-periods",ref:y,role:"group","aria-label":nt?"Years":"Months",onKeyDown:F=>{let le=getComputedStyle(F.currentTarget).direction==="rtl"?-1:1,Ue={ArrowLeft:-le,ArrowRight:le,ArrowUp:-3,ArrowDown:3}[F.key];if(!Ue)return;F.preventDefault();let _t=Array.from(F.currentTarget.querySelectorAll("button"));_t[_t.indexOf(F.target)+Ue]?.focus()},children:Array.from({length:12},(F,le)=>{let Ue=nt?v+le:N,_t=nt?T:le,Tt=ll(Ue,_t,1),at=al(Tt).slice(0,7);return(0,W.jsx)("button",{type:"button","aria-pressed":nt?Ue===N:le===T,disabled:nt?Ue<Je||Ue>va:!!(e&&at<e.slice(0,7)||t&&at>t.slice(0,7)),"aria-label":nt?String(Ue):k(Tt),onClick:()=>{x(Ee((Ue-N)*12+_t-T)),C(nt?"months":"days")},children:nt?Ue:V(Tt)},le)})},w):(0,W.jsxs)("div",{ref:O,className:"sl-month",role:"grid","aria-multiselectable":c||void 0,"aria-label":Se,onKeyDown:Nn,onPointerLeave:()=>u?.(null),children:[(0,W.jsx)(ft,{at:`${g} ${r}`,one:!c,runs:c,radius:19,reach:38}),(0,W.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(F,le)=>(0,W.jsx)("span",{role:"columnheader","aria-label":I(D+le*Aa),children:me(D+le*Aa)},le))}),Array.from({length:6},(F,le)=>(0,W.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(Ue,_t)=>{let Tt=D+(le*7+_t)*Aa,at=al(Tt),ya=o(at);return(0,W.jsx)("div",{role:"gridcell","aria-selected":ya,"data-end":i?.(at)||void 0,"data-fuse":ya,children:(0,W.jsx)("button",{type:"button","data-d":at,"data-out":new Date(Tt).getUTCMonth()!==T,tabIndex:at===b?0:-1,disabled:Tt<ll(1,0,1)||Tt>ll(9999,11,31)||at<e||at>t,"aria-current":at===p?"date":void 0,"aria-label":ut(Tt),onPointerEnter:vi=>!vi.currentTarget.disabled&&u?.(at),onClick:()=>s(at),children:new Date(Tt).getUTCDate()})},at)})},le))]},g)]})}function si({value:e,defaultValue:t="",onValueChange:n,...a}){let[l,o]=oe(e,t,n);return(0,W.jsx)(WS,{...a,focus:l,mark:l,held:i=>i===l,onPick:o})}function Al({value:e,defaultValue:t={from:"",to:""},onValueChange:n,fold:a,label:l="Dates",...o}){let[i,r]=oe(e,t,n),[s,u]=(0,rt.useState)(!1),c=(0,rt.useId)(),p=(0,rt.useRef)(null),[f,d]=(0,rt.useState)(null),[b,x]=(0,rt.useState)(null),w=()=>{u(!1),d(null),x(null)},h=f??i.from,v=f?b??f:i.to,[S,y]=h<=v?[h,v]:[v,h],C=S&&y?Math.round((fu(y)-fu(S))/Aa)+1:0,O=T=>new Intl.DateTimeFormat(o.locale??"en-GB",{day:"numeric",month:"short",timeZone:"UTC"}).format(fu(T)),A=f?`${O(f)}, now pick the last day`:C?`${O(S)} to ${O(y)}`:a?"Pick two days":"Pick the first day",R=(0,W.jsx)(WS,{...o,many:!0,focus:f??i.from,mark:`${S} ${y}`,held:T=>!!S&&T>=S&&T<=y,end:T=>T===S||T===y,onHover:T=>f&&x(T),onPick:T=>{if(f){let[g,D]=T<f?[T,f]:[f,T];d(null),x(null),r({from:g,to:D}),a&&u(!1)}else d(T)}}),N=C>0&&!f&&(0,W.jsxs)("small",{children:[C," ",C===1?"day":"days"]});return a?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)("button",{ref:p,type:"button",className:"sl-box sl-picker","data-open":s,"aria-expanded":s,"aria-controls":s?c:void 0,onClick:()=>s?w():u(!0),children:[(0,W.jsxs)("b",{className:"sl-vh",children:[l,": "]}),(0,W.jsx)("span",{"data-empty":!C||void 0,children:A}),N,(0,W.jsx)(Sr,{})]}),(0,W.jsx)(yt,{flush:!0,open:s,onClose:w,anchor:p,id:c,focus:!0,role:"dialog",label:l,children:(0,W.jsx)("div",{className:"sl-cal-pop",children:R})})]}):(0,W.jsxs)("div",{className:"sl-range",children:[R,(0,W.jsxs)("p",{role:"status",children:[(0,W.jsx)("span",{children:A}),N]})]})}function e1({type:e,value:t,defaultValue:n="",onValueChange:a,label:l,children:o,...i}){let[r,s]=oe(t,n,a),[u,c]=(0,rt.useState)(!1),p=(0,rt.useRef)(null),f=(0,rt.useId)(),d=()=>c(!1),b=e==="date",x=b?"Calendar":"Choose time";return(0,W.jsxs)("div",{className:"sl-combo sl-temporal","data-open":u,children:[(0,W.jsx)(Ce,{...i,type:e,innerRef:p,value:r,"aria-label":l,onChange:w=>s(w.target.value),onKeyDown:w=>{w.altKey&&w.key==="ArrowDown"&&(w.preventDefault(),c(!0))},onClick:w=>w.preventDefault(),after:(0,W.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet",disabled:i.disabled,"aria-label":x,"aria-haspopup":"dialog","aria-controls":u?f:void 0,"aria-expanded":u,onClick:()=>c(!u),children:b?(0,W.jsx)(Sr,{}):(0,W.jsx)(uh,{})})}),(0,W.jsx)(yt,{flush:!0,open:u&&!i.disabled,onClose:d,anchor:p,id:f,focus:!0,role:"dialog",label:l??x,children:o(r,s,d)})]})}function Hr({locale:e,weekStart:t,...n}){return(0,W.jsx)(e1,{...n,type:"date",children:(a,l,o)=>(0,W.jsx)("div",{className:"sl-cal-pop",children:(0,W.jsx)(si,{locale:e,weekStart:t,min:n.min,max:n.max,value:a,onValueChange:i=>{l(i),o()}})})})}var yh=e=>String(e).padStart(2,"0");function $S({label:e,count:t,value:n,disabled:a,onSelect:l}){let o=(0,rt.useRef)(null);return te(()=>{let i=o.current,r=()=>{let u=i.querySelector("[aria-checked=true]");u&&i.clientHeight&&(i.scrollTop=u.offsetTop-(i.clientHeight-u.offsetHeight)/2)};r();let s=new ResizeObserver(r);return s.observe(i),()=>s.disconnect()},[n]),(0,W.jsxs)("div",{className:"sl-time-column",children:[(0,W.jsx)("strong",{children:e}),(0,W.jsx)("div",{ref:o,role:"radiogroup","aria-label":e,className:"sl-time-rail",onKeyDown:i=>{let r={ArrowUp:-1,ArrowDown:1,Home:-1,End:1}[i.key];if(!r)return;i.preventDefault();let s=i.key==="Home"?0:i.key==="End"?t-1:n+r;for(;s>=0&&s<t&&a(s);)s+=r;s>=0&&s<t&&(l(s),i.currentTarget.children[s]?.focus({preventScroll:!0}))},children:Array.from({length:t},(i,r)=>(0,W.jsx)("button",{type:"button",role:"radio","aria-checked":r===n,tabIndex:r===n?0:-1,"data-autofocus":r===n||void 0,disabled:a(r),onClick:()=>l(r),children:yh(r)},r))})]})}function AT({value:e,min:t="00:00",max:n="23:59",set:a,close:l}){let o=p=>t<=n?p>=t&&p<=n:p>=t||p<=n,i=e&&o(e)?e:t,r=Number(i.slice(0,2)),s=Number(i.slice(3,5)),u=(p,f)=>yh(p)+":"+yh(f),c=p=>p===Number(t.slice(0,2))?t:u(p,0);return(0,W.jsxs)("div",{className:"sl-clock",onKeyDown:p=>{p.key==="Enter"&&p.target.matches("[role=radio]")&&(p.preventDefault(),l())},children:[(0,W.jsx)($S,{label:"Hours",count:24,value:r,disabled:p=>!o(c(p)),onSelect:p=>a(o(u(p,s))?u(p,s):c(p))}),(0,W.jsx)($S,{label:"Minutes",count:60,value:s,disabled:p=>!o(u(r,p)),onSelect:p=>a(u(r,p))}),(0,W.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:()=>{i!==e&&a(i),l()},children:["Done \xB7 ",i]})]})}function No(e){return(0,W.jsx)(e1,{...e,type:"time",children:(t,n,a)=>(0,W.jsx)(AT,{value:t,set:n,close:a,min:e.min,max:e.max})})}P();var fa=U(Re(),1);var ae=U(Q(),1),Ol=({title:e,tone:t="plain",action:n,children:a})=>(0,ae.jsxs)("div",{className:"sl-alert","data-tone":t,role:t==="warn"?"alert":"note",children:[(0,ae.jsx)("span",{className:"sl-signal","aria-hidden":!0,children:t==="warn"?(0,ae.jsx)(Nl,{size:21}):(0,ae.jsx)(Cr,{size:21})}),(0,ae.jsxs)("div",{children:[(0,ae.jsx)("strong",{children:e}),a]}),n&&(0,ae.jsx)("div",{className:"sl-alert-action",children:n})]}),mu=({ratio:e=16/9,...t})=>(0,ae.jsx)("div",{...t,style:{aspectRatio:e,overflow:"clip",...t.style}});function $n({name:e,src:t}){let[n,a]=(0,fa.useState)(),l=e.trim().split(/\s+/).map(o=>o[0]).slice(0,2).join("");return(0,ae.jsx)("span",{className:"sl-avatar",role:"img","aria-label":e,children:t&&n!==t?(0,ae.jsx)("img",{src:t,alt:"",onError:()=>a(t)}):(0,ae.jsx)("span",{"aria-hidden":!0,children:l})})}var un=({tone:e="plain",color:t,dot:n=!t,...a})=>(0,ae.jsxs)("span",{...a,"data-tone":t?void 0:e,"data-color":t,className:ge("sl-badge",a.className),children:[n&&(0,ae.jsx)("i",{"aria-hidden":!0}),a.children]}),ui=({title:e,children:t,...n})=>(0,ae.jsxs)("section",{...n,className:ge("sl-card",n.className),children:[e&&(0,ae.jsx)("h3",{children:e}),t]}),Oa=({title:e,children:t})=>(0,ae.jsxs)("div",{className:"sl-empty",children:[(0,ae.jsx)("strong",{children:e}),t]}),ma=({before:e,title:t,hint:n,after:a})=>(0,ae.jsxs)("div",{className:"sl-item",children:[e,(0,ae.jsxs)("div",{children:[t,n&&(0,ae.jsx)("small",{children:n})]}),a]}),Vr=e=>(0,ae.jsx)("kbd",{...e,className:ge("sl-kbd",e.className)}),pu=({orientation:e="horizontal"})=>e==="horizontal"?(0,ae.jsx)("hr",{className:"sl-sep"}):(0,ae.jsx)("div",{role:"separator","aria-orientation":"vertical",className:"sl-sep"}),ci=({width:e="100%",height:t})=>(0,ae.jsx)("span",{className:"sl-skel","aria-hidden":!0,style:{width:e,height:t}}),hu=({label:e="Loading"})=>(0,ae.jsxs)("span",{className:"sl-spin",role:"status","aria-label":e,children:[(0,ae.jsx)("i",{}),(0,ae.jsx)("i",{}),(0,ae.jsx)("i",{})]}),gu=({label:e,...t})=>(0,ae.jsx)("div",{...t,tabIndex:0,role:"group","aria-label":e,className:ge("sl-scroll",t.className)}),Lr=e=>(0,ae.jsx)("div",{...e,className:ge("sl-prose",e.className)}),t1=(0,fa.createContext)("ltr"),OT=()=>(0,fa.use)(t1),bu=({dir:e,children:t})=>(0,ae.jsx)(t1,{value:e,children:(0,ae.jsx)("div",{dir:e,children:t})});function st({code:e,title:t}){let[n,a]=(0,fa.useState)("");return(0,fa.useEffect)(()=>{if(!n)return;let l=setTimeout(()=>a(""),2e3);return()=>clearTimeout(l)},[n]),(0,ae.jsxs)("div",{className:"sl-code",children:[(0,ae.jsxs)("header",{children:[(0,ae.jsx)("span",{children:t}),(0,ae.jsxs)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":n||"Copy",onClick:()=>{Promise.resolve().then(()=>navigator.clipboard.writeText(e)).then(()=>a("Copied"),()=>a("Select it to copy"))},children:[n==="Copied"?(0,ae.jsx)(an,{size:16,className:"sl-draw"}):(0,ae.jsx)(ai,{size:16}),(0,ae.jsx)("span",{className:"sl-vh",role:"status",children:n})]})]}),(0,ae.jsx)("pre",{tabIndex:0,"aria-label":t??"Code",children:e})]})}function DT({share:e}){let t=(0,fa.useRef)(null),n=zn(0,a=>{t.current&&(t.current.style.clipPath=`inset(${100-Math.max(a,0)}% 0 0 0 round 7px)`)},260,26);return te(()=>n.to(e*100),[e,n]),(0,ae.jsx)("i",{ref:t})}function di({title:e,data:t,format:n=String,height:a=140}){let[l,o]=(0,fa.useState)(null),i=t.reduce((u,c)=>Math.max(u,c.value),0),r=l===null?null:t[l],s=t.length<=7?t:t.filter((u,c)=>c===0||c===t.length-1);return(0,ae.jsxs)("figure",{className:"sl-chart",style:{"--ht":`${a}px`},children:[(0,ae.jsxs)("figcaption",{children:[(0,ae.jsx)("strong",{children:e}),(0,ae.jsx)("span",{"aria-live":"polite",children:r?`${r.label}: ${n(r.value)}`:t.length?`Highest: ${n(i)}`:"No data"})]}),(0,ae.jsx)("div",{"data-hot":!!r||void 0,onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||o(null)},onPointerLeave:u=>{let c=Array.from(u.currentTarget.children).indexOf(document.activeElement);o(c<0?null:c)},onKeyDown:u=>{let c={ArrowRight:1,ArrowLeft:-1}[u.key];if(c){u.preventDefault();let p=Array.from(u.currentTarget.children).indexOf(u.target),f=getComputedStyle(u.currentTarget).direction==="rtl"?-c:c;u.currentTarget.children[p+f]?.focus({preventScroll:!0})}},children:t.map((u,c)=>(0,ae.jsx)("button",{type:"button",tabIndex:c===(r?l:0)?0:-1,"data-at":c===l||void 0,"aria-label":`${u.label}: ${n(u.value)}`,onPointerMove:p=>{p.pointerType!=="touch"&&(p.movementX||p.movementY)&&o(c)},onFocus:()=>o(c),onClick:()=>o(c),children:(0,ae.jsx)(DT,{share:i?Math.max(0,u.value)/i:0})},c))}),(0,ae.jsx)("footer",{"aria-hidden":!0,"data-ends":s!==t||void 0,children:s.map((u,c)=>(0,ae.jsx)("span",{children:u.label},c))})]})}P();var Da=U(Re(),1);var de=U(Q(),1),Pr=({children:e})=>(0,de.jsx)("div",{className:"sl-bubble",children:e}),ol=({from:e,side:t="start",time:n,children:a})=>(0,de.jsxs)("article",{className:"sl-msg","data-side":t,"aria-label":`${e}${n?`, ${n}`:""}`,children:[(0,de.jsx)($n,{name:e}),(0,de.jsxs)("div",{children:[(0,de.jsx)(Pr,{children:a}),n&&(0,de.jsx)("small",{children:n})]})]}),vu=({children:e})=>(0,de.jsx)("div",{className:"sl-marker",children:e});function _r({name:e,size:t,progress:n,onRemove:a}){n!==void 0&&(n=Math.max(0,Math.min(n,100)));let l=n!==void 0&&n<100;return(0,de.jsxs)("div",{className:"sl-attach",children:[(0,de.jsx)("b",{"aria-hidden":!0,children:(0,de.jsx)(ka,{})}),(0,de.jsxs)("span",{title:e,children:[(0,de.jsx)("span",{children:e}),(0,de.jsx)("small",{children:l?`Uploading, ${n}%`:t})]}),a&&(0,de.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":`Remove ${e}`,onClick:a,children:(0,de.jsx)(wn,{size:16})}),l&&(0,de.jsx)("i",{style:{transform:`scaleX(${n/100})`,width:"100%"}})]})}function yu({label:e,count:t,children:n}){let a=(0,Da.useRef)(null),l=(0,Da.useRef)(!0),o=(0,Da.useRef)(t),[i,r]=(0,Da.useState)(0),s=()=>{let u=a.current;u.scrollTop=u.scrollHeight,l.current=!0,o.current=t,r(0)};return(0,Da.useEffect)(()=>{l.current?s():r(Math.max(0,t-o.current))},[t]),(0,de.jsxs)("div",{className:"sl-chat",children:[(0,de.jsx)("div",{ref:a,role:"log","aria-label":e,tabIndex:0,onScroll:u=>{let c=u.currentTarget;l.current=c.scrollHeight-c.scrollTop-c.clientHeight<40,l.current&&(o.current=t,r(0))},children:n}),i>0&&(0,de.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:s,children:[(0,de.jsx)(rh,{size:16}),i," new"]})]})}function fi({questions:e,value:t,defaultValue:n={},onValueChange:a,onDone:l}){let[o,i]=oe(t,n,a),[r,s]=(0,Da.useState)(0),[u,c]=(0,Da.useState)(),p=e[r],f=p&&(u??o[p.id]??p.options.find(b=>!b.disabled)?.value),d=b=>{c(void 0),s(b)};return(0,de.jsx)("div",{className:"sl-quest",children:e.map((b,x)=>x===r?(0,de.jsxs)("section",{"aria-label":`Question ${x+1} of ${e.length}`,children:[(0,de.jsx)("strong",{children:b.ask}),(0,de.jsx)(gn,{fill:!0,label:b.ask,options:b.options,value:f,onValueChange:c}),(0,de.jsx)("div",{children:(0,de.jsx)("button",{type:"button",className:"sl-btn","data-tone":"act",disabled:!p?.options.some(w=>!w.disabled&&w.value===f),onClick:()=>{let w={...o,[b.id]:f};i(w);let h=e.findIndex(v=>!(v.id in w));d(h<0?e.length:h),h<0&&l?.(w)},children:x===e.length-1?"Finish":"Next"})})]},b.id):o[b.id]!==void 0?(0,de.jsxs)("button",{type:"button","aria-label":`${b.ask} ${b.options.find(w=>w.value===o[b.id])?.label}. Change`,onClick:()=>d(x),children:[(0,de.jsx)("span",{children:b.ask}),(0,de.jsx)("b",{children:b.options.find(w=>w.value===o[b.id])?.label}),(0,de.jsx)(pn,{size:16})]},b.id):null)})}function Dl({label:e,steps:t,total:n,format:a=l=>l>=1e3?`${(l/1e3).toFixed(1)} s`:`${l} ms`}){let l=Math.max(1,n??t.reduce((o,i)=>Math.max(o,i.start+i.ms),0));return(0,de.jsx)("ol",{className:"sl-trace","aria-label":e,children:t.map(o=>(0,de.jsx)(BT,{s:o,end:l,format:a},o.id))})}function BT({s:e,end:t,format:n}){let[a,l]=(0,Da.useState)(!1),o={className:"sl-trace-row","data-tone":e.tone,style:{"--w":`${Math.max(e.ms/t*100,1)}%`,"--l":`${e.start/t*100}%`}},i=!!(e.steps||e.detail),r=(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)("span",{children:[i&&(0,de.jsx)(pn,{size:14,className:"sl-turn"}),e.label,e.tone==="warn"&&" (failed)"]}),(0,de.jsx)("i",{"aria-hidden":!0}),(0,de.jsx)("span",{children:n(e.ms)})]});return(0,de.jsxs)("li",{children:[i?(0,de.jsx)("button",{type:"button",...o,"aria-expanded":a,onClick:()=>l(!a),children:r}):(0,de.jsx)("div",{...o,children:r}),i&&(0,de.jsxs)(Ln,{open:a,children:[e.detail,e.steps&&(0,de.jsx)(Dl,{label:e.label,steps:e.steps,total:t,format:n})]})]})}P();var St=U(Re(),1);var Me=U(Q(),1),mi=[],n1=[],Sh=new Set,Ed=e=>{mi=e,Sh.forEach(t=>t())},a1=0;function Nd(e,t={}){Ed([{id:++a1,text:e,at:Date.now(),...t},...mi].slice(0,100))}var zT=Nd;function xh(e,t){let n=++a1;Ed([{id:n,text:t.busy,at:Date.now(),busy:!0},...mi].slice(0,100));let a=(l,o)=>Ed(mi.map(i=>i.id===n?{id:n,text:l,at:Date.now(),tone:o}:i));return e.then(l=>a(typeof t.done=="function"?t.done(l):t.done),l=>a(typeof t.failed=="function"?t.failed(l):t.failed??"That did not work.","warn")),e}function l1(e){return Sh.add(e),()=>{Sh.delete(e)}}function Ch(e){e.undo?.(),Ed(mi.map(t=>t.id===e.id?{...t,undo:void 0,text:e.text+" Undone."}:t))}function HT({idle:e="Nothing new."}){let t=(0,St.useSyncExternalStore)(l1,()=>mi,()=>n1),[n,a]=(0,St.useState)(!1),l=(0,St.useId)(),o=t[0];return(0,Me.jsxs)("section",{className:!o&&e===null?"sl-vh":"sl-ledger","aria-label":"Activity",children:[(0,Me.jsxs)("div",{children:[o&&(o.busy?(0,Me.jsx)("i",{className:"sl-ring","aria-hidden":!0}):o.tone==="warn"?(0,Me.jsx)(Nl,{size:16}):o.tone?(0,Me.jsx)(Cr,{size:16}):(0,Me.jsx)(an,{size:16,className:"sl-draw"},o.id)),(0,Me.jsx)("p",{role:"status","data-tone":o?.tone,children:(0,Me.jsx)("span",{className:o&&"sl-swap",children:o?.text??e},o?.id)}),o?.undo&&(0,Me.jsx)("button",{type:"button",onClick:()=>Ch(o),children:"Undo"}),t.length>1&&(0,Me.jsx)("button",{type:"button","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:n?"Fold":`${t.length-1} earlier`})]}),(0,Me.jsx)(Ln,{open:n&&t.length>1,id:l,children:(0,Me.jsx)("ol",{children:t.slice(1).map(i=>(0,Me.jsxs)("li",{children:[(0,Me.jsx)("time",{children:new Date(i.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}),(0,Me.jsx)("span",{"data-tone":i.tone,children:i.text}),i.undo&&(0,Me.jsx)("button",{type:"button",onClick:()=>Ch(i),children:"Undo"})]},i.id))})})]})}function wh({position:e="bottom-right",duration:t=4500}={}){let n=(0,St.useSyncExternalStore)(l1,()=>mi,()=>n1),a=(0,St.useRef)(null),[l]=(0,St.useState)(()=>Date.now()),[o,i]=(0,St.useState)(()=>new Set),[r,s]=(0,St.useState)(!1),[u,c]=(0,St.useState)(!1),p=n.filter(b=>(b.busy||b.at>=l)&&!o.has(b.id)).slice(0,3),f=p[0],d=p.length>0;return te(()=>{let b=a.current;if(!b?.showPopover)return;let x=()=>{b.matches(":popover-open")&&b.hidePopover(),b.showPopover()};if(!d){b.matches(":popover-open")&&b.hidePopover(),s(!1);return}x();let w=()=>c(!!document.querySelector("dialog:modal")),h=v=>{v.target instanceof HTMLDialogElement&&(v.target.open&&x(),w())};return w(),document.addEventListener("toggle",h,!0),()=>document.removeEventListener("toggle",h,!0)},[d,f?.id]),(0,St.useEffect)(()=>{let b=()=>s(document.hidden);return document.addEventListener("visibilitychange",b),()=>document.removeEventListener("visibilitychange",b)},[]),(0,Me.jsxs)(Me.Fragment,{children:[(0,Me.jsx)("div",{className:"sl-vh",role:"status",children:f&&f.tone!=="warn"?[f.text,f.detail].filter(Boolean).join(" "):""}),(0,Me.jsx)("div",{className:"sl-vh",role:"alert",children:f?.tone==="warn"?[f.text,f.detail].filter(Boolean).join(" "):""}),(0,Me.jsx)("aside",{ref:a,popover:"manual",className:"sl-toaster","data-position":e,"aria-label":"Notifications",onPointerEnter:b=>b.pointerType==="mouse"&&s(!0),onPointerLeave:()=>s(!1),onFocus:()=>s(!0),onBlur:b=>!b.currentTarget.contains(b.relatedTarget)&&s(!1),children:p.map(b=>(0,Me.jsx)(VT,{report:b,held:r||u&&!!(b.undo||b.action),duration:t,gone:()=>i(x=>new Set([...x].slice(-99)).add(b.id))},b.id))})]})}function VT({report:e,held:t,duration:n,gone:a}){let l=(0,St.useRef)(null),[o,i]=(0,St.useState)(!1),r=(0,St.useRef)(n),s=(0,St.useRef)(null),u=(0,St.useRef)(a);te(()=>{u.current=a}),te(()=>{r.current=n},[e.at,n]),(0,St.useEffect)(()=>{if(t||e.busy||o)return;let d=Date.now(),b=setTimeout(()=>i(!0),Math.max(r.current,0));return()=>{clearTimeout(b),r.current=Math.max(r.current-(Date.now()-d),1200)}},[t,e.busy,e.at,n,o]),(0,St.useEffect)(()=>{if(!o)return;let d=setTimeout(()=>u.current(),Ht()?0:150);return()=>clearTimeout(d)},[o]);let c=d=>{l.current.style.transform=d?`translateX(${d}px)`:"",l.current.style.opacity=d?String(Math.max(1-Math.abs(d)/240,0)):""},p=d=>{if(s.current===null)return;let b=d.type==="pointercancel"?0:d.clientX-s.current;if(s.current=null,l.current.dataset.away="",Math.abs(b)<72)return c(0);c(Math.sign(b)*260),setTimeout(()=>u.current(),Ht()?0:160)},f=e.undo?{label:"Undo",run:()=>Ch(e)}:e.action;return(0,Me.jsxs)("div",{ref:l,className:"sl-toast","data-tone":e.tone,"data-leaving":o||void 0,onPointerDown:d=>{d.button||d.target.closest("button")||(s.current=d.clientX,delete l.current.dataset.away,d.currentTarget.setPointerCapture(d.pointerId))},onPointerMove:d=>s.current!==null&&c(d.clientX-s.current),onPointerUp:p,onPointerCancel:p,children:[e.busy?(0,Me.jsx)("i",{className:"sl-ring","aria-hidden":!0}):e.tone==="warn"?(0,Me.jsx)(Nl,{}):e.tone?(0,Me.jsx)(Cr,{}):(0,Me.jsx)(an,{className:"sl-draw"}),(0,Me.jsxs)("div",{children:[e.text,e.detail&&(0,Me.jsx)("small",{children:e.detail})]}),f&&!e.busy&&(0,Me.jsx)("button",{type:"button",onClick:()=>{i(!0),f.run()},children:f.label}),!e.busy&&(0,Me.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:()=>i(!0),children:(0,Me.jsx)(wn,{size:15})})]})}P();var Be=U(Re(),1);var he=U(Q(),1),o1=(0,Be.createContext)(null);function Bl({children:e,submit:t,onSubmit:n,ready:a="Everything is in place",label:l,columns:o=2}){let[i,r]=(0,Be.useState)([]),[s,u]=(0,Be.useState)(!1),c=(0,Be.useRef)(null);te(()=>{let R=null;for(let N of c.current?.querySelectorAll("[data-grid]")??[]){R=null;for(let T of[...N.children].filter(g=>g.classList.contains("sl-cell")))T.removeAttribute("data-alone"),T.hasAttribute("data-wide")?(R?.setAttribute("data-alone",""),R=null):R=R?null:T;R?.setAttribute("data-alone","")}});let p=(0,Be.useRef)(null),f=(0,Be.useCallback)(R=>r(N=>{let T=N.findIndex(D=>D.id===R.id);if(T<0)return[...N,R];let g=[...N];return g[T]=R,g}),[]),d=(0,Be.useCallback)(R=>r(N=>N.filter(T=>T.id!==R)),[]),b=(0,Be.useRef)(!1),x=(0,Be.useRef)(new Set);(0,Be.useEffect)(()=>{let R=()=>{b.current=!0},N=()=>{b.current=!1;for(let T of x.current)setTimeout(T);x.current.clear()};return addEventListener("pointerdown",R,!0),addEventListener("pointerup",N,!0),addEventListener("pointercancel",N,!0),()=>{removeEventListener("pointerdown",R,!0),removeEventListener("pointerup",N,!0),removeEventListener("pointercancel",N,!0)}},[]);let w=(0,Be.useCallback)(R=>{b.current?x.current.add(R):R()},[]),h=(0,Be.useMemo)(()=>({put:f,drop:d,tried:s,calm:w}),[f,d,s,w]),v=i.filter(R=>R.needed).sort((R,N)=>R.el&&N.el&&R.el.compareDocumentPosition(N.el)&2?1:-1),S=v.filter(R=>!R.done),y=!S.length,C=R=>{R.el?.scrollIntoView({block:"nearest",behavior:Ht()?"instant":"smooth"}),R.el?.querySelector("input:not([type=hidden]), select, textarea, button, [tabindex='0']")?.focus({preventScroll:!0})},O=R=>{R.preventDefault(),p.current?.click()},A=i.map(R=>R.id+R.done+R.bad).join();return(0,he.jsx)(o1,{value:h,children:(0,he.jsx)(i1,{value:A,children:(0,he.jsxs)("form",{ref:c,className:"sl-form","data-columns":o,noValidate:!0,"aria-label":l,onSubmit:O,children:[(0,he.jsx)(r1,{stamp:A,children:e}),(0,he.jsxs)("div",{className:"sl-form-end","data-whole":y,children:[(0,he.jsx)("div",{className:"sl-steps","aria-hidden":!0,"data-whole":y,children:v.map(R=>(0,he.jsx)("i",{"data-on":R.done},R.id))}),(0,he.jsxs)("div",{role:"status",children:[y?(0,he.jsx)("strong",{className:"sl-swap",children:a},"ok"):(0,he.jsxs)("span",{children:[S.length," left: "]},"no"),!y&&S.slice(0,3).map(R=>(0,he.jsx)("button",{type:"button",className:"sl-term",onClick:()=>C(R),children:R.label},R.id)),S.length>3&&(0,he.jsxs)("span",{children:["and ",S.length-3," more"]})]}),(0,he.jsx)(X,{tone:"act",onClick:R=>{y||(R.preventDefault(),u(!0),C(S[0]))},onRun:async()=>{let R=await n();return u(!1),R},children:(0,he.jsx)("span",{ref:R=>{p.current=R?.closest("button")??null},children:t})})]})]})})})}var i1=(0,Be.createContext)(""),r1=({stamp:e,children:t})=>(0,he.jsxs)("div",{className:"sl-form-grid","data-grid":!0,children:[(0,he.jsx)(ft,{at:e,radius:20,reach:40,trace:"none"}),t]});function Su({title:e,hint:t,children:n}){let a=(0,Be.use)(i1),l=(0,Be.useId)();return(0,he.jsxs)("section",{className:"sl-form-part","aria-labelledby":l,children:[(0,he.jsxs)("header",{children:[(0,he.jsx)("h3",{id:l,children:e}),t&&(0,he.jsx)("p",{children:t})]}),(0,he.jsx)(r1,{stamp:a,children:n})]})}function Mt({name:e,label:t,hint:n,value:a,check:l,optional:o,wide:i,group:r,children:s}){let u=(0,Be.use)(o1);if(!u)throw new Error("Slat: put <FormField> inside a <Form>.");let c=(0,Be.useRef)(null),[p,f]=(0,Be.useState)(!1),d=a==null||typeof a=="string"&&!a.trim()||Array.isArray(a)&&!a.length,b=d?o?void 0:"Still needed":l?.(a),x=!d&&!b,{put:w,drop:h,tried:v}=u,S=b&&(v||p&&!d)?b:void 0,y=!!S;te(()=>{w({id:e,label:t,done:x||!!o&&d,bad:y,needed:!o||!d,el:c.current})},[e,t,x,y,o,d,w]),te(()=>()=>h(e),[e,h]);let C=n;return(0,he.jsx)("div",{ref:c,className:ge("sl-cell",S&&"sl-cell-bad"),"data-wide":i||void 0,"data-fuse":x&&!S,"data-done":x||void 0,onBlur:O=>{O.currentTarget.contains(O.relatedTarget)||u.calm(()=>f(!0))},children:r?(0,he.jsxs)("div",{className:"sl-field",children:[(0,he.jsxs)("span",{className:"sl-label","aria-hidden":!0,children:[t,o&&(0,he.jsx)("i",{children:"Optional"})]}),s,(S||C)&&(0,he.jsx)("div",{role:S?"alert":void 0,className:S?"sl-err":"sl-hint",children:S||C},S?1:0)]}):(0,he.jsx)(Jt,{label:o?(0,he.jsxs)(he.Fragment,{children:[t,(0,he.jsx)("i",{children:"Optional"})]}):t,hint:C,error:S,children:s})})}function Th({items:e,onItemsChange:t,blank:n,children:a,add:l="Add another",name:o,min:i=0}){let r=(0,Be.useRef)([]),s=(0,Be.useRef)(0),u=(0,Be.useRef)(null);for(;r.current.length<e.length;)r.current.push(s.current++);return(0,he.jsxs)("div",{ref:u,className:"sl-repeat",children:[e.map((c,p)=>(0,he.jsx)(LT,{children:(0,he.jsxs)("div",{className:"sl-repeat-row",role:"group","aria-label":`${o} ${p+1}`,children:[(0,he.jsx)("div",{children:a(c,f=>t(e.map((d,b)=>b===p?f:d)),p)}),(0,he.jsx)(X,{className:"sl-icon",tone:"quiet","aria-label":`Remove ${o.toLowerCase()} ${p+1}`,disabled:e.length<=i,icon:(0,he.jsx)(wn,{size:15}),onClick:()=>{r.current.splice(p,1),t(e.filter((f,d)=>d!==p)),u.current?.querySelector(".sl-repeat-add")?.focus()}})]})},r.current[p])),(0,he.jsx)(X,{className:"sl-repeat-add",tone:"quiet",icon:(0,he.jsx)(ni,{size:16}),onClick:()=>{t([...e,n()]),setTimeout(()=>{let c=u.current?.querySelectorAll(".sl-repeat-row");c?.[c.length-1]?.querySelector("input")?.focus({preventScroll:!0})},50)},children:l})]})}function LT({children:e}){let[t,n]=(0,Be.useState)(!1);return(0,Be.useEffect)(()=>n(!0),[]),(0,he.jsx)(Ln,{open:t,children:e})}P();var pa=U(Re(),1);var Ct=U(Q(),1);function pi({children:e,label:t}){let n=!1,a=0,l=[],o=[];return pa.Children.forEach(e,i=>{if(typeof i=="string")for(let r of i.split(/\s+/).filter(Boolean))o.push(n?"1":"0"),l.push((0,Ct.jsx)("span",{"data-fuse":n,children:r},a++));else if((0,pa.isValidElement)(i)){let r=i.props.value;n=Array.isArray(r)?r.length>0:r!==void 0&&r!=="",o.push(n?`1${r}`:"0"),l.push((0,Ct.jsx)("span",{"data-fuse":n,className:"sl-blank-slot",children:i},a++))}}),(0,Ct.jsxs)("div",{className:"sl-sentence",role:"group","aria-label":t,children:[(0,Ct.jsx)(ft,{at:o.join(),radius:20,reach:46,trace:"none"}),l]})}function il({label:e,placeholder:t,value:n,onValueChange:a,options:l,children:o,say:i}){let[r,s]=(0,pa.useState)(!1),u=(0,pa.useRef)(null),c=(0,pa.useId)(),p=Array.isArray(n),f=w=>p?n.includes(w):n===w,d=p?n.length>0:!!n,b=(0,pa.useMemo)(()=>{if(!d)return t;if(i)return i(n);let w=(p?n:[n]).map(h=>l?.find(v=>v.value===h)?.label??h);return w.length>1?`${w.slice(0,-1).join(", ")} and ${w.at(-1)}`:w[0]},[n,d,p,l,t,i]),x=(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ct.jsx)("span",{children:b}),(0,Ct.jsx)(Vn,{size:18,className:"sl-flip"})]});return(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ct.jsx)("button",{ref:u,type:"button",className:"sl-blank","data-full":d,"aria-haspopup":l?"listbox":"dialog","aria-expanded":r,"aria-controls":r?c:void 0,"aria-label":`${e}: ${d?"":"not chosen, "}${typeof b=="string"?b:""}`,onClick:()=>s(!r),children:x}),(0,Ct.jsx)(yt,{open:r,onClose:()=>s(!1),anchor:u,copy:(0,Ct.jsx)("span",{className:"sl-blank",children:x}),id:c,role:l?"listbox":"dialog",label:e,focus:!0,className:"sl-blank-panel",children:l?(0,Ct.jsx)("div",{className:"sl-menu","aria-multiselectable":p||void 0,onKeyDown:w=>$a(w,"[role=option]"),children:l.map(w=>(0,Ct.jsxs)("button",{type:"button",role:"option","aria-selected":f(w.value),className:"sl-item-btn",onClick:()=>{p?a(f(w.value)?n.filter(h=>h!==w.value):[...n,w.value]):(a(w.value),s(!1),u.current?.focus({preventScroll:!0}))},children:[(0,Ct.jsx)("span",{children:w.label}),w.hint&&(0,Ct.jsx)("small",{children:w.hint}),(0,Ct.jsx)("i",{children:f(w.value)&&(0,Ct.jsx)(an,{size:16})})]},w.value))}):o})]})}P();var s1=U(Re(),1);var ha=U(Q(),1);function Pn({padding:e="md",radius:t="md",raised:n,className:a,...l}){return(0,ha.jsx)("div",{...l,className:ge("sl-surface",a),"data-padding":e,"data-radius":t,"data-raised":n})}function Ve({gap:e="sm",className:t,...n}){return(0,ha.jsx)("div",{...n,"data-gap":e,className:ge("sl-stack",t)})}function tt({gap:e="sm",className:t,...n}){return(0,ha.jsx)("div",{...n,"data-gap":e,className:ge("sl-inline",t)})}function Eh({className:e,...t}){return(0,ha.jsx)("button",{type:"button",...t,className:ge("sl-pressable",e)})}function Nh({className:e,...t}){return(0,ha.jsx)("span",{...t,className:ge("sl-vh",e)})}var Ur=Ln;function Cu(e){let t=(0,s1.useId)(),n=e.selection==="multiple",[a,l]=oe(e.value,e.defaultValue??(n?[]:void 0),i=>{e.selection==="multiple"?Array.isArray(i)&&e.onValueChange?.(i):typeof i=="string"&&e.onValueChange?.(i)}),o=a===void 0?[]:Array.isArray(a)?a:[a];return(0,ha.jsxs)("fieldset",{className:ge("sl-collection",e.className),disabled:e.disabled,"aria-label":e.label,children:[e.connected&&(0,ha.jsx)(ft,{one:!n,at:JSON.stringify([a,e.options.map(i=>i.value)])}),e.options.map(({value:i,label:r,disabled:s})=>(0,ha.jsxs)("label",{"data-fuse":o.includes(i),children:[(0,ha.jsx)("input",{className:"sl-vh",type:n?"checkbox":"radio",name:e.name??t,value:i,disabled:s,checked:o.includes(i),onChange:u=>l(n?u.target.checked?[...o,i]:o.filter(c=>c!==i):i)}),r]},i))]})}function Gr(e){return(0,ha.jsx)(Cu,{...e,connected:!0})}P();var hi=U(Re(),1);var ye=U(Q(),1);function kd({left:e,right:t,position:n}){let a=Number.isFinite(n)?ke(n,0,100):50;return(0,ye.jsxs)("div",{className:"sl-wipe",inert:!0,children:[(0,ye.jsx)("div",{children:t}),(0,ye.jsx)("div",{style:{clipPath:`inset(0 ${100-a}% 0 0)`},children:e})]})}function kh({label:e,before:t,after:n,beforeLabel:a="Before",afterLabel:l="After",value:o,defaultValue:i=50,onValueChange:r,disabled:s}){let[u,c]=oe(o,i,r),p=Number.isFinite(u)?ke(Math.round(u),0,100):50;return(0,ye.jsxs)("figure",{className:"sl-proof",children:[(0,ye.jsxs)("div",{className:"sl-proof-frame",children:[(0,ye.jsx)(kd,{position:p,left:t,right:n}),(0,ye.jsx)("div",{"aria-hidden":!0,className:"sl-divider",style:{left:p+"%"},children:(0,ye.jsx)("b",{style:{transform:`translateX(${17-p*.34}px)`},children:"\u2039 \u203A"})}),(0,ye.jsx)("input",{type:"range",dir:"ltr","aria-label":e,"aria-valuetext":`${a} ${p}%, ${l} ${100-p}%`,value:p,disabled:s,onChange:f=>c(f.target.valueAsNumber)})]}),(0,ye.jsxs)("figcaption",{dir:"ltr",children:[(0,ye.jsx)("bdi",{children:a}),(0,ye.jsxs)("span",{children:[p,"% / ",100-p,"%"]}),(0,ye.jsx)("bdi",{children:l})]})]})}function Md(e){let[t,n]=(0,hi.useState)({saved:e,draft:e}),a=!Object.is(t.draft,t.saved);return{previous:t.previous,saved:t.saved,draft:t.draft,dirty:a,canUndo:!!t.previous&&!a,edit:l=>n(o=>({...o,draft:l})),discard:()=>n(l=>({...l,draft:l.saved})),commit:()=>n(l=>Object.is(l.draft,l.saved)?l:{saved:l.draft,draft:l.draft,previous:{value:l.saved}}),undo:()=>n(l=>l.previous&&Object.is(l.draft,l.saved)?{saved:l.previous.value,draft:l.previous.value}:l)}}function Mh({label:e,initialValue:t,onCommit:n,disabled:a}){let l=(0,hi.useId)(),o=Md(t),i=(0,hi.useRef)(null),r=()=>{!o.dirty||a||(o.commit(),n?.(o.draft),i.current?.focus())};return(0,ye.jsxs)("div",{className:"sl-revision",children:[(0,ye.jsx)("label",{htmlFor:l,children:e}),(0,ye.jsx)(Ce,{id:l,ref:i,value:o.draft,disabled:a,"aria-describedby":l+"-state",onChange:s=>o.edit(s.target.value),onKeyDown:s=>{s.nativeEvent.isComposing||(s.key==="Enter"&&(s.preventDefault(),r()),s.key==="Escape"&&o.dirty&&(s.preventDefault(),s.stopPropagation(),o.discard()))}}),(0,ye.jsxs)("div",{className:"sl-revision-foot",children:[(0,ye.jsx)("span",{id:l+"-state",role:"status",children:o.dirty?(0,ye.jsxs)(ye.Fragment,{children:["Was ",(0,ye.jsx)("del",{children:o.saved||"Empty"})]}):o.canUndo?"Applied":"Edit to compare"}),o.dirty?(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsx)(X,{disabled:a,tone:"quiet",onClick:()=>{o.discard(),i.current?.focus()},children:"Discard"}),(0,ye.jsx)(X,{disabled:a,tone:"act",onClick:r,children:"Apply"})]}):o.canUndo&&(0,ye.jsx)(X,{tone:"quiet",disabled:a,onClick:()=>{o.undo(),n?.(o.previous.value),i.current?.focus()},children:"Undo"})]})]})}function u1(e){let t=e.reduce((n,a)=>n+a.amount,0);if(!Number.isSafeInteger(t)||e.some(n=>n.amount<0||!Number.isInteger(n.amount))||new Set(e.map(n=>n.id)).size!==e.length)throw new RangeError("Allocation needs unique IDs and non-negative integer shares with a safe total.");return t}function qr(e,t,n){u1(e);let a=e.find(f=>f.id===t),l=e.filter(f=>f.id!==t&&!f.locked);if(!a||a.locked||!l.length||!Number.isFinite(n))return[...e];let o=l.reduce((f,d)=>f+d.amount,0),i=ke(Math.round(n),0,o+a.amount),r=o+a.amount-i,s=BigInt(o||l.length),u=l.map(f=>{let d=BigInt(r)*BigInt(o?f.amount:1);return{item:f,amount:Number(d/s),fraction:Number(d%s)}}).sort((f,d)=>d.fraction-f.fraction),c=r-u.reduce((f,d)=>f+d.amount,0),p=new Map(u.map((f,d)=>[f.item.id,f.amount+ +(d<c)]));return p.set(t,i),e.map(f=>p.has(f.id)?{...f,amount:p.get(f.id)}:f)}function Rh({label:e,value:t,defaultValue:n=[],onValueChange:a,disabled:l}){let[o,i]=oe(t,n,a),r=(0,hi.useRef)(null),s=()=>{r.current=null},u=u1(o),c=o.filter(f=>!f.locked),p=c.reduce((f,d)=>f+d.amount,0);return(0,ye.jsxs)("fieldset",{className:"sl-allocation",disabled:l,children:[(0,ye.jsxs)("legend",{children:[e," \xB7 ",u]}),(0,ye.jsx)("div",{className:"sl-allocation-bar","aria-hidden":!0,children:o.map((f,d)=>(0,ye.jsx)("span",{style:{flex:f.amount,opacity:1-d%4*.22}},f.id))}),o.map(f=>(0,ye.jsxs)("div",{children:[(0,ye.jsxs)("label",{children:[(0,ye.jsx)("span",{children:f.label}),(0,ye.jsx)("input",{type:"range",min:0,max:f.locked?f.amount:p,value:f.amount,disabled:f.locked||c.length<2||!p,onPointerDown:()=>{r.current=o},onPointerUp:s,onPointerCancel:s,onLostPointerCapture:s,onBlur:s,onKeyDown:s,onChange:d=>i(qr(r.current??o,f.id,d.target.valueAsNumber))})]}),(0,ye.jsx)("span",{children:f.amount}),(0,ye.jsx)(X,{tone:"quiet","aria-label":"Lock "+f.label,"aria-pressed":!!f.locked,onClick:()=>{s(),i(o.map(d=>d.id===f.id?{...d,locked:!d.locked}:d))},children:f.locked?"Locked":"Lock"})]},f.id))]})}P();var Lt=U(Re(),1);var Fe=U(Q(),1);function Ah(e,t,n,a){return e.map((l,o)=>{let i=l.filter(r=>r!==t);return o===n&&i.splice(Math.max(0,Math.min(a,i.length)),0,t),i})}var xu=(e,t)=>{let n=e.findIndex(a=>a.includes(t));return{list:n,index:n<0?-1:e[n].indexOf(t)}};function wu({lists:e,onMove:t,name:n,place:a=(l,o,i)=>`position ${o+1} of ${i}`}){let l=(0,Lt.useRef)(null),[o,i]=(0,Lt.useState)(null),[r,s]=(0,Lt.useState)(""),u=o?.lists??e,c=(0,Lt.useRef)({held:o,lists:e,onMove:t}),p=(0,Lt.useRef)(null),f=(0,Lt.useRef)(new Map),d=(0,Lt.useRef)(null),b=u.map(C=>C.join("\0")).join(""),x=()=>[...l.current?.querySelectorAll("[data-carry]")??[]],w=()=>{f.current=new Map(x().map(C=>[C.dataset.carry,C.getBoundingClientRect()]))},h=C=>{w(),c.current.held=C,i(C)};te(()=>{c.current={held:o,lists:e,onMove:t}}),te(()=>{let C=f.current;if(C.size&&!Ht())for(let O of x()){let A=C.get(O.dataset.carry);if(!A||O.dataset.held==="pointer")continue;for(let N of O.getAnimations())N.id==="carry"&&N.cancel();let R=O.getBoundingClientRect();Math.abs(A.x-R.x)+Math.abs(A.y-R.y)<1||O.animate([{transform:`translate(${A.x-R.x}px, ${A.y-R.y}px)`},{transform:"none"}],{id:"carry",duration:260,easing:Tr})}if(f.current=new Map,d.current){let O=d.current;d.current=null,l.current?.querySelector(`[data-carry-handle="${CSS.escape(O)}"]`)?.focus({preventScroll:!1})}},[b,o?.id]),(0,Lt.useEffect)(()=>()=>p.current?.(),[]);let v=C=>{let O=c.current.held;if(!O)return;let{lists:A,onMove:R}=c.current,N=C&&O.lists.some((g,D)=>g.join("\0")!==A[D]?.join("\0")),T=xu(C?O.lists:A,O.id);s(`${n(O.id)} ${C?"put down":"put back"}, ${a(T.list,T.index,(C?O.lists:A)[T.list]?.length??0)}.`),h(null),N&&R(O.lists,O.id)},S=(C,O)=>{if(O.button!==0||!O.isPrimary||c.current.held)return;let A=O.target.closest("[data-carry]");if(!A)return;let R=O.clientX,N=O.clientY,T=O.pointerId,g=null,D=A.getBoundingClientRect(),B=R,M=N,k=0,V=()=>{D=A.getBoundingClientRect(),g=A.cloneNode(!0),g.removeAttribute("data-carry"),g.querySelectorAll("[id]").forEach(Ee=>Ee.removeAttribute("id")),g.setAttribute("aria-hidden","true"),g.setAttribute("popover","manual"),g.inert=!0,g.classList.add("sl-carried"),Object.assign(g.style,{width:D.width+"px",height:D.height+"px"}),l.current.append(g),g.showPopover?.(),h({id:C,lists:c.current.lists.map(Ee=>[...Ee]),by:"pointer"})},I=()=>{k=0;let Ee=c.current.held;if(!Ee||!g)return;let At=D.x+B-R,Pt=D.y+M-N;g.style.transform=`translate(${At}px, ${Pt}px) rotate(${Math.max(-2,Math.min(2,(B-R)/60))}deg)`;let nt=[...l.current.querySelectorAll("[data-carry-list]")],Un=-1,F=1/0;nt.forEach((Y,ct)=>{let Ut=Y.getBoundingClientRect(),Ot=Math.hypot(Math.max(Ut.left-B,0,B-Ut.right),Math.max(Ut.top-M,0,M-Ut.bottom)/4);Ot<F&&(F=Ot,Un=ct)});let le=nt[Un];if(!le)return;let Ue=Number(le.dataset.carryList),_t=le.getBoundingClientRect().top-le.scrollTop,Tt=parseFloat(getComputedStyle(le).rowGap)||0,at=0,ya=0;for(let Y of le.querySelectorAll(":scope > [data-carry]")){if(Y.dataset.carry===C){at=Y.offsetHeight+Tt;continue}Pt>_t+Y.offsetTop-at+Y.offsetHeight/2&&ya++}let vi=xu(Ee.lists,C);(vi.list!==Ue||vi.index!==ya)&&h({...Ee,lists:Ah(Ee.lists,C,Ue,ya)});let _=le.getBoundingClientRect(),se=M<_.top+28?-8:M>_.bottom-28?8:0;if(se&&le.scrollHeight>le.clientHeight){let Y=le.scrollTop;le.scrollTop+=se,le.scrollTop!==Y&&me()}},me=()=>{k||=requestAnimationFrame(I)},ut=Ee=>{if(Ee.pointerId===T){if(B=Ee.clientX,M=Ee.clientY,!g){if(Math.hypot(B-R,M-N)<4)return;V()}me()}},Se=Ee=>{if(p.current=null,cancelAnimationFrame(k),removeEventListener("pointermove",ut),removeEventListener("pointerup",Nn),removeEventListener("pointercancel",Je),removeEventListener("keydown",va,!0),!g)return;let At=g;v(Ee),requestAnimationFrame(()=>{let Pt=l.current?.querySelector(`[data-carry="${CSS.escape(C)}"]`)?.getBoundingClientRect();if(!Pt||Ht())return At.remove();let nt=At.animate([{},{transform:`translate(${Pt.x}px, ${Pt.y}px)`,boxShadow:"none"}],{duration:160,easing:"ease-out"});nt.onfinish=nt.oncancel=()=>At.remove()})},Nn=Ee=>Ee.pointerId===T&&Se(!0),Je=Ee=>Ee.pointerId===T&&Se(!1),va=Ee=>{Ee.key==="Escape"&&(Ee.preventDefault(),Ee.stopPropagation(),Se(!1))};addEventListener("pointermove",ut),addEventListener("pointerup",Nn),addEventListener("pointercancel",Je),addEventListener("keydown",va,!0),p.current=()=>{Se(!1),g?.remove()}},y=(C,O)=>{if(O.target!==O.currentTarget)return;let A=c.current.held;if(!A){if(O.key!==" "&&O.key!=="Enter")return;O.preventDefault();let T=xu(c.current.lists,C);h({id:C,lists:c.current.lists.map(g=>[...g]),by:"keys"}),s(`${n(C)} picked up, ${a(T.list,T.index,e[T.list]?.length??0)}. Arrow keys move it, Space puts it down, Escape puts it back.`);return}if(A.by!=="keys")return;if(O.key==="Tab")return v(!0);let R=getComputedStyle(O.currentTarget).direction==="rtl"?-1:1,N={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-R,0],ArrowRight:[R,0]}[O.key];if(N){O.preventDefault();let T=xu(A.lists,C),g=Math.max(0,Math.min(A.lists.length-1,T.list+N[0])),D=Ah(A.lists,C,g,Math.max(0,T.index+N[1])),B=xu(D,C);if(B.list===T.list&&B.index===T.index)return;d.current=C,h({...A,lists:D}),s(`${n(C)}, ${a(B.list,B.index,D[B.list].length)}.`)}else(O.key===" "||O.key==="Enter"||O.key==="Escape")&&(O.preventDefault(),O.stopPropagation(),d.current=C,v(O.key!=="Escape"))};return{root:l,lists:u,held:o?.id,list:C=>({"data-carry-list":C}),item:C=>({"data-carry":C,"data-held":o?.id===C?o.by:void 0}),handle:C=>({"data-carry-handle":C,"aria-pressed":o?.id===C,onPointerDown:O=>S(C,O),onKeyDown:O=>y(C,O)}),status:(0,Fe.jsx)("div",{className:"sl-vh",role:"status",children:r})}}function Oh({label:e,items:t,value:n,defaultValue:a,onValueChange:l,numbered:o}){let[i,r]=oe(n,a??t.map(p=>p.id),l),s=new Map(t.map(p=>[p.id,p])),u=[...i.filter(p=>s.has(p)),...t.map(p=>p.id).filter(p=>!i.includes(p))],c=wu({lists:[u],onMove:([p])=>r(p),name:p=>s.get(p)?.label??p});return(0,Fe.jsxs)("div",{ref:c.root,className:"sl-arrange",children:[(0,Fe.jsx)("ol",{"aria-label":e,...c.list(0),children:c.lists[0].map((p,f)=>{let d=s.get(p);return(0,Fe.jsxs)("li",{...c.item(p),children:[(0,Fe.jsx)("button",{type:"button",className:"sl-grip","aria-label":`Move ${d.label}`,...c.handle(p),children:(0,Fe.jsx)(ch,{size:16})}),o&&(0,Fe.jsx)("b",{"aria-hidden":!0,children:f+1}),(0,Fe.jsx)("div",{children:d.content??d.label}),d.end]},p)})}),c.status]})}function Dh({label:e,columns:t,onColumnsChange:n,card:a,name:l,onOpen:o,add:i}){let r=wu({lists:t.map(c=>c.items),onMove:(c,p)=>n(t.map((f,d)=>({...f,items:c[d]})),p),name:l,place:(c,p,f)=>`${t[c]?.label}, ${p+1} of ${f}`}),s=(0,Lt.useRef)(!1),u=(0,Lt.useId)();return(0,Fe.jsxs)("div",{ref:r.root,className:"sl-board",role:"group","aria-label":e,children:[t.map((c,p)=>(0,Fe.jsxs)("section",{"data-color":c.color,"aria-labelledby":u+p,children:[(0,Fe.jsxs)("header",{children:[(0,Fe.jsx)("h3",{id:u+p,children:(0,Fe.jsx)(un,{color:c.color??"gray",dot:!0,children:c.label})}),(0,Fe.jsx)("span",{children:r.lists[p].length})]}),(0,Fe.jsx)("ul",{...r.list(p),children:r.lists[p].map(f=>{let d=r.handle(f);return(0,Fe.jsx)("li",{...r.item(f),children:(0,Fe.jsx)("div",{role:"button",tabIndex:0,"aria-label":l(f),"aria-roledescription":"card",...d,"aria-pressed":void 0,onPointerDown:b=>{b.target.closest("a, button, input")||(s.current=!1,d.onPointerDown(b))},onPointerMove:()=>{r.held&&(s.current=!0)},onClick:()=>{!s.current&&!r.held&&o?.(f)},onKeyDown:b=>{b.key==="Enter"&&!r.held&&o&&b.target===b.currentTarget?(b.preventDefault(),o(f)):d.onKeyDown(b)},children:a(f)})},f)})}),i&&(0,Fe.jsxs)("button",{type:"button",className:"sl-board-add",onClick:()=>i.run(c.id),children:["+ ",i.label]})]},c.id)),r.status]})}function Bh({label:e,items:t,value:n,defaultValue:a,onValueChange:l,open:o,defaultOpen:i=[],onOpenChange:r}){let[s,u]=oe(n,a,l),[c,p]=oe(o,i,r),[f,d]=(0,Lt.useState)(),b=(0,Lt.useRef)(null),x=[],w=(A,R,N)=>A.forEach((T,g)=>{x.push({item:T,depth:R,up:N,n:g+1,of:A.length}),T.children?.length&&c.includes(T.id)&&w(T.children,R+1,T.id)});w(t,0);let h=A=>A!==void 0&&x.some(R=>R.item.id===A),v=h(f)?f:h(s)?s:x[0]?.item.id,S=(0,Lt.useCallback)(A=>{A!==void 0&&(d(A),b.current?.querySelector(`[data-id="${CSS.escape(A)}"]`)?.focus())},[]),y=(0,Lt.useRef)({text:"",at:0}),C=(A,R=!c.includes(A))=>p(R?[...new Set([...c,A])]:c.filter(N=>N!==A)),O=(A,R)=>{if(A.target!==A.currentTarget||A.metaKey||A.ctrlKey||A.altKey)return;let N=x.indexOf(R),{id:T,children:g}=R.item,D=!!g?.length,B=c.includes(T),k=getComputedStyle(A.currentTarget).direction==="rtl"?{ArrowLeft:"ArrowRight",ArrowRight:"ArrowLeft"}[A.key]??A.key:A.key;if(k==="ArrowDown")S(x[N+1]?.item.id);else if(k==="ArrowUp")S(x[N-1]?.item.id);else if(k==="Home")S(x[0]?.item.id);else if(k==="End")S(x.at(-1)?.item.id);else if(k==="ArrowRight"&&D)B?S(x[N+1]?.item.id):C(T,!0);else if(k==="ArrowLeft")D&&B?C(T,!1):S(R.up);else if(k==="Enter"||k===" ")u(T);else if(k.length===1&&/\S/.test(k)){let V=y.current;V.text=A.timeStamp-V.at<600?V.text+k:k,V.at=A.timeStamp;let I=V.text.length>1?N:N+1;S([...x.slice(I),...x.slice(0,I)].find(me=>me.item.label.toLowerCase().startsWith(V.text.toLowerCase()))?.item.id)}else return;A.preventDefault(),A.stopPropagation()};return(0,Fe.jsx)("div",{ref:b,className:"sl-tree",role:"tree","aria-label":e,children:x.map(A=>{let{id:R,label:N,icon:T,children:g,actions:D}=A.item,B=!!g?.length,M=c.includes(R);return(0,Fe.jsxs)("div",{role:"treeitem","data-id":R,className:ge("sl-tree-row",B&&"sl-tree-parent"),"aria-level":A.depth+1,"aria-posinset":A.n,"aria-setsize":A.of,"aria-expanded":B?M:void 0,"aria-selected":s===R,tabIndex:v===R?0:-1,style:{"--depth":A.depth},onKeyDown:k=>O(k,A),onFocus:k=>k.target===k.currentTarget&&d(R),onClick:k=>{k.target.closest("button, a")||u(R)},children:[(0,Fe.jsxs)("i",{onClick:k=>{B&&(k.stopPropagation(),C(R))},children:[T&&(0,Fe.jsx)("span",{children:T}),(B||!T)&&(0,Fe.jsx)(pn,{size:14})]}),(0,Fe.jsx)("span",{children:N}),D&&(0,Fe.jsx)("div",{children:D})]},R)})})}P();var ht=U(Re(),1);var J=U(Q(),1),c1=(0,ht.createContext)(null),d1=e=>{let t=(0,ht.use)(c1);if(!t)throw new Error(`Slat: put <${e}> inside a <Foresight>.`);return t};function zh({children:e}){let t=(0,ht.useRef)(new Map),[n,a]=(0,ht.useState)(null),l=(0,ht.useCallback)((r,s)=>{s?t.current.set(r,s):t.current.delete(r)},[]),o=(0,ht.useMemo)(()=>({changes:n,look:a,know:l}),[n,l]),i=Object.entries(n??{}).flatMap(([r,s])=>{let u=t.current.get(r);return u&&s?[`${u.label}: ${u.say(u.value)} becomes ${u.say(u.value+s)}`]:[]});return(0,J.jsxs)(c1,{value:o,children:[e,(0,J.jsx)("span",{className:"sl-vh",role:"status",children:i.join(". ")})]})}function Rd({id:e,label:t,value:n,format:a=o=>o.toLocaleString(),good:l}){let{changes:o,know:i}=d1("Outcome"),r=(0,ht.useRef)(a);te(()=>{r.current=a}),te(()=>(i(e,{label:t,value:n,say:u=>r.current(u)}),()=>i(e,null)),[e,t,n,i]);let s=o?.[e]??0;return(0,J.jsxs)("div",{className:"sl-outcome","data-ahead":!!s,"data-tone":s&&l?(s>0?"up":"down")===l?"good":"bad":void 0,children:[(0,J.jsx)("span",{children:t}),(0,J.jsxs)("strong",{children:[(0,J.jsx)("span",{children:a(n)}),s!==0&&(0,J.jsx)("b",{"aria-hidden":!0,children:a(n+s)},s)]})]})}function Ad({changes:e,children:t}){let{look:n}=d1("Preview"),a=(0,ht.useRef)(!1),l=i=>{a.current=i,n(i?e:null)},o=JSON.stringify(e);return te(()=>{a.current&&n(e)},[o]),te(()=>()=>{a.current&&n(null)},[n]),(0,J.jsx)("span",{className:"sl-preview",onPointerEnter:i=>i.pointerType==="mouse"&&l(!0),onPointerLeave:()=>l(!1),onPointerDown:i=>i.pointerType!=="mouse"&&l(!0),onPointerCancel:()=>l(!1),onFocus:i=>i.target.matches(":focus-visible")&&l(!0),onBlur:()=>l(!1),onClick:()=>l(!1),children:t})}function f1(e,t,n,a,l){let o=ke(n,a,l);if(t==="low")return{...e,low:Math.min(o,e.likely)};if(t==="high")return{...e,high:Math.max(o,e.likely)};let i=o-e.likely;return{low:ke(e.low+i,a,o),likely:o,high:ke(e.high+i,o,l)}}function Hh({label:e,value:t,defaultValue:n,onValueChange:a,min:l=0,max:o=100,step:i=1,format:r=u=>u.toLocaleString(),disabled:s}){let u=l+Math.round((o-l)/2/i)*i,[c,p]=oe(t,n??{low:u,likely:u,high:u},a),f=(0,ht.useRef)(null),d=(0,ht.useRef)(null),b=A=>(A-l)/(o-l||1)*100,x=A=>Number((l+Math.round((A-l)/i)*i).toFixed(6)),w=A=>{let R=f.current.getBoundingClientRect(),N=(A.clientX-R.left)/R.width;return l+(getComputedStyle(f.current).direction==="rtl"?1-N:N)*(o-l)},h=(A,R)=>{let N=f1(c,A,x(R),l,o);(N.low!==c.low||N.likely!==c.likely||N.high!==c.high)&&p(N)},v=[["low","at least",l,c.likely],["likely","most likely",l,o],["high","at most",c.likely,o]],S=b(c.low),y=b(c.likely),C=b(c.high),O=(c.high-c.low)/(o-l||1);return(0,J.jsxs)("div",{className:"sl-estimate",role:"group","aria-label":e,"data-disabled":s||void 0,children:[(0,J.jsxs)("header",{children:[(0,J.jsx)("span",{children:e}),(0,J.jsx)("strong",{children:r(c.likely)})]}),(0,J.jsxs)("div",{ref:f,className:"sl-estimate-track",onPointerDown:A=>{if(s||A.button)return;let R=w(A),N=A.target.closest("[data-part]")?.dataset.part,T=N??(R<c.low?"low":R>c.high?"high":"likely");d.current={part:T,off:N||T==="likely"?R-c[T]:0},A.currentTarget.setPointerCapture(A.pointerId),A.preventDefault(),A.currentTarget.querySelector(`[data-part="${T}"]`)?.focus({preventScroll:!0}),!N&&T!=="likely"&&h(T,R)},onPointerMove:A=>!s&&d.current&&h(d.current.part,w(A)-d.current.off),onPointerUp:()=>d.current=null,onPointerCancel:()=>d.current=null,children:[(0,J.jsx)("svg",{viewBox:"0 0 100 40",preserveAspectRatio:"none","aria-hidden":!0,children:(0,J.jsx)("path",{d:`M${S} 40 C${S+(y-S)*.55} 40 ${y-(y-S)*.35} 3 ${y} 3 C${y+(C-y)*.35} 3 ${C-(C-y)*.55} 40 ${C} 40Z`})}),(0,J.jsx)("i",{}),(0,J.jsx)("i",{style:{insetInlineStart:S+"%",width:C-S+"%"}}),v.map(([A,R,N,T])=>(0,J.jsx)("div",{role:"slider","data-part":A,tabIndex:s?-1:0,"aria-label":`${e}, ${R}`,"aria-valuemin":N,"aria-valuemax":T,"aria-valuenow":c[A],"aria-valuetext":r(c[A]),"aria-disabled":s||void 0,style:{insetInlineStart:b(c[A])+"%"},onKeyDown:g=>{if(s)return;let D=getComputedStyle(g.currentTarget).direction==="rtl"?-1:1,B={ArrowRight:i*D,ArrowLeft:-i*D,ArrowUp:i,ArrowDown:-i,PageUp:i*10,PageDown:-i*10,Home:-1/0,End:1/0}[g.key];B!==void 0&&(g.preventDefault(),h(A,ke(c[A]+B,l,o)))}},A))]}),(0,J.jsxs)("footer",{children:[(0,J.jsx)("span",{children:c.low===c.high?"Exactly that":`${r(c.low)} to ${r(c.high)}`}),(0,J.jsx)("span",{children:O<.12?"Confident":O<.38?"Fairly sure":"Rough guess"})]})]})}function m1(e,t,n){let a=[e,t,n].map(s=>Math.max(s,0)),l=a[0]+a[1]+a[2];if(!l)return[34,33,33];let o=a.map(s=>s/l*100),i=o.map(Math.floor),r=[0,1,2].sort((s,u)=>o[u]-i[u]-(o[s]-i[s]));for(let s=0,u=100-i[0]-i[1]-i[2];s<u;s++)i[r[s]]++;return[i[0],i[1],i[2]]}var _n=86.6;function Vh({label:e,names:t,value:n,defaultValue:a=[34,33,33],onValueChange:l,disabled:o}){let[i,r]=oe(n,a,l),s=(0,ht.useRef)(null),[u,c,p]=i.map(w=>w/100),f=u*50+p*100,d=(c+p)*_n,b=w=>{let h=s.current.getBoundingClientRect(),v=(w.clientX-h.left)/h.width*116-8,S=(w.clientY-h.top)/h.height*(_n+16)-8,y=[[50,0],[0,_n],[100,_n]],C=1-S/_n,O=(v-C*50)/100,A=[C,1-C-O,O];if(A.some(N=>N<0)){let N=1/0;for(let[T,g]of[[0,1],[1,2],[2,0]]){let[D,B]=[y[T],y[g]],M=B[0]-D[0],k=B[1]-D[1],V=ke(((v-D[0])*M+(S-D[1])*k)/(M*M+k*k),0,1),I=Math.hypot(D[0]+M*V-v,D[1]+k*V-S);I<N&&(N=I,A=[0,0,0],A[T]=1-V,A[g]=V)}}let R=m1(A[0],A[1],A[2]);R.some((N,T)=>N!==i[T])&&r(R)},x=(w,h)=>{let v=qr(i.map((S,y)=>({id:String(y),label:t[y],amount:S})),String(w),h);r([v[0].amount,v[1].amount,v[2].amount])};return(0,J.jsxs)("fieldset",{className:"sl-tradeoff",disabled:o,children:[(0,J.jsx)("legend",{children:e}),(0,J.jsxs)("svg",{ref:s,viewBox:`-8 -8 116 ${_n+16}`,"aria-hidden":!0,onPointerDown:w=>{o||w.button||(w.currentTarget.setPointerCapture(w.pointerId),b(w))},onPointerMove:w=>!o&&w.currentTarget.hasPointerCapture(w.pointerId)&&b(w),children:[(0,J.jsx)("path",{className:"sl-tradeoff-pad",d:`M50 0 0 ${_n}H100Z`}),(0,J.jsx)("path",{className:"sl-tradeoff-grid",d:`M50 0 50 ${_n}M0 ${_n} 75 ${_n/2}M100 ${_n} 25 ${_n/2}`}),[[50,0],[0,_n],[100,_n]].map(([w,h],v)=>(0,J.jsx)("path",{className:"sl-tradeoff-pull",d:`M${w} ${h} ${f} ${d}`,style:{opacity:.16+i[v]/120}},v)),(0,J.jsx)("circle",{cx:f,cy:d,r:"4.6"})]}),(0,J.jsx)("div",{children:t.map((w,h)=>(0,J.jsxs)("label",{style:{"--v":i[h]+"%"},children:[(0,J.jsx)("span",{children:w}),(0,J.jsxs)("span",{"aria-hidden":!0,children:[i[h],"%"]}),(0,J.jsx)("input",{type:"range",min:0,max:100,value:i[h],"aria-label":w,"aria-valuetext":i[h]+" percent",onChange:v=>x(h,v.target.valueAsNumber)})]},w))})]})}function Lh({label:e,depths:t,value:n,defaultValue:a=0,onValueChange:l}){let[o,i]=oe(n,a,l),r=ke(o,0,Math.max(t.length-1,0)),s=(0,ht.useId)(),u=(0,ht.useRef)(null),c=(0,ht.useRef)(0),p=t[r]?.text??"";te(()=>{let d=u.current,b=d.offsetHeight,x=c.current;if(c.current=b,!x||x===b||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let w=d.animate([{height:x+"px"},{height:b+"px"}],{duration:240,easing:"cubic-bezier(.3,.7,.2,1)"});return()=>w.cancel()},[r]);let f=d=>{let b=Math.round(d.trim().split(/\s+/).length/230*60);return b<60?`${Math.max(5,Math.ceil(b/5)*5)} sec`:`${Math.round(b/60)} min`};return(0,J.jsxs)("section",{className:"sl-gist","aria-label":e,children:[(0,J.jsx)("div",{role:"radiogroup","aria-label":`${e}, length`,children:t.map((d,b)=>(0,J.jsxs)("label",{"data-past":b<=r,children:[(0,J.jsx)("input",{type:"radio",name:s,checked:b===r,onChange:()=>i(b)}),(0,J.jsx)("i",{"aria-hidden":!0}),(0,J.jsx)("span",{children:d.label}),(0,J.jsx)("small",{children:f(d.text)})]},d.label))}),(0,J.jsx)("div",{ref:u,className:"sl-gist-body","aria-live":"polite",children:(0,J.jsx)("div",{className:"sl-swap",children:p.split(/\n\s*\n/).map((d,b)=>(0,J.jsx)("p",{children:d},b))},r)})]})}function Ph({label:e,moments:t,children:n,onRestore:a}){let l=t.length-1,[o,i]=(0,ht.useState)(null),r=(0,ht.useRef)(null),s=o===null?l:t.findIndex(b=>b.id===o),u=s<0?l:s,c=t[u];if(!c)return null;let p=u===l,f=b=>i(b>=l?null:t[b].id);return(0,J.jsxs)("section",{className:"sl-rewind","aria-label":e,"data-live":p,onKeyDown:b=>{b.key==="Escape"&&!p&&(b.preventDefault(),b.stopPropagation(),i(null))},children:[(0,J.jsx)("div",{className:"sl-rewind-view",children:n(c.value,c)}),(0,J.jsxs)("div",{className:"sl-rewind-bar",style:{"--at":l?u/l:1},children:[(0,J.jsxs)("div",{"aria-hidden":!0,children:[t.map((b,x)=>(0,J.jsx)("i",{"data-past":x<=u,style:{"--i":l?x/l:1}},b.id)),(0,J.jsx)("b",{})]}),(0,J.jsx)("input",{ref:r,type:"range",min:0,max:l,value:u,disabled:!l,"aria-label":`${e}, history`,"aria-valuetext":[p?"Now":c.when,c.who,c.note].filter(Boolean).join(", "),onChange:b=>f(b.target.valueAsNumber)})]}),(0,J.jsxs)("footer",{children:[(0,J.jsx)(dh,{size:16}),(0,J.jsxs)("p",{children:[(0,J.jsx)("strong",{children:p?"Now":c.when}),(0,J.jsx)("span",{children:[c.who,c.note].filter(Boolean).join(" \xB7 ")})]}),!p&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(X,{tone:"quiet",onClick:()=>{i(null),r.current?.focus()},children:"Back to now"}),(0,J.jsx)(X,{tone:"act",onClick:()=>{a(c),i(null),r.current?.focus()},children:"Restore"})]})]})]})}P();P();var Kt={Select:{module:"choice",description:"One of a few, all in view. Slide across it.",category:"Choose",keywords:"segmented control choose one of three options single choice switch between visible choices",primitives:["Fuse"],usage:"Use two to six short, visible choices. Switch to Picker when labels take too much space."},Picker:{module:"choice",description:"The classic select. The list stays joined to its field.",category:"Choose",keywords:"dropdown list choose one option collapsed select",primitives:["Joined"],usage:"Keep a single selection compact. Use Combobox when people need to filter the list."},"Multi Select":{module:"choice",description:"Any of a few. Press and sweep for several.",category:"Choose",keywords:"choose several options checkbox pills",primitives:["Fuse"],usage:"Show a few independent choices together. Use Multi Combobox for long lists."},Combobox:{module:"choice",description:"Type to narrow 10,000 names.",category:"Choose",keywords:"autocomplete typeahead search thousands of customers searchable dropdown",primitives:["Joined"],usage:"Let someone find one item by typing a name or identifier."},"Multi Combobox":{module:"choice",description:"Pick many from thousands, kept as tags.",category:"Choose",keywords:"autocomplete multiselect tags chips search many customers",primitives:["Joined","useGlide"],usage:"Use a searchable list when people need to collect several items and review their tags."},Checkbox:{module:"choice",description:"The tick draws itself. Mixed state too.",category:"Choose",keywords:"tick consent agree mixed boolean",primitives:[],usage:"Ask for consent or include an optional extra before submission."},"Radio Group":{module:"choice",description:"One of several, with explanations.",category:"Choose",keywords:"choose one of three options radio buttons single choice with explanations",primitives:["Fuse"],usage:"Show mutually exclusive choices with a hint explaining each trade-off."},Switch:{module:"choice",description:"The thumb slides over and draws a tick.",category:"Choose",keywords:"toggle setting enable disable boolean",primitives:[],usage:"Apply a binary setting immediately, such as enabling notifications."},Toggle:{module:"action",description:"A button that stays down.",category:"Choose",keywords:"",primitives:[],usage:"Keep one tool active until it is pressed again."},"Toggle Group":{module:"choice",description:"Several can be on.",category:"Choose",keywords:"segmented buttons multiple",primitives:["Fuse"],usage:"Group independent toolbar states, such as bold and italic."},"Native Select":{module:"choice",description:"The system picker in a matching field.",category:"Choose",keywords:"dropdown system options",primitives:[],usage:"Use the platform picker when familiar mobile behavior matters more than custom rows."},Form:{module:"form",description:"Answers take color and join. Mistakes stand apart.",category:"Fill in",keywords:"validation submit errors",primitives:["Fuse","Reveal"],usage:"Guide people through several validated answers with a shared submit action."},Sentence:{module:"sentence",description:"A form you read. Color runs through the words as you answer.",category:"Fill in",keywords:"collect information conversationally inline natural language form",primitives:["Fuse","Joined"],usage:"Collect a few values in the context of a readable request."},Field:{module:"text",description:"Name, field and note, wired up for screen readers.",category:"Fill in",keywords:"validation label hint error",primitives:[],usage:"Wrap a control to associate its label, help and validation message."},Input:{module:"text",description:"Clears itself and shows a hidden password.",category:"Fill in",keywords:"textbox password email",primitives:[],usage:"Collect a single line of text, email or password."},"Input Group":{module:"text",description:"An icon, unit or button inside the field.",category:"Fill in",keywords:"",primitives:[],usage:"Show a fixed unit or an adjacent action within a text control."},Textarea:{module:"text",description:"Grows with the text.",category:"Fill in",keywords:"multiline comment",primitives:[],usage:"Collect notes that may wrap onto several lines."},"Input OTP":{module:"text",description:"One-time codes, one real field.",category:"Fill in",keywords:"verification pin one time password code",primitives:[],usage:"Collect a short verification code while preserving paste and autofill."},Label:{module:"text",description:"A name for a control.",category:"Fill in",keywords:"",primitives:[],usage:"Associate standalone label text with an input by matching htmlFor and id."},Slider:{module:"number",description:"The value rises out of the thumb while you drag.",category:"Fill in",keywords:"range number drag",primitives:[],usage:"Adjust a bounded quantity visually. Enable typed input when precision matters."},Tape:{module:"number",description:"A dial you flick, for long ranges on touch screens.",category:"Fill in",keywords:"select a large number on mobile wheel dial",primitives:[],usage:"Navigate a wide numeric range with touch gestures."},"Date Picker":{module:"date",description:"Type a date, or open the calendar.",category:"Fill in",keywords:"calendar date input",primitives:["Fuse","Joined"],usage:"Offer typed date entry alongside a calendar."},"Time Input":{module:"date",description:"Type a time or choose hours and minutes.",category:"Fill in",keywords:"clock hours minutes",primitives:["Joined"],usage:"Capture a local time with optional business-hour limits."},"Date Range":{module:"date",description:"Two presses, and the days join.",category:"Fill in",keywords:"period interval days",primitives:["Fuse","Joined"],usage:"Choose two endpoints for a trip, project or reporting period."},Calendar:{module:"date",description:"Jump by month or year, then choose a day.",category:"Fill in",keywords:"",primitives:["Fuse"],usage:"Keep dates visible while planning around nearby days."},Button:{module:"action",description:"Runs async work and says how it went.",category:"Act",keywords:"",primitives:["useMorph"],usage:"Run a direct action and report progress or failure on the trigger."},"Button Group":{module:"action",description:"Preview a choice before applying it.",category:"Act",keywords:"",primitives:[],usage:"Give each button a value and set aria-pressed on the current choice. With onPreview, hover or use the arrow keys to try an option. Click or press Enter to apply it."},"Dropdown Menu":{module:"action",description:"A menu that grows out of its button.",category:"Act",keywords:"actions menu dropdown",primitives:["Joined"],usage:"Press and slide to choose an action in one gesture. Destructive actions require a separate click. Add hints to show what will change."},Menubar:{module:"action",description:"A row of menus.",category:"Act",keywords:"",primitives:["Joined"],usage:"Organize several groups of desktop commands in a horizontal bar."},"Context Menu":{module:"action",description:"Right-click: the menu grows from that point.",category:"Act",keywords:"",primitives:[],usage:"Offer shortcuts on an object alongside a visible alternative."},"Alert Dialog":{module:"action",description:"Confirm a decision with a safe default and optional undo.",category:"Act",keywords:"confirm a dangerous action remove delete warning modal",primitives:["useMorph"],usage:"Use review to let people change the selection. Disable confirmation when it is empty and reset it on dismissal."},Command:{module:"choice",description:"Filter actions, move with the arrow keys and run with Enter.",category:"Act",keywords:"command palette quick search shortcuts",primitives:[],usage:"Search available actions or destinations from one keyboard-friendly list."},Popover:{module:"fold",description:"More about something, joined to its words.",category:"Open",keywords:"edit without leaving the page contextual popup",primitives:["Joined"],usage:"Show a short contextual explanation or small editor next to its trigger."},Tooltip:{module:"fold",description:"A short note on hover, focus or touch.",category:"Open",keywords:"hint help hover",primitives:["Joined"],usage:"Explain a compact control without hiding essential instructions."},"Hover Card":{module:"fold",description:"A card about a person or thing. Press to open.",category:"Open",keywords:"",primitives:["Joined"],usage:"Reveal a short profile or preview without navigating away."},Accordion:{module:"fold",description:"Sections that open in place.",category:"Open",keywords:"faq expand collapse sections",primitives:["Reveal"],usage:"Group several expandable answers under scannable headings."},Collapsible:{module:"fold",description:"One section that opens in place.",category:"Open",keywords:"",primitives:["Reveal"],usage:"Keep optional details out of the initial reading path."},Dialog:{module:"stage",description:"Focus on a task. Drag the header to return.",category:"Open",keywords:"modal popup window task overlay",primitives:[],usage:"Pause the current task for a focused review. Place it inside Stage."},Sheet:{module:"stage",description:"Shares the room, so both sides stay usable.",category:"Open",keywords:"edit without leaving the page side panel inspector",primitives:[],usage:"Keep supporting information beside the main task in a Stage."},Drawer:{module:"stage",description:"Shares the room from below.",category:"Open",keywords:"bottom sheet mobile overlay",primitives:[],usage:"Open a secondary task from the bottom of a Stage."},Tabs:{module:"panels",description:"The open tab and its panel are one shape.",category:"Move around",keywords:"switch sections navigation",primitives:[],usage:"Switch between peer panels without leaving the current context."},"Navigation Menu":{module:"panels",description:"Links for a site, with groups.",category:"Move around",keywords:"",primitives:["Fuse","Joined"],usage:"Group destinations in a site header."},Breadcrumb:{module:"panels",description:"Where you are and the way back.",category:"Move around",keywords:"path hierarchy",primitives:[],usage:"Show the path from a nested page back to its parents."},Pagination:{module:"panels",description:"The current page says how many there are.",category:"Move around",keywords:"",primitives:[],usage:"Split a large result set into individually addressable pages."},Sidebar:{module:"stage",description:"Folds to icons.",category:"Move around",keywords:"navigation rail",primitives:["Fuse"],usage:"Keep application destinations available beside the current workspace."},Carousel:{module:"panels",description:"Native scrolling with Previous and Next.",category:"Move around",keywords:"slides gallery",primitives:[],usage:"Browse a horizontal sequence of related cards."},Resizable:{module:"stage",description:"Drag the bar, or use arrow keys.",category:"Move around",keywords:"split panes divider",primitives:[],usage:"Let people divide the available space between two working panes."},"Scroll Area":{module:"show",description:"Native scrolling, thin bar.",category:"Move around",keywords:"overflow scrollbars",primitives:[],usage:"Constrain long content while retaining native scrolling."},"Data Table":{module:"table",description:"Rows open in place. Neighbors join when picked.",category:"See data",keywords:"grid sortable virtualized rows bulk selection",primitives:[],usage:"Use virtual rows for large datasets, selection or expandable details."},Table:{module:"table",description:"For small, plain tables.",category:"See data",keywords:"",primitives:[],usage:"Use semantic headers and cells for a small static dataset."},Chart:{module:"show",description:"The caption reads the bar you point at.",category:"See data",keywords:"bar graph visualization",primitives:[],usage:"Compare a short sequence of measurements with readable labels."},Trace:{module:"chat",description:"What ran, when and for how long.",category:"See data",keywords:"ai tool calls timeline",primitives:["Reveal"],usage:"Explain the duration and order of steps in a job or tool call."},Progress:{module:"number",description:"How far, or just that it is moving.",category:"See data",keywords:"loading percentage status",primitives:[],usage:"Show completion when a task has a measurable total. Omit value for an unknown duration."},"Message Scroller":{module:"chat",description:"Stays at the newest unless you scroll up.",category:"Talk",keywords:"chat thread history",primitives:[],usage:"Follow new messages while preserving the position of someone reading older ones."},Message:{module:"chat",description:"Who, what and when.",category:"Talk",keywords:"",primitives:[],usage:"Show an attributed contribution with its time and sender."},Bubble:{module:"chat",description:"One message body.",category:"Talk",keywords:"",primitives:[],usage:"Group a short passage within a conversation."},Marker:{module:"chat",description:"A quiet line in a conversation.",category:"Talk",keywords:"",primitives:[],usage:"Separate dates, participants or other changes in a transcript."},Attachment:{module:"chat",description:"A file, its progress, and Remove.",category:"Talk",keywords:"",primitives:[],usage:"Show the name and progress of an uploaded file."},Questionnaire:{module:"chat",description:"Answers fold into lines you can change.",category:"Talk",keywords:"collect information conversationally wizard survey chat",primitives:[],usage:"Collect answers one question at a time and let people revisit earlier choices."},Toast:{module:"report",description:"A temporary message in one of six screen positions.",category:"Talk",keywords:"notification temporary feedback snackbar undo",primitives:[],usage:"Acknowledge a completed action without interrupting the task. Keep critical errors visible inline."},Card:{module:"show",description:"A surface with a title.",category:"Build with",keywords:"",primitives:[],usage:"Give one subject a title and a contained surface."},Item:{module:"show",description:"A row with something on each side.",category:"Build with",keywords:"",primitives:[],usage:"Pair a primary label with metadata and an optional action."},Alert:{module:"show",description:"A plain statement on a soft tint.",category:"Build with",keywords:"notification banner warning error",primitives:[],usage:"Keep a warning or important update visible near the affected content."},Badge:{module:"show",description:"A short state, in words.",category:"Build with",keywords:"tag status pill",primitives:[],usage:"Summarize a status in a few words. Include text even when using color."},Avatar:{module:"show",description:"A photo, or initials.",category:"Build with",keywords:"",primitives:[],usage:"Identify a person with a photo and a fallback based on their name."},Typography:{module:"show",description:"Headings and text that belong together.",category:"Build with",keywords:"",primitives:[],usage:"Apply a consistent hierarchy to a block of prose."},"Code Block":{module:"show",description:"Code with Copy.",category:"Build with",keywords:"copy snippet syntax",primitives:[],usage:"Provide a command or source example with a copy action."},Empty:{module:"show",description:"What to do when there is nothing.",category:"Build with",keywords:"",primitives:[],usage:"Explain an empty result and offer a useful next step."},Kbd:{module:"show",description:"A key.",category:"Build with",keywords:"",primitives:[],usage:"Show a shortcut next to the action it activates."},Spinner:{module:"show",description:"Three slats pulse in sequence while work continues.",category:"Build with",keywords:"loading busy waiting",primitives:[],usage:"Indicate short waits without a known completion percentage."},Skeleton:{module:"show",description:"Holds the space while loading.",category:"Build with",keywords:"loading placeholder shimmer",primitives:[],usage:"Reserve the expected shape of content while it loads."},Separator:{module:"show",description:"A line.",category:"Build with",keywords:"",primitives:[],usage:"Separate unrelated groups without introducing another heading."},"Aspect Ratio":{module:"show",description:"Keeps a shape while the width changes.",category:"Build with",keywords:"",primitives:[],usage:"Reserve stable proportions for media across screen sizes."},Direction:{module:"show",description:"Right-to-left layouts.",category:"Build with",keywords:"rtl language",primitives:[],usage:"Set text flow for localized content in a subtree."},"Proof Compare":{module:"review",description:"Slide across two versions of the same work.",category:"Review",keywords:"wipe image overlay compare before after designs revisions proof",primitives:["Wipe"],usage:"Compare two aligned visual layers. Drag the divider or use the arrow keys. Describe both versions in their captions."},"Revision Field":{module:"review",description:"Edit a saved value with a visible checkpoint.",category:"Review",keywords:"draft edit undo revert apply discard inline revision",primitives:["useCheckpoint"],usage:"Review a proposed change alongside its previous value. Apply to establish a checkpoint or discard the draft."},Allocation:{module:"review",description:"Lock a share and redistribute the rest.",category:"Review",keywords:"budget split rebalance fixed total distribute resources quantities",primitives:["rebalance"],usage:"Divide a fixed number of units among several recipients. Lock the quantities that must stay unchanged."},Foresight:{module:"foresee",description:"See what a button will change before you press it.",category:"Decide",keywords:"preview consequence impact what if effect before action dry run hover outcome",primitives:[],usage:"Wrap an action in Preview and the numbers it affects in Outcome. Use it when an action moves totals people care about."},Estimate:{module:"foresee",description:"A guess, and how sure you are of it.",category:"Decide",keywords:"range uncertainty confidence planning forecast three point low likely high",primitives:[],usage:"Ask for a spread instead of one false exact number. Include the unit in format."},Tradeoff:{module:"foresee",description:"Three priorities that compete for the same 100%.",category:"Decide",keywords:"triangle ternary balance weights priorities good fast cheap mix",primitives:["rebalance"],usage:"Use it when more of one thing has to mean less of another. Name three things people can weigh against each other."},Gist:{module:"foresee",description:"One text, at the length you have time for.",category:"Decide",keywords:"summary tldr semantic zoom reading time short long ai digest",primitives:[],usage:"Write each length to stand on its own, shortest first. It suits reports, release notes and generated summaries."},Rewind:{module:"foresee",description:"Scrub back through what something used to be.",category:"Decide",keywords:"version history timeline restore undo time travel scrubber revisions",primitives:[],usage:"Let people look at earlier versions safely. Restoring adds a new version, so nothing is lost."},Arrange:{module:"arrange",description:"A list people put in their own order.",category:"Arrange",keywords:"sortable reorder drag drop ranking priority list",primitives:["useCarry"],usage:"Use it for short lists where order carries meaning. Add numbers when people are ranking."},Tree:{module:"arrange",description:"Pages inside pages.",category:"Arrange",keywords:"hierarchy nested outline file explorer folders navigation",primitives:[],usage:"Show structure people already think of as nested. Keep the path to the current page open."},Board:{module:"arrange",description:"Cards that move between named columns.",category:"Arrange",keywords:"kanban columns drag drop workflow status pipeline trello",primitives:["useCarry"],usage:"Show work by stage. Keep columns few and card titles short."}};var cn=Object.keys(Kt),Ba=e=>e.toLowerCase().replaceAll(" ","-"),rl=e=>"#components/"+Ba(e),ko=e=>e.replaceAll(" ",""),zl=e=>e.toLowerCase().replace(/[\s_-]/g,""),_h=[...new Set(cn.map(e=>Kt[e].category))].map(e=>[e,cn.filter(t=>Kt[t].category===e)]),_T=cn.map(e=>{let{keywords:t,description:n,usage:a,category:l,primitives:o}=Kt[e];return{n:e,title:zl(e),aliases:zl(t),body:zl([n,a,l,...o].join(" "))}});function Uh(e,t=cn){let n=new Set(t),a=zl(e);if(!a)return _h.map(([i,r])=>[i,r.filter(s=>n.has(s))]).filter(([,i])=>i.length);let l=e.toLowerCase().split(/[^a-z0-9]+/).filter(i=>i&&!["a","an","the","of","to","for","i","want","with","and","in"].includes(i)),o=_T.filter(({n:i})=>n.has(i)).map(({n:i,title:r,aliases:s,body:u})=>{let c=r===a?100:r.startsWith(a)?90:r.includes(a)?80:s.includes(a)?70:u.includes(a)?60:l.length&&l.every(p=>r.includes(p)||s.includes(p)||u.includes(p))?40:0;return{n:i,score:c}}).filter(i=>i.score).sort((i,r)=>r.score-i.score);return o.length?[["Results",o.map(i=>i.n)]]:[]}var Tn=ce;function Gh(e){let t=Tn.examples[e].split("= {}")[0];return Object.fromEntries([...t.matchAll(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g)].map(([,n,a])=>[n,JSON.parse(a)]))}function Od(e,t={}){let n=ko(e);return Tn.examples[n].replace(/(export function \w+\()([^]*?)(\) \{)/,(l,o,i,r)=>o+i.replace(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g,(s,u)=>Object.hasOwn(t,u)?u+" = "+JSON.stringify(t[u]):s)+r)}P();var Tu=(()=>{let e=7;return()=>(e=e*16807%2147483647)/2147483647})(),qh=e=>e[Math.floor(Tu()*e.length)],UT=["North","Harbour","Olive","Paper","Stone","Linden","Copper","Maple","River","Salt","Field","Glass","Cedar","Union","Marble","Hazel","Signal","Quarry","Tidal","Ember"],GT=["Studio","Press","Gallery","Books","Theatre","Cafe","Records","School","Museum","Market"],Mo=Array.from({length:1e4},(e,t)=>({value:`c${t}`,label:`${UT[t%20]} ${GT[Math.floor(t/20)%10]} ${Math.floor(t/200)+1}`,hint:qh(["Tirana","Durres","Vlore","Shkoder","Korce"])})),Dd=Array.from({length:1e4},(e,t)=>{let n=10+Math.floor(Tu()*490);return{id:`P-${1e4+t}`,customer:Mo[Math.floor(Tu()*400)].label,item:qh(["Poster 500 by 700","Programme, 24 pages","Postcard set","Book jacket","Menu, folded","Exhibition label"]),copies:n,total:Math.round(n*(1.4+Tu()*5)),status:qh(["Queued","Printing","Shipped"]),due:new Date(Date.UTC(2027,0,4+Math.floor(Tu()*80))).toISOString().slice(0,10)}}),Bd=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((e,t)=>({label:e,value:[320,410,385,520,610,240,90][t]}));var Mu={};Gd(Mu,{Accordion:()=>IT,AccordionControlled:()=>qT,Alert:()=>XT,AlertDialog:()=>Ih,Allocation:()=>ku,Arrange:()=>Fh,AspectRatio:()=>jT,Attachment:()=>FT,Avatar:()=>JT,Badge:()=>KT,Board:()=>Jh,Breadcrumb:()=>YT,Bubble:()=>QT,Button:()=>ZT,ButtonGroup:()=>Xh,Calendar:()=>WT,CalendarControlled:()=>$T,Card:()=>e2,Carousel:()=>t2,Carry:()=>JE,Chart:()=>n2,Checkbox:()=>l2,CheckboxControlled:()=>a2,Checkpoint:()=>jE,Cluster:()=>VE,ClusterControlled:()=>HE,CodeBlock:()=>o2,Collapsible:()=>r2,CollapsibleControlled:()=>i2,Collection:()=>zE,CollectionControlled:()=>BE,Combobox:()=>u2,ComboboxControlled:()=>s2,Command:()=>c2,ContextMenu:()=>d2,DataTable:()=>f2,DatePicker:()=>g2,DatePickerControlled:()=>h2,DateRange:()=>TE,DateRangeControlled:()=>wE,Dialog:()=>b2,Direction:()=>v2,Drawer:()=>y2,DropdownMenu:()=>jh,Empty:()=>S2,Estimate:()=>Qh,Field:()=>C2,Foresight:()=>Yh,Form:()=>vE,Fuse:()=>UE,Gist:()=>$h,Glide:()=>IE,HoverCard:()=>x2,Inline:()=>DE,Input:()=>T2,InputControlled:()=>w2,InputGroup:()=>N2,InputGroupControlled:()=>E2,InputOTP:()=>M2,InputOTPControlled:()=>k2,Item:()=>R2,Joined:()=>GE,Kbd:()=>A2,Label:()=>O2,Marker:()=>D2,Menubar:()=>B2,Message:()=>z2,MessageScroller:()=>H2,Morph:()=>qE,MultiCombobox:()=>xE,MultiComboboxControlled:()=>CE,MultiSelect:()=>SE,MultiSelectControlled:()=>yE,NativeSelect:()=>L2,NativeSelectControlled:()=>V2,NavigationMenu:()=>P2,Pagination:()=>U2,PaginationControlled:()=>_2,Picker:()=>NE,PickerControlled:()=>EE,Popover:()=>G2,Pressable:()=>LE,Progress:()=>q2,ProofCompare:()=>Eu,Questionnaire:()=>I2,RadioGroup:()=>j2,RadioGroupControlled:()=>X2,Rebalance:()=>FE,Resizable:()=>F2,Reveal:()=>PE,RevisionField:()=>Nu,Rewind:()=>Wh,ScrollArea:()=>J2,Select:()=>Y2,SelectControlled:()=>K2,Sentence:()=>kE,Separator:()=>Q2,Sheet:()=>Z2,Sidebar:()=>$2,Skeleton:()=>W2,Slider:()=>tE,SliderControlled:()=>eE,Spinner:()=>nE,Stack:()=>OE,Surface:()=>AE,Switch:()=>lE,SwitchControlled:()=>aE,Table:()=>oE,Tabs:()=>rE,TabsControlled:()=>iE,Tape:()=>RE,TapeControlled:()=>ME,Textarea:()=>uE,TextareaControlled:()=>sE,TimeInput:()=>p2,TimeInputControlled:()=>m2,Toast:()=>cE,Toggle:()=>fE,ToggleControlled:()=>dE,ToggleGroup:()=>pE,ToggleGroupControlled:()=>mE,Tooltip:()=>hE,Trace:()=>gE,Tradeoff:()=>Zh,Tree:()=>Kh,Typography:()=>bE,VisuallyHidden:()=>_E,Wipe:()=>XE});P();var j=U(Re(),1);var E=U(Q(),1);function qT({multiple:e=!1}={}){let[t,n]=(0,j.useState)(["a"]);return(0,E.jsx)(wr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,value:t,onValueChange:n})}function IT({multiple:e=!1}={}){return(0,E.jsx)(wr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,defaultValue:["a"]})}function XT({title:e="Press 2 is offline"}={}){let[t,n]=(0,j.useState)(!1);return(0,E.jsx)(Ol,{title:t?"Job moved to press 1":e,tone:t?"plain":"warn",action:(0,E.jsx)(X,{onClick:()=>n(!t),children:t?"Undo":"Move job"}),children:t?"Printing can resume.":"Move the job to press 1 to continue."})}function Ih({question:e="Delete selected proofs?"}={}){let t=["Cover","Insert","Index"],[n,a]=(0,j.useState)(t),[l,o]=(0,j.useState)(0),i=n.length;return(0,E.jsx)(hh,{icon:(0,E.jsx)(ho,{}),label:"Delete 3 proofs",question:e,description:"Uncheck a proof to keep it in review. You can undo the deletion.",review:t.map((r,s)=>{let u=n.includes(r);return(0,E.jsxs)(on,{checked:u,hint:u?"Delete":"Keep",onChange:()=>a(u?n.filter(c=>c!==r):[...n,r]),children:[(0,E.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 48 60",width:"40",height:"50",fill:"currentColor",children:[(0,E.jsx)("rect",{width:"48",height:"60",rx:"3",opacity:".12"}),(0,E.jsx)("path",{d:"M6 7h17v3H6zm0 6h10v2H6z"}),[0,1,2,3].map(c=>(0,E.jsx)("path",{d:["M5 52 24 24 43 52","M6 53V22h36","M5 38q19 -32 38 0q-19 32 -38 0"][s],transform:`translate(24 38) scale(${1-.21*c}) translate(-24 -38)`,stroke:"currentColor",strokeWidth:"2",fill:"none"},c))]}),r]},r)}),confirm:`Delete ${i}`,confirmDisabled:!i,done:`${l} ${l===1?"proof":"proofs"} deleted`,onDismiss:()=>a(t),onConfirm:()=>o(i),onUndo:()=>{o(0),a(t)}})}function jT({text:e="Ready for review"}={}){return(0,E.jsx)(mu,{ratio:16/9,children:e})}function FT({name:e="cover.png",progress:t=62}={}){return(0,E.jsx)(_r,{name:e,progress:t})}function JT({text:e="Mara Hoti"}={}){return(0,E.jsx)($n,{name:e})}function KT({text:e="Shipped",warning:t=!1}={}){return(0,E.jsx)(un,{tone:t?"warn":"good",children:e})}function YT({text:e="Orders"}={}){return(0,E.jsx)(du,{items:[{label:e,href:"#orders"},{label:"P-10004"}]})}function QT({text:e="The red looks heavy."}={}){return(0,E.jsx)(Pr,{children:e})}function ZT({text:e="Save",disabled:t=!1,quiet:n=!1}={}){return(0,E.jsx)(X,{disabled:t,tone:n?"quiet":"act",onRun:async()=>"Saved",children:e})}function Xh({label:e="Align"}={}){let[t,n]=(0,j.useState)("Left"),[a,l]=(0,j.useState)(null),o=a??t,i=o==="Left"?0:o==="Center"?.5:1;return(0,E.jsxs)("div",{style:{display:"grid",justifyItems:"center",gap:"var(--sl-space-3)",maxWidth:"100%"},children:[(0,E.jsxs)("svg",{"aria-hidden":"true",width:"100%",height:"64",viewBox:"0 0 200 64",fill:"currentColor",children:[(0,E.jsx)("path",{d:"M1 1v62M100 1v62M199 1v62",stroke:"var(--sl-hair)",strokeDasharray:"2 3"}),[72,152,124,92].map((r,s)=>(0,E.jsx)("rect",{x:"7",y:s?s*10+18:7,width:r,height:s?5:12,rx:"2",fill:s?"var(--sl-mute)":"var(--sl-act)",opacity:s?.65:1,style:{transform:`translateX(${(186-r)*i}px)`,transition:"transform var(--sl-mid) var(--sl-bouncy)"}},r))]}),(0,E.jsx)(ph,{label:e,onPreview:l,children:["Left","Center","Right"].map(r=>(0,E.jsx)(X,{value:r,"aria-pressed":t===r,onClick:()=>n(r),children:r},r))})]})}function $T({mondayFirst:e=!0}={}){let[t,n]=(0,j.useState)("2027-01-14");return(0,E.jsx)(si,{weekStart:e?1:0,value:t,onValueChange:n})}function WT({mondayFirst:e=!0}={}){return(0,E.jsx)(si,{weekStart:e?1:0,defaultValue:"2027-01-14"})}function e2({title:e="Cotton rag"}={}){return(0,E.jsx)(ui,{title:e,children:"Ready for review"})}function t2({text:e="Cotton"}={}){return(0,E.jsx)(uu,{label:"Papers",itemWidth:180,children:[e,"Kraft","Card"].map(t=>(0,E.jsx)(ui,{title:t},t))})}function n2({text:e="Prints"}={}){return(0,E.jsx)(di,{title:e,data:[{label:"Mon",value:300},{label:"Tue",value:480}]})}function a2({disabled:e=!1}={}){let[t,n]=(0,j.useState)(!0);return(0,E.jsx)(on,{hint:"A PDF by email",disabled:e,checked:t,onChange:a=>n(a.target.checked),children:"Send a proof"})}function l2({disabled:e=!1}={}){return(0,E.jsx)(on,{hint:"A PDF by email",disabled:e,defaultChecked:!0,children:"Send a proof"})}function o2({text:e="npm run check"}={}){return(0,E.jsx)(st,{title:"Terminal",code:e})}function i2({label:e="Shipping notes"}={}){let[t,n]=(0,j.useState)(!1);return(0,E.jsx)(xr,{label:e,open:t,onOpenChange:n,children:"Leave at reception"})}function r2({label:e="Shipping notes"}={}){return(0,E.jsx)(xr,{label:e,defaultOpen:!1,children:"Leave at reception"})}function s2({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)("Kraft");return(0,E.jsx)(wo,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function u2({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,E.jsx)(wo,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function c2({label:e="Actions"}={}){let[t,n]=(0,j.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(To,{label:e,items:a}),(0,E.jsx)("p",{role:"status",children:t})]})}function d2({label:e="Actions"}={}){let[t,n]=(0,j.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(nu,{label:e,items:a,children:(0,E.jsx)("div",{tabIndex:0,children:"Right-click this proof"})}),(0,E.jsx)("p",{role:"status",children:t})]})}function f2({selectable:e=!0,detail:t=!1}={}){return(0,E.jsx)(nl,{label:"Orders",selectable:e,detail:t?n=>(0,E.jsxs)("p",{children:["Proof for ",n.id]}):void 0,height:220,minWidth:220,rows:[{id:"P01"},{id:"P02"}],columns:[{key:"id",header:"Order",cell:n=>n.id}],rowKey:n=>n.id})}function m2({label:e="Pickup time"}={}){let[t,n]=(0,j.useState)("14:30");return(0,E.jsx)(No,{label:e,value:t,onValueChange:n})}function p2({label:e="Pickup time"}={}){return(0,E.jsx)(No,{label:e,defaultValue:"14:30"})}function h2({label:e="Due"}={}){let[t,n]=(0,j.useState)("2027-01-14");return(0,E.jsx)(Hr,{label:e,value:t,onValueChange:n})}function g2({label:e="Due"}={}){return(0,E.jsx)(Hr,{label:e,defaultValue:"2027-01-14"})}function b2({title:e="Review proof"}={}){let[t,n]=(0,j.useState)(!1),[a,l]=(0,j.useState)(!1);return(0,E.jsx)("div",{style:{height:360},children:(0,E.jsxs)(Eo,{title:"Orders",children:[(0,E.jsx)(X,{onClick:()=>n(!0),children:"Open dialog"}),a&&(0,E.jsx)("p",{role:"status",children:"Proof approved"}),(0,E.jsx)(Br,{title:e,open:t,onOpenChange:n,footer:(0,E.jsx)(X,{tone:"act",onClick:()=>{l(!a),n(!1)},children:a?"Reopen proof":"Approve proof"}),children:(0,E.jsx)("p",{children:"Studio poster \xB7 100 copies on cotton rag"})})]})})}function v2({rtl:e=!0}={}){return(0,E.jsx)(bu,{dir:e?"rtl":"ltr",children:(0,E.jsx)("p",{children:"\u0645\u0631\u062D\u0628\u0627 Slat"})})}function y2({title:e="Pickup time"}={}){let[t,n]=(0,j.useState)(!1),[a,l]=(0,j.useState)("14:30");return(0,E.jsx)("div",{style:{height:360},children:(0,E.jsxs)(Eo,{title:"Orders",children:[(0,E.jsx)(X,{onClick:()=>n(!0),children:"Open drawer"}),(0,E.jsxs)("p",{children:["Pickup \xB7 ",a]}),(0,E.jsx)(ou,{title:e,open:t,onOpenChange:n,footer:(0,E.jsx)(X,{tone:"act",onClick:()=>n(!1),children:"Done"}),children:(0,E.jsx)(No,{label:"Pickup time",value:a,onValueChange:l})})]})})}function jh({label:e="Actions"}={}){let[t,n]=(0,j.useState)(1),[a,l]=(0,j.useState)(!1),[o,i]=(0,j.useState)(null),r=(s,u)=>{i([t,a]),n(s),l(u)};return(0,E.jsxs)("div",{style:{display:"grid",gap:"var(--sl-space-2)",justifyItems:"center"},children:[(0,E.jsx)(So,{slide:!0,label:e,items:[{label:"Copy",icon:(0,E.jsx)(ai,{}),hint:`${t} \u2192 ${t+1} proofs`,onSelect:()=>r(t+1,a)},{label:"Move",icon:(0,E.jsx)(yr,{}),hint:a?"Archive \u2192 Review":"Review \u2192 Archive",disabled:!t,onSelect:()=>r(t,!a)},{label:"Remove",tone:"danger",icon:(0,E.jsx)(ho,{}),hint:`${t} \u2192 ${Math.max(0,t-1)} remaining`,disabled:!t,onSelect:()=>r(t-1,a)}]}),(0,E.jsxs)("small",{role:"status",children:[t," ",t===1?"proof":"proofs"," in ",a?"archive":"review"]}),o&&(0,E.jsx)(X,{tone:"quiet",onClick:()=>{n(o[0]),l(o[1]),i(null)},children:"Undo"})]})}function S2({title:e="No proofs yet"}={}){return(0,E.jsx)(Oa,{title:e,children:"Ready for review"})}function C2({label:e="Name"}={}){return(0,E.jsx)(Jt,{label:e,hint:"As on the label",children:(0,E.jsx)(Ce,{maxLength:30})})}function x2({label:e="Mara Hoti"}={}){return(0,E.jsx)($s,{label:e,children:(0,E.jsx)(ma,{title:"Mara Hoti",hint:"Press room"})})}function w2({disabled:e=!1}={}){let[t,n]=(0,j.useState)("Mara");return(0,E.jsx)(Ce,{"aria-label":"Name",disabled:e,value:t,onChange:a=>n(a.target.value)})}function T2({disabled:e=!1}={}){return(0,E.jsx)(Ce,{"aria-label":"Name",disabled:e,defaultValue:"Mara"})}function E2({disabled:e=!1}={}){let[t,n]=(0,j.useState)("340");return(0,E.jsx)(Nr,{"aria-label":"Price",after:"EUR",disabled:e,value:t,onChange:a=>n(a.target.value)})}function N2({disabled:e=!1}={}){return(0,E.jsx)(Nr,{"aria-label":"Price",after:"EUR",disabled:e,defaultValue:"340"})}function k2({disabled:e=!1}={}){let[t,n]=(0,j.useState)("402");return(0,E.jsx)(kr,{"aria-label":"Code",disabled:e,value:t,onValueChange:n})}function M2({disabled:e=!1}={}){return(0,E.jsx)(kr,{"aria-label":"Code",disabled:e,defaultValue:"402"})}function R2({title:e="Press Room"}={}){return(0,E.jsx)(ma,{title:e,hint:"4 jobs",before:(0,E.jsx)($n,{name:"Press Room"})})}function A2({text:e="K"}={}){return(0,E.jsx)(Vr,{children:e})}function O2({text:e="Copies"}={}){let t=(0,j.useId)();return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(au,{htmlFor:t,children:e}),(0,E.jsx)(Ce,{id:t})]})}function D2({text:e="Mara joined"}={}){return(0,E.jsx)(vu,{children:e})}function B2({label:e="Actions"}={}){let[t,n]=(0,j.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(tu,{label:e,menus:[{label:e,items:a}]}),(0,E.jsx)("p",{role:"status",children:t})]})}function z2({from:e="Mara Hoti"}={}){return(0,E.jsx)(ol,{from:e,time:"14:02",children:"Hi"})}function H2({text:e="Hello"}={}){return(0,E.jsx)("div",{style:{height:160},children:(0,E.jsx)(yu,{label:"Chat",count:1,children:(0,E.jsx)(ol,{from:"Mara",children:e})})})}function V2({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)("Medium");return(0,E.jsx)(Or,{"aria-label":e,disabled:t,options:n,value:a,onChange:o=>l(o.target.value)})}function L2({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,E.jsx)(Or,{"aria-label":e,disabled:t,options:n,defaultValue:"Medium"})}function P2({text:e="Home"}={}){return(0,E.jsx)(cu,{label:"Site",items:[{label:e,href:"#home"},{label:"Install",href:"#install"}]})}function _2({pages:e=9}={}){let[t,n]=(0,j.useState)(1);return(0,E.jsx)(zr,{pages:e,page:t,onPageChange:n})}function U2({pages:e=9}={}){return(0,E.jsx)(zr,{pages:e,defaultPage:1})}function G2({label:e="300 gsm"}={}){return(0,E.jsx)(oi,{before:"Paper is ",label:e,children:(0,E.jsx)("p",{children:"About as thick as a postcard."})})}function q2({label:e="Blue plate",value:t=64,indeterminate:n=!1}={}){return(0,E.jsx)(da,{label:e,value:n?void 0:t})}function I2({text:e="Format?"}={}){let[t,n]=(0,j.useState)("");return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(fi,{questions:[{id:"a",ask:e,options:["Book","Poster"].map(a=>({label:a,value:a}))}],onDone:a=>n(a.a??"")}),(0,E.jsx)("p",{role:"status",children:t})]})}function X2({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)("Medium");return(0,E.jsx)(xo,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function j2({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,E.jsx)(xo,{label:e,disabled:t,options:n,defaultValue:"Medium"})}function F2({text:e="Files"}={}){return(0,E.jsx)("div",{style:{height:180},children:(0,E.jsx)(ru,{label:"Panes",start:e,end:"Preview"})})}function J2({text:e="Pass"}={}){return(0,E.jsx)(gu,{label:"Notes",style:{height:120},children:Array.from({length:12},(t,n)=>(0,E.jsxs)("p",{children:[e," ",n+1]},n))})}function K2({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(r=>({value:r,label:r})),[o,i]=(0,j.useState)("Medium");return(0,E.jsx)(gn,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function Y2({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(o=>({value:o,label:o}));return(0,E.jsx)(gn,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:"Medium"})}function Q2({text:e="Below"}={}){return(0,E.jsxs)("div",{children:["Above",(0,E.jsx)(pu,{}),e]})}function Z2({title:e="Paper stock"}={}){let[t,n]=(0,j.useState)(!1),[a,l]=(0,j.useState)("Cotton");return(0,E.jsx)("div",{style:{height:360},children:(0,E.jsxs)(Eo,{title:"Orders",children:[(0,E.jsx)(X,{onClick:()=>n(!0),children:"Open sheet"}),(0,E.jsxs)("p",{children:["Stock \xB7 ",a]}),(0,E.jsx)(lu,{title:e,open:t,onOpenChange:n,footer:(0,E.jsx)(X,{tone:"act",onClick:()=>n(!1),children:"Done"}),children:(0,E.jsx)(xo,{label:"Paper stock",value:a,onValueChange:l,options:["Cotton","Card","Kraft"].map(o=>({value:o,label:o}))})})]})})}function $2({text:e="Home"}={}){return(0,E.jsx)("div",{style:{height:260},children:(0,E.jsx)(iu,{label:"Main",groups:[{items:[{label:e,href:"#home"}]}]})})}function W2({width:e="60%"}={}){return(0,E.jsx)(ci,{width:e})}function eE({disabled:e=!1,typed:t=!1}={}){let[n,a]=(0,j.useState)(150);return(0,E.jsx)(Ra,{label:"Copies",max:500,step:10,disabled:e,typed:t,value:n,onValueChange:a})}function tE({disabled:e=!1,typed:t=!1}={}){return(0,E.jsx)(Ra,{label:"Copies",max:500,step:10,disabled:e,typed:t,defaultValue:150})}function nE({label:e="Loading"}={}){return(0,E.jsx)(hu,{label:e})}function aE({disabled:e=!1}={}){let[t,n]=(0,j.useState)(!1);return(0,E.jsx)(rn,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,checked:t,onCheckedChange:n})}function lE({disabled:e=!1}={}){return(0,E.jsx)(rn,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,defaultChecked:!1})}function oE({text:e="Cotton"}={}){return(0,E.jsxs)(ri,{"aria-label":"Papers",children:[(0,E.jsx)("thead",{children:(0,E.jsx)("tr",{children:(0,E.jsx)("th",{children:"Paper"})})}),(0,E.jsx)("tbody",{children:(0,E.jsx)("tr",{children:(0,E.jsx)("td",{children:e})})})]})}function iE({label:e="Order"}={}){let[t,n]=(0,j.useState)("p");return(0,E.jsx)(ii,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],value:t,onValueChange:n})}function rE({label:e="Order"}={}){return(0,E.jsx)(ii,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],defaultValue:"p"})}function sE({disabled:e=!1}={}){let[t,n]=(0,j.useState)("Leave at reception");return(0,E.jsx)(Ml,{"aria-label":"Notes",disabled:e,value:t,onChange:a=>n(a.target.value)})}function uE({disabled:e=!1}={}){return(0,E.jsx)(Ml,{"aria-label":"Notes",disabled:e,defaultValue:"Leave at reception"})}function cE({text:e="Proof archived"}={}){return(0,E.jsx)(E.Fragment,{children:(0,E.jsx)(X,{onClick:()=>Nd(e),children:"Notify"})})}function dE({disabled:e=!1}={}){let[t,n]=(0,j.useState)(!0);return(0,E.jsx)(yo,{disabled:e,pressed:t,onPressedChange:n,children:"Show grid"})}function fE({disabled:e=!1}={}){return(0,E.jsx)(yo,{disabled:e,defaultPressed:!0,children:"Show grid"})}function mE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,j.useState)(["Cotton","Kraft"]);return(0,E.jsx)(Rr,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function pE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,E.jsx)(Rr,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function hE({text:e="Grams per square metre"}={}){return(0,E.jsx)(Zs,{text:e,children:"300 gsm"})}function gE({text:e="Preflight"}={}){return(0,E.jsx)(Dl,{label:"Job",steps:[{id:"a",label:e,start:0,ms:200,detail:"Completed"}]})}function bE({text:e="Title"}={}){return(0,E.jsxs)(Lr,{children:[(0,E.jsx)("h3",{children:e}),(0,E.jsx)("p",{children:"Text"})]})}function vE({submit:e="Sign up"}={}){let[t,n]=(0,j.useState)("");return(0,E.jsx)(Bl,{label:"Signup",submit:e,onSubmit:()=>"Saved",children:(0,E.jsx)(Mt,{name:"mail",label:"Email",value:t,check:a=>a.includes("@")?void 0:"Add an @",children:(0,E.jsx)(Ce,{value:t,onChange:a=>n(a.target.value)})})})}function yE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,j.useState)(["Cotton","Kraft"]);return(0,E.jsx)(Ma,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function SE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,E.jsx)(Ma,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function CE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)(["Cotton","Kraft"]);return(0,E.jsx)(Ar,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function xE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,E.jsx)(Ar,{label:e,disabled:t,options:n,defaultValue:["Cotton","Kraft"]})}function wE({fold:e=!1}={}){let[t,n]=(0,j.useState)({from:"2027-01-14",to:"2027-01-19"});return(0,E.jsx)(Al,{label:"Dates",fold:e,value:t,onValueChange:n})}function TE({fold:e=!1}={}){return(0,E.jsx)(Al,{label:"Dates",fold:e,defaultValue:{from:"2027-01-14",to:"2027-01-19"}})}function EE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,j.useState)("Kraft");return(0,E.jsx)(Rl,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function NE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,E.jsx)(Rl,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function kE({label:e="Order"}={}){let[t,n]=(0,j.useState)();return(0,E.jsxs)(pi,{label:e,children:["Print on",(0,E.jsx)(il,{label:"Paper",placeholder:"which paper",value:t,onValueChange:n,options:["Kraft","Cotton"].map(a=>({label:a,value:a}))})]})}function ME({disabled:e=!1}={}){let[t,n]=(0,j.useState)(40);return(0,E.jsx)(Dr,{label:"Copies",max:120,disabled:e,value:t,onValueChange:n})}function RE({disabled:e=!1}={}){return(0,E.jsx)(Dr,{label:"Copies",max:120,disabled:e,defaultValue:40})}function AE({raised:e=!0}={}){return(0,E.jsx)(Pn,{raised:e,children:"A sheet of cotton paper"})}function OE({text:e="Studio proof"}={}){return(0,E.jsxs)(Ve,{gap:"md",children:[(0,E.jsx)("strong",{children:e}),(0,E.jsx)("span",{children:"Second pass"})]})}function DE({text:e="Studio proof"}={}){return(0,E.jsxs)(tt,{children:[(0,E.jsx)("strong",{children:e}),(0,E.jsx)(un,{children:"New"})]})}function BE({disabled:e=!1}={}){let[t,n]=(0,j.useState)("Solo");return(0,E.jsx)(Cu,{label:"Plan",disabled:e,value:t,onValueChange:n,options:["Solo","Team","Studio"].map(a=>({label:a,value:a}))})}function zE({disabled:e=!1}={}){return(0,E.jsx)(Cu,{label:"Plan",disabled:e,defaultValue:"Solo",options:["Solo","Team","Studio"].map(t=>({label:t,value:t}))})}function HE({disabled:e=!1}={}){let[t,n]=(0,j.useState)(["Cyan","Gold"]);return(0,E.jsx)(Gr,{label:"Inks",selection:"multiple",disabled:e,value:t,onValueChange:n,options:["Cyan","Gold","Black"].map(a=>({label:a,value:a}))})}function VE({disabled:e=!1}={}){return(0,E.jsx)(Gr,{label:"Inks",selection:"multiple",disabled:e,defaultValue:["Cyan","Gold"],options:["Cyan","Gold","Black"].map(t=>({label:t,value:t}))})}function LE({disabled:e=!1}={}){let[t,n]=(0,j.useState)(0);return(0,E.jsxs)(Eh,{disabled:e,onClick:()=>n(t+1),children:["Prints \xB7 ",t]})}function PE({text:e="Delivery on Friday"}={}){let[t,n]=(0,j.useState)(!1);return(0,E.jsxs)("div",{children:[(0,E.jsx)(X,{"aria-expanded":t,onClick:()=>n(!t),children:"Details"}),(0,E.jsx)(Ur,{open:t,children:e})]})}function _E({text:e="Add another proof"}={}){let[t,n]=(0,j.useState)(0);return(0,E.jsxs)(X,{onClick:()=>n(t+1),children:["+ ",t,(0,E.jsx)(Nh,{children:e})]})}function UE({one:e=!1}={}){let[t,n]=(0,j.useState)(0);return(0,E.jsxs)("div",{style:{display:"flex",position:"relative",gap:6},children:[(0,E.jsx)(ft,{one:e,at:t}),["A","B","C"].map((a,l)=>(0,E.jsx)("button",{type:"button",style:{position:"relative",padding:16},"data-fuse":e?l===t:l<=t,"aria-pressed":e?l===t:l<=t,onClick:()=>n(l),children:a},a))]})}function GE({label:e="Paper"}={}){let t=(0,j.useRef)(null),[n,a]=(0,j.useState)(!1);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(X,{ref:t,"aria-expanded":n,onClick:()=>a(!n),children:e}),(0,E.jsx)(yt,{role:"dialog",label:e,anchor:t,copy:e,focus:!0,open:n,onClose:()=>a(!1),children:(0,E.jsx)(X,{onClick:()=>a(!1),children:"Use cotton"})})]})}function qE({text:e="Print another copy"}={}){let[t,n]=(0,j.useState)(!1),a=Er(t);return(0,E.jsx)(X,{ref:a,onClick:()=>n(!t),children:t?e:"Print"})}function IE({text:e="Reverse"}={}){let[t,n]=(0,j.useState)(!1),a=eu(t);return(0,E.jsxs)(Ve,{children:[(0,E.jsx)("div",{ref:a,style:{display:"flex",gap:12},children:(t?["C","B","A"]:["A","B","C"]).map(l=>(0,E.jsx)("span",{"data-key":l,children:l},l))}),(0,E.jsx)(X,{onClick:()=>n(!t),children:e})]})}function Eu({disabled:e=!1,position:t=50}={}){let n=(a,l)=>(0,E.jsxs)("div",{style:{background:a,color:l,padding:"8%",fontSize:32,fontWeight:800,letterSpacing:"-.06em",lineHeight:1.1},children:["Studio",(0,E.jsx)("br",{}),"Edition 03",(0,E.jsx)("span",{style:{display:"block",height:28,background:l,borderRadius:50,marginTop:16}})]});return(0,E.jsx)(kh,{label:"Compare poster inks",defaultValue:t,beforeLabel:"Graphite",afterLabel:"Cobalt",before:n("#eeeae2","#24231e"),after:n("#244bea","#fff"),disabled:e},t)}function Nu({disabled:e=!1,title:t="Midnight in June"}={}){return(0,E.jsx)(Mh,{label:"Edition title",initialValue:t,disabled:e},t)}function ku({disabled:e=!1,lockBooks:t=!1}={}){return(0,E.jsx)(Rh,{label:"Print run",defaultValue:[{id:"a",label:"Posters",amount:50},{id:"b",label:"Cards",amount:30},{id:"c",label:"Books",amount:20,locked:t}],disabled:e},String(t))}function XE({position:e=40}={}){return(0,E.jsx)(kd,{left:(0,E.jsx)("div",{style:{height:96,background:"var(--sl-act)"}}),right:(0,E.jsx)("div",{style:{height:96,background:"var(--sl-body)"}}),position:e})}function jE({label:e="Title"}={}){let t=Md("Untitled");return(0,E.jsxs)(Ve,{children:[(0,E.jsx)(Ce,{"aria-label":e,value:t.draft,onChange:n=>t.edit(n.target.value)}),(0,E.jsxs)(tt,{children:[(0,E.jsx)(X,{disabled:!t.dirty,onClick:t.commit,children:"Apply"}),(0,E.jsx)(X,{disabled:!t.dirty,onClick:t.discard,children:"Discard"}),(0,E.jsx)(X,{disabled:!t.canUndo,onClick:t.undo,children:"Undo"})]}),(0,E.jsxs)("output",{children:["Saved \xB7 ",t.saved]})]})}function FE({amount:e=40}={}){let t=qr([{id:"a",label:"A",amount:50},{id:"b",label:"B",amount:30},{id:"c",label:"C",amount:20}],"a",e);return(0,E.jsx)(Ve,{children:t.map(n=>(0,E.jsx)(da,{label:n.label,value:n.amount},n.id))})}function Fh({numbered:e=!0}={}){return(0,E.jsx)(Oh,{label:"Press order",numbered:e,items:[{id:"a",label:"Cover, spot blue"},{id:"b",label:"Inside pages"},{id:"c",label:"Dust jacket"},{id:"d",label:"Bookmark"}]})}function Jh({addLabel:e="New job"}={}){let[t,n]=(0,j.useState)({a:"Autumn catalog",b:"Gallery poster",c:"Wedding set",d:"Menu, folded",e:"Zine, issue 4"}),[a,l]=(0,j.useState)([{id:"todo",label:"To print",color:"purple",items:["a","b"]},{id:"press",label:"On press",color:"yellow",items:["c","d"]},{id:"done",label:"Shipped",color:"green",items:["e"]}]);return(0,E.jsx)(Dh,{label:"Print jobs",columns:a,onColumnsChange:o=>l(o),name:o=>t[o],card:o=>t[o],add:{label:e,run:o=>{let i="job"+Object.keys(t).length;n({...t,[i]:"Untitled job"}),l(a.map(r=>r.id===o?{...r,items:[...r.items,i]}:r))}}})}function Kh({label:e="Pages"}={}){return(0,E.jsx)(Bh,{label:e,defaultValue:"spring",defaultOpen:["studio","jobs"],items:[{id:"studio",label:"Studio",icon:(0,E.jsx)(ah,{size:16}),children:[{id:"jobs",label:"Jobs",icon:(0,E.jsx)(go,{size:16}),children:[{id:"spring",label:"Spring catalog",icon:(0,E.jsx)(ka,{size:16})},{id:"zine",label:"Zine, issue 4",icon:(0,E.jsx)(ka,{size:16})}]},{id:"calendar",label:"Press calendar",icon:(0,E.jsx)(Sr,{size:16})}]},{id:"archive",label:"Archive",icon:(0,E.jsx)(vr,{size:16}),children:[{id:"old",label:"Proofs, 2026",icon:(0,E.jsx)(ka,{size:16})}]}]})}function Yh({batch:e=3}={}){let[t,n]=(0,j.useState)(12),[a,l]=(0,j.useState)(48),o=Math.min(e,t);return(0,E.jsx)(zh,{children:(0,E.jsxs)(Ve,{children:[(0,E.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[(0,E.jsx)(Rd,{id:"waiting",label:"Waiting",value:t,good:"down"}),(0,E.jsx)(Rd,{id:"shipped",label:"Shipped",value:a})]}),(0,E.jsxs)(tt,{children:[(0,E.jsx)(Ad,{changes:{waiting:-o,shipped:o},children:(0,E.jsxs)(X,{tone:"act",disabled:!o,onClick:()=>{n(t-o),l(a+o)},children:["Ship ",o]})}),(0,E.jsx)(Ad,{changes:{waiting:5},children:(0,E.jsx)(X,{onClick:()=>n(t+5),children:"Import 5"})})]})]})})}function Qh({label:e="Time to print",disabled:t=!1}={}){return(0,E.jsx)(Hh,{label:e,disabled:t,max:30,defaultValue:{low:6,likely:10,high:19},format:n=>n+(n===1?" day":" days")})}function Zh({label:e="What matters for this run",disabled:t=!1}={}){return(0,E.jsx)(Vh,{label:e,disabled:t,names:["Quality","Speed","Cost"],defaultValue:[50,20,30]})}function $h({start:e=0}={}){return(0,E.jsx)(Lh,{label:"Press report",defaultValue:e,depths:[{label:"Line",text:"Press 2 is down until Thursday, and two jobs moved to press 1."},{label:"Brief",text:"Press 2 is down until Thursday because a roller cracked overnight. The gallery poster and the zine moved to press 1. Both still ship on time. The autumn catalog waits."},{label:"Full",text:`Press 2 stopped at 02:40 when the lower ink roller cracked. The night crew shut it down safely and nothing on the bed was lost. A new roller arrives on Wednesday, and fitting it takes half a day.

The gallery poster and the zine moved to press 1, which has room until Friday. Both still ship on time. The autumn catalog needs the wider bed, so it waits for press 2 and will be two days late. The customer knows and has agreed to the new date.`}]},e)}function Wh({label:e="Poster title"}={}){let[t,n]=(0,j.useState)([{id:"1",value:"Night Market",when:"Monday 09:12",who:"Mara",note:"First draft"},{id:"2",value:"Night Market, June",when:"Monday 15:40",who:"Idris",note:"Added the month"},{id:"3",value:"Midnight Market",when:"Tuesday 11:05",who:"Mara",note:"Shorter"},{id:"4",value:"Midnight in June",when:"Today 08:30",who:"Idris",note:"Final wording"}]);return(0,E.jsx)(Ph,{label:e,moments:t,onRestore:a=>n([...t,{...a,id:String(t.length+1),when:"Just now",who:"You",note:"Restored from "+a.when}]),children:a=>(0,E.jsx)("strong",{style:{fontSize:"1.7em",letterSpacing:"-0.03em"},children:a})})}function JE({addLabel:e="Cotton rag"}={}){let[t,n]=(0,j.useState)([[e,"Kraft"],["Tracing"]]),a=wu({lists:t,onMove:n,name:l=>l});return(0,E.jsxs)("div",{ref:a.root,style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[a.lists.map((l,o)=>(0,E.jsx)(Pn,{radius:"sm",padding:"sm",children:(0,E.jsx)("div",{...a.list(o),style:{position:"relative",display:"grid",gap:6,minHeight:90},children:l.map(i=>(0,E.jsx)("div",{...a.item(i),children:(0,E.jsx)(X,{...a.handle(i),style:{width:"100%",touchAction:"none"},children:i})},i))})},o)),a.status]})}P();var wt=U(Re(),1);P();var ba=U(Re(),1);var ee=U(Q(),1),zd={useCarry:"Move things within a list or between lists, with a pointer or the keyboard.",Wipe:"Reveal a percentage of one visual over another without changing their size.",rebalance:"Move whole units between shares while preserving the total and locked values.",useCheckpoint:"Stage a change, discard it or undo the last commit.",Surface:"Group content on a padded sheet with optional elevation.",Stack:"Arrange children vertically with a spacing token.",Inline:"Align children horizontally and wrap on narrow screens.",Collection:"Choose one or many rich labels with native form inputs.",Cluster:"Connect selected neighbors in a collection.",Pressable:"Apply press feedback to a native button.",Reveal:"Expand content in place and make collapsed content inert.",VisuallyHidden:"Keep a text alternative available to assistive technology.",Fuse:"Draw a shared outline behind marked siblings in a positioned container.",Joined:"Attach a top-layer panel to its trigger and restore focus on close.",useMorph:"Animate width when a label changes.",useGlide:"Animate direct children with stable data-key attributes as they move."},KE=e=>"#primitives/"+Ba(e),YE={Foresight:"Tab to an action to preview it. The result is read out as well as shown, so the color is never the only sign. On touch the preview shows while you press.",Estimate:"Three sliders. Tab to the low, likely or high point and use the arrow keys, or Page Up and Page Down for larger steps. Moving the likely point carries the spread with it.",Tradeoff:"The triangle is for pointers. Each priority is also a native slider, and the other two adjust to keep the total at 100.",Gist:"Tab to the lengths and use the arrow keys. The new text is announced politely.",Rewind:"Tab to the timeline and use the arrow keys, Home or End. Escape returns to now. Looking never changes the saved value.","Arrange|Board|useCarry":"Press Space to pick an item up, use the arrow keys to move it, Space to put it down and Escape to put it back. Each move is announced.",Tree:"One Tab stop. Up and Down walk, Right opens, Left closes or goes to the parent, and typing jumps to a name.","Proof Compare":"Use arrow keys for fine changes and Home or End for a full version. Give each layer a descriptive label. The visual layers are inert.",Allocation:"Adjust shares with arrow keys. Use Space on a lock button to exclude that share. At least two unlocked shares are needed.","Revision Field":"Press Enter to apply or Escape to discard. Undo restores the previous value. The status line reports changes.",Wipe:"Only place decorative content in the inert layers. Provide equivalent text outside the overlay.","Table|Chart":"Provide a short name for the data. Use table headers or a text summary so comparison does not depend on color or pointer position.","Sidebar|Breadcrumb|Pagination":"Use descriptive destination names. Mark the current page and keep navigation in a predictable Tab order.","Native Select":"Preserve native keyboard and mobile picker behavior. Give the control a visible label.","Carousel|Scroll Area|Message Scroller":"Name the scrollable region. Make sure keyboard users can reach content outside the initial viewport.","Sentence|Questionnaire":"Give each choice a name that makes sense on its own. Use Tab to reach previous answers and Enter or Space to revise them.","Code Block|Attachment":"Give actions a specific name, such as Copy or Remove, and announce the result without moving focus.","Message|Bubble|Marker|Trace":"Keep the reading order chronological. Include a sender or step name in text. Tab to a disclosure and press Enter to expand it.","Badge|Item|Avatar|Card|Empty":"Keep the name or state in text. Avoid repeating an avatar label when the person's name is already visible beside it.",Tooltip:"Keep the trigger reachable with Tab and the information available on focus. Escape should dismiss the note.","Aspect Ratio|Direction|Separator|Typography|Kbd":"Use semantic child elements. Preserve the reading direction and check that content still fits at twice the text size.","Select|Radio Group|Collection":"Tab into the radio group, then use arrow keys to move the selection. Give the group a name.","Multi Select|Toggle Group|Checkbox|Switch|Cluster":"Tab between controls. Space changes the checked state. Keep the label stable.","Combobox|Multi Combobox|Command":"Type to filter, use \u2191 and \u2193 to highlight a result and Enter to choose it. Name the input independently of its placeholder.","Dialog|Sheet|Drawer":"Open from a named trigger. Press Escape to dismiss and check where focus returns.","Dropdown Menu|Menubar|Picker|Navigation Menu":"Open the trigger with the keyboard. Use arrow keys within the menu and Escape to dismiss.","Context Menu":"Focus the target and press Shift + F10. Provide a visible action for touch users.","Slider|Tape|Resizable":"Use arrow keys for precise adjustments. Include the unit in the accessible label.",Tabs:"Arrow keys move between tabs. Keep tab labels distinct and short.","Form|Field|Input|Textarea|Input OTP|Input Group|Label|Time Input|Date Picker":"Use Tab to follow the field order. Associate a visible label and describe validation errors in words.","Button|Toggle|Button Group|Alert Dialog|Collapsible|Accordion|Pressable|Popover|Hover Card|Reveal":"Tab to the trigger and activate with Enter or Space. Keep the focus ring visible.","Calendar|Date Range":"Provide a date format and make unavailable dates clear. Test selecting dates using only the keyboard.","Data Table":"Use Enter on a row with detail. Give sortable columns descriptive headers.","Progress|Spinner|Skeleton|Toast|Alert":"Give asynchronous updates a short status message. Avoid announcing every progress tick."};function QE(e){return Object.entries(YE).find(([t])=>t.split("|").includes(e))?.[1]??"Keep reading order consistent with the layout. Use descriptive text, avoid relying on color alone and verify any interactive children with Tab and Shift + Tab."}function eg({name:e,values:t={},controlled:n=!1}){let a=Od(e+(n?"Controlled":""),t),l=[...a.matchAll(/from "@\/components\/slat\/(\w+)"/g)].map(i=>i[1]),o=e in Kt?[Ba(e),...l.filter(i=>i!==Kt[e].module)]:l;return(0,ee.jsxs)("div",{className:"usage",children:[(0,ee.jsx)(st,{title:"Install",code:"npx slat-ui add "+o.join(" ")}),(0,ee.jsx)(st,{title:"React \xB7 TypeScript",code:a}),e==="Toast"&&(0,ee.jsxs)("p",{children:["Mount one ",(0,ee.jsx)("code",{children:"<Toaster />"})," from the report module in your root layout."]})]})}function ZE({children:e,active:t}){let n=(0,ba.useRef)(null),[a,l]=(0,ba.useState)(-1),[o,i]=(0,ba.useState)([]);return(0,ba.useLayoutEffect)(()=>{if(!t)return;let r=n.current,s=[],u=d=>{let b=d.target;l(s.findLastIndex(x=>b instanceof Node&&x.contains(b)))},c=()=>{let d=["item","field","pop","panel","card","pill"].map(x=>"--sl-r-"+x),b=[1,2,3,4,6].map(x=>"--sl-space-"+x);s=Array.from(r.querySelectorAll("*[class], button, input, [tabindex], [data-fuse], select, textarea, a")).filter(x=>x.getClientRects().length&&!x.closest('[aria-hidden="true"],[inert]')).slice(0,24),i(s.map(x=>{let w=getComputedStyle(x),h=x.getBoundingClientRect(),v=(S,y)=>{let C=y.filter(O=>w.getPropertyValue(O).trim()===S);return C.length?S+" ("+C.join(", ")+")":S};return[x.getAttribute("class")?.split(" ")[0]||x.localName,Math.round(h.width)+" \xD7 "+Math.round(h.height),"r "+v(w.borderTopLeftRadius,d),"pad "+v(w.padding,b),w.paddingInlineStart!==w.paddingBlockStart&&w.paddingInlineStart===w.getPropertyValue("--sl-pad").trim()?"inline --sl-pad":"","gap "+v(w.gap,b),x.tabIndex>=0&&!x.matches(":disabled")?"Focusable":"",x.dataset.fuse==="true"?"joined":""].filter(Boolean).join(" \xB7 ")}))},p=new ResizeObserver(c),f=new MutationObserver(c);return f.observe(r,{subtree:!0,attributes:!0,attributeFilter:["data-fuse","class","tabindex","disabled","aria-expanded"],childList:!0}),f.observe(document.documentElement,{attributes:!0,attributeFilter:["data-corners","data-style","data-theme","data-density","style"]}),r.addEventListener("pointerover",u),r.addEventListener("focusin",u),p.observe(r),r.firstElementChild&&p.observe(r.firstElementChild),c(),()=>{r.removeEventListener("pointerover",u),r.removeEventListener("focusin",u),p.disconnect(),f.disconnect()}},[t]),(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("div",{className:t?"demo dissect":"demo",ref:n,children:e}),t&&(0,ee.jsxs)("div",{className:"measure",children:[(0,ee.jsx)("b",{children:"Geometry \xB7 matching token values"}),a>=0&&(0,ee.jsx)("div",{className:"reading",children:o[a]}),o.map((r,s)=>(0,ee.jsx)("div",{children:r},s))]})]})}function p1(e){return e==="useMorph"?"Morph":e==="useGlide"?"Glide":e==="useCarry"?"Carry":e==="useCheckpoint"?"Checkpoint":e==="rebalance"?"Rebalance":e}function h1({name:e}){let t=Mu[p1(e)];return(0,ee.jsx)(t,{})}function tg({name:e}){let n=Object.hasOwn(Kt,e)?Kt[e]:void 0,a=n?ko(e):p1(e),[l,o]=(0,ba.useState)(!1),i=a+(l?"Controlled":""),r=Mu[i],[s,u]=(0,ba.useState)(()=>Gh(a)),[c,p]=(0,ba.useState)("Usage"),[f,d]=(0,ba.useState)(0),[b,x]=(0,ba.useState)(!1),w=e==="Toast"?[Tn.api.report,Tn.api.reportWork,Tn.api.Toaster].join(`

`):e==="Foresight"?[Tn.api.Foresight,Tn.api.Outcome,Tn.api.Preview].join(`

`):e==="Reveal"?Tn.api.Fold:Tn.api[ko(e)],h=Object.keys(Tn.patterns).filter(y=>new RegExp("<"+ko(e)+"\\b").test(Tn.patterns[y])),v=n?cn.filter(y=>Kt[y].category===n.category&&y!==e).sort((y,C)=>+(Kt[C].module===n.module)-+(Kt[y].module===n.module)).slice(0,4):cn.filter(y=>Kt[y].primitives.includes(e)),S=(0,ee.jsx)("div",{className:"specimen",children:(0,ee.jsx)(r,{...s},i+f)});return(0,ee.jsxs)("div",{className:"page handbook",children:[(0,ee.jsxs)("a",{className:"crumb",href:n?"#components":"#primitives",children:["\u2190 ",n?"Components / "+n.category:"Primitives"]}),(0,ee.jsx)("h1",{children:e}),(0,ee.jsx)("p",{className:"soft",children:n?.usage??zd[e]}),(0,ee.jsxs)("section",{className:"bench",children:[(0,ee.jsx)("div",{className:"stage-preview",children:(0,ee.jsx)(ZE,{active:b,children:S})}),(0,ee.jsxs)("div",{className:"knobs",children:[(0,ee.jsxs)(tt,{children:[(0,ee.jsx)("strong",{children:"Properties"}),(0,ee.jsx)(X,{tone:"quiet",onClick:()=>{u(Gh(a)),d(f+1),o(!1),x(c==="Anatomy")},children:"Reset"})]}),Object.hasOwn(Mu,a+"Controlled")&&(0,ee.jsx)(rn,{label:"Controlled",checked:l,onCheckedChange:o,on:"Controlled",off:"Uncontrolled"}),Object.entries(s).map(([y,C])=>typeof C=="boolean"?(0,ee.jsx)(rn,{label:y,checked:C,onCheckedChange:O=>u({...s,[y]:O}),off:y,on:y},y):(0,ee.jsx)(Jt,{label:y,children:(0,ee.jsx)(Ce,{type:typeof C=="number"?"number":"text",value:C,onChange:O=>u({...s,[y]:typeof C=="number"?ke(Math.round(Number(O.target.value)),y==="pages"?1:0,100):O.target.value})})},y)),(0,ee.jsx)(rn,{label:"Inspect geometry",checked:b,onCheckedChange:x,on:"Inspect geometry",off:"Inspect geometry"})]})]}),(0,ee.jsx)(gn,{label:"Documentation",value:c,onValueChange:y=>{p(y),x(y==="Anatomy")},options:["Usage","API","Anatomy","Accessibility"].map(y=>({label:y,value:y}))}),c==="Usage"?(0,ee.jsx)(eg,{name:n?e:a,values:s,controlled:l}):c==="API"?(0,ee.jsx)(st,{title:"TypeScript declarations",code:w}):c==="Accessibility"?(0,ee.jsx)(Pn,{children:(0,ee.jsx)("p",{children:QE(e)})}):(0,ee.jsx)(Pn,{children:(0,ee.jsxs)(Ve,{children:[(0,ee.jsx)("strong",{children:"Live anatomy"}),(0,ee.jsx)("p",{children:"Point at a layer or focus a control to highlight its measurements. Dashed edges mark controls. Dimensions are in CSS pixels."}),(0,ee.jsx)(tt,{children:n?.primitives.map(y=>(0,ee.jsxs)("a",{className:"chip",href:KE(y),children:[y," \u2197"]},y))}),(0,ee.jsxs)("p",{children:["Inspect computed colors and spacing in ",(0,ee.jsx)("a",{href:"#foundations",children:"Foundations"}),"."]})]})}),h.length>0&&(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("h2",{children:"In practice"}),(0,ee.jsx)(tt,{children:h.map(y=>{let C=y.replace(/([a-z])([A-Z])/g,"$1 $2");return(0,ee.jsxs)("a",{className:"chip",href:"#patterns/"+Ba(C),children:[C," \u2197"]},y)})})]}),v.length>0&&(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("h2",{children:n?"Related components":"Used by"}),(0,ee.jsx)(tt,{children:v.map(y=>(0,ee.jsxs)("a",{className:"chip",href:rl(y),children:[y," \u2197"]},y))})]})]})}var ie=U(Q(),1),{Button:$E}=ga,WE=new Set(["Form","Sentence","Board","Tradeoff","Gist"]),eN=new Set(["Select","Checkbox","Switch","Toggle","Toggle Group","Button","Button Group","Dropdown Menu","Menubar","Alert Dialog","Popover","Tooltip","Hover Card","Navigation Menu","Breadcrumb","Pagination","Message","Bubble","Marker","Toast","Badge","Avatar","Typography","Empty","Kbd","Spinner","Direction","Input OTP"]),tN=(0,wt.memo)(function({n:t,examples:n,saved:a,toggle:l}){let[o,i]=(0,wt.useState)();return(0,ie.jsxs)("section",{className:ge("tile",WE.has(t)&&"full"),"aria-label":t,children:[(0,ie.jsxs)("header",{children:[(0,ie.jsxs)("div",{children:[(0,ie.jsx)("h3",{children:(0,ie.jsxs)("a",{href:rl(t),children:[t," ",(0,ie.jsx)("span",{"aria-hidden":"true",children:"\u2197"})]})}),(0,ie.jsx)("p",{children:Kt[t].description})]}),(0,ie.jsxs)("div",{className:"tools",children:[(0,ie.jsx)(tl,{label:a?`Unsave ${t}`:`Save ${t}`,"aria-pressed":a,tone:"quiet",onClick:()=>l(t),icon:(0,ie.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 20 20","aria-hidden":"true",children:(0,ie.jsx)("path",{d:"M5 17V4Q5 2.5 6.5 2.5H13.5Q15 2.5 15 4V17L10 13.5Z",fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"})})}),(0,ie.jsx)(yo,{pressed:o??!1,onPressedChange:i,"aria-label":`Code for ${t}`,children:"Code"})]})]}),(0,ie.jsxs)("div",{className:"sample",children:[(0,ie.jsx)("div",{className:"demo",children:(0,ie.jsx)("div",{className:eN.has(t)?"":"f",children:n[t]()})}),(0,ie.jsx)(Ln,{open:o??!1,children:o!==void 0&&(0,ie.jsx)(eg,{name:t})})]})]})});function g1({q:e,setQ:t,first:n}){return su("k",()=>{if(!document.querySelector(".sl-panel:not([inert]),.sl-join")){let a=document.querySelector("#find");a?.focus(),a?.select()}}),(0,ie.jsx)(Ce,{id:"find","aria-label":"Find a component",placeholder:"Search components\u2026",before:(0,ie.jsx)(br,{size:16}),value:e,onKeyDown:a=>{a.key==="Escape"&&t(""),a.key==="Enter"&&zl(e)&&!a.nativeEvent.isComposing&&n&&(location.hash=rl(n))},onChange:a=>t(a.target.value)})}function b1({name:e}){let[t,n]=(0,wt.useState)(""),a=(0,wt.useRef)(null);(0,wt.useLayoutEffect)(()=>{let i=a.current?.querySelector("[aria-current]");i&&!t&&i.scrollIntoView({block:"nearest",inline:"center"})},[e,t]);let l=Kt[e].category,o=zl(t)?Uh(t)[0]?.[1]??[]:cn.filter(i=>Kt[i].category===l);return(0,ie.jsxs)("nav",{className:"rail inspector-nav","aria-label":"Browse components",children:[(0,ie.jsx)(g1,{q:t,setQ:n,first:o[0]}),(0,ie.jsx)("strong",{children:zl(t)?"Search results":l}),(0,ie.jsxs)("div",{className:"railset",ref:a,children:[o.map(i=>(0,ie.jsx)("a",{href:rl(i),"aria-current":i===e?"page":void 0,children:i},i)),!o.length&&(0,ie.jsx)("span",{role:"status",children:"No matching components"})]})]})}function v1({examples:e,Mark:t}){let[n,a]=(0,wt.useState)(()=>history.state?.slatQuery??""),[l,o]=(0,wt.useState)(_h[0][0]),[i,r]=(0,wt.useState)(()=>{try{let h=JSON.parse(localStorage.getItem("slat-saved")??"[]");return Array.isArray(h)?cn.filter(v=>h.includes(v)):[]}catch{return[]}}),[s,u]=(0,wt.useState)(()=>history.state?.slatSaved??!1);(0,wt.useEffect)(()=>{history.replaceState({...history.state,slatQuery:n,slatSaved:s},"")},[n,s]);let c=(0,wt.useCallback)(h=>r(v=>v.includes(h)?v.filter(S=>S!==h):[...v,h]),[]);(0,wt.useEffect)(()=>{try{localStorage.setItem("slat-saved",JSON.stringify(i))}catch{}},[i]);let p=zl(n),f=Uh(n,s?i:cn),d=f.reduce((h,[,v])=>h+v.length,0),b=(0,wt.useRef)(null),x=f.some(([h])=>h===l)?l:f[0]?.[0];(0,wt.useEffect)(()=>{let h=b.current.closest("main"),v=b.current.querySelectorAll(".kind"),S=()=>{let y=h.getBoundingClientRect().top+Math.min(180,h.clientHeight*.3),C=v[0];for(let O of v){if(O.getBoundingClientRect().top>y)break;C=O}h.scrollTop>0&&h.scrollTop+h.clientHeight>=h.scrollHeight-1&&(C=v[v.length-1]),C&&o(C.dataset.kind)};return S(),h.addEventListener("scroll",S),()=>{h.removeEventListener("scroll",S)}},[p,s,i]),(0,wt.useLayoutEffect)(()=>{b.current?.closest("main")?.scrollTo(0,0)},[p,s]);let w=h=>{b.current?.querySelector(`[data-kind="${h}"]`)?.scrollIntoView({behavior:Ht()?"auto":"smooth"})};return(0,ie.jsxs)("div",{className:"lib",children:[(0,ie.jsxs)("nav",{className:"rail","aria-label":"Kinds of component",children:[(0,ie.jsx)(g1,{q:n,setQ:a,first:f[0]?.[1][0]}),(0,ie.jsxs)("div",{className:"railset",children:[(0,ie.jsx)(ft,{one:!0,at:x+String(f.length)}),f.map(([h,v])=>(0,ie.jsxs)("button",{type:"button","data-fuse":h===x,"aria-current":h===x||void 0,onClick:()=>w(h),children:[h,(0,ie.jsx)("small",{children:v.length})]},h))]})]}),(0,ie.jsxs)("div",{className:"shelf",ref:b,children:[(0,ie.jsxs)("div",{className:"library-title",children:[(0,ie.jsx)("h1",{children:"Components"}),(0,ie.jsx)(gn,{label:"Collection",soft:!0,value:s?"saved":"all",onValueChange:h=>u(h==="saved"),options:[{value:"all",label:"All",hint:String(cn.length)},{value:"saved",label:"Saved",hint:String(i.length)}]})]}),(0,ie.jsx)("p",{className:ge("lead",!p&&!s&&"catalog-help"),role:"status",children:p||s?`${d} ${d===1?"component":"components"}`:"Try an example or select its name for props and usage."}),!p&&!s&&(0,ie.jsx)("div",{className:"suggestions",children:["Choose one","Autocomplete","Modal","Loading","Notification"].map(h=>(0,ie.jsx)("button",{onClick:()=>a(h),children:h},h))}),f.map(([h,v])=>(0,ie.jsxs)("section",{"data-kind":h,className:"kind",children:[(0,ie.jsxs)("h2",{children:[(0,ie.jsx)(t,{size:22}),h]}),(0,ie.jsx)("div",{className:"tiles",children:v.map(S=>(0,ie.jsx)(tN,{examples:e,n:S,saved:i.includes(S),toggle:c},S))})]},h)),!d&&(0,ie.jsxs)(Oa,{title:p?"No matching components":"No saved components yet",children:[(0,ie.jsx)("p",{children:p?"Try a shorter word.":"Use the bookmark on any example to save it here."}),(0,ie.jsx)($E,{onClick:()=>{a(""),u(!1)},children:"Show all components"})]})]})]})}P();var y1=U(Re(),1);var $=U(Q(),1);function nN(){return(0,$.jsx)("svg",{viewBox:"0 0 490 320",className:"studio-art","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"round",strokeLinejoin:"round",children:(0,$.jsxs)("g",{transform:"translate(4 1)",children:[(0,$.jsx)("path",{d:"M90 287q27-7 88-3m42-4q33-6 92 1m-252 14q17-3 43-2",strokeWidth:"2.5"}),(0,$.jsx)("path",{d:"M161 181q-5 32-37 48l-29 32m119-78q-11 44 23 81",strokeWidth:"13"}),(0,$.jsx)("path",{fill:"currentColor",d:"M90 242q6 5 20 11l-9 18 26-3q22 0 23 13l-71 1q-4-7 11-40zm128 15 25-9 4 12q31-12 40 12l-58 7z"}),(0,$.jsxs)("g",{transform:"rotate(-11 173 148)",children:[(0,$.jsx)("path",{fill:"currentColor",d:"M83 66q44-6 141-1l19 143q-95-3-158 2z"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M98 54h142l16 144-151 2z"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M110 41q61 4 113-1l31 32q-3 64 6 112-79 6-143 0 2-69-7-143z"}),(0,$.jsx)("path",{d:"m222 42 1 32 30-2"}),(0,$.jsx)("path",{d:"M139 66h33m-32 13h17",strokeWidth:"6"}),(0,$.jsxs)("g",{fill:"currentColor",stroke:"none",children:[(0,$.jsx)("ellipse",{cx:"180",cy:"111",rx:"5",ry:"11"}),(0,$.jsx)("ellipse",{cx:"211",cy:"111",rx:"5",ry:"11"})]}),(0,$.jsx)("path",{d:"M175 133q17 27 40 1m-66-7-6 6m17-6-6 6m77-7-6 6",strokeWidth:"3"})]}),(0,$.jsx)("path",{d:"M103 106Q72 77 46 117q-21 28 5 59",strokeWidth:"10"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M55 163c-17-1-28 17-26 30 1 10 10 5 13-5-1 19 8 26 14 7 6 21 15 5 12-9 16 12 16-6 1-14z"}),(0,$.jsx)("path",{d:"M259 142q50-6 67 24",strokeWidth:"11"}),(0,$.jsxs)("g",{transform:"rotate(30 345 150)",children:[(0,$.jsx)("path",{fill:"var(--sl-act)",d:"M326 26q18-10 40 0l-1 196h-40z"}),(0,$.jsx)("path",{d:"M337 54v161m17-156v158",strokeWidth:"2.5"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M325 222l21 48 19-48-10-5-8 5-11-5z"}),(0,$.jsx)("path",{fill:"currentColor",d:"M338 252h15l-7 17z"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M326 46q24-5 40 1V26q-21-9-40 0z"}),(0,$.jsx)("path",{fill:"currentColor",d:"M326 25V14q2-12 21-11 16 1 19 10v13q-16-6-40-1z"})]}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M308 146q-2-13 13-12l15 2q13 5 10 12 18 11 6 18 9 10-4 13 2 11-14 8l-15-6q-12-4-15-18z"}),(0,$.jsx)("path",{d:"m329 143 17 5m-18 8 22 9m-25 1 22 12",strokeWidth:"3"}),(0,$.jsx)("path",{stroke:"var(--sl-act)",strokeWidth:"6",d:"M284 256q65-19 101-2c19 8-63 11-55 21 6 7 72-4 107 3"}),(0,$.jsx)("path",{d:"M80 60 57 43m41 1L88 20M65 80l-22-3M424 168l24-16m-12 39 31-3M308 67l4-22",strokeWidth:"3.5"}),(0,$.jsx)("path",{fill:"var(--sl-act)",stroke:"var(--sl-act)",d:"M411 91q6 27 29 30-24 5-29 30-4-26-27-30 24-4 27-30z"}),(0,$.jsx)("path",{fill:"currentColor",d:"M303 87q1 14 14 16-13 3-15 17-3-14-15-17 12-2 16-16z"})]})})}var aN=[{name:"Sentence",label:"Print order",icon:go},{name:"Proof Compare",label:"Compare proofs",icon:Js},{name:"Allocation",label:"Split a run",icon:Ys},{name:"Revision Field",label:"Review edits",icon:ka}];function S1({children:e}){let[t,n]=(0,y1.useState)("Sentence");return(0,$.jsx)("section",{className:"introduction",children:(0,$.jsxs)("div",{className:"in",children:[(0,$.jsxs)("div",{className:"hero-copy",children:[(0,$.jsxs)("div",{children:[(0,$.jsxs)("h1",{children:["Components ",(0,$.jsx)("span",{children:"that fit together."})]}),(0,$.jsx)("p",{children:"A React library with joined selections, attached menus, and source code you can edit."}),(0,$.jsxs)("div",{className:"hero-actions",children:[(0,$.jsxs)("a",{href:"#components",children:["Browse ",cn.length," components ",(0,$.jsx)("span",{"aria-hidden":!0,children:"\u2192"})]}),(0,$.jsx)("a",{href:"#install",children:"Get started"})]})]}),(0,$.jsx)(nN,{})]}),(0,$.jsxs)("div",{className:"workbench",children:[(0,$.jsxs)("div",{className:"demo-picker",children:[(0,$.jsx)(gn,{soft:!0,label:"Try a component",value:t,onValueChange:n,options:aN.map(({label:a,name:l,icon:o})=>({label:a,value:l,icon:(0,$.jsx)(o,{size:17})}))}),(0,$.jsxs)("a",{href:rl(t),children:["View docs ",(0,$.jsx)("span",{"aria-hidden":!0,children:"\u2197"})]})]}),(0,$.jsxs)("div",{className:"stagecard",children:[(0,$.jsx)("div",{hidden:t!=="Sentence",children:e}),(0,$.jsx)("div",{hidden:t!=="Proof Compare",children:(0,$.jsx)(Eu,{})}),(0,$.jsx)("div",{hidden:t!=="Allocation",children:(0,$.jsx)(ku,{})}),(0,$.jsx)("div",{hidden:t!=="Revision Field",children:(0,$.jsx)(Nu,{})})]})]})]})})}P();var Ou=U(Re(),1);var Ru={};Gd(Ru,{Address:()=>uN,Autosave:()=>sN,BulkActions:()=>fN,CommandCenter:()=>dN,ConditionalFields:()=>rN,ContextualEditing:()=>SN,Conversation:()=>gN,CreateAccount:()=>lN,EditableTable:()=>pN,FilterBuilder:()=>cN,InlineEditing:()=>iN,MasterDetail:()=>hN,Notifications:()=>mN,Onboarding:()=>oN,SelectionActions:()=>CN,Streaming:()=>vN,ToolResponse:()=>bN,UndoAction:()=>yN});P();var ze=U(Re(),1);var L=U(Q(),1);function lN(){let[e,t]=(0,ze.useState)(""),[n,a]=(0,ze.useState)(""),[l,o]=(0,ze.useState)("");return l?(0,L.jsx)(Ol,{title:"Welcome, "+l,children:"Your demo profile is ready."}):(0,L.jsxs)(Bl,{label:"Create account",submit:"Create demo profile",onSubmit:()=>o(n),children:[(0,L.jsx)(Mt,{label:"Name",name:"name",value:n,children:(0,L.jsx)(Ce,{autoComplete:"name",value:n,onChange:i=>a(i.target.value)})}),(0,L.jsx)(Mt,{label:"Email",name:"email",value:e,check:i=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i)?void 0:"Enter a valid email",children:(0,L.jsx)(Ce,{type:"email",autoComplete:"email",value:e,onChange:i=>t(i.target.value)})})]})}function oN(){let[e,t]=(0,ze.useState)(0),[n,a]=(0,ze.useState)(""),[l,o]=(0,ze.useState)(!0);return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(da,{label:"Setup",value:e+1,max:3}),e===0?(0,L.jsx)(Jt,{label:"Studio",children:(0,L.jsx)(Ce,{value:n,onChange:i=>a(i.target.value)})}):e===1?(0,L.jsx)(rn,{label:"Proofs",checked:l,onCheckedChange:o,off:"Skip proofs",on:"Email proofs"}):(0,L.jsx)(Ol,{title:n,children:l?"Email proofs":"Skip proofs"}),(0,L.jsxs)(tt,{children:[e>0&&(0,L.jsx)(X,{onClick:()=>t(e-1),children:"Back"}),e<2&&(0,L.jsx)(X,{disabled:!n.trim(),onClick:()=>t(e+1),children:"Continue"})]})]})}function iN(){let[e,t]=(0,ze.useState)("Studio poster"),[n,a]=(0,ze.useState)();return n===void 0?(0,L.jsxs)(tt,{children:[(0,L.jsx)("strong",{children:e}),(0,L.jsx)(X,{onClick:()=>a(e),children:"Rename"})]}):(0,L.jsx)("form",{onSubmit:l=>{l.preventDefault(),n.trim()&&(t(n.trim()),a(void 0))},children:(0,L.jsxs)(tt,{children:[(0,L.jsx)(Ce,{"aria-label":"Order name",autoFocus:!0,value:n,onChange:l=>a(l.target.value),onKeyDown:l=>{l.key==="Escape"&&a(void 0)}}),(0,L.jsx)(X,{type:"submit",children:"Save"}),(0,L.jsx)(X,{onClick:()=>a(void 0),children:"Cancel"})]})})}function rN(){let[e,t]=(0,ze.useState)(!1);return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(on,{checked:e,onChange:n=>t(n.target.checked),children:"Send by courier"}),(0,L.jsx)(Ur,{open:e,children:(0,L.jsx)(Jt,{label:"Delivery instructions",children:(0,L.jsx)(Ml,{disabled:!e})})})]})}function sN(){let[e,t]=(0,ze.useState)(()=>{try{return localStorage.getItem("slat-demo-studio")??""}catch{return""}}),[n,a]=(0,ze.useState)("");return(0,ze.useEffect)(()=>{if(n!=="Saving\u2026")return;let l=setTimeout(()=>{try{localStorage.setItem("slat-demo-studio",e),a("Saved on this device")}catch{a("Storage unavailable")}},450);return()=>clearTimeout(l)},[e,n]),(0,L.jsxs)(Ve,{children:[(0,L.jsx)(Jt,{label:"Studio name",children:(0,L.jsx)(Ce,{value:e,onChange:l=>{t(l.target.value),a("Saving\u2026")}})}),(0,L.jsx)("small",{role:"status",children:n})]})}function uN(){let[e,t]=(0,ze.useState)({street:"",city:"",postal:""}),[n,a]=(0,ze.useState)("");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(Bl,{label:"Shipping address",submit:"Preview label",onSubmit:()=>a(Object.values(e).join(", ")),children:["street","city","postal"].map((l,o)=>(0,L.jsx)(Mt,{name:l,label:["Street","City","Postal code"][o],value:e[l],children:(0,L.jsx)(Ce,{autoComplete:["address-line1","address-level2","postal-code"][o],value:e[l],onChange:i=>t({...e,[l]:i.target.value})})},l))}),(0,L.jsx)("output",{children:n})]})}function cN(){let[e,t]=(0,ze.useState)([]),[n,a]=(0,ze.useState)(0),l=[{ink:"Blue",copies:40},{ink:"Gold",copies:100},{ink:"Black",copies:80}];return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(Ma,{label:"Ink",options:l.map(({ink:o})=>({label:o,value:o})),value:e,onValueChange:t}),(0,L.jsx)(Ra,{label:"Minimum copies",value:n,onValueChange:a,max:100,typed:!0}),(0,L.jsxs)("output",{children:[l.filter(o=>o.copies>=n&&(!e.length||e.includes(o.ink))).length," orders"]})]})}function dN(){let[e,t]=(0,ze.useState)("Orders");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(To,{label:"Go to",items:["Orders","Papers","Invoices"].map(n=>({value:n,label:n,onSelect:()=>t(n)}))}),(0,L.jsxs)("output",{children:["Current page \xB7 ",e]})]})}function fN(){let[e,t]=(0,ze.useState)(["Poster","Card","Menu"]),[n,a]=(0,ze.useState)([]);return(0,L.jsxs)(Ve,{children:[e.length?(0,L.jsx)(Gr,{label:"Jobs",selection:"multiple",options:e.map(l=>({value:l,label:l})),value:n,onValueChange:a}):(0,L.jsx)(Oa,{title:"All archived"}),(0,L.jsxs)(tt,{children:[(0,L.jsxs)(X,{disabled:!n.length,onClick:()=>{t(e.filter(l=>!n.includes(l))),a([])},children:["Archive ",n.length]}),(0,L.jsx)(X,{onClick:()=>{t(["Poster","Card","Menu"]),a([])},children:"Reset"})]})]})}function mN(){let[e,t]=(0,ze.useState)(["Proof approved","Courier arrived"]);return(0,L.jsxs)(Ve,{children:[(0,L.jsxs)(un,{children:[e.length," unread"]}),e.map(n=>(0,L.jsx)(ma,{title:n,after:(0,L.jsx)(X,{"aria-label":"Mark read "+n,onClick:()=>t(e.filter(a=>a!==n)),children:"Read"})},n)),!e.length&&(0,L.jsx)(Oa,{title:"All caught up"})]})}function pN(){let[e,t]=(0,ze.useState)([{name:"Poster",count:"100"},{name:"Menu",count:"40"}]);return(0,L.jsxs)(ri,{"aria-label":"Print queue",children:[(0,L.jsx)("thead",{children:(0,L.jsxs)("tr",{children:[(0,L.jsx)("th",{children:"Job"}),(0,L.jsx)("th",{children:"Copies"})]})}),(0,L.jsx)("tbody",{children:e.map(({name:n,count:a},l)=>(0,L.jsxs)("tr",{children:[(0,L.jsx)("td",{children:n}),(0,L.jsx)("td",{children:(0,L.jsx)(Ce,{"aria-label":"Copies for "+n,type:"number",min:1,value:a,onChange:o=>t(e.map((i,r)=>l===r?{...i,count:o.target.value}:i))})})]},n))})]})}function hN(){return(0,L.jsx)(nl,{label:"Orders",height:240,minWidth:240,rows:[{title:"Poster",paper:"Cotton"},{title:"Menu",paper:"Card"}],columns:[{key:"title",header:"Job",cell:e=>e.title}],rowKey:e=>e.title,detail:e=>(0,L.jsxs)("p",{children:["Stock \xB7 ",e.paper]})})}function gN(){let[e,t]=(0,ze.useState)("");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(fi,{questions:[["Book","Poster"],["Pickup","Courier"]].map((n,a)=>({id:String(a),ask:a?"Delivery?":"Format?",options:n.map(l=>({value:l,label:l}))})),onDone:n=>t(Object.values(n).join(" \xB7 "))}),(0,L.jsx)("output",{children:e})]})}function bN(){let[e,t]=(0,ze.useState)([]);return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(ol,{from:"You",children:"Check stock for 100 posters."}),(0,L.jsx)(X,{onClick:()=>{let n=performance.now(),a=[120,80,50].reduce((l,o)=>l+o,0);t([{label:"Count sheets",start:0,ms:Math.max(1,Math.ceil(performance.now()-n)),id:"stock",detail:a+" sheets in stock"}])},children:"Check sample inventory"}),e.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Dl,{label:"Tools",steps:e}),(0,L.jsx)(ol,{from:"Assistant",children:"There are enough sheets for 100 posters."})]})]})}function vN(){let[e,t]=(0,ze.useState)(0),n="Your proof is ready for review in the studio.".split(" ");return(0,ze.useEffect)(()=>{if(!e||e>=n.length)return;let a=setTimeout(()=>t(e+1),180);return()=>clearTimeout(a)},[e,n.length]),(0,L.jsxs)(Ve,{children:[(0,L.jsx)(X,{onClick:()=>t(1),children:"Stream sample"}),(0,L.jsx)(da,{label:"Response",value:e,max:n.length}),(0,L.jsx)("output",{children:n.slice(0,e).join(" ")})]})}function yN(){let[e,t]=(0,ze.useState)(!1);return e?(0,L.jsx)(ma,{title:"Proof archived",after:(0,L.jsx)(X,{onClick:()=>t(!1),children:"Undo"})}):(0,L.jsx)(ma,{title:"Studio proof",after:(0,L.jsx)(X,{onClick:()=>t(!0),children:"Archive"})})}function SN(){let[e,t]=(0,ze.useState)("Cotton");return(0,L.jsxs)(pi,{label:"Paper choice",children:["Print 100 copies on"," ",(0,L.jsx)(il,{label:"Stock",placeholder:"paper",options:["Cotton","Kraft","Card"].map(n=>({value:n,label:n})),value:e,onValueChange:t}),"."]})}function CN(){let[e,t]=(0,ze.useState)(new Set),[n,a]=(0,ze.useState)("");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(nl,{label:"Proofs",height:184,minWidth:220,selectable:!0,selected:e,onSelectedChange:t,rows:["Cover","Index","Back"],columns:[{key:"proof",header:"Proof",cell:l=>l}],rowKey:l=>l}),(0,L.jsx)(Ur,{open:e.size>0,children:(0,L.jsxs)(X,{onClick:()=>a(Array.from(e).join(", ")),children:["Preview ",e.size," proofs"]})}),(0,L.jsx)("output",{children:n})]})}P();var za=U(Re(),1);var be=U(Q(),1),Au={hue:["Accent hue",0,360,288],chroma:["Chroma %",0,130,100],size:["Type size",12,22,15],space:["Spacing unit",2,8,4],radius:["Card radius",8,44,30],contrast:["Surface tint %",0,18,4],depth:["Press depth %",0,16,6],reach:["Connection reach",1,96,42],stiffness:["Stiffness",100,800,420],damping:["Damping",10,65,34],speed:["Playback %",20,150,100]},C1=Object.fromEntries(Object.entries(Au).map(([e,t])=>[e,t[3]]));function xN({v:e,overlay:t,still:n,run:a}){let l=(0,za.useRef)(null),o=(0,za.useRef)(null);return(0,za.useEffect)(()=>{let i=e.speed/100,r=()=>{let u=248-150*ke(s.get(),0,1.1),c={x:20,y:46,w:66,h:66,r:e.radius,k:e.reach};l.current?.setAttribute("d",hn([c,{...c,x:u}])),o.current?.setAttribute("x",String(u))},s=Na(0,r,e.stiffness*i*i,e.damping*i);return r(),n?s.jump(1):s.to(1),()=>s.end()},[e,a,n]),(0,be.jsxs)("svg",{viewBox:"0 0 336 158",width:"100%",role:"img","aria-label":"Two surfaces coming together",children:[(0,be.jsx)("path",{ref:l,fill:"var(--sl-act)"}),(0,be.jsxs)("g",{visibility:t?"visible":"hidden",fill:"none",stroke:"var(--sl-ink)",strokeDasharray:"4 3",children:[(0,be.jsx)("rect",{x:"20",y:"46",width:"66",height:"66"}),(0,be.jsx)("rect",{ref:o,y:"46",width:"66",height:"66"})]})]})}function x1({motion:e}){let[t,n]=(0,za.useState)(C1),[a,l]=(0,za.useState)(!0),[o,i]=(0,za.useState)(!1),[r,s]=(0,za.useState)(0),[u,c]=(0,za.useState)("Onest"),p=u==="Onest"?'"Onest Variable", system-ui, sans-serif':u==="Serif"?"Georgia, serif":"ui-monospace, monospace",f={"--sl-hue":String(t.hue),"--sl-chroma":String(t.chroma/100),"--sl-size":t.size+"px","--sl-font":p,"--sl-r-card":t.radius+"px","--sl-press-depth":String(1-t.depth/100),"--sl-act":`light-dark(oklch(0.505 ${(t.chroma*.00179).toFixed(4)} ${t.hue}), oklch(0.515 ${(t.chroma*.00172).toFixed(4)} ${t.hue}))`,"--sl-surface-default":`color-mix(in oklab, var(--sl-act) ${t.contrast}%, var(--sl-sheet))`,...Object.fromEntries([1,2,3,4,6].map(b=>["--sl-space-"+b,b*t.space+"px"]))},d=e?["stiffness","damping","reach","radius","depth","speed"]:["hue","chroma","size","space","radius","contrast","depth"];return(0,be.jsxs)("div",{className:"page handbook",children:[(0,be.jsx)("h1",{children:"Playground"}),(0,be.jsxs)(tt,{children:[(0,be.jsx)("a",{href:"#playground",className:"chip","aria-current":e?void 0:"page",children:"Token studio"}),(0,be.jsx)("a",{className:"chip",href:"#playground/motion","aria-current":e?"page":void 0,children:"Motion lab"})]}),(0,be.jsxs)("section",{className:"bench",children:[(0,be.jsx)("div",{className:"demo",style:{...f,fontFamily:p,fontSize:t.size},children:(0,be.jsx)("div",{className:"specimen",children:e?(0,be.jsxs)(Ve,{children:[(0,be.jsx)(xN,{v:t,overlay:a,still:o,run:r}),(0,be.jsxs)(tt,{children:[(0,be.jsx)(X,{tone:"act",onClick:()=>s(r+1),children:"Replay"}),(0,be.jsx)(rn,{label:"Geometry",checked:a,onCheckedChange:l,on:"Geometry",off:"Geometry"}),(0,be.jsx)(rn,{label:"Reduce motion",checked:o,onCheckedChange:i,on:"Reduced",off:"Reduce motion"})]}),(0,be.jsx)("small",{children:"Playback respects your system motion preference."})]}):(0,be.jsx)(Pn,{padding:"xl",children:(0,be.jsxs)(Ve,{gap:"lg",children:[(0,be.jsx)("small",{children:"STUDIO / 03"}),(0,be.jsx)("strong",{style:{fontSize:"1.65em"},children:"Proof settings"}),(0,be.jsx)(Jt,{label:"Project",children:(0,be.jsx)(Ce,{defaultValue:"Spring catalogue"})}),(0,be.jsx)(gn,{label:"Stock",options:["Cotton","Card","Kraft"].map(b=>({label:b,value:b}))}),(0,be.jsx)(on,{defaultChecked:!0,children:"Email me a proof"}),(0,be.jsx)(X,{tone:"act",onRun:async()=>"Saved",children:"Save settings"})]})})})}),(0,be.jsxs)("div",{className:"knobs",children:[(0,be.jsxs)(tt,{children:[(0,be.jsx)("strong",{children:e?"Motion":"Tokens"}),(0,be.jsx)(X,{tone:"quiet",onClick:()=>{n(C1),c("Onest"),l(!0),i(!1)},children:"Reset"})]}),!e&&(0,be.jsx)(Rl,{label:"Typeface",value:u,onValueChange:c,options:["Onest","Serif","Mono"].map(b=>({label:b,value:b}))}),d.map(b=>(0,be.jsxs)("label",{className:"tuner",children:[Au[b][0],(0,be.jsx)("span",{"aria-hidden":"true",children:t[b]}),(0,be.jsx)("input",{"aria-label":Au[b][0],type:"range",min:Au[b][1],max:Au[b][2],value:t[b],onChange:x=>n({...t,[b]:Number(x.target.value)})})]},b))]})]}),(0,be.jsx)(st,{title:e?"Spring and geometry settings":"Theme CSS",code:e?`const speed = ${t.speed/100}
const spring = makeSpring(0, paint, ${t.stiffness} * speed ** 2, ${t.damping} * speed)
const geometry = { r: ${t.radius}, k: ${t.reach} }
// Call spring.end() on cleanup.`:`:root {
${Object.entries(f).map(([b,x])=>"  "+b+": "+x+";").join(`
`)}
}`})]})}var G=U(Q(),1),Vd={components:"Components",foundations:"Foundations",primitives:"Primitives",patterns:"Patterns",playground:"Playground"},ng=Object.keys(zd),wN=Object.keys(Ru),Hd=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2"),w1=e=>Ba(Hd(e)),TN={Forms:["CreateAccount","Onboarding","InlineEditing","ConditionalFields","Autosave","Address"],"Application interfaces":["FilterBuilder","CommandCenter","BulkActions","Notifications","EditableTable","MasterDetail"],Interactions:["Conversation","ToolResponse","Streaming","UndoAction","ContextualEditing","SelectionActions"]};function EN({item:e}){let t=wN.find(n=>w1(n)===e);if(t){let n=Ru[t],a=Tn.patterns[t];return(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("a",{className:"crumb",href:"#patterns",children:"\u2190 Patterns"}),(0,G.jsx)("h1",{children:Hd(t)}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)("div",{className:"specimen",children:(0,G.jsx)(n,{})})}),(0,G.jsx)(tt,{children:[...new Set([...a.matchAll(/<(\w+)\b/g)].map(l=>l[1]))].map(l=>{let o=cn.find(i=>ko(i)===l);return o?(0,G.jsx)("a",{className:"chip",href:rl(o),children:o},l):ng.includes(l)?(0,G.jsx)("a",{className:"chip",href:"#primitives/"+Ba(l),children:l},l):null})}),(0,G.jsx)(st,{title:"Install pattern",code:"npx slat-ui add pattern-"+e}),(0,G.jsx)(st,{title:Hd(t),code:a})]})}return(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Patterns"}),(0,G.jsx)("p",{className:"soft",children:"Open a working example to install it or copy its source. Examples use local sample data."}),Object.entries(TN).map(([n,a])=>(0,G.jsxs)("section",{children:[(0,G.jsx)("h2",{children:n}),(0,G.jsx)("div",{className:"recipes",children:a.map(l=>{let o=Ru[l];return(0,G.jsxs)("article",{children:[(0,G.jsx)("h3",{children:(0,G.jsxs)("a",{href:"#patterns/"+w1(l),children:[Hd(l)," \u2197"]})}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)("div",{className:"specimen",children:(0,G.jsx)(o,{})})})]},l)})})]},n))]})}function NN(){let[e,t]=(0,Ou.useState)({});return(0,Ou.useEffect)(()=>{let n=document.documentElement,a=()=>{let o=getComputedStyle(n);t(Object.fromEntries(Array.from(o).filter(i=>i.startsWith("--sl-")).sort().map(i=>[i,o.getPropertyValue(i).trim()])))},l=new MutationObserver(a);return l.observe(n,{attributes:!0}),a(),()=>l.disconnect()},[]),(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Foundations"}),(0,G.jsxs)("p",{className:"soft",children:["Change appearance in the toolbar to see the active values."," ",(0,G.jsx)("a",{href:"#playground",children:"Customize tokens \u2197"})]}),(0,G.jsx)("div",{className:"swatches",children:["ground","sheet","raised","fill","body","act","ink","mute","focus","act-ink","on-act","hair","good","note","bad","bad-fill"].map(n=>(0,G.jsxs)("div",{children:[(0,G.jsx)("div",{style:{background:"var(--sl-"+n+")"}}),(0,G.jsx)("code",{children:n})]},n))}),(0,G.jsxs)("div",{className:"recipes",children:[(0,G.jsx)(Pn,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Typography"}),(0,G.jsx)("strong",{style:{fontSize:"1.6em"},children:"Cotton rag, 300 gsm"}),(0,G.jsxs)("p",{children:["Body text \xB7 ",e["--sl-size"]]}),(0,G.jsxs)("small",{children:["Caption \xB7 ",e["--sl-small"]]})]})}),(0,G.jsx)(Pn,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Geometry"}),["item","field","pop","card","panel"].map(n=>(0,G.jsxs)("div",{style:{background:"var(--sl-body)",color:"var(--sl-act-ink)",padding:"var(--sl-space-3)",borderRadius:"var(--sl-r-"+n+")"},children:[n," \xB7 ",e["--sl-r-"+n]]},n))]})}),(0,G.jsx)(Pn,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Spacing"}),(0,G.jsxs)("p",{children:["Control height \xB7 ",e["--sl-h"]]}),(0,G.jsxs)("p",{children:["Horizontal padding \xB7 ",e["--sl-pad"]]}),[1,2,3,4,6].map(n=>(0,G.jsxs)(tt,{children:[(0,G.jsx)("span",{style:{width:"var(--sl-space-"+n+")",height:16,background:"var(--sl-act)"}}),e["--sl-space-"+n]]},n))]})}),(0,G.jsx)(Pn,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Interaction"}),(0,G.jsx)("p",{children:"Selected neighbors join. Panels grow from their triggers. Use text and native controls to preserve meaning without color. Tab through previews to inspect focus."}),(0,G.jsxs)(tt,{children:[(0,G.jsx)(X,{tone:"act",children:"Primary"}),(0,G.jsx)(X,{disabled:!0,children:"Disabled"})]}),(0,G.jsx)(on,{defaultChecked:!0,children:"Selected"}),(0,G.jsx)("a",{href:"#playground/motion",children:"Explore motion \u2197"})]})})]}),(0,G.jsx)("h2",{children:"CSS properties"}),(0,G.jsx)(st,{title:"Resolved root tokens",code:Object.entries(e).map(([n,a])=>n+": "+a+";").join(`
`)})]})}function T1({section:e,item:t,children:n}){let a=cn.find(o=>Ba(o)===t),l=ng.find(o=>Ba(o)===t);return(0,Ou.useEffect)(()=>{let o=document.querySelector(".sections [aria-current]");return o&&(o.parentElement.scrollLeft=o.offsetLeft-o.parentElement.clientWidth/2+o.offsetWidth/2),document.title=(a??l??Vd[e])+" \xB7 Slat",()=>{let i=document.querySelector(".sections [aria-current]");i&&(i.parentElement.scrollLeft=i.offsetLeft-i.parentElement.clientWidth/2+i.offsetWidth/2),document.title="Slat component library"}},[e,t]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("nav",{"aria-label":"Library",className:"sections",children:Object.entries(Vd).map(([o,i])=>(0,G.jsx)("a",{href:"#"+o,"aria-current":e===o?"page":void 0,children:i},o))}),e==="foundations"?(0,G.jsx)(NN,{}):e==="playground"?(0,G.jsx)(x1,{motion:t==="motion"}):e==="patterns"?(0,G.jsx)(EN,{item:t}):e==="primitives"?l?(0,G.jsx)(tg,{name:l}):(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Primitives"}),(0,G.jsx)("p",{className:"soft",children:"Compose new controls with the same layout, geometry and motion as Slat."}),(0,G.jsx)("div",{className:"recipes",children:ng.map(o=>(0,G.jsxs)("article",{children:[(0,G.jsx)("h3",{children:(0,G.jsxs)("a",{href:"#primitives/"+Ba(o),children:[o," \u2197"]})}),(0,G.jsx)("p",{className:"soft",style:{paddingInline:12},children:zd[o]}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)(h1,{name:o})})]},o))}),(0,G.jsx)(st,{title:"Install",code:"npx slat-ui add primitives"})]}):a?(0,G.jsxs)("div",{className:"lib",children:[(0,G.jsx)(b1,{name:a}),(0,G.jsx)(tg,{name:a})]}):n]})}var m=U(Q(),1),{Button:Rt,Select:Ro,report:En}=ga,gi=e=>new Promise(t=>setTimeout(t,e)),Pd=e=>`\u20AC${e.toLocaleString("en")}`,bi=e=>new Date(e+"T00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),ig={Queued:"plain",Printing:"note",Shipped:"good"},E1=e=>{let t=Number(e.id.slice(2));return t>=2e4?-t:t},rg=e=>e.id,D1=[{id:"a",label:"Check files",start:0,ms:420,steps:[{id:"a1",label:"Fonts embedded",start:0,ms:90},{id:"a2",label:"Colors in range",start:90,ms:330}]},{id:"b",label:"Make plates",start:420,ms:1900},{id:"c",label:"Send to press 2",start:2320,ms:300,tone:"warn",detail:(0,m.jsx)("p",{children:"Press 2 was offline. Retried on press 1."})},{id:"d",label:"Send to press 1",start:2620,ms:540}],N1=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?void 0:e.includes("@")?"Finish the part after the @":"Add an @, like mara@example.com",sg={who:"",mail:"",copies:0,paper:"",extras:[],span:{from:"",to:""},how:"",street:"",people:[]};function ug({start:e=sg,onDone:t,onAddCustomer:n}){let[a,l]=(0,ne.useState)(e),o=i=>r=>l(s=>({...s,[i]:r}));return(0,m.jsxs)(Bl,{label:"New order",submit:"Place order",ready:"Everything is in place",onSubmit:async()=>(await gi(900),t(a,Mo.find(i=>i.value===a.who)?.label??""),"Placed"),children:[(0,m.jsxs)(Su,{title:"Who is it for",children:[(0,m.jsx)(Mt,{name:"who",label:"Customer",value:a.who,hint:n?(0,m.jsxs)(m.Fragment,{children:["Not listed?"," ",(0,m.jsx)("button",{type:"button",className:"sl-term",onClick:n,children:"Add a customer"})]}):void 0,children:(0,m.jsx)(wo,{options:Mo,value:a.who,onValueChange:o("who"),placeholder:"Search 10,000 names"})}),(0,m.jsx)(Mt,{name:"mail",label:"Send the proof to",value:a.mail,check:N1,children:(0,m.jsx)(Ce,{type:"email",value:a.mail,onChange:i=>o("mail")(i.target.value),placeholder:"mara@example.com"})})]}),(0,m.jsxs)(Su,{title:"What to print",children:[(0,m.jsx)(Mt,{group:!0,name:"paper",label:"Paper",value:a.paper,children:(0,m.jsx)(Ro,{label:"Paper",fill:!0,options:Wn("Newsprint","Cotton","Card","Tracing"),value:a.paper,onValueChange:o("paper")})}),(0,m.jsx)(Mt,{group:!0,name:"copies",label:"Copies",value:a.copies||"",children:(0,m.jsx)(Ra,{label:"Copies",min:0,max:500,step:10,value:a.copies,onValueChange:o("copies")})}),(0,m.jsx)(Mt,{group:!0,wide:!0,optional:!0,name:"extras",label:"Finishing",value:a.extras,children:(0,m.jsx)(Ma,{label:"Finishing",options:Wn("Fold","Trim","Laminate","Round corners","Perforate","Number"),value:a.extras,onValueChange:o("extras")})})]}),(0,m.jsxs)(Su,{title:"When and where",children:[(0,m.jsx)(Mt,{group:!0,name:"span",label:"Exhibition dates",value:a.span.from,children:(0,m.jsx)(Al,{fold:!0,label:"Exhibition dates",value:a.span,onValueChange:o("span"),min:"2027-01-01"})}),(0,m.jsx)(Mt,{group:!0,name:"how",label:"Delivery",value:a.how,children:(0,m.jsx)(Ro,{label:"Delivery",options:Wn("Pick up","Courier"),value:a.how,onValueChange:o("how")})}),a.how==="Courier"&&(0,m.jsx)(Mt,{wide:!0,name:"street",label:"Street and city",value:a.street,check:i=>i.trim().length<6?"Add the street and the city":void 0,children:(0,m.jsx)(Ce,{value:a.street,onChange:i=>o("street")(i.target.value),placeholder:"Rruga Myslym Shyri 12, Tirana"})}),(0,m.jsx)(Mt,{wide:!0,group:!0,optional:!0,name:"people",label:"Also tell",value:a.people,check:i=>i.some(r=>!r.name||N1(r.mail))?"Each person needs a name and an email":void 0,children:(0,m.jsx)(Th,{name:"Person",add:"Add a person",items:a.people,onItemsChange:o("people"),blank:()=>({name:"",mail:""}),children:(i,r,s)=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Ce,{clearable:!1,"aria-label":`Name, person ${s+1}`,placeholder:"Name",value:i.name,onChange:u=>r({...i,name:u.target.value})}),(0,m.jsx)(Ce,{clearable:!1,"aria-label":`Email, person ${s+1}`,type:"email",placeholder:"Email",value:i.mail,onChange:u=>r({...i,mail:u.target.value})})]})})})]})]})}function kN({open:e,onOpenChange:t,add:n}){let[a,l]=(0,ne.useState)(!1);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Br,{open:e,onOpenChange:t,title:"New order",description:"Set up the print run and delivery.",children:(0,m.jsx)("div",{className:"formwrap",children:(0,m.jsx)(ug,{onAddCustomer:()=>l(!0),onDone:(o,i)=>{n({customer:i,copies:o.copies,due:o.span.from,item:"Poster 500 by 700"}),t(!1)}})})}),(0,m.jsx)(Br,{open:e&&a,onOpenChange:l,title:"Add a customer",children:(0,m.jsx)("div",{className:"formwrap",children:(0,m.jsx)(MN,{done:()=>l(!1)})})})]})}function MN({done:e}){let[t,n]=(0,ne.useState)(""),[a,l]=(0,ne.useState)(""),[o,i]=(0,ne.useState)("");return(0,m.jsxs)(Bl,{label:"New customer",submit:"Save draft",onSubmit:()=>{En(`${t} saved as a draft.`),e()},children:[(0,m.jsx)(Mt,{name:"name",label:"Name",value:t,children:(0,m.jsx)(Ce,{"data-autofocus":!0,value:t,onChange:r=>n(r.target.value),placeholder:"Linden Press"})}),(0,m.jsx)(Mt,{name:"city",label:"City",value:a,children:(0,m.jsx)(Ce,{value:a,onChange:r=>l(r.target.value),placeholder:"Tirana"})}),(0,m.jsx)(Mt,{wide:!0,optional:!0,name:"note",label:"Notes",value:o,hint:"Your order is still open behind this. Drag this panel right to go back.",children:(0,m.jsx)(Ml,{value:o,onChange:r=>i(r.target.value)})})]})}var Wn=(...e)=>e.map(t=>({value:t,label:t}));function k1(e){let t=(0,ne.useMemo)(()=>matchMedia(e),[e]),[n,a]=(0,ne.useState)(t.matches);return(0,ne.useEffect)(()=>{let l=()=>a(t.matches);return t.addEventListener("change",l),()=>t.removeEventListener("change",l)},[t]),n}function RN({go:e,density:t}){let[n,a]=(0,ne.useState)(Dd),[l,o]=(0,ne.useState)("All"),[i,r]=(0,ne.useState)(""),[s,u]=(0,ne.useState)(new Set),[c,p]=(0,ne.useState)(null),f=k1("(max-width: 640px)"),d=k1("(pointer: coarse)"),b=(0,ne.useRef)(2e4),x=(0,ne.useRef)(null),w=(0,ne.useRef)(null),h=(0,ne.useRef)(null);su("k",()=>{!c&&!document.querySelector("dialog[open]")&&h.current?.showModal()});let v=g=>{o(g),u(new Set)},S=[{label:"New order",icon:(0,m.jsx)(ni,{}),run:()=>p("new")},{label:"Press load",icon:(0,m.jsx)(js,{}),run:()=>p("load")},{label:"Job log",icon:(0,m.jsx)(Fs,{}),run:()=>p("log")},...["All","Queued","Printing","Shipped"].map(g=>({label:g+" orders",icon:(0,m.jsx)(vr,{}),run:()=>v(g)}))],y=Mo.find(g=>g.value===i)?.label,C=(0,ne.useMemo)(()=>n.filter(g=>(l==="All"||g.status===l)&&(!y||g.customer===y)),[n,l,y]),O=(0,ne.useMemo)(()=>{let g={};for(let D of n)g[D.status]=(g[D.status]??0)+1;return g},[n]),A=g=>(g==="All"?n.length:O[g]??0).toLocaleString("en"),R=g=>{let D=n.filter(B=>g.has(B.id));a(n.filter(B=>!g.has(B.id))),u(new Set),En(`${g.size.toLocaleString()} ${g.size===1?"order":"orders"} removed.`,{undo:()=>a(B=>{let M=new Set(B.map(k=>k.id));return[...B,...D.filter(k=>!M.has(k.id))].sort((k,V)=>E1(k)-E1(V))})})},N=(g,D)=>{a(B=>B.map(M=>M.id===g?{...M,status:D}:M)),En(`${g} is now ${D.toLowerCase()}.`)},T=(0,ne.useMemo)(()=>[{key:"id",header:"Order",width:"100px",sort:g=>g.id,cell:g=>(0,m.jsx)("b",{className:"strong",children:g.id})},{key:"customer",header:"Customer",width:"minmax(140px, 1fr)",sort:g=>g.customer,cell:g=>g.customer},{key:"item",header:"Item",width:"minmax(156px, 1.1fr)",sort:g=>g.item,cell:g=>(0,m.jsx)("span",{className:"soft",children:g.item})},{key:"status",header:"Status",width:"120px",sort:g=>g.status,cell:g=>(0,m.jsx)(un,{tone:ig[g.status],children:g.status})},{key:"due",header:"Due",width:"88px",sort:g=>g.due,cell:g=>(0,m.jsx)("span",{className:"soft",children:bi(g.due)})},{key:"copies",header:"Copies",width:"84px",num:!0,sort:g=>g.copies,cell:g=>g.copies},{key:"total",header:"Total",width:"108px",num:!0,sort:g=>g.total,cell:g=>Pd(g.total)}],[]);return(0,m.jsxs)(Eo,{title:"Orders",children:[(0,m.jsxs)("div",{className:"page orders",children:[(0,m.jsxs)("div",{className:"top",children:[(0,m.jsxs)("div",{children:[(0,m.jsxs)("div",{className:"studio",children:[(0,m.jsx)(Ks,{}),"Press room"]}),(0,m.jsx)("h1",{children:"Orders"}),(0,m.jsx)("p",{className:"soft",role:"status",children:C.length===n.length?`${n.length.toLocaleString()} orders`:`${C.length.toLocaleString()} of ${n.length.toLocaleString()} orders`})]}),(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(tl,{label:"Find an action",icon:(0,m.jsx)(Qs,{}),onClick:()=>h.current?.showModal()}),(0,m.jsxs)("dialog",{className:"quick","aria-label":"Order commands",ref:h,onClick:g=>{g.target===g.currentTarget&&h.current?.close()},children:[(0,m.jsx)(To,{label:"Order commands",placeholder:"Find an action or filter",rows:6,items:S.map(g=>({icon:g.icon,value:g.label,label:g.label,onSelect:()=>{h.current?.close(),g.run()}}))}),(0,m.jsx)(Rt,{tone:"quiet",onClick:()=>h.current?.close(),children:"Close"})]}),(0,m.jsx)(Rt,{className:"lesser",icon:(0,m.jsx)(js,{}),ref:x,onClick:()=>p(c==="load"?null:"load"),children:"Press load"}),(0,m.jsx)(Rt,{className:"lesser",icon:(0,m.jsx)(Fs,{}),ref:w,onClick:()=>p(c==="log"?null:"log"),children:"Job log"}),(0,m.jsx)(Rt,{tone:"act",icon:(0,m.jsx)(ni,{}),onClick:()=>p("new"),children:"New order"})]})]}),(0,m.jsxs)("div",{className:"filters",children:[(0,m.jsx)("fieldset",{className:"queue","aria-label":"Order status",children:["All","Queued","Printing","Shipped"].map(g=>(0,m.jsxs)("label",{children:[(0,m.jsx)("input",{type:"radio",name:"order-status",value:g,checked:l===g,onChange:()=>v(g)}),(0,m.jsx)("span",{children:g}),(0,m.jsx)("b",{children:A(g)}),(0,m.jsx)("i",{style:{width:g==="All"?"100%":(O[g]??0)/Math.max(1,n.length)*100+"%"}})]},g))}),(0,m.jsx)("div",{className:"who",children:(0,m.jsx)(wo,{label:"Customer",options:Mo,value:i,onValueChange:g=>{r(g),u(new Set)},placeholder:"All customers"})}),i&&(0,m.jsx)(tl,{tone:"quiet",icon:(0,m.jsx)(wn,{size:16}),label:"Clear customer",onClick:()=>{r(""),u(new Set)}})]}),(0,m.jsx)(Ln,{open:s.size>0,className:"bulkfold",children:(0,m.jsxs)("div",{className:"bulk",children:[(0,m.jsxs)("strong",{children:[s.size.toLocaleString()," selected"]}),(0,m.jsx)(Rt,{icon:(0,m.jsx)(go,{}),onRun:async()=>(await gi(1100),"Labels sent"),children:"Print labels"}),(0,m.jsx)(wd,{icon:(0,m.jsx)(ho,{}),label:"Remove",question:`Remove ${s.size.toLocaleString()} ${s.size===1?"order":"orders"}?`,confirm:"Remove",onConfirm:()=>R(s)},n.length),(0,m.jsx)(Rt,{tone:"quiet",onClick:()=>u(new Set),children:"Deselect"})]})}),(0,m.jsx)("div",{className:"tablebox",children:(0,m.jsx)(nl,{label:"Orders",rows:C,columns:T,rowKey:rg,selectable:!0,selected:s,onSelectedChange:u,height:"100%",compact:z1,minWidth:912,rowHeight:t==="spacious"?60:t==="compact"&&!d?40:52,detailHeight:f?178:112,empty:(0,m.jsx)(Oa,{title:"No orders match",children:(0,m.jsx)("p",{children:"Try another status, or clear the customer."})}),detail:g=>(0,m.jsxs)("div",{className:"detail",children:[(0,m.jsxs)("p",{className:"soft",children:[g.copies," copies for ",g.customer,", due ",bi(g.due),"."]}),(0,m.jsxs)("div",{children:[(0,m.jsx)(So,{label:"Move to",items:["Queued","Printing","Shipped"].map(D=>({label:D,disabled:D===g.status,onSelect:()=>N(g.id,D)}))}),(0,m.jsx)(Rt,{icon:(0,m.jsx)(yr,{}),onRun:async()=>{if(await gi(1e3),g.copies%3===0)throw new Error("Press 2 is offline");return"Proof sent"},children:"Send proof"}),(0,m.jsx)(wd,{icon:(0,m.jsx)(ho,{}),label:"Remove",question:"Remove this order?",confirm:"Remove",onConfirm:()=>R(new Set([g.id]))})]})]})})})]}),(0,m.jsx)(kN,{open:c==="new",onOpenChange:g=>p(g?"new":null),add:g=>{let D=`P-${b.current++}`;a([{...g,id:D,status:"Queued",total:g.copies*3},...n]),o("All"),r(""),En(`${D} placed for ${g.customer}.`,{undo:()=>a(B=>B.filter(M=>M.id!==D))})}}),(0,m.jsx)(lu,{open:c==="load",returnFocusRef:x,onOpenChange:()=>p(null),title:"Press load",description:"Production this week",footer:(0,m.jsx)(Rt,{onClick:()=>p("log"),icon:(0,m.jsx)(Fs,{}),children:"View job log"}),children:(0,m.jsxs)("div",{className:"stack wide",children:[(0,m.jsx)(di,{title:"Sheets per day",data:Bd,format:g=>`${g} sheets`}),(0,m.jsx)(da,{label:"Press 1, blue plate",value:64}),(0,m.jsx)(da,{label:"Press 2, connecting"}),(0,m.jsx)(Ol,{title:"Press 2 is reconnecting",tone:"note",children:"The last job went to press 1."})]})}),(0,m.jsx)(ou,{open:c==="log",returnFocusRef:w,onOpenChange:()=>p(null),title:"Job log",description:"P-10004 \xB7 4 steps \xB7 3.16 s",footer:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("small",{children:"Press 1 \xB7 1 retry"}),(0,m.jsx)(Rt,{icon:(0,m.jsx)(js,{}),onClick:()=>p("load"),children:"Press load"})]}),children:(0,m.jsx)(Dl,{label:"Job log",steps:D1})})]})}var ag=({kind:e})=>{let[t,n]=(0,ne.useState)(!1),[a,l]=(0,ne.useState)("Cotton"),[o,i]=(0,ne.useState)("14:30"),[r,s]=(0,ne.useState)(!1),u=ga[e],c=e==="Sheet"?"Paper stock":e==="Drawer"?"Pickup time":"Review proof";return(0,m.jsx)("div",{className:"mini proof-stage",children:(0,m.jsxs)(Eo,{title:"Proof",children:[(0,m.jsxs)("div",{className:"minipage",children:[(0,m.jsxs)("div",{className:"proof-art","aria-hidden":!0,children:[(0,m.jsx)("i",{}),(0,m.jsx)("i",{}),(0,m.jsx)("i",{})]}),(0,m.jsxs)("div",{className:"proof-row",children:[(0,m.jsxs)("div",{children:[(0,m.jsx)("strong",{children:"Studio poster"}),(0,m.jsx)("small",{children:e==="Sheet"?a:e==="Drawer"?o:r?"Approved":"Proof 03"})]}),(0,m.jsxs)(Rt,{onClick:()=>n(!0),children:["Open ",e.toLowerCase()]})]})]}),(0,m.jsx)(u,{open:t,onOpenChange:n,title:c,children:e==="Sheet"?(0,m.jsx)(xo,{label:"Paper stock",options:[{label:"Cotton",hint:"300 gsm",value:"Cotton"},{label:"Tracing",hint:"90 gsm",value:"Tracing"},{label:"Card",hint:"250 gsm",value:"Card"}],value:a,onValueChange:l}):e==="Drawer"?(0,m.jsx)(No,{label:"Pickup time",value:o,onValueChange:i}):(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)("p",{className:"soft",children:"Studio poster \xB7 100 copies on cotton rag"}),(0,m.jsx)(Rt,{tone:"act",icon:(0,m.jsx)(an,{}),onClick:()=>{s(!r),n(!1)},children:r?"Reopen proof":"Approve proof"})]})})]})})},AN=()=>{let[e,t]=(0,ne.useState)(["Proof is ready.","The red looks heavy.","I can cut it by a tenth."]),[n,a]=(0,ne.useState)(0);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("div",{className:"mini",children:(0,m.jsx)(yu,{label:"Chat",count:e.length,children:e.map((l,o)=>(0,m.jsx)(ol,{from:o%2?"Mara Hoti":"Press Room",side:o%2?"end":"start",children:l},o))})}),(0,m.jsx)(Rt,{onClick:()=>{t([...e,["Sounds good.","Sending it now.","Thank you."][n%3]]),a(n+1)},children:"Add a message"})]})},Du=[{label:"Copy",icon:(0,m.jsx)(ai,{size:16}),onSelect:()=>En("Copied the order.")},{label:"Move",icon:(0,m.jsx)(yr,{size:16}),onSelect:()=>En("Moved.")},{label:"Remove",icon:(0,m.jsx)(ho,{size:16}),tone:"danger",onSelect:()=>En("Removed.",{undo(){}})}],ON={"Proof Compare":()=>(0,m.jsx)(Eu,{}),"Revision Field":()=>(0,m.jsx)(Nu,{}),Allocation:()=>(0,m.jsx)(ku,{}),Accordion:()=>(0,m.jsx)(wr,{defaultValue:["a"],items:[{value:"a",label:"Delivery",content:"Bike courier, Thursday."},{value:"b",label:"Returns",content:"Send it back within 14 days."}]}),Alert:()=>(0,m.jsx)(Ol,{title:"Press 2 is offline",tone:"warn",children:"Jobs are going to press 1."}),Picker:()=>(0,m.jsx)(Rl,{label:"Paper",defaultValue:"Cotton",options:[["Newsprint","45 gsm"],["Cotton","300 gsm"],["Card","250 gsm"],["Tracing","90 gsm"],["Kraft","120 gsm"]].map(([e,t])=>({value:e,label:e,hint:t}))}),Sentence:()=>(0,m.jsx)(B1,{}),Tape:()=>(0,m.jsx)(Dr,{label:"Copies",min:1,max:120,defaultValue:40}),"Alert Dialog":()=>(0,m.jsx)(Ih,{}),"Aspect Ratio":()=>(0,m.jsx)(mu,{ratio:16/7,style:{background:"var(--sl-tint)",color:"var(--sl-act-ink)",borderRadius:18,display:"grid",placeItems:"center"},children:"16 by 7"}),Attachment:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(_r,{name:"poster-final.pdf",size:"4.2 MB",onRemove:()=>En("File removed.")}),(0,m.jsx)(_r,{name:"cover.png",progress:62})]}),Avatar:()=>(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)($n,{name:"Mara Hoti"}),(0,m.jsx)($n,{name:"Press Room"}),(0,m.jsx)($n,{name:"Ilir Dema"})]}),Badge:()=>(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(un,{children:"Queued"}),(0,m.jsx)(un,{tone:"note",children:"Printing"}),(0,m.jsx)(un,{tone:"good",children:"Shipped"}),(0,m.jsx)(un,{tone:"warn",children:"Late"})]}),Breadcrumb:()=>(0,m.jsx)(du,{items:[{label:"Shop",href:"#orders"},{label:"Orders",href:"#orders"},{label:"P-10004"}]}),Bubble:()=>(0,m.jsx)(Pr,{children:"The red looks heavy."}),Button:()=>(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(Rt,{tone:"act",onRun:async()=>(await gi(900),"Saved"),children:"Save"}),(0,m.jsx)(Rt,{onRun:async()=>{throw await gi(700),new Error("No connection")},children:"Fail"}),(0,m.jsx)(tl,{icon:(0,m.jsx)(ni,{}),label:"Add page",reveal:!0})]}),"Button Group":()=>(0,m.jsx)(Xh,{}),Calendar:()=>(0,m.jsx)(si,{defaultValue:"2027-01-14"}),Card:()=>(0,m.jsxs)(ui,{title:"Cotton rag",style:{background:"var(--sl-sheet)"},children:[(0,m.jsxs)("div",{className:"stocks","aria-hidden":!0,children:[(0,m.jsx)("i",{}),(0,m.jsx)("i",{}),(0,m.jsx)("i",{})]}),(0,m.jsxs)("div",{className:"spec",children:[(0,m.jsx)("span",{children:"Soft, uncoated"}),(0,m.jsx)(un,{children:"300 gsm"})]})]}),Carousel:()=>(0,m.jsx)(uu,{label:"Papers",itemWidth:180,children:["Newsprint","Cotton rag","Card","Tracing"].map(e=>(0,m.jsx)(ui,{title:e,children:(0,m.jsx)("span",{className:"soft",children:"Sample sheet"})},e))}),Chart:()=>(0,m.jsx)(di,{title:"Sheets per day",data:Bd,height:110}),Checkbox:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(on,{defaultChecked:!0,hint:"One PDF by email",children:"Send a proof"}),(0,m.jsx)(on,{indeterminate:!0,children:"Some rows"})]}),"Code Block":()=>(0,m.jsx)(st,{title:"Terminal",code:"npx slat-ui add select"}),Collapsible:()=>(0,m.jsx)(xr,{label:"Shipping notes",children:"Leave it with the front desk."}),Combobox:()=>(0,m.jsx)(wo,{label:"Customer",options:Mo,defaultValue:"c42",rows:4}),Command:()=>(0,m.jsx)(To,{label:"Commands",rows:4,placeholder:"Find an action or page",items:[{label:"Open orders",value:"orders",hint:"Page",icon:(0,m.jsx)(vr,{}),onSelect:()=>{location.hash="orders"}},{label:"Install Slat",value:"install",hint:"Page",icon:(0,m.jsx)(lh,{}),onSelect:()=>{location.hash="install"}},...Du.map(e=>({...e,value:e.label,hint:"Proof"}))]}),"Context Menu":()=>(0,m.jsx)(nu,{label:"Proof actions",items:Du,children:(0,m.jsxs)("div",{tabIndex:0,className:"target",role:"group","aria-label":"Proof 3, right-click for actions",children:[(0,m.jsx)(ka,{size:24}),(0,m.jsxs)("span",{children:["Proof 03.pdf",(0,m.jsx)("small",{children:"Right-click or tap the menu"})]}),(0,m.jsx)(tl,{icon:(0,m.jsx)(sh,{}),label:"Proof menu",onClick:e=>e.currentTarget.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0}))})]})}),"Data Table":()=>(0,m.jsx)(nl,{label:"Recent orders",rows:zN,rowKey:rg,height:"calc(42px + 3 * var(--sl-table-row,48px))",minWidth:232,columns:HN,detail:e=>(0,m.jsxs)("p",{children:[e.copies," copies, due ",bi(e.due)]}),detailHeight:48}),"Time Input":()=>(0,m.jsx)(No,{label:"Pickup time",defaultValue:"14:30"}),"Date Picker":()=>(0,m.jsx)(Hr,{label:"Due",defaultValue:"2027-01-14"}),Dialog:()=>(0,m.jsx)(ag,{kind:"Dialog"}),Sheet:()=>(0,m.jsx)(ag,{kind:"Sheet"}),Drawer:()=>(0,m.jsx)(ag,{kind:"Drawer"}),Direction:()=>(0,m.jsx)(bu,{dir:"rtl",children:(0,m.jsx)(Ro,{label:"\u062D\u062C\u0645",options:Wn("\u0635\u063A\u064A\u0631","\u0645\u062A\u0648\u0633\u0637","\u0643\u0628\u064A\u0631")})}),"Dropdown Menu":()=>(0,m.jsx)(jh,{}),Empty:()=>(0,m.jsx)(Oa,{title:"No proofs yet",children:(0,m.jsx)("p",{children:"Upload a PDF to make the first one."})}),Field:()=>(0,m.jsx)(Jt,{label:"Name",hint:"As it appears on the label",children:(0,m.jsx)(Ce,{defaultValue:"Linden Press",maxLength:30})}),"Hover Card":()=>(0,m.jsx)($s,{before:"Checked by ",label:"Mara Hoti",children:(0,m.jsx)(ma,{before:(0,m.jsx)($n,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),Input:()=>(0,m.jsxs)("div",{className:"stack pairs",children:[(0,m.jsx)(Jt,{label:"Email",error:"Add an @, like mara@example.com",children:(0,m.jsx)(Ce,{defaultValue:"mara.example.com"})}),(0,m.jsx)(Jt,{label:"Password",children:(0,m.jsx)(Ce,{type:"password",defaultValue:"linden-press",autoComplete:"off"})})]}),"Input Group":()=>(0,m.jsx)(Nr,{"aria-label":"Price",defaultValue:"340",after:(0,m.jsx)("span",{children:"euro"})}),"Input OTP":()=>(0,m.jsx)(kr,{"aria-label":"Code",defaultValue:"402"}),Item:()=>(0,m.jsx)(ma,{before:(0,m.jsx)($n,{name:"Press Room"}),title:"Press Room",hint:"4 jobs waiting",after:(0,m.jsx)(Rt,{children:"Open"})}),Kbd:()=>(0,m.jsxs)("p",{children:[(0,m.jsx)(Vr,{children:"Ctrl"})," ",(0,m.jsx)(Vr,{children:"K"})," opens search"]}),Label:()=>(0,m.jsxs)("div",{className:"stack tightly",children:[(0,m.jsx)(au,{htmlFor:"lbl",children:"Copies"}),(0,m.jsx)(Ce,{id:"lbl",defaultValue:"40"})]}),Marker:()=>(0,m.jsx)(vu,{children:"Mara joined"}),Menubar:()=>(0,m.jsx)(tu,{label:"File",menus:[{label:"File",items:Du.slice(0,2)},{label:"Edit",items:Du}]}),Message:()=>(0,m.jsx)(ol,{from:"Mara Hoti",time:"14:02",children:"The red looks heavy."}),"Message Scroller":()=>(0,m.jsx)(AN,{}),"Native Select":()=>(0,m.jsx)(Or,{"aria-label":"City",options:Wn("Tirana","Durres","Vlore")}),"Navigation Menu":()=>(0,m.jsx)(cu,{label:"Site",items:[{label:"Home",href:"#components",current:!0},{label:"Papers",links:[{label:"Cotton rag",href:"#components",hint:"300 gsm"},{label:"Card",href:"#components",hint:"250 gsm"}]},{label:"Help",href:"#install"}]}),Pagination:()=>(0,m.jsx)(zr,{pages:9}),Popover:()=>(0,m.jsx)(oi,{before:"Paper is ",label:"300 gsm",children:(0,m.jsx)("p",{children:"That is about as thick as a postcard."})}),Progress:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(da,{label:"Blue plate",value:64}),(0,m.jsx)(da,{label:"Connecting"})]}),Questionnaire:()=>(0,m.jsx)(fi,{onDone:()=>En("Answers saved."),defaultValue:{a:"Poster"},questions:[{id:"a",ask:"What are you printing?",options:Wn("Poster","Book","Card")},{id:"b",ask:"How soon?",options:Wn("This week","Next week","No rush")}]}),"Radio Group":()=>(0,m.jsx)(xo,{label:"Speed",defaultValue:"n",options:[{value:"n",label:"Normal",hint:"5 days"},{value:"f",label:"Fast",hint:"2 days, costs 20 euro more"}]}),Resizable:()=>(0,m.jsx)("div",{className:"mini",children:(0,m.jsx)(ru,{label:"Panes",start:(0,m.jsx)("div",{className:"pane",children:"Files"}),end:(0,m.jsx)("div",{className:"pane",children:"Preview"})})}),"Scroll Area":()=>(0,m.jsx)(gu,{label:"Notes",className:"sl-sheet passes",children:Array.from({length:9},(e,t)=>(0,m.jsxs)("p",{children:["Pass ",t+1," checked"]},t))}),Select:()=>(0,m.jsx)(Ro,{label:"Size",options:Wn("Small","Medium","Large"),defaultValue:"Medium"}),Separator:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)("span",{children:"Above"}),(0,m.jsx)(pu,{}),(0,m.jsx)("span",{children:"Below"})]}),Sidebar:()=>(0,m.jsx)("div",{className:"mini",children:(0,m.jsx)(iu,{label:"Example",defaultFolded:!1,groups:[{items:[{label:"Orders",href:"#orders"},{label:"Components",href:"#components",current:!0}]}]})}),Skeleton:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(ci,{width:"60%"}),(0,m.jsx)(ci,{}),(0,m.jsx)(ci,{width:"80%"})]}),Slider:()=>(0,m.jsx)(Ra,{label:"Copies",min:0,max:500,step:10,defaultValue:180}),Spinner:()=>(0,m.jsx)(hu,{}),Switch:()=>(0,m.jsx)(rn,{label:"Finish",off:"Matte finish",on:"Gloss finish"}),Table:()=>(0,m.jsxs)(ri,{"aria-label":"Papers",children:[(0,m.jsx)("thead",{children:(0,m.jsxs)("tr",{children:[(0,m.jsx)("th",{children:"Paper"}),(0,m.jsx)("th",{"data-num":!0,children:"Weight"})]})}),(0,m.jsxs)("tbody",{children:[(0,m.jsxs)("tr",{children:[(0,m.jsx)("td",{children:"Cotton rag"}),(0,m.jsx)("td",{"data-num":!0,children:"300 gsm"})]}),(0,m.jsxs)("tr",{children:[(0,m.jsx)("td",{children:"Card"}),(0,m.jsx)("td",{"data-num":!0,children:"250 gsm"})]})]})]}),Tabs:()=>(0,m.jsx)(ii,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,m.jsx)("p",{children:"Second pass, three inks."})},{value:"d",label:"Delivery",content:(0,m.jsx)("p",{children:"Thursday morning."})},{value:"i",label:"Invoice",content:(0,m.jsx)("p",{children:"\u20AC340, due in 14 days."})}]}),Textarea:()=>(0,m.jsx)(Jt,{label:"Notes",children:(0,m.jsx)(Ml,{defaultValue:"Keep the red light."})}),Toast:()=>(0,m.jsxs)(tt,{children:[(0,m.jsx)(Rt,{onClick:()=>En("Proof 4 moved to the archive.",{undo(){}}),children:"With undo"}),(0,m.jsx)(Rt,{onClick:()=>{xh(gi(1800),{busy:"Sending 3 proofs\u2026",done:"3 proofs sent."}).catch(()=>{})},children:"With work"}),(0,m.jsx)(Rt,{onClick:()=>En("Press 2 is offline.",{tone:"warn",detail:"Jobs are going to press 1.",action:{label:"See orders",run:()=>location.hash="orders"}}),children:"With a problem"})]}),Toggle:()=>(0,m.jsx)(yo,{defaultPressed:!0,children:"Show grid"}),Foresight:()=>(0,m.jsx)(Yh,{}),Estimate:()=>(0,m.jsx)(Qh,{}),Tradeoff:()=>(0,m.jsx)(Zh,{}),Gist:()=>(0,m.jsx)($h,{}),Rewind:()=>(0,m.jsx)(Wh,{}),Arrange:()=>(0,m.jsx)(Fh,{}),Board:()=>(0,m.jsx)(Jh,{}),Tree:()=>(0,m.jsx)(Kh,{}),Form:()=>(0,m.jsx)(ug,{start:{...sg,who:"c42",mail:"mara@example.com",paper:"Cotton",copies:180},onDone:(e,t)=>En(`Order placed for ${t}.`)}),"Multi Select":()=>(0,m.jsx)(Ma,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:Wn("Fold","Trim","Laminate","Round corners","Perforate","Number","Punch holes","Wrap")}),"Multi Combobox":()=>(0,m.jsx)(Ar,{label:"Customers",options:Mo,defaultValue:["c42","c7","c301"],rows:4}),"Date Range":()=>(0,m.jsx)(Al,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}}),"Toggle Group":()=>(0,m.jsx)(Rr,{label:"Inks",options:Wn("Blue","Red"),defaultValue:["Blue"]}),Tooltip:()=>(0,m.jsxs)("p",{children:["Weighs ",(0,m.jsx)(Zs,{text:"Grams per square metre",children:"300 gsm"}),", point at it"]}),Trace:()=>(0,m.jsx)(Dl,{label:"Job",steps:D1}),Typography:()=>(0,m.jsxs)(Lr,{children:[(0,m.jsx)("h3",{children:"Keep the red light"}),(0,m.jsxs)("p",{children:["Heavy ink dries slowly. ",(0,m.jsx)("a",{href:"#install",children:"Read more"})]})]})},M1=({size:e=28})=>(0,m.jsx)("svg",{width:e,height:e,viewBox:"0 0 28 28","aria-hidden":"true",children:(0,m.jsx)("path",{fill:"currentColor",d:hn([{x:1,y:3.5,w:18,h:10,r:5,k:7},{x:9,y:14.5,w:18,h:10,r:5,k:7}])})});function B1({big:e}){let[t,n]=(0,ne.useState)(0),[a,l]=(0,ne.useState)(""),[o,i]=(0,ne.useState)([]),[r,s]=(0,ne.useState)({from:"",to:""}),u=t>0&&a&&o.length>0&&r.from;return(0,m.jsxs)("div",{className:"order",children:[(0,m.jsxs)(pi,{label:"Print order, as a sentence",children:["Print",(0,m.jsx)(il,{label:"Copies",placeholder:"how many",value:t?String(t):"",onValueChange:()=>{},children:(0,m.jsx)("div",{className:"blankpad",children:(0,m.jsx)(Ra,{label:"Copies",min:0,max:500,step:10,value:t,onValueChange:n})})}),"posters on",(0,m.jsx)(il,{label:"Paper",placeholder:"which paper",value:a,onValueChange:l,options:[["cotton","300 gsm"],["newsprint","45 gsm"],["card","250 gsm"],["tracing paper","90 gsm"]].map(([c,p])=>({value:c,label:c,hint:p}))}),"then",(0,m.jsx)(il,{label:"Finishing",placeholder:"finish them",value:o,onValueChange:i,options:Wn("fold","trim","laminate","perforate")}),"and deliver",(0,m.jsx)(il,{label:"Delivery",placeholder:"on which days",value:r.from?r.from+r.to:"",say:()=>r.from===r.to?bi(r.from):`${bi(r.from)} to ${bi(r.to)}`,onValueChange:()=>{},children:(0,m.jsx)("div",{className:"blankpad",children:(0,m.jsx)(Al,{value:r,onValueChange:s,min:"2027-01-01"})})})]}),(0,m.jsxs)("div",{className:"order-end",children:[(0,m.jsx)(Rt,{tone:"act",disabled:!u,onRun:async()=>(await gi(900),En("Your poster order was placed."),"Order placed"),children:"Place order"}),(0,m.jsx)("span",{children:u?"Reads right? Send it.":e?"Press the gray words to fill them in.":""})]})]})}function DN({go:e}){return(0,m.jsxs)("div",{className:"home",children:[(0,m.jsx)(S1,{children:(0,m.jsx)(B1,{big:!0})}),(0,m.jsx)("section",{className:"band",children:(0,m.jsxs)("div",{className:"in rules",children:[(0,m.jsxs)("article",{className:"r1",children:[(0,m.jsx)("h2",{children:"Selections take color"}),(0,m.jsx)("p",{children:"Select a finish, then drag across the others to add them."}),(0,m.jsxs)("div",{children:[(0,m.jsx)(Ma,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:Wn("Fold","Trim","Laminate","Round corners","Perforate","Number")}),(0,m.jsx)(Ra,{label:"Copies",max:500,step:10,defaultValue:220}),(0,m.jsx)(rn,{label:"Send a proof",off:"Send a proof first",on:"Send a proof first",defaultChecked:!0})]})]}),(0,m.jsxs)("article",{className:"r2",children:[(0,m.jsx)("h2",{children:"Neighbors join"}),(0,m.jsx)("p",{children:"Pick a start and end date to join the days in between."}),(0,m.jsx)("div",{children:(0,m.jsx)(Al,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}})})]}),(0,m.jsxs)("article",{className:"r3",children:[(0,m.jsx)("h2",{children:"What opens stays attached"}),(0,m.jsx)("p",{children:"Menus and lists grow out of the thing you pressed, as one shape. You never lose track of where something came from."}),(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(So,{label:"Actions",icon:(0,m.jsx)(go,{}),items:Du}),(0,m.jsx)(oi,{before:"Checked by ",label:"Mara Hoti",children:(0,m.jsx)(ma,{before:(0,m.jsx)($n,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),(0,m.jsx)("div",{className:"w200",children:(0,m.jsx)(Rl,{label:"Paper",placeholder:"Choose a paper",options:Wn("Newsprint","Cotton","Card","Tracing","Kraft")})})]})]})]})}),(0,m.jsx)("section",{className:"band tintband",children:(0,m.jsxs)("div",{className:"in formshow",children:[(0,m.jsxs)("div",{className:"say",children:[(0,m.jsx)("h2",{children:"Forms people finish"}),(0,m.jsx)("p",{children:"Every good answer joins the one before it. What\u2019s left stays gray, and a mistake stands apart in red with the fix in plain words."}),(0,m.jsxs)("ul",{children:[(0,m.jsx)("li",{children:"Errors wait until someone leaves the field"}),(0,m.jsx)("li",{children:"The footer names what\u2019s missing and takes you there"}),(0,m.jsx)("li",{children:"Fields can appear when they\u2019re needed: choose Courier"})]})]}),(0,m.jsx)(ug,{start:{...sg,who:"c42",mail:"mara@example.com",paper:"Cotton"},onDone:(t,n)=>En(`Order placed for ${n}.`)})]})}),(0,m.jsx)("section",{className:"band",children:(0,m.jsxs)("div",{className:"in",children:[(0,m.jsx)("h2",{children:"Explore 10,000 orders"}),(0,m.jsx)("a",{className:"orders-link",href:"#orders",children:"Open the example app \u2197"}),(0,m.jsx)("p",{className:"lead",children:"Sort a column, select a batch, or open a row for details."}),(0,m.jsxs)("div",{className:"work",children:[(0,m.jsx)("div",{className:"tablecard",children:(0,m.jsx)(nl,{label:"Orders",rows:Dd,columns:BN,rowKey:rg,selectable:!0,defaultSelected:new Set(["P-10002","P-10003","P-10004"]),height:"calc(var(--sl-head-height) + var(--preview-rows) * var(--rh))",minWidth:560,compact:z1,detailHeight:64,detail:t=>(0,m.jsxs)("p",{className:"soft",children:[t.copies," copies of ",t.item.toLowerCase(),", due ",bi(t.due),"."]})})}),(0,m.jsxs)("div",{className:"sidecards",children:[(0,m.jsx)("div",{className:"card",children:(0,m.jsx)(ii,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,m.jsx)("p",{children:"Second pass, three inks. Mara has checked the red."})},{value:"d",label:"Delivery",content:(0,m.jsx)("p",{children:"Bike courier, Thursday morning. Leave it with the front desk."})},{value:"i",label:"Invoice",content:(0,m.jsx)("p",{children:"\u20AC340, due in 14 days."})}]})}),(0,m.jsx)("div",{className:"card",children:(0,m.jsx)(di,{title:"Sheets per day",data:Bd,height:128})})]})]})]})}),(0,m.jsx)("section",{className:"band endband",children:(0,m.jsxs)("div",{className:"in",children:[(0,m.jsx)("h2",{children:"Take it apart. It\u2019s yours."}),(0,m.jsx)("p",{className:"lead",children:"React and TypeScript source in your project, one accent color to set, and nothing else to install."}),(0,m.jsxs)("div",{className:"endrow",children:[(0,m.jsx)(st,{title:"Terminal",code:"npx slat-ui add --all"}),(0,m.jsx)(Rt,{onClick:()=>e("install"),children:"How to install"})]})]})})]})}var z1=e=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("b",{className:"strong",children:e.customer}),(0,m.jsx)(un,{tone:ig[e.status],children:e.status}),(0,m.jsx)("span",{className:"soft",children:e.item}),(0,m.jsx)("span",{children:Pd(e.total)})]}),BN=[{key:"id",header:"Order",width:"100px",sort:e=>e.id,cell:e=>(0,m.jsx)("b",{className:"strong",children:e.id})},{key:"c",header:"Customer",width:"minmax(130px, 1fr)",sort:e=>e.customer,cell:e=>e.customer},{key:"s",header:"Status",width:"116px",sort:e=>e.status,cell:e=>(0,m.jsx)(un,{tone:ig[e.status],children:e.status})},{key:"t",header:"Total",width:"116px",num:!0,sort:e=>e.total,cell:e=>Pd(e.total)}],zN=Dd.slice(0,40),HN=[{key:"id",header:"Order",width:"96px",sort:e=>e.id,cell:e=>(0,m.jsx)("b",{className:"strong",children:e.id})},{key:"t",header:"Total",num:!0,sort:e=>e.total,cell:e=>Pd(e.total)}];function VN({style:e,density:t,corners:n,finish:a,contrast:l,accent:o,dark:i}){let[r,s]=(0,ne.useState)("select data-table"),u=r==="select data-table"?"Select":"Form",[,c,p]=Ld.find(([f])=>f===o);return(0,m.jsxs)("div",{className:"page",children:[(0,m.jsxs)(Lr,{children:[(0,m.jsx)("h1",{children:"Install"}),(0,m.jsxs)("p",{children:["Install the Slat CLI from your local checkout. Run these commands in your React 19 project, replacing ",(0,m.jsx)("code",{children:"../slat-ui"})," with the path to Slat. The CLI copies editable TypeScript and CSS into ",(0,m.jsx)("code",{children:"components/slat"}),"."]})]}),(0,m.jsxs)("div",{className:"steps",children:[(0,m.jsxs)("section",{children:[(0,m.jsx)("h2",{children:"1. Install the CLI"}),(0,m.jsx)(st,{title:"From your project directory",code:"npm install --save-dev ../slat-ui"}),(0,m.jsx)(st,{title:"Find components",code:`npx slat-ui list
npx slat-ui search select`})]}),(0,m.jsxs)("section",{children:[(0,m.jsx)("h2",{children:"2. Choose components"}),(0,m.jsx)(gn,{label:"Components to install",value:r,onValueChange:s,options:[{value:"select data-table",label:"Select and Data Table"},{value:"form",label:"Form"},{value:"--all",label:"All components"}]}),(0,m.jsx)(st,{title:"Add to your project",code:"npx slat-ui add "+r})]}),(0,m.jsxs)("section",{children:[(0,m.jsx)("h2",{children:"3. Apply your theme"}),(0,m.jsx)("p",{className:"soft",children:"Change the toolbar settings to update this example."}),(0,m.jsx)(st,{title:"Root layout",code:`import "@/components/slat/slat.css"

<html
  data-style="${e}"
  data-theme="${i?"dark":"light"}"
  data-corners="${n}"
  data-density="${t}"
  data-finish="${a}"${l?`
  data-contrast="more"`:""}${o==="Ink"?`
  data-accent="ink"`:""}
>
  <body className="sl">{children}</body>
</html>`}),o!=="Ink"&&(0,m.jsx)(st,{title:o+" accent",code:`:root {
  --sl-hue: ${c};
  --sl-chroma: ${p};
}`})]}),(0,m.jsxs)("section",{children:[(0,m.jsx)("h2",{children:"4. Try a component"}),(0,m.jsx)(st,{title:u,code:Od(u)}),(0,m.jsx)(st,{title:"Rust engine, optional",code:`import { loadRustEngine } from "@/components/slat/core"

loadRustEngine(fetch("/engine.wasm"))`})]})]})]})}var R1=["home","components","orders","install"],LN={home:"Overview",components:"Library",orders:"Example app",install:"Install"},Ld=[["Violet",288,1],["Cobalt",264,1],["Rose",5,.95],["Orange",42,.85],["Green",155,.72],["Ink",270,0]],og={get(){try{return JSON.parse(localStorage.getItem("slat")??"{}")}catch{return{}}},set(e){try{localStorage.setItem("slat",JSON.stringify(e))}catch{}}};function PN({saved:e}){let t=()=>location.hash.slice(1),[n,a]=(0,ne.useState)(t),l=(0,ne.useRef)(null),[o="",i=""]=n.split("/"),r=R1.includes(o)?o:Object.hasOwn(Vd,o)?"components":"home",[s,u]=(0,ne.useState)(()=>e.dark??(document.documentElement.dataset.theme?document.documentElement.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches)),[c,p]=(0,ne.useState)(e.contrast??!1),[f,d]=(0,ne.useState)(e.style??"paper"),[b,x]=(0,ne.useState)(e.corners??"soft"),[w,h]=(0,ne.useState)(e.density??(e.tight?"compact":"default")),[v,S]=(0,ne.useState)(e.finish??"matte"),[y,C]=(0,ne.useState)(e.position??"bottom-right"),[O,A]=(0,ne.useState)(!1),R=(0,ne.useRef)(null),[N,T]=(0,ne.useState)(Ld.some(M=>M[0]===e.accent)?e.accent:"Cobalt");(0,ne.useEffect)(()=>{let M=()=>a(t());return addEventListener("hashchange",M),()=>removeEventListener("hashchange",M)},[]),(0,ne.useLayoutEffect)(()=>{l.current?.scrollTo(0,0)},[n]),(0,ne.useLayoutEffect)(()=>{let M=document.documentElement;M.dataset.still="";let k=setTimeout(()=>{delete M.dataset.still},60);return()=>clearTimeout(k)},[s,N]),(0,ne.useLayoutEffect)(()=>{let M=document.documentElement,[,k,V]=Ld.find(I=>I[0]===N);c?M.dataset.contrast="more":delete M.dataset.contrast,M.dataset.style=f,M.dataset.corners=b,M.dataset.theme=s?"dark":"light",M.dataset.density=w,M.dataset.finish=v,N==="Ink"?(M.dataset.accent="ink",M.style.removeProperty("--sl-hue"),M.style.removeProperty("--sl-chroma")):(delete M.dataset.accent,M.style.setProperty("--sl-hue",String(k)),M.style.setProperty("--sl-chroma",String(V))),window.claude?.hot?.snapshot?.(()=>({dark:s,contrast:c,density:w,finish:v,position:y,accent:N,style:f,corners:b}))},[s,c,w,v,y,N,f,b]),(0,ne.useEffect)(()=>{let M=new MutationObserver(()=>{let k=document.documentElement.dataset.theme;k&&u(k==="dark")});return M.observe(document.documentElement,{attributeFilter:["data-theme"]}),()=>M.disconnect()},[]);let g=M=>og.set({...og.get(),...M}),D=(0,ne.useCallback)(M=>{location.hash=M},[]),B=(0,m.jsx)("span",{className:"swatch"});return(0,m.jsxs)("div",{className:"site","data-view":r,children:[(0,m.jsxs)("header",{className:"nav",children:[(0,m.jsxs)("a",{className:"logo",href:"#home","aria-label":"Slat, overview",children:[(0,m.jsx)(M1,{}),(0,m.jsx)("b",{children:"Slat"})]}),(0,m.jsxs)("nav",{"aria-label":"Main",className:"links",children:[(0,m.jsx)(ft,{one:!0,at:r}),R1.map(M=>(0,m.jsx)("a",{href:`#${M}`,"data-fuse":M===r,"aria-current":M===r?"page":void 0,children:M==="orders"?(0,m.jsxs)(m.Fragment,{children:["Example",(0,m.jsx)("span",{className:"ex",children:"\xA0app"})]}):LN[M]},M))]}),(0,m.jsxs)("div",{className:"look",children:[(0,m.jsx)(tl,{ref:R,icon:(0,m.jsx)(Ks,{size:20}),label:"Appearance","aria-expanded":O,"aria-haspopup":"dialog",onClick:()=>A(!O)}),(0,m.jsx)(yt,{anchor:R,open:O,onClose:()=>A(!1),copy:(0,m.jsx)(Ks,{size:20}),align:"end",label:"Appearance",role:"dialog",focus:!0,children:(0,m.jsxs)("div",{className:"appearance",children:[(0,m.jsx)("strong",{children:"Style"}),(0,m.jsx)(Ro,{fill:!0,soft:!0,label:"Style",value:f,onValueChange:M=>{d(M),g({style:M})},options:[{value:"paper",label:"Paper"},{value:"classic",label:"Classic"}]}),(0,m.jsx)("strong",{children:"Corners"}),(0,m.jsx)(Ro,{fill:!0,soft:!0,label:"Corners",value:b,onValueChange:M=>{x(M),g({corners:M})},options:[{value:"round",label:"Round"},{value:"soft",label:"Soft"}]}),(0,m.jsx)("strong",{className:"density-label",children:"Density"}),(0,m.jsx)(Ro,{fill:!0,soft:!0,label:"Density",value:w,onValueChange:M=>{h(M),g({density:M})},options:["Compact","Default","Spacious"].map(M=>({value:M.toLowerCase(),label:M}))}),(0,m.jsx)("strong",{children:"Finish"}),(0,m.jsx)(Ro,{fill:!0,soft:!0,label:"Finish",value:v,onValueChange:M=>{S(M),g({finish:M})},options:[{value:"matte",label:"Matte"},{value:"glossy",label:"Glossy"}]}),(0,m.jsx)(rn,{label:"Increase contrast",checked:c,onCheckedChange:M=>{p(M),g({contrast:M})},on:"Increase contrast",off:"Increase contrast"}),(0,m.jsx)("strong",{children:"Notifications"}),(0,m.jsx)("div",{className:"positions",role:"group","aria-label":"Notification position",children:["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"].map(M=>(0,m.jsx)("button",{type:"button","aria-pressed":y===M,"aria-label":M.replace("-"," "),onClick:()=>{C(M),g({position:M}),En("Notifications appear here.")},children:(0,m.jsx)("i",{})},M))})]})}),(0,m.jsx)(So,{iconOnly:!0,align:"end",label:`Accent color, ${N}`,icon:B,items:Ld.map(([M,k,V])=>({label:M,icon:(0,m.jsx)("span",{className:"swatch",style:{"--h":k,"--c":V},"data-ink":M==="Ink"||void 0,"data-own":!0}),onSelect:()=>{T(M),g({accent:M})}}))}),(0,m.jsx)(tl,{icon:s?(0,m.jsx)(ih,{}):(0,m.jsx)(oh,{}),label:s?"Use light theme":"Use dark theme",onClick:()=>{u(!s),g({dark:!s})}})]})]}),(0,m.jsx)("main",{ref:l,children:r==="home"?(0,m.jsx)(DN,{go:D}):r==="components"?(0,m.jsx)(T1,{section:o,item:i,children:(0,m.jsx)(v1,{examples:ON,Mark:M1})},n):r==="orders"?(0,m.jsx)(RN,{density:w,go:D}):(0,m.jsx)(VN,{style:f,density:w,corners:b,finish:v,contrast:c,accent:N,dark:s})}),(0,m.jsx)(wh,{position:y})]})}Zp(Uint8Array.from(atob("AGFzbQEAAAABGwRgAAF/YAd/f39/fX19AGABfQBgBH9/fX8BfwMMCwAAAAEAAAIDAAAABQMBABcHTgwGbWVtb3J5AgAFYm94ZXMAAAFjAAEFY2VsbHMAAgVmaWVsZAADBWh1bGxzAAQBawAFBnNvZnRlbgAGBHN0ZXAABwF0AAgBdgAJAXgACgqVCwsIAEGEgMCAAAsIAEGEsMCAAAsIAEGEsMKAAAuhBgkBewF/AX0CewJ/A3sCfwF9BHsCQCADRQ0AIABBgAJLDQAgAUGACEsNACADIAJsQYCABEsNACACRQ0AIAT9E/0MAAAAAAAAgD8AAABAAABAQP3mASEHQQAhCEMAAIA/QQAqAoCAwIAAIgmT/RMhCiAJ/RMhCwNAIAggAmxBAnRBhLDCgABqIQwgBiAEIAizlJIhCUEAIQ0DQCAHIAUgBCANs5SS/RP95AEhDv0MACR0SQAkdEkAJHRJACR0SSIPIRACQCAARQ0A/QwAJHRJACR0SQAkdEkAJHRJIRBBhIDAgAAhESAAIRIDQCAQIBFBEGoqAgAiE/0TIhQgDiAR/QkCAP3lAf3gASARQQhq/QkCAP3lAf3kASIVIBMgCSARQQRqKgIAk4sgEUEMaioCAJOS/RMiFv3pAf0MAAAAAAAAAAAAAAAAAAAAACIX/egBIAogFSAX/ekBIhUgFf3mASIVIBYgF/3pASIWIBb95gEiFv3kAf3jAf3mASALIBUgFf3mASAWIBb95gH95AH94wH94wH95gH95AH95AEgFP3lASIV/egBIBFBFGr9CQIAIhYgECAV/eUB/eAB/eUBIBf96QEiFyAX/eYBIBb95wH9DAAAgL4AAIC+AACAvgAAgL795gH95AEhECARQRhqIREgEkF/aiISDQALCwJAIAFFDQD9DAAkdEkAJHRJACR0SQAkdEkhD0GUsNKAACERIAEhEgNAIA8gEUEQaioCACIT/RMiFiAOIBH9CQIA/eUB/eABIBFBCGr9CQIA/eUB/eQBIhUgEyAJIBFBBGoqAgCTiyARQQxqKgIAk5L9EyIU/ekB/QwAAAAAAAAAAAAAAAAAAAAAIhf96AEgCiAVIBf96QEiFSAV/eYBIhUgFCAX/ekBIhcgF/3mASIX/eQB/eMB/eYBIAsgFSAV/eYBIBcgF/3mAf3kAf3jAf3jAf3mAf3kAf3kASAW/eUB/egBIQ8gEUEYaiERIBJBf2oiEg0ACwsgDCANQQJ0aiAQIA/96QH9CwIAIA1BBGoiDSACSQ0ACyAIQQFqIgggA0cNAAsLCwgAQZSw0oAACwgAQZTw04AACw0AQQAgADgCgIDAgAALmQQFBn8BewN/AnsCfUEAIQQCQCABQYDAACABQYDAAEkbIgUgAE0NACADRQ0AIABBAnQhBiAAIAUgAGsiB0F8cSIIaiEJIAIgA7OVIgL9EyEKQQAhBCAHQQRJIQsDQCAAIQwCQAJAIAsNACAGIQEgCCEMA0AgAUGU8NeAAGoiDSAN/QACACIOIAogAUGU8NWAAGr9AAIAIAFBlPDZgABqIg39AAIAIg/95QEgAUGU8NOAAGr9AAIA/eYBIA4gAUGEsMCAAGr9AAIA/eYB/eUB/eYB/eQBIg79CwIAIA0gDyAKIA795gH95AH9CwIAIAFBEGohASAMQXxqIgwNAAsgCSEMIAcgCEYNAQsgDEECdCEBIAUgDGshDANAIAFBlPDXgABqIg0gDSoCACIQIAIgAUGU8NWAAGoqAgAgAUGU8NmAAGoiDSoCACIRkyABQZTw04AAaioCAJQgECABQYSwwIAAaioCAJSTlJIiEDgCACANIBEgAiAQlJI4AgAgAUEEaiEBIAxBf2oiDA0ACwsgBEEBaiIEIANHDQALIABBAnQhAUEAIQQDQAJAAkACQCABQZTw1YAAaioCACICIAFBlPDZgABqIgwqAgCTi0NvEgM7XUUNACABQZTw14AAaiINKgIAi0MK16M8XQ0BCyAEQQFqIQQMAQsgDUEANgIAIAwgAjgCAAsgAUEEaiEBIAdBf2oiBw0ACwsgBAsIAEGU8NWAAAsIAEGU8NeAAAsIAEGU8NmAAAsLDQEAQYCAwAALBD0K1z4AWQRuYW1lAAwLZW5naW5lLndhc20BOgsABWJveGVzAQFjAgVjZWxscwMFZmllbGQEBWh1bGxzBQFrBgZzb2Z0ZW4HBHN0ZXAIAXQJAXYKAXgJCAEABS5kYXRhAD4JcHJvZHVjZXJzAQxwcm9jZXNzZWQtYnkBBXJ1c3RjHjEuMTAwLjAgKDBlZjFiYzM4NiAyMDI2LTExLTA5KQCdAQ90YXJnZXRfZmVhdHVyZXMJKwtidWxrLW1lbW9yeSsPYnVsay1tZW1vcnktb3B0KxZjYWxsLWluZGlyZWN0LW92ZXJsb25nKwptdWx0aXZhbHVlKw9tdXRhYmxlLWdsb2JhbHMrE25vbnRyYXBwaW5nLWZwdG9pbnQrD3JlZmVyZW5jZS10eXBlcysIc2lnbi1leHQrB3NpbWQxMjg="),e=>e.charCodeAt(0)));var _N=(0,O1.createRoot)(document.getElementById("root")),lg=window.claude?.hot,A1=e=>_N.render((0,m.jsx)(PN,{saved:{...og.get(),...e}}));lg?.ready?lg.ready(A1):A1(lg?.data);})();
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
