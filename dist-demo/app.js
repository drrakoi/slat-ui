"use strict";(()=>{var k1=Object.create;var Xd=Object.defineProperty;var R1=Object.getOwnPropertyDescriptor;var A1=Object.getOwnPropertyNames;var O1=Object.getPrototypeOf,D1=Object.prototype.hasOwnProperty;var B1=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(a){throw n=[a],a}};var za=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Id=(e,t)=>{for(var n in t)Xd(e,n,{get:t[n],enumerable:!0})},z1=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of A1(t))!D1.call(e,l)&&l!==n&&Xd(e,l,{get:()=>t[l],enumerable:!(a=R1(t,l))||a.enumerable});return e};var U=(e,t,n)=>(n=e!=null?k1(O1(e)):{},z1(t||!e||!e.__esModule?Xd(n,"default",{value:e,enumerable:!0}):n,e));var re,_=B1(()=>{re={api:{Button:`export declare function Button({ tone, icon, onRun, onClick, className, children, disabled, ...rest }: ButtonProps): React.JSX.Element;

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

export type Tone = "plain" | "act" | "danger" | "quiet";`,ButtonGroup:`export declare function ButtonGroup({ label, children }: {
    label: string;
    children: ReactNode;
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
}): React.JSX.Element;`,AlertDialog:`export declare function AlertDialog({ description, label, icon, question, confirm, keep, done, disabled, onConfirm, onUndo, }: ComponentProps<typeof Confirm> & {
    description?: ReactNode;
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
}): React.JSX.Element;`,DropdownMenu:`export declare function DropdownMenu({ label, icon, iconOnly, items, open, onOpenChange, align, }: {
    label: string;
    icon?: ReactNode;
    iconOnly?: boolean;
    items: Action[];
    open?: boolean;
    onOpenChange?: (o: boolean) => void;
    align?: "start" | "end";
}): React.JSX.Element;

export type Action = {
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
};`,Alert:`export declare const Alert: ({ title, tone, children, }: {
    title: string;
    tone?: "plain" | "note" | "warn";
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
    actions?: ReactNode;
};`,Sheet:`export declare const Sheet: (p: PanelProps) => React.JSX.Element;

export type PanelProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    children: ReactNode;
    actions?: ReactNode;
};`,Drawer:`export declare const Drawer: (p: PanelProps) => React.JSX.Element;

export type PanelProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    children: ReactNode;
    actions?: ReactNode;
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
import { Alert } from "@/components/slat/show"

export function AlertExample({ title = "Press 2 is offline" } = {}) {
  return (
    <Alert title={title} tone="warn">
      Ready for review
    </Alert>
  )
}`,AlertDialog:`"use client"
import { useState } from "react"
import { AlertDialog } from "@/components/slat/action"

export function AlertDialogExample({ question = "Remove this proof?" } = {}) {
  const [removed, setRemoved] = useState(false)
  return (
    <>
      <AlertDialog
        label="Remove proof"
        question={question}
        confirm="Remove"
        onConfirm={() => setRemoved(true)}
        onUndo={() => setRemoved(false)}
      />
      <p role="status">{removed ? "Removed" : "1 proof"}</p>
    </>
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
import { ButtonGroup, Button } from "@/components/slat/action"

export function ButtonGroupExample({ label = "Align" } = {}) {
  return (
    <ButtonGroup label={label}>
      <Button>Left</Button>
      <Button>Right</Button>
    </ButtonGroup>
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
  return (
    <div style={{ height: 320 }}>
      <Stage title="Orders">
        <Button onClick={() => setOpen(true)}>Review</Button>
        <Dialog title={title} open={open} onOpenChange={setOpen}>
          <Button onClick={() => setOpen(false)}>Done</Button>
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

export function DrawerExample({ title = "Review proof" } = {}) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ height: 320 }}>
      <Stage title="Orders">
        <Button onClick={() => setOpen(true)}>Review</Button>
        <Drawer title={title} open={open} onOpenChange={setOpen}>
          <Button onClick={() => setOpen(false)}>Done</Button>
        </Drawer>
      </Stage>
    </div>
  )
}`,DropdownMenu:`"use client"
import { useState } from "react"
import { DropdownMenu } from "@/components/slat/action"

export function DropdownMenuExample({ label = "Actions" } = {}) {
  const [action, setAction] = useState("Ready")
  const items = ["Edit", "Archive"].map((label) => ({
    label,
    value: label,
    onSelect: () => setAction(label),
  }))
  return (
    <>
      <DropdownMenu label={label} items={items} />
      <p role="status">{action}</p>
    </>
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

export function SheetExample({ title = "Review proof" } = {}) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ height: 320 }}>
      <Stage title="Orders">
        <Button onClick={() => setOpen(true)}>Review</Button>
        <Sheet title={title} open={open} onOpenChange={setOpen}>
          <Button onClick={() => setOpen(false)}>Done</Button>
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
}`}}});var bg=za(ue=>{"use strict";_();var Fd=Symbol.for("react.transitional.element"),V1=Symbol.for("react.portal"),L1=Symbol.for("react.fragment"),_1=Symbol.for("react.strict_mode"),U1=Symbol.for("react.profiler"),P1=Symbol.for("react.consumer"),G1=Symbol.for("react.context"),q1=Symbol.for("react.forward_ref"),X1=Symbol.for("react.suspense"),I1=Symbol.for("react.memo"),ug=Symbol.for("react.lazy"),j1=Symbol.for("react.activity"),J1=Symbol.for("react.view_transition"),og=Symbol.iterator;function F1(e){return e===null||typeof e!="object"?null:(e=og&&e[og]||e["@@iterator"],typeof e=="function"?e:null)}var cg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},dg=Object.assign,fg={};function gi(e,t,n){this.props=e,this.context=t,this.refs=fg,this.updater=n||cg}gi.prototype.isReactComponent={};gi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};gi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function mg(){}mg.prototype=gi.prototype;function Kd(e,t,n){this.props=e,this.context=t,this.refs=fg,this.updater=n||cg}var Yd=Kd.prototype=new mg;Yd.constructor=Kd;dg(Yd,gi.prototype);Yd.isPureReactComponent=!0;var ig=Array.isArray;function Jd(){}var Ke={H:null,A:null,T:null,S:null},pg=Object.prototype.hasOwnProperty;function Qd(e,t,n){var a=n.ref;return{$$typeof:Fd,type:e,key:t,ref:a!==void 0?a:null,props:n}}function K1(e,t){return Qd(e.type,t,e.props)}function Zd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Fd}function Y1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var rg=/\/+/g;function jd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Y1(""+e.key):t.toString(36)}function Q1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Jd,Jd):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function hi(e,t,n,a,l){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Fd:case V1:i=!0;break;case ug:return i=e._init,hi(i(e._payload),t,n,a,l)}}if(i)return l=l(e),i=a===""?"."+jd(e,0):a,ig(l)?(n="",i!=null&&(n=i.replace(rg,"$&/")+"/"),hi(l,t,n,"",function(c){return c})):l!=null&&(Zd(l)&&(l=K1(l,n+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(rg,"$&/")+"/")+i)),t.push(l)),1;i=0;var r=a===""?".":a+":";if(ig(e))for(var s=0;s<e.length;s++)a=e[s],o=r+jd(a,s),i+=hi(a,t,n,o,l);else if(s=F1(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,o=r+jd(a,s++),i+=hi(a,t,n,o,l);else if(o==="object"){if(typeof e.then=="function")return hi(Q1(e),t,n,a,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Bu(e,t,n){if(e==null)return e;var a=[],l=0;return hi(e,a,"","",function(o){return t.call(n,o,l++)}),a}function Z1(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var sg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function hg(e){var t=Ke.T,n={};n.types=t!==null?t.types:null,Ke.T=n;try{var a=e(),l=Ke.S;l!==null&&l(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Jd,sg)}catch(o){sg(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ke.T=t}}function gg(e){var t=Ke.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else hg(gg.bind(null,e))}var $1={map:Bu,forEach:function(e,t,n){Bu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Bu(e,function(){t++}),t},toArray:function(e){return Bu(e,function(t){return t})||[]},only:function(e){if(!Zd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ue.Activity=j1;ue.Children=$1;ue.Component=gi;ue.Fragment=L1;ue.Profiler=U1;ue.PureComponent=Kd;ue.StrictMode=_1;ue.Suspense=X1;ue.ViewTransition=J1;ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ke;ue.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ke.H.useMemoCache(e)}};ue.addTransitionType=gg;ue.cache=function(e){return function(){return e.apply(null,arguments)}};ue.cacheSignal=function(){return null};ue.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=dg({},e.props),l=e.key;if(t!=null)for(o in t.key!==void 0&&(l=""+t.key),t)!pg.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(a[o]=t[o]);var o=arguments.length-2;if(o===1)a.children=n;else if(1<o){for(var i=Array(o),r=0;r<o;r++)i[r]=arguments[r+2];a.children=i}return Qd(e.type,l,a)};ue.createContext=function(e){return e={$$typeof:G1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:P1,_context:e},e};ue.createElement=function(e,t,n){var a,l={},o=null;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)pg.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=t[a]);var i=arguments.length-2;if(i===1)l.children=n;else if(1<i){for(var r=Array(i),s=0;s<i;s++)r[s]=arguments[s+2];l.children=r}if(e&&e.defaultProps)for(a in i=e.defaultProps,i)l[a]===void 0&&(l[a]=i[a]);return Qd(e,o,l)};ue.createRef=function(){return{current:null}};ue.forwardRef=function(e){return{$$typeof:q1,render:e}};ue.isValidElement=Zd;ue.lazy=function(e){return{$$typeof:ug,_payload:{_status:-1,_result:e},_init:Z1}};ue.memo=function(e,t){return{$$typeof:I1,type:e,compare:t===void 0?null:t}};ue.startTransition=hg;ue.unstable_useCacheRefresh=function(){return Ke.H.useCacheRefresh()};ue.use=function(e){return Ke.H.use(e)};ue.useActionState=function(e,t,n){return Ke.H.useActionState(e,t,n)};ue.useCallback=function(e,t){return Ke.H.useCallback(e,t)};ue.useContext=function(e){return Ke.H.useContext(e)};ue.useDebugValue=function(){};ue.useDeferredValue=function(e,t){return Ke.H.useDeferredValue(e,t)};ue.useEffect=function(e,t){return Ke.H.useEffect(e,t)};ue.useEffectEvent=function(e){return Ke.H.useEffectEvent(e)};ue.useId=function(){return Ke.H.useId()};ue.useImperativeHandle=function(e,t,n){return Ke.H.useImperativeHandle(e,t,n)};ue.useInsertionEffect=function(e,t){return Ke.H.useInsertionEffect(e,t)};ue.useLayoutEffect=function(e,t){return Ke.H.useLayoutEffect(e,t)};ue.useMemo=function(e,t){return Ke.H.useMemo(e,t)};ue.useOptimistic=function(e,t){return Ke.H.useOptimistic(e,t)};ue.useReducer=function(e,t,n){return Ke.H.useReducer(e,t,n)};ue.useRef=function(e){return Ke.H.useRef(e)};ue.useState=function(e){return Ke.H.useState(e)};ue.useSyncExternalStore=function(e,t,n){return Ke.H.useSyncExternalStore(e,t,n)};ue.useTransition=function(){return Ke.H.useTransition()};ue.version="19.3.1"});var Re=za((PN,vg)=>{"use strict";_();vg.exports=bg()});var kg=za(at=>{"use strict";_();function tf(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,l=e[a];if(0<zu(l,t))e[a]=t,e[n]=l,n=a;else break e}}function Ha(e){return e.length===0?null:e[0]}function Vu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,l=e.length,o=l>>>1;a<o;){var i=2*(a+1)-1,r=e[i],s=i+1,c=e[s];if(0>zu(r,n))s<l&&0>zu(c,r)?(e[a]=c,e[s]=n,a=s):(e[a]=r,e[i]=n,a=i);else if(s<l&&0>zu(c,n))e[a]=c,e[s]=n,a=s;else break e}}return t}function zu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}at.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(yg=performance,at.unstable_now=function(){return yg.now()}):($d=Date,Sg=$d.now(),at.unstable_now=function(){return $d.now()-Sg});var yg,$d,Sg,il=[],zl=[],W1=1,ea=null,an=3,nf=!1,Gr=!1,qr=!1,af=!1,wg=typeof setTimeout=="function"?setTimeout:null,Tg=typeof clearTimeout=="function"?clearTimeout:null,Cg=typeof setImmediate<"u"?setImmediate:null;function Hu(e){for(var t=Ha(zl);t!==null;){if(t.callback===null)Vu(zl);else if(t.startTime<=e)Vu(zl),t.sortIndex=t.expirationTime,tf(il,t);else break;t=Ha(zl)}}function lf(e){if(qr=!1,Hu(e),!Gr)if(Ha(il)!==null)Gr=!0,vi||(vi=!0,bi());else{var t=Ha(zl);t!==null&&of(lf,t.startTime-e)}}var vi=!1,Xr=-1,Eg=5,Ng=-1;function Mg(){return af?!0:!(at.unstable_now()-Ng<Eg)}function Wd(){if(af=!1,vi){var e=at.unstable_now();Ng=e;var t=!0;try{e:{Gr=!1,qr&&(qr=!1,Tg(Xr),Xr=-1),nf=!0;var n=an;try{t:{for(Hu(e),ea=Ha(il);ea!==null&&!(ea.expirationTime>e&&Mg());){var a=ea.callback;if(typeof a=="function"){ea.callback=null,an=ea.priorityLevel;var l=a(ea.expirationTime<=e);if(e=at.unstable_now(),typeof l=="function"){ea.callback=l,Hu(e),t=!0;break t}ea===Ha(il)&&Vu(il),Hu(e)}else Vu(il);ea=Ha(il)}if(ea!==null)t=!0;else{var o=Ha(zl);o!==null&&of(lf,o.startTime-e),t=!1}}break e}finally{ea=null,an=n,nf=!1}t=void 0}}finally{t?bi():vi=!1}}}var bi;typeof Cg=="function"?bi=function(){Cg(Wd)}:typeof MessageChannel<"u"?(ef=new MessageChannel,xg=ef.port2,ef.port1.onmessage=Wd,bi=function(){xg.postMessage(null)}):bi=function(){wg(Wd,0)};var ef,xg;function of(e,t){Xr=wg(function(){e(at.unstable_now())},t)}at.unstable_IdlePriority=5;at.unstable_ImmediatePriority=1;at.unstable_LowPriority=4;at.unstable_NormalPriority=3;at.unstable_Profiling=null;at.unstable_UserBlockingPriority=2;at.unstable_cancelCallback=function(e){e.callback=null};at.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Eg=0<e?Math.floor(1e3/e):5};at.unstable_getCurrentPriorityLevel=function(){return an};at.unstable_next=function(e){switch(an){case 1:case 2:case 3:var t=3;break;default:t=an}var n=an;an=t;try{return e()}finally{an=n}};at.unstable_requestPaint=function(){af=!0};at.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=an;an=e;try{return t()}finally{an=n}};at.unstable_scheduleCallback=function(e,t,n){var a=at.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:W1++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>a?(e.sortIndex=n,tf(zl,e),Ha(il)===null&&e===Ha(zl)&&(qr?(Tg(Xr),Xr=-1):qr=!0,of(lf,n-a))):(e.sortIndex=l,tf(il,e),Gr||nf||(Gr=!0,vi||(vi=!0,bi()))),e};at.unstable_shouldYield=Mg;at.unstable_wrapCallback=function(e){var t=an;return function(){var n=an;an=t;try{return e.apply(this,arguments)}finally{an=n}}}});var Ag=za((IN,Rg)=>{"use strict";_();Rg.exports=kg()});var Bg=za(ln=>{"use strict";_();var eC=Re();function Dg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Hl(){}var hn={d:{f:Hl,r:function(){throw Error(Dg(522))},D:Hl,C:Hl,L:Hl,m:Hl,X:Hl,S:Hl,M:Hl},p:0,findDOMNode:null},tC=Symbol.for("react.portal"),nC=Symbol.for("react.recoverable"),Og=Symbol.for("react.optimistic_key");function aC(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:tC,key:a==null?null:a===Og?Og:""+a,children:e,containerInfo:t,implementation:n}}var Ir=eC.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Lu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=hn;ln.browser=function(e){return{$$typeof:nC,_reason:e}};ln.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Dg(299));return aC(e,t,null,n)};ln.flushSync=function(e){var t=Ir.T,n=hn.p;try{if(Ir.T=null,hn.p=2,e)return e()}finally{Ir.T=t,hn.p=n,hn.d.f()}};ln.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,hn.d.C(e,t))};ln.prefetchDNS=function(e){typeof e=="string"&&hn.d.D(e)};ln.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Lu(n,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?hn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:o}):n==="script"&&hn.d.X(e,{crossOrigin:a,integrity:l,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};ln.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Lu(t.as,t.crossOrigin);hn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&hn.d.M(e)};ln.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Lu(n,t.crossOrigin);hn.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};ln.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Lu(t.as,t.crossOrigin);hn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else hn.d.m(e)};ln.requestFormReset=function(e){hn.d.r(e)};ln.unstable_batchedUpdates=function(e,t){return e(t)};ln.useFormState=function(e,t,n){return Ir.H.useFormState(e,t,n)};ln.useFormStatus=function(){return Ir.H.useHostTransitionStatus()};ln.version="19.3.1"});var rf=za((KN,Hg)=>{"use strict";_();function zg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zg)}catch(e){console.error(e)}}zg(),Hg.exports=Bg()});var CS=za(vd=>{"use strict";_();var Ot=Ag(),Sv=Re(),lC=rf();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Cv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Os(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function xv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function wv(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Vg(e){if(Os(e)!==e)throw Error(z(188))}function oC(e){var t=e.alternate;if(!t){if(t=Os(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return Vg(l),e;if(o===a)return Vg(l),t;o=o.sibling}throw Error(z(188))}if(n.return!==a.return)n=l,a=o;else{for(var i=!1,r=l.child;r;){if(r===n){i=!0,n=l,a=o;break}if(r===a){i=!0,a=l,n=o;break}r=r.sibling}if(!i){for(r=o.child;r;){if(r===n){i=!0,n=o,a=l;break}if(r===a){i=!0,a=o,n=l;break}r=r.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==a)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function Tv(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Tv(e),t!==null)return t;e=e.sibling}return null}function Dn(e,t,n,a,l,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Dn(e.child,t,n,a,l,o))return!0;e=e.sibling}return!1}function Io(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Lg(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Ev(e){var t=[null,null],n=Io(e);return n===null||Nv(t,e,n.child,{foundSelf:!1}),t}function Nv(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Nv(e,t,n.child,a))return!0;n=n.sibling}return!1}function At(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var Ei=null,Uf=null;function iC(e,t,n){return e===n?!0:e===t?(Ei=e,!0):!1}function rC(e,t,n){return e===n?(Uf=e,!1):e===t?(Uf!==null&&(Ei=e),!0):!1}function _g(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Pf(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var o=t;o;o=n(o))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var je=Object.assign,sC=Symbol.for("react.element"),_u=Symbol.for("react.transitional.element"),Zr=Symbol.for("react.portal"),Ni=Symbol.for("react.fragment"),Mv=Symbol.for("react.strict_mode"),Gf=Symbol.for("react.profiler"),kv=Symbol.for("react.consumer"),Ga=Symbol.for("react.context"),Qm=Symbol.for("react.forward_ref"),qf=Symbol.for("react.suspense"),Xf=Symbol.for("react.suspense_list"),Zm=Symbol.for("react.memo"),Ul=Symbol.for("react.lazy"),If=Symbol.for("react.activity"),uC=Symbol.for("react.legacy_hidden"),cC=Symbol.for("react.memo_cache_sentinel"),jf=Symbol.for("react.view_transition"),dC=Symbol.for("react.recoverable"),Ug=Symbol.iterator;function jr(e){return e===null||typeof e!="object"?null:(e=Ug&&e[Ug]||e["@@iterator"],typeof e=="function"?e:null)}var fC=Symbol.for("react.client.reference");function Jf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===fC?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ni:return"Fragment";case Gf:return"Profiler";case Mv:return"StrictMode";case qf:return"Suspense";case Xf:return"SuspenseList";case If:return"Activity";case jf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Zr:return"Portal";case Ga:return e.displayName||"Context";case kv:return(e._context.displayName||"Context")+".Consumer";case Qm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Zm:return t=e.displayName||null,t!==null?t:Jf(e.type)||"Memo";case Ul:t=e._payload,e=e._init;try{return Jf(e(t))}catch{}}return null}var $r=Array.isArray,oe=Sv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De=lC.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Oo={pending:!1,data:null,method:null,action:null},Ff=[],Mi=-1;function Ka(e){return{current:e}}function Yt(e){0>Mi||(e.current=Ff[Mi],Ff[Mi]=null,Mi--)}function Ze(e,t){Mi++,Ff[Mi]=e.current,e.current=t}var ja=Ka(null),hs=Ka(null),Kl=Ka(null),Tc=Ka(null);function Ec(e,t){switch(Ze(Kl,t),Ze(hs,e),Ze(ja,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Wb(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Wb(t),e=Q0(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Yt(ja),Ze(ja,e)}function Fi(){Yt(ja),Yt(hs),Yt(Kl)}function Kf(e){var t=e.memoizedState;t!==null&&(ar._currentValue=t.memoizedState,Ze(Tc,e)),t=ja.current;var n=Q0(t,e.type);t!==n&&(Ze(hs,e),Ze(ja,n))}function Nc(e){hs.current===e&&(Yt(ja),Yt(hs)),Tc.current===e&&(Yt(Tc),ar._currentValue=Oo)}var sf,Pg;function Ll(e){if(sf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);sf=t&&t[1]||"",Pg=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+sf+e+Pg}var uf=!1;function cf(e,t){if(!e||uf)return"";uf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(g){var f=g}Reflect.construct(e,[],p)}else{try{p.call()}catch(g){f=g}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(g){f=g}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(g){if(g&&f&&typeof g.stack=="string")return[g.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),i=o[0],r=o[1];if(i&&r){var s=i.split(`
`),c=r.split(`
`);for(l=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;l<c.length&&!c[l].includes("DetermineComponentFrameRoot");)l++;if(a===s.length||l===c.length)for(a=s.length-1,l=c.length-1;1<=a&&0<=l&&s[a]!==c[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==c[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==c[l]){var u=`
`+s[a].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=a&&0<=l);break}}}finally{uf=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ll(n):""}function mC(e,t){switch(e.tag){case 26:case 27:case 5:return Ll(e.type);case 16:return Ll("Lazy");case 13:return e.child!==t&&t!==null?Ll("Suspense Fallback"):Ll("Suspense");case 19:return Ll("SuspenseList");case 0:case 15:return cf(e.type,!1);case 11:return cf(e.type.render,!1);case 1:return cf(e.type,!0);case 31:return Ll("Activity");case 30:return Ll("ViewTransition");default:return""}}function Gg(e){try{var t="",n=null;do t+=mC(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Yf=Object.prototype.hasOwnProperty,$m=Ot.unstable_scheduleCallback,df=Ot.unstable_cancelCallback,pC=Ot.unstable_shouldYield,hC=Ot.unstable_requestPaint,jn=Ot.unstable_now,gC=Ot.unstable_getCurrentPriorityLevel,Rv=Ot.unstable_ImmediatePriority,Av=Ot.unstable_UserBlockingPriority,Mc=Ot.unstable_NormalPriority,bC=Ot.unstable_LowPriority,Ov=Ot.unstable_IdlePriority,vC=Ot.log,yC=Ot.unstable_setDisableYieldValue,Ds=null,Jn=null;function ql(e){if(typeof vC=="function"&&yC(e),Jn&&typeof Jn.setStrictMode=="function")try{Jn.setStrictMode(Ds,e)}catch{}}var Fn=Math.clz32?Math.clz32:xC,SC=Math.log,CC=Math.LN2;function xC(e){return e>>>=0,e===0?32:31-(SC(e)/CC|0)|0}var Uu=256,Pu=262144,Gu=4194304;function No(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Wc(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var r=a&134217727;return r!==0?(a=r&~o,a!==0?l=No(a):(i&=r,i!==0?l=No(i):n||(n=r&~e,n!==0&&(l=No(n))))):(r=a&~o,r!==0?l=No(r):i!==0?l=No(i):n||(n=a&~e,n!==0&&(l=No(n)))),l===0?0:t!==0&&t!==l&&(t&o)===0&&(o=l&-l,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:l}function Bs(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Dv(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Fn(n),l=1<<a;t|=e[a],n&=~l}return t}function wC(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bv(){var e=Gu;return Gu<<=1,(Gu&62914560)===0&&(Gu=4194304),e}function ff(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function zs(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function TC(e,t,n,a,l,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(n=i&~n;0<n;){var u=31-Fn(n),p=1<<u;r[u]=0,s[u]=-1;var f=c[u];if(f!==null)for(c[u]=null,u=0;u<f.length;u++){var d=f[u];d!==null&&(d.lane&=-536870913)}n&=~p}a!==0&&zv(e,a,0),o!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function zv(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Fn(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Hv(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Fn(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function Vv(e,t){var n=t&-t;return n=(n&42)!==0?1:Wm(n),(n&(e.suspendedLanes|t))!==0?0:n}function Wm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ep(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Lv(){var e=De.p;return e!==0?e:(e=window.event,e===void 0?32:vS(e.type))}function qg(e,t){var n=De.p;try{return De.p=e,t()}finally{De.p=n}}var yl=Math.random().toString(36).slice(2),Ft="__reactFiber$"+yl,Bn="__reactProps$"+yl,ir="__reactContainer$"+yl,Xg="__reactEvents$"+yl,EC="__reactListeners$"+yl,NC="__reactHandles$"+yl,Ig="__reactResources$"+yl,Hs="__reactMarker$"+yl,kc="__reactLoad$"+yl;function ed(e){delete e[Ft],delete e[Bn],delete e[EC],delete e[NC]}function Ro(e){var t;if(t=e[Ft])return t;for(var n=e.parentNode;n;){if(t=n[ir]||n[Ft]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=rv(e);e!==null;){if(n=e[Ft])return n;e=rv(e)}return t}e=n,n=e.parentNode}return null}function rr(e){if(e=e[Ft]||e[ir]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Wr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function Li(e){var t=e[Ig];return t||(t=e[Ig]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ut(e){e[Hs]=!0}function _v(e){e[kc]=void 0}var Uv=new Set,Pv={};function jo(e,t){Ki(e,t),Ki(e+"Capture",t)}function Ki(e,t){for(Pv[e]=t,e=0;e<t.length;e++)Uv.add(t[e])}var MC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),jg={},Jg={};function kC(e){return Yf.call(Jg,e)?!0:Yf.call(jg,e)?!1:MC.test(e)?Jg[e]=!0:(jg[e]=!0,!1)}var Ae=!1;function Fg(){var e=Ae;return Ae=!1,e}function oc(e,t,n){if(kC(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function qu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function rl(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Gn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Gv(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function RC(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Qf(e){if(!e._valueTracker){var t=Gv(e)?"checked":"value";e._valueTracker=RC(e,t,""+e[t])}}function qv(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Gv(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var AC=/[\n"\\]/g;function oa(e){return e.replace(AC,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Zf(e,t,n,a,l,o,i,r){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Gn(t)):e.value!==""+Gn(t)&&(e.value=""+Gn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?mf(e,Gn(e.value)):mf(e,Gn(t)):n!=null?mf(e,Gn(n)):a!=null&&e.removeAttribute("value"),l==null&&o!=null&&(e.defaultChecked=!!o),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+Gn(r):e.removeAttribute("name")}function Xv(e,t,n,a,l,o,i,r){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){Qf(e);return}n=n!=null?""+Gn(n):"",t=t!=null?""+Gn(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=r?e.checked:!!a,e.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),Qf(e)}function mf(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function _i(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Gn(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Iv(e,t,n){if(t!=null&&(t=""+Gn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Gn(n):""}function jv(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(z(92));if($r(a)){if(1<a.length)throw Error(z(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Gn(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Qf(e)}function Yi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var OC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Kg(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||OC.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Jv(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ae=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(Kg(e,l,a),Ae=!0)}else for(var o in t)t.hasOwnProperty(o)&&Kg(e,o,t[o])}function tp(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var DC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),BC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ic(e){return BC.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qa(){}var $f=null;function np(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ki=null,Ui=null;function Yg(e){var t=rr(e);if(t&&(e=t.stateNode)){var n=e[Bn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Zf(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+oa(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[Bn]||null;if(!l)throw Error(z(90));Zf(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&qv(a)}break e;case"textarea":Iv(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&_i(e,!!n.multiple,t,!1)}}}var pf=!1;function Fv(e,t,n){if(pf)return e(t,n);pf=!0;try{var a=e(t);return a}finally{if(pf=!1,(ki!==null||Ui!==null)&&(pd(),ki&&(t=ki,e=Ui,Ui=ki=null,Yg(t),e)))for(t=0;t<e.length;t++)Yg(e[t])}}function gs(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Bn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var ml=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wf=!1;if(ml)try{yi={},Object.defineProperty(yi,"passive",{get:function(){Wf=!0}}),window.addEventListener("test",yi,yi),window.removeEventListener("test",yi,yi)}catch{Wf=!1}var yi,Xl=null,ap=null,rc=null;function Kv(){if(rc)return rc;var e,t=ap,n=t.length,a,l="value"in Xl?Xl.value:Xl.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(a=1;a<=i&&t[n-a]===l[o-a];a++);return rc=l.slice(e,1<a?1-a:void 0)}function sc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Xu(){return!0}function Qg(){return!1}function yn(e){function t(n,a,l,o,i){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(o):o[r]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Xu:Qg,this.isPropagationStopped=Qg,this}return je(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xu)},persist:function(){},isPersistent:Xu}),t}var uo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},td=yn(uo),Vs=je({},uo,{view:0,detail:0}),zC=yn(Vs),hf,gf,Jr,nd=je({},Vs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jr&&(Jr&&e.type==="mousemove"?(hf=e.screenX-Jr.screenX,gf=e.screenY-Jr.screenY):gf=hf=0,Jr=e),hf)},movementY:function(e){return"movementY"in e?e.movementY:gf}}),Zg=yn(nd),HC=je({},nd,{dataTransfer:0}),VC=yn(HC),LC=je({},Vs,{relatedTarget:0}),bf=yn(LC),_C=je({},uo,{animationName:0,elapsedTime:0,pseudoElement:0}),UC=yn(_C),PC=je({},uo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),GC=yn(PC),qC=je({},uo,{data:0}),$g=yn(qC),XC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},IC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JC(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=jC[e])?!!t[e]:!1}function lp(){return JC}var FC=je({},Vs,{key:function(e){if(e.key){var t=XC[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=sc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?IC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lp,charCode:function(e){return e.type==="keypress"?sc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?sc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),KC=yn(FC),YC=je({},nd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wg=yn(YC),QC=je({},uo,{submitter:0}),ZC=yn(QC),$C=je({},Vs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lp}),WC=yn($C),ex=je({},uo,{propertyName:0,elapsedTime:0,pseudoElement:0}),tx=yn(ex),nx=je({},nd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ax=yn(nx),lx=je({},uo,{newState:0,oldState:0,source:0}),ox=yn(lx),ix=[9,13,27,32],op=ml&&"CompositionEvent"in window,ns=null;ml&&"documentMode"in document&&(ns=document.documentMode);var rx=ml&&"TextEvent"in window&&!ns,Yv=ml&&(!op||ns&&8<ns&&11>=ns),eb=" ",tb=!1;function Qv(e,t){switch(e){case"keyup":return ix.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ri=!1;function sx(e,t){switch(e){case"compositionend":return Zv(t);case"keypress":return t.which!==32?null:(tb=!0,eb);case"textInput":return e=t.data,e===eb&&tb?null:e;default:return null}}function ux(e,t){if(Ri)return e==="compositionend"||!op&&Qv(e,t)?(e=Kv(),rc=ap=Xl=null,Ri=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Yv&&t.locale!=="ko"?null:t.data;default:return null}}var cx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nb(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!cx[e.type]:t==="textarea"}function $v(e,t,n,a){ki?Ui?Ui.push(a):Ui=[a]:ki=a,t=Qc(t,"onChange"),0<t.length&&(n=new td("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var as=null,bs=null;function dx(e){F0(e,0)}function ad(e){var t=Wr(e);if(qv(t))return e}function ab(e,t){if(e==="change")return t}var Wv=!1;ml&&(ml?(ju="oninput"in document,ju||(vf=document.createElement("div"),vf.setAttribute("oninput","return;"),ju=typeof vf.oninput=="function"),Iu=ju):Iu=!1,Wv=Iu&&(!document.documentMode||9<document.documentMode));var Iu,ju,vf;function lb(){as&&(as.detachEvent("onpropertychange",ey),bs=as=null)}function ey(e){if(e.propertyName==="value"&&ad(bs)){var t=[];$v(t,bs,e,np(e)),Fv(dx,t)}}function fx(e,t,n){e==="focusin"?(lb(),as=t,bs=n,as.attachEvent("onpropertychange",ey)):e==="focusout"&&lb()}function mx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ad(bs)}function px(e,t){if(e==="click")return ad(t)}function hx(e,t){if(e==="input"||e==="change")return ad(t)}function gx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Yn=typeof Object.is=="function"?Object.is:gx;function vs(e,t){if(Yn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Yf.call(t,l)||!Yn(e[l],t[l]))return!1}return!0}function em(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ob(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ib(e,t){var n=ob(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ob(n)}}function ty(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ty(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ny(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=em(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=em(e.document)}return t}function ip(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var bx=ml&&"documentMode"in document&&11>=document.documentMode,Ai=null,tm=null,ls=null,nm=!1;function rb(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;nm||Ai==null||Ai!==em(a)||(a=Ai,"selectionStart"in a&&ip(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ls&&vs(ls,a)||(ls=a,a=Qc(tm,"onSelect"),0<a.length&&(t=new td("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Ai)))}function To(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Oi={animationend:To("Animation","AnimationEnd"),animationiteration:To("Animation","AnimationIteration"),animationstart:To("Animation","AnimationStart"),transitionrun:To("Transition","TransitionRun"),transitionstart:To("Transition","TransitionStart"),transitioncancel:To("Transition","TransitionCancel"),transitionend:To("Transition","TransitionEnd")},yf={},ay={};ml&&(ay=document.createElement("div").style,"AnimationEvent"in window||(delete Oi.animationend.animation,delete Oi.animationiteration.animation,delete Oi.animationstart.animation),"TransitionEvent"in window||delete Oi.transitionend.transition);function Jo(e){if(yf[e])return yf[e];if(!Oi[e])return e;var t=Oi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ay)return yf[e]=t[n];return e}var ly=Jo("animationend"),oy=Jo("animationiteration"),iy=Jo("animationstart"),vx=Jo("transitionrun"),yx=Jo("transitionstart"),Sx=Jo("transitioncancel"),ry=Jo("transitionend"),sy=new Map,am="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");am.push("scrollEnd");function Ta(e,t){sy.set(e,t),jo(t,[e])}var Cx=0;function pl(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=wa.identifierPrefix;var n=Cx++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function sb(e){if(e==null||typeof e=="string")return e;var t=null,n=Ji;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function Sl(e,t){return e=sb(e),t=sb(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Rc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},na=[],Di=0,rp=0;function ld(){for(var e=Di,t=rp=Di=0;t<e;){var n=na[t];na[t++]=null;var a=na[t];na[t++]=null;var l=na[t];na[t++]=null;var o=na[t];if(na[t++]=null,a!==null&&l!==null){var i=a.pending;i===null?l.next=l:(l.next=i.next,i.next=l),a.pending=l}o!==0&&uy(n,l,o)}}function od(e,t,n,a){na[Di++]=e,na[Di++]=t,na[Di++]=n,na[Di++]=a,rp|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function sp(e,t,n,a){return od(e,t,n,a),Ac(e)}function Fo(e,t){return od(e,null,null,t),Ac(e)}function uy(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(l=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,l&&t!==null&&(l=31-Fn(n),e=o.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),o):null}function Ac(e){if(50<ps)throw ps=0,vc=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Bi={};function xx(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function An(e,t,n,a){return new xx(e,t,n,a)}function up(e){return e=e.prototype,!(!e||!e.isReactComponent)}function dl(e,t){var n=e.alternate;return n===null?(n=An(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function cy(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function uc(e,t,n,a,l,o){var i=0;if(a=e,typeof a=="function")up(a)&&(i=1);else if(typeof a=="string")i=Kw(e,n,ja.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case If:return e=An(31,n,t,l),e.elementType=If,e.lanes=o,e;case Ni:return Do(n.children,l,o,t);case Mv:i=8,l|=24;break;case Gf:return e=An(12,n,t,l|2),e.elementType=Gf,e.lanes=o,e;case qf:return e=An(13,n,t,l),e.elementType=qf,e.lanes=o,e;case Xf:return e=An(19,n,t,l),e.elementType=Xf,e.lanes=o,e;case uC:case jf:return e=l|32,e=An(30,n,t,e),e.elementType=jf,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Ga:i=10;break e;case kv:i=9;break e;case Qm:i=11;break e;case Zm:i=14;break e;case Ul:i=16,a=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),a=null}return t=An(i,n,t,l),t.elementType=e,t.type=a,t.lanes=o,t}function Do(e,t,n,a){return e=An(7,e,a,t),e.lanes=n,e}function Sf(e,t,n){return e=An(6,e,null,t),e.lanes=n,e}function dy(e){var t=An(18,null,null,0);return t.stateNode=e,t}function Cf(e,t,n){return t=An(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ub=new WeakMap;function ia(e,t){if(typeof e=="object"&&e!==null){var n=ub.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Gg(t)},ub.set(e,t),t)}return{value:e,source:t,stack:Gg(t)}}var zi=[],Hi=0,Oc=null,ys=0,aa=[],la=0,lo=null,Xa=1,Ia="";function ul(e,t){zi[Hi++]=ys,zi[Hi++]=Oc,Oc=e,ys=t}function fy(e,t,n){aa[la++]=Xa,aa[la++]=Ia,aa[la++]=lo,lo=e;var a=Xa;e=Ia;var l=32-Fn(a)-1;a&=~(1<<l),n+=1;var o=32-Fn(t)+l;if(30<o){var i=l-l%5;o=(a&(1<<i)-1).toString(32),a>>=i,l-=i,Xa=1<<32-Fn(t)+l|n<<l|a,Ia=o+e}else Xa=1<<o|n<<l|a,Ia=e}function id(e){e.return!==null&&(ul(e,1),fy(e,1,0))}function cp(e){for(;e===Oc;)Oc=zi[--Hi],zi[Hi]=null,ys=zi[--Hi],zi[Hi]=null;for(;e===lo;)lo=aa[--la],aa[la]=null,Ia=aa[--la],aa[la]=null,Xa=aa[--la],aa[la]=null}function my(e,t){aa[la++]=Xa,aa[la++]=Ia,aa[la++]=lo,Xa=t.id,Ia=t.overflow,lo=e}var Pt=null,Qe=null,be=!1,Yl=null,ra=!1,lm=Error(z(519));function oo(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ss(ia(t,e)),lm}function cb(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Ft]=e,t[Bn]=a,n){case"dialog":we("cancel",t),we("close",t);break;case"iframe":case"object":case"embed":we("load",t);break;case"video":case"audio":for(n=0;n<Ts.length;n++)we(Ts[n],t);break;case"source":we("error",t);break;case"img":case"image":case"link":we("error",t),we("load",t);break;case"details":we("toggle",t);break;case"input":we("invalid",t),Xv(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":we("invalid",t);break;case"textarea":we("invalid",t),jv(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Y0(t.textContent,n)?(a.popover!=null&&(we("beforetoggle",t),we("toggle",t)),a.onScroll!=null&&we("scroll",t),a.onScrollEnd!=null&&we("scrollend",t),a.onClick!=null&&(t.onclick=qa),t=!0):t=!1,t||oo(e,!0)}function Dc(e){for(Pt=e.return;Pt;)switch(Pt.tag){case 5:case 31:case 13:ra=!1;return;case 27:case 3:ra=!0;return;default:Pt=Pt.return}}function Si(e){if(e!==Pt)return!1;if(!be)return Dc(e),be=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||qm(e.type,e.memoizedProps)),n=!n),n&&Qe&&oo(e),Dc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Qe=iv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Qe=iv(e)}else t===27?(t=Qe,co(e.type)?(e=Jm,Jm=null,Qe=e):Qe=t):Qe=Pt?sa(e.stateNode.nextSibling):null;return!0}function Vo(){Qe=Pt=null,be=!1}function xf(){var e=Yl;return e!==null&&(kn===null?kn=e:kn.push.apply(kn,e),Yl=null),e}function Ss(e){Yl===null?Yl=[e]:Yl.push(e)}var om=Ka(null),Ko=null,cl=null;function Il(e,t,n){Ze(om,t._currentValue),t._currentValue=n}function fl(e){e._currentValue=om.current,Yt(om)}function cc(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function im(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var o=l.dependencies;if(o!==null){var i=l.child;o=o.firstContext;e:for(;o!==null;){var r=o;o=l;for(var s=0;s<t.length;s++)if(r.context===t[s]){o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),cc(o.return,n,e),a||(i=null);break e}o=r.next}}else if(l.tag===18){if(i=l.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),cc(i,n,e),i=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,i=l.alternate,i!==null&&(i.lanes|=n),cc(l.return,n,e),i=l.child,i=i!==null?i.sibling:null):i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===e){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}}function Lo(e,t,n,a){e=null;for(var l=t,o=!1;l!==null;){if(!o){if((l.flags&524288)!==0)o=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var i=l.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var r=l.type;Yn(l.pendingProps.value,i.value)||(e!==null?e.push(r):e=[r])}}else if(l===Tc.current){if(i=l.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(ar):e=[ar])}l=l.return}return e!==null&&im(t,e,n,a),t.flags|=262144,e!==null}function Bc(e){for(e=e.firstContext;e!==null;){if(!Yn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _o(e){Ko=e,cl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Kt(e){return py(Ko,e)}function Ju(e,t){return Ko===null&&_o(e),py(e,t)}function py(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},cl===null){if(e===null)throw Error(z(308));cl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else cl=cl.next=t;return n}var wx=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Tx=Ot.unstable_scheduleCallback,Ex=Ot.unstable_NormalPriority,Nt={$$typeof:Ga,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function dp(){return{controller:new wx,data:new Map,refCount:0}}function Ls(e){e.refCount--,e.refCount===0&&Tx(Ex,function(){e.controller.abort()})}function db(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var es=null;function Nx(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var os=null,rm=0,Uo=0,Pi=null;function Mx(e,t){if(os===null){var n=os=[];rm=0,Uo=Up(),Pi={status:"pending",value:void 0,then:function(a){n.push(a)}}}return rm++,t.then(fb,fb),t}function fb(){if(--rm===0&&(es=null,os!==null)){Pi!==null&&(Pi.status="fulfilled");var e=os;os=null,Uo=0,Pi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function kx(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var mb=oe.S;oe.S=function(e,t){if(D0=jn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Mx(e,t),es!==null)for(var n=er;n!==null;)db(n,es),n=n.next;if(n=e.types,n!==null){for(var a=er;a!==null;)db(a,n),a=a.next;if(Uo!==0){a=es,a===null&&(a=es=[]);for(var l=0;l<n.length;l++){var o=n[l];a.indexOf(o)===-1&&a.push(o)}}}mb!==null&&mb(e,t)};var Bo=Ka(null);function fp(){var e=Bo.current;return e!==null?e:Ie.pooledCache}function dc(e,t){t===null?Ze(Bo,Bo.current):Ze(Bo,t.pool)}function hy(){var e=fp();return e===null?null:{parent:Nt._currentValue,pool:e}}var sr=Error(z(460)),mp=Error(z(474)),rd=Error(z(542)),zc={then:function(){}};function pb(e){return e=e.status,e==="fulfilled"||e==="rejected"}function gy(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(qa,qa),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gb(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(qa,qa);else{if(e=Ie,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gb(e),e}throw zo=t,sr}}function Mo(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(zo=n,sr):n}}var zo=null;function hb(){if(zo===null)throw Error(z(459));var e=zo;return zo=null,e}function gb(e){if(e===sr||e===rd)throw Error(z(483))}var Gi=null,Cs=0;function Fu(e){var t=Cs;return Cs+=1,Gi===null&&(Gi=[]),gy(Gi,e,t)}function Vl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ku(e,t){throw t.$$typeof===sC?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function by(e){function t(h,b){if(e){var S=h.deletions;S===null?(h.deletions=[b],h.flags|=16):S.push(b)}}function n(h,b){if(!e)return null;for(;b!==null;)t(h,b),b=b.sibling;return null}function a(h){for(var b=new Map;h!==null;)h.key===null?b.set(h.index,h):b.set(h.key,h),h=h.sibling;return b}function l(h,b){return h=dl(h,b),h.index=0,h.sibling=null,h}function o(h,b,S){return h.index=S,e?(S=h.alternate,S!==null?(S=S.index,S<b?(h.flags|=2,b):S):(h.flags|=134217730,b)):(h.flags|=1048576,b)}function i(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function r(h,b,S,y){return b===null||b.tag!==6?(b=Sf(S,h.mode,y),b.return=h,b):(b=l(b,S),b.return=h,b)}function s(h,b,S,y){var x=S.type;return x===Ni?(h=u(h,b,S.props.children,y,S.key),Vl(h,S),h):b!==null&&(b.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===Ul&&Mo(x)===b.type)?(b=l(b,S.props),Vl(b,S),b.return=h,b):(b=uc(S.type,S.key,S.props,null,h.mode,y),Vl(b,S),b.return=h,b)}function c(h,b,S,y){return b===null||b.tag!==4||b.stateNode.containerInfo!==S.containerInfo||b.stateNode.implementation!==S.implementation?(b=Cf(S,h.mode,y),b.return=h,b):(b=l(b,S.children||[]),b.return=h,b)}function u(h,b,S,y,x){return b===null||b.tag!==7?(b=Do(S,h.mode,y,x),b.return=h,b):(b=l(b,S),b.return=h,b)}function p(h,b,S){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=Sf(""+b,h.mode,S),b.return=h,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case _u:return S=uc(b.type,b.key,b.props,null,h.mode,S),Vl(S,b),S.return=h,S;case Zr:return b=Cf(b,h.mode,S),b.return=h,b;case Ul:return b=Mo(b),p(h,b,S)}if($r(b)||jr(b))return b=Do(b,h.mode,S,null),b.return=h,b;if(typeof b.then=="function")return p(h,Fu(b),S);if(b.$$typeof===Ga)return p(h,Ju(h,b),S);Ku(h,b)}return null}function f(h,b,S,y){var x=b!==null?b.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return x!==null?null:r(h,b,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case _u:return S.key===x?s(h,b,S,y):null;case Zr:return S.key===x?c(h,b,S,y):null;case Ul:return S=Mo(S),f(h,b,S,y)}if($r(S)||jr(S))return x!==null?null:u(h,b,S,y,null);if(typeof S.then=="function")return f(h,b,Fu(S),y);if(S.$$typeof===Ga)return f(h,b,Ju(h,S),y);Ku(h,S)}return null}function d(h,b,S,y,x){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(S)||null,r(b,h,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case _u:return h=h.get(y.key===null?S:y.key)||null,s(b,h,y,x);case Zr:return h=h.get(y.key===null?S:y.key)||null,c(b,h,y,x);case Ul:return y=Mo(y),d(h,b,S,y,x)}if($r(y)||jr(y))return h=h.get(S)||null,u(b,h,y,x,null);if(typeof y.then=="function")return d(h,b,S,Fu(y),x);if(y.$$typeof===Ga)return d(h,b,S,Ju(b,y),x);Ku(b,y)}return null}function g(h,b,S,y){for(var x=null,R=null,N=b,M=b=0,v=null;N!==null&&M<S.length;M++){N.index>M?(v=N,N=null):v=N.sibling;var C=f(h,N,S[M],y);if(C===null){N===null&&(N=v);break}e&&N&&C.alternate===null&&t(h,N),b=o(C,b,M),R===null?x=C:R.sibling=C,R=C,N=v}if(M===S.length)return n(h,N),be&&ul(h,M),x;if(N===null){for(;M<S.length;M++)N=p(h,S[M],y),N!==null&&(b=o(N,b,M),R===null?x=N:R.sibling=N,R=N);return be&&ul(h,M),x}for(N=a(N);M<S.length;M++)v=d(N,h,M,S[M],y),v!==null&&(e&&(C=v.alternate,C!==null&&N.delete(C.key===null?M:C.key)),b=o(v,b,M),R===null?x=v:R.sibling=v,R=v);return e&&N.forEach(function(T){return t(h,T)}),be&&ul(h,M),x}function w(h,b,S,y){if(S==null)throw Error(z(151));for(var x=null,R=null,N=b,M=b=0,v=null,C=S.next();N!==null&&!C.done;M++,C=S.next()){N.index>M?(v=N,N=null):v=N.sibling;var T=f(h,N,C.value,y);if(T===null){N===null&&(N=v);break}e&&N&&T.alternate===null&&t(h,N),b=o(T,b,M),R===null?x=T:R.sibling=T,R=T,N=v}if(C.done)return n(h,N),be&&ul(h,M),x;if(N===null){for(;!C.done;M++,C=S.next())C=p(h,C.value,y),C!==null&&(b=o(C,b,M),R===null?x=C:R.sibling=C,R=C);return be&&ul(h,M),x}for(N=a(N);!C.done;M++,C=S.next())C=d(N,h,M,C.value,y),C!==null&&(e&&(v=C.alternate,v!==null&&N.delete(v.key===null?M:v.key)),b=o(C,b,M),R===null?x=C:R.sibling=C,R=C);return e&&N.forEach(function(O){return t(h,O)}),be&&ul(h,M),x}function E(h,b,S,y){if(typeof S=="object"&&S!==null&&S.type===Ni&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case _u:e:{for(var x=S.key;b!==null;){if(b.key===x){if(x=S.type,x===Ni){if(b.tag===7){n(h,b.sibling),y=l(b,S.props.children),Vl(y,S),y.return=h,h=y;break e}}else if(b.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===Ul&&Mo(x)===b.type){n(h,b.sibling),y=l(b,S.props),Vl(y,S),y.return=h,h=y;break e}n(h,b);break}else t(h,b);b=b.sibling}S.type===Ni?(y=Do(S.props.children,h.mode,y,S.key),Vl(y,S),y.return=h,h=y):(y=uc(S.type,S.key,S.props,null,h.mode,y),Vl(y,S),y.return=h,h=y)}return i(h);case Zr:e:{for(x=S.key;b!==null;){if(b.key===x)if(b.tag===4&&b.stateNode.containerInfo===S.containerInfo&&b.stateNode.implementation===S.implementation){n(h,b.sibling),y=l(b,S.children||[]),y.return=h,h=y;break e}else{n(h,b);break}else t(h,b);b=b.sibling}y=Cf(S,h.mode,y),y.return=h,h=y}return i(h);case Ul:return S=Mo(S),E(h,b,S,y)}if($r(S))return g(h,b,S,y);if(jr(S)){if(x=jr(S),typeof x!="function")throw Error(z(150));return S=x.call(S),w(h,b,S,y)}if(typeof S.then=="function")return E(h,b,Fu(S),y);if(S.$$typeof===Ga)return E(h,b,Ju(h,S),y);Ku(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,b!==null&&b.tag===6?(n(h,b.sibling),y=l(b,S),y.return=h,h=y):(n(h,b),y=Sf(S,h.mode,y),y.return=h,h=y),i(h)):n(h,b)}return function(h,b,S,y){try{Cs=0;var x=E(h,b,S,y);return Gi=null,x}catch(N){if(N===sr||N===rd)throw N;var R=An(29,N,null,h.mode);return R.lanes=y,R.return=h,R}}}var Po=by(!0),vy=by(!1),Pl=!1;function pp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ql(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Zl(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Oe&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=Ac(e),uy(e,null,n),t}return od(e,a,t,n),Ac(e)}function is(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Hv(e,n)}}function wf(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var um=!1;function rs(){if(um){var e=Pi;if(e!==null)throw e}}function ss(e,t,n,a){um=!1;var l=e.updateQueue;Pl=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,r=l.shared.pending;if(r!==null){l.shared.pending=null;var s=r,c=s.next;s.next=null,i===null?o=c:i.next=c,i=s;var u=e.alternate;u!==null&&(u=u.updateQueue,r=u.lastBaseUpdate,r!==i&&(r===null?u.firstBaseUpdate=c:r.next=c,u.lastBaseUpdate=s))}if(o!==null){var p=l.baseState;i=0,u=c=s=null,r=o;do{var f=r.lane&-536870913,d=f!==r.lane;if(d?(Ne&f)===f:(a&f)===f){f!==0&&f===Uo&&(um=!0),u!==null&&(u=u.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var g=e,w=r;f=t;var E=n;switch(w.tag){case 1:if(g=w.payload,typeof g=="function"){p=g.call(E,p,f);break e}p=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=w.payload,f=typeof g=="function"?g.call(E,p,f):g,f==null)break e;p=je({},p,f);break e;case 2:Pl=!0}}f=r.callback,f!==null&&(e.flags|=64,d&&(e.flags|=8192),d=l.callbacks,d===null?l.callbacks=[f]:d.push(f))}else d={lane:f,tag:r.tag,payload:r.payload,callback:r.callback,next:null},u===null?(c=u=d,s=p):u=u.next=d,i|=f;if(r=r.next,r===null){if(r=l.shared.pending,r===null)break;d=r,r=d.next,d.next=null,l.lastBaseUpdate=d,l.shared.pending=null}}while(!0);u===null&&(s=p),l.baseState=s,l.firstBaseUpdate=c,l.lastBaseUpdate=u,o===null&&(l.shared.lanes=0),so|=i,e.lanes=i,e.memoizedState=p}}function yy(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function Sy(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)yy(n[e],t)}var io=Ka(null),Hc=Ka(0);function bb(e,t){e=vl,Ze(Hc,e),Ze(io,t),vl=e|t.baseLanes}function cm(){Ze(Hc,vl),Ze(io,io.current)}function hp(){vl=Hc.current,Yt(io),Yt(Hc)}var $t=Ka(null),on=null;function $l(e){var t=e.alternate;Ze(Qt,Qt.current&1),Ze($t,e),on===null&&(t===null||io.current!==null||t.memoizedState!==null)&&(on=e)}function dm(e){Ze(Qt,Qt.current),Ze($t,e),on===null&&(on=e)}function Cy(e){e.tag===22?(Ze(Qt,Qt.current),Ze($t,e),on===null&&(on=e)):Wl()}function Wl(){Ze(Qt,Qt.current),Ze($t,$t.current)}function qn(e){Yt($t),on===e&&(on=null),Yt(Qt)}var Qt=Ka(0);function xs(e,t){Ze($t,$t.current),Ze(Qt,t)}function gp(e){Yt(Qt),Yt($t),on===e&&(on=null)}function Vc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||jm(n)||Xp(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var hl=0,fe=null,qe=null,Et=null,Lc=!1,qi=!1,Go=!1,_c=0,ws=0,Xi=null,Rx=0;function ht(){throw Error(z(321))}function bp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yn(e[n],t[n]))return!1;return!0}function vp(e,t,n,a,l,o){return hl=o,fe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,oe.H=e===null||e.memoizedState===null?$y:Wy,Go=!1,o=n(a,l),Go=!1,qi&&(o=wy(t,n,a,l)),xy(e),o}function xy(e){oe.H=Uc;var t=qe!==null&&qe.next!==null;if(hl=0,Et=qe=fe=null,Lc=!1,ws=0,Xi=null,t)throw Error(z(300));e===null||Mt||(e=e.dependencies,e!==null&&Bc(e)&&(Mt=!0))}function wy(e,t,n,a){fe=e;var l=0;do{if(qi&&(Xi=null),ws=0,qi=!1,25<=l)throw Error(z(301));if(l+=1,Et=qe=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}oe.H=Lx,o=t(n,a)}while(qi);return o}function Ax(){var e=oe.H,t=e.useState()[0];return t=typeof t.then=="function"?_s(t):t,e=e.useState()[0],(qe!==null?qe.memoizedState:null)!==e&&(fe.flags|=1024),t}function yp(){var e=_c!==0;return _c=0,e}function Sp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Cp(e){if(Lc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Lc=!1}hl=0,Et=qe=fe=null,qi=!1,ws=_c=0,Xi=null}function vn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Et===null?fe.memoizedState=Et=e:Et=Et.next=e,Et}function wt(){if(qe===null){var e=fe.alternate;e=e!==null?e.memoizedState:null}else e=qe.next;var t=Et===null?fe.memoizedState:Et.next;if(t!==null)Et=t,qe=e;else{if(e===null)throw fe.alternate===null?Error(z(467)):Error(z(310));qe=e,e={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},Et===null?fe.memoizedState=Et=e:Et=Et.next=e}return Et}function sd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function _s(e){var t=ws;return ws+=1,Xi===null&&(Xi=[]),e=gy(Xi,e,t),t=fe,(Et===null?t.memoizedState:Et.next)===null&&(t=t.alternate,oe.H=t===null||t.memoizedState===null?$y:Wy),e}function ud(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return _s(e);if(e.$$typeof===dC)return;if(e.$$typeof===Ga)return Kt(e)}throw Error(z(438,String(e)))}function xp(e){var t=null,n=fe.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=fe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=sd(),fe.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=cC;return t.index++,n}function gl(e,t){return typeof t=="function"?t(e):t}function fc(e){var t=wt();return wp(t,qe,e)}function wp(e,t,n){var a=e.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=n;var l=e.baseQueue,o=a.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}t.baseQueue=l=o,a.pending=null}if(o=e.baseState,l===null)e.memoizedState=o;else{t=l.next;var r=i=null,s=null,c=t,u=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(Ne&p)===p:(hl&p)===p){var f=c.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===Uo&&(u=!0);else if((hl&f)===f){c=c.next,f===Uo&&(u=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(r=s=p,i=o):s=s.next=p,fe.lanes|=f,so|=f;p=c.action,Go&&n(o,p),o=c.hasEagerState?c.eagerState:n(o,p)}else f={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(r=s=f,i=o):s=s.next=f,fe.lanes|=p,so|=p;c=c.next}while(c!==null&&c!==t);if(s===null?i=o:s.next=r,!Yn(o,e.memoizedState)&&(Mt=!0,u&&(n=Pi,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,a.lastRenderedState=o}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Tf(e){var t=wt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);Yn(o,t.memoizedState)||(Mt=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function Ty(e,t,n){var a=fe,l=wt(),o=be;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!Yn((qe||l).memoizedState,n);if(i&&(l.memoizedState=n,Mt=!0),l=l.queue,Tp(My.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||i||Et!==null&&(Et.memoizedState.tag&1)!==0,Qi(e?9:8,{destroy:void 0},Ny.bind(null,a,l,n,t),null),e){if(a.flags|=2048,Ie===null)throw Error(z(349));o||(hl&127)!==0||Ey(a,t,n)}return n}function Ey(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=fe.updateQueue,t===null?(t=sd(),fe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ny(e,t,n,a){t.value=n,t.getSnapshot=a,ky(t)&&Ry(e)}function My(e,t,n){return n(function(){ky(t)&&Ry(e)})}function ky(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yn(e,n)}catch{return!0}}function Ry(e){var t=Fo(e,2);t!==null&&On(t,e,2)}function fm(e){var t=vn();if(typeof e=="function"){var n=e;if(e=n(),Go){ql(!0);try{n()}finally{ql(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gl,lastRenderedState:e},t}function Ay(e,t,n,a){return e.baseState=n,wp(e,qe,typeof a=="function"?a:gl)}function Ox(e,t,n,a,l){if(dd(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};oe.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,Oy(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Oy(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var o=oe.T,i={};i.types=o!==null?o.types:null,oe.T=i;try{var r=n(l,a),s=oe.S;s!==null&&s(i,r),vb(e,t,r)}catch(c){mm(e,t,c)}finally{o!==null&&i.types!==null&&(o.types=i.types),oe.T=o}}else try{o=n(l,a),vb(e,t,o)}catch(c){mm(e,t,c)}}function vb(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){yb(e,t,a)},function(a){return mm(e,t,a)}):yb(e,t,n)}function yb(e,t,n){t.status="fulfilled",t.value=n,Dy(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Oy(e,n)))}function mm(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Dy(t),t=t.next;while(t!==a)}e.action=null}function Dy(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function By(e,t){return t}function Sb(e,t){if(be){var n=Ie.formState;if(n!==null){e:{var a=fe;if(be){if(Qe){t:{for(var l=Qe,o=ra;l.nodeType!==8;){if(!o){l=null;break t}if(l=sa(l.nextSibling),l===null){l=null;break t}}o=l.data,l=o==="F!"||o==="F"?l:null}if(l){Qe=sa(l.nextSibling),a=l.data==="F!";break e}}oo(a)}a=!1}a&&(t=n[0])}}return n=vn(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:By,lastRenderedState:t},n.queue=a,n=Yy.bind(null,fe,a),a.dispatch=n,a=fm(!1),o=kp.bind(null,fe,!1,a.queue),a=vn(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=Ox.bind(null,fe,l,o,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Cb(e){var t=wt();return zy(t,qe,e)}function zy(e,t,n){if(t=wp(e,t,By)[0],e=fc(gl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=_s(t)}catch(i){throw i===sr?rd:i}else a=t;t=wt();var l=t.queue,o=l.dispatch;return n!==t.memoizedState&&(fe.flags|=2048,Qi(9,{destroy:void 0},Dx.bind(null,l,n),null)),[a,o,e]}function Dx(e,t){e.action=t}function xb(e){var t=wt(),n=qe;if(n!==null)return zy(t,n,e);wt(),t=t.memoizedState,n=wt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Qi(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=fe.updateQueue,t===null&&(t=sd(),fe.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Hy(){return wt().memoizedState}function mc(e,t,n,a){var l=vn();fe.flags|=e,l.memoizedState=Qi(1|t,{destroy:void 0},n,a===void 0?null:a)}function cd(e,t,n,a){var l=wt();a=a===void 0?null:a;var o=l.memoizedState.inst;qe!==null&&a!==null&&bp(a,qe.memoizedState.deps)?l.memoizedState=Qi(t,o,n,a):(fe.flags|=e,l.memoizedState=Qi(1|t,o,n,a))}function wb(e,t){mc(8390656,8,e,t)}function Tp(e,t){cd(2048,8,e,t)}function Bx(e){fe.flags|=4;var t=fe.updateQueue;if(t===null)t=sd(),fe.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Vy(e){var t=wt().memoizedState;return Bx({ref:t,nextImpl:e}),function(){if((Oe&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function Ly(e,t){return cd(4,2,e,t)}function _y(e,t){return cd(4,4,e,t)}function Uy(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Py(e,t,n){n=n!=null?n.concat([e]):null,cd(4,4,Uy.bind(null,t,e),n)}function Ep(){}function Gy(e,t){var n=wt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&bp(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function qy(e,t){var n=wt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&bp(t,a[1]))return a[0];if(a=e(),Go){ql(!0);try{e()}finally{ql(!1)}}return n.memoizedState=[a,t],a}function Np(e,t,n){return n===void 0||(hl&1073741824)!==0&&(Ne&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=z0(),fe.lanes|=e,so|=e,n)}function Xy(e,t,n,a){return Yn(n,t)?n:io.current!==null?(e=Np(e,n,a),Yn(e,t)||(Mt=!0),e):(hl&106)===0||(hl&1073741824)!==0&&(Ne&261930)===0?(Mt=!0,e.memoizedState=n):(e=z0(),fe.lanes|=e,so|=e,t)}function Iy(e,t,n,a,l){var o=De.p;De.p=o!==0&&8>o?o:8;var i=oe.T,r={};r.types=i!==null?i.types:null,oe.T=r,kp(e,!1,t,n);try{var s=l(),c=oe.S;if(c!==null&&c(r,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=kx(s,a);us(e,t,u,Kn(e))}else us(e,t,a,Kn(e))}catch(p){us(e,t,{then:function(){},status:"rejected",reason:p},Kn())}finally{De.p=o,i!==null&&r.types!==null&&(i.types=r.types),oe.T=i}}function zx(){}function pm(e,t,n,a){if(e.tag!==5)throw Error(z(476));var l=jy(e).queue;Iy(e,l,t,Oo,n===null?zx:function(){return Jy(e),n(a)})}function jy(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Oo,baseState:Oo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gl,lastRenderedState:Oo},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gl,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Jy(e){var t=jy(e);t.next===null&&(t=e.alternate.memoizedState),us(e,t.next.queue,{},Kn())}function Mp(){return Kt(ar)}function Fy(){return wt().memoizedState}function Ky(){return wt().memoizedState}function Hx(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Kn();e=Ql(n);var a=Zl(t,e,n);a!==null&&(On(a,t,n),is(a,t,n)),t={cache:dp()},e.payload=t;return}t=t.return}}function Vx(e,t,n){var a=Kn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},dd(e)?Qy(t,n):(n=sp(e,t,n,a),n!==null&&(On(n,e,a),Zy(n,t,a)))}function Yy(e,t,n){var a=Kn();us(e,t,n,a)}function us(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(dd(e))Qy(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,r=o(i,n);if(l.hasEagerState=!0,l.eagerState=r,Yn(r,i))return od(e,t,l,0),Ie===null&&ld(),!1}catch{}if(n=sp(e,t,l,a),n!==null)return On(n,e,a),Zy(n,t,a),!0}return!1}function kp(e,t,n,a){if(a={lane:2,revertLane:Up(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dd(e)){if(t)throw Error(z(479))}else t=sp(e,n,a,2),t!==null&&On(t,e,2)}function dd(e){var t=e.alternate;return e===fe||t!==null&&t===fe}function Qy(e,t){qi=Lc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Zy(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Hv(e,n)}}var Uc={readContext:Kt,use:ud,useCallback:ht,useContext:ht,useEffect:ht,useImperativeHandle:ht,useLayoutEffect:ht,useInsertionEffect:ht,useMemo:ht,useReducer:ht,useRef:ht,useState:ht,useDebugValue:ht,useDeferredValue:ht,useTransition:ht,useSyncExternalStore:ht,useId:ht,useHostTransitionStatus:ht,useFormState:ht,useActionState:ht,useOptimistic:ht,useMemoCache:ht,useCacheRefresh:ht,useEffectEvent:ht},$y={readContext:Kt,use:ud,useCallback:function(e,t){return vn().memoizedState=[e,t===void 0?null:t],e},useContext:Kt,useEffect:wb,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,mc(4194308,4,Uy.bind(null,t,e),n)},useLayoutEffect:function(e,t){return mc(4194308,4,e,t)},useInsertionEffect:function(e,t){mc(4,2,e,t)},useMemo:function(e,t){var n=vn();t=t===void 0?null:t;var a=e();if(Go){ql(!0);try{e()}finally{ql(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=vn();if(n!==void 0){var l=n(t);if(Go){ql(!0);try{n(t)}finally{ql(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=Vx.bind(null,fe,e),[a.memoizedState,e]},useRef:function(e){var t=vn();return e={current:e},t.memoizedState=e},useState:function(e){e=fm(e);var t=e.queue,n=Yy.bind(null,fe,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ep,useDeferredValue:function(e,t){var n=vn();return Np(n,e,t)},useTransition:function(){var e=fm(!1);return e=Iy.bind(null,fe,e.queue,!0,!1),vn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=fe,l=vn();if(be){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Ie===null)throw Error(z(349));(Ne&127)!==0||Ey(a,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,wb(My.bind(null,a,o,e),[e]),a.flags|=2048,Qi(9,{destroy:void 0},Ny.bind(null,a,o,n,t),null),n},useId:function(){var e=vn(),t=Ie.identifierPrefix;if(be){var n=Ia,a=Xa;n=(a&~(1<<32-Fn(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=_c++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Rx++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Mp,useFormState:Sb,useActionState:Sb,useOptimistic:function(e){var t=vn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=kp.bind(null,fe,!0,n),n.dispatch=t,[e,t]},useMemoCache:xp,useCacheRefresh:function(){return vn().memoizedState=Hx.bind(null,fe)},useEffectEvent:function(e){var t=vn(),n={impl:e};return t.memoizedState=n,function(){if((Oe&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},Wy={readContext:Kt,use:ud,useCallback:Gy,useContext:Kt,useEffect:Tp,useImperativeHandle:Py,useInsertionEffect:Ly,useLayoutEffect:_y,useMemo:qy,useReducer:fc,useRef:Hy,useState:function(){return fc(gl)},useDebugValue:Ep,useDeferredValue:function(e,t){var n=wt();return Xy(n,qe.memoizedState,e,t)},useTransition:function(){var e=fc(gl)[0],t=wt().memoizedState;return[typeof e=="boolean"?e:_s(e),t]},useSyncExternalStore:Ty,useId:Fy,useHostTransitionStatus:Mp,useFormState:Cb,useActionState:Cb,useOptimistic:function(e,t){var n=wt();return Ay(n,qe,e,t)},useMemoCache:xp,useCacheRefresh:Ky,useEffectEvent:Vy},Lx={readContext:Kt,use:ud,useCallback:Gy,useContext:Kt,useEffect:Tp,useImperativeHandle:Py,useInsertionEffect:Ly,useLayoutEffect:_y,useMemo:qy,useReducer:Tf,useRef:Hy,useState:function(){return Tf(gl)},useDebugValue:Ep,useDeferredValue:function(e,t){var n=wt();return qe===null?Np(n,e,t):Xy(n,qe.memoizedState,e,t)},useTransition:function(){var e=Tf(gl)[0],t=wt().memoizedState;return[typeof e=="boolean"?e:_s(e),t]},useSyncExternalStore:Ty,useId:Fy,useHostTransitionStatus:Mp,useFormState:xb,useActionState:xb,useOptimistic:function(e,t){var n=wt();return qe!==null?Ay(n,qe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:xp,useCacheRefresh:Ky,useEffectEvent:Vy};function Ef(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:je({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var hm={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Kn(),l=Ql(a);l.payload=t,n!=null&&(l.callback=n),t=Zl(e,l,a),t!==null&&(On(t,e,a),is(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Kn(),l=Ql(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Zl(e,l,a),t!==null&&(On(t,e,a),is(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Kn(),a=Ql(n);a.tag=2,t!=null&&(a.callback=t),t=Zl(e,a,n),t!==null&&(On(t,e,n),is(t,e,n))}};function Tb(e,t,n,a,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,i):t.prototype&&t.prototype.isPureReactComponent?!vs(n,a)||!vs(l,o):!0}function Eb(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&hm.enqueueReplaceState(t,t.state,null)}function qo(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=je({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function e0(e){Rc(e)}function t0(e){console.error(e)}function n0(e){Rc(e)}function Pc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Nb(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function gm(e,t,n){return n=Ql(n),n.tag=3,n.payload={element:null},n.callback=function(){Pc(e,t)},n}function a0(e){return e=Ql(e),e.tag=3,e}function l0(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var o=a.value;e.payload=function(){return l(o)},e.callback=function(){Nb(t,n,a)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Nb(t,n,a),typeof l!="function"&&(eo===null?eo=new Set([this]):eo.add(this));var r=a.stack;this.componentDidCatch(a.value,{componentStack:r!==null?r:""})})}function _x(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Lo(t,n,l,!0),n=$t.current,n!==null){switch(n.tag){case 31:case 13:case 19:return on===null?Kc():n.alternate===null&&gt===0&&(gt=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===zc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Df(e,a,l)),!1;case 22:return n.flags|=65536,a===zc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Df(e,a,l)),!1}throw Error(z(435,n.tag))}return Df(e,a,l),Kc(),!1}if(be)return t=$t.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==lm&&(e=Error(z(422),{cause:a}),Ss(ia(e,n)))):(a!==lm&&(t=Error(z(423),{cause:a}),Ss(ia(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=ia(a,n),l=gm(e.stateNode,a,l),wf(e,l),gt!==4&&(gt=2)),!1;var o=Error(z(520),{cause:a});if(o=ia(o,n),ms===null?ms=[o]:ms.push(o),gt!==4&&(gt=2),t===null)return!0;a=ia(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=gm(n.stateNode,a,e),wf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(eo===null||!eo.has(o))))return n.flags|=65536,l&=-l,n.lanes|=l,l=a0(l),l0(l,e,n,a),wf(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Rp=Error(z(461)),Mt=!1;function Rt(e,t,n,a){t.child=e===null?vy(t,null,n,a):Po(t,e.child,n,a)}function Mb(e,t,n,a,l){n=n.render;var o=t.ref;if("ref"in a){var i={};for(var r in a)r!=="ref"&&(i[r]=a[r])}else i=a;return _o(t),a=vp(e,t,n,i,o,l),r=yp(),e!==null&&!Mt?(Sp(e,t,l),bl(e,t,l)):(be&&r&&id(t),t.flags|=1,Rt(e,t,a,l),t.child)}function kb(e,t,n,a,l){if(e===null){var o=n.type;return typeof o=="function"&&!up(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,o0(e,t,o,a,l)):(e=uc(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Op(e,l)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:vs,n(i,a)&&e.ref===t.ref)return bl(e,t,l)}return t.flags|=1,e=dl(o,a),e.ref=t.ref,e.return=t,t.child=e}function o0(e,t,n,a,l){if(e!==null){var o=e.memoizedProps;if(vs(o,a)&&e.ref===t.ref)if(Mt=!1,t.pendingProps=a=o,Op(e,l))(e.flags&131072)!==0&&(Mt=!0);else return t.lanes=e.lanes,bl(e,t,l)}return bm(e,t,n,a,l)}function i0(e,t,n,a){var l=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~o}else a=0,t.child=null;return Rb(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&dc(t,o!==null?o.cachePool:null),o!==null?bb(t,o):cm(),Cy(t);else return a=t.lanes=536870912,Rb(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(dc(t,o.cachePool),bb(t,o),Wl(),t.memoizedState=null):(e!==null&&dc(t,null),cm(),Wl());return Rt(e,t,l,n),t.child}function cs(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Rb(e,t,n,a,l){var o=fp();return o=o===null?null:{parent:Nt._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&dc(t,null),cm(),Cy(t),e!==null&&Lo(e,t,a,!0),t.childLanes=l,null}function pc(e,t){return t=fd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ab(e,t,n){return Po(t,e.child,null,n),e=pc(t,t.pendingProps),e.flags|=2,qn(t),t.memoizedState=null,e}function Ux(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(be){if(a.mode==="hidden")return e=pc(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},cs(null,e);if(dm(t),(e=Qe)?(e=iS(e,ra),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:lo!==null?{id:Xa,overflow:Ia}:null,retryLane:536870912,hydrationErrors:null},n=dy(e),n.return=t,t.child=n,Pt=t,Qe=null)):e=null,e===null)throw oo(t);return t.lanes=536870912,null}return pc(t,a)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(dm(t),l)if(t.flags&256)t.flags&=-257,t=Ab(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(Mt||Lo(e,t,n,!1),l=(n&e.childLanes)!==0,Mt||l){if(io.current===null){if(a=Ie,a!==null&&(i=Vv(a,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,Fo(e,i),On(a,e,i),Rp;Kc()}t=Ab(e,t,n)}else e=o.treeContext,Qe=sa(i.nextSibling),Pt=t,be=!0,Yl=null,ra=!1,e!==null&&my(t,e),t=pc(t,a),t.flags|=134221824;return t}return e=dl(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function xi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function bm(e,t,n,a,l){return _o(t),n=vp(e,t,n,a,void 0,l),a=yp(),e!==null&&!Mt?(Sp(e,t,l),bl(e,t,l)):(be&&a&&id(t),t.flags|=1,Rt(e,t,n,l),t.child)}function Ob(e,t,n,a,l,o){return _o(t),t.updateQueue=null,n=wy(t,a,n,l),xy(e),a=yp(),e!==null&&!Mt?(Sp(e,t,o),bl(e,t,o)):(be&&a&&id(t),t.flags|=1,Rt(e,t,n,o),t.child)}function Db(e,t,n,a,l){if(_o(t),t.stateNode===null){var o=Bi,i=n.contextType;typeof i=="object"&&i!==null&&(o=Kt(i)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=hm,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},pp(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?Kt(i):Bi,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Ef(t,n,i,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&hm.enqueueReplaceState(o,o.state,null),ss(t,a,o,l),rs(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var r=t.memoizedProps,s=qo(n,r);o.props=s;var c=o.context,u=n.contextType;i=Bi,typeof u=="object"&&u!==null&&(i=Kt(u));var p=n.getDerivedStateFromProps;u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(r||c!==i)&&Eb(t,o,a,i),Pl=!1;var f=t.memoizedState;o.state=f,ss(t,a,o,l),rs(),c=t.memoizedState,r||f!==c||Pl?(typeof p=="function"&&(Ef(t,n,p,a),c=t.memoizedState),(s=Pl||Tb(t,n,s,a,f,c,i))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=c),o.props=a,o.state=c,o.context=i,a=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,sm(e,t),i=t.memoizedProps,u=qo(n,i),o.props=u,p=t.pendingProps,f=o.context,c=n.contextType,s=Bi,typeof c=="object"&&c!==null&&(s=Kt(c)),r=n.getDerivedStateFromProps,(c=typeof r=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||f!==s)&&Eb(t,o,a,s),Pl=!1,f=t.memoizedState,o.state=f,ss(t,a,o,l),rs();var d=t.memoizedState;i!==p||f!==d||Pl||e!==null&&e.dependencies!==null&&Bc(e.dependencies)?(typeof r=="function"&&(Ef(t,n,r,a),d=t.memoizedState),(u=Pl||Tb(t,n,u,a,f,d,s)||e!==null&&e.dependencies!==null&&Bc(e.dependencies))?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,d,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,d,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=d),o.props=a,o.state=d,o.context=s,a=u):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,xi(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=Po(t,e.child,null,l),t.child=Po(t,null,n,l)):Rt(e,t,n,l),t.memoizedState=o.state,e=t.child):e=bl(e,t,l),e}function Bb(e,t,n,a){return Vo(),t.flags|=256,Rt(e,t,n,a),t.child}var vm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ym(e){return{baseLanes:e,cachePool:hy()}}function Sm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=In),e}function r0(e,t,n){var a=t.pendingProps,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(Qt.current&2)!==0),i&&(l=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(be){if(l?$l(t):Wl(),(e=Qe)?(e=iS(e,ra),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:lo!==null?{id:Xa,overflow:Ia}:null,retryLane:536870912,hydrationErrors:null},n=dy(e),n.return=t,t.child=n,Pt=t,Qe=null)):e=null,e===null)throw oo(t);return Xp(e)?t.lanes=32:t.lanes=536870912,null}return o=a.children,a=a.fallback,l?(Wl(),l=t.mode,o=fd({mode:"hidden",children:o},l),a=Do(a,l,n,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=ym(n),a.childLanes=Sm(e,i,n),t.memoizedState=vm,cs(null,a)):($l(t),Ap(t,o))}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(s!==null)return Px(e,t,o,i,a,s,r,n)}return l?(Wl(),l=a.fallback,o=t.mode,r=e.child,s=r.sibling,a=dl(r,{mode:"hidden",children:a.children}),a.subtreeFlags=r.subtreeFlags&1206910976,s!==null?l=dl(s,l):(l=Do(l,o,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,cs(null,a),a=t.child,l=e.child.memoizedState,l===null?l=ym(n):(o=l.cachePool,o!==null?(r=Nt._currentValue,o=o.parent!==r?{parent:r,pool:r}:o):o=hy(),l={baseLanes:l.baseLanes|n,cachePool:o}),a.memoizedState=l,a.childLanes=Sm(e,i,n),t.memoizedState=vm,cs(e.child,a)):($l(t),n=e.child,e=n.sibling,n=dl(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function Ap(e,t){return t=fd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function fd(e,t){return e=An(22,e,null,t),e.lanes=0,e}function Yu(e,t,n){return Po(t,e.child,null,n),e=Ap(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Px(e,t,n,a,l,o,i,r){if(n)return t.flags&256?($l(t),t.flags&=-257,Yu(e,t,r)):t.memoizedState!==null?(Wl(),t.child=e.child,t.flags|=128,null):(Wl(),o=l.fallback,i=t.mode,l=fd({mode:"visible",children:l.children},i),o=Do(o,i,r,null),o.flags|=2,l.return=t,o.return=t,l.sibling=o,t.child=l,Po(t,e.child,null,r),l=t.child,l.memoizedState=ym(r),l.childLanes=Sm(e,a,r),t.memoizedState=vm,cs(null,l));if($l(t),Xp(o)){if(a=o.nextSibling&&o.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(l=Error(z(419)),l.stack="",l.digest=a,Ss({value:l,source:null,stack:null})),Yu(e,t,r)}if(Mt||Lo(e,t,r,!1),a=(r&e.childLanes)!==0,Mt||a){if(io.current!==null)return Yu(e,t,r);if(a=Ie,a!==null&&(l=Vv(a,r),l!==0&&l!==i.retryLane))throw i.retryLane=l,Fo(e,l),On(a,e,l),Rp;return jm(o)||Kc(),Yu(e,t,r)}return jm(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,Qe=sa(o.nextSibling),Pt=t,be=!0,Yl=null,ra=!1,e!==null&&my(t,e),t=Ap(t,l.children),t.flags|=134221824,t)}function zb(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),cc(e.return,t,n)}function Hb(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Vc(n)===null&&(t=e),e=e.sibling}return t}function Qu(e,t,n,a,l,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=l,i.treeForkCount=o)}function Nf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Cm(e,t,n){var a=t.pendingProps,l=a.revealOrder,o=a.tail;a=a.children;var i=Qt.current;if(t.flags&128)return xs(t,i),null;var r=(i&2)!==0;if(r?(i=i&1|2,t.flags|=128):i&=1,xs(t,i),l==="backwards"&&e!==null?(Nf(e),Rt(e,t,a,n),Nf(e)):Rt(e,t,a,n),a=be?ys:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zb(e,n,t);else if(e.tag===19)zb(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=Hb(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,Nf(t)),Qu(t,!0,l,null,o,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Vc(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Qu(t,!0,n,null,o,a);break;case"together":Qu(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Hb(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Qu(t,!1,l,n,o,a)}return t.child}function Vb(e,t,n){var a=t.pendingProps;return Il(t,t.type,a.value),Rt(e,t,a.children,n),t.child}function bl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),so|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Lo(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=dl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=dl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Op(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Bc(e)))}function Gx(e,t,n){switch(t.tag){case 3:Ec(t,t.stateNode.containerInfo),Il(t,Nt,e.memoizedState.cache),Vo();break;case 27:case 5:Kf(t);break;case 4:Ec(t,t.stateNode.containerInfo);break;case 10:Il(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,dm(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return $l(t),t.flags|=128,null;a=Lo(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?r0(e,t,n):($l(t),e=bl(e,t,n),e!==null?e.sibling:null)}$l(t);break;case 19:if(t.flags&128)return Cm(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Lo(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return Cm(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),xs(t,Qt.current),a)break;return null;case 22:return t.lanes=0,i0(e,t,n,t.pendingProps);case 24:Il(t,Nt,e.memoizedState.cache)}return bl(e,t,n)}function s0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Mt=!0;else{if(!Op(e,n)&&(t.flags&128)===0)return Mt=!1,Gx(e,t,n);Mt=(e.flags&131072)!==0}else Mt=!1,be&&(t.flags&1048576)!==0&&fy(t,ys,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Mo(t.elementType),t.type=e,typeof e=="function")up(e)?(a=qo(e,a),t.tag=1,t=Db(null,t,e,a,n)):(t.tag=0,t=bm(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===Qm){t.tag=11,t=Mb(null,t,e,a,n);break e}else if(l===Zm){t.tag=14,t=kb(null,t,e,a,n);break e}else if(l===Ga){t.tag=10,t.type=e,t=Vb(null,t,n);break e}}throw t=Jf(e)||e,Error(z(306,t,""))}}return t;case 0:return bm(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=qo(a,t.pendingProps),Db(e,t,a,l,n);case 3:e:{if(Ec(t,t.stateNode.containerInfo),e===null)throw Error(z(387));a=t.pendingProps;var o=t.memoizedState;l=o.element,sm(e,t),ss(t,a,null,n);var i=t.memoizedState;if(a=i.cache,Il(t,Nt,a),a!==o.cache&&im(t,[Nt],n,!0),rs(),a=i.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Bb(e,t,a,n);break e}else if(a!==l){l=ia(Error(z(424)),t),Ss(l),t=Bb(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Qe=sa(e.firstChild),Pt=t,be=!0,Yl=null,ra=!0,n=vy(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Vo(),a===l){t=bl(e,t,n);break e}Rt(e,t,a,n)}t=t.child}return t;case 26:return xi(e,t),e===null?(n=uv(t.type,null,t.pendingProps,null))?t.memoizedState=n:be||(t.stateNode=Z0(t.type,t.pendingProps,Kl.current,t)):t.memoizedState=uv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Kf(t),e===null&&be&&(a=t.stateNode=rS(t.type,t.pendingProps,Kl.current),Pt=t,ra=!0,l=Qe,co(t.type)?(Jm=l,Qe=sa(a.firstChild)):Qe=l),Rt(e,t,t.pendingProps.children,n),xi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&be&&((l=a=Qe)&&(a=Bw(a,t.type,t.pendingProps,ra),a!==null?(t.stateNode=a,Pt=t,Qe=sa(a.firstChild),ra=!1,l=!0):l=!1),l||oo(t)),Kf(t),l=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,qm(l,o)?a=null:i!==null&&qm(l,i)&&(t.flags|=32),t.memoizedState!==null&&(l=vp(e,t,Ax,null,null,n),ar._currentValue=l),xi(e,t),Rt(e,t,a,n),t.child;case 6:return e===null&&be&&((e=n=Qe)&&(n=zw(n,t.pendingProps,ra),n!==null?(t.stateNode=n,Pt=t,Qe=null,e=!0):e=!1),e||oo(t)),null;case 13:return r0(e,t,n);case 4:return Ec(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Po(t,null,a,n):Rt(e,t,a,n),t.child;case 11:return Mb(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,xi(e,t),Rt(e,t,a,n),t.child;case 8:return Rt(e,t,t.pendingProps.children,n),t.child;case 12:return Rt(e,t,t.pendingProps.children,n),t.child;case 10:return Vb(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,_o(t),l=Kt(l),a=a(l),t.flags|=1,Rt(e,t,a,n),t.child;case 14:return kb(e,t,t.type,t.pendingProps,n);case 15:return o0(e,t,t.type,t.pendingProps,n);case 19:return Cm(e,t,n);case 31:return Ux(e,t,n);case 22:return i0(e,t,n,t.pendingProps);case 24:return _o(t),a=Kt(Nt),e===null?(l=fp(),l===null&&(l=Ie,o=dp(),l.pooledCache=o,o.refCount++,o!==null&&(l.pooledCacheLanes|=n),l=o),t.memoizedState={parent:a,cache:l},pp(t),Il(t,Nt,l)):((e.lanes&n)!==0&&(sm(e,t),ss(t,null,null,n),rs()),l=e.memoizedState,o=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Il(t,Nt,a)):(a=o.cache,Il(t,Nt,a),a!==l.cache&&im(t,[Nt],n,!0))),Rt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:be&&id(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:xi(e,t),Rt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function sl(e){e.flags|=4}function Mf(e,t,n,a,l){var o;if((o=(e.mode&32)!==0)&&(o=n===null?fv(t,a):fv(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(L0())e.flags|=8192;else throw zo=zc,mp}else e.flags&=-16777217}function Lb(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!dS(t))if(L0())e.flags|=8192;else throw zo=zc,mp}function Zu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Bv():536870912,e.lanes|=t,Zi|=t)}function Fr(e,t){if(!be)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ye(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function qx(e,t,n){var a=t.pendingProps;switch(cp(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(t),null;case 1:return Ye(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),fl(Nt),Fi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Si(t)?sl(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xf())),Ye(t),null;case 26:var l=t.type,o=t.memoizedState;return e===null?(sl(t),o!==null?(Ye(t),Lb(t,o)):(Ye(t),Mf(t,l,null,a,n))):o?o!==e.memoizedState?(sl(t),Ye(t),Lb(t,o)):(Ye(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&sl(t),Ye(t),Mf(t,l,e,a,n)),null;case 27:if(Nc(t),n=Kl.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&sl(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Ye(t),t.subtreeFlags&=-33554433,null}e=ja.current,Si(t)?cb(t,e):(e=rS(l,a,n),t.stateNode=e,sl(t))}return Ye(t),t.subtreeFlags&=-33554433,null;case 5:if(Nc(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&sl(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Ye(t),t.subtreeFlags&=-33554433,null}if(o=ja.current,Si(t))cb(t,o);else{var i=Ns(Kl.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?i.createElement(l,{is:a.is}):i.createElement(l)}}o[Ft]=t,o[Bn]=a;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(Zt(o,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&sl(t)}}return Ye(t),t.subtreeFlags&=-33554433,Mf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&sl(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(z(166));if(e=Kl.current,Si(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Pt,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Ft]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Y0(e.nodeValue,n)),e||oo(t,!0)}else e=Ns(e).createTextNode(a),e[Ft]=t,t.stateNode=e}return Ye(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Si(t),n!==null){if(e===null){if(!a)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[Ft]=t}else Vo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ye(t),e=!1}else n=xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(qn(t),t):(qn(t),null);if((t.flags&128)!==0)throw Error(z(558))}return Ye(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Si(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(z(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(z(317));l[Ft]=t}else Vo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ye(t),l=!1}else l=xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(qn(t),t):(qn(t),null)}return qn(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Zu(t,t.updateQueue),Ye(t),null);case 4:return Fi(),e===null&&Pp(t.stateNode.containerInfo),t.flags|=67108864,Ye(t),null;case 10:return fl(t.type),Ye(t),null;case 19:if(gp(t),a=t.memoizedState,a===null)return Ye(t),null;if(l=(t.flags&128)!==0,o=a.rendering,o===null)if(l)Fr(a,!1);else{if(gt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Vc(e),o!==null){for(t.flags|=128,Fr(a,!1),e=o.updateQueue,t.updateQueue=e,Zu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)cy(n,e),n=n.sibling;return xs(t,Qt.current&1|2),be&&ul(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&jn()>Jc&&(t.flags|=128,l=!0,Fr(a,!1),t.lanes=4194304)}else{if(!l)if(e=Vc(o),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Zu(t,e),Fr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!o.alternate&&!be)return Ye(t),null}else 2*jn()-a.renderingStartTime>Jc&&n!==536870912&&(t.flags|=128,l=!0,Fr(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=jn(),e.sibling=null,o=Qt.current,o=l?o&1|2:o&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||be?xs(t,o):(n=o,Ze($t,t),Ze(Qt,n),on===null&&(on=t)),be&&ul(t,a.treeForkCount),e}return Ye(t),null;case 22:case 23:return qn(t),hp(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ye(t),t.subtreeFlags&6&&(t.flags|=8192)):Ye(t),n=t.updateQueue,n!==null&&Zu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Yt(Bo),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),fl(Nt),Ye(t),null;case 25:return null;case 30:return t.flags|=33554432,Ye(t),null}throw Error(z(156,t.tag))}function Xx(e,t){switch(cp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return fl(Nt),Fi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Nc(t),null;case 31:if(t.memoizedState!==null){if(qn(t),t.alternate===null)throw Error(z(340));Vo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(qn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));Vo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return gp(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fi(),null;case 10:return fl(t.type),null;case 22:case 23:return qn(t),hp(),e!==null&&Yt(Bo),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return fl(Nt),null;case 25:return null;default:return null}}function u0(e,t){switch(cp(t),t.tag){case 3:fl(Nt),Fi();break;case 26:case 27:case 5:Nc(t);break;case 4:Fi();break;case 31:t.memoizedState!==null&&qn(t);break;case 13:qn(t);break;case 19:gp(t);break;case 10:fl(t.type);break;case 22:case 23:qn(t),hp(),e!==null&&Yt(Bo);break;case 24:fl(Nt)}}function Us(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var o=n.create,i=n.inst;a=o(),i.destroy=a}n=n.next}while(n!==l)}}catch(r){Pe(t,t.return,r)}}function ro(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var o=l.next;a=o;do{if((a.tag&e)===e){var i=a.inst,r=i.destroy;if(r!==void 0){i.destroy=void 0,l=t;var s=n,c=r;try{c()}catch(u){Pe(l,s,u)}}}a=a.next}while(a!==o)}}catch(u){Pe(t,t.return,u)}}function c0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Sy(t,n)}catch(a){Pe(e,e.return,a)}}}function d0(e,t,n){n.props=qo(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Pe(e,t,a)}}function Ua(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,o=pl(e.memoizedProps,l);(l.ref===null||l.ref.name!==o)&&(l.ref=tS(o)),a=l.ref;break;case 7:if(e.stateNode===null){var i=new Qn(e);Dn(e.child,!1,Ow,i,void 0,void 0),e.stateNode=i}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(r){Pe(e,t,r)}}function Jt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){Pe(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){Pe(e,t,l)}else n.current=null}function Gc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)oS(e.stateNode,t[n])}function _b(e){for(var t=e.return;t!==null&&(Bp(t)&&oS(e.stateNode,t.stateNode),!Dp(t));)t=t.return}function ds(e){for(var t=e.return;t!==null&&(Bp(t)&&Dw(e.stateNode,t.stateNode),!Dp(t));)t=t.return}function Dp(e){return e.tag===5||e.tag===3||e.tag===27}function Bp(e){return e&&e.tag===7&&e.stateNode!==null}function xm(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){Pe(e,e.return,l)}}function kf(e,t,n){try{var a=e.stateNode;mw(a,e.type,n,t),a[Bn]=t}catch(l){Pe(e,e.return,l)}}function f0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&co(e.type)||e.tag===4}function Rf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||f0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&co(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wm(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=qa)),Gc(e,a),Ae=!0;else if(l!==4&&(l===27&&(Gc(e,a),a=null,co(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(wm(e,t,n,a),e=e.sibling;e!==null;)wm(e,t,n,a),e=e.sibling}function qc(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),Gc(e,a),Ae=!0;else if(l!==4&&(l===27&&(Gc(e,a),a=null,co(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(qc(e,t,n,a),e=e.sibling;e!==null;)qc(e,t,n,a),e=e.sibling}function m0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Zt(t,a,n),t[Ft]=e,t[Bn]=n}catch(o){Pe(e,e.return,o)}}var Xc=!1,Xn=null;function Ub(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Xc=!0)}var Pa=null;function Pb(){var e=Pa;return Pa=null,e}var Rn=0;function ur(e,t,n,a,l){return Rn=0,p0(e.child,t,n,a,l)}function p0(e,t,n,a,l){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(a!==null){var r=Xm(i);a.push(r),r.view&&(o=!0)}else o||Xm(i).view&&(o=!0);Xc=!0,$0(i,Rn===0?t:t+"_"+Rn,n),Rn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||p0(e.child,t,n,a,l)&&(o=!0));e=e.sibling}return o}function Fa(e,t){for(;e!==null;)e.tag===5?W0(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Fa(e.child,t)),e=e.sibling}function hc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(hc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=Sl(t.default,t.share),t!=="none"&&(ur(e,n,t,null,!1)||Fa(e.child,!1))}e=e.sibling}}function Tm(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=pl(a,n),o=Sl(a.default,n.paired?a.share:a.enter);o!=="none"?ur(e,l,o,null,!1)?(hc(e),n.paired||t||$i(e,a.onEnter)):Fa(e.child,!1):hc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Tm(e,t),e=e.sibling;else hc(e)}function Em(e){if(Xn!==null&&Xn.size!==0){var t=Xn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var o=Sl(n.default,n.share);if(o!=="none"&&(ur(e,a,o,null,!1)?(o=e.stateNode,l.paired=o,o.paired=l,$i(e,n.onShare)):Fa(e.child,!1)),t.delete(a),t.size===0)break}}}Em(e)}e=e.sibling}}}function Nm(e){if(e.tag===30){var t=e.memoizedProps,n=pl(t,e.stateNode),a=Xn!==null?Xn.get(n):void 0,l=Sl(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(ur(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,Xn.delete(n),$i(e,t.onShare)):$i(e,t.onExit):Fa(e.child,!1)),Xn!==null&&Em(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Nm(e),e=e.sibling;else Xn!==null&&Em(e)}function h0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=pl(t,e.stateNode);t=Sl(t.default,t.update),e.flags&=-5,t!=="none"&&ur(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&h0(e);e=e.sibling}}function Mm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Fa(e.child,!1))}Mm(e)}e=e.sibling}}function gc(e){if(e.tag===30)e.stateNode.paired=null,Fa(e.child,!1),Mm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gc(e),e=e.sibling;else Mm(e)}function g0(e){for(e=e.child;e!==null;)e.tag===30?Fa(e.child,!1):(e.subtreeFlags&33554432)!==0&&g0(e),e=e.sibling}function zp(e,t,n,a,l,o,i){for(var r=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&Rn<o.length){var c=o[Rn],u=Xm(s);(c.view||u.view)&&(r=!0);var p;if(p=(e.flags&4)===0)if(u.clip)p=!0;else{p=c.rect;var f=u.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&$0(s,Rn===0?n:n+"_"+Rn,l),r&&(e.flags&4)!==0||(Pa===null&&(Pa=[]),Pa.push(s,Rn===0?a:a+"_"+Rn,t.memoizedProps)),Rn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:zp(e,t.child,n,a,l,o,i)&&(r=!0));t=t.sibling}return r}function b0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=pl(n,a),o=Sl(n.default,n.update);if(t){a=a.clones;var i=a===null?null:a.map(yw)}else i=e.memoizedState,e.memoizedState=null;a=e;var r=e.child;Rn=0,l=zp(a,r,l,l,o,i,!1),(e.flags&4)!==0&&l&&(t||$i(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&b0(e,t);e=e.sibling}}var Lt=!1,He=!1,Va=!1,Af=!1,Gb=typeof WeakSet=="function"?WeakSet:Set,_t=null,La=!1,ts=!1,Ic=!1,km=!1;function Ix(e,t,n){if(e=e.containerInfo,Pm=lr,e=ny(e),ip(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var o=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var r=0,s=-1,c=-1,u=0,p=0,f=e,d=null;t:for(;;){for(var g;f!==a||o!==0&&f.nodeType!==3||(s=r+o),f!==i||l!==0&&f.nodeType!==3||(c=r+l),f.nodeType===3&&(r+=f.nodeValue.length),(g=f.firstChild)!==null;)d=f,f=g;for(;;){if(f===e)break t;if(d===a&&++u===o&&(s=r),d===i&&++p===l&&(c=r),(g=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=g}a=s===-1||c===-1?null:{start:s,end:c}}else a=null}a=a||{start:0,end:0}}else a=null;for(Gm={focusedElem:e,selectionRange:a},lr=!1,n=(n&335544064)===n,_t=t,t=n?9270:1024;_t!==null;){if(e=_t,n&&(a=e.deletions,a!==null))for(o=0;o<a.length;o++)n&&Nm(a[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ub(e),$u(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Nm(a),$u(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Ub(e),$u(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,_t=a):(n&&h0(e),$u(n))}}Xn=null}function $u(e){for(;_t!==null;){var t=_t,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var o=t.stateNode;try{var i=qo(t.type,l);n=o.getSnapshotBeforeUpdate(i,a),o.__reactInternalSnapshotBeforeUpdate=n}catch(r){Pe(t,t.return,r)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Im(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Im(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=pl(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=Sl(l.default,l.update),l!=="none"&&ur(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(z(163))}if(a=t.sibling,a!==null){a.return=t.return,_t=a;break}_t=t.return}}function v0(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:_a(e,n),a&4&&Us(5,n);break;case 1:if(_a(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Pe(n,n.return,i)}else{var l=qo(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Pe(n,n.return,i)}}a&64&&c0(n),a&512&&Ua(n,n.return);break;case 3:if(_a(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Sy(e,t)}catch(i){Pe(n,n.return,i)}}break;case 27:t===null&&a&4&&m0(n);case 26:case 5:_a(e,n),t===null&&a&4&&xm(n),a&512&&Ua(n,n.return);break;case 12:_a(e,n);break;case 31:_a(e,n),a&4&&x0(e,n);break;case 13:_a(e,n),a&4&&w0(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=nw.bind(null,n),Hw(e,n))));break;case 22:if(a=n.memoizedState!==null||Lt,!a){var o=t!==null&&t.memoizedState!==null||He;t=Lt,l=He,Lt=a,(He=o)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Sa(e,n,a)):_a(e,n),Lt=t,He=l}break;case 30:_a(e,n),a&512&&Ua(n,n.return);break;case 7:a&512&&Ua(n,n.return);default:_a(e,n)}}function Rm(e,t){for(e=e.child;e!==null;)y0(e,t),e=e.sibling}function y0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;l.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Pe(e,e.return,s)}Am(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ae=!0}catch(s){Pe(e,e.return,s)}break;case 18:try{var r=e.stateNode;t?av(r,!0):av(e.stateNode,!1)}catch(s){Pe(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Rm(e,t);break;default:Rm(e,t)}}function Am(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:y0(n,a);break e;case 22:n.memoizedState===null&&Am(n,a);break e;default:Am(n,a)}}e=e.sibling}}function S0(e){var t=e.alternate;t!==null&&(e.alternate=null,S0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ed(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var lt=null,Mn=!1;function ya(e,t,n){for(n=n.child;n!==null;)C0(e,t,n),n=n.sibling}function C0(e,t,n){if(Jn&&typeof Jn.onCommitFiberUnmount=="function")try{Jn.onCommitFiberUnmount(Ds,n)}catch{}switch(n.tag){case 26:He||Jt(n,t),ya(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!He&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:He||Jt(n,t),ds(n);var a=lt,l=Mn;co(n.type)&&(lt=n.stateNode,Mn=!1),ya(e,t,n),sS(n.stateNode,n.type,n.memoizedProps),lt=a,Mn=l;break;case 5:He||Jt(n,t),ds(n);case 6:if(n.tag===6&&ds(n),a=lt,l=Mn,lt=null,ya(e,t,n),lt=a,Mn=l,lt!==null)if(Mn)try{(lt.nodeType===9?lt.body:lt.nodeName==="HTML"?lt.ownerDocument.body:lt).removeChild(n.stateNode),Ae=!0}catch(o){Pe(n,t,o)}else try{lt.removeChild(n.stateNode),Ae=!0}catch(o){Pe(n,t,o)}break;case 18:lt!==null&&(Mn?(e=lt,nv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),or(e)):nv(lt,n.stateNode));break;case 4:a=lt,l=Mn,lt=n.stateNode.containerInfo,Mn=!0,ya(e,t,n),lt=a,Mn=l;break;case 0:case 11:case 14:case 15:ro(2,n,t),He||ro(4,n,t),ya(e,t,n);break;case 1:He||(Jt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&d0(n,t,a)),ya(e,t,n);break;case 21:ya(e,t,n);break;case 22:He=(a=He)||n.memoizedState!==null,ya(e,t,n),He=a;break;case 30:Jt(n,t),ya(e,t,n);break;case 7:He||Jt(n,t),ya(e,t,n);break;default:ya(e,t,n)}}function x0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{or(e)}catch(n){Pe(t,t.return,n)}}}function w0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{or(e)}catch(n){Pe(t,t.return,n)}}function jx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Gb),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Gb),t;default:throw Error(z(435,e.tag))}}function Wu(e,t){var n=jx(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=aw.bind(null,e,a);a.then(l,l)}})}function gn(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var o=a[l],i=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if(co(s.type)){lt=s.stateNode,Mn=!1;break e}break;case 5:lt=s.stateNode,Mn=!1;break e;case 3:case 4:lt=s.stateNode.containerInfo,Mn=!0;break e}s=s.return}if(lt===null)throw Error(z(160));C0(i,r,o),lt=null,Mn=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)T0(t,e,n),t=t.sibling}var Ca=null;function T0(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var o=0;o<a.length;o++){var i=a[o];i.ref.impl=i.nextImpl}gn(t,e,n),bn(e),l&4&&(ro(3,e,e.return),Us(3,e),ro(5,e,e.return));break;case 1:gn(t,e,n),bn(e),l&512&&(He||a===null||Jt(a,a.return)),l&64&&Lt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Ca,gn(t,e,n),bn(e),l&512&&(He||a===null||Jt(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(Lt)e.stateNode=Z0(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=o.ownerDocument||o;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[Hs]||a[Ft]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),Zt(a,t,n),a[Ft]=e,Ut(a),t=a;break e;case"link":if(o=dv("link","href",l).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}a=l.createElement(t),Zt(a,t,n),l.head.appendChild(a);break;case"meta":if(o=dv("meta","content",l).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}a=l.createElement(t),Zt(a,t,n),l.head.appendChild(a);break;default:throw Error(z(468,t))}a[Ft]=e,Ut(a),t=a}e.stateNode=t}else Lt||Fm(o,e.type,e.stateNode);else e.stateNode=cv(o,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||He||t.parentNode.removeChild(t)):l.count--,n===null?Lt||Fm(o,e.type,e.stateNode):cv(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&kf(e,e.memoizedProps,a.memoizedProps);break;case 27:gn(t,e,n),bn(e),l&512&&(He||a===null||Jt(a,a.return)),a!==null&&l&4&&kf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(o=Va,Va=!1,gn(t,e,n),Va=o,bn(e),l&512&&(He||a===null||Jt(a,a.return)),e.flags&32){t=e.stateNode;try{Yi(t,""),Ae=!0}catch(u){Pe(e,e.return,u)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,kf(e,t,a!==null?a.memoizedProps:t)),l&1024&&(Af=!0);break;case 6:if(gn(t,e,n),bn(e),l&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Ae=!0}catch(u){Pe(e,e.return,u)}}break;case 3:if(Ae=!1,Sc=null,o=Ca,Ca=Ms(t.containerInfo),gn(t,e,n),Ca=o,bn(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{or(t.containerInfo)}catch(u){Pe(e,e.return,u)}Af&&(Af=!1,E0(e)),Ae=!1;break;case 4:l=Va,Va=Lt,a=Fg(),o=Ca,Ca=Ms(e.stateNode.containerInfo),gn(t,e,n),bn(e),Ca=o,Ae&&ts&&(Ic=!0),Ae=a,Va=l;break;case 12:gn(t,e,n),bn(e);break;case 31:gn(t,e,n),bn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Wu(e,t)));break;case 13:gn(t,e,n),bn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(md=jn()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Wu(e,t)));break;case 22:o=e.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var r=Lt,s=He,c=Va;Lt=r||o,Va=c||o,He=s||i,gn(t,e,n),He=s,Va=c,Lt=r,bn(e),l&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||a===null||i||Lt||He||(t=i||He,n=Lt,a=He,Lt=o||Lt,He=t,_l(e,2),Lt=n,He=a),!o&&Va||Rm(e,o)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Wu(e,n))));break;case 19:gn(t,e,n),bn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Wu(e,t)));break;case 30:l&512&&(He||a===null||Jt(a,a.return)),l=Fg(),o=ts,i=(n&335544064)===n,r=e.memoizedProps,ts=i&&Sl(r.default,r.update)!=="none",gn(t,e,n),bn(e),i&&a!==null&&Ae&&(e.flags|=4),ts=o,Ae=l;break;case 21:break;case 7:l&512&&(He||a===null||Jt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:gn(t,e,n),bn(e)}}function bn(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(f0(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(Bp(l)){var o=l.stateNode;a===null?a=[o]:a.push(o)}if(Dp(l))break;l=l.return}var i=a;if(n==null)throw Error(z(160));switch(n.tag){case 27:var r=n.stateNode,s=Rf(e);qc(e,s,r,i);break;case 5:var c=n.stateNode;n.flags&32&&(Yi(c,""),n.flags&=-33);var u=Rf(e);qc(e,u,c,i);break;case 3:case 4:var p=n.stateNode.containerInfo,f=Rf(e);wm(e,f,p,i);break;default:throw Error(z(161))}}catch(d){Pe(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function E0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;E0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,lr=!0,t.reset(),lr=!1),e=e.sibling}}function Ci(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)N0(t,e),t=t.sibling;else b0(t,!1)}function N0(e,t){var n=e.alternate;if(n===null)Tm(e,!1);else switch(e.tag){case 3:if(km=La=!1,Pb(),Ci(t,e),!La&&!Ic){if(e=Pa,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];W0(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),km=!0}Pa=null;break;case 5:Ci(t,e);break;case 4:a=La,La=!1,Ci(t,e),La&&(Ic=!0),La=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Tm(e,!1):Ci(t,e));break;case 30:a=La,l=Pb(),La=!1,Ci(t,e),La&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=pl(o,i),i=pl(n.memoizedProps,i);var r=Sl(o.default,o.update);r==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,Rn=0,t=zp(e,n,t,i,r,o,!0),Rn!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?($i(e,e.memoizedProps.onUpdate),Pa=l):l!==null&&(l.push.apply(l,Pa),Pa=l),La=(e.flags&32)!==0?!0:a;break;default:Ci(t,e)}}function _a(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)v0(e,t.alternate,t),t=t.sibling}function _l(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:ro(4,n,n.return),_l(n,a);break;case 1:Jt(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&d0(n,n.return,l),_l(n,a);break;case 27:(a&2)!==0&&sS(n.stateNode,n.type,n.memoizedProps);case 5:Jt(n,n.return),n.tag!==5&&n.tag!==27||ds(n),_l(n,a);break;case 6:ds(n);break;case 26:Jt(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||He||l.parentNode.removeChild(l),_l(n,a);break;case 22:n.memoizedState===null&&_l(n,a);break;case 30:Jt(n,n.return),_l(n,a);break;case 7:Jt(n,n.return);default:_l(n,a)}e=e.sibling}}function Sa(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,o=t,i=o.flags,r=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:Sa(l,o,n),Us(4,o);break;case 1:if(Sa(l,o,n),a=o,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(u){Pe(a,a.return,u)}if(a=o,l=a.updateQueue,l!==null){var s=a.stateNode;try{var c=l.shared.hiddenCallbacks;if(c!==null)for(l.shared.hiddenCallbacks=null,l=0;l<c.length;l++)yy(c[l],s)}catch(u){Pe(a,a.return,u)}}r&&i&64&&c0(o),Ua(o,o.return);break;case 27:(n&2)!==0&&m0(o);case 5:o.tag!==5&&o.tag!==27||_b(o),Sa(l,o,n),r&&a===null&&i&4&&xm(o),Ua(o,o.return);break;case 6:_b(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||Lt||Fm(Ms(s.ownerDocument),o.type,s),Sa(l,o,n),r&&a===null&&i&4&&xm(o),Ua(o,o.return);break;case 12:Sa(l,o,n);break;case 31:Sa(l,o,n),r&&i&4&&x0(l,o);break;case 13:Sa(l,o,n),r&&i&4&&w0(l,o);break;case 22:o.memoizedState===null&&Sa(l,o,n),Ua(o,o.return);break;case 30:Sa(l,o,n),Ua(o,o.return);break;case 7:Ua(o,o.return);default:Sa(l,o,n)}t=t.sibling}}function Hp(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ls(n))}function Vp(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ls(e))}function ta(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)M0(e,t,n,a),t=t.sibling;else l&&g0(t)}function M0(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&gc(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:ta(e,t,n,a),o&2048&&Us(9,t);break;case 1:ta(e,t,n,a);break;case 3:ta(e,t,n,a),l&&km&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&Ls(o)));break;case 12:if(o&2048){ta(e,t,n,a),o=t.stateNode;try{var i=t.memoizedProps,r=i.id,s=i.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(c){Pe(t,t.return,c)}}else ta(e,t,n,a);break;case 31:ta(e,t,n,a);break;case 13:ta(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?(l&&r!==null&&r.memoizedState===null&&gc(r),i._visibility&2?ta(e,t,n,a):fs(e,t)):(l&&r!==null&&r.memoizedState!==null&&gc(t),i._visibility&2?ta(e,t,n,a):(i._visibility|=2,wi(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Hp(r,t);break;case 24:ta(e,t,n,a),o&2048&&Vp(t.alternate,t);break;case 30:l&&(o=t.alternate,o!==null&&(Fa(o.child,!0),Fa(t.child,!0))),ta(e,t,n,a);break;default:ta(e,t,n,a)}}function wi(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,r=n,s=a,c=i.flags;switch(i.tag){case 0:case 11:case 15:wi(o,i,r,s,l),Us(8,i);break;case 23:break;case 22:var u=i.stateNode;i.memoizedState!==null?u._visibility&2?wi(o,i,r,s,l):fs(o,i):(u._visibility|=2,wi(o,i,r,s,l)),l&&c&2048&&Hp(i.alternate,i);break;case 24:wi(o,i,r,s,l),l&&c&2048&&Vp(i.alternate,i);break;default:wi(o,i,r,s,l)}t=t.sibling}}function fs(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:fs(n,a),l&2048&&Hp(a.alternate,a);break;case 24:fs(n,a),l&2048&&Vp(a.alternate,a);break;default:fs(n,a)}t=t.sibling}}var ko=8192;function Eo(e,t,n){if(e.subtreeFlags&ko)for(e=e.child;e!==null;)k0(e,t,n),e=e.sibling}function k0(e,t,n){switch(e.tag){case 26:Eo(e,t,n),e.flags&ko&&(e.memoizedState!==null?Yw(n,Ca,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&mv(n,e)));break;case 5:Eo(e,t,n),e.flags&ko&&(e=e.stateNode,(t&335544128)===t&&mv(n,e));break;case 3:case 4:var a=Ca;Ca=Ms(e.stateNode.containerInfo),Eo(e,t,n),Ca=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=ko,ko=16777216,Eo(e,t,n),ko=a):Eo(e,t,n));break;case 30:if((e.flags&ko)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,Xn===null&&(Xn=new Map),Xn.set(a,l)}Eo(e,t,n);break;default:Eo(e,t,n)}}function R0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Kr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];_t=a,O0(a,e)}R0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)A0(e),e=e.sibling}function A0(e){switch(e.tag){case 0:case 11:case 15:Kr(e),e.flags&2048&&ro(9,e,e.return);break;case 3:Kr(e);break;case 12:Kr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,bc(e)):Kr(e);break;default:Kr(e)}}function bc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];_t=a,O0(a,e)}R0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ro(8,t,t.return),bc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,bc(t));break;default:bc(t)}e=e.sibling}}function O0(e,t){for(;_t!==null;){var n=_t;switch(n.tag){case 0:case 11:case 15:ro(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ls(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,_t=a;else e:for(n=e;_t!==null;){a=_t;var l=a.sibling,o=a.return;if(S0(a),a===n){_t=null;break e}if(l!==null){l.return=o,_t=l;break e}_t=o}}}var Jx={getCacheForType:function(e){var t=Kt(Nt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Kt(Nt).controller.signal}},Fx=typeof WeakMap=="function"?WeakMap:Map,Oe=0,Ie=null,Te=null,Ne=0,_e=0,Pn=null,jl=!1,cr=!1,Lp=!1,vl=0,gt=0,so=0,Ho=0,jc=0,In=0,Zi=0,ms=null,kn=null,Om=!1,md=0,D0=0,Jc=1/0,Fc=null,eo=null,ct=0,wa=null,Xo=null,Ja=0,Dm=0,Bm=null,B0=null,Ii=null,ji=null,Ji=null,ps=0,vc=null;function Kn(){return(Oe&2)!==0&&Ne!==0?Ne&-Ne:oe.T!==null?Up():Lv()}function z0(){if(In===0)if((Ne&536870912)===0||be){var e=Pu;Pu<<=1,(Pu&3932160)===0&&(Pu=262144),In=e}else In=536870912;return e=$t.current,e!==null&&(e.flags|=32),In}function $i(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=tS(pl(e.memoizedProps,n))),ji===null&&(ji=[]),ji.push(t.bind(null,a))}}function On(e,t,n){(e===Ie&&(_e===2||_e===9)||e.cancelPendingCommit!==null)&&(Wi(e,0),Jl(e,Ne,In,!1)),zs(e,n),((Oe&2)===0||e!==Ie)&&(e===Ie&&((Oe&2)===0&&(Ho|=n),gt===4&&Jl(e,Ne,In,!1)),Ya(e))}function H0(e,t,n){if((Oe&6)!==0)throw Error(z(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Bs(e,t),l=a?Qx(e,t):Of(e,t,!0),o=a;do{if(l===0){cr&&!a&&Jl(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!Kx(n)){l=Of(e,t,!1),o=!1;continue}if(l===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var r=e;l=ms;var s=r.current.memoizedState.isDehydrated;if(s&&(Wi(r,i).flags|=256),i=Of(r,i,!1),i!==2&&i!==6){if(Lp&&!s){r.errorRecoveryDisabledLanes|=o,Ho|=o,l=4;break e}o=kn,kn=l,o!==null&&(kn===null?kn=o:kn.push.apply(kn,o))}l=i}if(o=!1,l!==2)continue}}if(l===1){Wi(e,0),Jl(e,t,0,!0);break}e:{switch(a=e,o=l,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Jl(a,t,In,!jl);break e;case 2:kn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(l=md+300-jn(),10<l)){if(Jl(a,t,In,!jl),Wc(a,0,!0)!==0)break e;Ja=t,a.timeoutHandle=Gp(qb.bind(null,a,n,kn,Fc,Om,t,In,Ho,Zi,jl,o,"Throttled",-0,0),l);break e}qb(a,n,kn,Fc,Om,t,In,Ho,Zi,jl,o,null,-0,0)}}break}while(!0);Ya(e)}function qb(e,t,n,a,l,o,i,r,s,c,u,p,f,d){e.timeoutHandle=-1;var g=t.subtreeFlags,w=(o&335544064)===o;if(p=null,(w||g&8192||(g&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qa},Xn=null,k0(t,o,p),w&&(g=p,w=e.containerInfo,w=(w.nodeType===9?w:w.ownerDocument).__reactViewTransition,w!=null&&(g.count++,g.waitingForViewTransition=!0,g=ks.bind(g),w.finished.then(g,g))),g=(o&62914560)===o?md-jn():(o&4194048)===o?D0-jn():0,g=Qw(p,g),g!==null)){Ja=o,e.cancelPendingCommit=g(Ib.bind(null,e,t,o,n,a,l,i,r,s,c,u,p,null,f,d)),Jl(e,o,i,!c);return}Ib(e,t,o,n,a,l,i,r,s,c,u,p)}function Kx(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],o=l.getSnapshot;l=l.value;try{if(!Yn(o(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Jl(e,t,n,a){t=Dv(e,t),t&=~jc,t&=~Ho,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var o=31-Fn(l),i=1<<o;a[o]=-1,l&=~i}n!==0&&zv(e,n,t)}function pd(){return(Oe&6)===0?(Ps(0,!1),!1):!0}function _p(){if(Te!==null){if(_e===0)var e=Te.return;else e=Te,cl=Ko=null,Cp(e),Gi=null,Cs=0,e=Te;for(;e!==null;)u0(e.alternate,e),e=e.return;Te=null}}function Wi(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,gw(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ja=0,_p(),Ie=e,Te=n=dl(e.current,null),Ne=t,_e=0,Pn=null,jl=!1,cr=Bs(e,t),Lp=!1,Zi=In=jc=Ho=so=gt=0,kn=ms=null,Om=!1,vl=Dv(e,t),ld(),n}function V0(e,t){fe=null,oe.H=Uc,t===sr||t===rd?(t=hb(),_e=3):t===mp?(t=hb(),_e=4):_e=t===Rp?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Pn=t,Te===null&&(gt=1,Pc(e,ia(t,e.current)))}function L0(){var e=$t.current;return e===null?!0:(Ne&4194048)===Ne?on===null:(Ne&62914560)===Ne||(Ne&536870912)!==0?e===on:!1}function _0(){var e=oe.H;return oe.H=Uc,e===null?Uc:e}function U0(){var e=oe.A;return oe.A=Jx,e}function Kc(){gt=4,jl||(Ne&4194048)!==Ne&&$t.current!==null||(cr=!0),(so&134217727)===0&&(Ho&134217727)===0||Ie===null||Jl(Ie,Ne,In,!1)}function Of(e,t,n){var a=Oe;Oe|=2;var l=_0(),o=U0();(Ie!==e||Ne!==t)&&(Fc=null,Wi(e,t)),t=!1;var i=gt;e:do try{if(_e!==0&&Te!==null){var r=Te,s=Pn;switch(_e){case 8:_p(),i=6;break e;case 3:case 2:case 9:case 6:$t.current===null&&(t=!0);var c=_e;if(_e=0,Pn=null,Vi(e,r,s,c),n&&cr){i=0;break e}break;default:c=_e,_e=0,Pn=null,Vi(e,r,s,c)}}Yx(),i=gt;break}catch(u){V0(e,u)}while(!0);return t&&e.shellSuspendCounter++,cl=Ko=null,Oe=a,oe.H=l,oe.A=o,Te===null&&(Ie=null,Ne=0,ld()),i}function Yx(){for(;Te!==null;)P0(Te)}function Qx(e,t){var n=Oe;Oe|=2;var a=_0(),l=U0();Ie!==e||Ne!==t?(Fc=null,Jc=jn()+500,Wi(e,t)):cr=Bs(e,t);e:do try{if(_e!==0&&Te!==null){t=Te;var o=Pn;t:switch(_e){case 1:_e=0,Pn=null,Vi(e,t,o,1);break;case 2:case 9:if(pb(o)){_e=0,Pn=null,Xb(t);break}t=function(){_e!==2&&_e!==9||Ie!==e||(_e=7),Ya(e)},o.then(t,t);break e;case 3:_e=7;break e;case 4:_e=5;break e;case 7:pb(o)?(_e=0,Pn=null,Xb(t)):(_e=0,Pn=null,Vi(e,t,o,7));break;case 5:var i=null;switch(Te.tag){case 26:i=Te.memoizedState;case 5:case 27:var r=Te;if(i?dS(i):r.stateNode.complete){_e=0,Pn=null;var s=r.sibling;if(s!==null)Te=s;else{var c=r.return;c!==null?(Te=c,hd(c)):Te=null}break t}}_e=0,Pn=null,Vi(e,t,o,5);break;case 6:_e=0,Pn=null,Vi(e,t,o,6);break;case 8:_p(),gt=6;break e;default:throw Error(z(462))}}Zx();break}catch(u){V0(e,u)}while(!0);return cl=Ko=null,oe.H=a,oe.A=l,Oe=n,Te!==null?0:(Ie=null,Ne=0,ld(),gt)}function Zx(){for(;Te!==null&&!pC();)P0(Te)}function P0(e){var t=s0(e.alternate,e,vl);e.memoizedProps=e.pendingProps,t===null?hd(e):Te=t}function Xb(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Ob(n,t,t.pendingProps,t.type,void 0,Ne);break;case 11:t=Ob(n,t,t.pendingProps,t.type.render,t.ref,Ne);break;case 5:Cp(t);var a=t;a===Pt&&(be?(Dc(a),a.tag===5&&a.stateNode!=null&&(Qe=a.stateNode)):(Dc(a),be=!0));default:u0(n,t),t=Te=cy(t,vl),t=s0(n,t,vl)}e.memoizedProps=e.pendingProps,t===null?hd(e):Te=t}function Vi(e,t,n,a){cl=Ko=null,Cp(t),Gi=null,Cs=0;var l=t.return;try{if(_x(e,l,t,n,Ne)){gt=1,Pc(e,ia(n,e.current)),Te=null;return}}catch(o){if(l!==null)throw Te=l,o;gt=1,Pc(e,ia(n,e.current)),Te=null;return}t.flags&32768?(be||a===1?e=!0:cr||(Ne&536870912)!==0?e=!1:(jl=e=!0,(a===2||a===9||a===3||a===6)&&(a=$t.current,a!==null&&a.tag===13&&(a.flags|=16384))),G0(t,e)):hd(t)}function hd(e){var t=e;do{if((t.flags&32768)!==0){G0(t,jl);return}e=t.return;var n=qx(t.alternate,t,vl);if(n!==null){Te=n;return}if(t=t.sibling,t!==null){Te=t;return}Te=t=e}while(t!==null);gt===0&&(gt=5)}function G0(e,t){do{var n=Xx(e.alternate,e);if(n!==null){n.flags&=32767,Te=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Te=e;return}Te=e=n}while(e!==null);gt=6,Te=null}function Ib(e,t,n,a,l,o,i,r,s,c,u,p){e.cancelPendingCommit=null;do gd();while(ct!==0);if((Oe&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===Ie&&(Te=Ie=null,Ne=0),Xo=t,wa=e,Ja=n,Bm=l,B0=a,$x(e,t,n,i,r,s,p)}}function $x(e,t,n,a,l,o,i){var r=t.lanes|t.childLanes;if(Dm=r,r|=rp,TC(e,n,r,a,l,o),ji=null,(n&335544064)===n?(Ji=Nx(e),a=10262):(Ji=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,lw(Mc,function(){return Lm(),null})):(e.callbackNode=null,e.callbackPriority=0),Xc=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=oe.T,oe.T=null,l=De.p,De.p=2,o=Oe,Oe|=4;try{Ix(e,t,n)}finally{Oe=o,De.p=l,oe.T=a}}ct=1,Xc?Ii=xw(i,e.containerInfo,Ji,zm,Hm,ew,Vm,Lm,Wx,null,null):(zm(),Hm(),Vm())}function Wx(e){if(ct!==0){var t=wa.onRecoverableError;t(e,{componentStack:null})}}function ew(){ct===3&&(ct=0,N0(Xo,wa),ct=4)}function zm(){if(ct===1){ct=0;var e=wa,t=Xo,n=Ja,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=oe.T,oe.T=null;var l=De.p;De.p=2;var o=Oe;Oe|=4;try{ts=Ic=!1,T0(t,e,n),n=Gm;var i=ny(e.containerInfo),r=n.focusedElem,s=n.selectionRange;if(i!==r&&r&&r.ownerDocument&&ty(r.ownerDocument.documentElement,r)){if(s!==null&&ip(r)){var c=s.start,u=s.end;if(u===void 0&&(u=c),"selectionStart"in r)r.selectionStart=c,r.selectionEnd=Math.min(u,r.value.length);else{var p=r.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var d=f.getSelection(),g=r.textContent.length,w=Math.min(s.start,g),E=s.end===void 0?w:Math.min(s.end,g);!d.extend&&w>E&&(i=E,E=w,w=i);var h=ib(r,w),b=ib(r,E);if(h&&b&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==b.node||d.focusOffset!==b.offset)){var S=p.createRange();S.setStart(h.node,h.offset),d.removeAllRanges(),w>E?(d.addRange(S),d.extend(b.node,b.offset)):(S.setEnd(b.node,b.offset),d.addRange(S))}}}}for(p=[],d=r;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<p.length;r++){var y=p[r];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}lr=!!Pm,Gm=Pm=null}finally{Oe=o,De.p=l,oe.T=a}}e.current=t,ct=2}}function Hm(){if(ct===2){ct=0;var e=wa,t=Xo,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=oe.T,oe.T=null;var a=De.p;De.p=2;var l=Oe;Oe|=4;try{v0(e,t.alternate,t)}finally{Oe=l,De.p=a,oe.T=n}}ct=3}}function Vm(){if(ct===4||ct===3){ct=0;var e=Ii;Ii=null,hC();var t=wa,n=Xo,a=Ja,l=B0,o=(a&335544064)===a?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?ct=5:(ct=0,Xo=wa=null,q0(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(eo=null),ep(a),n=n.stateNode,Jn&&typeof Jn.onCommitFiberRoot=="function")try{Jn.onCommitFiberRoot(Ds,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=oe.T,o=De.p,De.p=2,oe.T=null;try{for(var i=t.onRecoverableError,r=0;r<l.length;r++){var s=l[r];i(s.value,{componentStack:s.stack})}}finally{oe.T=n,De.p=o}}if(l=ji,i=Ji,Ji=null,l!==null&&(ji=null,i===null&&(i=[]),e!==null))for(s=0;s<l.length;s++)n=(0,l[s])(i),n!==void 0&&e.finished.finally(n);(Ja&3)!==0&&gd(),Ya(t),o=t.pendingLanes,(a&261930)!==0&&(o&42)!==0?t===vc?ps++:(ps=0,vc=t):(ps=0,vc=null),Ps(0,!1)}}function q0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ls(t)))}function gd(){return Ii!==null&&(Ii.skipTransition(),Ii=null),zm(),Hm(),Vm(),Lm()}function Lm(){if(ct!==5)return!1;var e=wa,t=Dm;Dm=0;var n=ep(Ja),a=oe.T,l=De.p;try{De.p=32>n?32:n,oe.T=null,n=Bm,Bm=null;var o=wa,i=Ja;if(ct=0,Xo=wa=null,Ja=0,(Oe&6)!==0)throw Error(z(331));var r=Oe;if(Oe|=4,A0(o.current),M0(o,o.current,i,n),Oe=r,Ps(0,!1),Jn&&typeof Jn.onPostCommitFiberRoot=="function")try{Jn.onPostCommitFiberRoot(Ds,o)}catch{}return!0}finally{De.p=l,oe.T=a,q0(e,t)}}function jb(e,t,n){t=ia(n,t),t=gm(e.stateNode,t,2),e=Zl(e,t,2),e!==null&&(zs(e,2),Ya(e))}function Pe(e,t,n){if(e.tag===3)jb(e,e,n);else for(;t!==null;){if(t.tag===3){jb(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(eo===null||!eo.has(a))){e=ia(n,e),n=a0(2),a=Zl(t,n,2),a!==null&&(l0(n,a,t,e),zs(a,2),Ya(a));break}}t=t.return}}function Df(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Fx;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Lp=!0,l.add(n),e=tw.bind(null,e,t,n),t.then(e,e))}function tw(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ie===e&&(Ne&n)===n&&((gt===4||gt===3&&(Ne&62914560)===Ne&&300>jn()-md)&&(Oe&2)===0?Wi(e,0):jc|=n,Zi===Ne&&(Zi=0)),Ya(e)}function X0(e,t){t===0&&(t=Bv()),e=Fo(e,t),e!==null&&(zs(e,t),Ya(e))}function nw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),X0(e,n)}function aw(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(z(314))}a!==null&&a.delete(t),X0(e,n)}function lw(e,t){return $m(e,t)}var er=null,Ti=null,_m=!1,Yc=!1,Bf=!1,Fl=0;function Ya(e){e!==Ti&&e.next===null&&(Ti===null?er=Ti=e:Ti=Ti.next=e),Yc=!0,_m||(_m=!0,iw())}function Ps(e,t){if(!Bf&&Yc){Bf=!0;do for(var n=!1,a=er;a!==null;){if(!t)if(e!==0){var l=a.pendingLanes;if(l===0)var o=0;else{var i=a.suspendedLanes,r=a.pingedLanes;o=(1<<31-Fn(42|e)+1)-1,o&=l&~(i&~r),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Jb(a,o))}else o=Ne,o=Wc(a,a===Ie?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||Bs(a,o)||(n=!0,Jb(a,o));a=a.next}while(n);Bf=!1}}function ow(){I0()}function I0(){Yc=_m=!1;var e=0;Fl!==0&&hw()&&(e=Fl);for(var t=jn(),n=null,a=er;a!==null;){var l=a.next,o=j0(a,t);o===0?(a.next=null,n===null?er=l:n.next=l,l===null&&(Ti=n)):(n=a,(e!==0||(o&3)!==0)&&(Yc=!0)),a=l}ct!==0&&ct!==5||Ps(e,!1),Fl!==0&&(Fl=0)}function j0(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Fn(o),r=1<<i,s=l[i];s===-1?((r&n)===0||(r&a)!==0)&&(l[i]=wC(r,t)):s<=t&&(e.expiredLanes|=r),o&=~r}if(t=Ie,n=Ne,n=Wc(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(_e===2||_e===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&df(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Bs(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&df(a),ep(n)){case 2:case 8:n=Av;break;case 32:n=Mc;break;case 268435456:n=Ov;break;default:n=Mc}return a=J0.bind(null,e),n=$m(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&df(a),e.callbackPriority=2,e.callbackNode=null,2}function J0(e,t){if(ct!==0&&ct!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(gd()&&e.callbackNode!==n)return null;var a=Ne;return a=Wc(e,e===Ie?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(H0(e,a,t),j0(e,jn()),e.callbackNode!=null&&e.callbackNode===n?J0.bind(null,e):null)}function Jb(e,t){if(gd())return null;H0(e,t,!0)}function iw(){bw(function(){(Oe&6)!==0?$m(Rv,ow):I0()})}function Up(){if(Fl===0){var e=Uo;e===0&&(e=Uu,Uu<<=1,(Uu&261888)===0&&(Uu=256)),Fl=e}return Fl}function Fb(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ic(e)}function rw(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var o=Fb((l[Bn]||null).action),i=a.submitter;i&&(t=(t=i[Bn]||null)?Fb(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var r=new td("action","action",null,a,l);e.push({event:r,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Fl!==0){var s=new FormData(l,i);pm(n,{pending:!0,data:s,method:l.method,action:o},null,s)}}else typeof o=="function"&&(r.preventDefault(),s=new FormData(l,i),pm(n,{pending:!0,data:s,method:l.method,action:o},o,s))},currentTarget:l}]})}}for(ec=0;ec<am.length;ec++)tc=am[ec],Kb=tc.toLowerCase(),Yb=tc[0].toUpperCase()+tc.slice(1),Ta(Kb,"on"+Yb);var tc,Kb,Yb,ec;Ta(ly,"onAnimationEnd");Ta(oy,"onAnimationIteration");Ta(iy,"onAnimationStart");Ta("dblclick","onDoubleClick");Ta("focusin","onFocus");Ta("focusout","onBlur");Ta(vx,"onTransitionRun");Ta(yx,"onTransitionStart");Ta(Sx,"onTransitionCancel");Ta(ry,"onTransitionEnd");Ki("onMouseEnter",["mouseout","mouseover"]);Ki("onMouseLeave",["mouseout","mouseover"]);Ki("onPointerEnter",["pointerout","pointerover"]);Ki("onPointerLeave",["pointerout","pointerover"]);jo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));jo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));jo("onBeforeInput",["compositionend","keypress","textInput","paste"]);jo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));jo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));jo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ts="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ts));function F0(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var i=a.length-1;0<=i;i--){var r=a[i],s=r.instance,c=r.currentTarget;if(r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=c;try{o(l)}catch(u){Rc(u)}l.currentTarget=null,o=s}else for(i=0;i<a.length;i++){if(r=a[i],s=r.instance,c=r.currentTarget,r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=c;try{o(l)}catch(u){Rc(u)}l.currentTarget=null,o=s}}}}function we(e,t){var n=t[Xg];n===void 0&&(n=t[Xg]=new Set);var a=e+"__bubble";n.has(a)||(K0(t,e,2,!1),n.add(a))}function zf(e,t,n){var a=0;t&&(a|=4),K0(n,e,a,t)}var nc="_reactListening"+Math.random().toString(36).slice(2);function Pp(e){if(!e[nc]){e[nc]=!0,Uv.forEach(function(n){n!=="selectionchange"&&(sw.has(n)||zf(n,!1,e),zf(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[nc]||(t[nc]=!0,zf("selectionchange",!1,t))}}function K0(e,t,n,a){switch(vS(t)){case 2:var l=eT;break;case 8:l=tT;break;default:l=Fp}n=l.bind(null,t,n,e),l=void 0,!Wf||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Hf(e,t,n,a,l){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var r=a.stateNode.containerInfo;if(r===l)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===l)return;i=i.return}for(;r!==null;){if(i=Ro(r),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=o=i;continue e}r=r.parentNode}}a=a.return}Fv(function(){var c=o,u=np(n),p=[];e:{var f=sy.get(e);if(f!==void 0){var d=td,g=e;switch(e){case"keypress":if(sc(n)===0)break e;case"keydown":case"keyup":d=KC;break;case"focusin":g="focus",d=bf;break;case"focusout":g="blur",d=bf;break;case"beforeblur":case"afterblur":d=bf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Zg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=VC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=WC;break;case ly:case oy:case iy:d=UC;break;case ry:d=tx;break;case"scroll":case"scrollend":d=zC;break;case"wheel":d=ax;break;case"copy":case"cut":case"paste":d=GC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Wg;break;case"submit":d=ZC;break;case"toggle":case"beforetoggle":d=ox}var w=(t&4)!==0,E=!w&&(e==="scroll"||e==="scrollend"),h=w?f!==null?f+"Capture":null:f;w=[];for(var b=c,S;b!==null;){var y=b;if(S=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||S===null||h===null||(y=gs(b,h),y!=null&&w.push(Es(b,y,S))),E)break;b=b.return}0<w.length&&(f=new d(f,g,null,n,u),p.push({event:f,listeners:w}))}}if((t&7)===0){e:{if(d=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",d&&n!==$f&&(g=n.relatedTarget||n.fromElement)&&(Ro(g)||g[ir]))break e;(f||d)&&(g=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,f?(d=n.relatedTarget||n.toElement,f=c,d=d?Ro(d):null,d!==null&&(E=Os(d),w=d.tag,d!==E||w!==5&&w!==27&&w!==6)&&(d=null)):(f=null,d=c),f!==d&&(w=Zg,y="onMouseLeave",h="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(w=Wg,y="onPointerLeave",h="onPointerEnter",b="pointer"),E=f==null?g:Wr(f),S=d==null?g:Wr(d),g=new w(y,b+"leave",f,n,u),g.target=E,g.relatedTarget=S,y=null,Ro(u)===c&&(w=new w(h,b+"enter",d,n,u),w.target=S,w.relatedTarget=E,y=w),E=y,w=f&&d?Pf(f,d,uw):null,f!==null&&Qb(p,g,f,w,!1),d!==null&&E!==null&&Qb(p,E,d,w,!0)))}e:{if(f=c?Wr(c):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var x=ab;else if(nb(f))if(Wv)x=hx;else{x=mx;var R=fx}else d=f.nodeName,!d||d.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&tp(c.elementType)&&(x=ab):x=px;if(x&&(x=x(e,c))){$v(p,x,n,u);break e}R&&R(e,f,c)}switch(R=c?Wr(c):window,e){case"focusin":(nb(R)||R.contentEditable==="true")&&(Ai=R,tm=c,ls=null);break;case"focusout":ls=tm=Ai=null;break;case"mousedown":nm=!0;break;case"contextmenu":case"mouseup":case"dragend":nm=!1,rb(p,n,u);break;case"selectionchange":if(bx)break;case"keydown":case"keyup":rb(p,n,u)}var N;if(op)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Ri?Qv(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(Yv&&n.locale!=="ko"&&(Ri||M!=="onCompositionStart"?M==="onCompositionEnd"&&Ri&&(N=Kv()):(Xl=u,ap="value"in Xl?Xl.value:Xl.textContent,Ri=!0)),R=Qc(c,M),0<R.length&&(M=new $g(M,e,null,n,u),p.push({event:M,listeners:R}),N?M.data=N:(N=Zv(n),N!==null&&(M.data=N)))),(N=rx?sx(e,n):ux(e,n))&&(M=Qc(c,"onBeforeInput"),0<M.length&&(R=new $g("onBeforeInput","beforeinput",null,n,u),p.push({event:R,listeners:M}),R.data=N)),rw(p,e,c,n,u)}F0(p,t)})}function Es(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Qc(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,o=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||o===null||(l=gs(e,n),l!=null&&a.unshift(Es(e,l,o)),l=gs(e,t),l!=null&&a.push(Es(e,l,o))),e.tag===3)return a;e=e.return}return[]}function uw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Qb(e,t,n,a,l){for(var o=t._reactName,i=[];n!==null&&n!==a;){var r=n,s=r.alternate,c=r.stateNode;if(r=r.tag,s!==null&&s===a)break;r!==5&&r!==26&&r!==27||c===null||(s=c,l?(c=gs(n,o),c!=null&&i.unshift(Es(n,c,s))):l||(c=gs(n,o),c!=null&&i.push(Es(n,c,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var cw=/\r\n?/g,dw=/\u0000|\uFFFD/g;function Zb(e){return(typeof e=="string"?e:""+e).replace(cw,`
`).replace(dw,"")}function Y0(e,t){return t=Zb(t),Zb(e)===t}function Ue(e,t,n,a,l,o){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Yi(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Yi(e,""+a);else return;break;case"className":qu(e,"class",a);break;case"tabIndex":qu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":qu(e,n,a);break;case"style":Jv(e,a,o);return;case"data":if(t!=="object"){qu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ic(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Ue(e,t,"name",l.name,l,null),Ue(e,t,"formEncType",l.formEncType,l,null),Ue(e,t,"formMethod",l.formMethod,l,null),Ue(e,t,"formTarget",l.formTarget,l,null)):(Ue(e,t,"encType",l.encType,l,null),Ue(e,t,"method",l.method,l,null),Ue(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ic(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=qa);return;case"onScroll":a!=null&&we("scroll",e);return;case"onScrollEnd":a!=null&&we("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=ic(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":we("beforetoggle",e),we("toggle",e),oc(e,"popover",a);break;case"xlinkActuate":rl(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":rl(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":rl(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":rl(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":rl(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":rl(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":rl(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":rl(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":rl(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":oc(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=DC.get(n)||n,oc(e,n,a);else return}Ae=!0}function Um(e,t,n,a,l,o){switch(n){case"style":Jv(e,a,o);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Yi(e,a);else if(typeof a=="number"||typeof a=="bigint")Yi(e,""+a);else return;break;case"onScroll":a!=null&&we("scroll",e);return;case"onScrollEnd":a!=null&&we("scrollend",e);return;case"onClick":a!=null&&(e.onclick=qa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pv.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),o=n.slice(2,l?n.length-7:void 0),t=e[Bn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,a,l);break e}Ae=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):oc(e,n,a)}return}Ae=!0}function Zt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",e),we("load",e);var a=!1,l=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ue(e,t,o,i,n,null)}}l&&Ue(e,t,"srcSet",n.srcSet,n,null),a&&Ue(e,t,"src",n.src,n,null);return;case"input":we("invalid",e);var r=o=i=l=null,s=null,c=null;for(a in n)if(n.hasOwnProperty(a)){var u=n[a];if(u!=null)switch(a){case"name":l=u;break;case"type":i=u;break;case"checked":s=u;break;case"defaultChecked":c=u;break;case"value":o=u;break;case"defaultValue":r=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(z(137,t));break;default:Ue(e,t,a,u,n,null)}}Xv(e,o,r,s,c,i,l,!1);return;case"select":we("invalid",e),a=i=o=null;for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case"value":o=r;break;case"defaultValue":i=r;break;case"multiple":a=r;default:Ue(e,t,l,r,n,null)}t=o,n=i,e.multiple=!!a,t!=null?_i(e,!!a,t,!1):n!=null&&_i(e,!!a,n,!0);return;case"textarea":we("invalid",e),o=l=a=null;for(i in n)if(n.hasOwnProperty(i)&&(r=n[i],r!=null))switch(i){case"value":a=r;break;case"defaultValue":l=r;break;case"children":o=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(z(91));break;default:Ue(e,t,i,r,n,null)}jv(e,a,l,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Ue(e,t,s,a,n,null));return;case"dialog":we("beforetoggle",e),we("toggle",e),we("cancel",e),we("close",e);break;case"iframe":case"object":we("load",e);break;case"video":case"audio":for(a=0;a<Ts.length;a++)we(Ts[a],e);break;case"image":we("error",e),we("load",e);break;case"details":we("toggle",e);break;case"embed":case"source":case"link":we("error",e),we("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(a=n[c],a!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ue(e,t,c,a,n,null)}return;default:if(tp(t)){for(u in n)n.hasOwnProperty(u)&&(a=n[u],a!==void 0&&Um(e,t,u,a,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(a=n[r],a!=null&&Ue(e,t,r,a,n,null))}var fw={};function mw(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,o=null,i=null,r=null,s=null,c=null,u=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(d)||Ue(e,t,d,null,a,p)}}for(var f in a){var d=a[f];if(p=n[f],a.hasOwnProperty(f)&&(d!=null||p!=null))switch(f){case"type":d!==p&&(Ae=!0),o=d;break;case"name":d!==p&&(Ae=!0),l=d;break;case"checked":d!==p&&(Ae=!0),c=d;break;case"defaultChecked":d!==p&&(Ae=!0),u=d;break;case"value":d!==p&&(Ae=!0),i=d;break;case"defaultValue":d!==p&&(Ae=!0),r=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(z(137,t));break;default:d!==p&&Ue(e,t,f,d,a,p)}}Zf(e,i,r,s,c,u,o,l);return;case"select":d=i=r=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":d=s;default:a.hasOwnProperty(o)||Ue(e,t,o,null,a,s)}for(l in a)if(o=a[l],s=n[l],a.hasOwnProperty(l)&&(o!=null||s!=null))switch(l){case"value":o!==s&&(Ae=!0),f=o;break;case"defaultValue":o!==s&&(Ae=!0),r=o;break;case"multiple":o!==s&&(Ae=!0),i=o;default:o!==s&&Ue(e,t,l,o,a,s)}t=r,n=i,a=d,f!=null?_i(e,!!n,f,!1):!!a!=!!n&&(t!=null?_i(e,!!n,t,!0):_i(e,!!n,n?[]:"",!1));return;case"textarea":d=f=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null&&!a.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:Ue(e,t,r,null,a,l)}for(i in a)if(l=a[i],o=n[i],a.hasOwnProperty(i)&&(l!=null||o!=null))switch(i){case"value":l!==o&&(Ae=!0),f=l;break;case"defaultValue":l!==o&&(Ae=!0),d=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:l!==o&&Ue(e,t,i,l,a,o)}Iv(e,f,d);return;case"option":for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!=null&&!a.hasOwnProperty(g)&&(g==="selected"?e.selected=!1:Ue(e,t,g,null,a,f));for(s in a)f=a[s],d=n[s],a.hasOwnProperty(s)&&f!==d&&(f!=null||d!=null)&&(s==="selected"?(f!==d&&(Ae=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):Ue(e,t,s,f,a,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in n)f=n[w],n.hasOwnProperty(w)&&f!=null&&!a.hasOwnProperty(w)&&Ue(e,t,w,null,a,f);for(c in a)if(f=a[c],d=n[c],a.hasOwnProperty(c)&&f!==d&&(f!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(z(137,t));break;default:Ue(e,t,c,f,a,d)}return;default:if(tp(t)){for(var E in n)f=n[E],n.hasOwnProperty(E)&&f!==void 0&&!a.hasOwnProperty(E)&&Um(e,t,E,void 0,a,f);for(u in a)f=a[u],d=n[u],!a.hasOwnProperty(u)||f===d||f===void 0&&d===void 0||Um(e,t,u,f,a,d);return}}for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!a.hasOwnProperty(h)&&Ue(e,t,h,null,a,f);for(p in a)f=a[p],d=n[p],!a.hasOwnProperty(p)||f===d||f==null&&d==null||Ue(e,t,p,f,a,d)}function $b(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function pw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],o=l.transferSize,i=l.initiatorType,r=l.duration;if(o&&r&&$b(i)){for(i=0,r=l.responseEnd,a+=1;a<n.length;a++){var s=n[a],c=s.startTime;if(c>r)break;var u=s.transferSize,p=s.initiatorType;u&&$b(p)&&(s=s.responseEnd,i+=u*(s<r?1:(r-c)/(s-c)))}if(--a,t+=8*(o+i)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Pm=null,Gm=null;function Ns(e){return e.nodeType===9?e:e.ownerDocument}function Wb(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Q0(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Z0(e,t,n,a){return n=Ns(n).createElement(e),n[Ft]=a,n[Bn]=t,Zt(n,e,t),Ut(n),n}function qm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Vf=null;function hw(){var e=window.event;return e&&e.type==="popstate"?e===Vf?!1:(Vf=e,!0):(Vf=null,!1)}var Gp=typeof setTimeout=="function"?setTimeout:void 0,gw=typeof clearTimeout=="function"?clearTimeout:void 0,ev=typeof Promise=="function"?Promise:void 0,tv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gp,bw=typeof queueMicrotask=="function"?queueMicrotask:typeof ev<"u"?function(e){return ev.resolve(null).then(e).catch(vw)}:Gp;function vw(e){setTimeout(function(){throw e})}function co(e){return e==="head"}function nv(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),or(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")_f(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,_f(n);for(var o=n.firstChild;o;){var i=o.nextSibling,r=o.nodeName;o[Hs]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&_f(e.ownerDocument.body);n=l}while(n);or(t)}function av(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function $0(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var o=t[l];0<o.width&&0<o.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function W0(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function eS(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Xm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return eS(t,n,e)}function yw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return eS(t,n,e)}function Sw(e){return e.documentElement.clientHeight}function Cw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function xw(e,t,n,a,l,o,i,r,s){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var f=c.defaultView,d=f.navigation&&f.navigation.transition,g=c.fonts.status;a();var w=[];if(g==="loaded"&&(Sw(c),c.fonts.status==="loading"&&w.push(c.fonts.ready)),g=w.length,e!==null)for(var E=e.suspenseyImages,h=0,b=0;b<E.length;b++){var S=E[b];if(!S.complete){var y=S.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(h+=fS(S),h>Cc){w.length=g;break}S=new Promise(Cw.bind(S)),w.push(S)}}}if(0<w.length)return f=Promise.race([Promise.all(w),new Promise(function(x){return setTimeout(x,500)})]).then(l,l),(d?Promise.allSettled([d.finished,f]):f).then(o,o);if(l(),d)return d.finished.then(o,o);o()},types:n});c.__reactViewTransition=u;var p=[];return u.ready.then(function(){for(var f=c.documentElement.getAnimations({subtree:!0}),d=0;d<f.length;d++){var g=f[d],w=g.effect,E=w.pseudoElement;if(E!=null&&E.startsWith("::view-transition")){p.push(g),g=w.getKeyframes();for(var h=E=void 0,b=!0,S=0;S<g.length;S++){var y=g[S],x=y.width;if(E===void 0)E=x;else if(E!==x){b=!1;break}if(x=y.height,h===void 0)h=x;else if(h!==x){b=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}b&&E!==void 0&&h!==void 0&&(w.setKeyframes(g),b=getComputedStyle(w.target,w.pseudoElement),b.width!==E||b.height!==h)&&(b=g[0],b.width=E,b.height=h,b=g[g.length-1],b.width=E,b.height=h,w.setKeyframes(g))}}i()},function(f){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&s(f)}finally{a(),l(),i()}}),u.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),r()}),u}catch{return a(),l(),i(),null}}function Ao(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ao.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:je({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Ao.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var o=n[l].effect;o!==null&&o.target===e&&o.pseudoElement===t&&a.push(n[l])}return a};Ao.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function tS(e){return{name:e,group:new Ao("group",e),imagePair:new Ao("image-pair",e),old:new Ao("old",e),new:new Ao("new",e)}}function Qn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Qn.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(nS(o,e,t,n)===-1){var i=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(l=i.removeEventListener.bind(i,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=tr(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:l}),Dn(this._fragmentFiber.child,!1,ww,e,r,a)}this._eventListeners=o}};function ww(e,t,n,a){return At(e).addEventListener(t,n,a),!1}Qn.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=nS(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var o=l.cleanup;l=tr(l.optionsOrUseCapture),Dn(this._fragmentFiber.child,!1,Tw,e,n,l),a.splice(t,1),o!==null&&o()}};function Tw(e,t,n,a){return At(e).removeEventListener(t,n,a),!1}function tr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function lv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function nS(e,t,n,a){if(e.length===0)return-1;a=lv(a);for(var l=0;l<e.length;l++){var o=e[l];if(o.type===t&&o.listener===n&&lv(o.optionsOrUseCapture)===a)return l}return-1}Qn.prototype.dispatchEvent=function(e){var t=Io(this._fragmentFiber);if(t===null)return!0;t=At(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var o=n[l];a.addEventListener(o.type,o.attachedListener,tr(o.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)o=n[l],a.removeEventListener(o.type,o.attachedListener,tr(o.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Qn.prototype.focus=function(e){Dn(this._fragmentFiber.child,!0,aS,e,void 0,void 0)};function aS(e,t){return e.tag===6?!1:(e=At(e),Vw(e,t))}Qn.prototype.focusLast=function(e){var t=[];Dn(this._fragmentFiber.child,!0,qp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!aS(t[n],e);n--);};function qp(e,t){return t.push(e),!1}Qn.prototype.blur=function(){var e=Io(this._fragmentFiber);e!==null&&(e=At(e),e=Ns(e).activeElement,e!==null&&Dn(this._fragmentFiber.child,!1,Ew,e,void 0,void 0))};function Ew(e,t){return e.tag===6?!1:(e=At(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Qn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Dn(this._fragmentFiber.child,!1,Nw,e,void 0,void 0)};function Nw(e,t){return e.tag===6||(e=At(e),t.observe(e)),!1}Qn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Dn(this._fragmentFiber.child,!1,Mw,e,void 0,void 0);for(var n=t=0;n<xa.length;n++){var a=xa[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):xa[t++]=a}xa.length=t}};function Mw(e,t){return e.tag===6||(e=At(e),t.unobserve(e)),!1}var xa=[],Lf=!1;function kw(e,t,n){xa.push({fragmentInstance:e,observer:t,instance:n}),Lf||(Lf=!0,Lw(function(){Lf=!1;var a=xa;xa=[];for(var l=0;l<a.length;l++){var o=a[l];o.observer.unobserve(o.instance)}}))}Qn.prototype.getClientRects=function(){var e=[];return Dn(this._fragmentFiber.child,!1,Rw,e,void 0,void 0),e};function Rw(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=At(e),t.push.apply(t,e.getClientRects());return!1}Qn.prototype.getRootNode=function(e){var t=Io(this._fragmentFiber);return t===null?this:At(t).getRootNode(e)};Qn.prototype.compareDocumentPosition=function(e){var t=Io(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Dn(this._fragmentFiber.child,!1,qp,n,void 0,void 0);var a=At(t);if(n.length===0){if(n=a,Lg(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Ev(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=At(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=At(n[0]),l=At(n[n.length-1]);var o=Lg(this._fragmentFiber)?t.parentElement:a;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),r=l.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=a&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||o&&l===e||s||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!o&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Aw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Aw(e,t,n,a,l){var o=Ro(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=l.ownerDocument,l===o||l===o.documentElement||l===o.body;e:{for(o=t,t=Io(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=Pf(n,o,_g),t===null?t=!1:(Dn(t,!0,iC,o,n),o=Ei,Ei=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===a)&&(t=Pf(a,o,_g),t===null?t=!1:(Dn(t,!0,rC,o,a),o=Ei,Uf=Ei=null,t=o!==null)),t):!1}function ov(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Qn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];Dn(this._fragmentFiber.child,!1,qp,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Ev(this._fragmentFiber);if(a=n?a[1]||a[0]||Io(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=At(a),ov(e,n);return}if(a=At(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=At(l),ov(l,n)):At(l).scrollIntoView(e),a+=n?-1:1}};function Ow(e,t){return e=At(e),lS(e,t),!1}function lS(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function oS(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,tr(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,r=0;r<xa.length;r++){var s=xa[r];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(xa[i++]=s)}xa.length=i,o.observe(e)}),lS(e,t))}function Dw(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,tr(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?kw(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Im(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Im(n),ed(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Bw(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Hs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=sa(e.nextSibling),e===null)break}return null}function zw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=sa(e.nextSibling),e===null))return null;return e}function iS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=sa(e.nextSibling),e===null))return null;return e}function jm(e){return e.data==="$?"||e.data==="$~"}function Xp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Hw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function sa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Jm=null;function iv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return sa(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function rv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Vw(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function Lw(e){tv(function(){tv(function(t){return e(t)})})}function rS(e,t,n){switch(t=Ns(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function sS(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&Ue(e,t,a,null,fw,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===qa&&(e.onclick=null),ed(e)}function _f(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ed(e)}var ua=new Map,sv=new Set;function Ms(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Cl=De.d;De.d={f:_w,r:Uw,D:Pw,C:Gw,L:qw,m:Xw,X:jw,S:Iw,M:Jw};function _w(){var e=Cl.f(),t=pd();return e||t}function Uw(e){var t=rr(e);t!==null&&t.tag===5&&t.type==="form"?Jy(t):Cl.r(e)}var dr=typeof document>"u"?null:document;function uS(e,t,n){var a=dr;if(a&&typeof t=="string"&&t){var l=oa(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),sv.has(l)||(sv.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),Zt(t,"link",e),Ut(t),a.head.appendChild(t)))}}function Pw(e){Cl.D(e),uS("dns-prefetch",e,null)}function Gw(e,t){Cl.C(e,t),uS("preconnect",e,t)}function qw(e,t,n){Cl.L(e,t,n);var a=dr;if(a&&e&&t){var l='link[rel="preload"][as="'+oa(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+oa(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+oa(n.imageSizes)+'"]')):l+='[href="'+oa(e)+'"]';var o=l;switch(t){case"style":o=nr(e);break;case"script":o=fr(e)}if(!(ua.has(o)||(e=je({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ua.set(o,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(Gs(o))||t==="script"&&a.querySelector(qs(o))))){var i=a.createElement("link");Zt(i,"link",e),t==="style"&&(i[kc]=!0,i.onload=i.onerror=function(){_v(i)}),Ut(i),a.head.appendChild(i)}}}function Xw(e,t){Cl.m(e,t);var n=dr;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+oa(a)+'"][href="'+oa(e)+'"]',o=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=fr(e)}if(!ua.has(o)&&(e=je({rel:"modulepreload",href:e},t),ua.set(o,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(qs(o)))return}a=n.createElement("link"),Zt(a,"link",e),Ut(a),n.head.appendChild(a)}}}function Iw(e,t,n){Cl.S(e,t,n);var a=dr;if(a&&e){var l=Li(a).hoistableStyles,o=nr(e);t=t||"default";var i=l.get(o);if(!i){var r={loading:0,preload:null};if(i=a.querySelector(Gs(o)))r.loading=5;else{e=je({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ua.get(o))&&Ip(e,n);var s=i=a.createElement("link");Ut(s),Zt(s,"link",e),s._p=new Promise(function(c,u){s.onload=c,s.onerror=u}),s.addEventListener("load",function(){r.loading|=1}),s.addEventListener("error",function(){r.loading|=2}),r.loading|=4,yc(i,t,a)}i={type:"stylesheet",instance:i,count:1,state:r},l.set(o,i)}}}function jw(e,t){Cl.X(e,t);var n=dr;if(n&&e){var a=Li(n).hoistableScripts,l=fr(e),o=a.get(l);o||(o=n.querySelector(qs(l)),o||(e=je({src:e,async:!0},t),(t=ua.get(l))&&jp(e,t),o=n.createElement("script"),Ut(o),Zt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function Jw(e,t){Cl.M(e,t);var n=dr;if(n&&e){var a=Li(n).hoistableScripts,l=fr(e),o=a.get(l);o||(o=n.querySelector(qs(l)),o||(e=je({src:e,async:!0,type:"module"},t),(t=ua.get(l))&&jp(e,t),o=n.createElement("script"),Ut(o),Zt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function uv(e,t,n,a){var l=(l=Kl.current)?Ms(l):null;if(!l)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=nr(n.href),t=Li(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=nr(n.href);var o=Li(l).hoistableStyles,i=o.get(e);if(i||(l=l.ownerDocument||l,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=l.querySelector(Gs(e)))?o._p||(i.instance=o,i.state.loading=5):(o=ua.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ua.set(e,o)),Fw(l,e,o,i.state))),t&&a===null)throw Error(z(528,""));return i}if(t&&a!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=fr(n),t=Li(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function nr(e){return'href="'+oa(e)+'"'}function Gs(e){return'link[rel="stylesheet"]['+e+"]"}function cS(e){return je({},e,{"data-precedence":e.precedence,precedence:null})}function Fw(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[kc]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[kc]=!0,t.onload=t.onerror=_v.bind(null,t),Zt(t,"link",n),Ut(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function fr(e){return'[src="'+oa(e)+'"]'}function qs(e){return"script[async]"+e}function cv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+oa(n.href)+'"]');if(a)return t.instance=a,Ut(a),a;var l=je({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Ut(a),Zt(a,"style",l),yc(a,n.precedence,e),t.instance=a;case"stylesheet":l=nr(n.href);var o=e.querySelector(Gs(l));if(o)return t.state.loading|=4,t.instance=o,Ut(o),o;a=cS(n),(l=ua.get(l))&&Ip(a,l),o=(e.ownerDocument||e).createElement("link"),Ut(o);var i=o;return i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),Zt(o,"link",a),t.state.loading|=4,yc(o,n.precedence,e),t.instance=o;case"script":return o=fr(n.src),(l=e.querySelector(qs(o)))?(t.instance=l,Ut(l),l):(a=n,(l=ua.get(o))&&(a=je({},n),jp(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),Ut(l),Zt(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,yc(a,n.precedence,e));return t.instance}function yc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,o=l,i=0;i<a.length;i++){var r=a[i];if(r.dataset.precedence===t)o=r;else if(o!==l)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Ip(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function jp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Sc=null;function dv(e,t,n){if(Sc===null){var a=new Map,l=Sc=new Map;l.set(n,a)}else l=Sc,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var o=n[l];if(!(o[Hs]||o[Ft]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var r=a.get(i);r?r.push(o):a.set(i,[o])}}return a}function Fm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Kw(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function fv(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function dS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function fS(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function mv(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=fS(t),e.suspenseyImages.push(t)),e=Zw.bind(e),t.decode().then(e,e))}function Yw(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=nr(a.href),o=t.querySelector(Gs(l));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ks.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,Ut(o);return}o=t.ownerDocument||t,a=cS(a),(l=ua.get(l))&&Ip(a,l),o=o.createElement("link"),Ut(o);var i=o;i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),Zt(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=ks.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Cc=0;function Qw(e,t){return e.stylesheets&&e.count===0&&xc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&xc(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Cc===0&&(Cc=62500*pw());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xc(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Cc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function mS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ks(){this.count--,mS(this)}function Zw(){this.imgCount--,mS(this)}var Zc=null;function xc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Zc=new Map,t.forEach($w,e),Zc=null,ks.call(e))}function $w(e,t){if(!(t.state.loading&4)){var n=Zc.get(e);if(n)var a=n.get(null);else{n=new Map,Zc.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<l.length;o++){var i=l[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),a=i)}a&&n.set(null,a)}l=t.instance,i=l.getAttribute("data-precedence"),o=n.get(i)||a,o===a&&n.set(null,l),n.set(i,l),this.count++,a=ks.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),o?o.parentNode.insertBefore(l,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var ar={$$typeof:Ga,Provider:null,Consumer:null,_currentValue:Oo,_currentValue2:Oo,_threadCount:0};function Ww(e,t,n,a,l,o,i,r,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ff(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ff(0),this.hiddenUpdates=ff(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function pS(e,t,n,a,l,o,i,r,s,c,u,p){return e=new Ww(e,t,n,i,s,c,u,p,r),t=1,o===!0&&(t|=24),o=An(3,null,null,t),e.current=o,o.stateNode=e,t=dp(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},pp(o),e}function hS(e){return e?(e=Bi,e):Bi}function gS(e,t,n,a,l,o){l=hS(l),a.context===null?a.context=l:a.pendingContext=l,a=Ql(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=Zl(e,a,t),n!==null&&(On(n,e,t),is(n,e,t))}function pv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Jp(e,t){pv(e,t),(e=e.alternate)&&pv(e,t)}function bS(e){if(e.tag===13||e.tag===31){var t=Fo(e,67108864);t!==null&&On(t,e,67108864),Jp(e,67108864)}}function hv(e){if(e.tag===13||e.tag===31){var t=Kn();t=Wm(t);var n=Fo(e,t);n!==null&&On(n,e,t),Jp(e,t)}}var lr=!0;function eT(e,t,n,a){var l=oe.T;oe.T=null;var o=De.p;try{De.p=2,Fp(e,t,n,a)}finally{De.p=o,oe.T=l}}function tT(e,t,n,a){var l=oe.T;oe.T=null;var o=De.p;try{De.p=8,Fp(e,t,n,a)}finally{De.p=o,oe.T=l}}function Fp(e,t,n,a){if(lr){var l=Km(a);if(l===null)Hf(e,t,a,$c,n),gv(e,a);else if(aT(l,e,t,n,a))a.stopPropagation();else if(gv(e,a),t&4&&-1<nT.indexOf(e)){for(;l!==null;){var o=rr(l);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=No(o.pendingLanes);if(i!==0){var r=o;for(r.pendingLanes|=2,r.entangledLanes|=2;i;){var s=1<<31-Fn(i);r.entanglements[1]|=s,i&=~s}Ya(o),(Oe&6)===0&&(Jc=jn()+500,Ps(0,!1))}}break;case 31:case 13:r=Fo(o,2),r!==null&&On(r,o,2),pd(),Jp(o,2)}if(o=Km(a),o===null&&Hf(e,t,a,$c,n),o===l)break;l=o}l!==null&&a.stopPropagation()}else Hf(e,t,a,null,n)}}function Km(e){return e=np(e),Kp(e)}var $c=null;function Kp(e){if($c=null,e=Ro(e),e!==null){var t=Os(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=xv(t),e!==null)return e;e=null}else if(n===31){if(e=wv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return $c=e,null}function vS(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gC()){case Rv:return 2;case Av:return 8;case Mc:case bC:return 32;case Ov:return 268435456;default:return 32}default:return 32}}var Ym=!1,to=null,no=null,ao=null,Rs=new Map,As=new Map,Gl=[],nT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function gv(e,t){switch(e){case"focusin":case"focusout":to=null;break;case"dragenter":case"dragleave":no=null;break;case"mouseover":case"mouseout":ao=null;break;case"pointerover":case"pointerout":Rs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":As.delete(t.pointerId)}}function Yr(e,t,n,a,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[l]},t!==null&&(t=rr(t),t!==null&&bS(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function aT(e,t,n,a,l){switch(t){case"focusin":return to=Yr(to,e,t,n,a,l),!0;case"dragenter":return no=Yr(no,e,t,n,a,l),!0;case"mouseover":return ao=Yr(ao,e,t,n,a,l),!0;case"pointerover":var o=l.pointerId;return Rs.set(o,Yr(Rs.get(o)||null,e,t,n,a,l)),!0;case"gotpointercapture":return o=l.pointerId,As.set(o,Yr(As.get(o)||null,e,t,n,a,l)),!0}return!1}function yS(e){var t=Ro(e.target);if(t!==null){var n=Os(t);if(n!==null){if(t=n.tag,t===13){if(t=xv(n),t!==null){e.blockedOn=t,qg(e.priority,function(){hv(n)});return}}else if(t===31){if(t=wv(n),t!==null){e.blockedOn=t,qg(e.priority,function(){hv(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Km(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);$f=a,n.target.dispatchEvent(a),$f=null}else return t=rr(n),t!==null&&bS(t),e.blockedOn=n,!1;t.shift()}return!0}function bv(e,t,n){wc(e)&&n.delete(t)}function lT(){Ym=!1,to!==null&&wc(to)&&(to=null),no!==null&&wc(no)&&(no=null),ao!==null&&wc(ao)&&(ao=null),Rs.forEach(bv),As.forEach(bv)}function ac(e,t){e.blockedOn===t&&(e.blockedOn=null,Ym||(Ym=!0,Ot.unstable_scheduleCallback(Ot.unstable_NormalPriority,lT)))}var lc=null;function vv(e){lc!==e&&(lc=e,Ot.unstable_scheduleCallback(Ot.unstable_NormalPriority,function(){lc===e&&(lc=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Kp(a||n)===null)continue;break}var o=rr(n);o!==null&&(e.splice(t,3),t-=3,pm(o,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function or(e){function t(s){return ac(s,e)}to!==null&&ac(to,e),no!==null&&ac(no,e),ao!==null&&ac(ao,e),Rs.forEach(t),As.forEach(t);for(var n=0;n<Gl.length;n++){var a=Gl[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Gl.length&&(n=Gl[0],n.blockedOn===null);)yS(n),n.blockedOn===null&&Gl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],o=n[a+1],i=l[Bn]||null;if(typeof o=="function")i||vv(n);else if(i){var r=null;if(o&&o.hasAttribute("formAction")){if(l=o,i=o[Bn]||null)r=i.formAction;else if(Kp(l)!==null)continue}else r=i.action;typeof r=="function"?n[a+1]=r:(n.splice(a,3),a-=3),vv(n)}}}function SS(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return l=i})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Yp(e){this._internalRoot=e}bd.prototype.render=Yp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,a=Kn();gS(n,a,e,t,null,null)};bd.prototype.unmount=Yp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;gS(e.current,2,null,e,null,null),pd(),t[ir]=null}};function bd(e){this._internalRoot=e}bd.prototype.unstable_scheduleHydration=function(e){if(e){var t=Lv();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Gl.length&&t!==0&&t<Gl[n].priority;n++);Gl.splice(n,0,e),n===0&&yS(e)}};var yv=Sv.version;if(yv!=="19.3.1")throw Error(z(527,yv,"19.3.1"));De.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=oC(t),e=e!==null?Tv(e):null,e=e===null?null:e.stateNode,e};var oT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:oe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Qr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Qr.isDisabled&&Qr.supportsFiber))try{Ds=Qr.inject(oT),Jn=Qr}catch{}var Qr;vd.createRoot=function(e,t){if(!Cv(e))throw Error(z(299));var n=!1,a="",l=e0,o=t0,i=n0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=pS(e,1,!1,null,null,n,a,null,l,o,i,SS),e[ir]=t.current,Pp(e),new Yp(t)};vd.hydrateRoot=function(e,t,n){if(!Cv(e))throw Error(z(299));var a=!1,l="",o=e0,i=t0,r=n0,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=pS(e,1,!0,t,n??null,a,l,s,o,i,r,SS),t.context=hS(null),n=t.current,a=Kn(),a=Wm(a),l=Ql(a),l.callback=null,Zl(n,l,a),n=a,t.current.lanes=n,zs(t,n),Ya(t),e[ir]=t.current,Pp(e),new bd(t)};vd.version="19.3.1"});var TS=za(($N,wS)=>{"use strict";_();function xS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xS)}catch(e){console.error(e)}}xS(),wS.exports=CS()});var RS=za(Cd=>{"use strict";_();var uT=Symbol.for("react.transitional.element"),cT=Symbol.for("react.fragment");function kS(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var l in t)l!=="key"&&(n[l]=t[l])}else n=t;return t=n.ref,{$$typeof:uT,type:e,key:a,ref:t!==void 0?t:null,props:n}}Cd.Fragment=cT;Cd.jsx=kS;Cd.jsxs=kS});var K=za((lM,AS)=>{"use strict";_();AS.exports=RS()});_();var ae=U(Re(),1),T1=U(TS(),1);var ba={};Id(ba,{Accordion:()=>yr,Alert:()=>yo,AlertDialog:()=>Ws,Allocation:()=>Nh,Arrange:()=>kh,ArrowDownIcon:()=>sh,AspectRatio:()=>mu,Attachment:()=>Hr,Avatar:()=>Zn,BackIcon:()=>wl,Badge:()=>nn,Blank:()=>ol,Board:()=>Rh,Box:()=>ho,Breadcrumb:()=>cu,Bubble:()=>zr,Button:()=>I,ButtonGroup:()=>$s,Calendar:()=>oi,CalendarIcon:()=>gr,Card:()=>ri,Carousel:()=>su,Chart:()=>ui,CheckIcon:()=>en,Checkbox:()=>cn,ChevronIcon:()=>sn,ClockIcon:()=>ch,CloseIcon:()=>Cn,Cluster:()=>Lr,CodeBlock:()=>st,Collapsible:()=>vr,Collection:()=>Cu,Combobox:()=>go,Command:()=>bo,CommandIcon:()=>Fs,Confirm:()=>Md,ContextMenu:()=>tu,CopyIcon:()=>Xs,DataTable:()=>tl,DatePicker:()=>Or,DateRange:()=>Rl,Dialog:()=>Rr,Direction:()=>bu,DownIcon:()=>ca,DownloadIcon:()=>oh,Drawer:()=>lu,DropIcon:()=>fT,DropdownMenu:()=>El,Empty:()=>Aa,Estimate:()=>Dh,EyeIcon:()=>Is,Field:()=>qt,FileIcon:()=>Na,FirstIcon:()=>th,Fold:()=>Vn,FoldX:()=>bT,Foresight:()=>Oh,Form:()=>Ol,FormField:()=>kt,FormSection:()=>Su,Fuse:()=>dt,GaugeIcon:()=>Td,Gist:()=>zh,GridIcon:()=>lh,GripIcon:()=>dh,HistoryIcon:()=>fh,HoverCard:()=>Ys,IconButton:()=>el,InfoIcon:()=>br,Inline:()=>et,Input:()=>Ce,InputGroup:()=>xr,InputOTP:()=>wr,Item:()=>pa,Joined:()=>bt,Kbd:()=>Dr,Label:()=>nu,LastIcon:()=>nh,Ledger:()=>kT,ListIcon:()=>Ed,Marker:()=>vu,Menubar:()=>eu,Message:()=>ll,MessageScroller:()=>yu,MoonIcon:()=>rh,MoreIcon:()=>uh,MultiCombobox:()=>Nr,MultiSelect:()=>Ma,NativeSelect:()=>Mr,NavigationMenu:()=>uu,Outcome:()=>Bd,Pagination:()=>Ar,PersonIcon:()=>dT,Picker:()=>kl,PlusIcon:()=>$o,Popover:()=>ti,Pressable:()=>xh,Preview:()=>zd,PrinterIcon:()=>fo,Progress:()=>fa,ProofCompare:()=>Th,Questionnaire:()=>ci,RadioGroup:()=>ni,Repeat:()=>Ch,Resizable:()=>iu,ReturnIcon:()=>Nd,Reveal:()=>Vr,RevisionField:()=>Eh,Rewind:()=>Hh,SNAPPY:()=>Sr,ScrollArea:()=>gu,SearchIcon:()=>mr,Select:()=>Ln,SendIcon:()=>wd,Sentence:()=>fi,Separator:()=>pu,Sheet:()=>au,Sidebar:()=>ou,SidebarIcon:()=>ah,Skeleton:()=>si,SlatsIcon:()=>js,Slider:()=>ka,Spinner:()=>hu,Stack:()=>Ve,StackIcon:()=>Js,Stage:()=>vo,SunIcon:()=>ih,Surface:()=>_n,Switch:()=>dn,Table:()=>li,Tabs:()=>ai,Tape:()=>kr,Textarea:()=>Ml,TimeInput:()=>ii,Toaster:()=>Sh,Toggle:()=>po,ToggleGroup:()=>Er,Tooltip:()=>Ks,Trace:()=>Al,Tradeoff:()=>Bh,TrashIcon:()=>hr,TrayIcon:()=>pr,Tree:()=>Ah,Typography:()=>Br,UpDownIcon:()=>xd,VisuallyHidden:()=>wh,WarnIcon:()=>Tl,Wipe:()=>Od,adjustGuess:()=>i1,carry:()=>Mh,clamp:()=>Me,cx:()=>Se,engineName:()=>sT,loadRustEngine:()=>Wp,makeSpring:()=>Ea,outline:()=>un,rebalance:()=>_r,reducedMotion:()=>Bt,report:()=>Ad,reportWork:()=>yh,rove:()=>Za,rustField:()=>xl,setSoftness:()=>zS,syncSoftness:()=>ei,toast:()=>MT,triple:()=>r1,useCarry:()=>wu,useCheckpoint:()=>Dd,useControlled:()=>le,useDirection:()=>TT,useField:()=>Nl,useGlide:()=>Zs,useHotkey:()=>ru,useIsoLayoutEffect:()=>ee,useMorph:()=>Cr,useSieve:()=>kd,useSpring:()=>zn});_();_();var Sn=U(Re(),1),Se=(...e)=>e.filter(Boolean).join(" "),Me=(e,t,n)=>Math.min(n,Math.max(t,e)),ee=typeof window>"u"?Sn.useEffect:Sn.useLayoutEffect;function le(e,t,n){let[a,l]=(0,Sn.useState)(t),o=e===void 0?a:e,i=(0,Sn.useRef)(n);ee(()=>{i.current=n});let r=(0,Sn.useCallback)(s=>{l(s),i.current?.(s)},[]);return[o,r]}var Sd=8192,iT=()=>Array.from({length:5},()=>new Float32Array(Sd)),[Dt,rn,Wt,Yo,Qo]=iT(),rT=(e,t,n,a)=>{let l=n/a,o=0;for(let i=0;i<a;i++)for(let r=e;r<t;r++)rn[r]+=((Wt[r]-Dt[r])*Yo[r]-rn[r]*Qo[r])*l,Dt[r]+=rn[r]*l;for(let i=e;i<t;i++)Math.abs(Wt[i]-Dt[i])<.002&&Math.abs(rn[i])<.02?(Dt[i]=Wt[i],rn[i]=0):o++;return o},ES=rT,NS=!1,sT=()=>NS?"rust":"js",xl=null;async function Wp(e){try{let t=e instanceof Promise?await(await e).arrayBuffer():e,{instance:n}=await WebAssembly.instantiate(t),a=n.exports,l=[a.x,a.v,a.t,a.k,a.c].map(o=>new Float32Array(a.memory.buffer,o(),Sd));return[Dt,rn,Wt,Yo,Qo].forEach((o,i)=>l[i].set(o)),[Dt,rn,Wt,Yo,Qo]=l,ES=a.step,xl={boxes:new Float32Array(a.memory.buffer,a.boxes(),256*6),hulls:new Float32Array(a.memory.buffer,a.hulls(),6144),cells:new Float32Array(a.memory.buffer,a.cells(),65536),soften:a.soften,run:a.field},NS=!0}catch{return!1}}var Qa=[],yd=[],Zo=new Set,Qp=0,Zp=0,Bt=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,eh=e=>{Dt[e]=Wt[e],rn[e]=0,Zo.delete(e),Qa[e]?.paint(Dt[e],0),Qa[e]?.rest?.()},MS=e=>{let t=Math.min((e-Zp)/1e3||.016666666666666666,.03333333333333333);Zp=e,ES(0,Qa.length,t,8);for(let n of[...Zo])rn[n]===0&&Dt[n]===Wt[n]?eh(n):Qa[n]?.paint(Dt[n],rn[n]);Qp=Zo.size?requestAnimationFrame(MS):0},$p=e=>{if(Bt())return eh(e);Zo.add(e),Qp||(Zp=performance.now()-16,Qp=requestAnimationFrame(MS))};function Ea(e,t,n=420,a=34,l){let o=yd.pop()??Qa.length;if(o>=Sd){let i=e;return{to(r){i=r,t(),l?.()},jump(r){i=r,t()},tune(){},get:()=>i,end(){}}}return Qa[o]={paint:t,rest:l},Dt[o]=Wt[o]=e,rn[o]=0,Yo[o]=n,Qo[o]=a,{to(i){Wt[o]===i&&Dt[o]===i||(Wt[o]=i,$p(o))},jump(i){Dt[o]=Wt[o]=i,rn[o]=0,Zo.delete(o),t()},tune(i,r){Yo[o]=i,Qo[o]=r},get:()=>Dt[o],end(){Zo.delete(o),Qa[o]=void 0,Dt[o]=Wt[o]=rn[o]=0,yd.push(o)}}}function zn(e,t,n=420,a=34,l){let o=(0,Sn.useRef)(-1),i=(0,Sn.useRef)(t),r=(0,Sn.useRef)(l),s=(0,Sn.useRef)({x:e,k:n,c:a}),c=(0,Sn.useRef)(null);return ee(()=>{i.current=t,r.current=l}),ee(()=>{let u=yd.pop()??Qa.length;if(u>=Sd){i.current(s.current.x,0);return}return Qa[u]={paint:(p,f)=>i.current(p,f),rest:()=>r.current?.()},Dt[u]=Wt[u]=s.current.x,rn[u]=0,Yo[u]=s.current.k,Qo[u]=s.current.c,o.current=u,i.current(Dt[u],0),()=>{s.current.x=Wt[u],Zo.delete(u),Qa[u]=void 0,Dt[u]=Wt[u]=rn[u]=0,yd.push(u),o.current=-1}},[]),c.current??={to(u){let p=o.current;if(p<0){s.current.x=u,i.current(u,0),r.current?.();return}Wt[p]=u,$p(p)},jump(u){let p=o.current;if(s.current.x=u,p<0){i.current(u,0);return}Wt[p]=u,eh(p)},kick(u){let p=o.current;p<0||Bt()||(rn[p]+=u,$p(p))},tune(u,p){let f=o.current;f>=0&&(Yo[f]=u,Qo[f]=p)},get(){return o.current<0?s.current.x:Dt[o.current]}}}_();var $a=U(Re(),1);_();var F=U(K(),1),Hn=e=>function({size:n=18,className:a}){return(0,F.jsx)("svg",{className:a?`sl-ico ${a}`:"sl-ico",width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.15,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e})},We=(...e)=>Hn(e.map(t=>(0,F.jsx)("path",{d:t},t))),mr=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,F.jsx)("path",{d:"m16 16 4.2 4.2"})]})),$o=We("M12 5v14","M5 12h14"),en=We("m5 12.5 4.6 4.6L19 7.5"),Cn=We("M6 6l12 12","M18 6 6 18"),sn=We("M9 5.8l5.1 4.9q1.4 1.3 0 2.6L9 18.2"),th=We("M5 5v14","M18 6l-5 5q-1 1 0 2l5 5"),nh=We("M19 5v14","M6 6l5 5q1 1 0 2l-5 5"),wl=We("M15 5.8l-5.1 4.9q-1.4 1.3 0 2.6l5.1 4.9"),ca=We("M5.8 9l4.9 5.1q1.3 1.4 2.6 0L18.2 9"),xd=We("m8 9.5 4-4 4 4","m8 14.5 4 4 4-4"),ah=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("rect",{x:"3.5",y:"5",width:"17",height:"14",rx:"3.5"}),(0,F.jsx)("path",{d:"M9.5 5v14"})]})),pr=We("M4 13.5 6.3 6.6A2.3 2.3 0 0 1 8.5 5h7a2.3 2.3 0 0 1 2.2 1.6L20 13.5V17a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17z","M4 13.5h4.2l1.3 2.3h5l1.3-2.3H20"),lh=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("rect",{x:"4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,F.jsx)("rect",{x:"13.4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,F.jsx)("rect",{x:"4",y:"13.4",width:"6.6",height:"6.6",rx:"2"}),(0,F.jsx)("rect",{x:"13.4",y:"13.4",width:"6.6",height:"6.6",rx:"2"})]})),oh=We("M12 4v11","m7.5 10.8 4.5 4.5 4.5-4.5","M5 19.5h14"),ih=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("circle",{cx:"12",cy:"12",r:"3.8"}),(0,F.jsx)("path",{d:"M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.2 1.2M17.2 17.2l1.2 1.2M5.6 18.4l1.2-1.2M17.2 6.8l1.2-1.2"})]})),rh=We("M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"),hr=We("M4.5 7h15","M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7","m6.5 7 .8 11a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-11"),wd=We("M20 4 10.8 13.2","M20 4l-5.6 16-3.6-6.8L4 9.6z"),Td=We("M5.2 17.5a8.5 8.5 0 1 1 13.6 0","m12 13.5 3.4-4.2"),Ed=We("M9 6.5h11","M9 12h11","M9 17.5h11","M4.6 6.5h.01","M4.6 12h.01","M4.6 17.5h.01"),gr=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("rect",{x:"4",y:"5.5",width:"16",height:"14.5",rx:"3.5"}),(0,F.jsx)("path",{d:"M4 10.2h16M8.5 3.5v3.6M15.5 3.5v3.6"})]})),fo=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("path",{d:"M7.5 8V5.5A1.5 1.5 0 0 1 9 4h6a1.5 1.5 0 0 1 1.5 1.5V8"}),(0,F.jsx)("path",{d:"M7 16.5H6A2.5 2.5 0 0 1 3.5 14v-3.5A2.5 2.5 0 0 1 6 8h12a2.5 2.5 0 0 1 2.5 2.5V14a2.5 2.5 0 0 1-2.5 2.5h-1"}),(0,F.jsx)("rect",{x:"7.5",y:"13.5",width:"9",height:"6.5",rx:"1.5"})]})),dT=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("circle",{cx:"12",cy:"8.2",r:"3.7"}),(0,F.jsx)("path",{d:"M5 19.5c.8-3.3 3.6-5 7-5s6.200 1.700 7 5"})]})),Na=We("M13.5 3.500H8A2.500 2.500 0 0 0 5.500 6v12A2.500 2.500 0 0 0 8 20.500h8a2.500 2.500 0 0 0 2.500-2.500V8.500z","M13.500 3.500v5h5"),Xs=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("rect",{x:"8.500",y:"8.500",width:"11.500",height:"11.500",rx:"3"}),(0,F.jsx)("path",{d:"M15.500 5.200A2.500 2.500 0 0 0 13.300 4H6.500A2.500 2.500 0 0 0 4 6.500v6.800a2.500 2.500 0 0 0 1.200 2.200"})]})),Tl=We("M12 8.500v4.500","M12 16.500h.01","M10.200 4.800 3.300 16.700A2 2 0 0 0 5 19.700h14a2 2 0 0 0 1.700-3L13.800 4.800a2.100 2.100 0 0 0-3.600 0z"),sh=We("M12 5v14","m6.500 13.500 5.500 5.500 5.500-5.500"),Is=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("path",{d:"M2.800 12S6 5.800 12 5.800 21.200 12 21.200 12 18 18.200 12 18.200 2.800 12 2.800 12z"}),(0,F.jsx)("circle",{cx:"12",cy:"12",r:"2.800"}),(0,F.jsx)("path",{className:"slash",d:"M4.500 19.500 19.500 4.500"})]})),fT=We("M12 3.500s6 6.300 6 10.500a6 6 0 0 1-12 0c0-4.200 6-10.500 6-10.500z"),uh=We("M6 12h.01","M12 12h.01","M18 12h.01"),js=Hn((0,F.jsxs)("g",{fill:"currentColor",stroke:"none",transform:"skewX(-10) translate(2 0)",children:[(0,F.jsx)("rect",{x:"3",y:"6",width:"5",height:"15",rx:"2.5",opacity:".55"}),(0,F.jsx)("rect",{x:"10",y:"3",width:"5",height:"18",rx:"2.5"}),(0,F.jsx)("rect",{x:"17",y:"3",width:"5",height:"12",rx:"2.5",opacity:".75"})]})),Js=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("path",{d:"M3 8q-1-1 0-1.5l8-4q1-.5 2 0l8 4q1 .5 0 1.5l-8 4q-1 .5-2 0z",fill:"currentColor",fillOpacity:".18"}),(0,F.jsx)("path",{d:"m3 12 8 4q1 .5 2 0l8-4m-18 5 8 4q1 .5 2 0l8-4"})]})),Fs=We("M8.5 8.5h-3a3 3 0 1 1 3-3v13a3 3 0 1 1-3-3h13a3 3 0 1 1-3 3v-13a3 3 0 1 1 3 3z"),Nd=We("M20 5v6q0 4-4 4H4","m9 9-5 5q-1 1 0 2l5 5"),br=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("rect",{x:"3",y:"3",width:"18",height:"18",rx:"7",fill:"currentColor",fillOpacity:".14"}),(0,F.jsx)("path",{d:"M12 11v5m0-9v.2"})]})),ch=Hn((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,F.jsx)("path",{d:"M12 6.5V12l4 2.5"})]})),dh=We("M9 6h.01","M15 6h.01","M9 12h.01","M15 12h.01","M9 18h.01","M15 18h.01"),fh=We("M4 4.5v4.500h4.500","M4.600 9A8.300 8.300 0 1 1 3.700 13","M12 7.800V12l3 2");_();var Gt=U(Re(),1);_();var OS=new Float32Array(65536),mh=new Float32Array(256*6),BS=new Float32Array(6144),Wo=.42;function zS(e){e===Wo||!(e>=0&&e<=1)||(Wo=e,VS=HS())}var ei=e=>zS(parseFloat(getComputedStyle(e).getPropertyValue("--sl-soft")||"0.42"));function DS(e,t,n,a){let l=n[a+4],o=Math.abs(e-n[a])-n[a+2]+l,i=Math.abs(t-n[a+1])-n[a+3]+l;if(o<=0||i<=0)return Math.max(o,i)-l;let r=o*o,s=i*i;return Math.sqrt(Math.sqrt(r*r+s*s))*Wo+Math.sqrt(r+s)*(1-Wo)-l}function mT(e,t,n,a,l,o,i){for(let r=0;r<a;r++)for(let s=0;s<n;s++){let c=o+s*l,u=i+r*l,p=1e6,f=1e6;for(let d=0;d<e*6;d+=6){let g=DS(c,u,mh,d),w=mh[d+5],E=Math.max(w-Math.abs(p-g),0);p=Math.min(p,g)-E*E/w/4}for(let d=0;d<t*6;d+=6)f=Math.min(f,DS(c,u,BS,d));OS[r*n+s]=Math.max(p,f)}return OS}function pT(e,t){let n=(o,i)=>Math.abs(o-i)<.6,a=(o,i,r,s,c)=>{let u=[];for(let p of[...o].sort((f,d)=>n(f[s],d[s])?f[i]-d[i]:f[s]-d[s])){let f=u.find(d=>n(d[s],p[s])&&n(d[c],p[c])&&p[i]-d[i]-d[r]<Math.min(d.k,p.k)/3.2&&p[i]>=d[i]);f?f[r]=Math.max(p[i]+p[r],f[i]+f[r])-f[i]:u.push({...p})}return u},l=a(e,"x","w","y","h");return t?l:a(l,"y","h","x","w")}var hT=[[],[3,0],[0,1],[3,1],[1,2],[3,0,1,2],[0,2],[3,2],[2,3],[2,0],[0,1,2,3],[2,1],[1,3],[1,0],[0,3],[]],HS=()=>Array.from({length:9},(e,t)=>{let n=t/8*(Math.PI/2),a=Math.cos(n),l=Math.sin(n),o=1/((a**4+l**4)**.25*Wo+1-Wo);return[a*o,l*o]}),VS=HS();function gT(e){let t=Math.min(e.r,e.w/2,e.h/2),n=i=>i.toFixed(2),a=[],l=(i,r,s)=>{for(let[c,u]of VS){let[p,f]=s(c,u);a.push([i+p*t,r+f*t])}};l(e.x+e.w-t,e.y+e.h-t,(i,r)=>[i,r]),l(e.x+t,e.y+e.h-t,(i,r)=>[-r,i]),l(e.x+t,e.y+t,(i,r)=>[-i,-r]),l(e.x+e.w-t,e.y+t,(i,r)=>[r,-i]);let o=`M${n(a[0][0])} ${n(a[0][1])}`;for(let i=0;i<4;i++){i&&(o+=`L${n(a[i*9][0])} ${n(a[i*9][1])}`);for(let r=0;r<8;r++){let s=i*9+r,c=a[r?s-1:s],u=a[s],p=a[s+1],f=a[r<7?s+2:s+1];o+=`C${n(u[0]+(p[0]-c[0])/6)} ${n(u[1]+(p[1]-c[1])/6)} ${n(p[0]-(f[0]-u[0])/6)} ${n(p[1]-(f[1]-u[1])/6)} ${n(p[0])} ${n(p[1])}`}}return o+"Z"}function un(e,t=!1){let n=pT(e,t),a=Math.min(n.length,256);if(!a)return"";let l=(v,C)=>(!t||Math.min(v.y+v.h,C.y+C.h)-Math.max(v.y,C.y)>0)&&Math.max(v.x-C.x-C.w,C.x-v.x-v.w,v.y-C.y-C.h,C.y-v.y-v.h)<Math.min(v.k,C.k)/2;if(!n.some((v,C)=>n.some((T,O)=>O<C&&l(v,T))))return n.slice(0,a).map(gT).join("");let o=1/0,i=1/0,r=-1/0,s=-1/0;for(let v=0;v<a;v++){let C=n[v];o=Math.min(o,C.x),i=Math.min(i,C.y),r=Math.max(r,C.x+C.w),s=Math.max(s,C.y+C.h)}let c=14,u=r-o+c*2,p=s-i+c*2,f=Math.max(1.5,Math.sqrt(u*p/3e4)),d=Math.ceil(u/f)+1,g=Math.ceil(p/f)+1,w=o-c,E=i-c;if(d*g>65536)return"";let h=xl?.boxes??mh;for(let v=0;v<a;v++){let C=n[v],T=v*6,O=C.w/2,B=C.h/2;h[T]=C.x+O,h[T+1]=C.y+B,h[T+2]=O,h[T+3]=B,h[T+4]=Math.min(C.r,O,B),h[T+5]=Math.max(C.k,.01)}let b=xl?.hulls??BS,S=0,y=(v,C)=>{if(S>=1024)return;let T=Math.min(v.x,C.x),O=Math.min(v.y,C.y),B=(Math.max(v.x+v.w,C.x+C.w)-T)/2,D=(Math.max(v.y+v.h,C.y+C.h)-O)/2;b.set([T+B,O+D,B,D,Math.min(Math.max(v.r,C.r),Math.max(Math.min(v.w,v.h),Math.min(C.w,C.h))/2),0],S++*6)};for(let v=0;v<a;v++){let C=n[v];y(C,C);for(let T=0;T<v;T++){let O=n[T];l(C,O)&&y(C,O)}}let x;xl?(xl.soften(Wo),xl.run(a,S,d,g,f,w,E),x=xl.cells):x=mT(a,S,d,g,f,w,E);let R=new Map;for(let v=0;v<g-1;v++)for(let C=0;C<d-1;C++){let T=v*d+C,O=(x[T]<0?1:0)|(x[T+1]<0?2:0)|(x[T+d+1]<0?4:0)|(x[T+d]<0?8:0);if(O===0||O===15)continue;let B=[T*2,(T+1)*2+1,(T+d)*2,T*2+1],D=hT[O];for(let A=0;A<D.length;A+=2)R.set(B[D[A]],B[D[A+1]])}let N=v=>{let C=v>>1,T=C%d,O=(C-T)/d,B=x[C],D=x[v&1?C+d:C+1],A=B/(B-D);return v&1?[w+T*f,E+(O+A)*f]:[w+(T+A)*f,E+O*f]},M="";for(let v of R.keys()){if(!R.has(v))continue;let C=[];for(let D=v;D!==void 0&&R.has(D);){C.push(N(D));let A=R.get(D);R.delete(D),D=A}let T=C.filter((D,A)=>{let V=C[(A||C.length)-1],X=C[(A+1)%C.length];return Math.abs((D[0]-V[0])*(X[1]-V[1])-(D[1]-V[1])*(X[0]-V[0]))>.02});if(T.length<3)continue;let O=D=>D.toFixed(1),B=D=>{let A=T[D],V=T[(D+1)%T.length];return`${O((A[0]+V[0])/2)} ${O((A[1]+V[1])/2)}`};M+=`M${B(T.length-1)}`+T.map((D,A)=>`Q${O(D[0])} ${O(D[1])} ${B(A)}`).join("")+"Z"}return M}var mo=U(K(),1);function bt({open:e,onClose:t,anchor:n,copy:a,children:l,label:o,role:i,id:r,align:s="start",flush:c,className:u,focus:p,tone:f="plain",reserveBelow:d}){let[g,w]=(0,Gt.useState)(e);e&&!g&&w(!0);let E=(0,Gt.useRef)(null),h=(0,Gt.useRef)(null),b=(0,Gt.useRef)(null),S=(0,Gt.useRef)(null),y=(0,Gt.useRef)(null),x=(0,Gt.useRef)(null),R=(0,Gt.useRef)(null),N=(0,Gt.useRef)(t),M=(0,Gt.useRef)(null);(0,Gt.useLayoutEffect)(()=>{N.current=t});let v=()=>{let T=R.current,O=Me(x.current?.get()??0,0,1);if(!T||!y.current||!S.current)return;let{a:B,p:D}=T,A=(de,ut)=>de+(ut-de)*O,V={x:A(B.x,D.x),y:A(B.y,D.y),w:Math.max(A(B.w,D.w),1),h:Math.max(A(B.h,D.h),1),r:A(B.r,D.r),k:D.k};c&&n.current&&n.current.style.setProperty("--sl-seam",Math.max(0,B.r-O*D.h)+"px");let X=c?un([{x:B.x,y:Math.min(B.y,V.y),w:B.w,h:Math.max(B.y+B.h,V.y+V.h)-Math.min(B.y,V.y),r:B.r,k:0}]):a===null?un([V]):un([B,V]);y.current.setAttribute("d",X),S.current.style.clipPath=`path("${X}")`,h.current&&(h.current.style.opacity=String(Me((O-.25)/.5,0,1)))},C=T=>{let O=n.current,B=E.current,D=h.current;if(!O||!B||!D)return;let A=c?0:a===null?4:2,V=document.documentElement.clientWidth,X=window.visualViewport,de=X?.offsetTop??0,ut=de+(X?.height??innerHeight),ye=10;if(T.bottom<de||T.top>ut||T.right<0||T.left>V){B.dataset.open==="true"&&N.current();return}D.style.removeProperty("--sl-room"),D.style.width=c?`${T.width}px`:"";let En=ut-T.bottom-A-ye,tt=T.top-de-A-ye,Wn=D.scrollHeight,xe=En<Math.min(Wn,440)&&tt>En;D.style.setProperty("--sl-room",Me(xe?tt:En,0,440)+"px"),B.dataset.side=xe?"above":"below",c&&(O.dataset.join=B.dataset.side);let{width:Vt,height:It}=D.getBoundingClientRect();d&&B.dataset.open==="true"&&O.parentElement?.style.setProperty("--sl-spread",xe?"0px":It+A+4+"px");let nt=s==="end"!=(getComputedStyle(O).direction==="rtl"),Nn=c?T.left:Me(s==="center"?T.left+T.width/2-Vt/2:nt?T.right-Vt:T.left,ye,Math.max(ye,V-Vt-ye)),j=xe?T.top-A-It:T.bottom+A,ie=Math.min(T.left,Nn)-24,Le=Math.min(T.top,j)-24;B.style.left=`${ie}px`,B.style.top=`${Le}px`,B.style.width=`${Math.max(T.right,Nn+Vt)-ie+24}px`,B.style.height=`${Math.max(T.bottom,j+It)-Le+24}px`,D.style.left=`${Nn-ie}px`,D.style.top=`${j-Le}px`,b.current&&Object.assign(b.current.style,{left:`${T.left-ie}px`,top:`${T.top-Le}px`,width:`${T.width}px`,height:`${T.height}px`,fontSize:getComputedStyle(O).fontSize,fontWeight:getComputedStyle(O).fontWeight,letterSpacing:getComputedStyle(O).letterSpacing}),ei(O);let jt=getComputedStyle(O),Tt=Math.min(parseFloat(xe?jt.borderBottomLeftRadius:jt.borderTopLeftRadius)||18,T.height/2),Xe=parseFloat(getComputedStyle(D).borderTopLeftRadius)||22;R.current={a:{x:T.left-ie,y:T.top-Le,w:T.width,h:T.height,r:Tt,k:34},p:{x:Nn-ie,y:j-Le,w:Vt,h:It,r:Xe,k:30}},v()};return(0,Gt.useLayoutEffect)(()=>{if(!g||!n.current)return;let T=E.current,O=n.current;T.showPopover?.(),x.current=Ea(0,v,600,47,()=>{x.current?.get()===0&&w(!1)});let B=O.getBoundingClientRect();C(B);let D=0,A=!1,V=()=>{A=!0},X=()=>{let ut=O.getBoundingClientRect();(A||B.x!==ut.x||B.y!==ut.y||B.width!==ut.width||B.height!==ut.height)&&(B=ut,A=!1,C(B)),D=requestAnimationFrame(X)};D=requestAnimationFrame(X);let de=new ResizeObserver(V);return de.observe(h.current),window.visualViewport?.addEventListener("resize",V),window.visualViewport?.addEventListener("scroll",V),window.addEventListener("resize",V),()=>{cancelAnimationFrame(D),de.disconnect(),window.visualViewport?.removeEventListener("resize",V),window.visualViewport?.removeEventListener("scroll",V),window.removeEventListener("resize",V),d&&O.parentElement?.style.removeProperty("--sl-spread"),c&&(delete O.dataset.join,O.style.removeProperty("--sl-seam")),x.current?.end(),x.current=null,T.isConnected&&T.hidePopover?.()}},[g]),(0,Gt.useLayoutEffect)(()=>{if(d){let B=n.current?.parentElement;e?R.current&&E.current?.dataset.side==="below"&&B?.style.setProperty("--sl-spread",R.current.p.h+6+"px"):B?.style.removeProperty("--sl-spread")}x.current?.tune(e?600:760,e?47:52),x.current?.to(e?1:0);let T=h.current,O=B=>T?.querySelector(B);if(e&&p&&T&&!T.contains(document.activeElement)){M.current=n.current?.matches("button,a,input")?n.current:document.activeElement,(O("[data-autofocus], [data-d][tabindex='0'], [aria-selected=true]:is(button, a):not(:disabled)")??O("button:not(:disabled), a[href], input:not(:disabled), [tabindex='0']"))?.focus({preventScroll:!0});let B=document.activeElement;B instanceof HTMLElement&&T.contains(B)&&T.scrollHeight>T.clientHeight&&(T.scrollTop=B.offsetTop-(T.clientHeight-B.offsetHeight)/2)}!e&&M.current&&((E.current?.contains(document.activeElement)||document.activeElement===document.body)&&M.current.focus({preventScroll:!0}),M.current=null)},[e,g,p]),(0,Gt.useEffect)(()=>{if(!e)return;let T=B=>{let D=B.target;!n.current?.contains(D)&&!E.current?.contains(D)&&N.current()},O=B=>{B.target instanceof Element&&B.target.closest("[data-escape-local]")||B.key!=="Escape"||B.defaultPrevented||E.current?.querySelector(".sl-join[data-open=true]")||(B.preventDefault(),B.stopPropagation(),N.current(),(M.current??(n.current?.matches("button, a, input")?n.current:n.current?.querySelector("input:not([type=hidden])")??n.current?.querySelector("button")))?.focus({preventScroll:!0}))};return addEventListener("focusin",T,!0),addEventListener("pointerdown",T,!0),addEventListener("keydown",O,!0),()=>{removeEventListener("focusin",T,!0),removeEventListener("pointerdown",T,!0),removeEventListener("keydown",O,!0)}},[e,n]),g?(0,mo.jsxs)("div",{ref:E,popover:"manual",className:"sl-join","data-open":e,"data-flush":c||void 0,"data-tone":f,children:[(0,mo.jsx)("svg",{"aria-hidden":"true",children:(0,mo.jsx)("path",{ref:y})}),(0,mo.jsxs)("div",{ref:S,className:"sl-join-clip",children:[a!==void 0&&(0,mo.jsx)("div",{ref:b,className:"sl-join-face","aria-hidden":"true",onPointerDown:T=>T.preventDefault(),onClick:t,children:a}),(0,mo.jsx)("div",{ref:h,id:r,role:i,"aria-label":o,className:Se("sl-join-panel",u),inert:!e,children:l})]})]}):null}var Za=(e,t="button:not(:disabled), a[href]")=>{let n=[...e.currentTarget.querySelectorAll(t)],a=n.indexOf(document.activeElement),l={ArrowDown:a+1,ArrowUp:a-1,Home:0,End:n.length-1}[e.key];l===void 0||!n.length||(e.preventDefault(),n[(l+n.length)%n.length].focus())};var ot=U(K(),1);function Vn({open:e,children:t,className:n,...a}){return(0,ot.jsx)("div",{...a,className:Se("sl-fold",n),inert:!e,"data-open":e,children:(0,ot.jsx)("div",{children:t})})}function bT({open:e,children:t}){return(0,ot.jsx)("span",{className:"sl-foldx","data-open":e,children:(0,ot.jsx)("span",{children:t})})}function LS({label:e,children:t,on:n,set:a}){let l=(0,$a.useId)();return(0,ot.jsxs)("div",{children:[(0,ot.jsxs)("button",{type:"button",className:"sl-head","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:[(0,ot.jsx)("span",{children:e}),(0,ot.jsx)(sn,{size:16,className:"sl-turn"})]}),(0,ot.jsx)(Vn,{open:n,id:l,children:(0,ot.jsx)("div",{className:"sl-in",children:t})})]})}function vr({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=le(n,a,l);return(0,ot.jsx)("div",{className:"sl-list-box",children:(0,ot.jsx)(LS,{label:e,on:o,set:i,children:t})})}function yr({items:e,multiple:t,value:n,defaultValue:a=[],onValueChange:l}){let[o,i]=le(n,a,l);return(0,ot.jsx)("div",{className:"sl-list-box",children:e.map(r=>(0,ot.jsx)(LS,{label:r.label,on:o.includes(r.value),set:s=>i(s?t?[...o,r.value]:[r.value]:o.filter(c=>c!==r.value)),children:r.content},r.value))})}function Ks({children:e,text:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=le(n,a,l),r=(0,$a.useRef)(null),s=(0,$a.useId)(),c=(0,$a.useRef)(void 0),u=(p,f)=>{clearTimeout(c.current),c.current=setTimeout(()=>i(p),f)};return(0,$a.useEffect)(()=>()=>clearTimeout(c.current),[]),(0,ot.jsxs)(ot.Fragment,{children:[(0,ot.jsx)("button",{ref:r,type:"button",className:"sl-term","aria-describedby":o?s:void 0,onPointerEnter:p=>p.pointerType==="mouse"&&u(!0,180),onPointerLeave:()=>u(!1,80),onFocus:p=>p.currentTarget.matches(":focus-visible")&&u(!0,0),onBlur:()=>u(!1,0),onClick:()=>u(!0,0),children:e}),(0,ot.jsx)(bt,{open:o,onClose:()=>i(!1),anchor:r,copy:e,id:s,role:"tooltip",align:"center",tone:"ink",className:"sl-tip",children:t})]})}function ti({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l,before:o,after:i}){let[r,s]=le(n,a,l),c=(0,$a.useRef)(null),u=(0,$a.useId)();return(0,ot.jsxs)("span",{children:[o,(0,ot.jsx)("button",{ref:c,type:"button",className:"sl-term sl-term-pill","aria-expanded":r,"aria-controls":r?u:void 0,onClick:()=>s(!r),children:e}),i,(0,ot.jsx)(bt,{open:r,onClose:()=>s(!1),anchor:c,copy:e,id:u,role:"dialog",className:"sl-pop",children:t})]})}var Ys=ti;_();var ft=U(Re(),1);_();var da=U(Re(),1);var Wa=U(K(),1),Sr="linear(0, 0.022, 0.078, 0.155, 0.244, 0.338, 0.431, 0.52, 0.602, 0.676, 0.741, 0.798, 0.846, 0.886, 0.918, 0.945, 0.965, 0.981, 0.993, 1.002, 1.008, 1.012, 1.014, 1.015, 1.015, 1.015, 1.014, 1.012, 1.011, 1.009, 1.008, 1.007, 1.006, 1.004, 1.004, 1.003, 1)";function Cr(e){let t=(0,da.useRef)(null),n=(0,da.useRef)(0),a=(0,da.useRef)(void 0),l=(0,da.useRef)(e);return ee(()=>{let o=t.current;if(!o)return;let i=a.current?.playState==="running",r=i?o.getBoundingClientRect().width:n.current;if(l.current===e){i||(n.current=o.offsetWidth);return}l.current=e,a.current?.cancel();let s=n.current=o.offsetWidth;r&&Math.abs(r-s)>1&&!Bt()&&(a.current=o.animate([{width:`${r}px`},{width:`${s}px`}],{duration:480,easing:Sr}))}),t}var Qs=(e,t)=>{let n=0,a=0;for(let l=e;l&&l!==t&&(n+=l.offsetLeft,a+=l.offsetTop,!!t.contains(l.offsetParent));l=l.offsetParent);return{x:n,y:a,w:e.offsetWidth,h:e.offsetHeight}};function dt({at:e,one:t,rows:n,runs:a,radius:l=999,reach:o=42,trace:i="hover",className:r="",children:s}){let c=(0,da.useRef)(null),u=(0,da.useRef)(null),p=(0,da.useRef)(null),f=(0,da.useRef)(null),d=f.current??={bodies:new Map,bands:new Map,trip:null,hint:null,over:null,due:!1,dead:!1,stamp:-1e9,r:l},g=(x,R,N)=>{let M=x.w*R,v=x.h*R;return{x:x.x+x.w/2-M/2,y:x.y+x.h/2-v/2,w:M,h:v,r:d.r*R,k:N}},w=()=>{if(d.due=!1,d.dead||!c.current)return;let x=[];if(d.trip){let[N,M,v,C,T,O]=d.trip.map(A=>A.get()),B=Math.hypot(T-N,O-M),D=Math.min(B/(C*2.4),1);x.push(g({x:N,y:M,w:v,h:C},1-D*.07,o+14)),B>1&&x.push(g({x:T,y:O,w:v,h:C},1-D*.42,o+14))}else if(a)for(let N of d.bands.values())N.w.get()>3&&x.push({x:N.x.get(),y:N.y,w:N.w.get(),h:N.h,r:d.r,k:o});else for(let N of d.bodies.values()){let M=N.size.get();M>.04&&x.push(g(N.box,M,o))}let R=un(x,n);if(c.current.setAttribute("d",R),p.current&&(p.current.style.clipPath=R?`path("${R}")`:"inset(100%)"),u.current&&d.hint){let[N,M,v,C,T]=d.hint.map(B=>B.get()),O=i==="focus"?5:0;u.current.setAttribute("d",T<.02?"":un([g({x:N+O,y:M+O,w:v-O*2,h:C-O*2},1,0)])),u.current.style.opacity=String(Math.min(Math.max(T,0),1))}},E=()=>{d.due||(d.due=!0,queueMicrotask(w))},h=()=>c.current?.ownerSVGElement?.parentElement??null,b=x=>{let R=h();if(!R)return;ei(R);let N=parseFloat(getComputedStyle(R).getPropertyValue("--sl-fuse-r"));d.r=Number.isFinite(N)?Math.max(0,N):l;let M=[...R.querySelectorAll('[data-fuse="true"]')].filter(v=>v.closest("[data-fuse-root]")===R);if(t){let v=M[0];if(!v){d.trip?.forEach(B=>B.end()),d.trip=null,E();return}let C=Qs(v,R),T=[C.x,C.y,C.w,C.h,C.x,C.y];d.trip||(d.trip=T.map((B,D)=>Ea(B,E,D>3?260:480,D>3?32:42)));let O=Math.abs(d.trip[0].get()-C.x)<6||Math.abs(d.trip[1].get()-C.y)<6;x&&!O&&d.trip.forEach((B,D)=>B.jump([C.x+C.w*.08,C.y+C.h*.08,C.w*.84,C.h*.84,C.x+C.w*.08,C.y+C.h*.08][D])),d.trip.forEach((B,D)=>x?B.to(T[D]):B.jump(T[D]))}else if(a){let v=new Map;for(let D of M){let A=Qs(D,R),V=v.get(A.y);if(!V)v.set(A.y,A);else{let X=Math.max(V.x+V.w,A.x+A.w);V.x=Math.min(V.x,A.x),V.w=X-V.x}}let C=[...d.bands.values()].filter(D=>!D.going).map(D=>D.y),T=Math.min(...C),O=C.length>0;for(let[D,A]of v){let V=d.bands.get(D);if(V){V.going=!1,V.h=A.h,x?(V.x.to(A.x),V.w.to(A.w)):(V.x.jump(A.x),V.w.jump(A.w));continue}let X=O&&D<T,de={x:Ea(x&&X?A.x+A.w:A.x,E,520,46),w:Ea(x&&O?0:A.w,E,520,46,()=>{de.going&&de.w.get()<1&&(de.x.end(),de.w.end(),d.bands.delete(D),E())}),y:D,h:A.h,going:!1};d.bands.set(D,de),de.x.to(A.x),de.w.to(A.w)}let B=Math.min(...v.keys());for(let[D,A]of d.bands)if(!v.has(D)&&!A.going){if(!x||!v.size){A.x.end(),A.w.end(),d.bands.delete(D);continue}A.going=!0,D<B&&A.x.to(A.x.get()+A.w.get()),A.w.to(0)}}else{for(let v of M){let C=d.bodies.get(v),T=Qs(v,R);if(C)C.box=T,C.size.to(1);else{let O=Ea(x?.8:1,E,420,36,()=>{O.get()===0&&(O.end(),d.bodies.delete(v),E())});d.bodies.set(v,{box:T,size:O}),O.to(1)}}for(let[v,C]of d.bodies)M.includes(v)||(x&&v.isConnected?(C.box=Qs(v,R),C.size.to(0)):(C.size.end(),d.bodies.delete(v)))}E()},S=x=>{let R=h();if(!R||d.over===x)return;d.over=x;let N=x&&(i==="focus"||x.dataset.fuse!=="true");if(N){let M=Qs(x,R),v=[M.x,M.y,M.w,M.h];d.hint||(d.hint=[...v,0].map((T,O)=>Ea(T,E,O===4?300:520,O===4?30:40)));let C=d.hint[4].get()<.05||Math.abs(d.hint[1].get()-M.y)>6&&Math.abs(d.hint[0].get()-M.x)>6;v.forEach((T,O)=>C?d.hint[O].jump(T):d.hint[O].to(T))}d.hint?.[4].to(N?1:0)},y=(0,da.useRef)(!1);return ee(()=>{d.stamp=performance.now();let x=d.over;x&&i==="hover"&&x.dataset.fuse==="true"&&d.hint?.[4].to(0),b(y.current&&!Bt()),y.current=!0},[e]),ee(()=>{d.dead=!1;let x=h();x.setAttribute("data-fuse-root","");let R=new ResizeObserver(()=>{if(b(!t||performance.now()-d.stamp<700),d.over&&i==="focus"){let A=d.over;d.over=null,S(A)}});R.observe(x);let N=new Set,M=()=>{for(let A of x.querySelectorAll("[data-fuse]"))N.has(A)||(N.add(A),R.observe(A))};M();let v=new MutationObserver(A=>{A.some(V=>V.type==="attributes")&&b(!1),A.some(V=>V.type==="childList")&&M()});v.observe(x.ownerDocument.documentElement,{attributes:!0,attributeFilter:["data-corners","data-style","data-density"]}),v.observe(x,{childList:!0,subtree:!0});let C=A=>{let V=A?.closest?.("[data-fuse]")??null;return V&&V.closest("[data-fuse-root]")===x&&!V.querySelector(":scope > :disabled")?V:null},T=A=>{A.pointerType==="mouse"&&S(C(A.target))},O=()=>S(null),B=A=>{let V=C(A.target);for(let X=A.target;!V&&X&&X!==x;X=X.parentElement){let de=X.closest("[data-fuse]");de?.closest("[data-fuse-root]")===x?V=de:X=de?.closest("[data-fuse-root]")??X}S(V)},D=A=>{x.contains(A.relatedTarget)||S(null)};return i==="hover"&&(x.addEventListener("pointerover",T),x.addEventListener("pointerleave",O)),i==="focus"&&(x.addEventListener("focusin",B),x.addEventListener("focusout",D)),()=>{d.dead=!0,R.disconnect(),v.disconnect(),x.removeEventListener("pointerover",T),x.removeEventListener("pointerleave",O),x.removeEventListener("focusin",B),x.removeEventListener("focusout",D),d.trip?.forEach(A=>A.end()),d.trip=null,d.hint?.forEach(A=>A.end()),d.hint=null,d.over=null,d.bodies.forEach(A=>A.size.end()),d.bodies.clear(),d.bands.forEach(A=>{A.x.end(),A.w.end()}),d.bands.clear(),y.current=!1}},[]),(0,Wa.jsxs)(Wa.Fragment,{children:[(0,Wa.jsxs)("svg",{className:`sl-fuse ${r}`,"data-ink":!!s||void 0,"aria-hidden":"true",children:[i!=="focus"&&(0,Wa.jsx)("path",{ref:u,className:"sl-ghost"}),(0,Wa.jsx)("path",{ref:c,className:"sl-body"}),i==="focus"&&(0,Wa.jsx)("path",{ref:u,className:"sl-ghost","data-trace":"focus"})]}),s&&(0,Wa.jsx)("div",{ref:p,className:"sl-ink","aria-hidden":"true",style:{clipPath:"inset(100%)"},children:s})]})}function Zs(e){let t=(0,da.useRef)(null),n=(0,da.useRef)(new Map);return ee(()=>{let a=new Map;for(let l of t.current?.querySelectorAll(":scope > [data-key]")??[]){let o=l.dataset.key,i=l.offsetLeft,r=l.offsetTop,s=n.current.get(o);a.set(o,[i,r]),!(Bt()||!n.current.size)&&(s?(s[0]!==i||s[1]!==r)&&l.animate([{transform:`translate(${s[0]-i}px, ${s[1]-r}px)`},{transform:"none"}],{duration:380,easing:Sr}):l.animate([{opacity:0,transform:"scale(.85)"},{opacity:1,transform:"none"}],{duration:260,easing:Sr}))}n.current=a},[e]),t}var q=U(K(),1);function I({tone:e="plain",icon:t,onRun:n,onClick:a,className:l,children:o,disabled:i,...r}){let[s,c]=(0,ft.useState)({}),u=(0,ft.useRef)(void 0),p=(0,ft.useRef)(!0),f=s.busy?"busy":s.said?`said ${s.said}`:"rest",d=Cr(f);return(0,ft.useEffect)(()=>(p.current=!0,()=>{p.current=!1,clearTimeout(u.current)}),[]),(0,q.jsxs)("button",{type:"button",...r,ref:n?d:r.ref,disabled:i,className:Se("sl-btn",l),"data-tone":s.bad?"danger":e,"data-state":s.said?s.bad?"bad":"good":void 0,"aria-busy":s.busy||void 0,onClick:async g=>{if(s.busy){g.preventDefault();return}if(a?.(g),!n||g.defaultPrevented)return;clearTimeout(u.current),c({busy:!0});let w;try{w={said:await n()||void 0}}catch(E){w={bad:!0,said:E instanceof Error?E.message:"That did not work"}}p.current&&(c(w),w.said&&(u.current=setTimeout(()=>c({}),w.bad?6e3:2600)))},children:[(0,q.jsxs)("span",{className:f==="rest"?"sl-face":"sl-face sl-swap",children:[s.busy?(0,q.jsx)("i",{className:"sl-ring"}):s.said?s.bad?(0,q.jsx)(Tl,{size:16}):(0,q.jsx)(en,{size:16,className:"sl-draw"}):t,s.busy?(0,q.jsx)("span",{className:"sl-vh",children:"Working"}):s.said??o]},f),n&&(0,q.jsx)("span",{className:"sl-vh",role:"status",children:s.said})]})}function el({icon:e,label:t,reveal:n,className:a,...l}){return(0,q.jsx)(I,{...l,"aria-label":t,title:n?void 0:t,className:Se("sl-icon",a),icon:e,children:n&&(0,q.jsx)("span",{className:"sl-foldx","aria-hidden":!0,children:(0,q.jsx)("span",{children:(0,q.jsx)("span",{children:t})})})})}function $s({label:e,children:t}){return(0,q.jsx)("div",{className:"sl-group",role:"group","aria-label":e,children:t})}function po({pressed:e,defaultPressed:t=!1,onPressedChange:n,...a}){let[l,o]=le(e,t,n);return(0,q.jsx)(I,{...a,className:Se("sl-toggle",a.className),"aria-pressed":l,onClick:i=>{a.onClick?.(i),i.defaultPrevented||o(!l)}})}function Md({label:e,icon:t,question:n="Are you sure?",confirm:a="Yes",keep:l="Cancel",done:o="Done",onConfirm:i,onUndo:r,disabled:s}){let[c,u]=(0,ft.useState)("idle"),p=Cr(c),f=(0,ft.useRef)(!1),d=w=>{f.current=!0,u(w)};(0,ft.useEffect)(()=>{f.current&&p.current?.querySelector("button")?.focus({preventScroll:!0})},[c,p]);let g=async()=>{d("busy");try{await i(),d("done")}catch{d("bad")}};return(0,q.jsxs)("span",{ref:p,className:"sl-confirm",role:"group","aria-label":e,"data-mode":c,onKeyDown:w=>{w.key==="Escape"&&c==="ask"&&(w.stopPropagation(),d("idle"))},children:[(0,q.jsx)("span",{role:"status",className:"sl-vh",children:{idle:"",ask:n,busy:"Working",done:o,bad:"That did not work"}[c]}),(0,q.jsxs)("span",{className:f.current?"sl-face sl-swap":"sl-face",children:[c==="idle"&&(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"danger",disabled:s,onClick:()=>d("ask"),children:(0,q.jsxs)("span",{className:"sl-face",children:[t,e]})}),c==="ask"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{"aria-hidden":!0,children:n}),(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>d("idle"),children:l}),(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",onClick:g,children:a})]}),c==="busy"&&(0,q.jsx)("span",{"aria-hidden":!0,children:(0,q.jsx)("i",{className:"sl-ring"})}),c==="done"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)("span",{"aria-hidden":!0,className:"sl-ok",children:[(0,q.jsx)(en,{size:16,className:"sl-draw"}),o]}),r&&(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>{r(),d("idle")},children:"Undo"})]}),c==="bad"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{"aria-hidden":!0,children:"That did not work"}),(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>d("ask"),children:"Try again"})]})]},c)]})}function Ws({description:e,label:t,icon:n,question:a="Are you sure?",confirm:l="Yes",keep:o="Cancel",done:i="Done",disabled:r,onConfirm:s,onUndo:c}){let u=(0,ft.useRef)(null),p=(0,ft.useId)(),[f,d]=(0,ft.useState)("ready"),g=(0,ft.useRef)(null);(0,ft.useEffect)(()=>{f==="done"&&g.current?.focus({preventScroll:!0})},[f]);let w=f==="busy",E=async()=>{if(!(w||r)){d("busy");try{await s(),u.current?.close(),d("done")}catch{d("failed")}}};return(0,q.jsxs)(q.Fragment,{children:[f==="done"?(0,q.jsxs)("span",{className:"sl-result",ref:g,tabIndex:-1,role:"status",children:[(0,q.jsx)(en,{}),i,c&&(0,q.jsx)(I,{onClick:()=>{c(),d("ready")},children:"Undo"})]}):(0,q.jsx)(I,{icon:n,disabled:r,tone:"danger","aria-haspopup":"dialog",onClick:()=>{d("ready"),u.current?.showModal()},children:t}),(0,q.jsxs)("dialog",{ref:u,className:"sl-alert-dialog",role:"alertdialog","aria-labelledby":p,"aria-describedby":e?p+"-note":void 0,onCancel:h=>{h.stopPropagation(),w&&h.preventDefault()},onKeyDown:h=>{h.key==="Escape"&&h.stopPropagation()},children:[(0,q.jsxs)("div",{className:"sl-decision",children:[(0,q.jsx)("span",{children:n??(0,q.jsx)(Tl,{})}),(0,q.jsx)("div",{id:p,children:a}),e&&(0,q.jsx)("div",{id:p+"-note",className:"sl-decision-note",children:e})]}),f==="failed"&&(0,q.jsx)("p",{role:"alert",children:"Couldn\u2019t complete this action. Try again."}),(0,q.jsxs)("div",{className:"sl-decision-actions",children:[(0,q.jsx)(I,{disabled:w,onClick:()=>u.current?.close(),children:o}),(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",disabled:w||r,onClick:E,children:w?"Working\u2026":l})]})]})]})}var _S=({items:e,after:t})=>e.map(n=>(0,q.jsxs)("button",{type:"button",role:"menuitem",className:"sl-item-btn","data-tone":n.tone,disabled:n.disabled,onClick:()=>{t(),n.onSelect()},children:[n.icon,(0,q.jsx)("span",{children:n.label}),n.keys&&(0,q.jsx)("kbd",{className:"sl-kbd",children:n.keys})]},n.label));function El({label:e,icon:t,iconOnly:n,items:a,open:l,onOpenChange:o,align:i}){let[r,s]=le(l,!1,o),c=(0,ft.useRef)(null),u=(0,ft.useId)(),p=(0,q.jsxs)("span",{className:"sl-face",children:[t,!n&&e,!n&&(0,q.jsx)(ca,{size:15,className:"sl-flip"})]});return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(I,{ref:c,className:n?"sl-icon":void 0,"aria-haspopup":"menu","aria-expanded":r,"aria-controls":r?u:void 0,"aria-label":n?e:void 0,onClick:()=>s(!r),onKeyDown:f=>{f.key==="ArrowDown"&&(f.preventDefault(),s(!0))},children:p}),(0,q.jsx)(bt,{open:r,onClose:()=>s(!1),anchor:c,copy:p,id:u,role:"menu",label:e,align:i,focus:!0,children:(0,q.jsx)("div",{className:"sl-menu",onKeyDown:Za,children:(0,q.jsx)(_S,{items:a,after:()=>{s(!1),c.current?.focus({preventScroll:!0})}})})})]})}function eu({label:e,menus:t}){let[n,a]=(0,ft.useState)(null);return(0,q.jsx)("div",{className:"sl-row-set",role:"group","aria-label":e,children:t.map(l=>(0,q.jsx)(El,{...l,open:n===l.label,onOpenChange:o=>a(i=>o?l.label:i===l.label?null:i)},l.label))})}function tu({label:e,items:t,children:n}){let[a,l]=(0,ft.useState)(!1),o=(0,ft.useRef)(null),i=(0,ft.useRef)(null),r=(0,ft.useRef)(null);return(0,q.jsxs)("div",{ref:r,className:"sl-ctx","data-open":a,onKeyDown:s=>{(s.key==="ContextMenu"||s.key==="F10"&&s.shiftKey)&&(s.preventDefault(),r.current?.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0})))},onContextMenu:s=>{s.preventDefault();let c=r.current.getBoundingClientRect(),u=s.clientX===0&&s.clientY===0;o.current.style.left=`${u?24:s.clientX-c.left-7}px`,o.current.style.top=`${u?c.height/2:s.clientY-c.top-7}px`,i.current=document.activeElement,l(!0)},children:[n,(0,q.jsx)("span",{ref:o,className:"sl-ctx-dot"}),(0,q.jsx)(bt,{open:a,onClose:()=>l(!1),anchor:o,copy:null,className:"sl-context",role:"menu",label:e,focus:!0,children:(0,q.jsxs)("div",{className:"sl-menu",onKeyDown:Za,children:[(0,q.jsx)("strong",{"aria-hidden":!0,children:e}),(0,q.jsx)(_S,{items:t,after:()=>{l(!1),i.current?.focus({preventScroll:!0})}})]})})]})}_();var xn=U(Re(),1);var it=U(K(),1),US=(0,xn.createContext)(null);function qt({label:e,hint:t,error:n,children:a,className:l}){let o=(0,xn.useId)(),i=o+"n",r=(0,xn.isValidElement)(a)?a.props.id??o:o;return(0,it.jsxs)("div",{className:Se("sl-field",l),children:[(0,it.jsx)("label",{className:"sl-label",htmlFor:r,children:e}),(0,it.jsx)(US,{value:{id:r,note:n||t?i:void 0,bad:!!n},children:a}),(n||t)&&(0,it.jsx)("div",{id:i,role:n?"alert":void 0,className:n?"sl-err":"sl-hint",children:n||t},n?"e":"h")]})}function Nl(e){let t=(0,xn.use)(US);return{...e,id:e.id??t?.id,"aria-describedby":[e["aria-describedby"],t?.note].filter(Boolean).join(" ")||void 0,"aria-invalid":e["aria-invalid"]??(t?.bad||void 0)}}var nu=e=>(0,it.jsx)("label",{...e,className:Se("sl-label",e.className)});function ho({bad:e,before:t,after:n,className:a,children:l,innerRef:o}){let i=(0,xn.useRef)(null),r=o??i,s=(0,xn.useRef)(e),c=zn(0,u=>{r.current&&(r.current.style.transform=u?`translateX(${u}px)`:"")},1100,15);return ee(()=>{e&&!s.current&&c.kick(260),s.current=e},[e,c]),(0,it.jsxs)("span",{ref:r,className:Se("sl-box",a),"data-bad":e||void 0,children:[t&&(0,it.jsx)("span",{className:"sl-box-side",children:t}),l,n&&(0,it.jsx)("span",{className:"sl-box-side",children:n})]})}var vT=(e,t)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0}))};function Ce({className:e,before:t,after:n,clearable:a,onInput:l,innerRef:o,...i}){let r=Nl(i),s=(0,xn.useRef)(null),[c,u]=(0,xn.useState)(!1),[p,f]=(0,xn.useState)(()=>String(r.defaultValue??"").length),d=r.maxLength===void 0?null:r.maxLength-(r.value===void 0?p:String(r.value).length),g=r.type==="password",w=!r.readOnly&&!r.disabled&&(a??(!n&&!g&&(!r.type||/^(text|email|search|tel|url)$/.test(r.type)))),E=()=>s.current.previousElementSibling;return(0,it.jsxs)(ho,{innerRef:o,bad:!!r["aria-invalid"],className:e,before:t,after:n,children:[(0,it.jsx)("input",{...r,type:g&&c?"text":r.type,placeholder:r.placeholder??" ",onInput:h=>{l?.(h),r.maxLength!==void 0&&r.value===void 0&&f(h.currentTarget.value.length)}}),(0,it.jsxs)("span",{ref:s,className:"sl-box-help",children:[d!==null&&d<=20&&(0,it.jsx)("small",{role:"status","data-low":d<6||void 0,children:d}),w&&(0,it.jsx)("button",{type:"button",tabIndex:-1,className:"sl-clear","aria-label":"Clear",onPointerDown:h=>h.preventDefault(),onClick:()=>{let h=E();vT(h,""),h.focus()},children:(0,it.jsx)(Cn,{size:16})}),g&&(0,it.jsx)("button",{type:"button",disabled:r.disabled,className:"sl-reveal","aria-label":c?"Hide password":"Show password","aria-pressed":c,onClick:()=>u(!c),children:(0,it.jsx)(Is,{size:18})})]})]})}function Ml({className:e,...t}){let n=Nl(t);return(0,it.jsx)(ho,{bad:!!n["aria-invalid"],className:e,children:(0,it.jsx)("textarea",{...n})})}var xr=Ce;function wr({length:e=6,value:t,defaultValue:n="",onValueChange:a,onComplete:l,...o}){let[i,r]=le(t,n,a);return(0,it.jsxs)("span",{className:"sl-otp",children:[(0,it.jsx)("input",{...Nl(o),inputMode:"numeric",autoComplete:"one-time-code",value:i,onChange:s=>{o.onChange?.(s);let c=s.target.value.replace(/\D/g,"").slice(0,e);c!==i&&(r(c),c.length===e&&l?.(c))}}),Array.from({length:e},(s,c)=>(0,it.jsx)("b",{"aria-hidden":!0,"data-full":c<i.length,"data-on":c===Math.min(i.length,e-1),children:i[c]&&(0,it.jsx)("span",{children:i[c]},i[c])},c))]})}_();var Ee=U(Re(),1);var H=U(K(),1),yT=({on:e})=>(0,H.jsx)("svg",{className:"sl-mark",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,H.jsx)("path",{d:e?"M2.6 7.500 5.700 10.500 11.400 3.900":"M7 3v8M3 7h8"})}),ph=({o:e,iconsOnly:t,many:n,on:a})=>(0,H.jsxs)(H.Fragment,{children:[n&&!e.icon&&(0,H.jsx)(yT,{on:a}),e.icon,!t&&(0,H.jsx)("span",{children:e.label}),e.hint&&(0,H.jsx)("small",{children:e.hint})]}),GS=({options:e,iconsOnly:t,many:n})=>e.map(a=>(0,H.jsx)("span",{className:"sl-peb",children:(0,H.jsx)(ph,{o:a,iconsOnly:t,many:n,on:!0})},a.value));function qS(e){let t=(0,Ee.useRef)(null),n=o=>document.elementFromPoint(o.clientX,o.clientY)?.closest("[data-v]"),a=(0,Ee.useRef)(!1),l=()=>{t.current=null};return{swept:a,on:{onPointerDown:o=>{!o.isPrimary||o.button!==0||(a.current=!1,t.current={x:o.clientX,y:o.clientY,on:!1,last:""})},onPointerMove:o=>{let i=t.current;if(!i||!o.buttons)return;if(!i.on){if(Math.hypot(o.clientX-i.x,o.clientY-i.y)<7)return;i.on=a.current=!0;let s=document.elementFromPoint(i.x,i.y)?.closest("[data-v]");s&&o.currentTarget.contains(s)&&(i.last=s.dataset.v,e(i.last,!0))}let r=n(o);r&&o.currentTarget.contains(r)&&r.dataset.v!==i.last&&(i.last=r.dataset.v,e(i.last,!1))},onPointerUp:l,onPointerCancel:l,onPointerLeave:l}}}function Ln({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:c}){let[u,p]=le(n,a??t.find(g=>!g.disabled)?.value??"",l),f=(0,Ee.useId)(),d=qS(g=>{!i&&g!==u&&!t.find(w=>w.value===g)?.disabled&&p(g)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-fill":r,"data-soft":c||void 0,disabled:i,"aria-label":e,...d.on,children:[(0,H.jsx)(dt,{one:!0,at:`${u} ${t.length}`,children:(0,H.jsx)(GS,{options:t,iconsOnly:s})}),t.map(g=>(0,H.jsxs)("label",{className:"sl-peb","data-v":g.value,"data-fuse":g.value===u,title:s?g.label:void 0,children:[(0,H.jsx)("input",{type:"radio",name:o??f,value:g.value,checked:g.value===u,disabled:g.disabled,onChange:()=>p(g.value)}),(0,H.jsx)(ph,{o:g,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:g.label})]},g.value))]})}function Ma({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:c,max:u}){let[p,f]=le(n,a,l),d=(E,h)=>{i||t.find(b=>b.value===E)?.disabled||p.includes(E)===h||h&&u!==void 0&&p.length>=u||f(h?t.map(b=>b.value).filter(b=>b===E||p.includes(b)):p.filter(b=>b!==E))},g=(0,Ee.useRef)(!0),w=qS((E,h)=>{h&&(g.current=!p.includes(E)),d(E,g.current)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-many":"true","data-fill":r,"data-soft":c||void 0,disabled:i,"aria-label":e,...w.on,children:[(0,H.jsx)(dt,{rows:!0,at:`${p} ${t.length}`,children:(0,H.jsx)(GS,{many:!0,options:t,iconsOnly:s})}),t.map(E=>{let h=p.includes(E.value);return(0,H.jsxs)("label",{className:"sl-peb","data-v":E.value,"data-fuse":h,title:s?E.label:void 0,onClick:b=>{b.detail&&w.swept.current&&b.preventDefault()},children:[(0,H.jsx)("input",{type:"checkbox",name:o,value:E.value,checked:h,disabled:E.disabled||!h&&u!==void 0&&p.length>=u,onChange:()=>d(E.value,!h)}),(0,H.jsx)(ph,{many:!0,o:E,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:E.label})]},E.value)})]})}var Er=Ma;function Nr({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,placeholder:r="Type to add",rows:s=5,show:c=6}){let[u,p]=le(n,a,l),[f,d]=(0,Ee.useState)(!1),[g,w]=(0,Ee.useState)(""),[E,h]=(0,Ee.useState)(!1),b=(0,Ee.useMemo)(()=>new Map(t.map(T=>[T.value,T])),[t]),S=(0,Ee.useRef)(null),y=(0,Ee.useRef)(null),x=T=>p(u.includes(T)?u.filter(O=>O!==T):[...u,T]),R=kd(t,g,T=>{x(T.value),w("")},s,!0,f),N=()=>{d(!1),w(""),h(!1)},M=Nl({}),v=E||u.length<=c+1?u:u.slice(-c),C=Zs(v.join(" "));return(0,H.jsxs)("div",{className:"sl-combo","data-open":f,onBlur:T=>{T.currentTarget.contains(T.relatedTarget)||N()},children:[(0,H.jsx)(ho,{innerRef:y,bad:!!M["aria-invalid"],className:"sl-tokens",after:f?R.count:void 0,children:(0,H.jsxs)("span",{ref:C,className:"sl-token-row",role:"group","aria-label":`${e??"Choices"}, ${u.length} picked`,children:[v.length<u.length&&(0,H.jsxs)("button",{type:"button",className:"sl-token","data-key":"more",disabled:i,onClick:()=>h(!0),children:["+",u.length-v.length]}),v.map(T=>(0,H.jsxs)("button",{type:"button","data-key":T,className:"sl-token",disabled:i,"aria-label":`Remove ${b.get(T)?.label??T}`,onClick:()=>{x(T),S.current?.focus({preventScroll:!0})},children:[(0,H.jsx)("span",{children:b.get(T)?.label??T}),(0,H.jsx)(Cn,{size:12})]},T)),(0,H.jsx)("input",{...M,ref:S,"aria-label":e,role:"combobox","aria-expanded":f,"aria-controls":f?R.id:void 0,"aria-autocomplete":"list","aria-activedescendant":f?R.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:u.length?"Add more":r,value:g,onClick:()=>d(!0),onChange:T=>{d(!0),w(T.target.value)},onKeyDown:T=>{T.nativeEvent.isComposing||(T.key==="Escape"&&f?(T.stopPropagation(),N()):T.key==="Backspace"&&!g&&u.length?p(u.slice(0,-1)):!f&&T.key==="ArrowDown"?(T.preventDefault(),d(!0)):f&&R.onKey(T.key)&&T.preventDefault())}})]})}),o&&u.map(T=>(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:T},T)),(0,H.jsx)(bt,{flush:!0,open:f,onClose:N,anchor:y,children:R.render(e??"Options",u)})]})}function ni({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i}){let[r,s]=le(n,a??"",l),c=(0,Ee.useId)();return(0,H.jsxs)("div",{className:"sl-radios sl-list-box",role:"radiogroup","aria-label":e,children:[(0,H.jsx)(dt,{one:!0,at:r,radius:18}),t.map(u=>(0,H.jsxs)("label",{className:"sl-check","data-kind":"radio","data-fuse":u.value===r,children:[(0,H.jsx)("input",{type:"radio",name:o??c,value:u.value,checked:u.value===r,disabled:i||u.disabled,onChange:()=>s(u.value)}),(0,H.jsx)("i",{}),(0,H.jsxs)("span",{children:[u.label,u.hint&&(0,H.jsx)("small",{children:u.hint})]})]},u.value))]})}function cn({children:e,hint:t,indeterminate:n=!1,className:a,...l}){let o=(0,Ee.useRef)(null);return ee(()=>{o.current&&(o.current.indeterminate=n)},[n]),(0,H.jsxs)("label",{className:Se("sl-check",a),children:[(0,H.jsx)("input",{...l,ref:o,type:"checkbox"}),(0,H.jsx)("i",{children:(0,H.jsxs)("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:[(0,H.jsx)("path",{className:"a",d:"m5.6 10.4 3 3 5.800-6.600"}),(0,H.jsx)("path",{className:"b",d:"M6 10h8"})]})}),(e||t)&&(0,H.jsxs)("span",{children:[e,t&&(0,H.jsx)("small",{children:t})]})]})}function dn({label:e,off:t,on:n,checked:a,defaultChecked:l=!1,onCheckedChange:o,...i}){let[r,s]=le(a,l,o),c=r?n:t;return(0,H.jsxs)("label",{className:"sl-switch",children:[(0,H.jsx)("input",{...i,type:"checkbox",role:"switch","aria-label":e,checked:r,onChange:u=>{i.onChange?.(u),s(u.target.checked)}}),(0,H.jsx)("i",{"aria-hidden":!0,children:(0,H.jsx)("b",{children:(0,H.jsx)("svg",{viewBox:"0 0 14 14",width:"12",height:"12",children:(0,H.jsx)("path",{d:"M2.6 7.500 5.700 10.500 11.400 3.900"})})})}),c&&(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-swap",children:c},c)]})}function Mr({options:e,className:t,...n}){let a=Nl(n);return(0,H.jsx)(ho,{bad:!!a["aria-invalid"],className:t,after:(0,H.jsx)(xd,{size:16}),children:(0,H.jsx)("select",{...a,children:e.map(l=>(0,H.jsx)("option",{value:l.value,disabled:l.disabled,children:l.label},l.value))})})}var Tr=6,PS=(e,t)=>Array.isArray(e)?e.includes(t):e===t;function kd(e,t,n,a,l=!1,o=!0){a=Math.max(1,Math.floor(a)||1);let i=(0,Ee.useDeferredValue)(t.trim().toLowerCase()),r=(0,Ee.useMemo)(()=>{if(!i)return e;let v=[],C=[],T=i.split(/\s+/);for(let O of e){let B=O.label.toLowerCase();B.startsWith(i)?v.push(O):T.every(D=>B.includes(D)||O.hint?.toLowerCase().includes(D))&&C.push(O)}return v.concat(C)},[e,i]),[s,c]=(0,Ee.useState)(0),u=Math.max(0,Math.min(s,r.length-1)),[p,f]=(0,Ee.useState)(0),d=(0,Ee.useRef)(null),g=(0,Ee.useId)(),[w,E]=(0,Ee.useState)(40),h=(0,Ee.useRef)(null);ee(()=>{let v=h.current;if(!o||!v)return;let C=()=>E(v.offsetHeight||40);C();let T=new ResizeObserver(C);return T.observe(v),()=>T.disconnect()},[o,!!r.length]);let b=(0,Ee.useMemo)(()=>Math.max(0,r.findIndex(v=>!v.disabled)),[r]);ee(()=>{if(!o)return;c(b);let v=Math.max(0,b-a+1)*w;f(v),d.current&&(d.current.scrollTop=v)},[i,b,o,a,w]);let S=v=>{let C=Math.max(0,Math.min(r.length-1,v)),T=d.current;for(;r[C]?.disabled;)C+=v>u?1:-1;r[C]&&(c(C),T&&(C*w<T.scrollTop?T.scrollTop=C*w:(C+1)*w+Tr*2>T.scrollTop+T.clientHeight&&(T.scrollTop=(C+1)*w+Tr*2-T.clientHeight),f(T.scrollTop)))},y=v=>{if(t.trim().toLowerCase()!==i&&v==="Enter")return!0;if(v==="ArrowDown")S(u+1);else if(v==="ArrowUp")S(u-1);else if(v==="PageDown")S(u+a);else if(v==="PageUp")S(u-a);else if(v==="Enter"){let C=r[u];C&&!C.disabled&&n(C)}else return!1;return!0},x=Math.max(0,Math.floor(p/w)-3),R=Math.min(r.length,x+a+7),N=(0,H.jsx)("small",{role:"status",children:r.length?(0,H.jsxs)(H.Fragment,{children:[r.length.toLocaleString(),(0,H.jsx)("span",{className:"sl-vh",children:" matches"})]}):"No match"});return{onKey:y,render:(v,C)=>r.length===0?(0,H.jsx)("div",{id:g,role:"listbox","aria-label":v,"aria-multiselectable":l||void 0,children:(0,H.jsx)("p",{role:"option","aria-disabled":"true","aria-selected":"false",className:"sl-none",children:"Nothing matches. Try fewer letters."})}):(0,H.jsx)("div",{ref:d,className:"sl-list",role:"listbox",id:g,"aria-label":v,"aria-multiselectable":l||void 0,tabIndex:-1,style:{height:Math.min(a,r.length)*w+Tr*2},onScroll:T=>f(T.currentTarget.scrollTop),children:(0,H.jsxs)("div",{role:"presentation",style:{height:r.length*w+Tr*2},children:[(0,H.jsx)("i",{className:"sl-cursor",ref:h,style:{transform:`translateY(${u*w+Tr}px)`}}),r.slice(x,R).map((T,O)=>{let B=x+O;return(0,H.jsxs)("div",{id:`${g}-${B}`,role:"option","aria-selected":PS(C,T.value),"aria-disabled":T.disabled,"aria-setsize":r.length,"aria-posinset":B+1,"data-active":B===u,className:"sl-opt",style:{top:B*w+Tr,height:w},onPointerDown:D=>D.preventDefault(),onPointerMove:()=>!T.disabled&&B!==u&&c(B),onClick:()=>!T.disabled&&n(T),children:[T.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:T.label.slice(0,1).toUpperCase()}),(0,H.jsx)("span",{children:T.label}),T.hint&&(0,H.jsx)("small",{children:T.hint}),(0,H.jsx)("i",{children:PS(C,T.value)?(0,H.jsx)(en,{size:16,className:"sl-draw"}):B===u&&(0,H.jsx)(Nd,{size:15})})]},T.value)})]})}),count:N,id:g,current:r[u],activeId:u>=x&&u<R&&!r[u]?.disabled?`${g}-${u}`:void 0}}function kl({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Choose"}){let[s,c]=le(n,a,l),[u,p]=(0,Ee.useState)(!1),f=(0,Ee.useRef)(null),d=(0,Ee.useId)(),g=Nl({}),w=t.find(h=>h.value===s),E=h=>{c(h.value),p(!1),f.current?.focus({preventScroll:!0})};return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("button",{ref:f,type:"button",...g,className:"sl-box sl-picker","data-open":u,"data-bad":g["aria-invalid"]||void 0,role:"combobox","aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?d:void 0,"aria-label":e?`${e}${w?`: ${w.label}`:""}`:void 0,disabled:i,onClick:()=>p(!u),onKeyDown:h=>{/^Arrow(Down|Up)$/.test(h.key)&&(h.preventDefault(),p(!0))},children:[w?.icon??(0,H.jsx)(Js,{}),(0,H.jsx)("span",{"data-empty":!w||void 0,children:w?.label??r}),w?.hint&&(0,H.jsx)("small",{children:w.hint}),(0,H.jsx)(ca,{size:16,className:"sl-flip"})]}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:s}),(0,H.jsx)(bt,{flush:!0,open:u,onClose:()=>p(!1),anchor:f,id:d,role:"listbox",label:e??"Options",focus:!0,children:(0,H.jsx)("div",{className:"sl-menu sl-pick-list",onKeyDown:h=>{if(h.key==="Tab"&&p(!1),Za(h,"[role=option]:not(:disabled)"),h.key.length===1&&h.key.trim()&&!h.altKey&&!h.ctrlKey&&!h.metaKey){let b=[...h.currentTarget.querySelectorAll("button:not(:disabled)")],S=b.indexOf(document.activeElement)+1;[...b.slice(S),...b.slice(0,S)].find(y=>y.textContent?.trim().toLowerCase().startsWith(h.key.toLowerCase()))?.focus()}},children:t.map(h=>(0,H.jsxs)("button",{type:"button",role:"option","aria-selected":h.value===s,disabled:h.disabled,className:"sl-item-btn",onClick:()=>E(h),children:[(0,H.jsx)("i",{className:"sl-stop","aria-hidden":!0,children:h.value===s&&(0,H.jsx)(en,{size:14})}),h.icon,(0,H.jsx)("span",{children:h.label}),h.hint&&(0,H.jsx)("small",{children:h.hint})]},h.value))})})]})}function go({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Type to search",rows:s=5}){let[c,u]=le(n,a,l),[p,f]=(0,Ee.useState)(!1),[d,g]=(0,Ee.useState)(""),w=(0,Ee.useMemo)(()=>t.find(y=>y.value===c),[t,c]),E=(0,Ee.useRef)(null),h=()=>{f(!1),g("")},b=kd(t,d,y=>{u(y.value),h()},s,!1,p),S=Nl({});return(0,H.jsxs)("div",{className:"sl-combo","data-open":p,onBlur:y=>{y.currentTarget.contains(y.relatedTarget)||h()},children:[(0,H.jsx)(ho,{innerRef:E,bad:!!S["aria-invalid"],before:p?(0,H.jsx)(mr,{size:17}):w?.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:w?.label.slice(0,1).toUpperCase()??(0,H.jsx)(mr,{size:15})}),after:p?b.count:(0,H.jsx)(xd,{size:16}),children:(0,H.jsx)("input",{...S,"aria-label":e,role:"combobox","aria-expanded":p,"aria-controls":p?b.id:void 0,"aria-autocomplete":"list","aria-activedescendant":p?b.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:w?.label??r,value:p?d:w?.label??"",onClick:()=>f(!0),onChange:y=>{f(!0),g(y.target.value)},onKeyDown:y=>{y.nativeEvent.isComposing||(y.key==="Escape"&&p?(y.stopPropagation(),h()):!p&&y.key==="ArrowDown"?(y.preventDefault(),f(!0)):p&&b.onKey(y.key)&&y.preventDefault())}})}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:c}),(0,H.jsx)(bt,{flush:!0,open:p,onClose:h,anchor:E,children:b.render(e??"Options",c)})]})}function bo({label:e,items:t,placeholder:n="Search or jump to",rows:a=8,autoFocus:l}){let[o,i]=(0,Ee.useState)(""),r=(0,Ee.useRef)(null);(0,Ee.useEffect)(()=>{l&&r.current?.focus({preventScroll:!0})},[l]);let s=kd(t,o,c=>{i(""),c.onSelect()},a);return(0,H.jsxs)("div",{className:"sl-combo sl-command",children:[(0,H.jsx)(ho,{before:(0,H.jsx)(Fs,{size:19}),after:s.count,children:(0,H.jsx)("input",{ref:r,"data-autofocus":l||void 0,role:"combobox","aria-label":e,"aria-expanded":!0,"aria-controls":s.id,"aria-autocomplete":"list","aria-activedescendant":s.activeId,autoComplete:"off",spellCheck:!1,placeholder:n,value:o,onChange:c=>i(c.target.value),onKeyDown:c=>{c.nativeEvent.isComposing||(c.key==="Escape"&&o?(c.stopPropagation(),i("")):s.onKey(c.key)&&c.preventDefault())}})}),s.render(e),(0,H.jsxs)("div",{className:"sl-command-end",children:[(0,H.jsxs)("span",{children:[(0,H.jsx)("kbd",{children:"\u2191"}),(0,H.jsx)("kbd",{children:"\u2193"})," Move"]}),(0,H.jsxs)("button",{type:"button",disabled:!s.current||s.current.disabled,onClick:()=>s.onKey("Enter"),children:[(0,H.jsx)("span",{children:s.current?.label??"Run"}),(0,H.jsx)(Nd,{size:15})]})]})]})}_();var zt=U(Re(),1);var mt=U(K(),1);function kr({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s}){a>0||(a=1),n=Math.max(t,n);let[c,u]=le(l,o??t,i),p=Me(c,t,n),[f,d]=(0,zt.useState)(null),g=10,w=(n-t)/a,E=Math.max(...[t,n,a].map(D=>String(D).split(".")[1]?.length??0)),h=D=>+(t+Me(Math.round(D),0,w)*a).toFixed(E),b=(Math.round(-t/a)%10+10)%10,S=(0,zt.useRef)(null),y=(0,zt.useRef)(null),x=(0,zt.useRef)([]),R=(0,zt.useRef)(null),N=(D,A)=>{if(!S.current||!y.current)return;let V=S.current.clientWidth/2,X=Math.floor(D/10)-6;y.current.style.setProperty("--o",`${((V-D*g-.75)%10+10)%10}px`),y.current.style.transform=`scaleX(${1+Math.min(Math.abs(A)*.0012,.12)})`,x.current.forEach((de,ut)=>{if(!de)return;let ye=(X+ut)*10+b,En=ye>=0&&ye<=w;if(de.style.visibility=En?"":"hidden",En){let tt=String(h(ye));de.textContent!==tt&&(de.textContent=tt),de.style.transform=`translateX(${V+(ye-D)*g}px)`}})},M=zn((p-t)/a,N,230,27);ee(()=>{R.current||M.to((p-t)/a)},[p,t,a,M]),(0,zt.useEffect)(()=>{let D=new ResizeObserver(()=>N(M.get(),0));return D.observe(S.current),()=>D.disconnect()});let v=D=>{let A=h(D);M.to((A-t)/a),A!==p&&u(A)},C=D=>{s||D.button!==0||(D.currentTarget.setPointerCapture(D.pointerId),R.current={x:D.clientX,from:M.get(),px:D.clientX,t:D.timeStamp,v:0,moved:!1},M.tune(1500,76))},T=D=>{let A=R.current;if(!A)return;let V=Math.max(D.timeStamp-A.t,1);A.v=A.v*.6+.4*(A.px-D.clientX)/V*1e3/g,A.px=D.clientX,A.t=D.timeStamp,Math.abs(D.clientX-A.x)>3&&(A.moved=!0);let X=A.from+(A.x-D.clientX)/g;X<0&&(X*=.3),X>w&&(X=w+(X-w)*.3),M.to(X);let de=h(X);de!==p&&u(de)},O=D=>{let A=R.current;if(!A)return;R.current=null,M.tune(230,27);let V=D.currentTarget.getBoundingClientRect();A.moved?v(A.from+(A.x-A.px)/g+(D.timeStamp-A.t>80?0:A.v*.25)):v(A.from+(D.clientX-V.left-V.width/2)/g)},B=D=>{let A=Math.round((p-t)/a),V={ArrowRight:A+1,ArrowUp:A+1,ArrowLeft:A-1,ArrowDown:A-1,PageUp:A+10,PageDown:A-10,Home:0,End:w}[D.key];V!==void 0&&!s&&(D.preventDefault(),v(V))};return(0,mt.jsxs)("div",{className:"sl-num",style:{"--ch":Math.max(String(h(0)).length,String(h(w)).length)},children:[(0,mt.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:f??p,onChange:D=>{d(D.target.value);let A=+D.target.value;D.target.value!==""&&A>=t&&A<=n&&v((A-t)/a)},onBlur:()=>d(null)}),(0,mt.jsx)("div",{ref:S,className:"sl-tape",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":p,"aria-disabled":s,onPointerDown:C,onPointerMove:T,onPointerUp:O,onPointerCancel:()=>{R.current=null,M.tune(230,27),M.to((p-t)/a)},onKeyDown:B,children:(0,mt.jsx)("div",{ref:y,"aria-hidden":!0,children:Array.from({length:16},(D,A)=>(0,mt.jsx)("b",{ref:V=>{x.current[A]=V}},A))})})]})}function ka({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s,unit:c="",typed:u=!0}){a>0||(a=1),n=Math.max(t,n);let[p,f]=le(l,o??t,i),d=Me(p,t,n),[g,w]=(0,zt.useState)(null),[E,h]=(0,zt.useState)(!1),b=(0,zt.useRef)(null),S=(0,zt.useRef)(null),y=(0,zt.useRef)(null),x=(0,zt.useRef)(null),R=(0,zt.useRef)(null),N=Math.max(...[t,n,a].map(A=>String(A).split(".")[1]?.length??0)),M=A=>Me(+(t+Math.round((A-t)/a)*a).toFixed(N),t,n),v=()=>{let A=b.current?.clientWidth??0,V=12+C.get()*(A-24),X=T.get();S.current&&(S.current.style.width=`${V}px`),y.current?.setAttribute("transform",`translate(${V} 0)`),x.current?.setAttribute("d",un([{x:-12,y:10,w:24,h:24,r:12,k:26},...X>.03?[{x:-12-12*X,y:10-34*X,w:24+24*X,h:24+4*X,r:12,k:26}]:[]])),R.current&&(R.current.style.opacity=String(Me(X*2-1,0,1)),R.current.setAttribute("y",String(29-34*X)))},C=zn(n>t?Me((d-t)/(n-t),0,1):0,()=>O.current&&v(),700,52),T=zn(0,()=>O.current&&v(),420,30),O=(0,zt.useRef)(!1);ee(()=>{O.current=!0;let A=new ResizeObserver(v);return A.observe(b.current),v(),()=>A.disconnect()},[]),ee(()=>C.to(n>t?Me((d-t)/(n-t),0,1):0),[d,t,n,C]),ee(()=>T.to(E?1:0),[E,T]);let B=A=>{let V=b.current.getBoundingClientRect(),X=M(t+(A.clientX-V.left-12)/(V.width-24)*(n-t));X!==d&&f(X)},D=A=>{let V=Math.max(a,(n-t)/10),X={ArrowRight:d+a,ArrowUp:d+a,ArrowLeft:d-a,ArrowDown:d-a,PageUp:d+V,PageDown:d-V,Home:t,End:n}[A.key];X!==void 0&&!s&&(A.preventDefault(),f(M(X)),h(!0))};return(0,mt.jsxs)("div",{className:"sl-slide","data-typed":u||void 0,"data-disabled":s||void 0,children:[(0,mt.jsxs)("div",{ref:b,className:"sl-track",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":d,"aria-valuetext":c?`${d} ${c}`:void 0,"aria-disabled":s,onPointerDown:A=>{s||A.button!==0||(A.currentTarget.setPointerCapture(A.pointerId),h(!0),B(A))},onPointerMove:A=>{A.currentTarget.hasPointerCapture(A.pointerId)&&B(A)},onPointerUp:()=>h(!1),onPointerCancel:()=>h(!1),onKeyUp:()=>h(!1),onKeyDown:D,onBlur:()=>h(!1),children:[(0,mt.jsx)("i",{ref:S}),(0,mt.jsx)("svg",{"aria-hidden":"true",children:(0,mt.jsxs)("g",{ref:y,children:[(0,mt.jsx)("path",{ref:x}),(0,mt.jsx)("text",{ref:R,textAnchor:"middle",children:d})]})})]}),u&&(0,mt.jsxs)("span",{className:"sl-box sl-slide-n",children:[(0,mt.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:g??d,onChange:A=>{w(A.target.value);let V=+A.target.value;A.target.value!==""&&V>=t&&V<=n&&f(M(V))},onBlur:()=>w(null)}),c&&(0,mt.jsx)("small",{children:c})]})]})}function fa({label:e,value:t,max:n=100}){let a=(0,zt.useId)();return n=n>0?n:100,t!==void 0&&(t=Me(t,0,n)),(0,mt.jsxs)("div",{className:"sl-bar",children:[(0,mt.jsxs)("span",{className:"sl-count",style:{padding:0},children:[(0,mt.jsx)("span",{id:a,children:e}),t!==void 0&&(0,mt.jsxs)("span",{children:[Math.round(t/n*100),"%"]})]}),(0,mt.jsx)("div",{role:"progressbar","aria-labelledby":a,"aria-valuemin":0,"aria-valuemax":n,"aria-valuenow":t,children:(0,mt.jsx)("i",{"data-loop":t===void 0,style:t===void 0?void 0:{transform:`scaleX(${t/n})`}})})]})}_();var Je=U(Re(),1),XS=U(rf(),1);var he=U(K(),1),IS=(0,Je.createContext)(null);function vo({title:e,children:t,className:n}){let[a,l]=(0,Je.useState)(null),[o,i]=(0,Je.useState)([]),r=(0,Je.useCallback)(f=>i(d=>d.some(g=>g.id===f.id)?d.map(g=>g.id===f.id?f:g):[...d,f]),[]),s=(0,Je.useCallback)(f=>i(d=>d.filter(g=>g.id!==f)),[]),c=o.filter(f=>f.kind==="dialog"),u=c.length?void 0:o.at(-1),p=(0,Je.useMemo)(()=>({slot:a,stack:o,put:r,drop:s}),[a,o,r,s]);return(0,he.jsx)(IS,{value:p,children:(0,he.jsxs)("div",{className:Se("sl-stage",n),"data-beside":u?.kind==="sheet"?"end":u?.kind==="drawer"?"bottom":void 0,children:[(0,he.jsx)("div",{className:"sl-stage-main",inert:c.length>0,children:t}),(0,he.jsx)("div",{ref:l,style:{display:"contents"}}),c.map((f,d)=>{let g=d?c[d-1].title:e;return(0,he.jsxs)("button",{type:"button",className:"sl-spine","data-at":d,style:{"--at":d,zIndex:`calc(var(--sl-z-modal) + ${d*2+1})`},onClick:()=>{for(let w of[...c].reverse().slice(0,c.length-d))w.close()},"aria-label":`Back to ${g}`,children:[(0,he.jsx)(wl,{size:16}),(0,he.jsx)("span",{children:g})]},f.id)})]})})}function hh({kind:e,open:t,onOpenChange:n,title:a,children:l,actions:o}){let i=(0,Je.use)(IS);if(!i)throw new Error(`Slat: put <${e[0].toUpperCase()+e.slice(1)}> inside a <Stage>.`);let{slot:r,stack:s,put:c,drop:u}=i,p=(0,Je.useId)(),[f,d]=(0,Je.useState)(t),g=(0,Je.useRef)(n);if(ee(()=>{g.current=n}),ee(()=>{t?(d(!0),c({id:p,kind:e,title:a,close:()=>g.current(!1)})):u(p)},[t,p,e,a,c,u]),ee(()=>()=>u(p),[p,u]),!f||!r)return null;let w=s.filter(b=>b.kind==="dialog"),E=w.findIndex(b=>b.id===p),h=t&&w.length>0&&w.at(-1).id!==p;return(0,XS.createPortal)((0,he.jsx)(ST,{id:p,kind:e,open:t,title:a,actions:o,covered:h,depth:E,close:()=>g.current(!1),gone:()=>d(!1),children:l}),r)}function ST({id:e,kind:t,open:n,title:a,actions:l,covered:o,depth:i,close:r,gone:s,children:c}){let u=(0,Je.useRef)(null),p=(0,Je.useRef)(null),f=(0,Je.useRef)(Math.max(i,0)),d=(0,Je.useRef)(null);i>=0&&(f.current=i);let g=(0,Je.useRef)(null),w=(0,Je.useRef)(null),E=R=>{let N=u.current;if(!N)return;let M=t==="dialog"&&N.closest(".sl-stage")?.querySelector(`:scope > .sl-spine[data-at="${f.current}"]`);M&&(M.style.opacity=String(Me((.35-R)/.35,0,1)));let v=getComputedStyle(N).direction==="rtl"?-1:1,C=`calc(${R*100}% + ${R*56}px)`,T=`calc(${R*-100}% - ${R*56}px)`;if(t==="dialog"){let O=Me(1-R,0,1);d.current?.style.setProperty("--p",String(O)),N.style.opacity=String(O),N.style.transform=`translateX(${R*v*18}%) scale(${1-.055*R})`;return}N.style.transform=Math.abs(R)<5e-4?"none":t==="drawer"?`translateY(${C})`:`translateX(${v>0?C:T})`},h=zn(1,E,300,31,()=>{h.get()===1&&g.current===!1&&s()});ee(()=>{if(n){u.current.contains(document.activeElement)||(p.current=document.activeElement),g.current=!0,h.to(0);let R=u.current;(R.querySelector("[data-autofocus]")??R).focus({preventScroll:!0})}else{g.current=!1,h.to(1),w.current=null;let R=u.current,N=p.current;queueMicrotask(()=>{if(g.current||!(N instanceof HTMLElement)||!N.isConnected)return;let M=document.activeElement;(M===document.body||R?.contains(M)||M?.closest(".sl-spine"))&&N.focus({preventScroll:!0})})}},[n,h]),ee(()=>E(h.get()),[i]);let b=R=>{R.key==="Escape"&&!R.defaultPrevented&&(R.stopPropagation(),r())},S=R=>t==="drawer"?R.clientY:R.clientX*(getComputedStyle(u.current).direction==="rtl"?-1:1),y=()=>t==="drawer"?u.current.offsetHeight:u.current.offsetWidth,x=R=>{let N=w.current;if(w.current=null,!N?.on)return;let M=R.timeStamp-N.t>80?0:N.v,v=h.get();h.kick(M/y()),v>.35||M>650?r():h.to(0)};return(0,he.jsxs)(he.Fragment,{children:[t==="dialog"&&(0,he.jsx)("div",{ref:d,className:"sl-veil","aria-hidden":!0,style:{zIndex:`calc(var(--sl-z-modal) + ${f.current*2-1})`},onClick:n&&!o?r:void 0}),(0,he.jsxs)("section",{ref:u,role:"dialog","aria-labelledby":e,tabIndex:-1,inert:o||!n,className:"sl-panel","data-kind":t,"data-depth":t==="dialog"?f.current:void 0,onKeyDown:b,style:{"--at":t==="dialog"?f.current+1:0,zIndex:t==="dialog"?`calc(var(--sl-z-modal) + ${f.current*2})`:"var(--sl-z-side)",outline:0},children:[(0,he.jsxs)("header",{onPointerDown:R=>{R.button!==0||!R.isPrimary||R.target.closest("button, a, input")||(R.currentTarget.setPointerCapture(R.pointerId),w.current={from:S(R),t:R.timeStamp,last:S(R),v:0,on:!1})},onPointerMove:R=>{let N=w.current;if(!N)return;let M=S(R),v=Math.max(R.timeStamp-N.t,1);if(N.v=N.v*.5+(M-N.last)/v*1e3*.5,N.last=M,N.t=R.timeStamp,!N.on&&Math.abs(M-N.from)<5)return;N.on=!0;let C=(M-N.from)/y();h.jump(C<0?C*.12:C)},onPointerUp:x,onPointerCancel:()=>{w.current=null,h.to(0)},children:[t!=="dialog"&&(0,he.jsx)("i",{className:"sl-grab","aria-hidden":!0}),(0,he.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-back","data-tone":"quiet","aria-label":"Back",onClick:r,children:(0,he.jsx)(wl,{})}),(0,he.jsx)("h2",{id:e,children:a}),l,(0,he.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-close","aria-label":"Close",onClick:r,children:(0,he.jsx)(Cn,{size:16})})]}),(0,he.jsx)("div",{className:"sl-panel-body",children:c})]})]})}var Rr=e=>(0,he.jsx)(hh,{...e,kind:"dialog"}),au=e=>(0,he.jsx)(hh,{...e,kind:"sheet"}),lu=e=>(0,he.jsx)(hh,{...e,kind:"drawer"});function ou({label:e,groups:t,folded:n,defaultFolded:a=!1,onFoldedChange:l}){let[o,i]=le(n,a,l),r=t.flatMap(s=>s.items).find(s=>s.current)?.href;return(0,he.jsxs)("nav",{className:"sl-side","aria-label":e,"data-folded":o,children:[(0,he.jsx)(dt,{one:!0,at:r}),(0,he.jsx)("button",{type:"button",className:"sl-side-fold","aria-expanded":!o,"aria-label":o?"Widen sidebar":"Fold sidebar",onClick:()=>i(!o),children:(0,he.jsx)("i",{"aria-hidden":!0,children:(0,he.jsx)(ah,{size:20})})}),t.map((s,c)=>(0,he.jsxs)("div",{children:[s.label&&(0,he.jsx)("h3",{children:s.label}),s.items.map(u=>(0,he.jsxs)("a",{href:u.href,"data-fuse":!!u.current,title:o?u.label:void 0,"aria-current":u.current?"page":void 0,"aria-label":o?u.label:void 0,onClick:u.onClick,children:[(0,he.jsx)("i",{"aria-hidden":!0,children:u.icon??u.label.slice(0,1)}),(0,he.jsx)("span",{children:u.label}),u.badge&&(0,he.jsx)("small",{children:u.badge})]},u.href))]},c))]})}function iu({label:e,start:t,end:n,value:a,defaultValue:l=50,min:o=15,max:i=85,onValueChange:r}){let[s,c]=le(a,l,r),u=(0,Je.useRef)(null);return(0,he.jsxs)("div",{ref:u,className:"sl-split",style:{"--at":`${s}%`},children:[(0,he.jsx)("div",{children:t}),(0,he.jsx)("div",{role:"separator",tabIndex:0,"aria-label":e,"aria-orientation":"vertical","aria-valuemin":o,"aria-valuemax":i,"aria-valuenow":Math.round(s),onPointerDown:p=>p.currentTarget.setPointerCapture(p.pointerId),onPointerMove:p=>{if(!p.currentTarget.hasPointerCapture(p.pointerId))return;let f=u.current.getBoundingClientRect(),d=(p.clientX-f.left)/f.width*100;getComputedStyle(u.current).direction==="rtl"&&(d=100-d),c(Me(d,o,i))},onKeyDown:p=>{let f=getComputedStyle(p.currentTarget).direction==="rtl"?-2:2,d={ArrowLeft:-f,ArrowRight:f,Home:-100,End:100}[p.key];d&&(p.preventDefault(),c(Me(s+d,o,i)))}}),(0,he.jsx)("div",{children:n})]})}function ru(e,t){let n=(0,Je.useRef)(t);ee(()=>{n.current=t}),(0,Je.useEffect)(()=>{let a=l=>{(l.metaKey||l.ctrlKey)&&l.key.toLowerCase()===e&&(l.preventDefault(),n.current())};return addEventListener("keydown",a),()=>removeEventListener("keydown",a)},[e])}_();var tn=U(Re(),1);var Y=U(K(),1),jS=(e,t)=>e&&parseFloat(getComputedStyle(e).borderTopLeftRadius)||t;function ai({tabs:e,value:t,defaultValue:n,onValueChange:a,label:l}){let[o,i]=le(t,n??e[0]?.value??"",a),r=(0,tn.useId)(),s=e.some(y=>y.value===o)?o:e[0]?.value??"",c=(0,tn.useRef)(new Set);c.current.add(s);let u=(0,tn.useRef)(null),p=(0,tn.useRef)(null),f=(0,tn.useRef)(null),d=(0,tn.useRef)(null),g=(0,tn.useRef)(!1),w=()=>{let y=p.current,x=f.current;if(!y||!x||!d.current)return;let R=y.offsetHeight,N=Math.max(E.get()-y.scrollLeft,0),M=Math.min(E.get()+h.get()-y.scrollLeft,x.offsetWidth),v=y.querySelector("[aria-selected=true]");ei(x),d.current.setAttribute("d",un([{x:0,y:R,w:x.offsetWidth,h:x.offsetHeight,r:jS(x,24),k:30},...M-N>20?[{x:N,y:0,w:M-N,h:R+30,r:jS(v,18),k:30}]:[]]))},E=zn(0,()=>g.current&&w(),460,40),h=zn(0,()=>g.current&&w(),460,40),b=y=>{let x=p.current?.querySelector("[aria-selected=true]");if(!x){d.current?.removeAttribute("d");return}g.current=!0,y?(E.to(x.offsetLeft),h.to(x.offsetWidth)):(E.jump(x.offsetLeft),h.jump(x.offsetWidth)),w()},S=(0,tn.useRef)(!1);return ee(()=>{b(S.current),S.current=!0},[s,e]),ee(()=>{let y=new ResizeObserver(()=>b(!1));y.observe(p.current);for(let R of p.current.children)y.observe(R);let x=new ResizeObserver(w);return x.observe(f.current),()=>{y.disconnect(),x.disconnect()}},[e.length]),(0,Y.jsxs)("div",{ref:u,className:"sl-tabs",children:[(0,Y.jsx)("svg",{"aria-hidden":"true",children:(0,Y.jsx)("path",{ref:d})}),(0,Y.jsx)("div",{ref:p,role:"tablist","aria-label":l,onScroll:w,onKeyDown:y=>{if(!e.length)return;let x=getComputedStyle(y.currentTarget).direction==="rtl"?-1:1,R=e.findIndex(v=>v.value===s),N={ArrowRight:R+x,ArrowLeft:R-x,Home:0,End:e.length-1}[y.key];if(N===void 0)return;y.preventDefault();let M=(N+e.length)%e.length;i(e[M].value),p.current.children[M].focus()},children:e.map(y=>(0,Y.jsx)("button",{type:"button",role:"tab",id:r+y.value,"aria-selected":y.value===s,"aria-controls":r,tabIndex:y.value===s?0:-1,onClick:()=>i(y.value),children:y.label},y.value))}),(0,Y.jsx)("div",{ref:f,role:"tabpanel",id:r,"aria-labelledby":r+s,tabIndex:0,children:e.map(y=>(0,Y.jsx)("div",{hidden:y.value!==s,className:y.value===s?"sl-swap":void 0,children:c.current.has(y.value)&&y.content},y.value))})]})}function su({label:e,children:t,itemWidth:n=320}){let a=(0,tn.useRef)(null),l=(0,tn.useRef)(null),[o,i]=(0,tn.useState)({start:!0,end:!1});ee(()=>{let s=a.current,c=()=>{let p=s.scrollWidth,f=Math.abs(s.scrollLeft),d=p-s.clientWidth,g=f<1,w=f>=d-1;i(E=>E.start===g&&E.end===w?E:{start:g,end:w}),l.current&&p&&(l.current.style.width=s.clientWidth/p*100+"%",l.current.style.marginInlineStart=Math.min(d,f)/p*100+"%")};c();let u=new ResizeObserver(c);return u.observe(s),s.firstElementChild&&u.observe(s.firstElementChild),s.addEventListener("scroll",c),()=>{u.disconnect(),s.removeEventListener("scroll",c)}},[t.length,n]);let r=s=>{let c=a.current,u=c.firstElementChild;if(!u)return;let p=u.offsetWidth+parseFloat(getComputedStyle(c).columnGap);c.scrollBy({left:s*p*(getComputedStyle(c).direction==="rtl"?-1:1),behavior:Bt()?"instant":"smooth"})};return(0,Y.jsxs)("section",{"aria-label":e,style:{minWidth:0},children:[(0,Y.jsx)("div",{ref:a,className:"sl-rail",tabIndex:0,role:"group","aria-label":`${e}, scrollable`,style:{"--w":`${n}px`},children:t.map((s,c)=>(0,Y.jsx)("div",{children:s},c))}),(0,Y.jsxs)("div",{className:"sl-group sl-rail-nav",children:[(0,Y.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Previous",disabled:o.start,onClick:()=>r(-1),children:(0,Y.jsx)(wl,{})}),(0,Y.jsx)("span",{"aria-hidden":"true",children:(0,Y.jsx)("i",{ref:l})}),(0,Y.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Next",disabled:o.end,onClick:()=>r(1),children:(0,Y.jsx)(sn,{})})]})]})}function uu({label:e,items:t}){let[n,a]=(0,tn.useState)(null);return(0,Y.jsx)("nav",{"aria-label":e,children:(0,Y.jsxs)("div",{className:"sl-nav",children:[(0,Y.jsx)(dt,{one:!0,at:n??"here"}),t.map(l=>l.links?(0,Y.jsx)(CT,{item:l,open:n===l.label,onOpen:o=>a(i=>o?l.label:i===l.label?null:i)},l.label):(0,Y.jsx)("a",{"data-fuse":n===null&&!!l.current,href:l.href,"aria-current":l.current?"page":void 0,children:l.label},l.label))]})})}function CT({item:e,open:t,onOpen:n}){let a=(0,tn.useRef)(null),l=(0,tn.useId)(),o=(0,Y.jsxs)(Y.Fragment,{children:[e.label,(0,Y.jsx)(ca,{size:15,className:"sl-flip"})]});return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("button",{ref:a,type:"button","data-fuse":e.links.some(i=>i.current),"aria-expanded":t,"aria-controls":t?l:void 0,onClick:()=>n(!t),children:o}),(0,Y.jsx)(bt,{open:t,onClose:()=>n(!1),anchor:a,copy:(0,Y.jsx)("span",{className:"sl-nav-face",children:o}),id:l,role:"group",label:e.label,focus:!0,children:(0,Y.jsx)("div",{className:"sl-links",onKeyDown:Za,children:e.links.map(i=>(0,Y.jsxs)("a",{href:i.href,"aria-current":i.current?"page":void 0,onClick:()=>n(!1),children:[i.label,i.hint&&(0,Y.jsx)("small",{children:i.hint})]},i.label))})})]})}function cu({items:e}){return(0,Y.jsx)("nav",{"aria-label":"Breadcrumb",children:(0,Y.jsx)("ol",{className:"sl-crumbs",children:e.map((t,n)=>(0,Y.jsx)("li",{children:n<e.length-1?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("a",{href:t.href,children:t.label}),(0,Y.jsx)(sn,{size:14})]}):(0,Y.jsx)("span",{"aria-current":"page",children:t.label})},n))})})}function Ar({pages:e,page:t,defaultPage:n=1,onPageChange:a}){let[l,o]=le(t,n,a);if(e<1)return null;let i=Math.min(e,Math.max(1,l));return(0,Y.jsx)("nav",{"aria-label":"Pages",children:(0,Y.jsxs)("div",{className:"sl-pages",children:[(0,Y.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page 1",title:"First page",disabled:i===1,onClick:()=>o(1),children:(0,Y.jsx)(th,{})}),(0,Y.jsx)("button",{type:"button",className:"sl-page","aria-label":"Back a page",disabled:i<=1,onClick:()=>o(i-1),children:(0,Y.jsx)(wl,{})}),(0,Y.jsxs)("label",{className:"sl-jump",title:"Drag to jump to a page",children:[(0,Y.jsx)("i",{style:{width:i/e*100+"%"}}),(0,Y.jsx)("span",{"aria-current":"page",children:i}),(0,Y.jsxs)("small",{children:["of ",e]}),(0,Y.jsx)("input",{type:"range","aria-label":"Page","aria-valuetext":i+" of "+e,min:1,max:e,value:i,onChange:r=>o(r.target.valueAsNumber)})]}),(0,Y.jsx)("button",{type:"button",className:"sl-page","aria-label":"Next page",disabled:i>=e,onClick:()=>o(i+1),children:(0,Y.jsx)(sn,{})}),(0,Y.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page "+e,title:"Last page",disabled:i===e,onClick:()=>o(e),children:(0,Y.jsx)(nh,{})})]})})}_();var vt=U(Re(),1);var $e=U(K(),1),li=e=>(0,$e.jsx)("div",{className:"sl-scroll sl-sheet",tabIndex:0,role:"group","aria-label":e["aria-label"]??"Table",children:(0,$e.jsx)("table",{...e,className:Se("sl-table",e.className)})}),du=42;function tl({label:e,rows:t,columns:n,rowKey:a,detail:l,detailHeight:o=128,height:i=420,rowHeight:r,minWidth:s=640,selected:c,defaultSelected:u,onSelectedChange:p,selectable:f,compact:d,compactHeight:g=68,empty:w="Nothing here yet."}){let[E,h]=(0,vt.useState)(null),[b,S]=(0,vt.useState)(null),[y,x]=(0,vt.useState)(0),[R,N]=(0,vt.useState)(!1),[M,v]=(0,vt.useState)({top:0,h:600,w:1e3}),[C,T]=le(c,u??new Set,p),[O,B]=(0,vt.useState)(48),D=!!d&&M.w<560,A=D?g:r??O,V=D?0:s,X=(0,vt.useRef)(null),de=(0,vt.useRef)(!1),ut=(0,vt.useRef)(0),ye=(0,vt.useMemo)(()=>{let P=E&&n.find(te=>te.key===E.key)?.sort;if(!P)return t;let ce=E.down?-1:1;return t.map(te=>[P(te),te]).sort(([te],[Ge])=>te<Ge?-ce:te>Ge?ce:0).map(([,te])=>te)},[t,E,n]),En=!!l,tt=(0,vt.useMemo)(()=>!En||b===null?-1:ye.findIndex(P=>a(P)===b),[ye,b,a,En]);(0,vt.useEffect)(()=>{let P=X.current,ce=P.querySelector(".sl-grid-measure"),te=new ResizeObserver(()=>{B(ce.offsetHeight||48),v(Ge=>({...Ge,h:P.clientHeight,w:P.clientWidth}))});return te.observe(ce),te.observe(P),()=>te.disconnect()},[]),(0,vt.useEffect)(()=>{X.current&&(X.current.scrollTop=0),v(P=>P.top?{...P,top:0}:P),x(0),ut.current=0},[t,E]);let Wn=(0,vt.useRef)(!1);(0,vt.useEffect)(()=>{if(!Wn.current||tt<0)return;Wn.current=!1;let P=X.current,ce=tt*A,te=ce+A+o+du;ce<P.scrollTop?P.scrollTop=ce:te>P.scrollTop+P.clientHeight&&(P.scrollTop=Math.min(ce,te-P.clientHeight))},[tt,A,o]);let xe=P=>{Wn.current=P!==null,N(!0),S(P)};(0,vt.useEffect)(()=>{if(!R)return;let P=setTimeout(()=>N(!1),460);return()=>clearTimeout(P)},[R,b]);let Vt=tt>=0?o:0,It=P=>P*A+(tt>=0&&P>tt?Vt:0),nt=P=>{let ce=Math.floor(P/A);return tt>=0&&ce>tt?Math.max(tt,Math.floor((P-Vt)/A)):ce},Nn=Math.max(0,nt(M.top)-6),j=Math.min(ye.length,nt(M.top+M.h)+7);(0,vt.useEffect)(()=>{de.current&&(de.current=!1,X.current?.querySelector(`[data-i="${y}"]`)?.focus({preventScroll:!0}))});let ie=P=>{let ce=Math.max(0,Math.min(ye.length-1,P)),te=X.current,Ge=It(ce),pn=du;Ge<te.scrollTop?te.scrollTop=Ge:Ge+A+pn>te.scrollTop+te.clientHeight&&(te.scrollTop=Ge+A+pn-te.clientHeight),v(xt=>({...xt,top:te.scrollTop})),de.current=!0,x(ce)},Le=(P,ce=!1)=>{let te=new Set(C),Ge=a(ye[P]),pn=!te.has(Ge),[xt,Du]=ce&&ut.current<ye.length?[Math.min(ut.current,P),Math.max(ut.current,P)]:[P,P];for(let qd=xt;qd<=Du;qd++){let lg=a(ye[qd]);pn?te.add(lg):te.delete(lg)}ut.current=P,T(te)},jt=(P,ce)=>{if(P.target!==P.currentTarget){P.key==="Escape"&&b!==null&&(P.stopPropagation(),x(ce),de.current=!0,xe(null));return}let te=Math.max(1,Math.floor(M.h/A)-2),Ge={ArrowDown:ce+1,ArrowUp:ce-1,PageDown:ce+te,PageUp:ce-te,Home:0,End:ye.length-1}[P.key];if(Ge!==void 0)P.preventDefault(),ie(Ge);else if(P.key==="Enter"&&l){P.preventDefault();let pn=a(ye[ce]);xe(b===pn?null:pn)}else P.key===" "&&f?(P.preventDefault(),Le(ce,P.shiftKey)):P.key==="Escape"&&b!==null&&(P.stopPropagation(),xe(null))},Tt=(f?D?"40px ":"52px ":"")+(D?"minmax(0, 1fr)":n.map(P=>P.width??"minmax(0, 1fr)").join(" "))+(l?D?" 32px":" 44px":""),Xe=(0,vt.useMemo)(()=>{if(!f||!C.size||!ye.length)return{all:!1,some:!1};let P=0;for(let ce of ye)C.has(a(ce))&&P++;return{all:P===ye.length,some:P>0}},[ye,C,f,a]),Bl=()=>{let P=new Set(C);for(let ce of ye)Xe.all?P.delete(a(ce)):P.add(a(ce));T(P)};return(0,$e.jsxs)("div",{ref:X,className:"sl-grid",role:l?"treegrid":"grid","aria-label":e,"aria-rowcount":ye.length+1,"aria-multiselectable":f||void 0,tabIndex:-1,"data-slim":D||void 0,"data-whole-rows":tt<0&&M.h>du&&(M.h-du)%A===0||void 0,style:{height:i,"--sl-head-height":du+"px","--cols":Tt,"--rh":`${A}px`,"--minw":`${V}px`,"--sl-detail-in":f?"70px":"20px",containerType:"inline-size"},onScroll:P=>{let ce=P.currentTarget.scrollTop;v(te=>te.top===ce?te:{...te,top:ce})},children:[(0,$e.jsx)("i",{className:"sl-grid-measure","aria-hidden":!0}),(0,$e.jsxs)("div",{className:"sl-grid-head sl-row",role:"row","aria-rowindex":1,children:[f&&(0,$e.jsx)("span",{role:"columnheader","aria-label":"Select",children:(0,$e.jsx)(cn,{"aria-label":"Select all rows",checked:Xe.all,disabled:!ye.length,indeterminate:Xe.some&&!Xe.all,onChange:Bl})}),D?(0,$e.jsx)("span",{role:"columnheader",children:e}):n.map(P=>{let ce=E?.key===P.key;return(0,$e.jsx)("span",{role:"columnheader","data-num":P.num,"aria-sort":ce?E.down?"descending":"ascending":void 0,children:P.sort?(0,$e.jsx)("button",{type:"button",onClick:()=>h(ce?E.down?null:{key:P.key,down:!0}:{key:P.key,down:!1}),children:P.header}):P.header},P.key)}),l&&(0,$e.jsx)("span",{role:"columnheader",children:(0,$e.jsx)("span",{className:"sl-vh",children:"Details"})})]}),ye.length===0?(0,$e.jsx)("div",{role:"row",children:(0,$e.jsx)("div",{role:"gridcell",style:{padding:20},children:w})}):(0,$e.jsx)("div",{role:"rowgroup","data-glide":R||void 0,className:"sl-grid-body",style:{height:ye.length*A+Vt},children:ye.slice(Nn,j).map((P,ce)=>{let te=Nn+ce,Ge=a(P),pn=te===tt;return(0,$e.jsxs)("div",{"data-i":te,role:"row","aria-rowindex":te+2,"aria-selected":f?C.has(Ge):void 0,"aria-expanded":l?pn:void 0,"data-open":pn,tabIndex:te===y||y<Nn&&ce===0||y>=j&&te===j-1?0:-1,className:"sl-grid-row",style:{transform:`translateY(${It(te)}px)`,height:pn?A+o:A},onKeyDown:xt=>jt(xt,te),onFocus:xt=>{xt.target===xt.currentTarget&&x(te)},onClick:xt=>{!l||xt.target.closest("button, a, input, label, select, textarea, .sl-grid-detail")||(x(te),xe(pn?null:Ge))},children:[(0,$e.jsxs)("div",{className:"sl-row",role:"presentation",children:[f&&(0,$e.jsx)("span",{role:"gridcell",children:(0,$e.jsx)(cn,{"aria-label":`Select row ${te+1}`,tabIndex:-1,checked:C.has(Ge),onChange:xt=>Le(te,xt.nativeEvent.shiftKey)})}),D?(0,$e.jsx)("span",{role:"gridcell",className:"sl-slim",children:d(P)}):n.map(xt=>(0,$e.jsx)("span",{role:"gridcell","data-num":xt.num,children:xt.cell(P)},xt.key)),l&&(0,$e.jsx)("span",{role:"gridcell",className:"sl-more",children:(0,$e.jsx)(sn,{size:16,className:"sl-turn"})})]}),pn&&(0,$e.jsx)("div",{className:"sl-grid-detail",role:"gridcell",style:{height:o},children:l(P)})]},Ge)})})]})}_();var rt=U(Re(),1);var Q=U(K(),1),Ra=864e5,al=(e,t,n)=>new Date(0).setUTCFullYear(e,t,n),fu=e=>{let[t,n,a]=e.split("-").map(Number);return al(t,n-1,a)},nl=e=>new Date(e).toISOString().slice(0,10),xT=()=>{let e=new Date;return nl(al(e.getFullYear(),e.getMonth(),e.getDate()))};function FS({min:e="0001-01-01",max:t="9999-12-31",locale:n="en-GB",weekStart:a=1,focus:l,held:o,end:i,mark:r,onPick:s,onHover:c,many:u}){let[p,f]=(0,rt.useState)(""),d=j=>e&&j<e?e:t&&j>t?t:j,[g,w]=(0,rt.useState)(()=>d(l||"2026-01-01")),[E,h]=(0,rt.useState)("days"),[b,S]=(0,rt.useState)(0),y=(0,rt.useRef)(null),x=j=>{j==="years"&&S(Math.min(9988,Math.max(1,v-4))),N.current=!0,h(j)},R=(0,rt.useRef)(null),N=(0,rt.useRef)(!1);(0,rt.useEffect)(()=>{let j=xT();f(j),l||(R.current?.contains(document.activeElement)&&(N.current=!0),w(d(j)))},[]),(0,rt.useEffect)(()=>{let j=d(l||g);j!==g&&(R.current?.contains(document.activeElement)&&(N.current=!0),w(j))},[l,e,t]),ee(()=>{N.current&&(N.current=!1,(E==="days"?R.current?.querySelector(`[data-d="${g}"]`):y.current?.querySelector("[aria-pressed=true]:not(:disabled)")??y.current?.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0}))},[g,E,b]);let M=new Date(fu(g)),v=M.getUTCFullYear(),C=M.getUTCMonth(),T=al(v,C,1),O=T-(new Date(T).getUTCDay()-a+7)%7*Ra,B=j=>{let ie=new Date(al(v,C+j+1,0)).getUTCDate(),Le=al(v,C+j,Math.min(M.getUTCDate(),ie));return nl(Math.min(al(9999,11,31),Math.max(al(1,0,1),Le)))},{monthTitle:D,monthLong:A,monthShort:V,weekday:X,shortDay:de,fullDate:ut}=(0,rt.useMemo)(()=>{let j=ie=>new Intl.DateTimeFormat(n,{...ie,timeZone:"UTC"}).format;return{monthLong:j({month:"long"}),monthShort:j({month:"short"}),monthTitle:j({month:"long",year:"numeric"}),weekday:j({weekday:"long"}),shortDay:j({weekday:"short"}),fullDate:j({dateStyle:"full"})}},[n]),ye=D(T),En=j=>{let ie=fu(g),Le=(M.getUTCDay()-a+7)%7,jt=getComputedStyle(j.currentTarget).direction==="rtl"?-1:1,Tt={Home:nl(ie-Le*Ra),End:nl(ie+(6-Le)*Ra),ArrowLeft:nl(ie-jt*Ra),ArrowRight:nl(ie+jt*Ra),ArrowUp:nl(ie-7*Ra),ArrowDown:nl(ie+7*Ra),PageUp:B(j.shiftKey?-12:-1),PageDown:B(j.shiftKey?12:1)}[j.key];if(Tt){j.preventDefault();let Xe=d(Tt.startsWith("+")?t:Tt);N.current=Xe!==g,w(Xe),c?.(Xe)}},tt=Number(e?.slice(0,4)??1),Wn=Number(t?.slice(0,4)??9999),xe=j=>d(B(j)),Vt=j=>E==="years"?j<0?b<=tt:b+11>=Wn:E==="months"?j<0?v<=tt:v>=Wn:xe(j).slice(0,7)===g.slice(0,7),It=j=>{E==="years"?S(Math.min(9988,Math.max(1,b+j*12))):w(xe(E==="days"?j:12*j))},nt=E==="years",Nn=nt?"12 years":E==="months"?"year":"month";return(0,Q.jsxs)("div",{className:"sl-cal","data-escape-local":E!=="days"||void 0,onKeyDown:j=>{j.key==="Escape"&&E!=="days"&&(j.preventDefault(),j.stopPropagation(),x("days"))},children:[(0,Q.jsxs)("header",{children:[(0,Q.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose month, "+A(T),"aria-expanded":E==="months",onClick:()=>x(E==="months"?"days":"months"),children:[(0,Q.jsx)("span",{children:A(T)}),(0,Q.jsx)(ca,{size:14})]}),(0,Q.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose year, "+v,"aria-expanded":nt,onClick:()=>x(nt?"days":"years"),children:[v,(0,Q.jsx)(ca,{size:14})]}),(0,Q.jsx)("span",{className:"sl-vh","aria-live":"polite",children:nt?b+"\u2013"+(b+11):ye}),(0,Q.jsx)("button",{type:"button",className:"sl-step","aria-label":nt?"Previous 12 years":"Back a "+Nn,disabled:Vt(-1),onClick:()=>It(-1),children:(0,Q.jsx)(wl,{})}),(0,Q.jsx)("button",{type:"button",className:"sl-step","aria-label":"Next "+Nn,disabled:Vt(1),onClick:()=>It(1),children:(0,Q.jsx)(sn,{})})]}),E!=="days"?(0,Q.jsx)("div",{className:"sl-periods",ref:y,role:"group","aria-label":nt?"Years":"Months",onKeyDown:j=>{let ie=getComputedStyle(j.currentTarget).direction==="rtl"?-1:1,Le={ArrowLeft:-ie,ArrowRight:ie,ArrowUp:-3,ArrowDown:3}[j.key];if(!Le)return;j.preventDefault();let jt=Array.from(j.currentTarget.querySelectorAll("button"));jt[jt.indexOf(j.target)+Le]?.focus()},children:Array.from({length:12},(j,ie)=>{let Le=nt?b+ie:v,jt=nt?C:ie,Tt=al(Le,jt,1),Xe=nl(Tt).slice(0,7);return(0,Q.jsx)("button",{type:"button","aria-pressed":nt?Le===v:ie===C,disabled:nt?Le<tt||Le>Wn:!!(e&&Xe<e.slice(0,7)||t&&Xe>t.slice(0,7)),"aria-label":nt?String(Le):A(Tt),onClick:()=>{w(xe((Le-v)*12+jt-C)),x(nt?"months":"days")},children:nt?Le:V(Tt)},ie)})},E):(0,Q.jsxs)("div",{ref:R,className:"sl-month",role:"grid","aria-multiselectable":u||void 0,"aria-label":ye,onKeyDown:En,onPointerLeave:()=>c?.(null),children:[(0,Q.jsx)(dt,{at:`${T} ${r}`,one:!u,runs:u,radius:19,reach:38}),(0,Q.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(j,ie)=>(0,Q.jsx)("span",{role:"columnheader","aria-label":X(O+ie*Ra),children:de(O+ie*Ra)},ie))}),Array.from({length:6},(j,ie)=>(0,Q.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(Le,jt)=>{let Tt=O+(ie*7+jt)*Ra,Xe=nl(Tt),Bl=o(Xe);return(0,Q.jsx)("div",{role:"gridcell","aria-selected":Bl,"data-end":i?.(Xe)||void 0,"data-fuse":Bl,children:(0,Q.jsx)("button",{type:"button","data-d":Xe,"data-out":new Date(Tt).getUTCMonth()!==C,tabIndex:Xe===g?0:-1,disabled:Tt<al(1,0,1)||Tt>al(9999,11,31)||Xe<e||Xe>t,"aria-current":Xe===p?"date":void 0,"aria-label":ut(Tt),onPointerEnter:P=>!P.currentTarget.disabled&&c?.(Xe),onClick:()=>s(Xe),children:new Date(Tt).getUTCDate()})},Xe)})},ie))]},T)]})}function oi({value:e,defaultValue:t="",onValueChange:n,...a}){let[l,o]=le(e,t,n);return(0,Q.jsx)(FS,{...a,focus:l,mark:l,held:i=>i===l,onPick:o})}function Rl({value:e,defaultValue:t={from:"",to:""},onValueChange:n,fold:a,label:l="Dates",...o}){let[i,r]=le(e,t,n),[s,c]=(0,rt.useState)(!1),u=(0,rt.useId)(),p=(0,rt.useRef)(null),[f,d]=(0,rt.useState)(null),[g,w]=(0,rt.useState)(null),E=()=>{c(!1),d(null),w(null)},h=f??i.from,b=f?g??f:i.to,[S,y]=h<=b?[h,b]:[b,h],x=S&&y?Math.round((fu(y)-fu(S))/Ra)+1:0,R=C=>new Intl.DateTimeFormat(o.locale??"en-GB",{day:"numeric",month:"short",timeZone:"UTC"}).format(fu(C)),N=f?`${R(f)}, now pick the last day`:x?`${R(S)} to ${R(y)}`:a?"Pick two days":"Pick the first day",M=(0,Q.jsx)(FS,{...o,many:!0,focus:f??i.from,mark:`${S} ${y}`,held:C=>!!S&&C>=S&&C<=y,end:C=>C===S||C===y,onHover:C=>f&&w(C),onPick:C=>{if(f){let[T,O]=C<f?[C,f]:[f,C];d(null),w(null),r({from:T,to:O}),a&&c(!1)}else d(C)}}),v=x>0&&!f&&(0,Q.jsxs)("small",{children:[x," ",x===1?"day":"days"]});return a?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("button",{ref:p,type:"button",className:"sl-box sl-picker","data-open":s,"aria-expanded":s,"aria-controls":s?u:void 0,onClick:()=>s?E():c(!0),children:[(0,Q.jsxs)("b",{className:"sl-vh",children:[l,": "]}),(0,Q.jsx)("span",{"data-empty":!x||void 0,children:N}),v,(0,Q.jsx)(gr,{})]}),(0,Q.jsx)(bt,{flush:!0,open:s,onClose:E,anchor:p,id:u,focus:!0,role:"dialog",label:l,children:(0,Q.jsx)("div",{className:"sl-cal-pop",children:M})})]}):(0,Q.jsxs)("div",{className:"sl-range",children:[M,(0,Q.jsxs)("p",{role:"status",children:[(0,Q.jsx)("span",{children:N}),v]})]})}function KS({type:e,value:t,defaultValue:n="",onValueChange:a,label:l,children:o,...i}){let[r,s]=le(t,n,a),[c,u]=(0,rt.useState)(!1),p=(0,rt.useRef)(null),f=(0,rt.useId)(),d=()=>u(!1),g=e==="date",w=g?"Calendar":"Choose time";return(0,Q.jsxs)("div",{className:"sl-combo sl-temporal","data-open":c,children:[(0,Q.jsx)(Ce,{...i,type:e,innerRef:p,value:r,"aria-label":l,onChange:E=>s(E.target.value),onKeyDown:E=>{E.altKey&&E.key==="ArrowDown"&&(E.preventDefault(),u(!0))},onClick:E=>E.preventDefault(),after:(0,Q.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet",disabled:i.disabled,"aria-label":w,"aria-haspopup":"dialog","aria-controls":c?f:void 0,"aria-expanded":c,onClick:()=>u(!c),children:g?(0,Q.jsx)(gr,{}):(0,Q.jsx)(ch,{})})}),(0,Q.jsx)(bt,{flush:!0,open:c&&!i.disabled,onClose:d,anchor:p,id:f,focus:!0,role:"dialog",label:l??w,children:o(r,s,d)})]})}function Or({locale:e,weekStart:t,...n}){return(0,Q.jsx)(KS,{...n,type:"date",children:(a,l,o)=>(0,Q.jsx)("div",{className:"sl-cal-pop",children:(0,Q.jsx)(oi,{locale:e,weekStart:t,min:n.min,max:n.max,value:a,onValueChange:i=>{l(i),o()}})})})}var gh=e=>String(e).padStart(2,"0");function JS({label:e,count:t,value:n,disabled:a,onSelect:l}){let o=(0,rt.useRef)(null);return ee(()=>{let i=o.current,r=()=>{let c=i.querySelector("[aria-checked=true]");c&&i.clientHeight&&(i.scrollTop=c.offsetTop-(i.clientHeight-c.offsetHeight)/2)};r();let s=new ResizeObserver(r);return s.observe(i),()=>s.disconnect()},[n]),(0,Q.jsxs)("div",{className:"sl-time-column",children:[(0,Q.jsx)("strong",{children:e}),(0,Q.jsx)("div",{ref:o,role:"radiogroup","aria-label":e,className:"sl-time-rail",onKeyDown:i=>{let r={ArrowUp:-1,ArrowDown:1,Home:-1,End:1}[i.key];if(!r)return;i.preventDefault();let s=i.key==="Home"?0:i.key==="End"?t-1:n+r;for(;s>=0&&s<t&&a(s);)s+=r;s>=0&&s<t&&(l(s),i.currentTarget.children[s]?.focus({preventScroll:!0}))},children:Array.from({length:t},(i,r)=>(0,Q.jsx)("button",{type:"button",role:"radio","aria-checked":r===n,tabIndex:r===n?0:-1,"data-autofocus":r===n||void 0,disabled:a(r),onClick:()=>l(r),children:gh(r)},r))})]})}function wT({value:e,min:t="00:00",max:n="23:59",set:a,close:l}){let o=p=>t<=n?p>=t&&p<=n:p>=t||p<=n,i=e&&o(e)?e:t,r=Number(i.slice(0,2)),s=Number(i.slice(3,5)),c=(p,f)=>gh(p)+":"+gh(f),u=p=>p===Number(t.slice(0,2))?t:c(p,0);return(0,Q.jsxs)("div",{className:"sl-clock",onKeyDown:p=>{p.key==="Enter"&&p.target.matches("[role=radio]")&&(p.preventDefault(),l())},children:[(0,Q.jsx)(JS,{label:"Hours",count:24,value:r,disabled:p=>!o(u(p)),onSelect:p=>a(o(c(p,s))?c(p,s):u(p))}),(0,Q.jsx)(JS,{label:"Minutes",count:60,value:s,disabled:p=>!o(c(r,p)),onSelect:p=>a(c(r,p))}),(0,Q.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:()=>{i!==e&&a(i),l()},children:["Done \xB7 ",i]})]})}function ii(e){return(0,Q.jsx)(KS,{...e,type:"time",children:(t,n,a)=>(0,Q.jsx)(wT,{value:t,set:n,close:a,min:e.min,max:e.max})})}_();var ma=U(Re(),1);var ne=U(K(),1),yo=({title:e,tone:t="plain",children:n})=>(0,ne.jsxs)("div",{className:"sl-alert","data-tone":t,role:t==="warn"?"alert":"note",children:[(0,ne.jsx)("span",{className:"sl-signal",children:t==="warn"?(0,ne.jsx)(Tl,{size:21}):(0,ne.jsx)(br,{size:21})}),(0,ne.jsxs)("div",{children:[(0,ne.jsx)("strong",{children:e}),n]})]}),mu=({ratio:e=16/9,...t})=>(0,ne.jsx)("div",{...t,style:{aspectRatio:e,overflow:"clip",...t.style}});function Zn({name:e,src:t}){let[n,a]=(0,ma.useState)(),l=e.trim().split(/\s+/).map(o=>o[0]).slice(0,2).join("");return(0,ne.jsx)("span",{className:"sl-avatar",role:"img","aria-label":e,children:t&&n!==t?(0,ne.jsx)("img",{src:t,alt:"",onError:()=>a(t)}):(0,ne.jsx)("span",{"aria-hidden":!0,children:l})})}var nn=({tone:e="plain",color:t,dot:n=!t,...a})=>(0,ne.jsxs)("span",{...a,"data-tone":t?void 0:e,"data-color":t,className:Se("sl-badge",a.className),children:[n&&(0,ne.jsx)("i",{"aria-hidden":!0}),a.children]}),ri=({title:e,children:t,...n})=>(0,ne.jsxs)("section",{...n,className:Se("sl-card",n.className),children:[e&&(0,ne.jsx)("h3",{children:e}),t]}),Aa=({title:e,children:t})=>(0,ne.jsxs)("div",{className:"sl-empty",children:[(0,ne.jsx)("strong",{children:e}),t]}),pa=({before:e,title:t,hint:n,after:a})=>(0,ne.jsxs)("div",{className:"sl-item",children:[e,(0,ne.jsxs)("div",{children:[t,n&&(0,ne.jsx)("small",{children:n})]}),a]}),Dr=e=>(0,ne.jsx)("kbd",{...e,className:Se("sl-kbd",e.className)}),pu=({orientation:e="horizontal"})=>e==="horizontal"?(0,ne.jsx)("hr",{className:"sl-sep"}):(0,ne.jsx)("div",{role:"separator","aria-orientation":"vertical",className:"sl-sep"}),si=({width:e="100%",height:t})=>(0,ne.jsx)("span",{className:"sl-skel","aria-hidden":!0,style:{width:e,height:t}}),hu=({label:e="Loading"})=>(0,ne.jsxs)("span",{className:"sl-spin",role:"status","aria-label":e,children:[(0,ne.jsx)("i",{}),(0,ne.jsx)("i",{}),(0,ne.jsx)("i",{})]}),gu=({label:e,...t})=>(0,ne.jsx)("div",{...t,tabIndex:0,role:"group","aria-label":e,className:Se("sl-scroll",t.className)}),Br=e=>(0,ne.jsx)("div",{...e,className:Se("sl-prose",e.className)}),YS=(0,ma.createContext)("ltr"),TT=()=>(0,ma.use)(YS),bu=({dir:e,children:t})=>(0,ne.jsx)(YS,{value:e,children:(0,ne.jsx)("div",{dir:e,children:t})});function st({code:e,title:t}){let[n,a]=(0,ma.useState)("");return(0,ma.useEffect)(()=>{if(!n)return;let l=setTimeout(()=>a(""),2e3);return()=>clearTimeout(l)},[n]),(0,ne.jsxs)("div",{className:"sl-code",children:[(0,ne.jsxs)("header",{children:[(0,ne.jsx)("span",{children:t}),(0,ne.jsxs)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":n||"Copy",onClick:()=>{Promise.resolve().then(()=>navigator.clipboard.writeText(e)).then(()=>a("Copied"),()=>a("Select it to copy"))},children:[n==="Copied"?(0,ne.jsx)(en,{size:16,className:"sl-draw"}):(0,ne.jsx)(Xs,{size:16}),(0,ne.jsx)("span",{className:"sl-vh",role:"status",children:n})]})]}),(0,ne.jsx)("pre",{tabIndex:0,"aria-label":t??"Code",children:e})]})}function ET({share:e}){let t=(0,ma.useRef)(null),n=zn(0,a=>{t.current&&(t.current.style.clipPath=`inset(${100-Math.max(a,0)}% 0 0 0 round 7px)`)},260,26);return ee(()=>n.to(e*100),[e,n]),(0,ne.jsx)("i",{ref:t})}function ui({title:e,data:t,format:n=String,height:a=140}){let[l,o]=(0,ma.useState)(null),i=t.reduce((c,u)=>Math.max(c,u.value),0),r=l===null?null:t[l],s=t.length<=7?t:t.filter((c,u)=>u===0||u===t.length-1);return(0,ne.jsxs)("figure",{className:"sl-chart",style:{"--ht":`${a}px`},children:[(0,ne.jsxs)("figcaption",{children:[(0,ne.jsx)("strong",{children:e}),(0,ne.jsx)("span",{"aria-live":"polite",children:r?`${r.label}: ${n(r.value)}`:t.length?`Highest: ${n(i)}`:"No data"})]}),(0,ne.jsx)("div",{"data-hot":!!r||void 0,onBlur:c=>{c.currentTarget.contains(c.relatedTarget)||o(null)},onPointerLeave:c=>{let u=Array.from(c.currentTarget.children).indexOf(document.activeElement);o(u<0?null:u)},onKeyDown:c=>{let u={ArrowRight:1,ArrowLeft:-1}[c.key];if(u){c.preventDefault();let p=Array.from(c.currentTarget.children).indexOf(c.target),f=getComputedStyle(c.currentTarget).direction==="rtl"?-u:u;c.currentTarget.children[p+f]?.focus({preventScroll:!0})}},children:t.map((c,u)=>(0,ne.jsx)("button",{type:"button",tabIndex:u===(r?l:0)?0:-1,"data-at":u===l||void 0,"aria-label":`${c.label}: ${n(c.value)}`,onPointerMove:p=>{p.pointerType!=="touch"&&(p.movementX||p.movementY)&&o(u)},onFocus:()=>o(u),onClick:()=>o(u),children:(0,ne.jsx)(ET,{share:i?Math.max(0,c.value)/i:0})},u))}),(0,ne.jsx)("footer",{"aria-hidden":!0,"data-ends":s!==t||void 0,children:s.map((c,u)=>(0,ne.jsx)("span",{children:c.label},u))})]})}_();var Oa=U(Re(),1);var se=U(K(),1),zr=({children:e})=>(0,se.jsx)("div",{className:"sl-bubble",children:e}),ll=({from:e,side:t="start",time:n,children:a})=>(0,se.jsxs)("article",{className:"sl-msg","data-side":t,"aria-label":`${e}${n?`, ${n}`:""}`,children:[(0,se.jsx)(Zn,{name:e}),(0,se.jsxs)("div",{children:[(0,se.jsx)(zr,{children:a}),n&&(0,se.jsx)("small",{children:n})]})]}),vu=({children:e})=>(0,se.jsx)("div",{className:"sl-marker",children:e});function Hr({name:e,size:t,progress:n,onRemove:a}){n!==void 0&&(n=Math.max(0,Math.min(n,100)));let l=n!==void 0&&n<100;return(0,se.jsxs)("div",{className:"sl-attach",children:[(0,se.jsx)("b",{"aria-hidden":!0,children:(0,se.jsx)(Na,{})}),(0,se.jsxs)("span",{title:e,children:[(0,se.jsx)("span",{children:e}),(0,se.jsx)("small",{children:l?`Uploading, ${n}%`:t})]}),a&&(0,se.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":`Remove ${e}`,onClick:a,children:(0,se.jsx)(Cn,{size:16})}),l&&(0,se.jsx)("i",{style:{transform:`scaleX(${n/100})`,width:"100%"}})]})}function yu({label:e,count:t,children:n}){let a=(0,Oa.useRef)(null),l=(0,Oa.useRef)(!0),o=(0,Oa.useRef)(t),[i,r]=(0,Oa.useState)(0),s=()=>{let c=a.current;c.scrollTop=c.scrollHeight,l.current=!0,o.current=t,r(0)};return(0,Oa.useEffect)(()=>{l.current?s():r(Math.max(0,t-o.current))},[t]),(0,se.jsxs)("div",{className:"sl-chat",children:[(0,se.jsx)("div",{ref:a,role:"log","aria-label":e,tabIndex:0,onScroll:c=>{let u=c.currentTarget;l.current=u.scrollHeight-u.scrollTop-u.clientHeight<40,l.current&&(o.current=t,r(0))},children:n}),i>0&&(0,se.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:s,children:[(0,se.jsx)(sh,{size:16}),i," new"]})]})}function ci({questions:e,value:t,defaultValue:n={},onValueChange:a,onDone:l}){let[o,i]=le(t,n,a),[r,s]=(0,Oa.useState)(0),[c,u]=(0,Oa.useState)(),p=e[r],f=p&&(c??o[p.id]??p.options.find(g=>!g.disabled)?.value),d=g=>{u(void 0),s(g)};return(0,se.jsx)("div",{className:"sl-quest",children:e.map((g,w)=>w===r?(0,se.jsxs)("section",{"aria-label":`Question ${w+1} of ${e.length}`,children:[(0,se.jsx)("strong",{children:g.ask}),(0,se.jsx)(Ln,{fill:!0,label:g.ask,options:g.options,value:f,onValueChange:u}),(0,se.jsx)("div",{children:(0,se.jsx)("button",{type:"button",className:"sl-btn","data-tone":"act",disabled:!p?.options.some(E=>!E.disabled&&E.value===f),onClick:()=>{let E={...o,[g.id]:f};i(E);let h=e.findIndex(b=>!(b.id in E));d(h<0?e.length:h),h<0&&l?.(E)},children:w===e.length-1?"Finish":"Next"})})]},g.id):o[g.id]!==void 0?(0,se.jsxs)("button",{type:"button","aria-label":`${g.ask} ${g.options.find(E=>E.value===o[g.id])?.label}. Change`,onClick:()=>d(w),children:[(0,se.jsx)("span",{children:g.ask}),(0,se.jsx)("b",{children:g.options.find(E=>E.value===o[g.id])?.label}),(0,se.jsx)(sn,{size:16})]},g.id):null)})}function Al({label:e,steps:t,total:n,format:a=l=>l>=1e3?`${(l/1e3).toFixed(1)} s`:`${l} ms`}){let l=Math.max(1,n??t.reduce((o,i)=>Math.max(o,i.start+i.ms),0));return(0,se.jsx)("ol",{className:"sl-trace","aria-label":e,children:t.map(o=>(0,se.jsx)(NT,{s:o,end:l,format:a},o.id))})}function NT({s:e,end:t,format:n}){let[a,l]=(0,Oa.useState)(!1),o={className:"sl-trace-row","data-tone":e.tone,style:{"--w":`${Math.max(e.ms/t*100,1)}%`,"--l":`${e.start/t*100}%`}},i=!!(e.steps||e.detail),r=(0,se.jsxs)(se.Fragment,{children:[(0,se.jsxs)("span",{children:[i&&(0,se.jsx)(sn,{size:14,className:"sl-turn"}),e.label,e.tone==="warn"&&" (failed)"]}),(0,se.jsx)("i",{"aria-hidden":!0}),(0,se.jsx)("span",{children:n(e.ms)})]});return(0,se.jsxs)("li",{children:[i?(0,se.jsx)("button",{type:"button",...o,"aria-expanded":a,onClick:()=>l(!a),children:r}):(0,se.jsx)("div",{...o,children:r}),i&&(0,se.jsxs)(Vn,{open:a,children:[e.detail,e.steps&&(0,se.jsx)(Al,{label:e.label,steps:e.steps,total:t,format:n})]})]})}_();var yt=U(Re(),1);var ke=U(K(),1),di=[],QS=[],bh=new Set,Rd=e=>{di=e,bh.forEach(t=>t())},ZS=0;function Ad(e,t={}){Rd([{id:++ZS,text:e,at:Date.now(),...t},...di].slice(0,100))}var MT=Ad;function yh(e,t){let n=++ZS;Rd([{id:n,text:t.busy,at:Date.now(),busy:!0},...di].slice(0,100));let a=(l,o)=>Rd(di.map(i=>i.id===n?{id:n,text:l,at:Date.now(),tone:o}:i));return e.then(l=>a(typeof t.done=="function"?t.done(l):t.done),l=>a(typeof t.failed=="function"?t.failed(l):t.failed??"That did not work.","warn")),e}function $S(e){return bh.add(e),()=>{bh.delete(e)}}function vh(e){e.undo?.(),Rd(di.map(t=>t.id===e.id?{...t,undo:void 0,text:e.text+" Undone."}:t))}function kT({idle:e="Nothing new."}){let t=(0,yt.useSyncExternalStore)($S,()=>di,()=>QS),[n,a]=(0,yt.useState)(!1),l=(0,yt.useId)(),o=t[0];return(0,ke.jsxs)("section",{className:!o&&e===null?"sl-vh":"sl-ledger","aria-label":"Activity",children:[(0,ke.jsxs)("div",{children:[o&&(o.busy?(0,ke.jsx)("i",{className:"sl-ring","aria-hidden":!0}):o.tone==="warn"?(0,ke.jsx)(Tl,{size:16}):o.tone?(0,ke.jsx)(br,{size:16}):(0,ke.jsx)(en,{size:16,className:"sl-draw"},o.id)),(0,ke.jsx)("p",{role:"status","data-tone":o?.tone,children:(0,ke.jsx)("span",{className:o&&"sl-swap",children:o?.text??e},o?.id)}),o?.undo&&(0,ke.jsx)("button",{type:"button",onClick:()=>vh(o),children:"Undo"}),t.length>1&&(0,ke.jsx)("button",{type:"button","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:n?"Fold":`${t.length-1} earlier`})]}),(0,ke.jsx)(Vn,{open:n&&t.length>1,id:l,children:(0,ke.jsx)("ol",{children:t.slice(1).map(i=>(0,ke.jsxs)("li",{children:[(0,ke.jsx)("time",{children:new Date(i.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}),(0,ke.jsx)("span",{"data-tone":i.tone,children:i.text}),i.undo&&(0,ke.jsx)("button",{type:"button",onClick:()=>vh(i),children:"Undo"})]},i.id))})})]})}function Sh({position:e="bottom-right",duration:t=4500}={}){let n=(0,yt.useSyncExternalStore)($S,()=>di,()=>QS),a=(0,yt.useRef)(null),[l]=(0,yt.useState)(()=>Date.now()),[o,i]=(0,yt.useState)(()=>new Set),[r,s]=(0,yt.useState)(!1),[c,u]=(0,yt.useState)(!1),p=n.filter(g=>(g.busy||g.at>=l)&&!o.has(g.id)).slice(0,3),f=p[0],d=p.length>0;return ee(()=>{let g=a.current;if(!g?.showPopover)return;let w=()=>{g.matches(":popover-open")&&g.hidePopover(),g.showPopover()};if(!d){g.matches(":popover-open")&&g.hidePopover(),s(!1);return}w();let E=()=>u(!!document.querySelector("dialog:modal")),h=b=>{b.target instanceof HTMLDialogElement&&(b.target.open&&w(),E())};return E(),document.addEventListener("toggle",h,!0),()=>document.removeEventListener("toggle",h,!0)},[d,f?.id]),(0,yt.useEffect)(()=>{let g=()=>s(document.hidden);return document.addEventListener("visibilitychange",g),()=>document.removeEventListener("visibilitychange",g)},[]),(0,ke.jsxs)(ke.Fragment,{children:[(0,ke.jsx)("div",{className:"sl-vh",role:"status",children:f&&f.tone!=="warn"?[f.text,f.detail].filter(Boolean).join(" "):""}),(0,ke.jsx)("div",{className:"sl-vh",role:"alert",children:f?.tone==="warn"?[f.text,f.detail].filter(Boolean).join(" "):""}),(0,ke.jsx)("aside",{ref:a,popover:"manual",className:"sl-toaster","data-position":e,"aria-label":"Notifications",onPointerEnter:g=>g.pointerType==="mouse"&&s(!0),onPointerLeave:()=>s(!1),onFocus:()=>s(!0),onBlur:g=>!g.currentTarget.contains(g.relatedTarget)&&s(!1),children:p.map(g=>(0,ke.jsx)(RT,{report:g,held:r||c&&!!(g.undo||g.action),duration:t,gone:()=>i(w=>new Set([...w].slice(-99)).add(g.id))},g.id))})]})}function RT({report:e,held:t,duration:n,gone:a}){let l=(0,yt.useRef)(null),[o,i]=(0,yt.useState)(!1),r=(0,yt.useRef)(n),s=(0,yt.useRef)(null),c=(0,yt.useRef)(a);ee(()=>{c.current=a}),ee(()=>{r.current=n},[e.at,n]),(0,yt.useEffect)(()=>{if(t||e.busy||o)return;let d=Date.now(),g=setTimeout(()=>i(!0),Math.max(r.current,0));return()=>{clearTimeout(g),r.current=Math.max(r.current-(Date.now()-d),1200)}},[t,e.busy,e.at,n,o]),(0,yt.useEffect)(()=>{if(!o)return;let d=setTimeout(()=>c.current(),Bt()?0:150);return()=>clearTimeout(d)},[o]);let u=d=>{l.current.style.transform=d?`translateX(${d}px)`:"",l.current.style.opacity=d?String(Math.max(1-Math.abs(d)/240,0)):""},p=d=>{if(s.current===null)return;let g=d.type==="pointercancel"?0:d.clientX-s.current;if(s.current=null,l.current.dataset.away="",Math.abs(g)<72)return u(0);u(Math.sign(g)*260),setTimeout(()=>c.current(),Bt()?0:160)},f=e.undo?{label:"Undo",run:()=>vh(e)}:e.action;return(0,ke.jsxs)("div",{ref:l,className:"sl-toast","data-tone":e.tone,"data-leaving":o||void 0,onPointerDown:d=>{d.button||d.target.closest("button")||(s.current=d.clientX,delete l.current.dataset.away,d.currentTarget.setPointerCapture(d.pointerId))},onPointerMove:d=>s.current!==null&&u(d.clientX-s.current),onPointerUp:p,onPointerCancel:p,children:[e.busy?(0,ke.jsx)("i",{className:"sl-ring","aria-hidden":!0}):e.tone==="warn"?(0,ke.jsx)(Tl,{}):e.tone?(0,ke.jsx)(br,{}):(0,ke.jsx)(en,{className:"sl-draw"}),(0,ke.jsxs)("div",{children:[e.text,e.detail&&(0,ke.jsx)("small",{children:e.detail})]}),f&&!e.busy&&(0,ke.jsx)("button",{type:"button",onClick:()=>{i(!0),f.run()},children:f.label}),!e.busy&&(0,ke.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:()=>i(!0),children:(0,ke.jsx)(Cn,{size:15})})]})}_();var Be=U(Re(),1);var me=U(K(),1),WS=(0,Be.createContext)(null);function Ol({children:e,submit:t,onSubmit:n,ready:a="Everything is in place",label:l,columns:o=2}){let[i,r]=(0,Be.useState)([]),[s,c]=(0,Be.useState)(!1),u=(0,Be.useRef)(null);ee(()=>{let M=null;for(let v of u.current?.querySelectorAll("[data-grid]")??[]){M=null;for(let C of[...v.children].filter(T=>T.classList.contains("sl-cell")))C.removeAttribute("data-alone"),C.hasAttribute("data-wide")?(M?.setAttribute("data-alone",""),M=null):M=M?null:C;M?.setAttribute("data-alone","")}});let p=(0,Be.useRef)(null),f=(0,Be.useCallback)(M=>r(v=>{let C=v.findIndex(O=>O.id===M.id);if(C<0)return[...v,M];let T=[...v];return T[C]=M,T}),[]),d=(0,Be.useCallback)(M=>r(v=>v.filter(C=>C.id!==M)),[]),g=(0,Be.useRef)(!1),w=(0,Be.useRef)(new Set);(0,Be.useEffect)(()=>{let M=()=>{g.current=!0},v=()=>{g.current=!1;for(let C of w.current)setTimeout(C);w.current.clear()};return addEventListener("pointerdown",M,!0),addEventListener("pointerup",v,!0),addEventListener("pointercancel",v,!0),()=>{removeEventListener("pointerdown",M,!0),removeEventListener("pointerup",v,!0),removeEventListener("pointercancel",v,!0)}},[]);let E=(0,Be.useCallback)(M=>{g.current?w.current.add(M):M()},[]),h=(0,Be.useMemo)(()=>({put:f,drop:d,tried:s,calm:E}),[f,d,s,E]),b=i.filter(M=>M.needed).sort((M,v)=>M.el&&v.el&&M.el.compareDocumentPosition(v.el)&2?1:-1),S=b.filter(M=>!M.done),y=!S.length,x=M=>{M.el?.scrollIntoView({block:"nearest",behavior:Bt()?"instant":"smooth"}),M.el?.querySelector("input:not([type=hidden]), select, textarea, button, [tabindex='0']")?.focus({preventScroll:!0})},R=M=>{M.preventDefault(),p.current?.click()},N=i.map(M=>M.id+M.done+M.bad).join();return(0,me.jsx)(WS,{value:h,children:(0,me.jsx)(e1,{value:N,children:(0,me.jsxs)("form",{ref:u,className:"sl-form","data-columns":o,noValidate:!0,"aria-label":l,onSubmit:R,children:[(0,me.jsx)(t1,{stamp:N,children:e}),(0,me.jsxs)("div",{className:"sl-form-end","data-whole":y,children:[(0,me.jsx)("div",{className:"sl-steps","aria-hidden":!0,"data-whole":y,children:b.map(M=>(0,me.jsx)("i",{"data-on":M.done},M.id))}),(0,me.jsxs)("div",{role:"status",children:[y?(0,me.jsx)("strong",{className:"sl-swap",children:a},"ok"):(0,me.jsxs)("span",{children:[S.length," left: "]},"no"),!y&&S.slice(0,3).map(M=>(0,me.jsx)("button",{type:"button",className:"sl-term",onClick:()=>x(M),children:M.label},M.id)),S.length>3&&(0,me.jsxs)("span",{children:["and ",S.length-3," more"]})]}),(0,me.jsx)(I,{tone:"act",onClick:M=>{y||(M.preventDefault(),c(!0),x(S[0]))},onRun:async()=>{let M=await n();return c(!1),M},children:(0,me.jsx)("span",{ref:M=>{p.current=M?.closest("button")??null},children:t})})]})]})})})}var e1=(0,Be.createContext)(""),t1=({stamp:e,children:t})=>(0,me.jsxs)("div",{className:"sl-form-grid","data-grid":!0,children:[(0,me.jsx)(dt,{at:e,radius:20,reach:40,trace:"none"}),t]});function Su({title:e,hint:t,children:n}){let a=(0,Be.use)(e1),l=(0,Be.useId)();return(0,me.jsxs)("section",{className:"sl-form-part","aria-labelledby":l,children:[(0,me.jsxs)("header",{children:[(0,me.jsx)("h3",{id:l,children:e}),t&&(0,me.jsx)("p",{children:t})]}),(0,me.jsx)(t1,{stamp:a,children:n})]})}function kt({name:e,label:t,hint:n,value:a,check:l,optional:o,wide:i,group:r,children:s}){let c=(0,Be.use)(WS);if(!c)throw new Error("Slat: put <FormField> inside a <Form>.");let u=(0,Be.useRef)(null),[p,f]=(0,Be.useState)(!1),d=a==null||typeof a=="string"&&!a.trim()||Array.isArray(a)&&!a.length,g=d?o?void 0:"Still needed":l?.(a),w=!d&&!g,{put:E,drop:h,tried:b}=c,S=g&&(b||p&&!d)?g:void 0,y=!!S;ee(()=>{E({id:e,label:t,done:w||!!o&&d,bad:y,needed:!o||!d,el:u.current})},[e,t,w,y,o,d,E]),ee(()=>()=>h(e),[e,h]);let x=n;return(0,me.jsx)("div",{ref:u,className:Se("sl-cell",S&&"sl-cell-bad"),"data-wide":i||void 0,"data-fuse":w&&!S,"data-done":w||void 0,onBlur:R=>{R.currentTarget.contains(R.relatedTarget)||c.calm(()=>f(!0))},children:r?(0,me.jsxs)("div",{className:"sl-field",children:[(0,me.jsxs)("span",{className:"sl-label","aria-hidden":!0,children:[t,o&&(0,me.jsx)("i",{children:"Optional"})]}),s,(S||x)&&(0,me.jsx)("div",{role:S?"alert":void 0,className:S?"sl-err":"sl-hint",children:S||x},S?1:0)]}):(0,me.jsx)(qt,{label:o?(0,me.jsxs)(me.Fragment,{children:[t,(0,me.jsx)("i",{children:"Optional"})]}):t,hint:x,error:S,children:s})})}function Ch({items:e,onItemsChange:t,blank:n,children:a,add:l="Add another",name:o,min:i=0}){let r=(0,Be.useRef)([]),s=(0,Be.useRef)(0),c=(0,Be.useRef)(null);for(;r.current.length<e.length;)r.current.push(s.current++);return(0,me.jsxs)("div",{ref:c,className:"sl-repeat",children:[e.map((u,p)=>(0,me.jsx)(AT,{children:(0,me.jsxs)("div",{className:"sl-repeat-row",role:"group","aria-label":`${o} ${p+1}`,children:[(0,me.jsx)("div",{children:a(u,f=>t(e.map((d,g)=>g===p?f:d)),p)}),(0,me.jsx)(I,{className:"sl-icon",tone:"quiet","aria-label":`Remove ${o.toLowerCase()} ${p+1}`,disabled:e.length<=i,icon:(0,me.jsx)(Cn,{size:15}),onClick:()=>{r.current.splice(p,1),t(e.filter((f,d)=>d!==p)),c.current?.querySelector(".sl-repeat-add")?.focus()}})]})},r.current[p])),(0,me.jsx)(I,{className:"sl-repeat-add",tone:"quiet",icon:(0,me.jsx)($o,{size:16}),onClick:()=>{t([...e,n()]),setTimeout(()=>{let u=c.current?.querySelectorAll(".sl-repeat-row");u?.[u.length-1]?.querySelector("input")?.focus({preventScroll:!0})},50)},children:l})]})}function AT({children:e}){let[t,n]=(0,Be.useState)(!1);return(0,Be.useEffect)(()=>n(!0),[]),(0,me.jsx)(Vn,{open:t,children:e})}_();var ha=U(Re(),1);var St=U(K(),1);function fi({children:e,label:t}){let n=!1,a=0,l=[],o=[];return ha.Children.forEach(e,i=>{if(typeof i=="string")for(let r of i.split(/\s+/).filter(Boolean))o.push(n?"1":"0"),l.push((0,St.jsx)("span",{"data-fuse":n,children:r},a++));else if((0,ha.isValidElement)(i)){let r=i.props.value;n=Array.isArray(r)?r.length>0:r!==void 0&&r!=="",o.push(n?`1${r}`:"0"),l.push((0,St.jsx)("span",{"data-fuse":n,className:"sl-blank-slot",children:i},a++))}}),(0,St.jsxs)("div",{className:"sl-sentence",role:"group","aria-label":t,children:[(0,St.jsx)(dt,{at:o.join(),radius:20,reach:46,trace:"none"}),l]})}function ol({label:e,placeholder:t,value:n,onValueChange:a,options:l,children:o,say:i}){let[r,s]=(0,ha.useState)(!1),c=(0,ha.useRef)(null),u=(0,ha.useId)(),p=Array.isArray(n),f=E=>p?n.includes(E):n===E,d=p?n.length>0:!!n,g=(0,ha.useMemo)(()=>{if(!d)return t;if(i)return i(n);let E=(p?n:[n]).map(h=>l?.find(b=>b.value===h)?.label??h);return E.length>1?`${E.slice(0,-1).join(", ")} and ${E.at(-1)}`:E[0]},[n,d,p,l,t,i]),w=(0,St.jsxs)(St.Fragment,{children:[(0,St.jsx)("span",{children:g}),(0,St.jsx)(ca,{size:18,className:"sl-flip"})]});return(0,St.jsxs)(St.Fragment,{children:[(0,St.jsx)("button",{ref:c,type:"button",className:"sl-blank","data-full":d,"aria-haspopup":l?"listbox":"dialog","aria-expanded":r,"aria-controls":r?u:void 0,"aria-label":`${e}: ${d?"":"not chosen, "}${typeof g=="string"?g:""}`,onClick:()=>s(!r),children:w}),(0,St.jsx)(bt,{open:r,onClose:()=>s(!1),anchor:c,copy:(0,St.jsx)("span",{className:"sl-blank",children:w}),id:u,role:l?"listbox":"dialog",label:e,focus:!0,className:"sl-blank-panel",children:l?(0,St.jsx)("div",{className:"sl-menu","aria-multiselectable":p||void 0,onKeyDown:E=>Za(E,"[role=option]"),children:l.map(E=>(0,St.jsxs)("button",{type:"button",role:"option","aria-selected":f(E.value),className:"sl-item-btn",onClick:()=>{p?a(f(E.value)?n.filter(h=>h!==E.value):[...n,E.value]):(a(E.value),s(!1),c.current?.focus({preventScroll:!0}))},children:[(0,St.jsx)("span",{children:E.label}),E.hint&&(0,St.jsx)("small",{children:E.hint}),(0,St.jsx)("i",{children:f(E.value)&&(0,St.jsx)(en,{size:16})})]},E.value))}):o})]})}_();var n1=U(Re(),1);var ga=U(K(),1);function _n({padding:e="md",radius:t="md",raised:n,className:a,...l}){return(0,ga.jsx)("div",{...l,className:Se("sl-surface",a),"data-padding":e,"data-radius":t,"data-raised":n})}function Ve({gap:e="sm",className:t,...n}){return(0,ga.jsx)("div",{...n,"data-gap":e,className:Se("sl-stack",t)})}function et({gap:e="sm",className:t,...n}){return(0,ga.jsx)("div",{...n,"data-gap":e,className:Se("sl-inline",t)})}function xh({className:e,...t}){return(0,ga.jsx)("button",{type:"button",...t,className:Se("sl-pressable",e)})}function wh({className:e,...t}){return(0,ga.jsx)("span",{...t,className:Se("sl-vh",e)})}var Vr=Vn;function Cu(e){let t=(0,n1.useId)(),n=e.selection==="multiple",[a,l]=le(e.value,e.defaultValue??(n?[]:void 0),i=>{e.selection==="multiple"?Array.isArray(i)&&e.onValueChange?.(i):typeof i=="string"&&e.onValueChange?.(i)}),o=a===void 0?[]:Array.isArray(a)?a:[a];return(0,ga.jsxs)("fieldset",{className:Se("sl-collection",e.className),disabled:e.disabled,"aria-label":e.label,children:[e.connected&&(0,ga.jsx)(dt,{one:!n,at:JSON.stringify([a,e.options.map(i=>i.value)])}),e.options.map(({value:i,label:r,disabled:s})=>(0,ga.jsxs)("label",{"data-fuse":o.includes(i),children:[(0,ga.jsx)("input",{className:"sl-vh",type:n?"checkbox":"radio",name:e.name??t,value:i,disabled:s,checked:o.includes(i),onChange:c=>l(n?c.target.checked?[...o,i]:o.filter(u=>u!==i):i)}),r]},i))]})}function Lr(e){return(0,ga.jsx)(Cu,{...e,connected:!0})}_();var mi=U(Re(),1);var ve=U(K(),1);function Od({left:e,right:t,position:n}){let a=Number.isFinite(n)?Me(n,0,100):50;return(0,ve.jsxs)("div",{className:"sl-wipe",inert:!0,children:[(0,ve.jsx)("div",{children:t}),(0,ve.jsx)("div",{style:{clipPath:`inset(0 ${100-a}% 0 0)`},children:e})]})}function Th({label:e,before:t,after:n,beforeLabel:a="Before",afterLabel:l="After",value:o,defaultValue:i=50,onValueChange:r,disabled:s}){let[c,u]=le(o,i,r),p=Number.isFinite(c)?Me(Math.round(c),0,100):50;return(0,ve.jsxs)("figure",{className:"sl-proof",children:[(0,ve.jsxs)("div",{className:"sl-proof-frame",children:[(0,ve.jsx)(Od,{position:p,left:t,right:n}),(0,ve.jsx)("div",{"aria-hidden":!0,className:"sl-divider",style:{left:p+"%"},children:(0,ve.jsx)("b",{style:{transform:`translateX(${17-p*.34}px)`},children:"\u2039 \u203A"})}),(0,ve.jsx)("input",{type:"range",dir:"ltr","aria-label":e,"aria-valuetext":`${a} ${p}%, ${l} ${100-p}%`,value:p,disabled:s,onChange:f=>u(f.target.valueAsNumber)})]}),(0,ve.jsxs)("figcaption",{dir:"ltr",children:[(0,ve.jsx)("bdi",{children:a}),(0,ve.jsxs)("span",{children:[p,"% / ",100-p,"%"]}),(0,ve.jsx)("bdi",{children:l})]})]})}function Dd(e){let[t,n]=(0,mi.useState)({saved:e,draft:e}),a=!Object.is(t.draft,t.saved);return{previous:t.previous,saved:t.saved,draft:t.draft,dirty:a,canUndo:!!t.previous&&!a,edit:l=>n(o=>({...o,draft:l})),discard:()=>n(l=>({...l,draft:l.saved})),commit:()=>n(l=>Object.is(l.draft,l.saved)?l:{saved:l.draft,draft:l.draft,previous:{value:l.saved}}),undo:()=>n(l=>l.previous&&Object.is(l.draft,l.saved)?{saved:l.previous.value,draft:l.previous.value}:l)}}function Eh({label:e,initialValue:t,onCommit:n,disabled:a}){let l=(0,mi.useId)(),o=Dd(t),i=(0,mi.useRef)(null),r=()=>{!o.dirty||a||(o.commit(),n?.(o.draft),i.current?.focus())};return(0,ve.jsxs)("div",{className:"sl-revision",children:[(0,ve.jsx)("label",{htmlFor:l,children:e}),(0,ve.jsx)(Ce,{id:l,ref:i,value:o.draft,disabled:a,"aria-describedby":l+"-state",onChange:s=>o.edit(s.target.value),onKeyDown:s=>{s.nativeEvent.isComposing||(s.key==="Enter"&&(s.preventDefault(),r()),s.key==="Escape"&&o.dirty&&(s.preventDefault(),s.stopPropagation(),o.discard()))}}),(0,ve.jsxs)("div",{className:"sl-revision-foot",children:[(0,ve.jsx)("span",{id:l+"-state",role:"status",children:o.dirty?(0,ve.jsxs)(ve.Fragment,{children:["Was ",(0,ve.jsx)("del",{children:o.saved||"Empty"})]}):o.canUndo?"Applied":"Edit to compare"}),o.dirty?(0,ve.jsxs)(ve.Fragment,{children:[(0,ve.jsx)(I,{disabled:a,tone:"quiet",onClick:()=>{o.discard(),i.current?.focus()},children:"Discard"}),(0,ve.jsx)(I,{disabled:a,tone:"act",onClick:r,children:"Apply"})]}):o.canUndo&&(0,ve.jsx)(I,{tone:"quiet",disabled:a,onClick:()=>{o.undo(),n?.(o.previous.value),i.current?.focus()},children:"Undo"})]})]})}function a1(e){let t=e.reduce((n,a)=>n+a.amount,0);if(!Number.isSafeInteger(t)||e.some(n=>n.amount<0||!Number.isInteger(n.amount))||new Set(e.map(n=>n.id)).size!==e.length)throw new RangeError("Allocation needs unique IDs and non-negative integer shares with a safe total.");return t}function _r(e,t,n){a1(e);let a=e.find(f=>f.id===t),l=e.filter(f=>f.id!==t&&!f.locked);if(!a||a.locked||!l.length||!Number.isFinite(n))return[...e];let o=l.reduce((f,d)=>f+d.amount,0),i=Me(Math.round(n),0,o+a.amount),r=o+a.amount-i,s=BigInt(o||l.length),c=l.map(f=>{let d=BigInt(r)*BigInt(o?f.amount:1);return{item:f,amount:Number(d/s),fraction:Number(d%s)}}).sort((f,d)=>d.fraction-f.fraction),u=r-c.reduce((f,d)=>f+d.amount,0),p=new Map(c.map((f,d)=>[f.item.id,f.amount+ +(d<u)]));return p.set(t,i),e.map(f=>p.has(f.id)?{...f,amount:p.get(f.id)}:f)}function Nh({label:e,value:t,defaultValue:n=[],onValueChange:a,disabled:l}){let[o,i]=le(t,n,a),r=(0,mi.useRef)(null),s=()=>{r.current=null},c=a1(o),u=o.filter(f=>!f.locked),p=u.reduce((f,d)=>f+d.amount,0);return(0,ve.jsxs)("fieldset",{className:"sl-allocation",disabled:l,children:[(0,ve.jsxs)("legend",{children:[e," \xB7 ",c]}),(0,ve.jsx)("div",{className:"sl-allocation-bar","aria-hidden":!0,children:o.map((f,d)=>(0,ve.jsx)("span",{style:{flex:f.amount,opacity:1-d%4*.22}},f.id))}),o.map(f=>(0,ve.jsxs)("div",{children:[(0,ve.jsxs)("label",{children:[(0,ve.jsx)("span",{children:f.label}),(0,ve.jsx)("input",{type:"range",min:0,max:f.locked?f.amount:p,value:f.amount,disabled:f.locked||u.length<2||!p,onPointerDown:()=>{r.current=o},onPointerUp:s,onPointerCancel:s,onLostPointerCapture:s,onBlur:s,onKeyDown:s,onChange:d=>i(_r(r.current??o,f.id,d.target.valueAsNumber))})]}),(0,ve.jsx)("span",{children:f.amount}),(0,ve.jsx)(I,{tone:"quiet","aria-label":"Lock "+f.label,"aria-pressed":!!f.locked,onClick:()=>{s(),i(o.map(d=>d.id===f.id?{...d,locked:!d.locked}:d))},children:f.locked?"Locked":"Lock"})]},f.id))]})}_();var Ht=U(Re(),1);var Fe=U(K(),1);function Mh(e,t,n,a){return e.map((l,o)=>{let i=l.filter(r=>r!==t);return o===n&&i.splice(Math.max(0,Math.min(a,i.length)),0,t),i})}var xu=(e,t)=>{let n=e.findIndex(a=>a.includes(t));return{list:n,index:n<0?-1:e[n].indexOf(t)}};function wu({lists:e,onMove:t,name:n,place:a=(l,o,i)=>`position ${o+1} of ${i}`}){let l=(0,Ht.useRef)(null),[o,i]=(0,Ht.useState)(null),[r,s]=(0,Ht.useState)(""),c=o?.lists??e,u=(0,Ht.useRef)({held:o,lists:e,onMove:t}),p=(0,Ht.useRef)(null),f=(0,Ht.useRef)(new Map),d=(0,Ht.useRef)(null),g=c.map(x=>x.join("\0")).join(""),w=()=>[...l.current?.querySelectorAll("[data-carry]")??[]],E=()=>{f.current=new Map(w().map(x=>[x.dataset.carry,x.getBoundingClientRect()]))},h=x=>{E(),u.current.held=x,i(x)};ee(()=>{u.current={held:o,lists:e,onMove:t}}),ee(()=>{let x=f.current;if(x.size&&!Bt())for(let R of w()){let N=x.get(R.dataset.carry);if(!N||R.dataset.held==="pointer")continue;for(let v of R.getAnimations())v.id==="carry"&&v.cancel();let M=R.getBoundingClientRect();Math.abs(N.x-M.x)+Math.abs(N.y-M.y)<1||R.animate([{transform:`translate(${N.x-M.x}px, ${N.y-M.y}px)`},{transform:"none"}],{id:"carry",duration:260,easing:Sr})}if(f.current=new Map,d.current){let R=d.current;d.current=null,l.current?.querySelector(`[data-carry-handle="${CSS.escape(R)}"]`)?.focus({preventScroll:!1})}},[g,o?.id]),(0,Ht.useEffect)(()=>()=>p.current?.(),[]);let b=x=>{let R=u.current.held;if(!R)return;let{lists:N,onMove:M}=u.current,v=x&&R.lists.some((T,O)=>T.join("\0")!==N[O]?.join("\0")),C=xu(x?R.lists:N,R.id);s(`${n(R.id)} ${x?"put down":"put back"}, ${a(C.list,C.index,(x?R.lists:N)[C.list]?.length??0)}.`),h(null),v&&M(R.lists,R.id)},S=(x,R)=>{if(R.button!==0||!R.isPrimary||u.current.held)return;let N=R.target.closest("[data-carry]");if(!N)return;let M=R.clientX,v=R.clientY,C=R.pointerId,T=null,O=N.getBoundingClientRect(),B=M,D=v,A=0,V=()=>{O=N.getBoundingClientRect(),T=N.cloneNode(!0),T.removeAttribute("data-carry"),T.querySelectorAll("[id]").forEach(xe=>xe.removeAttribute("id")),T.setAttribute("aria-hidden","true"),T.setAttribute("popover","manual"),T.inert=!0,T.classList.add("sl-carried"),Object.assign(T.style,{width:O.width+"px",height:O.height+"px"}),l.current.append(T),T.showPopover?.(),h({id:x,lists:u.current.lists.map(xe=>[...xe]),by:"pointer"})},X=()=>{A=0;let xe=u.current.held;if(!xe||!T)return;let Vt=O.x+B-M,It=O.y+D-v;T.style.transform=`translate(${Vt}px, ${It}px) rotate(${Math.max(-2,Math.min(2,(B-M)/60))}deg)`;let nt=[...l.current.querySelectorAll("[data-carry-list]")],Nn=-1,j=1/0;nt.forEach((Ge,pn)=>{let xt=Ge.getBoundingClientRect(),Du=Math.hypot(Math.max(xt.left-B,0,B-xt.right),Math.max(xt.top-D,0,D-xt.bottom)/4);Du<j&&(j=Du,Nn=pn)});let ie=nt[Nn];if(!ie)return;let Le=Number(ie.dataset.carryList),jt=ie.getBoundingClientRect().top-ie.scrollTop,Tt=parseFloat(getComputedStyle(ie).rowGap)||0,Xe=0,Bl=0;for(let Ge of ie.querySelectorAll(":scope > [data-carry]")){if(Ge.dataset.carry===x){Xe=Ge.offsetHeight+Tt;continue}It>jt+Ge.offsetTop-Xe+Ge.offsetHeight/2&&Bl++}let P=xu(xe.lists,x);(P.list!==Le||P.index!==Bl)&&h({...xe,lists:Mh(xe.lists,x,Le,Bl)});let ce=ie.getBoundingClientRect(),te=D<ce.top+28?-8:D>ce.bottom-28?8:0;if(te&&ie.scrollHeight>ie.clientHeight){let Ge=ie.scrollTop;ie.scrollTop+=te,ie.scrollTop!==Ge&&de()}},de=()=>{A||=requestAnimationFrame(X)},ut=xe=>{if(xe.pointerId===C){if(B=xe.clientX,D=xe.clientY,!T){if(Math.hypot(B-M,D-v)<4)return;V()}de()}},ye=xe=>{if(p.current=null,cancelAnimationFrame(A),removeEventListener("pointermove",ut),removeEventListener("pointerup",En),removeEventListener("pointercancel",tt),removeEventListener("keydown",Wn,!0),!T)return;let Vt=T;b(xe),requestAnimationFrame(()=>{let It=l.current?.querySelector(`[data-carry="${CSS.escape(x)}"]`)?.getBoundingClientRect();if(!It||Bt())return Vt.remove();let nt=Vt.animate([{},{transform:`translate(${It.x}px, ${It.y}px)`,boxShadow:"none"}],{duration:160,easing:"ease-out"});nt.onfinish=nt.oncancel=()=>Vt.remove()})},En=xe=>xe.pointerId===C&&ye(!0),tt=xe=>xe.pointerId===C&&ye(!1),Wn=xe=>{xe.key==="Escape"&&(xe.preventDefault(),xe.stopPropagation(),ye(!1))};addEventListener("pointermove",ut),addEventListener("pointerup",En),addEventListener("pointercancel",tt),addEventListener("keydown",Wn,!0),p.current=()=>{ye(!1),T?.remove()}},y=(x,R)=>{if(R.target!==R.currentTarget)return;let N=u.current.held;if(!N){if(R.key!==" "&&R.key!=="Enter")return;R.preventDefault();let C=xu(u.current.lists,x);h({id:x,lists:u.current.lists.map(T=>[...T]),by:"keys"}),s(`${n(x)} picked up, ${a(C.list,C.index,e[C.list]?.length??0)}. Arrow keys move it, Space puts it down, Escape puts it back.`);return}if(N.by!=="keys")return;if(R.key==="Tab")return b(!0);let M=getComputedStyle(R.currentTarget).direction==="rtl"?-1:1,v={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-M,0],ArrowRight:[M,0]}[R.key];if(v){R.preventDefault();let C=xu(N.lists,x),T=Math.max(0,Math.min(N.lists.length-1,C.list+v[0])),O=Mh(N.lists,x,T,Math.max(0,C.index+v[1])),B=xu(O,x);if(B.list===C.list&&B.index===C.index)return;d.current=x,h({...N,lists:O}),s(`${n(x)}, ${a(B.list,B.index,O[B.list].length)}.`)}else(R.key===" "||R.key==="Enter"||R.key==="Escape")&&(R.preventDefault(),R.stopPropagation(),d.current=x,b(R.key!=="Escape"))};return{root:l,lists:c,held:o?.id,list:x=>({"data-carry-list":x}),item:x=>({"data-carry":x,"data-held":o?.id===x?o.by:void 0}),handle:x=>({"data-carry-handle":x,"aria-pressed":o?.id===x,onPointerDown:R=>S(x,R),onKeyDown:R=>y(x,R)}),status:(0,Fe.jsx)("div",{className:"sl-vh",role:"status",children:r})}}function kh({label:e,items:t,value:n,defaultValue:a,onValueChange:l,numbered:o}){let[i,r]=le(n,a??t.map(p=>p.id),l),s=new Map(t.map(p=>[p.id,p])),c=[...i.filter(p=>s.has(p)),...t.map(p=>p.id).filter(p=>!i.includes(p))],u=wu({lists:[c],onMove:([p])=>r(p),name:p=>s.get(p)?.label??p});return(0,Fe.jsxs)("div",{ref:u.root,className:"sl-arrange",children:[(0,Fe.jsx)("ol",{"aria-label":e,...u.list(0),children:u.lists[0].map((p,f)=>{let d=s.get(p);return(0,Fe.jsxs)("li",{...u.item(p),children:[(0,Fe.jsx)("button",{type:"button",className:"sl-grip","aria-label":`Move ${d.label}`,...u.handle(p),children:(0,Fe.jsx)(dh,{size:16})}),o&&(0,Fe.jsx)("b",{"aria-hidden":!0,children:f+1}),(0,Fe.jsx)("div",{children:d.content??d.label}),d.end]},p)})}),u.status]})}function Rh({label:e,columns:t,onColumnsChange:n,card:a,name:l,onOpen:o,add:i}){let r=wu({lists:t.map(u=>u.items),onMove:(u,p)=>n(t.map((f,d)=>({...f,items:u[d]})),p),name:l,place:(u,p,f)=>`${t[u]?.label}, ${p+1} of ${f}`}),s=(0,Ht.useRef)(!1),c=(0,Ht.useId)();return(0,Fe.jsxs)("div",{ref:r.root,className:"sl-board",role:"group","aria-label":e,children:[t.map((u,p)=>(0,Fe.jsxs)("section",{"data-color":u.color,"aria-labelledby":c+p,children:[(0,Fe.jsxs)("header",{children:[(0,Fe.jsx)("h3",{id:c+p,children:(0,Fe.jsx)(nn,{color:u.color??"gray",dot:!0,children:u.label})}),(0,Fe.jsx)("span",{children:r.lists[p].length})]}),(0,Fe.jsx)("ul",{...r.list(p),children:r.lists[p].map(f=>{let d=r.handle(f);return(0,Fe.jsx)("li",{...r.item(f),children:(0,Fe.jsx)("div",{role:"button",tabIndex:0,"aria-label":l(f),"aria-roledescription":"card",...d,"aria-pressed":void 0,onPointerDown:g=>{g.target.closest("a, button, input")||(s.current=!1,d.onPointerDown(g))},onPointerMove:()=>{r.held&&(s.current=!0)},onClick:()=>{!s.current&&!r.held&&o?.(f)},onKeyDown:g=>{g.key==="Enter"&&!r.held&&o&&g.target===g.currentTarget?(g.preventDefault(),o(f)):d.onKeyDown(g)},children:a(f)})},f)})}),i&&(0,Fe.jsxs)("button",{type:"button",className:"sl-board-add",onClick:()=>i.run(u.id),children:["+ ",i.label]})]},u.id)),r.status]})}function Ah({label:e,items:t,value:n,defaultValue:a,onValueChange:l,open:o,defaultOpen:i=[],onOpenChange:r}){let[s,c]=le(n,a,l),[u,p]=le(o,i,r),[f,d]=(0,Ht.useState)(),g=(0,Ht.useRef)(null),w=[],E=(N,M,v)=>N.forEach((C,T)=>{w.push({item:C,depth:M,up:v,n:T+1,of:N.length}),C.children?.length&&u.includes(C.id)&&E(C.children,M+1,C.id)});E(t,0);let h=N=>N!==void 0&&w.some(M=>M.item.id===N),b=h(f)?f:h(s)?s:w[0]?.item.id,S=(0,Ht.useCallback)(N=>{N!==void 0&&(d(N),g.current?.querySelector(`[data-id="${CSS.escape(N)}"]`)?.focus())},[]),y=(0,Ht.useRef)({text:"",at:0}),x=(N,M=!u.includes(N))=>p(M?[...new Set([...u,N])]:u.filter(v=>v!==N)),R=(N,M)=>{if(N.target!==N.currentTarget||N.metaKey||N.ctrlKey||N.altKey)return;let v=w.indexOf(M),{id:C,children:T}=M.item,O=!!T?.length,B=u.includes(C),A=getComputedStyle(N.currentTarget).direction==="rtl"?{ArrowLeft:"ArrowRight",ArrowRight:"ArrowLeft"}[N.key]??N.key:N.key;if(A==="ArrowDown")S(w[v+1]?.item.id);else if(A==="ArrowUp")S(w[v-1]?.item.id);else if(A==="Home")S(w[0]?.item.id);else if(A==="End")S(w.at(-1)?.item.id);else if(A==="ArrowRight"&&O)B?S(w[v+1]?.item.id):x(C,!0);else if(A==="ArrowLeft")O&&B?x(C,!1):S(M.up);else if(A==="Enter"||A===" ")c(C);else if(A.length===1&&/\S/.test(A)){let V=y.current;V.text=N.timeStamp-V.at<600?V.text+A:A,V.at=N.timeStamp;let X=V.text.length>1?v:v+1;S([...w.slice(X),...w.slice(0,X)].find(de=>de.item.label.toLowerCase().startsWith(V.text.toLowerCase()))?.item.id)}else return;N.preventDefault(),N.stopPropagation()};return(0,Fe.jsx)("div",{ref:g,className:"sl-tree",role:"tree","aria-label":e,children:w.map(N=>{let{id:M,label:v,icon:C,children:T,actions:O}=N.item,B=!!T?.length,D=u.includes(M);return(0,Fe.jsxs)("div",{role:"treeitem","data-id":M,className:Se("sl-tree-row",B&&"sl-tree-parent"),"aria-level":N.depth+1,"aria-posinset":N.n,"aria-setsize":N.of,"aria-expanded":B?D:void 0,"aria-selected":s===M,tabIndex:b===M?0:-1,style:{"--depth":N.depth},onKeyDown:A=>R(A,N),onFocus:A=>A.target===A.currentTarget&&d(M),onClick:A=>{A.target.closest("button, a")||c(M)},children:[(0,Fe.jsxs)("i",{onClick:A=>{B&&(A.stopPropagation(),x(M))},children:[C&&(0,Fe.jsx)("span",{children:C}),(B||!C)&&(0,Fe.jsx)(sn,{size:14})]}),(0,Fe.jsx)("span",{children:v}),O&&(0,Fe.jsx)("div",{children:O})]},M)})})}_();var pt=U(Re(),1);var J=U(K(),1),l1=(0,pt.createContext)(null),o1=e=>{let t=(0,pt.use)(l1);if(!t)throw new Error(`Slat: put <${e}> inside a <Foresight>.`);return t};function Oh({children:e}){let t=(0,pt.useRef)(new Map),[n,a]=(0,pt.useState)(null),l=(0,pt.useCallback)((r,s)=>{s?t.current.set(r,s):t.current.delete(r)},[]),o=(0,pt.useMemo)(()=>({changes:n,look:a,know:l}),[n,l]),i=Object.entries(n??{}).flatMap(([r,s])=>{let c=t.current.get(r);return c&&s?[`${c.label}: ${c.say(c.value)} becomes ${c.say(c.value+s)}`]:[]});return(0,J.jsxs)(l1,{value:o,children:[e,(0,J.jsx)("span",{className:"sl-vh",role:"status",children:i.join(". ")})]})}function Bd({id:e,label:t,value:n,format:a=o=>o.toLocaleString(),good:l}){let{changes:o,know:i}=o1("Outcome"),r=(0,pt.useRef)(a);ee(()=>{r.current=a}),ee(()=>(i(e,{label:t,value:n,say:c=>r.current(c)}),()=>i(e,null)),[e,t,n,i]);let s=o?.[e]??0;return(0,J.jsxs)("div",{className:"sl-outcome","data-ahead":!!s,"data-tone":s&&l?(s>0?"up":"down")===l?"good":"bad":void 0,children:[(0,J.jsx)("span",{children:t}),(0,J.jsxs)("strong",{children:[(0,J.jsx)("span",{children:a(n)}),s!==0&&(0,J.jsx)("b",{"aria-hidden":!0,children:a(n+s)},s)]})]})}function zd({changes:e,children:t}){let{look:n}=o1("Preview"),a=(0,pt.useRef)(!1),l=i=>{a.current=i,n(i?e:null)},o=JSON.stringify(e);return ee(()=>{a.current&&n(e)},[o]),ee(()=>()=>{a.current&&n(null)},[n]),(0,J.jsx)("span",{className:"sl-preview",onPointerEnter:i=>i.pointerType==="mouse"&&l(!0),onPointerLeave:()=>l(!1),onPointerDown:i=>i.pointerType!=="mouse"&&l(!0),onPointerCancel:()=>l(!1),onFocus:i=>i.target.matches(":focus-visible")&&l(!0),onBlur:()=>l(!1),onClick:()=>l(!1),children:t})}function i1(e,t,n,a,l){let o=Me(n,a,l);if(t==="low")return{...e,low:Math.min(o,e.likely)};if(t==="high")return{...e,high:Math.max(o,e.likely)};let i=o-e.likely;return{low:Me(e.low+i,a,o),likely:o,high:Me(e.high+i,o,l)}}function Dh({label:e,value:t,defaultValue:n,onValueChange:a,min:l=0,max:o=100,step:i=1,format:r=c=>c.toLocaleString(),disabled:s}){let c=l+Math.round((o-l)/2/i)*i,[u,p]=le(t,n??{low:c,likely:c,high:c},a),f=(0,pt.useRef)(null),d=(0,pt.useRef)(null),g=N=>(N-l)/(o-l||1)*100,w=N=>Number((l+Math.round((N-l)/i)*i).toFixed(6)),E=N=>{let M=f.current.getBoundingClientRect(),v=(N.clientX-M.left)/M.width;return l+(getComputedStyle(f.current).direction==="rtl"?1-v:v)*(o-l)},h=(N,M)=>{let v=i1(u,N,w(M),l,o);(v.low!==u.low||v.likely!==u.likely||v.high!==u.high)&&p(v)},b=[["low","at least",l,u.likely],["likely","most likely",l,o],["high","at most",u.likely,o]],S=g(u.low),y=g(u.likely),x=g(u.high),R=(u.high-u.low)/(o-l||1);return(0,J.jsxs)("div",{className:"sl-estimate",role:"group","aria-label":e,"data-disabled":s||void 0,children:[(0,J.jsxs)("header",{children:[(0,J.jsx)("span",{children:e}),(0,J.jsx)("strong",{children:r(u.likely)})]}),(0,J.jsxs)("div",{ref:f,className:"sl-estimate-track",onPointerDown:N=>{if(s||N.button)return;let M=E(N),v=N.target.closest("[data-part]")?.dataset.part,C=v??(M<u.low?"low":M>u.high?"high":"likely");d.current={part:C,off:v||C==="likely"?M-u[C]:0},N.currentTarget.setPointerCapture(N.pointerId),N.preventDefault(),N.currentTarget.querySelector(`[data-part="${C}"]`)?.focus({preventScroll:!0}),!v&&C!=="likely"&&h(C,M)},onPointerMove:N=>!s&&d.current&&h(d.current.part,E(N)-d.current.off),onPointerUp:()=>d.current=null,onPointerCancel:()=>d.current=null,children:[(0,J.jsx)("svg",{viewBox:"0 0 100 40",preserveAspectRatio:"none","aria-hidden":!0,children:(0,J.jsx)("path",{d:`M${S} 40 C${S+(y-S)*.55} 40 ${y-(y-S)*.35} 3 ${y} 3 C${y+(x-y)*.35} 3 ${x-(x-y)*.55} 40 ${x} 40Z`})}),(0,J.jsx)("i",{}),(0,J.jsx)("i",{style:{insetInlineStart:S+"%",width:x-S+"%"}}),b.map(([N,M,v,C])=>(0,J.jsx)("div",{role:"slider","data-part":N,tabIndex:s?-1:0,"aria-label":`${e}, ${M}`,"aria-valuemin":v,"aria-valuemax":C,"aria-valuenow":u[N],"aria-valuetext":r(u[N]),"aria-disabled":s||void 0,style:{insetInlineStart:g(u[N])+"%"},onKeyDown:T=>{if(s)return;let O=getComputedStyle(T.currentTarget).direction==="rtl"?-1:1,B={ArrowRight:i*O,ArrowLeft:-i*O,ArrowUp:i,ArrowDown:-i,PageUp:i*10,PageDown:-i*10,Home:-1/0,End:1/0}[T.key];B!==void 0&&(T.preventDefault(),h(N,Me(u[N]+B,l,o)))}},N))]}),(0,J.jsxs)("footer",{children:[(0,J.jsx)("span",{children:u.low===u.high?"Exactly that":`${r(u.low)} to ${r(u.high)}`}),(0,J.jsx)("span",{children:R<.12?"Confident":R<.38?"Fairly sure":"Rough guess"})]})]})}function r1(e,t,n){let a=[e,t,n].map(s=>Math.max(s,0)),l=a[0]+a[1]+a[2];if(!l)return[34,33,33];let o=a.map(s=>s/l*100),i=o.map(Math.floor),r=[0,1,2].sort((s,c)=>o[c]-i[c]-(o[s]-i[s]));for(let s=0,c=100-i[0]-i[1]-i[2];s<c;s++)i[r[s]]++;return[i[0],i[1],i[2]]}var Un=86.6;function Bh({label:e,names:t,value:n,defaultValue:a=[34,33,33],onValueChange:l,disabled:o}){let[i,r]=le(n,a,l),s=(0,pt.useRef)(null),[c,u,p]=i.map(E=>E/100),f=c*50+p*100,d=(u+p)*Un,g=E=>{let h=s.current.getBoundingClientRect(),b=(E.clientX-h.left)/h.width*116-8,S=(E.clientY-h.top)/h.height*(Un+16)-8,y=[[50,0],[0,Un],[100,Un]],x=1-S/Un,R=(b-x*50)/100,N=[x,1-x-R,R];if(N.some(v=>v<0)){let v=1/0;for(let[C,T]of[[0,1],[1,2],[2,0]]){let[O,B]=[y[C],y[T]],D=B[0]-O[0],A=B[1]-O[1],V=Me(((b-O[0])*D+(S-O[1])*A)/(D*D+A*A),0,1),X=Math.hypot(O[0]+D*V-b,O[1]+A*V-S);X<v&&(v=X,N=[0,0,0],N[C]=1-V,N[T]=V)}}let M=r1(N[0],N[1],N[2]);M.some((v,C)=>v!==i[C])&&r(M)},w=(E,h)=>{let b=_r(i.map((S,y)=>({id:String(y),label:t[y],amount:S})),String(E),h);r([b[0].amount,b[1].amount,b[2].amount])};return(0,J.jsxs)("fieldset",{className:"sl-tradeoff",disabled:o,children:[(0,J.jsx)("legend",{children:e}),(0,J.jsxs)("svg",{ref:s,viewBox:`-8 -8 116 ${Un+16}`,"aria-hidden":!0,onPointerDown:E=>{o||E.button||(E.currentTarget.setPointerCapture(E.pointerId),g(E))},onPointerMove:E=>!o&&E.currentTarget.hasPointerCapture(E.pointerId)&&g(E),children:[(0,J.jsx)("path",{className:"sl-tradeoff-pad",d:`M50 0 0 ${Un}H100Z`}),(0,J.jsx)("path",{className:"sl-tradeoff-grid",d:`M50 0 50 ${Un}M0 ${Un} 75 ${Un/2}M100 ${Un} 25 ${Un/2}`}),[[50,0],[0,Un],[100,Un]].map(([E,h],b)=>(0,J.jsx)("path",{className:"sl-tradeoff-pull",d:`M${E} ${h} ${f} ${d}`,style:{opacity:.16+i[b]/120}},b)),(0,J.jsx)("circle",{cx:f,cy:d,r:"4.6"})]}),(0,J.jsx)("div",{children:t.map((E,h)=>(0,J.jsxs)("label",{style:{"--v":i[h]+"%"},children:[(0,J.jsx)("span",{children:E}),(0,J.jsxs)("span",{"aria-hidden":!0,children:[i[h],"%"]}),(0,J.jsx)("input",{type:"range",min:0,max:100,value:i[h],"aria-label":E,"aria-valuetext":i[h]+" percent",onChange:b=>w(h,b.target.valueAsNumber)})]},E))})]})}function zh({label:e,depths:t,value:n,defaultValue:a=0,onValueChange:l}){let[o,i]=le(n,a,l),r=Me(o,0,Math.max(t.length-1,0)),s=(0,pt.useId)(),c=(0,pt.useRef)(null),u=(0,pt.useRef)(0),p=t[r]?.text??"";ee(()=>{let d=c.current,g=d.offsetHeight,w=u.current;if(u.current=g,!w||w===g||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let E=d.animate([{height:w+"px"},{height:g+"px"}],{duration:240,easing:"cubic-bezier(.3,.7,.2,1)"});return()=>E.cancel()},[r]);let f=d=>{let g=Math.round(d.trim().split(/\s+/).length/230*60);return g<60?`${Math.max(5,Math.ceil(g/5)*5)} sec`:`${Math.round(g/60)} min`};return(0,J.jsxs)("section",{className:"sl-gist","aria-label":e,children:[(0,J.jsx)("div",{role:"radiogroup","aria-label":`${e}, length`,children:t.map((d,g)=>(0,J.jsxs)("label",{"data-past":g<=r,children:[(0,J.jsx)("input",{type:"radio",name:s,checked:g===r,onChange:()=>i(g)}),(0,J.jsx)("i",{"aria-hidden":!0}),(0,J.jsx)("span",{children:d.label}),(0,J.jsx)("small",{children:f(d.text)})]},d.label))}),(0,J.jsx)("div",{ref:c,className:"sl-gist-body","aria-live":"polite",children:(0,J.jsx)("div",{className:"sl-swap",children:p.split(/\n\s*\n/).map((d,g)=>(0,J.jsx)("p",{children:d},g))},r)})]})}function Hh({label:e,moments:t,children:n,onRestore:a}){let l=t.length-1,[o,i]=(0,pt.useState)(null),r=(0,pt.useRef)(null),s=o===null?l:t.findIndex(g=>g.id===o),c=s<0?l:s,u=t[c];if(!u)return null;let p=c===l,f=g=>i(g>=l?null:t[g].id);return(0,J.jsxs)("section",{className:"sl-rewind","aria-label":e,"data-live":p,onKeyDown:g=>{g.key==="Escape"&&!p&&(g.preventDefault(),g.stopPropagation(),i(null))},children:[(0,J.jsx)("div",{className:"sl-rewind-view",children:n(u.value,u)}),(0,J.jsxs)("div",{className:"sl-rewind-bar",style:{"--at":l?c/l:1},children:[(0,J.jsxs)("div",{"aria-hidden":!0,children:[t.map((g,w)=>(0,J.jsx)("i",{"data-past":w<=c,style:{"--i":l?w/l:1}},g.id)),(0,J.jsx)("b",{})]}),(0,J.jsx)("input",{ref:r,type:"range",min:0,max:l,value:c,disabled:!l,"aria-label":`${e}, history`,"aria-valuetext":[p?"Now":u.when,u.who,u.note].filter(Boolean).join(", "),onChange:g=>f(g.target.valueAsNumber)})]}),(0,J.jsxs)("footer",{children:[(0,J.jsx)(fh,{size:16}),(0,J.jsxs)("p",{children:[(0,J.jsx)("strong",{children:p?"Now":u.when}),(0,J.jsx)("span",{children:[u.who,u.note].filter(Boolean).join(" \xB7 ")})]}),!p&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(I,{tone:"quiet",onClick:()=>{i(null),r.current?.focus()},children:"Back to now"}),(0,J.jsx)(I,{tone:"act",onClick:()=>{a(u),i(null),r.current?.focus()},children:"Restore"})]})]})]})}_();_();var fn={Select:{module:"choice",description:"One of a few, all in view. Slide across it.",category:"Choose",keywords:"segmented control choose one of three options single choice switch between visible choices",primitives:["Fuse"],usage:"Use two to six short, visible choices. Switch to Picker when labels take too much space."},Picker:{module:"choice",description:"The classic select. The list stays joined to its field.",category:"Choose",keywords:"dropdown list choose one option collapsed select",primitives:["Joined"],usage:"Keep a single selection compact. Use Combobox when people need to filter the list."},"Multi Select":{module:"choice",description:"Any of a few. Press and sweep for several.",category:"Choose",keywords:"choose several options checkbox pills",primitives:["Fuse"],usage:"Show a few independent choices together. Use Multi Combobox for long lists."},Combobox:{module:"choice",description:"Type to narrow 10,000 names.",category:"Choose",keywords:"autocomplete typeahead search thousands of customers searchable dropdown",primitives:["Joined"],usage:"Let someone find one item by typing a name or identifier."},"Multi Combobox":{module:"choice",description:"Pick many from thousands, kept as tags.",category:"Choose",keywords:"autocomplete multiselect tags chips search many customers",primitives:["Joined","useGlide"],usage:"Use a searchable list when people need to collect several items and review their tags."},Checkbox:{module:"choice",description:"The tick draws itself. Mixed state too.",category:"Choose",keywords:"tick consent agree mixed boolean",primitives:[],usage:"Ask for consent or include an optional extra before submission."},"Radio Group":{module:"choice",description:"One of several, with explanations.",category:"Choose",keywords:"choose one of three options radio buttons single choice with explanations",primitives:["Fuse"],usage:"Show mutually exclusive choices with a hint explaining each trade-off."},Switch:{module:"choice",description:"The thumb slides over and draws a tick.",category:"Choose",keywords:"toggle setting enable disable boolean",primitives:[],usage:"Apply a binary setting immediately, such as enabling notifications."},Toggle:{module:"action",description:"A button that stays down.",category:"Choose",keywords:"",primitives:[],usage:"Keep one tool active until it is pressed again."},"Toggle Group":{module:"choice",description:"Several can be on.",category:"Choose",keywords:"segmented buttons multiple",primitives:["Fuse"],usage:"Group independent toolbar states, such as bold and italic."},"Native Select":{module:"choice",description:"The system picker in a matching field.",category:"Choose",keywords:"dropdown system options",primitives:[],usage:"Use the platform picker when familiar mobile behavior matters more than custom rows."},Form:{module:"form",description:"Answers take color and join. Mistakes stand apart.",category:"Fill in",keywords:"validation submit errors",primitives:["Fuse","Reveal"],usage:"Guide people through several validated answers with a shared submit action."},Sentence:{module:"sentence",description:"A form you read. Color runs through the words as you answer.",category:"Fill in",keywords:"collect information conversationally inline natural language form",primitives:["Fuse","Joined"],usage:"Collect a few values in the context of a readable request."},Field:{module:"text",description:"Name, field and note, wired up for screen readers.",category:"Fill in",keywords:"validation label hint error",primitives:[],usage:"Wrap a control to associate its label, help and validation message."},Input:{module:"text",description:"Clears itself and shows a hidden password.",category:"Fill in",keywords:"textbox password email",primitives:[],usage:"Collect a single line of text, email or password."},"Input Group":{module:"text",description:"An icon, unit or button inside the field.",category:"Fill in",keywords:"",primitives:[],usage:"Show a fixed unit or an adjacent action within a text control."},Textarea:{module:"text",description:"Grows with the text.",category:"Fill in",keywords:"multiline comment",primitives:[],usage:"Collect notes that may wrap onto several lines."},"Input OTP":{module:"text",description:"One-time codes, one real field.",category:"Fill in",keywords:"verification pin one time password code",primitives:[],usage:"Collect a short verification code while preserving paste and autofill."},Label:{module:"text",description:"A name for a control.",category:"Fill in",keywords:"",primitives:[],usage:"Associate standalone label text with an input by matching htmlFor and id."},Slider:{module:"number",description:"The value rises out of the thumb while you drag.",category:"Fill in",keywords:"range number drag",primitives:[],usage:"Adjust a bounded quantity visually. Enable typed input when precision matters."},Tape:{module:"number",description:"A dial you flick, for long ranges on touch screens.",category:"Fill in",keywords:"select a large number on mobile wheel dial",primitives:[],usage:"Navigate a wide numeric range with touch gestures."},"Date Picker":{module:"date",description:"Type a date, or open the calendar.",category:"Fill in",keywords:"calendar date input",primitives:["Fuse","Joined"],usage:"Offer typed date entry alongside a calendar."},"Time Input":{module:"date",description:"Type a time or choose hours and minutes.",category:"Fill in",keywords:"clock hours minutes",primitives:["Joined"],usage:"Capture a local time with optional business-hour limits."},"Date Range":{module:"date",description:"Two presses, and the days join.",category:"Fill in",keywords:"period interval days",primitives:["Fuse","Joined"],usage:"Choose two endpoints for a trip, project or reporting period."},Calendar:{module:"date",description:"Jump by month or year, then choose a day.",category:"Fill in",keywords:"",primitives:["Fuse"],usage:"Keep dates visible while planning around nearby days."},Button:{module:"action",description:"Runs async work and says how it went.",category:"Act",keywords:"",primitives:["useMorph"],usage:"Run a direct action and report progress or failure on the trigger."},"Button Group":{module:"action",description:"Related buttons, joined.",category:"Act",keywords:"",primitives:[],usage:"Place closely related actions together without implying persistent selection."},"Dropdown Menu":{module:"action",description:"A menu that grows out of its button.",category:"Act",keywords:"actions menu dropdown",primitives:["Joined"],usage:"Hide secondary actions behind a single named trigger."},Menubar:{module:"action",description:"A row of menus.",category:"Act",keywords:"",primitives:["Joined"],usage:"Organize several groups of desktop commands in a horizontal bar."},"Context Menu":{module:"action",description:"Right-click: the menu grows from that point.",category:"Act",keywords:"",primitives:[],usage:"Offer shortcuts on an object alongside a visible alternative."},"Alert Dialog":{module:"action",description:"Confirm a decision with a safe default and optional undo.",category:"Act",keywords:"confirm a dangerous action remove delete warning modal",primitives:["useMorph"],usage:"Ask before a destructive action and provide undo when possible."},Command:{module:"choice",description:"Filter actions, move with the arrow keys and run with Enter.",category:"Act",keywords:"command palette quick search shortcuts",primitives:[],usage:"Search available actions or destinations from one keyboard-friendly list."},Popover:{module:"fold",description:"More about something, joined to its words.",category:"Open",keywords:"edit without leaving the page contextual popup",primitives:["Joined"],usage:"Show a short contextual explanation or small editor next to its trigger."},Tooltip:{module:"fold",description:"A short note on hover, focus or touch.",category:"Open",keywords:"hint help hover",primitives:["Joined"],usage:"Explain a compact control without hiding essential instructions."},"Hover Card":{module:"fold",description:"A card about a person or thing. Press to open.",category:"Open",keywords:"",primitives:["Joined"],usage:"Reveal a short profile or preview without navigating away."},Accordion:{module:"fold",description:"Sections that open in place.",category:"Open",keywords:"faq expand collapse sections",primitives:["Reveal"],usage:"Group several expandable answers under scannable headings."},Collapsible:{module:"fold",description:"One section that opens in place.",category:"Open",keywords:"",primitives:["Reveal"],usage:"Keep optional details out of the initial reading path."},Dialog:{module:"stage",description:"Focus on a task. Drag the header to return.",category:"Open",keywords:"modal popup window task overlay",primitives:[],usage:"Pause the current task for a focused review. Place it inside Stage."},Sheet:{module:"stage",description:"Shares the room, so both sides stay usable.",category:"Open",keywords:"edit without leaving the page side panel inspector",primitives:[],usage:"Keep supporting information beside the main task in a Stage."},Drawer:{module:"stage",description:"Shares the room from below.",category:"Open",keywords:"bottom sheet mobile overlay",primitives:[],usage:"Open a secondary task from the bottom of a Stage."},Tabs:{module:"panels",description:"The open tab and its panel are one shape.",category:"Move around",keywords:"switch sections navigation",primitives:[],usage:"Switch between peer panels without leaving the current context."},"Navigation Menu":{module:"panels",description:"Links for a site, with groups.",category:"Move around",keywords:"",primitives:["Fuse","Joined"],usage:"Group destinations in a site header."},Breadcrumb:{module:"panels",description:"Where you are and the way back.",category:"Move around",keywords:"path hierarchy",primitives:[],usage:"Show the path from a nested page back to its parents."},Pagination:{module:"panels",description:"The current page says how many there are.",category:"Move around",keywords:"",primitives:[],usage:"Split a large result set into individually addressable pages."},Sidebar:{module:"stage",description:"Folds to icons.",category:"Move around",keywords:"navigation rail",primitives:["Fuse"],usage:"Keep application destinations available beside the current workspace."},Carousel:{module:"panels",description:"Native scrolling with Previous and Next.",category:"Move around",keywords:"slides gallery",primitives:[],usage:"Browse a horizontal sequence of related cards."},Resizable:{module:"stage",description:"Drag the bar, or use arrow keys.",category:"Move around",keywords:"split panes divider",primitives:[],usage:"Let people divide the available space between two working panes."},"Scroll Area":{module:"show",description:"Native scrolling, thin bar.",category:"Move around",keywords:"overflow scrollbars",primitives:[],usage:"Constrain long content while retaining native scrolling."},"Data Table":{module:"table",description:"Rows open in place. Neighbors join when picked.",category:"See data",keywords:"grid sortable virtualized rows bulk selection",primitives:[],usage:"Use virtual rows for large datasets, selection or expandable details."},Table:{module:"table",description:"For small, plain tables.",category:"See data",keywords:"",primitives:[],usage:"Use semantic headers and cells for a small static dataset."},Chart:{module:"show",description:"The caption reads the bar you point at.",category:"See data",keywords:"bar graph visualization",primitives:[],usage:"Compare a short sequence of measurements with readable labels."},Trace:{module:"chat",description:"What ran, when and for how long.",category:"See data",keywords:"ai tool calls timeline",primitives:["Reveal"],usage:"Explain the duration and order of steps in a job or tool call."},Progress:{module:"number",description:"How far, or just that it is moving.",category:"See data",keywords:"loading percentage status",primitives:[],usage:"Show completion when a task has a measurable total. Omit value for an unknown duration."},"Message Scroller":{module:"chat",description:"Stays at the newest unless you scroll up.",category:"Talk",keywords:"chat thread history",primitives:[],usage:"Follow new messages while preserving the position of someone reading older ones."},Message:{module:"chat",description:"Who, what and when.",category:"Talk",keywords:"",primitives:[],usage:"Show an attributed contribution with its time and sender."},Bubble:{module:"chat",description:"One message body.",category:"Talk",keywords:"",primitives:[],usage:"Group a short passage within a conversation."},Marker:{module:"chat",description:"A quiet line in a conversation.",category:"Talk",keywords:"",primitives:[],usage:"Separate dates, participants or other changes in a transcript."},Attachment:{module:"chat",description:"A file, its progress, and Remove.",category:"Talk",keywords:"",primitives:[],usage:"Show the name and progress of an uploaded file."},Questionnaire:{module:"chat",description:"Answers fold into lines you can change.",category:"Talk",keywords:"collect information conversationally wizard survey chat",primitives:[],usage:"Collect answers one question at a time and let people revisit earlier choices."},Toast:{module:"report",description:"A temporary message in one of six screen positions.",category:"Talk",keywords:"notification temporary feedback snackbar undo",primitives:[],usage:"Acknowledge a completed action without interrupting the task. Keep critical errors visible inline."},Card:{module:"show",description:"A surface with a title.",category:"Build with",keywords:"",primitives:[],usage:"Give one subject a title and a contained surface."},Item:{module:"show",description:"A row with something on each side.",category:"Build with",keywords:"",primitives:[],usage:"Pair a primary label with metadata and an optional action."},Alert:{module:"show",description:"A plain statement on a soft tint.",category:"Build with",keywords:"notification banner warning error",primitives:[],usage:"Keep a warning or important update visible near the affected content."},Badge:{module:"show",description:"A short state, in words.",category:"Build with",keywords:"tag status pill",primitives:[],usage:"Summarize a status in a few words. Include text even when using color."},Avatar:{module:"show",description:"A photo, or initials.",category:"Build with",keywords:"",primitives:[],usage:"Identify a person with a photo and a fallback based on their name."},Typography:{module:"show",description:"Headings and text that belong together.",category:"Build with",keywords:"",primitives:[],usage:"Apply a consistent hierarchy to a block of prose."},"Code Block":{module:"show",description:"Code with Copy.",category:"Build with",keywords:"copy snippet syntax",primitives:[],usage:"Provide a command or source example with a copy action."},Empty:{module:"show",description:"What to do when there is nothing.",category:"Build with",keywords:"",primitives:[],usage:"Explain an empty result and offer a useful next step."},Kbd:{module:"show",description:"A key.",category:"Build with",keywords:"",primitives:[],usage:"Show a shortcut next to the action it activates."},Spinner:{module:"show",description:"Three slats pulse in sequence while work continues.",category:"Build with",keywords:"loading busy waiting",primitives:[],usage:"Indicate short waits without a known completion percentage."},Skeleton:{module:"show",description:"Holds the space while loading.",category:"Build with",keywords:"loading placeholder shimmer",primitives:[],usage:"Reserve the expected shape of content while it loads."},Separator:{module:"show",description:"A line.",category:"Build with",keywords:"",primitives:[],usage:"Separate unrelated groups without introducing another heading."},"Aspect Ratio":{module:"show",description:"Keeps a shape while the width changes.",category:"Build with",keywords:"",primitives:[],usage:"Reserve stable proportions for media across screen sizes."},Direction:{module:"show",description:"Right-to-left layouts.",category:"Build with",keywords:"rtl language",primitives:[],usage:"Set text flow for localized content in a subtree."},"Proof Compare":{module:"review",description:"Slide across two versions of the same work.",category:"Review",keywords:"wipe image overlay compare before after designs revisions proof",primitives:["Wipe"],usage:"Compare two aligned visual layers. Drag the divider or use the arrow keys. Describe both versions in their captions."},"Revision Field":{module:"review",description:"Edit a saved value with a visible checkpoint.",category:"Review",keywords:"draft edit undo revert apply discard inline revision",primitives:["useCheckpoint"],usage:"Review a proposed change alongside its previous value. Apply to establish a checkpoint or discard the draft."},Allocation:{module:"review",description:"Lock a share and redistribute the rest.",category:"Review",keywords:"budget split rebalance fixed total distribute resources quantities",primitives:["rebalance"],usage:"Divide a fixed number of units among several recipients. Lock the quantities that must stay unchanged."},Foresight:{module:"foresee",description:"See what a button will change before you press it.",category:"Decide",keywords:"preview consequence impact what if effect before action dry run hover outcome",primitives:[],usage:"Wrap an action in Preview and the numbers it affects in Outcome. Use it when an action moves totals people care about."},Estimate:{module:"foresee",description:"A guess, and how sure you are of it.",category:"Decide",keywords:"range uncertainty confidence planning forecast three point low likely high",primitives:[],usage:"Ask for a spread instead of one false exact number. Include the unit in format."},Tradeoff:{module:"foresee",description:"Three priorities that compete for the same 100%.",category:"Decide",keywords:"triangle ternary balance weights priorities good fast cheap mix",primitives:["rebalance"],usage:"Use it when more of one thing has to mean less of another. Name three things people can weigh against each other."},Gist:{module:"foresee",description:"One text, at the length you have time for.",category:"Decide",keywords:"summary tldr semantic zoom reading time short long ai digest",primitives:[],usage:"Write each length to stand on its own, shortest first. It suits reports, release notes and generated summaries."},Rewind:{module:"foresee",description:"Scrub back through what something used to be.",category:"Decide",keywords:"version history timeline restore undo time travel scrubber revisions",primitives:[],usage:"Let people look at earlier versions safely. Restoring adds a new version, so nothing is lost."},Arrange:{module:"arrange",description:"A list people put in their own order.",category:"Arrange",keywords:"sortable reorder drag drop ranking priority list",primitives:["useCarry"],usage:"Use it for short lists where order carries meaning. Add numbers when people are ranking."},Tree:{module:"arrange",description:"Pages inside pages.",category:"Arrange",keywords:"hierarchy nested outline file explorer folders navigation",primitives:[],usage:"Show structure people already think of as nested. Keep the path to the current page open."},Board:{module:"arrange",description:"Cards that move between named columns.",category:"Arrange",keywords:"kanban columns drag drop workflow status pipeline trello",primitives:["useCarry"],usage:"Show work by stage. Keep columns few and card titles short."}};var mn=Object.keys(fn),Da=e=>e.toLowerCase().replaceAll(" ","-"),Dl=e=>"#components/"+Da(e),So=e=>e.replaceAll(" ",""),Ur=e=>e.toLowerCase().replace(/[\s_-]/g,""),Vh=[...new Set(mn.map(e=>fn[e].category))].map(e=>[e,mn.filter(t=>fn[t].category===e)]),DT=mn.map(e=>{let{keywords:t,description:n,usage:a,category:l,primitives:o}=fn[e];return{n:e,title:Ur(e),aliases:Ur(t),body:Ur([n,a,l,...o].join(" "))}});function s1(e,t=mn){let n=new Set(t),a=Ur(e);if(!a)return Vh.map(([i,r])=>[i,r.filter(s=>n.has(s))]).filter(([,i])=>i.length);let l=e.toLowerCase().split(/[^a-z0-9]+/).filter(i=>i&&!["a","an","the","of","to","for","i","want","with","and","in"].includes(i)),o=DT.filter(({n:i})=>n.has(i)).map(({n:i,title:r,aliases:s,body:c})=>{let u=r===a?100:r.startsWith(a)?90:r.includes(a)?80:s.includes(a)?70:c.includes(a)?60:l.length&&l.every(p=>r.includes(p)||s.includes(p)||c.includes(p))?40:0;return{n:i,score:u}}).filter(i=>i.score).sort((i,r)=>r.score-i.score);return o.length?[["Results",o.map(i=>i.n)]]:[]}var wn=re;function Lh(e){let t=wn.examples[e].split("= {}")[0];return Object.fromEntries([...t.matchAll(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g)].map(([,n,a])=>[n,JSON.parse(a)]))}function Hd(e,t={}){let n=So(e);return wn.examples[n].replace(/(export function \w+\()([^]*?)(\) \{)/,(l,o,i,r)=>o+i.replace(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g,(s,c)=>Object.hasOwn(t,c)?c+" = "+JSON.stringify(t[c]):s)+r)}_();var Tu=(()=>{let e=7;return()=>(e=e*16807%2147483647)/2147483647})(),_h=e=>e[Math.floor(Tu()*e.length)],BT=["North","Harbour","Olive","Paper","Stone","Linden","Copper","Maple","River","Salt","Field","Glass","Cedar","Union","Marble","Hazel","Signal","Quarry","Tidal","Ember"],zT=["Studio","Press","Gallery","Books","Theatre","Cafe","Records","School","Museum","Market"],Co=Array.from({length:1e4},(e,t)=>({value:`c${t}`,label:`${BT[t%20]} ${zT[Math.floor(t/20)%10]} ${Math.floor(t/200)+1}`,hint:_h(["Tirana","Durres","Vlore","Shkoder","Korce"])})),Vd=Array.from({length:1e4},(e,t)=>{let n=10+Math.floor(Tu()*490);return{id:`P-${1e4+t}`,customer:Co[Math.floor(Tu()*400)].label,item:_h(["Poster 500 by 700","Programme, 24 pages","Postcard set","Book jacket","Menu, folded","Exhibition label"]),copies:n,total:Math.round(n*(1.4+Tu()*5)),status:_h(["Queued","Printing","Shipped"]),due:new Date(Date.UTC(2027,0,4+Math.floor(Tu()*80))).toISOString().slice(0,10)}}),Ld=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((e,t)=>({label:e,value:[320,410,385,520,610,240,90][t]}));var ku={};Id(ku,{Accordion:()=>VT,AccordionControlled:()=>HT,Alert:()=>LT,AlertDialog:()=>_T,Allocation:()=>Mu,Arrange:()=>Uh,AspectRatio:()=>UT,Attachment:()=>PT,Avatar:()=>GT,Badge:()=>qT,Board:()=>Ph,Breadcrumb:()=>XT,Bubble:()=>IT,Button:()=>jT,ButtonGroup:()=>JT,Calendar:()=>KT,CalendarControlled:()=>FT,Card:()=>YT,Carousel:()=>QT,Carry:()=>X2,Chart:()=>ZT,Checkbox:()=>WT,CheckboxControlled:()=>$T,Checkpoint:()=>G2,Cluster:()=>D2,ClusterControlled:()=>O2,CodeBlock:()=>eE,Collapsible:()=>nE,CollapsibleControlled:()=>tE,Collection:()=>A2,CollectionControlled:()=>R2,Combobox:()=>lE,ComboboxControlled:()=>aE,Command:()=>oE,ContextMenu:()=>iE,DataTable:()=>rE,DatePicker:()=>dE,DatePickerControlled:()=>cE,DateRange:()=>S2,DateRangeControlled:()=>y2,Dialog:()=>fE,Direction:()=>mE,Drawer:()=>pE,DropdownMenu:()=>hE,Empty:()=>gE,Estimate:()=>Xh,Field:()=>bE,Foresight:()=>qh,Form:()=>p2,Fuse:()=>V2,Gist:()=>jh,Glide:()=>U2,HoverCard:()=>vE,Inline:()=>k2,Input:()=>SE,InputControlled:()=>yE,InputGroup:()=>xE,InputGroupControlled:()=>CE,InputOTP:()=>TE,InputOTPControlled:()=>wE,Item:()=>EE,Joined:()=>L2,Kbd:()=>NE,Label:()=>ME,Marker:()=>kE,Menubar:()=>RE,Message:()=>AE,MessageScroller:()=>OE,Morph:()=>_2,MultiCombobox:()=>v2,MultiComboboxControlled:()=>b2,MultiSelect:()=>g2,MultiSelectControlled:()=>h2,NativeSelect:()=>BE,NativeSelectControlled:()=>DE,NavigationMenu:()=>zE,Pagination:()=>VE,PaginationControlled:()=>HE,Picker:()=>x2,PickerControlled:()=>C2,Popover:()=>LE,Pressable:()=>B2,Progress:()=>_E,ProofCompare:()=>Eu,Questionnaire:()=>UE,RadioGroup:()=>GE,RadioGroupControlled:()=>PE,Rebalance:()=>q2,Resizable:()=>qE,Reveal:()=>z2,RevisionField:()=>Nu,Rewind:()=>Jh,ScrollArea:()=>XE,Select:()=>jE,SelectControlled:()=>IE,Sentence:()=>w2,Separator:()=>JE,Sheet:()=>FE,Sidebar:()=>KE,Skeleton:()=>YE,Slider:()=>ZE,SliderControlled:()=>QE,Spinner:()=>$E,Stack:()=>M2,Surface:()=>N2,Switch:()=>e2,SwitchControlled:()=>WE,Table:()=>t2,Tabs:()=>a2,TabsControlled:()=>n2,Tape:()=>E2,TapeControlled:()=>T2,Textarea:()=>o2,TextareaControlled:()=>l2,TimeInput:()=>uE,TimeInputControlled:()=>sE,Toast:()=>i2,Toggle:()=>s2,ToggleControlled:()=>r2,ToggleGroup:()=>c2,ToggleGroupControlled:()=>u2,Tooltip:()=>d2,Trace:()=>f2,Tradeoff:()=>Ih,Tree:()=>Gh,Typography:()=>m2,VisuallyHidden:()=>H2,Wipe:()=>P2});_();var W=U(Re(),1);var k=U(K(),1);function HT({multiple:e=!1}={}){let[t,n]=(0,W.useState)(["a"]);return(0,k.jsx)(yr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,value:t,onValueChange:n})}function VT({multiple:e=!1}={}){return(0,k.jsx)(yr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,defaultValue:["a"]})}function LT({title:e="Press 2 is offline"}={}){return(0,k.jsx)(yo,{title:e,tone:"warn",children:"Ready for review"})}function _T({question:e="Remove this proof?"}={}){let[t,n]=(0,W.useState)(!1);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Ws,{label:"Remove proof",question:e,confirm:"Remove",onConfirm:()=>n(!0),onUndo:()=>n(!1)}),(0,k.jsx)("p",{role:"status",children:t?"Removed":"1 proof"})]})}function UT({text:e="Ready for review"}={}){return(0,k.jsx)(mu,{ratio:16/9,children:e})}function PT({name:e="cover.png",progress:t=62}={}){return(0,k.jsx)(Hr,{name:e,progress:t})}function GT({text:e="Mara Hoti"}={}){return(0,k.jsx)(Zn,{name:e})}function qT({text:e="Shipped",warning:t=!1}={}){return(0,k.jsx)(nn,{tone:t?"warn":"good",children:e})}function XT({text:e="Orders"}={}){return(0,k.jsx)(cu,{items:[{label:e,href:"#orders"},{label:"P-10004"}]})}function IT({text:e="The red looks heavy."}={}){return(0,k.jsx)(zr,{children:e})}function jT({text:e="Save",disabled:t=!1,quiet:n=!1}={}){return(0,k.jsx)(I,{disabled:t,tone:n?"quiet":"act",onRun:async()=>"Saved",children:e})}function JT({label:e="Align"}={}){return(0,k.jsxs)($s,{label:e,children:[(0,k.jsx)(I,{children:"Left"}),(0,k.jsx)(I,{children:"Right"})]})}function FT({mondayFirst:e=!0}={}){let[t,n]=(0,W.useState)("2027-01-14");return(0,k.jsx)(oi,{weekStart:e?1:0,value:t,onValueChange:n})}function KT({mondayFirst:e=!0}={}){return(0,k.jsx)(oi,{weekStart:e?1:0,defaultValue:"2027-01-14"})}function YT({title:e="Cotton rag"}={}){return(0,k.jsx)(ri,{title:e,children:"Ready for review"})}function QT({text:e="Cotton"}={}){return(0,k.jsx)(su,{label:"Papers",itemWidth:180,children:[e,"Kraft","Card"].map(t=>(0,k.jsx)(ri,{title:t},t))})}function ZT({text:e="Prints"}={}){return(0,k.jsx)(ui,{title:e,data:[{label:"Mon",value:300},{label:"Tue",value:480}]})}function $T({disabled:e=!1}={}){let[t,n]=(0,W.useState)(!0);return(0,k.jsx)(cn,{hint:"A PDF by email",disabled:e,checked:t,onChange:a=>n(a.target.checked),children:"Send a proof"})}function WT({disabled:e=!1}={}){return(0,k.jsx)(cn,{hint:"A PDF by email",disabled:e,defaultChecked:!0,children:"Send a proof"})}function eE({text:e="npm run check"}={}){return(0,k.jsx)(st,{title:"Terminal",code:e})}function tE({label:e="Shipping notes"}={}){let[t,n]=(0,W.useState)(!1);return(0,k.jsx)(vr,{label:e,open:t,onOpenChange:n,children:"Leave at reception"})}function nE({label:e="Shipping notes"}={}){return(0,k.jsx)(vr,{label:e,defaultOpen:!1,children:"Leave at reception"})}function aE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)("Kraft");return(0,k.jsx)(go,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function lE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,k.jsx)(go,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function oE({label:e="Actions"}={}){let[t,n]=(0,W.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(bo,{label:e,items:a}),(0,k.jsx)("p",{role:"status",children:t})]})}function iE({label:e="Actions"}={}){let[t,n]=(0,W.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(tu,{label:e,items:a,children:(0,k.jsx)("div",{tabIndex:0,children:"Right-click this proof"})}),(0,k.jsx)("p",{role:"status",children:t})]})}function rE({selectable:e=!0,detail:t=!1}={}){return(0,k.jsx)(tl,{label:"Orders",selectable:e,detail:t?n=>(0,k.jsxs)("p",{children:["Proof for ",n.id]}):void 0,height:220,minWidth:220,rows:[{id:"P01"},{id:"P02"}],columns:[{key:"id",header:"Order",cell:n=>n.id}],rowKey:n=>n.id})}function sE({label:e="Pickup time"}={}){let[t,n]=(0,W.useState)("14:30");return(0,k.jsx)(ii,{label:e,value:t,onValueChange:n})}function uE({label:e="Pickup time"}={}){return(0,k.jsx)(ii,{label:e,defaultValue:"14:30"})}function cE({label:e="Due"}={}){let[t,n]=(0,W.useState)("2027-01-14");return(0,k.jsx)(Or,{label:e,value:t,onValueChange:n})}function dE({label:e="Due"}={}){return(0,k.jsx)(Or,{label:e,defaultValue:"2027-01-14"})}function fE({title:e="Review proof"}={}){let[t,n]=(0,W.useState)(!1);return(0,k.jsx)("div",{style:{height:320},children:(0,k.jsxs)(vo,{title:"Orders",children:[(0,k.jsx)(I,{onClick:()=>n(!0),children:"Review"}),(0,k.jsx)(Rr,{title:e,open:t,onOpenChange:n,children:(0,k.jsx)(I,{onClick:()=>n(!1),children:"Done"})})]})})}function mE({rtl:e=!0}={}){return(0,k.jsx)(bu,{dir:e?"rtl":"ltr",children:(0,k.jsx)("p",{children:"\u0645\u0631\u062D\u0628\u0627 Slat"})})}function pE({title:e="Review proof"}={}){let[t,n]=(0,W.useState)(!1);return(0,k.jsx)("div",{style:{height:320},children:(0,k.jsxs)(vo,{title:"Orders",children:[(0,k.jsx)(I,{onClick:()=>n(!0),children:"Review"}),(0,k.jsx)(lu,{title:e,open:t,onOpenChange:n,children:(0,k.jsx)(I,{onClick:()=>n(!1),children:"Done"})})]})})}function hE({label:e="Actions"}={}){let[t,n]=(0,W.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(El,{label:e,items:a}),(0,k.jsx)("p",{role:"status",children:t})]})}function gE({title:e="No proofs yet"}={}){return(0,k.jsx)(Aa,{title:e,children:"Ready for review"})}function bE({label:e="Name"}={}){return(0,k.jsx)(qt,{label:e,hint:"As on the label",children:(0,k.jsx)(Ce,{maxLength:30})})}function vE({label:e="Mara Hoti"}={}){return(0,k.jsx)(Ys,{label:e,children:(0,k.jsx)(pa,{title:"Mara Hoti",hint:"Press room"})})}function yE({disabled:e=!1}={}){let[t,n]=(0,W.useState)("Mara");return(0,k.jsx)(Ce,{"aria-label":"Name",disabled:e,value:t,onChange:a=>n(a.target.value)})}function SE({disabled:e=!1}={}){return(0,k.jsx)(Ce,{"aria-label":"Name",disabled:e,defaultValue:"Mara"})}function CE({disabled:e=!1}={}){let[t,n]=(0,W.useState)("340");return(0,k.jsx)(xr,{"aria-label":"Price",after:"EUR",disabled:e,value:t,onChange:a=>n(a.target.value)})}function xE({disabled:e=!1}={}){return(0,k.jsx)(xr,{"aria-label":"Price",after:"EUR",disabled:e,defaultValue:"340"})}function wE({disabled:e=!1}={}){let[t,n]=(0,W.useState)("402");return(0,k.jsx)(wr,{"aria-label":"Code",disabled:e,value:t,onValueChange:n})}function TE({disabled:e=!1}={}){return(0,k.jsx)(wr,{"aria-label":"Code",disabled:e,defaultValue:"402"})}function EE({title:e="Press Room"}={}){return(0,k.jsx)(pa,{title:e,hint:"4 jobs",before:(0,k.jsx)(Zn,{name:"Press Room"})})}function NE({text:e="K"}={}){return(0,k.jsx)(Dr,{children:e})}function ME({text:e="Copies"}={}){let t=(0,W.useId)();return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(nu,{htmlFor:t,children:e}),(0,k.jsx)(Ce,{id:t})]})}function kE({text:e="Mara joined"}={}){return(0,k.jsx)(vu,{children:e})}function RE({label:e="Actions"}={}){let[t,n]=(0,W.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(eu,{label:e,menus:[{label:e,items:a}]}),(0,k.jsx)("p",{role:"status",children:t})]})}function AE({from:e="Mara Hoti"}={}){return(0,k.jsx)(ll,{from:e,time:"14:02",children:"Hi"})}function OE({text:e="Hello"}={}){return(0,k.jsx)("div",{style:{height:160},children:(0,k.jsx)(yu,{label:"Chat",count:1,children:(0,k.jsx)(ll,{from:"Mara",children:e})})})}function DE({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)("Medium");return(0,k.jsx)(Mr,{"aria-label":e,disabled:t,options:n,value:a,onChange:o=>l(o.target.value)})}function BE({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,k.jsx)(Mr,{"aria-label":e,disabled:t,options:n,defaultValue:"Medium"})}function zE({text:e="Home"}={}){return(0,k.jsx)(uu,{label:"Site",items:[{label:e,href:"#home"},{label:"Install",href:"#install"}]})}function HE({pages:e=9}={}){let[t,n]=(0,W.useState)(1);return(0,k.jsx)(Ar,{pages:e,page:t,onPageChange:n})}function VE({pages:e=9}={}){return(0,k.jsx)(Ar,{pages:e,defaultPage:1})}function LE({label:e="300 gsm"}={}){return(0,k.jsx)(ti,{before:"Paper is ",label:e,children:(0,k.jsx)("p",{children:"About as thick as a postcard."})})}function _E({label:e="Blue plate",value:t=64,indeterminate:n=!1}={}){return(0,k.jsx)(fa,{label:e,value:n?void 0:t})}function UE({text:e="Format?"}={}){let[t,n]=(0,W.useState)("");return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(ci,{questions:[{id:"a",ask:e,options:["Book","Poster"].map(a=>({label:a,value:a}))}],onDone:a=>n(a.a??"")}),(0,k.jsx)("p",{role:"status",children:t})]})}function PE({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)("Medium");return(0,k.jsx)(ni,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function GE({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,k.jsx)(ni,{label:e,disabled:t,options:n,defaultValue:"Medium"})}function qE({text:e="Files"}={}){return(0,k.jsx)("div",{style:{height:180},children:(0,k.jsx)(iu,{label:"Panes",start:e,end:"Preview"})})}function XE({text:e="Pass"}={}){return(0,k.jsx)(gu,{label:"Notes",style:{height:120},children:Array.from({length:12},(t,n)=>(0,k.jsxs)("p",{children:[e," ",n+1]},n))})}function IE({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(r=>({value:r,label:r})),[o,i]=(0,W.useState)("Medium");return(0,k.jsx)(Ln,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function jE({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(o=>({value:o,label:o}));return(0,k.jsx)(Ln,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:"Medium"})}function JE({text:e="Below"}={}){return(0,k.jsxs)("div",{children:["Above",(0,k.jsx)(pu,{}),e]})}function FE({title:e="Review proof"}={}){let[t,n]=(0,W.useState)(!1);return(0,k.jsx)("div",{style:{height:320},children:(0,k.jsxs)(vo,{title:"Orders",children:[(0,k.jsx)(I,{onClick:()=>n(!0),children:"Review"}),(0,k.jsx)(au,{title:e,open:t,onOpenChange:n,children:(0,k.jsx)(I,{onClick:()=>n(!1),children:"Done"})})]})})}function KE({text:e="Home"}={}){return(0,k.jsx)("div",{style:{height:260},children:(0,k.jsx)(ou,{label:"Main",groups:[{items:[{label:e,href:"#home"}]}]})})}function YE({width:e="60%"}={}){return(0,k.jsx)(si,{width:e})}function QE({disabled:e=!1,typed:t=!1}={}){let[n,a]=(0,W.useState)(150);return(0,k.jsx)(ka,{label:"Copies",max:500,step:10,disabled:e,typed:t,value:n,onValueChange:a})}function ZE({disabled:e=!1,typed:t=!1}={}){return(0,k.jsx)(ka,{label:"Copies",max:500,step:10,disabled:e,typed:t,defaultValue:150})}function $E({label:e="Loading"}={}){return(0,k.jsx)(hu,{label:e})}function WE({disabled:e=!1}={}){let[t,n]=(0,W.useState)(!1);return(0,k.jsx)(dn,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,checked:t,onCheckedChange:n})}function e2({disabled:e=!1}={}){return(0,k.jsx)(dn,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,defaultChecked:!1})}function t2({text:e="Cotton"}={}){return(0,k.jsxs)(li,{"aria-label":"Papers",children:[(0,k.jsx)("thead",{children:(0,k.jsx)("tr",{children:(0,k.jsx)("th",{children:"Paper"})})}),(0,k.jsx)("tbody",{children:(0,k.jsx)("tr",{children:(0,k.jsx)("td",{children:e})})})]})}function n2({label:e="Order"}={}){let[t,n]=(0,W.useState)("p");return(0,k.jsx)(ai,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],value:t,onValueChange:n})}function a2({label:e="Order"}={}){return(0,k.jsx)(ai,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],defaultValue:"p"})}function l2({disabled:e=!1}={}){let[t,n]=(0,W.useState)("Leave at reception");return(0,k.jsx)(Ml,{"aria-label":"Notes",disabled:e,value:t,onChange:a=>n(a.target.value)})}function o2({disabled:e=!1}={}){return(0,k.jsx)(Ml,{"aria-label":"Notes",disabled:e,defaultValue:"Leave at reception"})}function i2({text:e="Proof archived"}={}){return(0,k.jsx)(k.Fragment,{children:(0,k.jsx)(I,{onClick:()=>Ad(e),children:"Notify"})})}function r2({disabled:e=!1}={}){let[t,n]=(0,W.useState)(!0);return(0,k.jsx)(po,{disabled:e,pressed:t,onPressedChange:n,children:"Show grid"})}function s2({disabled:e=!1}={}){return(0,k.jsx)(po,{disabled:e,defaultPressed:!0,children:"Show grid"})}function u2({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,W.useState)(["Cotton","Kraft"]);return(0,k.jsx)(Er,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function c2({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,k.jsx)(Er,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function d2({text:e="Grams per square metre"}={}){return(0,k.jsx)(Ks,{text:e,children:"300 gsm"})}function f2({text:e="Preflight"}={}){return(0,k.jsx)(Al,{label:"Job",steps:[{id:"a",label:e,start:0,ms:200,detail:"Completed"}]})}function m2({text:e="Title"}={}){return(0,k.jsxs)(Br,{children:[(0,k.jsx)("h3",{children:e}),(0,k.jsx)("p",{children:"Text"})]})}function p2({submit:e="Sign up"}={}){let[t,n]=(0,W.useState)("");return(0,k.jsx)(Ol,{label:"Signup",submit:e,onSubmit:()=>"Saved",children:(0,k.jsx)(kt,{name:"mail",label:"Email",value:t,check:a=>a.includes("@")?void 0:"Add an @",children:(0,k.jsx)(Ce,{value:t,onChange:a=>n(a.target.value)})})})}function h2({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,W.useState)(["Cotton","Kraft"]);return(0,k.jsx)(Ma,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function g2({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,k.jsx)(Ma,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function b2({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)(["Cotton","Kraft"]);return(0,k.jsx)(Nr,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function v2({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,k.jsx)(Nr,{label:e,disabled:t,options:n,defaultValue:["Cotton","Kraft"]})}function y2({fold:e=!1}={}){let[t,n]=(0,W.useState)({from:"2027-01-14",to:"2027-01-19"});return(0,k.jsx)(Rl,{label:"Dates",fold:e,value:t,onValueChange:n})}function S2({fold:e=!1}={}){return(0,k.jsx)(Rl,{label:"Dates",fold:e,defaultValue:{from:"2027-01-14",to:"2027-01-19"}})}function C2({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)("Kraft");return(0,k.jsx)(kl,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function x2({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,k.jsx)(kl,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function w2({label:e="Order"}={}){let[t,n]=(0,W.useState)();return(0,k.jsxs)(fi,{label:e,children:["Print on",(0,k.jsx)(ol,{label:"Paper",placeholder:"which paper",value:t,onValueChange:n,options:["Kraft","Cotton"].map(a=>({label:a,value:a}))})]})}function T2({disabled:e=!1}={}){let[t,n]=(0,W.useState)(40);return(0,k.jsx)(kr,{label:"Copies",max:120,disabled:e,value:t,onValueChange:n})}function E2({disabled:e=!1}={}){return(0,k.jsx)(kr,{label:"Copies",max:120,disabled:e,defaultValue:40})}function N2({raised:e=!0}={}){return(0,k.jsx)(_n,{raised:e,children:"A sheet of cotton paper"})}function M2({text:e="Studio proof"}={}){return(0,k.jsxs)(Ve,{gap:"md",children:[(0,k.jsx)("strong",{children:e}),(0,k.jsx)("span",{children:"Second pass"})]})}function k2({text:e="Studio proof"}={}){return(0,k.jsxs)(et,{children:[(0,k.jsx)("strong",{children:e}),(0,k.jsx)(nn,{children:"New"})]})}function R2({disabled:e=!1}={}){let[t,n]=(0,W.useState)("Solo");return(0,k.jsx)(Cu,{label:"Plan",disabled:e,value:t,onValueChange:n,options:["Solo","Team","Studio"].map(a=>({label:a,value:a}))})}function A2({disabled:e=!1}={}){return(0,k.jsx)(Cu,{label:"Plan",disabled:e,defaultValue:"Solo",options:["Solo","Team","Studio"].map(t=>({label:t,value:t}))})}function O2({disabled:e=!1}={}){let[t,n]=(0,W.useState)(["Cyan","Gold"]);return(0,k.jsx)(Lr,{label:"Inks",selection:"multiple",disabled:e,value:t,onValueChange:n,options:["Cyan","Gold","Black"].map(a=>({label:a,value:a}))})}function D2({disabled:e=!1}={}){return(0,k.jsx)(Lr,{label:"Inks",selection:"multiple",disabled:e,defaultValue:["Cyan","Gold"],options:["Cyan","Gold","Black"].map(t=>({label:t,value:t}))})}function B2({disabled:e=!1}={}){let[t,n]=(0,W.useState)(0);return(0,k.jsxs)(xh,{disabled:e,onClick:()=>n(t+1),children:["Prints \xB7 ",t]})}function z2({text:e="Delivery on Friday"}={}){let[t,n]=(0,W.useState)(!1);return(0,k.jsxs)("div",{children:[(0,k.jsx)(I,{"aria-expanded":t,onClick:()=>n(!t),children:"Details"}),(0,k.jsx)(Vr,{open:t,children:e})]})}function H2({text:e="Add another proof"}={}){let[t,n]=(0,W.useState)(0);return(0,k.jsxs)(I,{onClick:()=>n(t+1),children:["+ ",t,(0,k.jsx)(wh,{children:e})]})}function V2({one:e=!1}={}){let[t,n]=(0,W.useState)(0);return(0,k.jsxs)("div",{style:{display:"flex",position:"relative",gap:6},children:[(0,k.jsx)(dt,{one:e,at:t}),["A","B","C"].map((a,l)=>(0,k.jsx)("button",{type:"button",style:{position:"relative",padding:16},"data-fuse":e?l===t:l<=t,"aria-pressed":e?l===t:l<=t,onClick:()=>n(l),children:a},a))]})}function L2({label:e="Paper"}={}){let t=(0,W.useRef)(null),[n,a]=(0,W.useState)(!1);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(I,{ref:t,"aria-expanded":n,onClick:()=>a(!n),children:e}),(0,k.jsx)(bt,{role:"dialog",label:e,anchor:t,copy:e,focus:!0,open:n,onClose:()=>a(!1),children:(0,k.jsx)(I,{onClick:()=>a(!1),children:"Use cotton"})})]})}function _2({text:e="Print another copy"}={}){let[t,n]=(0,W.useState)(!1),a=Cr(t);return(0,k.jsx)(I,{ref:a,onClick:()=>n(!t),children:t?e:"Print"})}function U2({text:e="Reverse"}={}){let[t,n]=(0,W.useState)(!1),a=Zs(t);return(0,k.jsxs)(Ve,{children:[(0,k.jsx)("div",{ref:a,style:{display:"flex",gap:12},children:(t?["C","B","A"]:["A","B","C"]).map(l=>(0,k.jsx)("span",{"data-key":l,children:l},l))}),(0,k.jsx)(I,{onClick:()=>n(!t),children:e})]})}function Eu({disabled:e=!1,position:t=50}={}){let n=(a,l)=>(0,k.jsxs)("div",{style:{background:a,color:l,padding:"8%",fontSize:32,fontWeight:800,letterSpacing:"-.06em",lineHeight:1.1},children:["Studio",(0,k.jsx)("br",{}),"Edition 03",(0,k.jsx)("span",{style:{display:"block",height:28,background:l,borderRadius:50,marginTop:16}})]});return(0,k.jsx)(Th,{label:"Compare poster inks",defaultValue:t,beforeLabel:"Graphite",afterLabel:"Cobalt",before:n("#eeeae2","#24231e"),after:n("#244bea","#fff"),disabled:e},t)}function Nu({disabled:e=!1,title:t="Midnight in June"}={}){return(0,k.jsx)(Eh,{label:"Edition title",initialValue:t,disabled:e},t)}function Mu({disabled:e=!1,lockBooks:t=!1}={}){return(0,k.jsx)(Nh,{label:"Print run",defaultValue:[{id:"a",label:"Posters",amount:50},{id:"b",label:"Cards",amount:30},{id:"c",label:"Books",amount:20,locked:t}],disabled:e},String(t))}function P2({position:e=40}={}){return(0,k.jsx)(Od,{left:(0,k.jsx)("div",{style:{height:96,background:"var(--sl-act)"}}),right:(0,k.jsx)("div",{style:{height:96,background:"var(--sl-body)"}}),position:e})}function G2({label:e="Title"}={}){let t=Dd("Untitled");return(0,k.jsxs)(Ve,{children:[(0,k.jsx)(Ce,{"aria-label":e,value:t.draft,onChange:n=>t.edit(n.target.value)}),(0,k.jsxs)(et,{children:[(0,k.jsx)(I,{disabled:!t.dirty,onClick:t.commit,children:"Apply"}),(0,k.jsx)(I,{disabled:!t.dirty,onClick:t.discard,children:"Discard"}),(0,k.jsx)(I,{disabled:!t.canUndo,onClick:t.undo,children:"Undo"})]}),(0,k.jsxs)("output",{children:["Saved \xB7 ",t.saved]})]})}function q2({amount:e=40}={}){let t=_r([{id:"a",label:"A",amount:50},{id:"b",label:"B",amount:30},{id:"c",label:"C",amount:20}],"a",e);return(0,k.jsx)(Ve,{children:t.map(n=>(0,k.jsx)(fa,{label:n.label,value:n.amount},n.id))})}function Uh({numbered:e=!0}={}){return(0,k.jsx)(kh,{label:"Press order",numbered:e,items:[{id:"a",label:"Cover, spot blue"},{id:"b",label:"Inside pages"},{id:"c",label:"Dust jacket"},{id:"d",label:"Bookmark"}]})}function Ph({addLabel:e="New job"}={}){let[t,n]=(0,W.useState)({a:"Autumn catalog",b:"Gallery poster",c:"Wedding set",d:"Menu, folded",e:"Zine, issue 4"}),[a,l]=(0,W.useState)([{id:"todo",label:"To print",color:"purple",items:["a","b"]},{id:"press",label:"On press",color:"yellow",items:["c","d"]},{id:"done",label:"Shipped",color:"green",items:["e"]}]);return(0,k.jsx)(Rh,{label:"Print jobs",columns:a,onColumnsChange:o=>l(o),name:o=>t[o],card:o=>t[o],add:{label:e,run:o=>{let i="job"+Object.keys(t).length;n({...t,[i]:"Untitled job"}),l(a.map(r=>r.id===o?{...r,items:[...r.items,i]}:r))}}})}function Gh({label:e="Pages"}={}){return(0,k.jsx)(Ah,{label:e,defaultValue:"spring",defaultOpen:["studio","jobs"],items:[{id:"studio",label:"Studio",icon:(0,k.jsx)(lh,{size:16}),children:[{id:"jobs",label:"Jobs",icon:(0,k.jsx)(fo,{size:16}),children:[{id:"spring",label:"Spring catalog",icon:(0,k.jsx)(Na,{size:16})},{id:"zine",label:"Zine, issue 4",icon:(0,k.jsx)(Na,{size:16})}]},{id:"calendar",label:"Press calendar",icon:(0,k.jsx)(gr,{size:16})}]},{id:"archive",label:"Archive",icon:(0,k.jsx)(pr,{size:16}),children:[{id:"old",label:"Proofs, 2026",icon:(0,k.jsx)(Na,{size:16})}]}]})}function qh({batch:e=3}={}){let[t,n]=(0,W.useState)(12),[a,l]=(0,W.useState)(48),o=Math.min(e,t);return(0,k.jsx)(Oh,{children:(0,k.jsxs)(Ve,{children:[(0,k.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[(0,k.jsx)(Bd,{id:"waiting",label:"Waiting",value:t,good:"down"}),(0,k.jsx)(Bd,{id:"shipped",label:"Shipped",value:a})]}),(0,k.jsxs)(et,{children:[(0,k.jsx)(zd,{changes:{waiting:-o,shipped:o},children:(0,k.jsxs)(I,{tone:"act",disabled:!o,onClick:()=>{n(t-o),l(a+o)},children:["Ship ",o]})}),(0,k.jsx)(zd,{changes:{waiting:5},children:(0,k.jsx)(I,{onClick:()=>n(t+5),children:"Import 5"})})]})]})})}function Xh({label:e="Time to print",disabled:t=!1}={}){return(0,k.jsx)(Dh,{label:e,disabled:t,max:30,defaultValue:{low:6,likely:10,high:19},format:n=>n+(n===1?" day":" days")})}function Ih({label:e="What matters for this run",disabled:t=!1}={}){return(0,k.jsx)(Bh,{label:e,disabled:t,names:["Quality","Speed","Cost"],defaultValue:[50,20,30]})}function jh({start:e=0}={}){return(0,k.jsx)(zh,{label:"Press report",defaultValue:e,depths:[{label:"Line",text:"Press 2 is down until Thursday, and two jobs moved to press 1."},{label:"Brief",text:"Press 2 is down until Thursday because a roller cracked overnight. The gallery poster and the zine moved to press 1. Both still ship on time. The autumn catalog waits."},{label:"Full",text:`Press 2 stopped at 02:40 when the lower ink roller cracked. The night crew shut it down safely and nothing on the bed was lost. A new roller arrives on Wednesday, and fitting it takes half a day.

The gallery poster and the zine moved to press 1, which has room until Friday. Both still ship on time. The autumn catalog needs the wider bed, so it waits for press 2 and will be two days late. The customer knows and has agreed to the new date.`}]},e)}function Jh({label:e="Poster title"}={}){let[t,n]=(0,W.useState)([{id:"1",value:"Night Market",when:"Monday 09:12",who:"Mara",note:"First draft"},{id:"2",value:"Night Market, June",when:"Monday 15:40",who:"Idris",note:"Added the month"},{id:"3",value:"Midnight Market",when:"Tuesday 11:05",who:"Mara",note:"Shorter"},{id:"4",value:"Midnight in June",when:"Today 08:30",who:"Idris",note:"Final wording"}]);return(0,k.jsx)(Hh,{label:e,moments:t,onRestore:a=>n([...t,{...a,id:String(t.length+1),when:"Just now",who:"You",note:"Restored from "+a.when}]),children:a=>(0,k.jsx)("strong",{style:{fontSize:"1.7em",letterSpacing:"-0.03em"},children:a})})}function X2({addLabel:e="Cotton rag"}={}){let[t,n]=(0,W.useState)([[e,"Kraft"],["Tracing"]]),a=wu({lists:t,onMove:n,name:l=>l});return(0,k.jsxs)("div",{ref:a.root,style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[a.lists.map((l,o)=>(0,k.jsx)(_n,{radius:"sm",padding:"sm",children:(0,k.jsx)("div",{...a.list(o),style:{position:"relative",display:"grid",gap:6,minHeight:90},children:l.map(i=>(0,k.jsx)("div",{...a.item(i),children:(0,k.jsx)(I,{...a.handle(i),style:{width:"100%",touchAction:"none"},children:i})},i))})},o)),a.status]})}_();var Xt=U(Re(),1);_();var va=U(Re(),1);var Z=U(K(),1),_d={useCarry:"Move things within a list or between lists, with a pointer or the keyboard.",Wipe:"Reveal a percentage of one visual over another without changing their size.",rebalance:"Move whole units between shares while preserving the total and locked values.",useCheckpoint:"Stage a change, discard it or undo the last commit.",Surface:"Group content on a padded sheet with optional elevation.",Stack:"Arrange children vertically with a spacing token.",Inline:"Align children horizontally and wrap on narrow screens.",Collection:"Choose one or many rich labels with native form inputs.",Cluster:"Connect selected neighbors in a collection.",Pressable:"Apply press feedback to a native button.",Reveal:"Expand content in place and make collapsed content inert.",VisuallyHidden:"Keep a text alternative available to assistive technology.",Fuse:"Draw a shared outline behind marked siblings in a positioned container.",Joined:"Attach a top-layer panel to its trigger and restore focus on close.",useMorph:"Animate width when a label changes.",useGlide:"Animate direct children with stable data-key attributes as they move."},I2=e=>"#primitives/"+Da(e),j2={Foresight:"Tab to an action to preview it. The result is read out as well as shown, so the color is never the only sign. On touch the preview shows while you press.",Estimate:"Three sliders. Tab to the low, likely or high point and use the arrow keys, or Page Up and Page Down for larger steps. Moving the likely point carries the spread with it.",Tradeoff:"The triangle is for pointers. Each priority is also a native slider, and the other two adjust to keep the total at 100.",Gist:"Tab to the lengths and use the arrow keys. The new text is announced politely.",Rewind:"Tab to the timeline and use the arrow keys, Home or End. Escape returns to now. Looking never changes the saved value.","Arrange|Board|useCarry":"Press Space to pick an item up, use the arrow keys to move it, Space to put it down and Escape to put it back. Each move is announced.",Tree:"One Tab stop. Up and Down walk, Right opens, Left closes or goes to the parent, and typing jumps to a name.","Proof Compare":"Use arrow keys for fine changes and Home or End for a full version. Give each layer a descriptive label. The visual layers are inert.",Allocation:"Adjust shares with arrow keys. Use Space on a lock button to exclude that share. At least two unlocked shares are needed.","Revision Field":"Press Enter to apply or Escape to discard. Undo restores the previous value. The status line reports changes.",Wipe:"Only place decorative content in the inert layers. Provide equivalent text outside the overlay.","Table|Chart":"Provide a short name for the data. Use table headers or a text summary so comparison does not depend on color or pointer position.","Sidebar|Breadcrumb|Pagination":"Use descriptive destination names. Mark the current page and keep navigation in a predictable Tab order.","Native Select":"Preserve native keyboard and mobile picker behavior. Give the control a visible label.","Carousel|Scroll Area|Message Scroller":"Name the scrollable region. Make sure keyboard users can reach content outside the initial viewport.","Sentence|Questionnaire":"Give each choice a name that makes sense on its own. Use Tab to reach previous answers and Enter or Space to revise them.","Code Block|Attachment":"Give actions a specific name, such as Copy or Remove, and announce the result without moving focus.","Message|Bubble|Marker|Trace":"Keep the reading order chronological. Include a sender or step name in text. Tab to a disclosure and press Enter to expand it.","Badge|Item|Avatar|Card|Empty":"Keep the name or state in text. Avoid repeating an avatar label when the person's name is already visible beside it.",Tooltip:"Keep the trigger reachable with Tab and the information available on focus. Escape should dismiss the note.","Aspect Ratio|Direction|Separator|Typography|Kbd":"Use semantic child elements. Preserve the reading direction and check that content still fits at twice the text size.","Select|Radio Group|Collection":"Tab into the radio group, then use arrow keys to move the selection. Give the group a name.","Multi Select|Toggle Group|Checkbox|Switch|Cluster":"Tab between controls. Space changes the checked state. Keep the label stable.","Combobox|Multi Combobox|Command":"Type to filter, use \u2191 and \u2193 to highlight a result and Enter to choose it. Name the input independently of its placeholder.","Dialog|Sheet|Drawer":"Open from a named trigger. Press Escape to dismiss and check where focus returns.","Dropdown Menu|Menubar|Picker|Navigation Menu":"Open the trigger with the keyboard. Use arrow keys within the menu and Escape to dismiss.","Context Menu":"Focus the target and press Shift + F10. Provide a visible action for touch users.","Slider|Tape|Resizable":"Use arrow keys for precise adjustments. Include the unit in the accessible label.",Tabs:"Arrow keys move between tabs. Keep tab labels distinct and short.","Form|Field|Input|Textarea|Input OTP|Input Group|Label|Time Input|Date Picker":"Use Tab to follow the field order. Associate a visible label and describe validation errors in words.","Button|Toggle|Button Group|Alert Dialog|Collapsible|Accordion|Pressable|Popover|Hover Card|Reveal":"Tab to the trigger and activate with Enter or Space. Keep the focus ring visible.","Calendar|Date Range":"Provide a date format and make unavailable dates clear. Test selecting dates using only the keyboard.","Data Table":"Use Enter on a row with detail. Give sortable columns descriptive headers.","Progress|Spinner|Skeleton|Toast|Alert":"Give asynchronous updates a short status message. Avoid announcing every progress tick."};function J2(e){return Object.entries(j2).find(([t])=>t.split("|").includes(e))?.[1]??"Keep reading order consistent with the layout. Use descriptive text, avoid relying on color alone and verify any interactive children with Tab and Shift + Tab."}function Fh({name:e,values:t={},controlled:n=!1}){let a=Hd(e+(n?"Controlled":""),t),l=[...a.matchAll(/from "@\/components\/slat\/(\w+)"/g)].map(i=>i[1]),o=e in fn?[Da(e),...l.filter(i=>i!==fn[e].module)]:l;return(0,Z.jsxs)("div",{className:"usage",children:[(0,Z.jsx)(st,{title:"Install",code:"npx slat-ui add "+o.join(" ")}),(0,Z.jsx)(st,{title:"React \xB7 TypeScript",code:a}),e==="Toast"&&(0,Z.jsxs)("p",{children:["Mount one ",(0,Z.jsx)("code",{children:"<Toaster />"})," from the report module in your root layout."]})]})}function F2({children:e,active:t}){let n=(0,va.useRef)(null),[a,l]=(0,va.useState)(-1),[o,i]=(0,va.useState)([]);return(0,va.useLayoutEffect)(()=>{if(!t)return;let r=n.current,s=[],c=d=>{let g=d.target;l(s.findLastIndex(w=>g instanceof Node&&w.contains(g)))},u=()=>{let d=["item","field","pop","panel","card","pill"].map(w=>"--sl-r-"+w),g=[1,2,3,4,6].map(w=>"--sl-space-"+w);s=Array.from(r.querySelectorAll("*[class], button, input, [tabindex], [data-fuse], select, textarea, a")).filter(w=>w.getClientRects().length&&!w.closest('[aria-hidden="true"],[inert]')).slice(0,24),i(s.map(w=>{let E=getComputedStyle(w),h=w.getBoundingClientRect(),b=(S,y)=>{let x=y.filter(R=>E.getPropertyValue(R).trim()===S);return x.length?S+" ("+x.join(", ")+")":S};return[w.getAttribute("class")?.split(" ")[0]||w.localName,Math.round(h.width)+" \xD7 "+Math.round(h.height),"r "+b(E.borderTopLeftRadius,d),"pad "+b(E.padding,g),E.paddingInlineStart!==E.paddingBlockStart&&E.paddingInlineStart===E.getPropertyValue("--sl-pad").trim()?"inline --sl-pad":"","gap "+b(E.gap,g),w.tabIndex>=0&&!w.matches(":disabled")?"Focusable":"",w.dataset.fuse==="true"?"joined":""].filter(Boolean).join(" \xB7 ")}))},p=new ResizeObserver(u),f=new MutationObserver(u);return f.observe(r,{subtree:!0,attributes:!0,attributeFilter:["data-fuse","class","tabindex","disabled","aria-expanded"],childList:!0}),f.observe(document.documentElement,{attributes:!0,attributeFilter:["data-corners","data-style","data-theme","data-density","style"]}),r.addEventListener("pointerover",c),r.addEventListener("focusin",c),p.observe(r),r.firstElementChild&&p.observe(r.firstElementChild),u(),()=>{r.removeEventListener("pointerover",c),r.removeEventListener("focusin",c),p.disconnect(),f.disconnect()}},[t]),(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("div",{className:t?"demo dissect":"demo",ref:n,children:e}),t&&(0,Z.jsxs)("div",{className:"measure",children:[(0,Z.jsx)("b",{children:"Geometry \xB7 matching token values"}),a>=0&&(0,Z.jsx)("div",{className:"reading",children:o[a]}),o.map((r,s)=>(0,Z.jsx)("div",{children:r},s))]})]})}function u1(e){return e==="useMorph"?"Morph":e==="useGlide"?"Glide":e==="useCarry"?"Carry":e==="useCheckpoint"?"Checkpoint":e==="rebalance"?"Rebalance":e}function c1({name:e}){let t=ku[u1(e)];return(0,Z.jsx)(t,{})}function Kh({name:e}){let n=Object.hasOwn(fn,e)?fn[e]:void 0,a=n?So(e):u1(e),[l,o]=(0,va.useState)(!1),i=a+(l?"Controlled":""),r=ku[i],[s,c]=(0,va.useState)(()=>Lh(a)),[u,p]=(0,va.useState)("Usage"),[f,d]=(0,va.useState)(0),[g,w]=(0,va.useState)(!1),E=e==="Toast"?[wn.api.report,wn.api.reportWork,wn.api.Toaster].join(`

`):e==="Foresight"?[wn.api.Foresight,wn.api.Outcome,wn.api.Preview].join(`

`):e==="Reveal"?wn.api.Fold:wn.api[So(e)],h=Object.keys(wn.patterns).filter(y=>new RegExp("<"+So(e)+"\\b").test(wn.patterns[y])),b=n?mn.filter(y=>fn[y].category===n.category&&y!==e).sort((y,x)=>+(fn[x].module===n.module)-+(fn[y].module===n.module)).slice(0,4):mn.filter(y=>fn[y].primitives.includes(e)),S=(0,Z.jsx)("div",{className:"specimen",children:(0,Z.jsx)(r,{...s},i+f)});return(0,Z.jsxs)("div",{className:"page handbook",children:[(0,Z.jsxs)("a",{className:"crumb",href:n?"#components":"#primitives",children:["\u2190 ",n?"Components / "+n.category:"Primitives"]}),(0,Z.jsx)("h1",{children:e}),(0,Z.jsx)("p",{className:"soft",children:n?.usage??_d[e]}),(0,Z.jsxs)("section",{className:"bench",children:[(0,Z.jsx)("div",{className:"stage-preview",children:(0,Z.jsx)(F2,{active:g,children:S})}),(0,Z.jsxs)("div",{className:"knobs",children:[(0,Z.jsxs)(et,{children:[(0,Z.jsx)("strong",{children:"Properties"}),(0,Z.jsx)(I,{tone:"quiet",onClick:()=>{c(Lh(a)),d(f+1),o(!1),w(u==="Anatomy")},children:"Reset"})]}),Object.hasOwn(ku,a+"Controlled")&&(0,Z.jsx)(dn,{label:"Controlled",checked:l,onCheckedChange:o,on:"Controlled",off:"Uncontrolled"}),Object.entries(s).map(([y,x])=>typeof x=="boolean"?(0,Z.jsx)(dn,{label:y,checked:x,onCheckedChange:R=>c({...s,[y]:R}),off:y,on:y},y):(0,Z.jsx)(qt,{label:y,children:(0,Z.jsx)(Ce,{type:typeof x=="number"?"number":"text",value:x,onChange:R=>c({...s,[y]:typeof x=="number"?Me(Math.round(Number(R.target.value)),y==="pages"?1:0,100):R.target.value})})},y)),(0,Z.jsx)(dn,{label:"Inspect geometry",checked:g,onCheckedChange:w,on:"Inspect geometry",off:"Inspect geometry"})]})]}),(0,Z.jsx)(Ln,{label:"Documentation",value:u,onValueChange:y=>{p(y),w(y==="Anatomy")},options:["Usage","API","Anatomy","Accessibility"].map(y=>({label:y,value:y}))}),u==="Usage"?(0,Z.jsx)(Fh,{name:n?e:a,values:s,controlled:l}):u==="API"?(0,Z.jsx)(st,{title:"TypeScript declarations",code:E}):u==="Accessibility"?(0,Z.jsx)(_n,{children:(0,Z.jsx)("p",{children:J2(e)})}):(0,Z.jsx)(_n,{children:(0,Z.jsxs)(Ve,{children:[(0,Z.jsx)("strong",{children:"Live anatomy"}),(0,Z.jsx)("p",{children:"Point at a layer or focus a control to highlight its measurements. Dashed edges mark controls. Dimensions are in CSS pixels."}),(0,Z.jsx)(et,{children:n?.primitives.map(y=>(0,Z.jsxs)("a",{className:"chip",href:I2(y),children:[y," \u2197"]},y))}),(0,Z.jsxs)("p",{children:["Inspect computed colors and spacing in ",(0,Z.jsx)("a",{href:"#foundations",children:"Foundations"}),"."]})]})}),h.length>0&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("h2",{children:"In practice"}),(0,Z.jsx)(et,{children:h.map(y=>{let x=y.replace(/([a-z])([A-Z])/g,"$1 $2");return(0,Z.jsxs)("a",{className:"chip",href:"#patterns/"+Da(x),children:[x," \u2197"]},y)})})]}),b.length>0&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("h2",{children:n?"Related components":"Used by"}),(0,Z.jsx)(et,{children:b.map(y=>(0,Z.jsxs)("a",{className:"chip",href:Dl(y),children:[y," \u2197"]},y))})]})]})}var pe=U(K(),1),{Button:K2}=ba,Y2=new Set(["Form","Sentence","Board","Tradeoff","Gist"]),Q2=new Set(["Select","Checkbox","Switch","Toggle","Toggle Group","Button","Button Group","Dropdown Menu","Menubar","Alert Dialog","Popover","Tooltip","Hover Card","Navigation Menu","Breadcrumb","Pagination","Message","Bubble","Marker","Toast","Badge","Avatar","Typography","Empty","Kbd","Spinner","Direction","Input OTP"]),Z2=(0,Xt.memo)(function({n:t,examples:n,saved:a,toggle:l}){let[o,i]=(0,Xt.useState)();return(0,pe.jsxs)("section",{className:Se("tile",Y2.has(t)&&"full"),"aria-label":t,children:[(0,pe.jsxs)("header",{children:[(0,pe.jsxs)("div",{children:[(0,pe.jsx)("h3",{children:(0,pe.jsxs)("a",{href:Dl(t),children:[t," ",(0,pe.jsx)("span",{"aria-hidden":"true",children:"\u2197"})]})}),(0,pe.jsx)("p",{children:fn[t].description})]}),(0,pe.jsxs)("div",{className:"tools",children:[(0,pe.jsx)(el,{label:a?`Unsave ${t}`:`Save ${t}`,"aria-pressed":a,tone:"quiet",onClick:()=>l(t),icon:(0,pe.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 20 20","aria-hidden":"true",children:(0,pe.jsx)("path",{d:"M5 17V4Q5 2.5 6.5 2.5H13.5Q15 2.5 15 4V17L10 13.5Z",fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"})})}),(0,pe.jsx)(po,{pressed:o??!1,onPressedChange:i,"aria-label":`Code for ${t}`,children:"Code"})]})]}),(0,pe.jsxs)("div",{className:"sample",children:[(0,pe.jsx)("div",{className:"demo",children:(0,pe.jsx)("div",{className:Q2.has(t)?"":"f",children:n[t]()})}),(0,pe.jsx)(Vn,{open:o??!1,children:o!==void 0&&(0,pe.jsx)(Fh,{name:t})})]})]})});function d1({examples:e,Mark:t}){let[n,a]=(0,Xt.useState)(()=>history.state?.slatQuery??""),[l,o]=(0,Xt.useState)(Vh[0][0]),[i,r]=(0,Xt.useState)(()=>{try{let h=JSON.parse(localStorage.getItem("slat-saved")??"[]");return Array.isArray(h)?mn.filter(b=>h.includes(b)):[]}catch{return[]}}),[s,c]=(0,Xt.useState)(()=>history.state?.slatSaved??!1);(0,Xt.useEffect)(()=>{history.replaceState({...history.state,slatQuery:n,slatSaved:s},"")},[n,s]);let u=(0,Xt.useCallback)(h=>r(b=>b.includes(h)?b.filter(S=>S!==h):[...b,h]),[]);(0,Xt.useEffect)(()=>{try{localStorage.setItem("slat-saved",JSON.stringify(i))}catch{}},[i]);let p=Ur(n),f=s1(n,s?i:mn),d=f.reduce((h,[,b])=>h+b.length,0);ru("k",()=>{if(!document.querySelector(".sl-panel:not([inert]),.sl-join")){let h=document.querySelector("#find");h?.focus(),h?.select()}});let g=(0,Xt.useRef)(null),w=f.some(([h])=>h===l)?l:f[0]?.[0];(0,Xt.useEffect)(()=>{let h=g.current.closest("main"),b=g.current.querySelectorAll(".kind"),S=()=>{let y=h.getBoundingClientRect().top+Math.min(180,h.clientHeight*.3),x=b[0];for(let R of b){if(R.getBoundingClientRect().top>y)break;x=R}h.scrollTop>0&&h.scrollTop+h.clientHeight>=h.scrollHeight-1&&(x=b[b.length-1]),x&&o(x.dataset.kind)};return S(),h.addEventListener("scroll",S),()=>{h.removeEventListener("scroll",S)}},[p,s,i]),(0,Xt.useLayoutEffect)(()=>{g.current?.closest("main")?.scrollTo(0,0)},[p,s]);let E=h=>{g.current?.querySelector(`[data-kind="${h}"]`)?.scrollIntoView({behavior:Bt()?"auto":"smooth"})};return(0,pe.jsxs)("div",{className:"lib",children:[(0,pe.jsxs)("nav",{className:"rail","aria-label":"Kinds of component",children:[(0,pe.jsx)(Ce,{id:"find","aria-label":"Find a component",placeholder:"Name or task\u2026",before:(0,pe.jsx)(mr,{size:16}),value:n,onKeyDown:h=>{h.key==="Escape"&&a(""),h.key==="Enter"&&p&&!h.nativeEvent.isComposing&&f[0]?.[1][0]&&(location.hash=Dl(f[0][1][0]))},onChange:h=>a(h.target.value)}),(0,pe.jsxs)("div",{className:"railset",children:[(0,pe.jsx)(dt,{one:!0,at:w+String(f.length)}),f.map(([h,b])=>(0,pe.jsxs)("button",{type:"button","data-fuse":h===w,"aria-current":h===w||void 0,onClick:()=>E(h),children:[h,(0,pe.jsx)("small",{children:b.length})]},h))]})]}),(0,pe.jsxs)("div",{className:"shelf",ref:g,children:[(0,pe.jsxs)("div",{className:"library-title",children:[(0,pe.jsx)("h1",{children:"Components"}),(0,pe.jsx)(Ln,{label:"Collection",soft:!0,value:s?"saved":"all",onValueChange:h=>c(h==="saved"),options:[{value:"all",label:"All",hint:String(mn.length)},{value:"saved",label:"Saved",hint:String(i.length)}]})]}),(0,pe.jsx)("p",{className:"lead",role:"status",children:p||s?`${d} ${d===1?"component":"components"}`:"Open a component name for props, anatomy and usage."}),!p&&!s&&(0,pe.jsx)("div",{className:"suggestions",children:["Choose one","Autocomplete","Modal","Loading","Notification"].map(h=>(0,pe.jsx)("button",{onClick:()=>a(h),children:h},h))}),f.map(([h,b])=>(0,pe.jsxs)("section",{"data-kind":h,className:"kind",children:[(0,pe.jsxs)("h2",{children:[(0,pe.jsx)(t,{size:22}),h]}),(0,pe.jsx)("div",{className:"tiles",children:b.map(S=>(0,pe.jsx)(Z2,{examples:e,n:S,saved:i.includes(S),toggle:u},S))})]},h)),!d&&(0,pe.jsxs)(Aa,{title:p?"No matching components":"No saved components yet",children:[(0,pe.jsx)("p",{children:p?"Try a shorter word.":"Use the bookmark on any example to save it here."}),(0,pe.jsx)(K2,{onClick:()=>{a(""),c(!1)},children:"Show all components"})]})]})]})}_();var f1=U(Re(),1);var $=U(K(),1);function $2(){return(0,$.jsx)("svg",{viewBox:"0 0 490 320",className:"studio-art","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"round",strokeLinejoin:"round",children:(0,$.jsxs)("g",{transform:"translate(4 1)",children:[(0,$.jsx)("path",{d:"M90 287q27-7 88-3m42-4q33-6 92 1m-252 14q17-3 43-2",strokeWidth:"2.5"}),(0,$.jsx)("path",{d:"M161 181q-5 32-37 48l-29 32m119-78q-11 44 23 81",strokeWidth:"13"}),(0,$.jsx)("path",{fill:"currentColor",d:"M90 242q6 5 20 11l-9 18 26-3q22 0 23 13l-71 1q-4-7 11-40zm128 15 25-9 4 12q31-12 40 12l-58 7z"}),(0,$.jsxs)("g",{transform:"rotate(-11 173 148)",children:[(0,$.jsx)("path",{fill:"currentColor",d:"M83 66q44-6 141-1l19 143q-95-3-158 2z"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M98 54h142l16 144-151 2z"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M110 41q61 4 113-1l31 32q-3 64 6 112-79 6-143 0 2-69-7-143z"}),(0,$.jsx)("path",{d:"m222 42 1 32 30-2"}),(0,$.jsx)("path",{d:"M139 66h33m-32 13h17",strokeWidth:"6"}),(0,$.jsxs)("g",{fill:"currentColor",stroke:"none",children:[(0,$.jsx)("ellipse",{cx:"180",cy:"111",rx:"5",ry:"11"}),(0,$.jsx)("ellipse",{cx:"211",cy:"111",rx:"5",ry:"11"})]}),(0,$.jsx)("path",{d:"M175 133q17 27 40 1m-66-7-6 6m17-6-6 6m77-7-6 6",strokeWidth:"3"})]}),(0,$.jsx)("path",{d:"M103 106Q72 77 46 117q-21 28 5 59",strokeWidth:"10"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M55 163c-17-1-28 17-26 30 1 10 10 5 13-5-1 19 8 26 14 7 6 21 15 5 12-9 16 12 16-6 1-14z"}),(0,$.jsx)("path",{d:"M259 142q50-6 67 24",strokeWidth:"11"}),(0,$.jsxs)("g",{transform:"rotate(30 345 150)",children:[(0,$.jsx)("path",{fill:"var(--sl-act)",d:"M326 26q18-10 40 0l-1 196h-40z"}),(0,$.jsx)("path",{d:"M337 54v161m17-156v158",strokeWidth:"2.5"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M325 222l21 48 19-48-10-5-8 5-11-5z"}),(0,$.jsx)("path",{fill:"currentColor",d:"M338 252h15l-7 17z"}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M326 46q24-5 40 1V26q-21-9-40 0z"}),(0,$.jsx)("path",{fill:"currentColor",d:"M326 25V14q2-12 21-11 16 1 19 10v13q-16-6-40-1z"})]}),(0,$.jsx)("path",{fill:"var(--sl-sheet)",d:"M308 146q-2-13 13-12l15 2q13 5 10 12 18 11 6 18 9 10-4 13 2 11-14 8l-15-6q-12-4-15-18z"}),(0,$.jsx)("path",{d:"m329 143 17 5m-18 8 22 9m-25 1 22 12",strokeWidth:"3"}),(0,$.jsx)("path",{stroke:"var(--sl-act)",strokeWidth:"6",d:"M284 256q65-19 101-2c19 8-63 11-55 21 6 7 72-4 107 3"}),(0,$.jsx)("path",{d:"M80 60 57 43m41 1L88 20M65 80l-22-3M424 168l24-16m-12 39 31-3M308 67l4-22",strokeWidth:"3.5"}),(0,$.jsx)("path",{fill:"var(--sl-act)",stroke:"var(--sl-act)",d:"M411 91q6 27 29 30-24 5-29 30-4-26-27-30 24-4 27-30z"}),(0,$.jsx)("path",{fill:"currentColor",d:"M303 87q1 14 14 16-13 3-15 17-3-14-15-17 12-2 16-16z"})]})})}var W2=[{name:"Sentence",label:"Print order",icon:fo},{name:"Proof Compare",label:"Compare proofs",icon:Is},{name:"Allocation",label:"Split a run",icon:Js},{name:"Revision Field",label:"Review edits",icon:Na}];function m1({children:e}){let[t,n]=(0,f1.useState)("Sentence");return(0,$.jsxs)("section",{className:"in introduction",children:[(0,$.jsxs)("div",{className:"hero-copy",children:[(0,$.jsxs)("div",{children:[(0,$.jsx)("h1",{children:"Components that fit together."}),(0,$.jsx)("p",{children:"A React library where selections join, menus stay attached, and every component comes with its source."}),(0,$.jsxs)("div",{className:"hero-actions",children:[(0,$.jsxs)("a",{href:"#components",children:["Explore ",mn.length," components ",(0,$.jsx)("span",{"aria-hidden":!0,children:"\u2192"})]}),(0,$.jsx)("a",{href:"#install",children:"Get started"})]})]}),(0,$.jsx)($2,{})]}),(0,$.jsxs)("div",{className:"workbench",children:[(0,$.jsxs)("div",{className:"demo-picker",children:[(0,$.jsx)(Ln,{soft:!0,label:"Try a component",value:t,onValueChange:n,options:W2.map(({label:a,name:l,icon:o})=>({label:a,value:l,icon:(0,$.jsx)(o,{size:17})}))}),(0,$.jsxs)("a",{href:Dl(t),children:["View docs ",(0,$.jsx)("span",{"aria-hidden":!0,children:"\u2197"})]})]}),(0,$.jsxs)("div",{className:"stagecard",children:[(0,$.jsx)("div",{hidden:t!=="Sentence",children:e}),(0,$.jsx)("div",{hidden:t!=="Proof Compare",children:(0,$.jsx)(Eu,{})}),(0,$.jsx)("div",{hidden:t!=="Allocation",children:(0,$.jsx)(Mu,{})}),(0,$.jsx)("div",{hidden:t!=="Revision Field",children:(0,$.jsx)(Nu,{})})]})]})]})}_();var Ou=U(Re(),1);var Ru={};Id(Ru,{Address:()=>oN,Autosave:()=>lN,BulkActions:()=>sN,CommandCenter:()=>rN,ConditionalFields:()=>aN,ContextualEditing:()=>gN,Conversation:()=>fN,CreateAccount:()=>eN,EditableTable:()=>cN,FilterBuilder:()=>iN,InlineEditing:()=>nN,MasterDetail:()=>dN,Notifications:()=>uN,Onboarding:()=>tN,SelectionActions:()=>bN,Streaming:()=>pN,ToolResponse:()=>mN,UndoAction:()=>hN});_();var ze=U(Re(),1);var L=U(K(),1);function eN(){let[e,t]=(0,ze.useState)(""),[n,a]=(0,ze.useState)(""),[l,o]=(0,ze.useState)("");return l?(0,L.jsx)(yo,{title:"Welcome, "+l,children:"Your demo profile is ready."}):(0,L.jsxs)(Ol,{label:"Create account",submit:"Create demo profile",onSubmit:()=>o(n),children:[(0,L.jsx)(kt,{label:"Name",name:"name",value:n,children:(0,L.jsx)(Ce,{autoComplete:"name",value:n,onChange:i=>a(i.target.value)})}),(0,L.jsx)(kt,{label:"Email",name:"email",value:e,check:i=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i)?void 0:"Enter a valid email",children:(0,L.jsx)(Ce,{type:"email",autoComplete:"email",value:e,onChange:i=>t(i.target.value)})})]})}function tN(){let[e,t]=(0,ze.useState)(0),[n,a]=(0,ze.useState)(""),[l,o]=(0,ze.useState)(!0);return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(fa,{label:"Setup",value:e+1,max:3}),e===0?(0,L.jsx)(qt,{label:"Studio",children:(0,L.jsx)(Ce,{value:n,onChange:i=>a(i.target.value)})}):e===1?(0,L.jsx)(dn,{label:"Proofs",checked:l,onCheckedChange:o,off:"Skip proofs",on:"Email proofs"}):(0,L.jsx)(yo,{title:n,children:l?"Email proofs":"Skip proofs"}),(0,L.jsxs)(et,{children:[e>0&&(0,L.jsx)(I,{onClick:()=>t(e-1),children:"Back"}),e<2&&(0,L.jsx)(I,{disabled:!n.trim(),onClick:()=>t(e+1),children:"Continue"})]})]})}function nN(){let[e,t]=(0,ze.useState)("Studio poster"),[n,a]=(0,ze.useState)();return n===void 0?(0,L.jsxs)(et,{children:[(0,L.jsx)("strong",{children:e}),(0,L.jsx)(I,{onClick:()=>a(e),children:"Rename"})]}):(0,L.jsx)("form",{onSubmit:l=>{l.preventDefault(),n.trim()&&(t(n.trim()),a(void 0))},children:(0,L.jsxs)(et,{children:[(0,L.jsx)(Ce,{"aria-label":"Order name",autoFocus:!0,value:n,onChange:l=>a(l.target.value),onKeyDown:l=>{l.key==="Escape"&&a(void 0)}}),(0,L.jsx)(I,{type:"submit",children:"Save"}),(0,L.jsx)(I,{onClick:()=>a(void 0),children:"Cancel"})]})})}function aN(){let[e,t]=(0,ze.useState)(!1);return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(cn,{checked:e,onChange:n=>t(n.target.checked),children:"Send by courier"}),(0,L.jsx)(Vr,{open:e,children:(0,L.jsx)(qt,{label:"Delivery instructions",children:(0,L.jsx)(Ml,{disabled:!e})})})]})}function lN(){let[e,t]=(0,ze.useState)(()=>{try{return localStorage.getItem("slat-demo-studio")??""}catch{return""}}),[n,a]=(0,ze.useState)("");return(0,ze.useEffect)(()=>{if(n!=="Saving\u2026")return;let l=setTimeout(()=>{try{localStorage.setItem("slat-demo-studio",e),a("Saved on this device")}catch{a("Storage unavailable")}},450);return()=>clearTimeout(l)},[e,n]),(0,L.jsxs)(Ve,{children:[(0,L.jsx)(qt,{label:"Studio name",children:(0,L.jsx)(Ce,{value:e,onChange:l=>{t(l.target.value),a("Saving\u2026")}})}),(0,L.jsx)("small",{role:"status",children:n})]})}function oN(){let[e,t]=(0,ze.useState)({street:"",city:"",postal:""}),[n,a]=(0,ze.useState)("");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(Ol,{label:"Shipping address",submit:"Preview label",onSubmit:()=>a(Object.values(e).join(", ")),children:["street","city","postal"].map((l,o)=>(0,L.jsx)(kt,{name:l,label:["Street","City","Postal code"][o],value:e[l],children:(0,L.jsx)(Ce,{autoComplete:["address-line1","address-level2","postal-code"][o],value:e[l],onChange:i=>t({...e,[l]:i.target.value})})},l))}),(0,L.jsx)("output",{children:n})]})}function iN(){let[e,t]=(0,ze.useState)([]),[n,a]=(0,ze.useState)(0),l=[{ink:"Blue",copies:40},{ink:"Gold",copies:100},{ink:"Black",copies:80}];return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(Ma,{label:"Ink",options:l.map(({ink:o})=>({label:o,value:o})),value:e,onValueChange:t}),(0,L.jsx)(ka,{label:"Minimum copies",value:n,onValueChange:a,max:100,typed:!0}),(0,L.jsxs)("output",{children:[l.filter(o=>o.copies>=n&&(!e.length||e.includes(o.ink))).length," orders"]})]})}function rN(){let[e,t]=(0,ze.useState)("Orders");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(bo,{label:"Go to",items:["Orders","Papers","Invoices"].map(n=>({value:n,label:n,onSelect:()=>t(n)}))}),(0,L.jsxs)("output",{children:["Current page \xB7 ",e]})]})}function sN(){let[e,t]=(0,ze.useState)(["Poster","Card","Menu"]),[n,a]=(0,ze.useState)([]);return(0,L.jsxs)(Ve,{children:[e.length?(0,L.jsx)(Lr,{label:"Jobs",selection:"multiple",options:e.map(l=>({value:l,label:l})),value:n,onValueChange:a}):(0,L.jsx)(Aa,{title:"All archived"}),(0,L.jsxs)(et,{children:[(0,L.jsxs)(I,{disabled:!n.length,onClick:()=>{t(e.filter(l=>!n.includes(l))),a([])},children:["Archive ",n.length]}),(0,L.jsx)(I,{onClick:()=>{t(["Poster","Card","Menu"]),a([])},children:"Reset"})]})]})}function uN(){let[e,t]=(0,ze.useState)(["Proof approved","Courier arrived"]);return(0,L.jsxs)(Ve,{children:[(0,L.jsxs)(nn,{children:[e.length," unread"]}),e.map(n=>(0,L.jsx)(pa,{title:n,after:(0,L.jsx)(I,{"aria-label":"Mark read "+n,onClick:()=>t(e.filter(a=>a!==n)),children:"Read"})},n)),!e.length&&(0,L.jsx)(Aa,{title:"All caught up"})]})}function cN(){let[e,t]=(0,ze.useState)([{name:"Poster",count:"100"},{name:"Menu",count:"40"}]);return(0,L.jsxs)(li,{"aria-label":"Print queue",children:[(0,L.jsx)("thead",{children:(0,L.jsxs)("tr",{children:[(0,L.jsx)("th",{children:"Job"}),(0,L.jsx)("th",{children:"Copies"})]})}),(0,L.jsx)("tbody",{children:e.map(({name:n,count:a},l)=>(0,L.jsxs)("tr",{children:[(0,L.jsx)("td",{children:n}),(0,L.jsx)("td",{children:(0,L.jsx)(Ce,{"aria-label":"Copies for "+n,type:"number",min:1,value:a,onChange:o=>t(e.map((i,r)=>l===r?{...i,count:o.target.value}:i))})})]},n))})]})}function dN(){return(0,L.jsx)(tl,{label:"Orders",height:240,minWidth:240,rows:[{title:"Poster",paper:"Cotton"},{title:"Menu",paper:"Card"}],columns:[{key:"title",header:"Job",cell:e=>e.title}],rowKey:e=>e.title,detail:e=>(0,L.jsxs)("p",{children:["Stock \xB7 ",e.paper]})})}function fN(){let[e,t]=(0,ze.useState)("");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(ci,{questions:[["Book","Poster"],["Pickup","Courier"]].map((n,a)=>({id:String(a),ask:a?"Delivery?":"Format?",options:n.map(l=>({value:l,label:l}))})),onDone:n=>t(Object.values(n).join(" \xB7 "))}),(0,L.jsx)("output",{children:e})]})}function mN(){let[e,t]=(0,ze.useState)([]);return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(ll,{from:"You",children:"Check stock for 100 posters."}),(0,L.jsx)(I,{onClick:()=>{let n=performance.now(),a=[120,80,50].reduce((l,o)=>l+o,0);t([{label:"Count sheets",start:0,ms:Math.max(1,Math.ceil(performance.now()-n)),id:"stock",detail:a+" sheets in stock"}])},children:"Check sample inventory"}),e.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Al,{label:"Tools",steps:e}),(0,L.jsx)(ll,{from:"Assistant",children:"There are enough sheets for 100 posters."})]})]})}function pN(){let[e,t]=(0,ze.useState)(0),n="Your proof is ready for review in the studio.".split(" ");return(0,ze.useEffect)(()=>{if(!e||e>=n.length)return;let a=setTimeout(()=>t(e+1),180);return()=>clearTimeout(a)},[e,n.length]),(0,L.jsxs)(Ve,{children:[(0,L.jsx)(I,{onClick:()=>t(1),children:"Stream sample"}),(0,L.jsx)(fa,{label:"Response",value:e,max:n.length}),(0,L.jsx)("output",{children:n.slice(0,e).join(" ")})]})}function hN(){let[e,t]=(0,ze.useState)(!1);return e?(0,L.jsx)(pa,{title:"Proof archived",after:(0,L.jsx)(I,{onClick:()=>t(!1),children:"Undo"})}):(0,L.jsx)(pa,{title:"Studio proof",after:(0,L.jsx)(I,{onClick:()=>t(!0),children:"Archive"})})}function gN(){let[e,t]=(0,ze.useState)("Cotton");return(0,L.jsxs)(fi,{label:"Paper choice",children:["Print 100 copies on"," ",(0,L.jsx)(ol,{label:"Stock",placeholder:"paper",options:["Cotton","Kraft","Card"].map(n=>({value:n,label:n})),value:e,onValueChange:t}),"."]})}function bN(){let[e,t]=(0,ze.useState)(new Set),[n,a]=(0,ze.useState)("");return(0,L.jsxs)(Ve,{children:[(0,L.jsx)(tl,{label:"Proofs",height:184,minWidth:220,selectable:!0,selected:e,onSelectedChange:t,rows:["Cover","Index","Back"],columns:[{key:"proof",header:"Proof",cell:l=>l}],rowKey:l=>l}),(0,L.jsx)(Vr,{open:e.size>0,children:(0,L.jsxs)(I,{onClick:()=>a(Array.from(e).join(", ")),children:["Preview ",e.size," proofs"]})}),(0,L.jsx)("output",{children:n})]})}_();var Ba=U(Re(),1);var ge=U(K(),1),Au={hue:["Accent hue",0,360,288],chroma:["Chroma %",0,130,100],size:["Type size",12,22,15],space:["Spacing unit",2,8,4],radius:["Card radius",8,44,30],contrast:["Surface tint %",0,18,4],depth:["Press depth %",0,16,6],reach:["Connection reach",1,96,42],stiffness:["Stiffness",100,800,420],damping:["Damping",10,65,34],speed:["Playback %",20,150,100]},p1=Object.fromEntries(Object.entries(Au).map(([e,t])=>[e,t[3]]));function vN({v:e,overlay:t,still:n,run:a}){let l=(0,Ba.useRef)(null),o=(0,Ba.useRef)(null);return(0,Ba.useEffect)(()=>{let i=e.speed/100,r=()=>{let c=248-150*Me(s.get(),0,1.1),u={x:20,y:46,w:66,h:66,r:e.radius,k:e.reach};l.current?.setAttribute("d",un([u,{...u,x:c}])),o.current?.setAttribute("x",String(c))},s=Ea(0,r,e.stiffness*i*i,e.damping*i);return r(),n?s.jump(1):s.to(1),()=>s.end()},[e,a,n]),(0,ge.jsxs)("svg",{viewBox:"0 0 336 158",width:"100%",role:"img","aria-label":"Two surfaces coming together",children:[(0,ge.jsx)("path",{ref:l,fill:"var(--sl-act)"}),(0,ge.jsxs)("g",{visibility:t?"visible":"hidden",fill:"none",stroke:"var(--sl-ink)",strokeDasharray:"4 3",children:[(0,ge.jsx)("rect",{x:"20",y:"46",width:"66",height:"66"}),(0,ge.jsx)("rect",{ref:o,y:"46",width:"66",height:"66"})]})]})}function h1({motion:e}){let[t,n]=(0,Ba.useState)(p1),[a,l]=(0,Ba.useState)(!0),[o,i]=(0,Ba.useState)(!1),[r,s]=(0,Ba.useState)(0),[c,u]=(0,Ba.useState)("Onest"),p=c==="Onest"?'"Onest Variable", system-ui, sans-serif':c==="Serif"?"Georgia, serif":"ui-monospace, monospace",f={"--sl-hue":String(t.hue),"--sl-chroma":String(t.chroma/100),"--sl-size":t.size+"px","--sl-font":p,"--sl-r-card":t.radius+"px","--sl-press-depth":String(1-t.depth/100),"--sl-act":`light-dark(oklch(0.51 ${(t.chroma*.00205).toFixed(4)} ${t.hue}), oklch(0.52 ${(t.chroma*.0019).toFixed(4)} ${t.hue}))`,"--sl-surface-default":`color-mix(in oklab, var(--sl-act) ${t.contrast}%, var(--sl-sheet))`,...Object.fromEntries([1,2,3,4,6].map(g=>["--sl-space-"+g,g*t.space+"px"]))},d=e?["stiffness","damping","reach","radius","depth","speed"]:["hue","chroma","size","space","radius","contrast","depth"];return(0,ge.jsxs)("div",{className:"page handbook",children:[(0,ge.jsx)("h1",{children:"Playground"}),(0,ge.jsxs)(et,{children:[(0,ge.jsx)("a",{href:"#playground",className:"chip","aria-current":e?void 0:"page",children:"Token studio"}),(0,ge.jsx)("a",{className:"chip",href:"#playground/motion","aria-current":e?"page":void 0,children:"Motion lab"})]}),(0,ge.jsxs)("section",{className:"bench",children:[(0,ge.jsx)("div",{className:"demo",style:{...f,fontFamily:p,fontSize:t.size},children:(0,ge.jsx)("div",{className:"specimen",children:e?(0,ge.jsxs)(Ve,{children:[(0,ge.jsx)(vN,{v:t,overlay:a,still:o,run:r}),(0,ge.jsxs)(et,{children:[(0,ge.jsx)(I,{tone:"act",onClick:()=>s(r+1),children:"Replay"}),(0,ge.jsx)(dn,{label:"Geometry",checked:a,onCheckedChange:l,on:"Geometry",off:"Geometry"}),(0,ge.jsx)(dn,{label:"Reduce motion",checked:o,onCheckedChange:i,on:"Reduced",off:"Reduce motion"})]}),(0,ge.jsx)("small",{children:"Playback respects your system motion preference."})]}):(0,ge.jsx)(_n,{padding:"xl",children:(0,ge.jsxs)(Ve,{gap:"lg",children:[(0,ge.jsx)("small",{children:"STUDIO / 03"}),(0,ge.jsx)("strong",{style:{fontSize:"1.65em"},children:"Proof settings"}),(0,ge.jsx)(qt,{label:"Project",children:(0,ge.jsx)(Ce,{defaultValue:"Spring catalogue"})}),(0,ge.jsx)(Ln,{label:"Stock",options:["Cotton","Card","Kraft"].map(g=>({label:g,value:g}))}),(0,ge.jsx)(cn,{defaultChecked:!0,children:"Email me a proof"}),(0,ge.jsx)(I,{tone:"act",onRun:async()=>"Saved",children:"Save settings"})]})})})}),(0,ge.jsxs)("div",{className:"knobs",children:[(0,ge.jsxs)(et,{children:[(0,ge.jsx)("strong",{children:e?"Motion":"Tokens"}),(0,ge.jsx)(I,{tone:"quiet",onClick:()=>{n(p1),u("Onest"),l(!0),i(!1)},children:"Reset"})]}),!e&&(0,ge.jsx)(kl,{label:"Typeface",value:c,onValueChange:u,options:["Onest","Serif","Mono"].map(g=>({label:g,value:g}))}),d.map(g=>(0,ge.jsxs)("label",{className:"tuner",children:[Au[g][0],(0,ge.jsx)("span",{"aria-hidden":"true",children:t[g]}),(0,ge.jsx)("input",{"aria-label":Au[g][0],type:"range",min:Au[g][1],max:Au[g][2],value:t[g],onChange:w=>n({...t,[g]:Number(w.target.value)})})]},g))]})]}),(0,ge.jsx)(st,{title:e?"Spring and geometry settings":"Theme CSS",code:e?`const speed = ${t.speed/100}
const spring = makeSpring(0, paint, ${t.stiffness} * speed ** 2, ${t.damping} * speed)
const geometry = { r: ${t.radius}, k: ${t.reach} }
// Call spring.end() on cleanup.`:`:root {
${Object.entries(f).map(([g,w])=>"  "+g+": "+w+";").join(`
`)}
}`})]})}var G=U(K(),1),Pd={components:"Components",foundations:"Foundations",primitives:"Primitives",patterns:"Patterns",playground:"Playground"},Yh=Object.keys(_d),yN=Object.keys(Ru),Ud=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2"),g1=e=>Da(Ud(e)),SN={Forms:["CreateAccount","Onboarding","InlineEditing","ConditionalFields","Autosave","Address"],"Application interfaces":["FilterBuilder","CommandCenter","BulkActions","Notifications","EditableTable","MasterDetail"],Interactions:["Conversation","ToolResponse","Streaming","UndoAction","ContextualEditing","SelectionActions"]};function CN({item:e}){let t=yN.find(n=>g1(n)===e);if(t){let n=Ru[t],a=wn.patterns[t];return(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("a",{className:"crumb",href:"#patterns",children:"\u2190 Patterns"}),(0,G.jsx)("h1",{children:Ud(t)}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)("div",{className:"specimen",children:(0,G.jsx)(n,{})})}),(0,G.jsx)(et,{children:[...new Set([...a.matchAll(/<(\w+)\b/g)].map(l=>l[1]))].map(l=>{let o=mn.find(i=>So(i)===l);return o?(0,G.jsx)("a",{className:"chip",href:Dl(o),children:o},l):Yh.includes(l)?(0,G.jsx)("a",{className:"chip",href:"#primitives/"+Da(l),children:l},l):null})}),(0,G.jsx)(st,{title:"Install pattern",code:"npx slat-ui add pattern-"+e}),(0,G.jsx)(st,{title:Ud(t),code:a})]})}return(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Patterns"}),(0,G.jsx)("p",{className:"soft",children:"Open a working example to install it or copy its source. Examples use local sample data."}),Object.entries(SN).map(([n,a])=>(0,G.jsxs)("section",{children:[(0,G.jsx)("h2",{children:n}),(0,G.jsx)("div",{className:"recipes",children:a.map(l=>{let o=Ru[l];return(0,G.jsxs)("article",{children:[(0,G.jsx)("h3",{children:(0,G.jsxs)("a",{href:"#patterns/"+g1(l),children:[Ud(l)," \u2197"]})}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)("div",{className:"specimen",children:(0,G.jsx)(o,{})})})]},l)})})]},n))]})}function xN(){let[e,t]=(0,Ou.useState)({});return(0,Ou.useEffect)(()=>{let n=document.documentElement,a=()=>{let o=getComputedStyle(n);t(Object.fromEntries(Array.from(o).filter(i=>i.startsWith("--sl-")).sort().map(i=>[i,o.getPropertyValue(i).trim()])))},l=new MutationObserver(a);return l.observe(n,{attributes:!0}),a(),()=>l.disconnect()},[]),(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Foundations"}),(0,G.jsxs)("p",{className:"soft",children:["Change appearance in the toolbar to see the active values."," ",(0,G.jsx)("a",{href:"#playground",children:"Customize tokens \u2197"})]}),(0,G.jsx)("div",{className:"swatches",children:["ground","sheet","raised","fill","body","act","ink","mute","focus","act-ink","on-act","hair","good","note","bad","bad-fill"].map(n=>(0,G.jsxs)("div",{children:[(0,G.jsx)("div",{style:{background:"var(--sl-"+n+")"}}),(0,G.jsx)("code",{children:n})]},n))}),(0,G.jsxs)("div",{className:"recipes",children:[(0,G.jsx)(_n,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Typography"}),(0,G.jsx)("strong",{style:{fontSize:"1.6em"},children:"Cotton rag, 300 gsm"}),(0,G.jsxs)("p",{children:["Body text \xB7 ",e["--sl-size"]]}),(0,G.jsxs)("small",{children:["Caption \xB7 ",e["--sl-small"]]})]})}),(0,G.jsx)(_n,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Geometry"}),["item","field","pop","card","panel"].map(n=>(0,G.jsxs)("div",{style:{background:"var(--sl-body)",color:"var(--sl-act-ink)",padding:"var(--sl-space-3)",borderRadius:"var(--sl-r-"+n+")"},children:[n," \xB7 ",e["--sl-r-"+n]]},n))]})}),(0,G.jsx)(_n,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Spacing"}),(0,G.jsxs)("p",{children:["Control height \xB7 ",e["--sl-h"]]}),(0,G.jsxs)("p",{children:["Horizontal padding \xB7 ",e["--sl-pad"]]}),[1,2,3,4,6].map(n=>(0,G.jsxs)(et,{children:[(0,G.jsx)("span",{style:{width:"var(--sl-space-"+n+")",height:16,background:"var(--sl-act)"}}),e["--sl-space-"+n]]},n))]})}),(0,G.jsx)(_n,{children:(0,G.jsxs)(Ve,{children:[(0,G.jsx)("h2",{children:"Interaction"}),(0,G.jsx)("p",{children:"Selected neighbors join. Panels grow from their triggers. Use text and native controls to preserve meaning without color. Tab through previews to inspect focus."}),(0,G.jsxs)(et,{children:[(0,G.jsx)(I,{tone:"act",children:"Primary"}),(0,G.jsx)(I,{disabled:!0,children:"Disabled"})]}),(0,G.jsx)(cn,{defaultChecked:!0,children:"Selected"}),(0,G.jsx)("a",{href:"#playground/motion",children:"Explore motion \u2197"})]})})]}),(0,G.jsx)("h2",{children:"CSS properties"}),(0,G.jsx)(st,{title:"Resolved root tokens",code:Object.entries(e).map(([n,a])=>n+": "+a+";").join(`
`)})]})}function b1({section:e,item:t,children:n}){let a=mn.find(o=>Da(o)===t),l=Yh.find(o=>Da(o)===t);return(0,Ou.useEffect)(()=>{let o=document.querySelector(".sections [aria-current]");return o&&(o.parentElement.scrollLeft=o.offsetLeft-o.parentElement.clientWidth/2+o.offsetWidth/2),document.title=(a??l??Pd[e])+" \xB7 Slat",()=>{let i=document.querySelector(".sections [aria-current]");i&&(i.parentElement.scrollLeft=i.offsetLeft-i.parentElement.clientWidth/2+i.offsetWidth/2),document.title="Slat component library"}},[e,t]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("nav",{"aria-label":"Library",className:"sections",children:Object.entries(Pd).map(([o,i])=>(0,G.jsx)("a",{href:"#"+o,"aria-current":e===o?"page":void 0,children:i},o))}),e==="foundations"?(0,G.jsx)(xN,{}):e==="playground"?(0,G.jsx)(h1,{motion:t==="motion"}):e==="patterns"?(0,G.jsx)(CN,{item:t}):e==="primitives"?l?(0,G.jsx)(Kh,{name:l}):(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Primitives"}),(0,G.jsx)("p",{className:"soft",children:"Compose new controls with the same layout, geometry and motion as Slat."}),(0,G.jsx)("div",{className:"recipes",children:Yh.map(o=>(0,G.jsxs)("article",{children:[(0,G.jsx)("h3",{children:(0,G.jsxs)("a",{href:"#primitives/"+Da(o),children:[o," \u2197"]})}),(0,G.jsx)("p",{className:"soft",style:{paddingInline:12},children:_d[o]}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)(c1,{name:o})})]},o))}),(0,G.jsx)(st,{title:"Install",code:"npx slat-ui add primitives"})]}):a?(0,G.jsx)(Kh,{name:a}):n]})}var m=U(K(),1),{Button:Ct,Select:xo,report:Tn}=ba,wo=e=>new Promise(t=>setTimeout(t,e)),Gd=e=>`\u20AC${e.toLocaleString("en")}`,pi=e=>new Date(e+"T00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),eg={Queued:"plain",Printing:"note",Shipped:"good"},v1=e=>{let t=Number(e.id.slice(2));return t>=2e4?-t:t},tg=e=>e.id,E1=[{id:"a",label:"Check files",start:0,ms:420,steps:[{id:"a1",label:"Fonts embedded",start:0,ms:90},{id:"a2",label:"Colors in range",start:90,ms:330}]},{id:"b",label:"Make plates",start:420,ms:1900},{id:"c",label:"Send to press 2",start:2320,ms:300,tone:"warn",detail:(0,m.jsx)("p",{children:"Press 2 was offline. Retried on press 1."})},{id:"d",label:"Send to press 1",start:2620,ms:540}],y1=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?void 0:e.includes("@")?"Finish the part after the @":"Add an @, like mara@example.com",ng={who:"",mail:"",copies:0,paper:"",extras:[],span:{from:"",to:""},how:"",street:"",people:[]};function ag({start:e=ng,onDone:t,onAddCustomer:n}){let[a,l]=(0,ae.useState)(e),o=i=>r=>l(s=>({...s,[i]:r}));return(0,m.jsxs)(Ol,{label:"New order",submit:"Place order",ready:"Everything is in place",onSubmit:async()=>(await wo(900),t(a,Co.find(i=>i.value===a.who)?.label??""),"Placed"),children:[(0,m.jsxs)(Su,{title:"Who is it for",children:[(0,m.jsx)(kt,{name:"who",label:"Customer",value:a.who,hint:n?(0,m.jsxs)(m.Fragment,{children:["Not listed?"," ",(0,m.jsx)("button",{type:"button",className:"sl-term",onClick:n,children:"Add a customer"})]}):void 0,children:(0,m.jsx)(go,{options:Co,value:a.who,onValueChange:o("who"),placeholder:"Search 10,000 names"})}),(0,m.jsx)(kt,{name:"mail",label:"Send the proof to",value:a.mail,check:y1,children:(0,m.jsx)(Ce,{type:"email",value:a.mail,onChange:i=>o("mail")(i.target.value),placeholder:"mara@example.com"})})]}),(0,m.jsxs)(Su,{title:"What to print",children:[(0,m.jsx)(kt,{group:!0,name:"paper",label:"Paper",value:a.paper,children:(0,m.jsx)(xo,{label:"Paper",options:$n("Newsprint","Cotton","Card","Tracing"),value:a.paper,onValueChange:o("paper")})}),(0,m.jsx)(kt,{group:!0,name:"copies",label:"Copies",value:a.copies||"",children:(0,m.jsx)(ka,{label:"Copies",min:0,max:500,step:10,value:a.copies,onValueChange:o("copies")})}),(0,m.jsx)(kt,{group:!0,wide:!0,optional:!0,name:"extras",label:"Finishing",value:a.extras,children:(0,m.jsx)(Ma,{label:"Finishing",options:$n("Fold","Trim","Laminate","Round corners","Perforate","Number"),value:a.extras,onValueChange:o("extras")})})]}),(0,m.jsxs)(Su,{title:"When and where",children:[(0,m.jsx)(kt,{group:!0,name:"span",label:"Exhibition dates",value:a.span.from,children:(0,m.jsx)(Rl,{fold:!0,label:"Exhibition dates",value:a.span,onValueChange:o("span"),min:"2027-01-01"})}),(0,m.jsx)(kt,{group:!0,name:"how",label:"Delivery",value:a.how,children:(0,m.jsx)(xo,{label:"Delivery",options:$n("Pick up","Courier"),value:a.how,onValueChange:o("how")})}),a.how==="Courier"&&(0,m.jsx)(kt,{wide:!0,name:"street",label:"Street and city",value:a.street,check:i=>i.trim().length<6?"Add the street and the city":void 0,children:(0,m.jsx)(Ce,{value:a.street,onChange:i=>o("street")(i.target.value),placeholder:"Rruga Myslym Shyri 12, Tirana"})}),(0,m.jsx)(kt,{wide:!0,group:!0,optional:!0,name:"people",label:"Also tell",value:a.people,check:i=>i.some(r=>!r.name||y1(r.mail))?"Each person needs a name and an email":void 0,children:(0,m.jsx)(Ch,{name:"Person",add:"Add a person",items:a.people,onItemsChange:o("people"),blank:()=>({name:"",mail:""}),children:(i,r,s)=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Ce,{clearable:!1,"aria-label":`Name, person ${s+1}`,placeholder:"Name",value:i.name,onChange:c=>r({...i,name:c.target.value})}),(0,m.jsx)(Ce,{clearable:!1,"aria-label":`Email, person ${s+1}`,type:"email",placeholder:"Email",value:i.mail,onChange:c=>r({...i,mail:c.target.value})})]})})})]})]})}function wN({open:e,onOpenChange:t,add:n}){let[a,l]=(0,ae.useState)(!1);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Rr,{open:e,onOpenChange:t,title:"New order",children:(0,m.jsx)("div",{className:"formwrap",children:(0,m.jsx)(ag,{onAddCustomer:()=>l(!0),onDone:(o,i)=>{n({customer:i,copies:o.copies,due:o.span.from,item:"Poster 500 by 700"}),t(!1)}})})}),(0,m.jsx)(Rr,{open:e&&a,onOpenChange:l,title:"Add a customer",children:(0,m.jsx)("div",{className:"formwrap",children:(0,m.jsx)(TN,{done:()=>l(!1)})})})]})}function TN({done:e}){let[t,n]=(0,ae.useState)(""),[a,l]=(0,ae.useState)(""),[o,i]=(0,ae.useState)("");return(0,m.jsxs)(Ol,{label:"New customer",submit:"Save draft",onSubmit:()=>{Tn(`${t} saved as a draft.`),e()},children:[(0,m.jsx)(kt,{name:"name",label:"Name",value:t,children:(0,m.jsx)(Ce,{"data-autofocus":!0,value:t,onChange:r=>n(r.target.value),placeholder:"Linden Press"})}),(0,m.jsx)(kt,{name:"city",label:"City",value:a,children:(0,m.jsx)(Ce,{value:a,onChange:r=>l(r.target.value),placeholder:"Tirana"})}),(0,m.jsx)(kt,{wide:!0,optional:!0,name:"note",label:"Notes",value:o,hint:"Your order is still open behind this. Drag this panel right to go back.",children:(0,m.jsx)(Ml,{value:o,onChange:r=>i(r.target.value)})})]})}var $n=(...e)=>e.map(t=>({value:t,label:t}));function S1(e){let t=(0,ae.useMemo)(()=>matchMedia(e),[e]),[n,a]=(0,ae.useState)(t.matches);return(0,ae.useEffect)(()=>{let l=()=>a(t.matches);return t.addEventListener("change",l),()=>t.removeEventListener("change",l)},[t]),n}function EN({go:e,density:t}){let[n,a]=(0,ae.useState)(Vd),[l,o]=(0,ae.useState)("All"),[i,r]=(0,ae.useState)(""),[s,c]=(0,ae.useState)(new Set),[u,p]=(0,ae.useState)(null),f=S1("(max-width: 640px)"),d=S1("(pointer: coarse)"),g=(0,ae.useRef)(2e4),w=(0,ae.useRef)(null);ru("k",()=>{!u&&!document.querySelector("dialog[open]")&&w.current?.showModal()});let E=v=>{o(v),c(new Set)},h=[{label:"New order",icon:(0,m.jsx)($o,{}),run:()=>p("new")},{label:"Press load",icon:(0,m.jsx)(Td,{}),run:()=>p("load")},{label:"Job log",icon:(0,m.jsx)(Ed,{}),run:()=>p("log")},...["All","Queued","Printing","Shipped"].map(v=>({label:v+" orders",icon:(0,m.jsx)(pr,{}),run:()=>E(v)}))],b=Co.find(v=>v.value===i)?.label,S=(0,ae.useMemo)(()=>n.filter(v=>(l==="All"||v.status===l)&&(!b||v.customer===b)),[n,l,b]),y=(0,ae.useMemo)(()=>{let v={};for(let C of n)v[C.status]=(v[C.status]??0)+1;return v},[n]),x=v=>(v==="All"?n.length:y[v]??0).toLocaleString("en"),R=v=>{let C=n.filter(T=>v.has(T.id));a(n.filter(T=>!v.has(T.id))),c(new Set),Tn(`${v.size.toLocaleString()} ${v.size===1?"order":"orders"} removed.`,{undo:()=>a(T=>{let O=new Set(T.map(B=>B.id));return[...T,...C.filter(B=>!O.has(B.id))].sort((B,D)=>v1(B)-v1(D))})})},N=(v,C)=>{a(T=>T.map(O=>O.id===v?{...O,status:C}:O)),Tn(`${v} is now ${C.toLowerCase()}.`)},M=(0,ae.useMemo)(()=>[{key:"id",header:"Order",width:"100px",sort:v=>v.id,cell:v=>(0,m.jsx)("b",{className:"strong",children:v.id})},{key:"customer",header:"Customer",width:"minmax(140px, 1fr)",sort:v=>v.customer,cell:v=>v.customer},{key:"item",header:"Item",width:"minmax(156px, 1.1fr)",sort:v=>v.item,cell:v=>(0,m.jsx)("span",{className:"soft",children:v.item})},{key:"status",header:"Status",width:"120px",sort:v=>v.status,cell:v=>(0,m.jsx)(nn,{tone:eg[v.status],children:v.status})},{key:"due",header:"Due",width:"88px",sort:v=>v.due,cell:v=>(0,m.jsx)("span",{className:"soft",children:pi(v.due)})},{key:"copies",header:"Copies",width:"84px",num:!0,sort:v=>v.copies,cell:v=>v.copies},{key:"total",header:"Total",width:"108px",num:!0,sort:v=>v.total,cell:v=>Gd(v.total)}],[]);return(0,m.jsxs)(vo,{title:"Orders",children:[(0,m.jsxs)("div",{className:"page orders",children:[(0,m.jsxs)("div",{className:"top",children:[(0,m.jsxs)("div",{children:[(0,m.jsxs)("div",{className:"studio",children:[(0,m.jsx)(js,{}),"Press room"]}),(0,m.jsx)("h1",{children:"Orders"}),(0,m.jsx)("p",{className:"soft",role:"status",children:S.length===n.length?`${n.length.toLocaleString()} orders`:`${S.length.toLocaleString()} of ${n.length.toLocaleString()} orders`})]}),(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(el,{label:"Find an action",icon:(0,m.jsx)(Fs,{}),onClick:()=>w.current?.showModal()}),(0,m.jsxs)("dialog",{className:"quick","aria-label":"Order commands",ref:w,onClick:v=>{v.target===v.currentTarget&&w.current?.close()},children:[(0,m.jsx)(bo,{label:"Order commands",placeholder:"Find an action or filter",rows:6,items:h.map(v=>({icon:v.icon,value:v.label,label:v.label,onSelect:()=>{w.current?.close(),v.run()}}))}),(0,m.jsx)(Ct,{tone:"quiet",onClick:()=>w.current?.close(),children:"Close"})]}),(0,m.jsx)(Ct,{className:"lesser",icon:(0,m.jsx)(Td,{}),onClick:()=>p(u==="load"?null:"load"),children:"Press load"}),(0,m.jsx)(Ct,{className:"lesser",icon:(0,m.jsx)(Ed,{}),onClick:()=>p(u==="log"?null:"log"),children:"Job log"}),(0,m.jsx)(Ct,{tone:"act",icon:(0,m.jsx)($o,{}),onClick:()=>p("new"),children:"New order"})]})]}),(0,m.jsxs)("div",{className:"filters",children:[(0,m.jsx)("fieldset",{className:"queue","aria-label":"Order status",children:["All","Queued","Printing","Shipped"].map(v=>(0,m.jsxs)("label",{children:[(0,m.jsx)("input",{type:"radio",name:"order-status",value:v,checked:l===v,onChange:()=>E(v)}),(0,m.jsx)("span",{children:v}),(0,m.jsx)("b",{children:x(v)}),(0,m.jsx)("i",{style:{width:v==="All"?"100%":(y[v]??0)/Math.max(1,n.length)*100+"%"}})]},v))}),(0,m.jsx)("div",{className:"who",children:(0,m.jsx)(go,{label:"Customer",options:Co,value:i,onValueChange:v=>{r(v),c(new Set)},placeholder:"All customers"})}),i&&(0,m.jsx)(el,{tone:"quiet",icon:(0,m.jsx)(Cn,{size:16}),label:"Clear customer",onClick:()=>{r(""),c(new Set)}})]}),(0,m.jsx)(Vn,{open:s.size>0,className:"bulkfold",children:(0,m.jsxs)("div",{className:"bulk",children:[(0,m.jsxs)("strong",{children:[s.size.toLocaleString()," selected"]}),(0,m.jsx)(Ct,{icon:(0,m.jsx)(fo,{}),onRun:async()=>(await wo(1100),"Labels sent"),children:"Print labels"}),(0,m.jsx)(Md,{icon:(0,m.jsx)(hr,{}),label:"Remove",question:`Remove ${s.size.toLocaleString()} ${s.size===1?"order":"orders"}?`,confirm:"Remove",onConfirm:()=>R(s)},n.length),(0,m.jsx)(Ct,{tone:"quiet",onClick:()=>c(new Set),children:"Deselect"})]})}),(0,m.jsx)("div",{className:"tablebox",children:(0,m.jsx)(tl,{label:"Orders",rows:S,columns:M,rowKey:tg,selectable:!0,selected:s,onSelectedChange:c,height:"100%",compact:M1,minWidth:912,rowHeight:t==="spacious"?60:t==="compact"&&!d?40:52,detailHeight:f?178:112,empty:(0,m.jsx)(Aa,{title:"No orders match",children:(0,m.jsx)("p",{children:"Try another status, or clear the customer."})}),detail:v=>(0,m.jsxs)("div",{className:"detail",children:[(0,m.jsxs)("p",{className:"soft",children:[v.copies," copies for ",v.customer,", due ",pi(v.due),"."]}),(0,m.jsxs)("div",{children:[(0,m.jsx)(El,{label:"Move to",items:["Queued","Printing","Shipped"].map(C=>({label:C,disabled:C===v.status,onSelect:()=>N(v.id,C)}))}),(0,m.jsx)(Ct,{icon:(0,m.jsx)(wd,{}),onRun:async()=>{if(await wo(1e3),v.copies%3===0)throw new Error("Press 2 is offline");return"Proof sent"},children:"Send proof"}),(0,m.jsx)(Md,{icon:(0,m.jsx)(hr,{}),label:"Remove",question:"Remove this order?",confirm:"Remove",onConfirm:()=>R(new Set([v.id]))})]})]})})})]}),(0,m.jsx)(wN,{open:u==="new",onOpenChange:v=>p(v?"new":null),add:v=>{let C=`P-${g.current++}`;a([{...v,id:C,status:"Queued",total:v.copies*3},...n]),o("All"),r(""),Tn(`${C} placed for ${v.customer}.`,{undo:()=>a(T=>T.filter(O=>O.id!==C))})}}),(0,m.jsx)(au,{open:u==="load",onOpenChange:()=>p(null),title:"Press load",children:(0,m.jsxs)("div",{className:"stack wide",children:[(0,m.jsx)(ui,{title:"Sheets per day",data:Ld,format:v=>`${v} sheets`}),(0,m.jsx)(fa,{label:"Press 1, blue plate",value:64}),(0,m.jsx)(fa,{label:"Press 2, connecting"}),(0,m.jsx)("p",{className:"soft",children:"The table beside this still works. Try selecting rows."}),(0,m.jsx)(Ct,{onClick:()=>e("components"),children:"See all components"})]})}),(0,m.jsx)(lu,{open:u==="log",onOpenChange:()=>p(null),title:"Job log for P-10004",children:(0,m.jsx)(Al,{label:"Job log",steps:E1})})]})}var Qh=({kind:e})=>{let[t,n]=(0,ae.useState)(!1),[a,l]=(0,ae.useState)("Cotton"),[o,i]=(0,ae.useState)("14:30"),[r,s]=(0,ae.useState)(!1),c=ba[e],u=e==="Sheet"?"Paper stock":e==="Drawer"?"Pickup time":"Review proof";return(0,m.jsx)("div",{className:"mini proof-stage",children:(0,m.jsxs)(vo,{title:"Proof",children:[(0,m.jsxs)("div",{className:"minipage",children:[(0,m.jsxs)("div",{className:"proof-art","aria-hidden":!0,children:[(0,m.jsx)("i",{}),(0,m.jsx)("i",{}),(0,m.jsx)("i",{})]}),(0,m.jsxs)("div",{className:"proof-row",children:[(0,m.jsxs)("div",{children:[(0,m.jsx)("strong",{children:"Studio poster"}),(0,m.jsx)("small",{children:e==="Sheet"?a:e==="Drawer"?o:r?"Approved":"Proof 03"})]}),(0,m.jsxs)(Ct,{onClick:()=>n(!0),children:["Open ",e.toLowerCase()]})]})]}),(0,m.jsx)(c,{open:t,onOpenChange:n,title:u,children:e==="Sheet"?(0,m.jsx)(ni,{label:"Paper stock",options:[{label:"Cotton",hint:"300 gsm",value:"Cotton"},{label:"Tracing",hint:"90 gsm",value:"Tracing"},{label:"Card",hint:"250 gsm",value:"Card"}],value:a,onValueChange:l}):e==="Drawer"?(0,m.jsx)(ii,{label:"Pickup time",value:o,onValueChange:i}):(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)("p",{className:"soft",children:"Studio poster \xB7 100 copies on cotton rag"}),(0,m.jsx)(Ct,{tone:"act",icon:(0,m.jsx)(en,{}),onClick:()=>{s(!r),n(!1)},children:r?"Reopen proof":"Approve proof"})]})})]})})},NN=()=>{let[e,t]=(0,ae.useState)(["Proof is ready.","The red looks heavy.","I can cut it by a tenth."]),[n,a]=(0,ae.useState)(0);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("div",{className:"mini",children:(0,m.jsx)(yu,{label:"Chat",count:e.length,children:e.map((l,o)=>(0,m.jsx)(ll,{from:o%2?"Mara Hoti":"Press Room",side:o%2?"end":"start",children:l},o))})}),(0,m.jsx)(Ct,{onClick:()=>{t([...e,["Sounds good.","Sending it now.","Thank you."][n%3]]),a(n+1)},children:"Add a message"})]})},Pr=[{label:"Copy",icon:(0,m.jsx)(Xs,{size:16}),onSelect:()=>Tn("Copied the order.")},{label:"Move",icon:(0,m.jsx)(wd,{size:16}),onSelect:()=>Tn("Moved.")},{label:"Remove",icon:(0,m.jsx)(hr,{size:16}),tone:"danger",onSelect:()=>Tn("Removed.",{undo(){}})}],MN={"Proof Compare":()=>(0,m.jsx)(Eu,{}),"Revision Field":()=>(0,m.jsx)(Nu,{}),Allocation:()=>(0,m.jsx)(Mu,{}),Accordion:()=>(0,m.jsx)(yr,{defaultValue:["a"],items:[{value:"a",label:"Delivery",content:"Bike courier, Thursday."},{value:"b",label:"Returns",content:"Send it back within 14 days."}]}),Alert:()=>(0,m.jsx)(yo,{title:"Press 2 is offline",tone:"warn",children:"Jobs are going to press 1."}),Picker:()=>(0,m.jsx)(kl,{label:"Paper",defaultValue:"Cotton",options:[["Newsprint","45 gsm"],["Cotton","300 gsm"],["Card","250 gsm"],["Tracing","90 gsm"],["Kraft","120 gsm"]].map(([e,t])=>({value:e,label:e,hint:t}))}),Sentence:()=>(0,m.jsx)(N1,{}),Tape:()=>(0,m.jsx)(kr,{label:"Copies",min:1,max:120,defaultValue:40}),"Alert Dialog":()=>(0,m.jsx)(Ws,{icon:(0,m.jsx)(hr,{}),label:"Delete 3 proofs",question:"Delete 3 proofs?",description:"These files will leave your review queue. You can undo this action.",confirm:"Delete",done:"3 proofs deleted",onConfirm:()=>wo(500),onUndo:()=>{}}),"Aspect Ratio":()=>(0,m.jsx)(mu,{ratio:16/7,style:{background:"var(--sl-tint)",color:"var(--sl-act-ink)",borderRadius:18,display:"grid",placeItems:"center"},children:"16 by 7"}),Attachment:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(Hr,{name:"poster-final.pdf",size:"4.2 MB",onRemove:()=>Tn("File removed.")}),(0,m.jsx)(Hr,{name:"cover.png",progress:62})]}),Avatar:()=>(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(Zn,{name:"Mara Hoti"}),(0,m.jsx)(Zn,{name:"Press Room"}),(0,m.jsx)(Zn,{name:"Ilir Dema"})]}),Badge:()=>(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(nn,{children:"Queued"}),(0,m.jsx)(nn,{tone:"note",children:"Printing"}),(0,m.jsx)(nn,{tone:"good",children:"Shipped"}),(0,m.jsx)(nn,{tone:"warn",children:"Late"})]}),Breadcrumb:()=>(0,m.jsx)(cu,{items:[{label:"Shop",href:"#orders"},{label:"Orders",href:"#orders"},{label:"P-10004"}]}),Bubble:()=>(0,m.jsx)(zr,{children:"The red looks heavy."}),Button:()=>(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(Ct,{tone:"act",onRun:async()=>(await wo(900),"Saved"),children:"Save"}),(0,m.jsx)(Ct,{onRun:async()=>{throw await wo(700),new Error("No connection")},children:"Fail"}),(0,m.jsx)(el,{icon:(0,m.jsx)($o,{}),label:"Add page",reveal:!0})]}),"Button Group":()=>(0,m.jsxs)($s,{label:"Align",children:[(0,m.jsx)(Ct,{children:"Left"}),(0,m.jsx)(Ct,{children:"Center"}),(0,m.jsx)(Ct,{children:"Right"})]}),Calendar:()=>(0,m.jsx)(oi,{defaultValue:"2027-01-14"}),Card:()=>(0,m.jsxs)(ri,{title:"Cotton rag",style:{background:"var(--sl-sheet)"},children:[(0,m.jsxs)("div",{className:"stocks","aria-hidden":!0,children:[(0,m.jsx)("i",{}),(0,m.jsx)("i",{}),(0,m.jsx)("i",{})]}),(0,m.jsxs)("div",{className:"spec",children:[(0,m.jsx)("span",{children:"Soft, uncoated"}),(0,m.jsx)(nn,{children:"300 gsm"})]})]}),Carousel:()=>(0,m.jsx)(su,{label:"Papers",itemWidth:180,children:["Newsprint","Cotton rag","Card","Tracing"].map(e=>(0,m.jsx)(ri,{title:e,children:(0,m.jsx)("span",{className:"soft",children:"Sample sheet"})},e))}),Chart:()=>(0,m.jsx)(ui,{title:"Sheets per day",data:Ld,height:110}),Checkbox:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(cn,{defaultChecked:!0,hint:"One PDF by email",children:"Send a proof"}),(0,m.jsx)(cn,{indeterminate:!0,children:"Some rows"})]}),"Code Block":()=>(0,m.jsx)(st,{title:"Terminal",code:"npx slat-ui add select"}),Collapsible:()=>(0,m.jsx)(vr,{label:"Shipping notes",children:"Leave it with the front desk."}),Combobox:()=>(0,m.jsx)(go,{label:"Customer",options:Co,defaultValue:"c42",rows:4}),Command:()=>(0,m.jsx)(bo,{label:"Commands",rows:4,placeholder:"Find an action or page",items:[{label:"Open orders",value:"orders",hint:"Page",icon:(0,m.jsx)(pr,{}),onSelect:()=>{location.hash="orders"}},{label:"Install Slat",value:"install",hint:"Page",icon:(0,m.jsx)(oh,{}),onSelect:()=>{location.hash="install"}},...Pr.map(e=>({...e,value:e.label,hint:"Proof"}))]}),"Context Menu":()=>(0,m.jsx)(tu,{label:"Proof actions",items:Pr,children:(0,m.jsxs)("div",{tabIndex:0,className:"target",role:"group","aria-label":"Proof 3, right-click for actions",children:[(0,m.jsx)(Na,{size:24}),(0,m.jsxs)("span",{children:["Proof 03.pdf",(0,m.jsx)("small",{children:"Right-click or tap the menu"})]}),(0,m.jsx)(el,{icon:(0,m.jsx)(uh,{}),label:"Proof menu",onClick:e=>e.currentTarget.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0}))})]})}),"Data Table":()=>(0,m.jsx)(tl,{label:"Recent orders",rows:AN,rowKey:tg,height:"calc(42px + 3 * var(--sl-table-row,48px))",minWidth:232,columns:ON,detail:e=>(0,m.jsxs)("p",{children:[e.copies," copies, due ",pi(e.due)]}),detailHeight:48}),"Time Input":()=>(0,m.jsx)(ii,{label:"Pickup time",defaultValue:"14:30"}),"Date Picker":()=>(0,m.jsx)(Or,{label:"Due",defaultValue:"2027-01-14"}),Dialog:()=>(0,m.jsx)(Qh,{kind:"Dialog"}),Sheet:()=>(0,m.jsx)(Qh,{kind:"Sheet"}),Drawer:()=>(0,m.jsx)(Qh,{kind:"Drawer"}),Direction:()=>(0,m.jsx)(bu,{dir:"rtl",children:(0,m.jsx)(xo,{label:"\u062D\u062C\u0645",options:$n("\u0635\u063A\u064A\u0631","\u0645\u062A\u0648\u0633\u0637","\u0643\u0628\u064A\u0631")})}),"Dropdown Menu":()=>(0,m.jsx)(El,{label:"Actions",items:Pr}),Empty:()=>(0,m.jsx)(Aa,{title:"No proofs yet",children:(0,m.jsx)("p",{children:"Upload a PDF to make the first one."})}),Field:()=>(0,m.jsx)(qt,{label:"Name",hint:"As it appears on the label",children:(0,m.jsx)(Ce,{defaultValue:"Linden Press",maxLength:30})}),"Hover Card":()=>(0,m.jsx)(Ys,{before:"Checked by ",label:"Mara Hoti",children:(0,m.jsx)(pa,{before:(0,m.jsx)(Zn,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),Input:()=>(0,m.jsxs)("div",{className:"stack pairs",children:[(0,m.jsx)(qt,{label:"Email",error:"Add an @, like mara@example.com",children:(0,m.jsx)(Ce,{defaultValue:"mara.example.com"})}),(0,m.jsx)(qt,{label:"Password",children:(0,m.jsx)(Ce,{type:"password",defaultValue:"linden-press",autoComplete:"off"})})]}),"Input Group":()=>(0,m.jsx)(xr,{"aria-label":"Price",defaultValue:"340",after:(0,m.jsx)("span",{children:"euro"})}),"Input OTP":()=>(0,m.jsx)(wr,{"aria-label":"Code",defaultValue:"402"}),Item:()=>(0,m.jsx)(pa,{before:(0,m.jsx)(Zn,{name:"Press Room"}),title:"Press Room",hint:"4 jobs waiting",after:(0,m.jsx)(Ct,{children:"Open"})}),Kbd:()=>(0,m.jsxs)("p",{children:[(0,m.jsx)(Dr,{children:"Ctrl"})," ",(0,m.jsx)(Dr,{children:"K"})," opens search"]}),Label:()=>(0,m.jsxs)("div",{className:"stack tightly",children:[(0,m.jsx)(nu,{htmlFor:"lbl",children:"Copies"}),(0,m.jsx)(Ce,{id:"lbl",defaultValue:"40"})]}),Marker:()=>(0,m.jsx)(vu,{children:"Mara joined"}),Menubar:()=>(0,m.jsx)(eu,{label:"File",menus:[{label:"File",items:Pr.slice(0,2)},{label:"Edit",items:Pr}]}),Message:()=>(0,m.jsx)(ll,{from:"Mara Hoti",time:"14:02",children:"The red looks heavy."}),"Message Scroller":()=>(0,m.jsx)(NN,{}),"Native Select":()=>(0,m.jsx)(Mr,{"aria-label":"City",options:$n("Tirana","Durres","Vlore")}),"Navigation Menu":()=>(0,m.jsx)(uu,{label:"Site",items:[{label:"Home",href:"#components",current:!0},{label:"Papers",links:[{label:"Cotton rag",href:"#components",hint:"300 gsm"},{label:"Card",href:"#components",hint:"250 gsm"}]},{label:"Help",href:"#install"}]}),Pagination:()=>(0,m.jsx)(Ar,{pages:9}),Popover:()=>(0,m.jsx)(ti,{before:"Paper is ",label:"300 gsm",children:(0,m.jsx)("p",{children:"That is about as thick as a postcard."})}),Progress:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(fa,{label:"Blue plate",value:64}),(0,m.jsx)(fa,{label:"Connecting"})]}),Questionnaire:()=>(0,m.jsx)(ci,{onDone:()=>Tn("Answers saved."),defaultValue:{a:"Poster"},questions:[{id:"a",ask:"What are you printing?",options:$n("Poster","Book","Card")},{id:"b",ask:"How soon?",options:$n("This week","Next week","No rush")}]}),"Radio Group":()=>(0,m.jsx)(ni,{label:"Speed",defaultValue:"n",options:[{value:"n",label:"Normal",hint:"5 days"},{value:"f",label:"Fast",hint:"2 days, costs 20 euro more"}]}),Resizable:()=>(0,m.jsx)("div",{className:"mini",children:(0,m.jsx)(iu,{label:"Panes",start:(0,m.jsx)("div",{className:"pane",children:"Files"}),end:(0,m.jsx)("div",{className:"pane",children:"Preview"})})}),"Scroll Area":()=>(0,m.jsx)(gu,{label:"Notes",className:"sl-sheet passes",children:Array.from({length:9},(e,t)=>(0,m.jsxs)("p",{children:["Pass ",t+1," checked"]},t))}),Select:()=>(0,m.jsx)(xo,{label:"Size",options:$n("Small","Medium","Large"),defaultValue:"Medium"}),Separator:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)("span",{children:"Above"}),(0,m.jsx)(pu,{}),(0,m.jsx)("span",{children:"Below"})]}),Sidebar:()=>(0,m.jsx)("div",{className:"mini",children:(0,m.jsx)(ou,{label:"Example",defaultFolded:!1,groups:[{items:[{label:"Orders",href:"#orders"},{label:"Components",href:"#components",current:!0}]}]})}),Skeleton:()=>(0,m.jsxs)("div",{className:"stack",children:[(0,m.jsx)(si,{width:"60%"}),(0,m.jsx)(si,{}),(0,m.jsx)(si,{width:"80%"})]}),Slider:()=>(0,m.jsx)(ka,{label:"Copies",min:0,max:500,step:10,defaultValue:180}),Spinner:()=>(0,m.jsx)(hu,{}),Switch:()=>(0,m.jsx)(dn,{label:"Finish",off:"Matte finish",on:"Gloss finish"}),Table:()=>(0,m.jsxs)(li,{"aria-label":"Papers",children:[(0,m.jsx)("thead",{children:(0,m.jsxs)("tr",{children:[(0,m.jsx)("th",{children:"Paper"}),(0,m.jsx)("th",{"data-num":!0,children:"Weight"})]})}),(0,m.jsxs)("tbody",{children:[(0,m.jsxs)("tr",{children:[(0,m.jsx)("td",{children:"Cotton rag"}),(0,m.jsx)("td",{"data-num":!0,children:"300 gsm"})]}),(0,m.jsxs)("tr",{children:[(0,m.jsx)("td",{children:"Card"}),(0,m.jsx)("td",{"data-num":!0,children:"250 gsm"})]})]})]}),Tabs:()=>(0,m.jsx)(ai,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,m.jsx)("p",{children:"Second pass, three inks."})},{value:"d",label:"Delivery",content:(0,m.jsx)("p",{children:"Thursday morning."})},{value:"i",label:"Invoice",content:(0,m.jsx)("p",{children:"\u20AC340, due in 14 days."})}]}),Textarea:()=>(0,m.jsx)(qt,{label:"Notes",children:(0,m.jsx)(Ml,{defaultValue:"Keep the red light."})}),Toast:()=>(0,m.jsxs)(et,{children:[(0,m.jsx)(Ct,{onClick:()=>Tn("Proof 4 moved to the archive.",{undo(){}}),children:"With undo"}),(0,m.jsx)(Ct,{onClick:()=>{yh(wo(1800),{busy:"Sending 3 proofs\u2026",done:"3 proofs sent."}).catch(()=>{})},children:"With work"}),(0,m.jsx)(Ct,{onClick:()=>Tn("Press 2 is offline.",{tone:"warn",detail:"Jobs are going to press 1.",action:{label:"See orders",run:()=>location.hash="orders"}}),children:"With a problem"})]}),Toggle:()=>(0,m.jsx)(po,{defaultPressed:!0,children:"Show grid"}),Foresight:()=>(0,m.jsx)(qh,{}),Estimate:()=>(0,m.jsx)(Xh,{}),Tradeoff:()=>(0,m.jsx)(Ih,{}),Gist:()=>(0,m.jsx)(jh,{}),Rewind:()=>(0,m.jsx)(Jh,{}),Arrange:()=>(0,m.jsx)(Uh,{}),Board:()=>(0,m.jsx)(Ph,{}),Tree:()=>(0,m.jsx)(Gh,{}),Form:()=>(0,m.jsx)(ag,{start:{...ng,who:"c42",mail:"mara@example.com",paper:"Cotton",copies:180},onDone:(e,t)=>Tn(`Order placed for ${t}.`)}),"Multi Select":()=>(0,m.jsx)(Ma,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:$n("Fold","Trim","Laminate","Round corners","Perforate","Number","Punch holes","Wrap")}),"Multi Combobox":()=>(0,m.jsx)(Nr,{label:"Customers",options:Co,defaultValue:["c42","c7","c301"],rows:4}),"Date Range":()=>(0,m.jsx)(Rl,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}}),"Toggle Group":()=>(0,m.jsx)(Er,{label:"Inks",options:$n("Blue","Red"),defaultValue:["Blue"]}),Tooltip:()=>(0,m.jsxs)("p",{children:["Weighs ",(0,m.jsx)(Ks,{text:"Grams per square metre",children:"300 gsm"}),", point at it"]}),Trace:()=>(0,m.jsx)(Al,{label:"Job",steps:E1}),Typography:()=>(0,m.jsxs)(Br,{children:[(0,m.jsx)("h3",{children:"Keep the red light"}),(0,m.jsxs)("p",{children:["Heavy ink dries slowly. ",(0,m.jsx)("a",{href:"#install",children:"Read more"})]})]})},C1=({size:e=28})=>(0,m.jsx)("svg",{width:e,height:e,viewBox:"0 0 28 28","aria-hidden":"true",children:(0,m.jsx)("path",{fill:"currentColor",d:un([{x:1,y:3.5,w:18,h:10,r:5,k:7},{x:9,y:14.5,w:18,h:10,r:5,k:7}])})});function N1({big:e}){let[t,n]=(0,ae.useState)(0),[a,l]=(0,ae.useState)(""),[o,i]=(0,ae.useState)([]),[r,s]=(0,ae.useState)({from:"",to:""}),c=t>0&&a&&o.length>0&&r.from;return(0,m.jsxs)("div",{className:"order",children:[(0,m.jsxs)(fi,{label:"Print order, as a sentence",children:["Print",(0,m.jsx)(ol,{label:"Copies",placeholder:"how many",value:t?String(t):"",onValueChange:()=>{},children:(0,m.jsx)("div",{className:"blankpad",children:(0,m.jsx)(ka,{label:"Copies",min:0,max:500,step:10,value:t,onValueChange:n})})}),"posters on",(0,m.jsx)(ol,{label:"Paper",placeholder:"which paper",value:a,onValueChange:l,options:[["cotton","300 gsm"],["newsprint","45 gsm"],["card","250 gsm"],["tracing paper","90 gsm"]].map(([u,p])=>({value:u,label:u,hint:p}))}),"then",(0,m.jsx)(ol,{label:"Finishing",placeholder:"finish them",value:o,onValueChange:i,options:$n("fold","trim","laminate","perforate")}),"and deliver",(0,m.jsx)(ol,{label:"Delivery",placeholder:"on which days",value:r.from?r.from+r.to:"",say:()=>r.from===r.to?pi(r.from):`${pi(r.from)} to ${pi(r.to)}`,onValueChange:()=>{},children:(0,m.jsx)("div",{className:"blankpad",children:(0,m.jsx)(Rl,{value:r,onValueChange:s,min:"2027-01-01"})})})]}),(0,m.jsxs)("div",{className:"order-end",children:[(0,m.jsx)(Ct,{tone:"act",disabled:!c,onRun:async()=>(await wo(900),Tn("Your poster order was placed."),"Order placed"),children:"Place order"}),(0,m.jsx)("span",{children:c?"Reads right? Send it.":e?"Press the gray words to fill them in.":""})]})]})}function kN({go:e}){return(0,m.jsxs)("div",{className:"home",children:[(0,m.jsx)(m1,{children:(0,m.jsx)(N1,{big:!0})}),(0,m.jsx)("section",{className:"band",children:(0,m.jsxs)("div",{className:"in rules",children:[(0,m.jsxs)("article",{className:"r1",children:[(0,m.jsx)("h2",{children:"Selections take color"}),(0,m.jsx)("p",{children:"Select a finish, then drag across the others to add them."}),(0,m.jsxs)("div",{children:[(0,m.jsx)(Ma,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:$n("Fold","Trim","Laminate","Round corners","Perforate","Number")}),(0,m.jsx)(ka,{label:"Copies",max:500,step:10,defaultValue:220}),(0,m.jsx)(dn,{label:"Send a proof",off:"Send a proof first",on:"Send a proof first",defaultChecked:!0})]})]}),(0,m.jsxs)("article",{className:"r2",children:[(0,m.jsx)("h2",{children:"Neighbors join"}),(0,m.jsx)("p",{children:"Pick a start and end date to join the days in between."}),(0,m.jsx)("div",{children:(0,m.jsx)(Rl,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}})})]}),(0,m.jsxs)("article",{className:"r3",children:[(0,m.jsx)("h2",{children:"What opens stays attached"}),(0,m.jsx)("p",{children:"Menus and lists grow out of the thing you pressed, as one shape. You never lose track of where something came from."}),(0,m.jsxs)("div",{className:"sl-group",children:[(0,m.jsx)(El,{label:"Actions",icon:(0,m.jsx)(fo,{}),items:Pr}),(0,m.jsx)(ti,{before:"Checked by ",label:"Mara Hoti",children:(0,m.jsx)(pa,{before:(0,m.jsx)(Zn,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),(0,m.jsx)("div",{className:"w200",children:(0,m.jsx)(kl,{label:"Paper",placeholder:"Choose a paper",options:$n("Newsprint","Cotton","Card","Tracing","Kraft")})})]})]})]})}),(0,m.jsx)("section",{className:"band tintband",children:(0,m.jsxs)("div",{className:"in formshow",children:[(0,m.jsxs)("div",{className:"say",children:[(0,m.jsx)("h2",{children:"Forms people finish"}),(0,m.jsx)("p",{children:"Every good answer joins the one before it. What\u2019s left stays gray, and a mistake stands apart in red with the fix in plain words."}),(0,m.jsxs)("ul",{children:[(0,m.jsx)("li",{children:"Errors wait until someone leaves the field"}),(0,m.jsx)("li",{children:"The footer names what\u2019s missing and takes you there"}),(0,m.jsx)("li",{children:"Fields can appear when they\u2019re needed: choose Courier"})]})]}),(0,m.jsx)(ag,{start:{...ng,who:"c42",mail:"mara@example.com",paper:"Cotton"},onDone:(t,n)=>Tn(`Order placed for ${n}.`)})]})}),(0,m.jsx)("section",{className:"band",children:(0,m.jsxs)("div",{className:"in",children:[(0,m.jsx)("h2",{children:"Explore 10,000 orders"}),(0,m.jsx)("a",{className:"orders-link",href:"#orders",children:"Open the example app \u2197"}),(0,m.jsx)("p",{className:"lead",children:"Sort a column, select a batch, or open a row for details."}),(0,m.jsxs)("div",{className:"work",children:[(0,m.jsx)("div",{className:"tablecard",children:(0,m.jsx)(tl,{label:"Orders",rows:Vd,columns:RN,rowKey:tg,selectable:!0,defaultSelected:new Set(["P-10002","P-10003","P-10004"]),height:"100%",minWidth:574,compact:M1,detailHeight:64,detail:t=>(0,m.jsxs)("p",{className:"soft",children:[t.copies," copies of ",t.item.toLowerCase(),", due ",pi(t.due),"."]})})}),(0,m.jsxs)("div",{className:"sidecards",children:[(0,m.jsx)("div",{className:"card",children:(0,m.jsx)(ai,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,m.jsx)("p",{children:"Second pass, three inks. Mara has checked the red."})},{value:"d",label:"Delivery",content:(0,m.jsx)("p",{children:"Bike courier, Thursday morning. Leave it with the front desk."})},{value:"i",label:"Invoice",content:(0,m.jsx)("p",{children:"\u20AC340, due in 14 days."})}]})}),(0,m.jsx)("div",{className:"card",children:(0,m.jsx)(ui,{title:"Sheets per day",data:Ld,height:128})})]})]})]})}),(0,m.jsx)("section",{className:"band endband",children:(0,m.jsxs)("div",{className:"in",children:[(0,m.jsx)("h2",{children:"Take it apart. It\u2019s yours."}),(0,m.jsx)("p",{className:"lead",children:"React and TypeScript source in your project, one accent color to set, and nothing else to install."}),(0,m.jsxs)("div",{className:"endrow",children:[(0,m.jsx)(st,{title:"Terminal",code:"npx slat-ui add --all"}),(0,m.jsx)(Ct,{onClick:()=>e("install"),children:"How to install"})]})]})})]})}var M1=e=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("b",{className:"strong",children:e.customer}),(0,m.jsx)(nn,{tone:eg[e.status],children:e.status}),(0,m.jsx)("span",{className:"soft",children:e.item}),(0,m.jsx)("span",{children:Gd(e.total)})]}),RN=[{key:"id",header:"Order",width:"100px",sort:e=>e.id,cell:e=>(0,m.jsx)("b",{className:"strong",children:e.id})},{key:"c",header:"Customer",width:"minmax(130px, 1fr)",sort:e=>e.customer,cell:e=>e.customer},{key:"s",header:"Status",width:"116px",sort:e=>e.status,cell:e=>(0,m.jsx)(nn,{tone:eg[e.status],children:e.status})},{key:"t",header:"Total",width:"116px",num:!0,sort:e=>e.total,cell:e=>Gd(e.total)}],AN=Vd.slice(0,40),ON=[{key:"id",header:"Order",width:"96px",sort:e=>e.id,cell:e=>(0,m.jsx)("b",{className:"strong",children:e.id})},{key:"t",header:"Total",num:!0,sort:e=>e.total,cell:e=>Gd(e.total)}],DN=()=>(0,m.jsxs)("div",{className:"page",children:[(0,m.jsxs)(Br,{children:[(0,m.jsx)("h1",{children:"Install"}),(0,m.jsxs)("p",{children:["Install the Slat CLI from your local checkout. Run these commands in your React 19 project, replacing"," ",(0,m.jsx)("code",{children:"../slat-ui"})," with the path to Slat. The CLI copies editable TypeScript and CSS into"," ",(0,m.jsx)("code",{children:"components/slat"}),"."]})]}),(0,m.jsxs)("div",{className:"steps",children:[(0,m.jsx)(st,{title:"Install the local CLI",code:"npm install --save-dev ../slat-ui"}),(0,m.jsx)(st,{title:"Discover",code:`npx slat-ui list
npx slat-ui search select`}),(0,m.jsx)(st,{title:"Add components",code:`npx slat-ui add select
npx slat-ui add data-table
npx slat-ui add --all`}),(0,m.jsx)(st,{title:"Your root layout",code:`import "@/components/slat/slat.css"

<html data-style="paper">
<body className="sl" data-density="default" data-finish="matte">`}),(0,m.jsx)(st,{title:"Make it yours",code:`:root {
  --sl-hue: 155;
  --sl-chroma: .72;
  --sl-r-card: 22px;
}`}),(0,m.jsx)(st,{title:"A form \xB7 npx slat-ui add form",code:Hd("Form")}),(0,m.jsx)(st,{title:"Rust engine, optional",code:`import { loadRustEngine } from "@/components/slat/core"

loadRustEngine(fetch("/engine.wasm"))`})]})]}),x1=["home","components","orders","install"],BN={home:"Overview",components:"Library",orders:"Example app",install:"Install"},Zh=[["Violet",288,1],["Cobalt",264,1],["Rose",5,.95],["Orange",42,.85],["Green",155,.72],["Ink",270,0]],Wh={get(){try{return JSON.parse(localStorage.getItem("slat")??"{}")}catch{return{}}},set(e){try{localStorage.setItem("slat",JSON.stringify(e))}catch{}}};function zN({saved:e}){let t=()=>location.hash.slice(1),[n,a]=(0,ae.useState)(t),l=(0,ae.useRef)(null),[o="",i=""]=n.split("/"),r=x1.includes(o)?o:Object.hasOwn(Pd,o)?"components":"home",[s,c]=(0,ae.useState)(()=>e.dark??(document.documentElement.dataset.theme?document.documentElement.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches)),[u,p]=(0,ae.useState)(e.style??"paper"),[f,d]=(0,ae.useState)(e.corners??"round"),[g,w]=(0,ae.useState)(e.density??(e.tight?"compact":"default")),[E,h]=(0,ae.useState)(e.finish??"matte"),[b,S]=(0,ae.useState)(e.position??"bottom-right"),[y,x]=(0,ae.useState)(!1),R=(0,ae.useRef)(null),[N,M]=(0,ae.useState)(Zh.some(O=>O[0]===e.accent)?e.accent:"Cobalt");(0,ae.useEffect)(()=>{let O=()=>a(t());return addEventListener("hashchange",O),()=>removeEventListener("hashchange",O)},[]),(0,ae.useLayoutEffect)(()=>{l.current?.scrollTo(0,0)},[n]),(0,ae.useLayoutEffect)(()=>{let O=document.documentElement;O.dataset.still="";let B=setTimeout(()=>{delete O.dataset.still},60);return()=>clearTimeout(B)},[s,N]),(0,ae.useLayoutEffect)(()=>{let O=document.documentElement,[,B,D]=Zh.find(A=>A[0]===N);O.dataset.style=u,O.dataset.corners=f,O.dataset.theme=s?"dark":"light",O.dataset.density=g,O.dataset.finish=E,N==="Ink"?(O.dataset.accent="ink",O.style.removeProperty("--sl-hue"),O.style.removeProperty("--sl-chroma")):(delete O.dataset.accent,O.style.setProperty("--sl-hue",String(B)),O.style.setProperty("--sl-chroma",String(D))),window.claude?.hot?.snapshot?.(()=>({dark:s,density:g,finish:E,position:b,accent:N,style:u,corners:f}))},[s,g,E,b,N,u,f]),(0,ae.useEffect)(()=>{let O=new MutationObserver(()=>{let B=document.documentElement.dataset.theme;B&&c(B==="dark")});return O.observe(document.documentElement,{attributeFilter:["data-theme"]}),()=>O.disconnect()},[]);let v=O=>Wh.set({...Wh.get(),...O}),C=(0,ae.useCallback)(O=>{location.hash=O},[]),T=(0,m.jsx)("span",{className:"swatch"});return(0,m.jsxs)("div",{className:"site","data-view":r,children:[(0,m.jsxs)("header",{className:"nav",children:[(0,m.jsxs)("a",{className:"logo",href:"#home","aria-label":"Slat, overview",children:[(0,m.jsx)(C1,{}),(0,m.jsx)("b",{children:"Slat"})]}),(0,m.jsxs)("nav",{"aria-label":"Main",className:"links",children:[(0,m.jsx)(dt,{one:!0,at:r}),x1.map(O=>(0,m.jsx)("a",{href:`#${O}`,"data-fuse":O===r,"aria-current":O===r?"page":void 0,children:O==="orders"?(0,m.jsxs)(m.Fragment,{children:["Example",(0,m.jsx)("span",{className:"ex",children:"\xA0app"})]}):BN[O]},O))]}),(0,m.jsxs)("div",{className:"look",children:[(0,m.jsx)(el,{ref:R,icon:(0,m.jsx)(js,{size:20}),label:"Appearance","aria-expanded":y,"aria-haspopup":"dialog",onClick:()=>x(!y)}),(0,m.jsx)(bt,{anchor:R,open:y,onClose:()=>x(!1),copy:(0,m.jsx)(js,{size:20}),align:"end",label:"Appearance",role:"dialog",focus:!0,children:(0,m.jsxs)("div",{className:"appearance",children:[(0,m.jsx)("strong",{children:"Style"}),(0,m.jsx)(xo,{label:"Style",value:u,onValueChange:O=>{p(O),v({style:O})},options:[{value:"paper",label:"Paper"},{value:"classic",label:"Classic"}]}),u==="paper"&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("strong",{children:"Corners"}),(0,m.jsx)(xo,{label:"Corners",value:f,onValueChange:O=>{d(O),v({corners:O})},options:[{value:"round",label:"Round"},{value:"soft",label:"Soft"}]})]}),(0,m.jsx)("strong",{children:"Density"}),(0,m.jsx)(xo,{label:"Density",value:g,onValueChange:O=>{w(O),v({density:O})},options:["Compact","Default","Spacious"].map(O=>({value:O.toLowerCase(),label:O}))}),(0,m.jsx)("strong",{children:"Finish"}),(0,m.jsx)(xo,{label:"Finish",value:E,onValueChange:O=>{h(O),v({finish:O})},options:[{value:"matte",label:"Matte"},{value:"glossy",label:"Glossy"}]}),(0,m.jsx)("strong",{children:"Notifications"}),(0,m.jsx)("div",{className:"positions",children:["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"].map(O=>(0,m.jsx)("button",{type:"button","aria-pressed":b===O,"aria-label":O.replace("-"," "),onClick:()=>{S(O),v({position:O}),Tn("Notifications appear here.")},children:(0,m.jsx)("i",{})},O))})]})}),(0,m.jsx)(El,{iconOnly:!0,align:"end",label:`Accent color, ${N}`,icon:T,items:Zh.map(([O,B,D])=>({label:O,icon:(0,m.jsx)("span",{className:"swatch",style:{"--h":B,"--c":D},"data-ink":O==="Ink"||void 0,"data-own":!0}),onSelect:()=>{M(O),v({accent:O})}}))}),(0,m.jsx)(el,{icon:s?(0,m.jsx)(rh,{}):(0,m.jsx)(ih,{}),label:s?"Use light theme":"Use dark theme",onClick:()=>{c(!s),v({dark:!s})}})]})]}),(0,m.jsx)("main",{ref:l,children:r==="home"?(0,m.jsx)(kN,{go:C}):r==="components"?(0,m.jsx)(b1,{section:o,item:i,children:(0,m.jsx)(d1,{examples:MN,Mark:C1})},n):r==="orders"?(0,m.jsx)(EN,{density:g,go:C}):(0,m.jsx)(DN,{})}),(0,m.jsx)(Sh,{position:b})]})}Wp(Uint8Array.from(atob("AGFzbQEAAAABGwRgAAF/YAd/f39/fX19AGABfQBgBH9/fX8BfwMMCwAAAAEAAAIDAAAABQMBABcHTgwGbWVtb3J5AgAFYm94ZXMAAAFjAAEFY2VsbHMAAgVmaWVsZAADBWh1bGxzAAQBawAFBnNvZnRlbgAGBHN0ZXAABwF0AAgBdgAJAXgACgqVCwsIAEGEgMCAAAsIAEGEsMCAAAsIAEGEsMKAAAuhBgkBewF/AX0CewJ/A3sCfwF9BHsCQCADRQ0AIABBgAJLDQAgAUGACEsNACADIAJsQYCABEsNACACRQ0AIAT9E/0MAAAAAAAAgD8AAABAAABAQP3mASEHQQAhCEMAAIA/QQAqAoCAwIAAIgmT/RMhCiAJ/RMhCwNAIAggAmxBAnRBhLDCgABqIQwgBiAEIAizlJIhCUEAIQ0DQCAHIAUgBCANs5SS/RP95AEhDv0MACR0SQAkdEkAJHRJACR0SSIPIRACQCAARQ0A/QwAJHRJACR0SQAkdEkAJHRJIRBBhIDAgAAhESAAIRIDQCAQIBFBEGoqAgAiE/0TIhQgDiAR/QkCAP3lAf3gASARQQhq/QkCAP3lAf3kASIVIBMgCSARQQRqKgIAk4sgEUEMaioCAJOS/RMiFv3pAf0MAAAAAAAAAAAAAAAAAAAAACIX/egBIAogFSAX/ekBIhUgFf3mASIVIBYgF/3pASIWIBb95gEiFv3kAf3jAf3mASALIBUgFf3mASAWIBb95gH95AH94wH94wH95gH95AH95AEgFP3lASIV/egBIBFBFGr9CQIAIhYgECAV/eUB/eAB/eUBIBf96QEiFyAX/eYBIBb95wH9DAAAgL4AAIC+AACAvgAAgL795gH95AEhECARQRhqIREgEkF/aiISDQALCwJAIAFFDQD9DAAkdEkAJHRJACR0SQAkdEkhD0GUsNKAACERIAEhEgNAIA8gEUEQaioCACIT/RMiFiAOIBH9CQIA/eUB/eABIBFBCGr9CQIA/eUB/eQBIhUgEyAJIBFBBGoqAgCTiyARQQxqKgIAk5L9EyIU/ekB/QwAAAAAAAAAAAAAAAAAAAAAIhf96AEgCiAVIBf96QEiFSAV/eYBIhUgFCAX/ekBIhcgF/3mASIX/eQB/eMB/eYBIAsgFSAV/eYBIBcgF/3mAf3kAf3jAf3jAf3mAf3kAf3kASAW/eUB/egBIQ8gEUEYaiERIBJBf2oiEg0ACwsgDCANQQJ0aiAQIA/96QH9CwIAIA1BBGoiDSACSQ0ACyAIQQFqIgggA0cNAAsLCwgAQZSw0oAACwgAQZTw04AACw0AQQAgADgCgIDAgAALmQQFBn8BewN/AnsCfUEAIQQCQCABQYDAACABQYDAAEkbIgUgAE0NACADRQ0AIABBAnQhBiAAIAUgAGsiB0F8cSIIaiEJIAIgA7OVIgL9EyEKQQAhBCAHQQRJIQsDQCAAIQwCQAJAIAsNACAGIQEgCCEMA0AgAUGU8NeAAGoiDSAN/QACACIOIAogAUGU8NWAAGr9AAIAIAFBlPDZgABqIg39AAIAIg/95QEgAUGU8NOAAGr9AAIA/eYBIA4gAUGEsMCAAGr9AAIA/eYB/eUB/eYB/eQBIg79CwIAIA0gDyAKIA795gH95AH9CwIAIAFBEGohASAMQXxqIgwNAAsgCSEMIAcgCEYNAQsgDEECdCEBIAUgDGshDANAIAFBlPDXgABqIg0gDSoCACIQIAIgAUGU8NWAAGoqAgAgAUGU8NmAAGoiDSoCACIRkyABQZTw04AAaioCAJQgECABQYSwwIAAaioCAJSTlJIiEDgCACANIBEgAiAQlJI4AgAgAUEEaiEBIAxBf2oiDA0ACwsgBEEBaiIEIANHDQALIABBAnQhAUEAIQQDQAJAAkACQCABQZTw1YAAaioCACICIAFBlPDZgABqIgwqAgCTi0NvEgM7XUUNACABQZTw14AAaiINKgIAi0MK16M8XQ0BCyAEQQFqIQQMAQsgDUEANgIAIAwgAjgCAAsgAUEEaiEBIAdBf2oiBw0ACwsgBAsIAEGU8NWAAAsIAEGU8NeAAAsIAEGU8NmAAAsLDQEAQYCAwAALBD0K1z4AWQRuYW1lAAwLZW5naW5lLndhc20BOgsABWJveGVzAQFjAgVjZWxscwMFZmllbGQEBWh1bGxzBQFrBgZzb2Z0ZW4HBHN0ZXAIAXQJAXYKAXgJCAEABS5kYXRhAD4JcHJvZHVjZXJzAQxwcm9jZXNzZWQtYnkBBXJ1c3RjHjEuMTAwLjAgKDBlZjFiYzM4NiAyMDI2LTExLTA5KQCdAQ90YXJnZXRfZmVhdHVyZXMJKwtidWxrLW1lbW9yeSsPYnVsay1tZW1vcnktb3B0KxZjYWxsLWluZGlyZWN0LW92ZXJsb25nKwptdWx0aXZhbHVlKw9tdXRhYmxlLWdsb2JhbHMrE25vbnRyYXBwaW5nLWZwdG9pbnQrD3JlZmVyZW5jZS10eXBlcysIc2lnbi1leHQrB3NpbWQxMjg="),e=>e.charCodeAt(0)));var HN=(0,T1.createRoot)(document.getElementById("root")),$h=window.claude?.hot,w1=e=>HN.render((0,m.jsx)(zN,{saved:{...Wh.get(),...e}}));$h?.ready?$h.ready(w1):w1($h?.data);})();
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
