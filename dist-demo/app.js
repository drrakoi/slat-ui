"use strict";(()=>{var PS=Object.create;var Ad=Object.defineProperty;var XS=Object.getOwnPropertyDescriptor;var jS=Object.getOwnPropertyNames;var YS=Object.getPrototypeOf,JS=Object.prototype.hasOwnProperty;var IS=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(a){throw n=[a],a}};var wa=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Od=(e,t)=>{for(var n in t)Ad(e,n,{get:t[n],enumerable:!0})},KS=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of jS(t))!JS.call(e,l)&&l!==n&&Ad(e,l,{get:()=>t[l],enumerable:!(a=XS(t,l))||a.enumerable});return e};var L=(e,t,n)=>(n=e!=null?PS(YS(e)):{},KS(t||!e||!e.__esModule?Ad(n,"default",{value:e,enumerable:!0}):n,e));var oe,_=IS(()=>{oe={api:{Button:`export declare function Button({ tone, icon, onRun, onClick, className, children, disabled, ...rest }: ButtonProps): React.JSX.Element;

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
};`,report:`export declare function report(text: string, o?: {
    tone?: "warn";
    undo?: () => void;
}): void;`,toast:`export declare const toast: typeof report;

export declare function report(text: string, o?: {
    tone?: "warn";
    undo?: () => void;
}): void;`,Ledger:`export declare function Ledger({ idle, }: {
    /** What the line says before anything has happened. Pass null to show nothing until then */ idle?: string | null;
}): React.JSX.Element;`,Toaster:`export declare function Toaster({ position, duration, }?: {
    position?: ToastPosition;
    duration?: number;
    idle?: string | null;
}): React.JSX.Element | null;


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
};`,outline:`export declare function outline(all: Blob[], rows?: boolean): string;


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
}): React.JSX.Element;`,Badge:`export declare const Badge: ({ tone, ...p }: ComponentProps<"span"> & {
    tone?: Tone;
}) => React.JSX.Element;

type Tone = "plain" | "act" | "good" | "note" | "warn";`,Card:`export declare const Card: ({ title, children, ...p }: Omit<ComponentProps<"section">, "title"> & {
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
}`}}});var Lh=wa(le=>{"use strict";_();var Bd=Symbol.for("react.transitional.element"),QS=Symbol.for("react.portal"),ZS=Symbol.for("react.fragment"),$S=Symbol.for("react.strict_mode"),WS=Symbol.for("react.profiler"),e1=Symbol.for("react.consumer"),t1=Symbol.for("react.context"),n1=Symbol.for("react.forward_ref"),a1=Symbol.for("react.suspense"),l1=Symbol.for("react.memo"),Ah=Symbol.for("react.lazy"),o1=Symbol.for("react.activity"),i1=Symbol.for("react.view_transition"),wh=Symbol.iterator;function r1(e){return e===null||typeof e!="object"?null:(e=wh&&e[wh]||e["@@iterator"],typeof e=="function"?e:null)}var Oh={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Dh=Object.assign,zh={};function ii(e,t,n){this.props=e,this.context=t,this.refs=zh,this.updater=n||Oh}ii.prototype.isReactComponent={};ii.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ii.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Bh(){}Bh.prototype=ii.prototype;function Hd(e,t,n){this.props=e,this.context=t,this.refs=zh,this.updater=n||Oh}var Vd=Hd.prototype=new Bh;Vd.constructor=Hd;Dh(Vd,ii.prototype);Vd.isPureReactComponent=!0;var Mh=Array.isArray;function zd(){}var Pe={H:null,A:null,T:null,S:null},Hh=Object.prototype.hasOwnProperty;function _d(e,t,n){var a=n.ref;return{$$typeof:Bd,type:e,key:t,ref:a!==void 0?a:null,props:n}}function s1(e,t){return _d(e.type,t,e.props)}function Ld(e){return typeof e=="object"&&e!==null&&e.$$typeof===Bd}function u1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Rh=/\/+/g;function Dd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?u1(""+e.key):t.toString(36)}function c1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(zd,zd):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function oi(e,t,n,a,l){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Bd:case QS:i=!0;break;case Ah:return i=e._init,oi(i(e._payload),t,n,a,l)}}if(i)return l=l(e),i=a===""?"."+Dd(e,0):a,Mh(l)?(n="",i!=null&&(n=i.replace(Rh,"$&/")+"/"),oi(l,t,n,"",function(u){return u})):l!=null&&(Ld(l)&&(l=s1(l,n+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(Rh,"$&/")+"/")+i)),t.push(l)),1;i=0;var r=a===""?".":a+":";if(Mh(e))for(var s=0;s<e.length;s++)a=e[s],o=r+Dd(a,s),i+=oi(a,t,n,o,l);else if(s=r1(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,o=r+Dd(a,s++),i+=oi(a,t,n,o,l);else if(o==="object"){if(typeof e.then=="function")return oi(c1(e),t,n,a,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function vu(e,t,n){if(e==null)return e;var a=[],l=0;return oi(e,a,"","",function(o){return t.call(n,o,l++)}),a}function d1(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var kh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Vh(e){var t=Pe.T,n={};n.types=t!==null?t.types:null,Pe.T=n;try{var a=e(),l=Pe.S;l!==null&&l(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(zd,kh)}catch(o){kh(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),Pe.T=t}}function _h(e){var t=Pe.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Vh(_h.bind(null,e))}var f1={map:vu,forEach:function(e,t,n){vu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return vu(e,function(){t++}),t},toArray:function(e){return vu(e,function(t){return t})||[]},only:function(e){if(!Ld(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};le.Activity=o1;le.Children=f1;le.Component=ii;le.Fragment=ZS;le.Profiler=WS;le.PureComponent=Hd;le.StrictMode=$S;le.Suspense=a1;le.ViewTransition=i1;le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Pe;le.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Pe.H.useMemoCache(e)}};le.addTransitionType=_h;le.cache=function(e){return function(){return e.apply(null,arguments)}};le.cacheSignal=function(){return null};le.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Dh({},e.props),l=e.key;if(t!=null)for(o in t.key!==void 0&&(l=""+t.key),t)!Hh.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(a[o]=t[o]);var o=arguments.length-2;if(o===1)a.children=n;else if(1<o){for(var i=Array(o),r=0;r<o;r++)i[r]=arguments[r+2];a.children=i}return _d(e.type,l,a)};le.createContext=function(e){return e={$$typeof:t1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:e1,_context:e},e};le.createElement=function(e,t,n){var a,l={},o=null;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)Hh.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=t[a]);var i=arguments.length-2;if(i===1)l.children=n;else if(1<i){for(var r=Array(i),s=0;s<i;s++)r[s]=arguments[s+2];l.children=r}if(e&&e.defaultProps)for(a in i=e.defaultProps,i)l[a]===void 0&&(l[a]=i[a]);return _d(e,o,l)};le.createRef=function(){return{current:null}};le.forwardRef=function(e){return{$$typeof:n1,render:e}};le.isValidElement=Ld;le.lazy=function(e){return{$$typeof:Ah,_payload:{_status:-1,_result:e},_init:d1}};le.memo=function(e,t){return{$$typeof:l1,type:e,compare:t===void 0?null:t}};le.startTransition=Vh;le.unstable_useCacheRefresh=function(){return Pe.H.useCacheRefresh()};le.use=function(e){return Pe.H.use(e)};le.useActionState=function(e,t,n){return Pe.H.useActionState(e,t,n)};le.useCallback=function(e,t){return Pe.H.useCallback(e,t)};le.useContext=function(e){return Pe.H.useContext(e)};le.useDebugValue=function(){};le.useDeferredValue=function(e,t){return Pe.H.useDeferredValue(e,t)};le.useEffect=function(e,t){return Pe.H.useEffect(e,t)};le.useEffectEvent=function(e){return Pe.H.useEffectEvent(e)};le.useId=function(){return Pe.H.useId()};le.useImperativeHandle=function(e,t,n){return Pe.H.useImperativeHandle(e,t,n)};le.useInsertionEffect=function(e,t){return Pe.H.useInsertionEffect(e,t)};le.useLayoutEffect=function(e,t){return Pe.H.useLayoutEffect(e,t)};le.useMemo=function(e,t){return Pe.H.useMemo(e,t)};le.useOptimistic=function(e,t){return Pe.H.useOptimistic(e,t)};le.useReducer=function(e,t,n){return Pe.H.useReducer(e,t,n)};le.useRef=function(e){return Pe.H.useRef(e)};le.useState=function(e){return Pe.H.useState(e)};le.useSyncExternalStore=function(e,t,n){return Pe.H.useSyncExternalStore(e,t,n)};le.useTransition=function(){return Pe.H.useTransition()};le.version="19.3.1"});var ke=wa((tw,Uh)=>{"use strict";_();Uh.exports=Lh()});var Fh=wa(Ie=>{"use strict";_();function Pd(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,l=e[a];if(0<yu(l,t))e[a]=t,e[n]=l,n=a;else break e}}function Ma(e){return e.length===0?null:e[0]}function Cu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,l=e.length,o=l>>>1;a<o;){var i=2*(a+1)-1,r=e[i],s=i+1,u=e[s];if(0>yu(r,n))s<l&&0>yu(u,r)?(e[a]=u,e[s]=n,a=s):(e[a]=r,e[i]=n,a=i);else if(s<l&&0>yu(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function yu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ie.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(qh=performance,Ie.unstable_now=function(){return qh.now()}):(Ud=Date,Gh=Ud.now(),Ie.unstable_now=function(){return Ud.now()-Gh});var qh,Ud,Gh,$a=[],El=[],m1=1,Xn=null,It=3,Xd=!1,Mr=!1,Rr=!1,jd=!1,jh=typeof setTimeout=="function"?setTimeout:null,Yh=typeof clearTimeout=="function"?clearTimeout:null,Ph=typeof setImmediate<"u"?setImmediate:null;function Su(e){for(var t=Ma(El);t!==null;){if(t.callback===null)Cu(El);else if(t.startTime<=e)Cu(El),t.sortIndex=t.expirationTime,Pd($a,t);else break;t=Ma(El)}}function Yd(e){if(Rr=!1,Su(e),!Mr)if(Ma($a)!==null)Mr=!0,si||(si=!0,ri());else{var t=Ma(El);t!==null&&Jd(Yd,t.startTime-e)}}var si=!1,kr=-1,Jh=5,Ih=-1;function Kh(){return jd?!0:!(Ie.unstable_now()-Ih<Jh)}function qd(){if(jd=!1,si){var e=Ie.unstable_now();Ih=e;var t=!0;try{e:{Mr=!1,Rr&&(Rr=!1,Yh(kr),kr=-1),Xd=!0;var n=It;try{t:{for(Su(e),Xn=Ma($a);Xn!==null&&!(Xn.expirationTime>e&&Kh());){var a=Xn.callback;if(typeof a=="function"){Xn.callback=null,It=Xn.priorityLevel;var l=a(Xn.expirationTime<=e);if(e=Ie.unstable_now(),typeof l=="function"){Xn.callback=l,Su(e),t=!0;break t}Xn===Ma($a)&&Cu($a),Su(e)}else Cu($a);Xn=Ma($a)}if(Xn!==null)t=!0;else{var o=Ma(El);o!==null&&Jd(Yd,o.startTime-e),t=!1}}break e}finally{Xn=null,It=n,Xd=!1}t=void 0}}finally{t?ri():si=!1}}}var ri;typeof Ph=="function"?ri=function(){Ph(qd)}:typeof MessageChannel<"u"?(Gd=new MessageChannel,Xh=Gd.port2,Gd.port1.onmessage=qd,ri=function(){Xh.postMessage(null)}):ri=function(){jh(qd,0)};var Gd,Xh;function Jd(e,t){kr=jh(function(){e(Ie.unstable_now())},t)}Ie.unstable_IdlePriority=5;Ie.unstable_ImmediatePriority=1;Ie.unstable_LowPriority=4;Ie.unstable_NormalPriority=3;Ie.unstable_Profiling=null;Ie.unstable_UserBlockingPriority=2;Ie.unstable_cancelCallback=function(e){e.callback=null};Ie.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Jh=0<e?Math.floor(1e3/e):5};Ie.unstable_getCurrentPriorityLevel=function(){return It};Ie.unstable_next=function(e){switch(It){case 1:case 2:case 3:var t=3;break;default:t=It}var n=It;It=t;try{return e()}finally{It=n}};Ie.unstable_requestPaint=function(){jd=!0};Ie.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=It;It=e;try{return t()}finally{It=n}};Ie.unstable_scheduleCallback=function(e,t,n){var a=Ie.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:m1++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>a?(e.sortIndex=n,Pd(El,e),Ma($a)===null&&e===Ma(El)&&(Rr?(Yh(kr),kr=-1):Rr=!0,Jd(Yd,n-a))):(e.sortIndex=l,Pd($a,e),Mr||Xd||(Mr=!0,si||(si=!0,ri()))),e};Ie.unstable_shouldYield=Kh;Ie.unstable_wrapCallback=function(e){var t=It;return function(){var n=It;It=t;try{return e.apply(this,arguments)}finally{It=n}}}});var Zh=wa((ow,Qh)=>{"use strict";_();Qh.exports=Fh()});var eb=wa(Kt=>{"use strict";_();var p1=ke();function Wh(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function wl(){}var tn={d:{f:wl,r:function(){throw Error(Wh(522))},D:wl,C:wl,L:wl,m:wl,X:wl,S:wl,M:wl},p:0,findDOMNode:null},h1=Symbol.for("react.portal"),b1=Symbol.for("react.recoverable"),$h=Symbol.for("react.optimistic_key");function g1(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h1,key:a==null?null:a===$h?$h:""+a,children:e,containerInfo:t,implementation:n}}var Ar=p1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function xu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=tn;Kt.browser=function(e){return{$$typeof:b1,_reason:e}};Kt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Wh(299));return g1(e,t,null,n)};Kt.flushSync=function(e){var t=Ar.T,n=tn.p;try{if(Ar.T=null,tn.p=2,e)return e()}finally{Ar.T=t,tn.p=n,tn.d.f()}};Kt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,tn.d.C(e,t))};Kt.prefetchDNS=function(e){typeof e=="string"&&tn.d.D(e)};Kt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=xu(n,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?tn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:o}):n==="script"&&tn.d.X(e,{crossOrigin:a,integrity:l,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Kt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=xu(t.as,t.crossOrigin);tn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&tn.d.M(e)};Kt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=xu(n,t.crossOrigin);tn.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Kt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=xu(t.as,t.crossOrigin);tn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else tn.d.m(e)};Kt.requestFormReset=function(e){tn.d.r(e)};Kt.unstable_batchedUpdates=function(e,t){return e(t)};Kt.useFormState=function(e,t,n){return Ar.H.useFormState(e,t,n)};Kt.useFormStatus=function(){return Ar.H.useHostTransitionStatus()};Kt.version="19.3.1"});var Id=wa((uw,nb)=>{"use strict";_();function tb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(tb)}catch(e){console.error(e)}}tb(),nb.exports=eb()});var Py=wa(ad=>{"use strict";_();var Tt=Zh(),Gg=ke(),v1=Id();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Pg(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function gs(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Xg(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function jg(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ab(e){if(gs(e)!==e)throw Error(z(188))}function y1(e){var t=e.alternate;if(!t){if(t=gs(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return ab(l),e;if(o===a)return ab(l),t;o=o.sibling}throw Error(z(188))}if(n.return!==a.return)n=l,a=o;else{for(var i=!1,r=l.child;r;){if(r===n){i=!0,n=l,a=o;break}if(r===a){i=!0,a=l,n=o;break}r=r.sibling}if(!i){for(r=o.child;r;){if(r===n){i=!0,n=o,a=l;break}if(r===a){i=!0,a=o,n=l;break}r=r.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==a)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function Yg(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Yg(e),t!==null)return t;e=e.sibling}return null}function gn(e,t,n,a,l,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&gn(e.child,t,n,a,l,o))return!0;e=e.sibling}return!1}function Bo(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function lb(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Jg(e){var t=[null,null],n=Bo(e);return n===null||Ig(t,e,n.child,{foundSelf:!1}),t}function Ig(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Ig(e,t,n.child,a))return!0;n=n.sibling}return!1}function xt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var hi=null,wf=null;function S1(e,t,n){return e===n?!0:e===t?(hi=e,!0):!1}function C1(e,t,n){return e===n?(wf=e,!1):e===t?(wf!==null&&(hi=e),!0):!1}function ob(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Mf(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var o=t;o;o=n(o))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ue=Object.assign,x1=Symbol.for("react.element"),Tu=Symbol.for("react.transitional.element"),_r=Symbol.for("react.portal"),bi=Symbol.for("react.fragment"),Kg=Symbol.for("react.strict_mode"),Rf=Symbol.for("react.profiler"),Fg=Symbol.for("react.consumer"),za=Symbol.for("react.context"),_m=Symbol.for("react.forward_ref"),kf=Symbol.for("react.suspense"),Af=Symbol.for("react.suspense_list"),Lm=Symbol.for("react.memo"),Al=Symbol.for("react.lazy"),Of=Symbol.for("react.activity"),T1=Symbol.for("react.legacy_hidden"),N1=Symbol.for("react.memo_cache_sentinel"),Df=Symbol.for("react.view_transition"),E1=Symbol.for("react.recoverable"),ib=Symbol.iterator;function Or(e){return e===null||typeof e!="object"?null:(e=ib&&e[ib]||e["@@iterator"],typeof e=="function"?e:null)}var w1=Symbol.for("react.client.reference");function zf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===w1?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case bi:return"Fragment";case Rf:return"Profiler";case Kg:return"StrictMode";case kf:return"Suspense";case Af:return"SuspenseList";case Of:return"Activity";case Df:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case _r:return"Portal";case za:return e.displayName||"Context";case Fg:return(e._context.displayName||"Context")+".Consumer";case _m:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Lm:return t=e.displayName||null,t!==null?t:zf(e.type)||"Memo";case Al:t=e._payload,e=e._init;try{return zf(e(t))}catch{}}return null}var Lr=Array.isArray,ne=Gg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we=v1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Co={pending:!1,data:null,method:null,action:null},Bf=[],gi=-1;function qa(e){return{current:e}}function Lt(e){0>gi||(e.current=Bf[gi],Bf[gi]=null,gi--)}function Ye(e,t){gi++,Bf[gi]=e.current,e.current=t}var _a=qa(null),ts=qa(null),Ul=qa(null),uc=qa(null);function cc(e,t){switch(Ye(Ul,t),Ye(ts,e),Ye(_a,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Sg(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Sg(t),e=gy(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Lt(_a),Ye(_a,e)}function _i(){Lt(_a),Lt(ts),Lt(Ul)}function Hf(e){var t=e.memoizedState;t!==null&&(Ii._currentValue=t.memoizedState,Ye(uc,e)),t=_a.current;var n=gy(t,e.type);t!==n&&(Ye(ts,e),Ye(_a,n))}function dc(e){ts.current===e&&(Lt(_a),Lt(ts)),uc.current===e&&(Lt(uc),Ii._currentValue=Co)}var Kd,rb;function Rl(e){if(Kd===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Kd=t&&t[1]||"",rb=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Kd+e+rb}var Fd=!1;function Qd(e,t){if(!e||Fd)return"";Fd=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(v){var f=v}Reflect.construct(e,[],p)}else{try{p.call()}catch(v){f=v}p=!1;try{var m=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(m!==void 0?Object.defineProperty(e.prototype,"props",m):delete e.prototype.props)}}}else{try{throw Error()}catch(v){f=v}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(v){if(v&&f&&typeof v.stack=="string")return[v.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),i=o[0],r=o[1];if(i&&r){var s=i.split(`
`),u=r.split(`
`);for(l=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;l<u.length&&!u[l].includes("DetermineComponentFrameRoot");)l++;if(a===s.length||l===u.length)for(a=s.length-1,l=u.length-1;1<=a&&0<=l&&s[a]!==u[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==u[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==u[l]){var c=`
`+s[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=l);break}}}finally{Fd=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Rl(n):""}function M1(e,t){switch(e.tag){case 26:case 27:case 5:return Rl(e.type);case 16:return Rl("Lazy");case 13:return e.child!==t&&t!==null?Rl("Suspense Fallback"):Rl("Suspense");case 19:return Rl("SuspenseList");case 0:case 15:return Qd(e.type,!1);case 11:return Qd(e.type.render,!1);case 1:return Qd(e.type,!0);case 31:return Rl("Activity");case 30:return Rl("ViewTransition");default:return""}}function sb(e){try{var t="",n=null;do t+=M1(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Vf=Object.prototype.hasOwnProperty,Um=Tt.unstable_scheduleCallback,Zd=Tt.unstable_cancelCallback,R1=Tt.unstable_shouldYield,k1=Tt.unstable_requestPaint,Dn=Tt.unstable_now,A1=Tt.unstable_getCurrentPriorityLevel,Qg=Tt.unstable_ImmediatePriority,Zg=Tt.unstable_UserBlockingPriority,fc=Tt.unstable_NormalPriority,O1=Tt.unstable_LowPriority,$g=Tt.unstable_IdlePriority,D1=Tt.log,z1=Tt.unstable_setDisableYieldValue,vs=null,zn=null;function zl(e){if(typeof D1=="function"&&z1(e),zn&&typeof zn.setStrictMode=="function")try{zn.setStrictMode(vs,e)}catch{}}var Bn=Math.clz32?Math.clz32:V1,B1=Math.log,H1=Math.LN2;function V1(e){return e>>>=0,e===0?32:31-(B1(e)/H1|0)|0}var Nu=256,Eu=262144,wu=4194304;function bo(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Lc(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var r=a&134217727;return r!==0?(a=r&~o,a!==0?l=bo(a):(i&=r,i!==0?l=bo(i):n||(n=r&~e,n!==0&&(l=bo(n))))):(r=a&~o,r!==0?l=bo(r):i!==0?l=bo(i):n||(n=a&~e,n!==0&&(l=bo(n)))),l===0?0:t!==0&&t!==l&&(t&o)===0&&(o=l&-l,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:l}function ys(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Wg(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Bn(n),l=1<<a;t|=e[a],n&=~l}return t}function _1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ev(){var e=wu;return wu<<=1,(wu&62914560)===0&&(wu=4194304),e}function $d(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ss(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function L1(e,t,n,a,l,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=i&~n;0<n;){var c=31-Bn(n),p=1<<c;r[c]=0,s[c]=-1;var f=u[c];if(f!==null)for(u[c]=null,c=0;c<f.length;c++){var m=f[c];m!==null&&(m.lane&=-536870913)}n&=~p}a!==0&&tv(e,a,0),o!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function tv(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Bn(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function nv(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Bn(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function av(e,t){var n=t&-t;return n=(n&42)!==0?1:qm(n),(n&(e.suspendedLanes|t))!==0?0:n}function qm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Gm(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function lv(){var e=we.p;return e!==0?e:(e=window.event,e===void 0?32:Uy(e.type))}function ub(e,t){var n=we.p;try{return we.p=e,t()}finally{we.p=n}}var dl=Math.random().toString(36).slice(2),Vt="__reactFiber$"+dl,vn="__reactProps$"+dl,Qi="__reactContainer$"+dl,cb="__reactEvents$"+dl,U1="__reactListeners$"+dl,q1="__reactHandles$"+dl,db="__reactResources$"+dl,Cs="__reactMarker$"+dl,mc="__reactLoad$"+dl;function Uc(e){delete e[Vt],delete e[vn],delete e[U1],delete e[q1]}function yo(e){var t;if(t=e[Vt])return t;for(var n=e.parentNode;n;){if(t=n[Qi]||n[Vt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Rg(e);e!==null;){if(n=e[Vt])return n;e=Rg(e)}return t}e=n,n=e.parentNode}return null}function Zi(e){if(e=e[Vt]||e[Qi]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ur(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function Mi(e){var t=e[db];return t||(t=e[db]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function At(e){e[Cs]=!0}function ov(e){e[mc]=void 0}var iv=new Set,rv={};function Ho(e,t){Li(e,t),Li(e+"Capture",t)}function Li(e,t){for(rv[e]=t,e=0;e<t.length;e++)iv.add(t[e])}var G1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fb={},mb={};function P1(e){return Vf.call(mb,e)?!0:Vf.call(fb,e)?!1:G1.test(e)?mb[e]=!0:(fb[e]=!0,!1)}var Ne=!1;function pb(){var e=Ne;return Ne=!1,e}function ju(e,t,n){if(P1(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Mu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Wa(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Rn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function sv(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function X1(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function _f(e){if(!e._valueTracker){var t=sv(e)?"checked":"value";e._valueTracker=X1(e,t,""+e[t])}}function uv(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=sv(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var j1=/[\n"\\]/g;function Kn(e){return e.replace(j1,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Lf(e,t,n,a,l,o,i,r){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Rn(t)):e.value!==""+Rn(t)&&(e.value=""+Rn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?Wd(e,Rn(e.value)):Wd(e,Rn(t)):n!=null?Wd(e,Rn(n)):a!=null&&e.removeAttribute("value"),l==null&&o!=null&&(e.defaultChecked=!!o),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+Rn(r):e.removeAttribute("name")}function cv(e,t,n,a,l,o,i,r){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){_f(e);return}n=n!=null?""+Rn(n):"",t=t!=null?""+Rn(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=r?e.checked:!!a,e.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),_f(e)}function Wd(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ri(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Rn(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function dv(e,t,n){if(t!=null&&(t=""+Rn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Rn(n):""}function fv(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(z(92));if(Lr(a)){if(1<a.length)throw Error(z(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Rn(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),_f(e)}function Ui(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Y1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function hb(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Y1.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function mv(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ne=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(hb(e,l,a),Ne=!0)}else for(var o in t)t.hasOwnProperty(o)&&hb(e,o,t[o])}function Pm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var J1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),I1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yu(e){return I1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ba(){}var Uf=null;function Xm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vi=null,ki=null;function bb(e){var t=Zi(e);if(t&&(e=t.stateNode)){var n=e[vn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Lf(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Kn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[vn]||null;if(!l)throw Error(z(90));Lf(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&uv(a)}break e;case"textarea":dv(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ri(e,!!n.multiple,t,!1)}}}var ef=!1;function pv(e,t,n){if(ef)return e(t,n);ef=!0;try{var a=e(t);return a}finally{if(ef=!1,(vi!==null||ki!==null)&&(Wc(),vi&&(t=vi,e=ki,ki=vi=null,bb(t),e)))for(t=0;t<e.length;t++)bb(e[t])}}function ns(e,t){var n=e.stateNode;if(n===null)return null;var a=n[vn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var ol=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qf=!1;if(ol)try{ui={},Object.defineProperty(ui,"passive",{get:function(){qf=!0}}),window.addEventListener("test",ui,ui),window.removeEventListener("test",ui,ui)}catch{qf=!1}var ui,Bl=null,jm=null,Ju=null;function hv(){if(Ju)return Ju;var e,t=jm,n=t.length,a,l="value"in Bl?Bl.value:Bl.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(a=1;a<=i&&t[n-a]===l[o-a];a++);return Ju=l.slice(e,1<a?1-a:void 0)}function Iu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ru(){return!0}function gb(){return!1}function on(e){function t(n,a,l,o,i){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(o):o[r]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Ru:gb,this.isPropagationStopped=gb,this}return Ue(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ru)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ru)},persist:function(){},isPersistent:Ru}),t}var eo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qc=on(eo),xs=Ue({},eo,{view:0,detail:0}),K1=on(xs),tf,nf,Dr,Gc=Ue({},xs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ym,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Dr&&(Dr&&e.type==="mousemove"?(tf=e.screenX-Dr.screenX,nf=e.screenY-Dr.screenY):nf=tf=0,Dr=e),tf)},movementY:function(e){return"movementY"in e?e.movementY:nf}}),vb=on(Gc),F1=Ue({},Gc,{dataTransfer:0}),Q1=on(F1),Z1=Ue({},xs,{relatedTarget:0}),af=on(Z1),$1=Ue({},eo,{animationName:0,elapsedTime:0,pseudoElement:0}),W1=on($1),eC=Ue({},eo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),tC=on(eC),nC=Ue({},eo,{data:0}),yb=on(nC),aC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iC(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=oC[e])?!!t[e]:!1}function Ym(){return iC}var rC=Ue({},xs,{key:function(e){if(e.key){var t=aC[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Iu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?lC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ym,charCode:function(e){return e.type==="keypress"?Iu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Iu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sC=on(rC),uC=Ue({},Gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sb=on(uC),cC=Ue({},eo,{submitter:0}),dC=on(cC),fC=Ue({},xs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ym}),mC=on(fC),pC=Ue({},eo,{propertyName:0,elapsedTime:0,pseudoElement:0}),hC=on(pC),bC=Ue({},Gc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gC=on(bC),vC=Ue({},eo,{newState:0,oldState:0,source:0}),yC=on(vC),SC=[9,13,27,32],Jm=ol&&"CompositionEvent"in window,Pr=null;ol&&"documentMode"in document&&(Pr=document.documentMode);var CC=ol&&"TextEvent"in window&&!Pr,bv=ol&&(!Jm||Pr&&8<Pr&&11>=Pr),Cb=" ",xb=!1;function gv(e,t){switch(e){case"keyup":return SC.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yi=!1;function xC(e,t){switch(e){case"compositionend":return vv(t);case"keypress":return t.which!==32?null:(xb=!0,Cb);case"textInput":return e=t.data,e===Cb&&xb?null:e;default:return null}}function TC(e,t){if(yi)return e==="compositionend"||!Jm&&gv(e,t)?(e=hv(),Ju=jm=Bl=null,yi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return bv&&t.locale!=="ko"?null:t.data;default:return null}}var NC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tb(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!NC[e.type]:t==="textarea"}function yv(e,t,n,a){vi?ki?ki.push(a):ki=[a]:vi=a,t=Hc(t,"onChange"),0<t.length&&(n=new qc("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Xr=null,as=null;function EC(e){py(e,0)}function Pc(e){var t=Ur(e);if(uv(t))return e}function Nb(e,t){if(e==="change")return t}var Sv=!1;ol&&(ol?(Au="oninput"in document,Au||(lf=document.createElement("div"),lf.setAttribute("oninput","return;"),Au=typeof lf.oninput=="function"),ku=Au):ku=!1,Sv=ku&&(!document.documentMode||9<document.documentMode));var ku,Au,lf;function Eb(){Xr&&(Xr.detachEvent("onpropertychange",Cv),as=Xr=null)}function Cv(e){if(e.propertyName==="value"&&Pc(as)){var t=[];yv(t,as,e,Xm(e)),pv(EC,t)}}function wC(e,t,n){e==="focusin"?(Eb(),Xr=t,as=n,Xr.attachEvent("onpropertychange",Cv)):e==="focusout"&&Eb()}function MC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Pc(as)}function RC(e,t){if(e==="click")return Pc(t)}function kC(e,t){if(e==="input"||e==="change")return Pc(t)}function AC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Vn=typeof Object.is=="function"?Object.is:AC;function ls(e,t){if(Vn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Vf.call(t,l)||!Vn(e[l],t[l]))return!1}return!0}function Gf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function wb(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mb(e,t){var n=wb(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=wb(n)}}function xv(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?xv(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Tv(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Gf(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gf(e.document)}return t}function Im(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var OC=ol&&"documentMode"in document&&11>=document.documentMode,Si=null,Pf=null,jr=null,Xf=!1;function Rb(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xf||Si==null||Si!==Gf(a)||(a=Si,"selectionStart"in a&&Im(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),jr&&ls(jr,a)||(jr=a,a=Hc(Pf,"onSelect"),0<a.length&&(t=new qc("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Si)))}function po(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ci={animationend:po("Animation","AnimationEnd"),animationiteration:po("Animation","AnimationIteration"),animationstart:po("Animation","AnimationStart"),transitionrun:po("Transition","TransitionRun"),transitionstart:po("Transition","TransitionStart"),transitioncancel:po("Transition","TransitionCancel"),transitionend:po("Transition","TransitionEnd")},of={},Nv={};ol&&(Nv=document.createElement("div").style,"AnimationEvent"in window||(delete Ci.animationend.animation,delete Ci.animationiteration.animation,delete Ci.animationstart.animation),"TransitionEvent"in window||delete Ci.transitionend.transition);function Vo(e){if(of[e])return of[e];if(!Ci[e])return e;var t=Ci[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Nv)return of[e]=t[n];return e}var Ev=Vo("animationend"),wv=Vo("animationiteration"),Mv=Vo("animationstart"),DC=Vo("transitionrun"),zC=Vo("transitionstart"),BC=Vo("transitioncancel"),Rv=Vo("transitionend"),kv=new Map,jf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");jf.push("scrollEnd");function ba(e,t){kv.set(e,t),Ho(t,[e])}var HC=0;function il(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ha.identifierPrefix;var n=HC++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function kb(e){if(e==null||typeof e=="string")return e;var t=null,n=Vi;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function fl(e,t){return e=kb(e),t=kb(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var pc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Yn=[],xi=0,Km=0;function Xc(){for(var e=xi,t=Km=xi=0;t<e;){var n=Yn[t];Yn[t++]=null;var a=Yn[t];Yn[t++]=null;var l=Yn[t];Yn[t++]=null;var o=Yn[t];if(Yn[t++]=null,a!==null&&l!==null){var i=a.pending;i===null?l.next=l:(l.next=i.next,i.next=l),a.pending=l}o!==0&&Av(n,l,o)}}function jc(e,t,n,a){Yn[xi++]=e,Yn[xi++]=t,Yn[xi++]=n,Yn[xi++]=a,Km|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Fm(e,t,n,a){return jc(e,t,n,a),hc(e)}function _o(e,t){return jc(e,null,null,t),hc(e)}function Av(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(l=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,l&&t!==null&&(l=31-Bn(n),e=o.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),o):null}function hc(e){if(50<es)throw es=0,ac=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ti={};function VC(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hn(e,t,n,a){return new VC(e,t,n,a)}function Qm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function al(e,t){var n=e.alternate;return n===null?(n=hn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ov(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ku(e,t,n,a,l,o){var i=0;if(a=e,typeof a=="function")Qm(a)&&(i=1);else if(typeof a=="string")i=s2(e,n,_a.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Of:return e=hn(31,n,t,l),e.elementType=Of,e.lanes=o,e;case bi:return xo(n.children,l,o,t);case Kg:i=8,l|=24;break;case Rf:return e=hn(12,n,t,l|2),e.elementType=Rf,e.lanes=o,e;case kf:return e=hn(13,n,t,l),e.elementType=kf,e.lanes=o,e;case Af:return e=hn(19,n,t,l),e.elementType=Af,e.lanes=o,e;case T1:case Df:return e=l|32,e=hn(30,n,t,e),e.elementType=Df,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case za:i=10;break e;case Fg:i=9;break e;case _m:i=11;break e;case Lm:i=14;break e;case Al:i=16,a=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),a=null}return t=hn(i,n,t,l),t.elementType=e,t.type=a,t.lanes=o,t}function xo(e,t,n,a){return e=hn(7,e,a,t),e.lanes=n,e}function rf(e,t,n){return e=hn(6,e,null,t),e.lanes=n,e}function Dv(e){var t=hn(18,null,null,0);return t.stateNode=e,t}function sf(e,t,n){return t=hn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ab=new WeakMap;function Fn(e,t){if(typeof e=="object"&&e!==null){var n=Ab.get(e);return n!==void 0?n:(t={value:e,source:t,stack:sb(t)},Ab.set(e,t),t)}return{value:e,source:t,stack:sb(t)}}var Ni=[],Ei=0,bc=null,os=0,Jn=[],In=0,Fl=null,Ha=1,Va="";function tl(e,t){Ni[Ei++]=os,Ni[Ei++]=bc,bc=e,os=t}function zv(e,t,n){Jn[In++]=Ha,Jn[In++]=Va,Jn[In++]=Fl,Fl=e;var a=Ha;e=Va;var l=32-Bn(a)-1;a&=~(1<<l),n+=1;var o=32-Bn(t)+l;if(30<o){var i=l-l%5;o=(a&(1<<i)-1).toString(32),a>>=i,l-=i,Ha=1<<32-Bn(t)+l|n<<l|a,Va=o+e}else Ha=1<<o|n<<l|a,Va=e}function Yc(e){e.return!==null&&(tl(e,1),zv(e,1,0))}function Zm(e){for(;e===bc;)bc=Ni[--Ei],Ni[Ei]=null,os=Ni[--Ei],Ni[Ei]=null;for(;e===Fl;)Fl=Jn[--In],Jn[In]=null,Va=Jn[--In],Jn[In]=null,Ha=Jn[--In],Jn[In]=null}function Bv(e,t){Jn[In++]=Ha,Jn[In++]=Va,Jn[In++]=Fl,Ha=t.id,Va=t.overflow,Fl=e}var Ot=null,je=null,pe=!1,ql=null,Qn=!1,Yf=Error(z(519));function Ql(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw is(Fn(t,e)),Yf}function Ob(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Vt]=e,t[vn]=a,n){case"dialog":ge("cancel",t),ge("close",t);break;case"iframe":case"object":case"embed":ge("load",t);break;case"video":case"audio":for(n=0;n<cs.length;n++)ge(cs[n],t);break;case"source":ge("error",t);break;case"img":case"image":case"link":ge("error",t),ge("load",t);break;case"details":ge("toggle",t);break;case"input":ge("invalid",t),cv(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ge("invalid",t);break;case"textarea":ge("invalid",t),fv(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||by(t.textContent,n)?(a.popover!=null&&(ge("beforetoggle",t),ge("toggle",t)),a.onScroll!=null&&ge("scroll",t),a.onScrollEnd!=null&&ge("scrollend",t),a.onClick!=null&&(t.onclick=Ba),t=!0):t=!1,t||Ql(e,!0)}function gc(e){for(Ot=e.return;Ot;)switch(Ot.tag){case 5:case 31:case 13:Qn=!1;return;case 27:case 3:Qn=!0;return;default:Ot=Ot.return}}function ci(e){if(e!==Ot)return!1;if(!pe)return gc(e),pe=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||km(e.type,e.memoizedProps)),n=!n),n&&je&&Ql(e),gc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));je=Mg(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));je=Mg(e)}else t===27?(t=je,to(e.type)?(e=zm,zm=null,je=e):je=t):je=Ot?Zn(e.stateNode.nextSibling):null;return!0}function wo(){je=Ot=null,pe=!1}function uf(){var e=ql;return e!==null&&(mn===null?mn=e:mn.push.apply(mn,e),ql=null),e}function is(e){ql===null?ql=[e]:ql.push(e)}var Jf=qa(null),Lo=null,nl=null;function Hl(e,t,n){Ye(Jf,t._currentValue),t._currentValue=n}function ll(e){e._currentValue=Jf.current,Lt(Jf)}function Fu(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function If(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var o=l.dependencies;if(o!==null){var i=l.child;o=o.firstContext;e:for(;o!==null;){var r=o;o=l;for(var s=0;s<t.length;s++)if(r.context===t[s]){o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),Fu(o.return,n,e),a||(i=null);break e}o=r.next}}else if(l.tag===18){if(i=l.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Fu(i,n,e),i=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,i=l.alternate,i!==null&&(i.lanes|=n),Fu(l.return,n,e),i=l.child,i=i!==null?i.sibling:null):i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===e){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}}function Mo(e,t,n,a){e=null;for(var l=t,o=!1;l!==null;){if(!o){if((l.flags&524288)!==0)o=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var i=l.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var r=l.type;Vn(l.pendingProps.value,i.value)||(e!==null?e.push(r):e=[r])}}else if(l===uc.current){if(i=l.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Ii):e=[Ii])}l=l.return}return e!==null&&If(t,e,n,a),t.flags|=262144,e!==null}function vc(e){for(e=e.firstContext;e!==null;){if(!Vn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ro(e){Lo=e,nl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _t(e){return Hv(Lo,e)}function Ou(e,t){return Lo===null&&Ro(e),Hv(e,t)}function Hv(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},nl===null){if(e===null)throw Error(z(308));nl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else nl=nl.next=t;return n}var _C=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},LC=Tt.unstable_scheduleCallback,UC=Tt.unstable_NormalPriority,bt={$$typeof:za,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $m(){return{controller:new _C,data:new Map,refCount:0}}function Ts(e){e.refCount--,e.refCount===0&&LC(UC,function(){e.controller.abort()})}function Db(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var qr=null;function qC(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Yr=null,Kf=0,ko=0,Ai=null;function GC(e,t){if(Yr===null){var n=Yr=[];Kf=0,ko=wp(),Ai={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Kf++,t.then(zb,zb),t}function zb(){if(--Kf===0&&(qr=null,Yr!==null)){Ai!==null&&(Ai.status="fulfilled");var e=Yr;Yr=null,ko=0,Ai=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function PC(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var Bb=ne.S;ne.S=function(e,t){if(W0=Dn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&GC(e,t),qr!==null)for(var n=ji;n!==null;)Db(n,qr),n=n.next;if(n=e.types,n!==null){for(var a=ji;a!==null;)Db(a,n),a=a.next;if(ko!==0){a=qr,a===null&&(a=qr=[]);for(var l=0;l<n.length;l++){var o=n[l];a.indexOf(o)===-1&&a.push(o)}}}Bb!==null&&Bb(e,t)};var To=qa(null);function Wm(){var e=To.current;return e!==null?e:Le.pooledCache}function Qu(e,t){t===null?Ye(To,To.current):Ye(To,t.pool)}function Vv(){var e=Wm();return e===null?null:{parent:bt._currentValue,pool:e}}var $i=Error(z(460)),ep=Error(z(474)),Jc=Error(z(542)),yc={then:function(){}};function Hb(e){return e=e.status,e==="fulfilled"||e==="rejected"}function _v(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ba,Ba),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,_b(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(Ba,Ba);else{if(e=Le,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,_b(e),e}throw No=t,$i}}function go(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(No=n,$i):n}}var No=null;function Vb(){if(No===null)throw Error(z(459));var e=No;return No=null,e}function _b(e){if(e===$i||e===Jc)throw Error(z(483))}var Oi=null,rs=0;function Du(e){var t=rs;return rs+=1,Oi===null&&(Oi=[]),_v(Oi,e,t)}function Ml(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zu(e,t){throw t.$$typeof===x1?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Lv(e){function t(h,b){if(e){var C=h.deletions;C===null?(h.deletions=[b],h.flags|=16):C.push(b)}}function n(h,b){if(!e)return null;for(;b!==null;)t(h,b),b=b.sibling;return null}function a(h){for(var b=new Map;h!==null;)h.key===null?b.set(h.index,h):b.set(h.key,h),h=h.sibling;return b}function l(h,b){return h=al(h,b),h.index=0,h.sibling=null,h}function o(h,b,C){return h.index=C,e?(C=h.alternate,C!==null?(C=C.index,C<b?(h.flags|=2,b):C):(h.flags|=134217730,b)):(h.flags|=1048576,b)}function i(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function r(h,b,C,y){return b===null||b.tag!==6?(b=rf(C,h.mode,y),b.return=h,b):(b=l(b,C),b.return=h,b)}function s(h,b,C,y){var E=C.type;return E===bi?(h=c(h,b,C.props.children,y,C.key),Ml(h,C),h):b!==null&&(b.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Al&&go(E)===b.type)?(b=l(b,C.props),Ml(b,C),b.return=h,b):(b=Ku(C.type,C.key,C.props,null,h.mode,y),Ml(b,C),b.return=h,b)}function u(h,b,C,y){return b===null||b.tag!==4||b.stateNode.containerInfo!==C.containerInfo||b.stateNode.implementation!==C.implementation?(b=sf(C,h.mode,y),b.return=h,b):(b=l(b,C.children||[]),b.return=h,b)}function c(h,b,C,y,E){return b===null||b.tag!==7?(b=xo(C,h.mode,y,E),b.return=h,b):(b=l(b,C),b.return=h,b)}function p(h,b,C){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=rf(""+b,h.mode,C),b.return=h,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Tu:return C=Ku(b.type,b.key,b.props,null,h.mode,C),Ml(C,b),C.return=h,C;case _r:return b=sf(b,h.mode,C),b.return=h,b;case Al:return b=go(b),p(h,b,C)}if(Lr(b)||Or(b))return b=xo(b,h.mode,C,null),b.return=h,b;if(typeof b.then=="function")return p(h,Du(b),C);if(b.$$typeof===za)return p(h,Ou(h,b),C);zu(h,b)}return null}function f(h,b,C,y){var E=b!==null?b.key:null;if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return E!==null?null:r(h,b,""+C,y);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case Tu:return C.key===E?s(h,b,C,y):null;case _r:return C.key===E?u(h,b,C,y):null;case Al:return C=go(C),f(h,b,C,y)}if(Lr(C)||Or(C))return E!==null?null:c(h,b,C,y,null);if(typeof C.then=="function")return f(h,b,Du(C),y);if(C.$$typeof===za)return f(h,b,Ou(h,C),y);zu(h,C)}return null}function m(h,b,C,y,E){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(C)||null,r(b,h,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Tu:return h=h.get(y.key===null?C:y.key)||null,s(b,h,y,E);case _r:return h=h.get(y.key===null?C:y.key)||null,u(b,h,y,E);case Al:return y=go(y),m(h,b,C,y,E)}if(Lr(y)||Or(y))return h=h.get(C)||null,c(b,h,y,E,null);if(typeof y.then=="function")return m(h,b,C,Du(y),E);if(y.$$typeof===za)return m(h,b,C,Ou(b,y),E);zu(b,y)}return null}function v(h,b,C,y){for(var E=null,R=null,A=b,M=b=0,g=null;A!==null&&M<C.length;M++){A.index>M?(g=A,A=null):g=A.sibling;var S=f(h,A,C[M],y);if(S===null){A===null&&(A=g);break}e&&A&&S.alternate===null&&t(h,A),b=o(S,b,M),R===null?E=S:R.sibling=S,R=S,A=g}if(M===C.length)return n(h,A),pe&&tl(h,M),E;if(A===null){for(;M<C.length;M++)A=p(h,C[M],y),A!==null&&(b=o(A,b,M),R===null?E=A:R.sibling=A,R=A);return pe&&tl(h,M),E}for(A=a(A);M<C.length;M++)g=m(A,h,M,C[M],y),g!==null&&(e&&(S=g.alternate,S!==null&&A.delete(S.key===null?M:S.key)),b=o(g,b,M),R===null?E=g:R.sibling=g,R=g);return e&&A.forEach(function(x){return t(h,x)}),pe&&tl(h,M),E}function T(h,b,C,y){if(C==null)throw Error(z(151));for(var E=null,R=null,A=b,M=b=0,g=null,S=C.next();A!==null&&!S.done;M++,S=C.next()){A.index>M?(g=A,A=null):g=A.sibling;var x=f(h,A,S.value,y);if(x===null){A===null&&(A=g);break}e&&A&&x.alternate===null&&t(h,A),b=o(x,b,M),R===null?E=x:R.sibling=x,R=x,A=g}if(S.done)return n(h,A),pe&&tl(h,M),E;if(A===null){for(;!S.done;M++,S=C.next())S=p(h,S.value,y),S!==null&&(b=o(S,b,M),R===null?E=S:R.sibling=S,R=S);return pe&&tl(h,M),E}for(A=a(A);!S.done;M++,S=C.next())S=m(A,h,M,S.value,y),S!==null&&(e&&(g=S.alternate,g!==null&&A.delete(g.key===null?M:g.key)),b=o(S,b,M),R===null?E=S:R.sibling=S,R=S);return e&&A.forEach(function(B){return t(h,B)}),pe&&tl(h,M),E}function N(h,b,C,y){if(typeof C=="object"&&C!==null&&C.type===bi&&C.key===null&&C.props.ref===void 0&&(C=C.props.children),typeof C=="object"&&C!==null){switch(C.$$typeof){case Tu:e:{for(var E=C.key;b!==null;){if(b.key===E){if(E=C.type,E===bi){if(b.tag===7){n(h,b.sibling),y=l(b,C.props.children),Ml(y,C),y.return=h,h=y;break e}}else if(b.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Al&&go(E)===b.type){n(h,b.sibling),y=l(b,C.props),Ml(y,C),y.return=h,h=y;break e}n(h,b);break}else t(h,b);b=b.sibling}C.type===bi?(y=xo(C.props.children,h.mode,y,C.key),Ml(y,C),y.return=h,h=y):(y=Ku(C.type,C.key,C.props,null,h.mode,y),Ml(y,C),y.return=h,h=y)}return i(h);case _r:e:{for(E=C.key;b!==null;){if(b.key===E)if(b.tag===4&&b.stateNode.containerInfo===C.containerInfo&&b.stateNode.implementation===C.implementation){n(h,b.sibling),y=l(b,C.children||[]),y.return=h,h=y;break e}else{n(h,b);break}else t(h,b);b=b.sibling}y=sf(C,h.mode,y),y.return=h,h=y}return i(h);case Al:return C=go(C),N(h,b,C,y)}if(Lr(C))return v(h,b,C,y);if(Or(C)){if(E=Or(C),typeof E!="function")throw Error(z(150));return C=E.call(C),T(h,b,C,y)}if(typeof C.then=="function")return N(h,b,Du(C),y);if(C.$$typeof===za)return N(h,b,Ou(h,C),y);zu(h,C)}return typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint"?(C=""+C,b!==null&&b.tag===6?(n(h,b.sibling),y=l(b,C),y.return=h,h=y):(n(h,b),y=rf(C,h.mode,y),y.return=h,h=y),i(h)):n(h,b)}return function(h,b,C,y){try{rs=0;var E=N(h,b,C,y);return Oi=null,E}catch(A){if(A===$i||A===Jc)throw A;var R=hn(29,A,null,h.mode);return R.lanes=y,R.return=h,R}}}var Ao=Lv(!0),Uv=Lv(!1),Ol=!1;function tp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ff(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Gl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Pl(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Ee&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=hc(e),Av(e,null,n),t}return jc(e,a,t,n),hc(e)}function Jr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,nv(e,n)}}function cf(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Qf=!1;function Ir(){if(Qf){var e=Ai;if(e!==null)throw e}}function Kr(e,t,n,a){Qf=!1;var l=e.updateQueue;Ol=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,r=l.shared.pending;if(r!==null){l.shared.pending=null;var s=r,u=s.next;s.next=null,i===null?o=u:i.next=u,i=s;var c=e.alternate;c!==null&&(c=c.updateQueue,r=c.lastBaseUpdate,r!==i&&(r===null?c.firstBaseUpdate=u:r.next=u,c.lastBaseUpdate=s))}if(o!==null){var p=l.baseState;i=0,c=u=s=null,r=o;do{var f=r.lane&-536870913,m=f!==r.lane;if(m?(Se&f)===f:(a&f)===f){f!==0&&f===ko&&(Qf=!0),c!==null&&(c=c.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var v=e,T=r;f=t;var N=n;switch(T.tag){case 1:if(v=T.payload,typeof v=="function"){p=v.call(N,p,f);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=T.payload,f=typeof v=="function"?v.call(N,p,f):v,f==null)break e;p=Ue({},p,f);break e;case 2:Ol=!0}}f=r.callback,f!==null&&(e.flags|=64,m&&(e.flags|=8192),m=l.callbacks,m===null?l.callbacks=[f]:m.push(f))}else m={lane:f,tag:r.tag,payload:r.payload,callback:r.callback,next:null},c===null?(u=c=m,s=p):c=c.next=m,i|=f;if(r=r.next,r===null){if(r=l.shared.pending,r===null)break;m=r,r=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(!0);c===null&&(s=p),l.baseState=s,l.firstBaseUpdate=u,l.lastBaseUpdate=c,o===null&&(l.shared.lanes=0),Wl|=i,e.lanes=i,e.memoizedState=p}}function qv(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function Gv(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)qv(n[e],t)}var Zl=qa(null),Sc=qa(0);function Lb(e,t){e=cl,Ye(Sc,e),Ye(Zl,t),cl=e|t.baseLanes}function Zf(){Ye(Sc,cl),Ye(Zl,Zl.current)}function np(){cl=Sc.current,Lt(Zl),Lt(Sc)}var Gt=qa(null),Ft=null;function Xl(e){var t=e.alternate;Ye(Ut,Ut.current&1),Ye(Gt,e),Ft===null&&(t===null||Zl.current!==null||t.memoizedState!==null)&&(Ft=e)}function $f(e){Ye(Ut,Ut.current),Ye(Gt,e),Ft===null&&(Ft=e)}function Pv(e){e.tag===22?(Ye(Ut,Ut.current),Ye(Gt,e),Ft===null&&(Ft=e)):jl()}function jl(){Ye(Ut,Ut.current),Ye(Gt,Gt.current)}function kn(e){Lt(Gt),Ft===e&&(Ft=null),Lt(Ut)}var Ut=qa(0);function ss(e,t){Ye(Gt,Gt.current),Ye(Ut,t)}function ap(e){Lt(Ut),Lt(Gt),Ft===e&&(Ft=null)}function Cc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Dm(n)||Ap(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var rl=0,ie=null,Ve=null,ht=null,xc=!1,Di=!1,Oo=!1,Tc=0,us=0,zi=null,XC=0;function ot(){throw Error(z(321))}function lp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Vn(e[n],t[n]))return!1;return!0}function op(e,t,n,a,l,o){return rl=o,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ne.H=e===null||e.memoizedState===null?y0:S0,Oo=!1,o=n(a,l),Oo=!1,Di&&(o=jv(t,n,a,l)),Xv(e),o}function Xv(e){ne.H=Nc;var t=Ve!==null&&Ve.next!==null;if(rl=0,ht=Ve=ie=null,xc=!1,us=0,zi=null,t)throw Error(z(300));e===null||gt||(e=e.dependencies,e!==null&&vc(e)&&(gt=!0))}function jv(e,t,n,a){ie=e;var l=0;do{if(Di&&(zi=null),us=0,Di=!1,25<=l)throw Error(z(301));if(l+=1,ht=Ve=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}ne.H=ZC,o=t(n,a)}while(Di);return o}function jC(){var e=ne.H,t=e.useState()[0];return t=typeof t.then=="function"?Ns(t):t,e=e.useState()[0],(Ve!==null?Ve.memoizedState:null)!==e&&(ie.flags|=1024),t}function ip(){var e=Tc!==0;return Tc=0,e}function rp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function sp(e){if(xc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}xc=!1}rl=0,ht=Ve=ie=null,Di=!1,us=Tc=0,zi=null}function ln(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ht===null?ie.memoizedState=ht=e:ht=ht.next=e,ht}function dt(){if(Ve===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=Ve.next;var t=ht===null?ie.memoizedState:ht.next;if(t!==null)ht=t,Ve=e;else{if(e===null)throw ie.alternate===null?Error(z(467)):Error(z(310));Ve=e,e={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},ht===null?ie.memoizedState=ht=e:ht=ht.next=e}return ht}function Ic(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ns(e){var t=us;return us+=1,zi===null&&(zi=[]),e=_v(zi,e,t),t=ie,(ht===null?t.memoizedState:ht.next)===null&&(t=t.alternate,ne.H=t===null||t.memoizedState===null?y0:S0),e}function Kc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ns(e);if(e.$$typeof===E1)return;if(e.$$typeof===za)return _t(e)}throw Error(z(438,String(e)))}function up(e){var t=null,n=ie.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ie.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Ic(),ie.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=N1;return t.index++,n}function sl(e,t){return typeof t=="function"?t(e):t}function Zu(e){var t=dt();return cp(t,Ve,e)}function cp(e,t,n){var a=e.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=n;var l=e.baseQueue,o=a.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}t.baseQueue=l=o,a.pending=null}if(o=e.baseState,l===null)e.memoizedState=o;else{t=l.next;var r=i=null,s=null,u=t,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(Se&p)===p:(rl&p)===p){var f=u.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===ko&&(c=!0);else if((rl&f)===f){u=u.next,f===ko&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(r=s=p,i=o):s=s.next=p,ie.lanes|=f,Wl|=f;p=u.action,Oo&&n(o,p),o=u.hasEagerState?u.eagerState:n(o,p)}else f={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(r=s=f,i=o):s=s.next=f,ie.lanes|=p,Wl|=p;u=u.next}while(u!==null&&u!==t);if(s===null?i=o:s.next=r,!Vn(o,e.memoizedState)&&(gt=!0,c&&(n=Ai,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,a.lastRenderedState=o}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function df(e){var t=dt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);Vn(o,t.memoizedState)||(gt=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function Yv(e,t,n){var a=ie,l=dt(),o=pe;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!Vn((Ve||l).memoizedState,n);if(i&&(l.memoizedState=n,gt=!0),l=l.queue,dp(Kv.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||i||ht!==null&&(ht.memoizedState.tag&1)!==0,qi(e?9:8,{destroy:void 0},Iv.bind(null,a,l,n,t),null),e){if(a.flags|=2048,Le===null)throw Error(z(349));o||(rl&127)!==0||Jv(a,t,n)}return n}function Jv(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ie.updateQueue,t===null?(t=Ic(),ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Iv(e,t,n,a){t.value=n,t.getSnapshot=a,Fv(t)&&Qv(e)}function Kv(e,t,n){return n(function(){Fv(t)&&Qv(e)})}function Fv(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Vn(e,n)}catch{return!0}}function Qv(e){var t=_o(e,2);t!==null&&bn(t,e,2)}function Wf(e){var t=ln();if(typeof e=="function"){var n=e;if(e=n(),Oo){zl(!0);try{n()}finally{zl(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sl,lastRenderedState:e},t}function Zv(e,t,n,a){return e.baseState=n,cp(e,Ve,typeof a=="function"?a:sl)}function YC(e,t,n,a,l){if(Qc(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};ne.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,$v(t,o)):(o.next=n.next,t.pending=n.next=o)}}function $v(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var o=ne.T,i={};i.types=o!==null?o.types:null,ne.T=i;try{var r=n(l,a),s=ne.S;s!==null&&s(i,r),Ub(e,t,r)}catch(u){em(e,t,u)}finally{o!==null&&i.types!==null&&(o.types=i.types),ne.T=o}}else try{o=n(l,a),Ub(e,t,o)}catch(u){em(e,t,u)}}function Ub(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){qb(e,t,a)},function(a){return em(e,t,a)}):qb(e,t,n)}function qb(e,t,n){t.status="fulfilled",t.value=n,Wv(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,$v(e,n)))}function em(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Wv(t),t=t.next;while(t!==a)}e.action=null}function Wv(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function e0(e,t){return t}function Gb(e,t){if(pe){var n=Le.formState;if(n!==null){e:{var a=ie;if(pe){if(je){t:{for(var l=je,o=Qn;l.nodeType!==8;){if(!o){l=null;break t}if(l=Zn(l.nextSibling),l===null){l=null;break t}}o=l.data,l=o==="F!"||o==="F"?l:null}if(l){je=Zn(l.nextSibling),a=l.data==="F!";break e}}Ql(a)}a=!1}a&&(t=n[0])}}return n=ln(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e0,lastRenderedState:t},n.queue=a,n=b0.bind(null,ie,a),a.dispatch=n,a=Wf(!1),o=hp.bind(null,ie,!1,a.queue),a=ln(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=YC.bind(null,ie,l,o,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Pb(e){var t=dt();return t0(t,Ve,e)}function t0(e,t,n){if(t=cp(e,t,e0)[0],e=Zu(sl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Ns(t)}catch(i){throw i===$i?Jc:i}else a=t;t=dt();var l=t.queue,o=l.dispatch;return n!==t.memoizedState&&(ie.flags|=2048,qi(9,{destroy:void 0},JC.bind(null,l,n),null)),[a,o,e]}function JC(e,t){e.action=t}function Xb(e){var t=dt(),n=Ve;if(n!==null)return t0(t,n,e);dt(),t=t.memoizedState,n=dt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function qi(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ie.updateQueue,t===null&&(t=Ic(),ie.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function n0(){return dt().memoizedState}function $u(e,t,n,a){var l=ln();ie.flags|=e,l.memoizedState=qi(1|t,{destroy:void 0},n,a===void 0?null:a)}function Fc(e,t,n,a){var l=dt();a=a===void 0?null:a;var o=l.memoizedState.inst;Ve!==null&&a!==null&&lp(a,Ve.memoizedState.deps)?l.memoizedState=qi(t,o,n,a):(ie.flags|=e,l.memoizedState=qi(1|t,o,n,a))}function jb(e,t){$u(8390656,8,e,t)}function dp(e,t){Fc(2048,8,e,t)}function IC(e){ie.flags|=4;var t=ie.updateQueue;if(t===null)t=Ic(),ie.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function a0(e){var t=dt().memoizedState;return IC({ref:t,nextImpl:e}),function(){if((Ee&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function l0(e,t){return Fc(4,2,e,t)}function o0(e,t){return Fc(4,4,e,t)}function i0(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function r0(e,t,n){n=n!=null?n.concat([e]):null,Fc(4,4,i0.bind(null,t,e),n)}function fp(){}function s0(e,t){var n=dt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&lp(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function u0(e,t){var n=dt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&lp(t,a[1]))return a[0];if(a=e(),Oo){zl(!0);try{e()}finally{zl(!1)}}return n.memoizedState=[a,t],a}function mp(e,t,n){return n===void 0||(rl&1073741824)!==0&&(Se&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=ty(),ie.lanes|=e,Wl|=e,n)}function c0(e,t,n,a){return Vn(n,t)?n:Zl.current!==null?(e=mp(e,n,a),Vn(e,t)||(gt=!0),e):(rl&106)===0||(rl&1073741824)!==0&&(Se&261930)===0?(gt=!0,e.memoizedState=n):(e=ty(),ie.lanes|=e,Wl|=e,t)}function d0(e,t,n,a,l){var o=we.p;we.p=o!==0&&8>o?o:8;var i=ne.T,r={};r.types=i!==null?i.types:null,ne.T=r,hp(e,!1,t,n);try{var s=l(),u=ne.S;if(u!==null&&u(r,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=PC(s,a);Fr(e,t,c,Hn(e))}else Fr(e,t,a,Hn(e))}catch(p){Fr(e,t,{then:function(){},status:"rejected",reason:p},Hn())}finally{we.p=o,i!==null&&r.types!==null&&(i.types=r.types),ne.T=i}}function KC(){}function tm(e,t,n,a){if(e.tag!==5)throw Error(z(476));var l=f0(e).queue;d0(e,l,t,Co,n===null?KC:function(){return m0(e),n(a)})}function f0(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Co,baseState:Co,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sl,lastRenderedState:Co},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sl,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function m0(e){var t=f0(e);t.next===null&&(t=e.alternate.memoizedState),Fr(e,t.next.queue,{},Hn())}function pp(){return _t(Ii)}function p0(){return dt().memoizedState}function h0(){return dt().memoizedState}function FC(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Hn();e=Gl(n);var a=Pl(t,e,n);a!==null&&(bn(a,t,n),Jr(a,t,n)),t={cache:$m()},e.payload=t;return}t=t.return}}function QC(e,t,n){var a=Hn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Qc(e)?g0(t,n):(n=Fm(e,t,n,a),n!==null&&(bn(n,e,a),v0(n,t,a)))}function b0(e,t,n){var a=Hn();Fr(e,t,n,a)}function Fr(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Qc(e))g0(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,r=o(i,n);if(l.hasEagerState=!0,l.eagerState=r,Vn(r,i))return jc(e,t,l,0),Le===null&&Xc(),!1}catch{}if(n=Fm(e,t,l,a),n!==null)return bn(n,e,a),v0(n,t,a),!0}return!1}function hp(e,t,n,a){if(a={lane:2,revertLane:wp(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Qc(e)){if(t)throw Error(z(479))}else t=Fm(e,n,a,2),t!==null&&bn(t,e,2)}function Qc(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function g0(e,t){Di=xc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function v0(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,nv(e,n)}}var Nc={readContext:_t,use:Kc,useCallback:ot,useContext:ot,useEffect:ot,useImperativeHandle:ot,useLayoutEffect:ot,useInsertionEffect:ot,useMemo:ot,useReducer:ot,useRef:ot,useState:ot,useDebugValue:ot,useDeferredValue:ot,useTransition:ot,useSyncExternalStore:ot,useId:ot,useHostTransitionStatus:ot,useFormState:ot,useActionState:ot,useOptimistic:ot,useMemoCache:ot,useCacheRefresh:ot,useEffectEvent:ot},y0={readContext:_t,use:Kc,useCallback:function(e,t){return ln().memoizedState=[e,t===void 0?null:t],e},useContext:_t,useEffect:jb,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,$u(4194308,4,i0.bind(null,t,e),n)},useLayoutEffect:function(e,t){return $u(4194308,4,e,t)},useInsertionEffect:function(e,t){$u(4,2,e,t)},useMemo:function(e,t){var n=ln();t=t===void 0?null:t;var a=e();if(Oo){zl(!0);try{e()}finally{zl(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=ln();if(n!==void 0){var l=n(t);if(Oo){zl(!0);try{n(t)}finally{zl(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=QC.bind(null,ie,e),[a.memoizedState,e]},useRef:function(e){var t=ln();return e={current:e},t.memoizedState=e},useState:function(e){e=Wf(e);var t=e.queue,n=b0.bind(null,ie,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:fp,useDeferredValue:function(e,t){var n=ln();return mp(n,e,t)},useTransition:function(){var e=Wf(!1);return e=d0.bind(null,ie,e.queue,!0,!1),ln().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ie,l=ln();if(pe){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Le===null)throw Error(z(349));(Se&127)!==0||Jv(a,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,jb(Kv.bind(null,a,o,e),[e]),a.flags|=2048,qi(9,{destroy:void 0},Iv.bind(null,a,o,n,t),null),n},useId:function(){var e=ln(),t=Le.identifierPrefix;if(pe){var n=Va,a=Ha;n=(a&~(1<<32-Bn(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Tc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=XC++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:pp,useFormState:Gb,useActionState:Gb,useOptimistic:function(e){var t=ln();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=hp.bind(null,ie,!0,n),n.dispatch=t,[e,t]},useMemoCache:up,useCacheRefresh:function(){return ln().memoizedState=FC.bind(null,ie)},useEffectEvent:function(e){var t=ln(),n={impl:e};return t.memoizedState=n,function(){if((Ee&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},S0={readContext:_t,use:Kc,useCallback:s0,useContext:_t,useEffect:dp,useImperativeHandle:r0,useInsertionEffect:l0,useLayoutEffect:o0,useMemo:u0,useReducer:Zu,useRef:n0,useState:function(){return Zu(sl)},useDebugValue:fp,useDeferredValue:function(e,t){var n=dt();return c0(n,Ve.memoizedState,e,t)},useTransition:function(){var e=Zu(sl)[0],t=dt().memoizedState;return[typeof e=="boolean"?e:Ns(e),t]},useSyncExternalStore:Yv,useId:p0,useHostTransitionStatus:pp,useFormState:Pb,useActionState:Pb,useOptimistic:function(e,t){var n=dt();return Zv(n,Ve,e,t)},useMemoCache:up,useCacheRefresh:h0,useEffectEvent:a0},ZC={readContext:_t,use:Kc,useCallback:s0,useContext:_t,useEffect:dp,useImperativeHandle:r0,useInsertionEffect:l0,useLayoutEffect:o0,useMemo:u0,useReducer:df,useRef:n0,useState:function(){return df(sl)},useDebugValue:fp,useDeferredValue:function(e,t){var n=dt();return Ve===null?mp(n,e,t):c0(n,Ve.memoizedState,e,t)},useTransition:function(){var e=df(sl)[0],t=dt().memoizedState;return[typeof e=="boolean"?e:Ns(e),t]},useSyncExternalStore:Yv,useId:p0,useHostTransitionStatus:pp,useFormState:Xb,useActionState:Xb,useOptimistic:function(e,t){var n=dt();return Ve!==null?Zv(n,Ve,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:up,useCacheRefresh:h0,useEffectEvent:a0};function ff(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Ue({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var nm={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Hn(),l=Gl(a);l.payload=t,n!=null&&(l.callback=n),t=Pl(e,l,a),t!==null&&(bn(t,e,a),Jr(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Hn(),l=Gl(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Pl(e,l,a),t!==null&&(bn(t,e,a),Jr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Hn(),a=Gl(n);a.tag=2,t!=null&&(a.callback=t),t=Pl(e,a,n),t!==null&&(bn(t,e,n),Jr(t,e,n))}};function Yb(e,t,n,a,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,i):t.prototype&&t.prototype.isPureReactComponent?!ls(n,a)||!ls(l,o):!0}function Jb(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&nm.enqueueReplaceState(t,t.state,null)}function Do(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Ue({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function C0(e){pc(e)}function x0(e){console.error(e)}function T0(e){pc(e)}function Ec(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Ib(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function am(e,t,n){return n=Gl(n),n.tag=3,n.payload={element:null},n.callback=function(){Ec(e,t)},n}function N0(e){return e=Gl(e),e.tag=3,e}function E0(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var o=a.value;e.payload=function(){return l(o)},e.callback=function(){Ib(t,n,a)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Ib(t,n,a),typeof l!="function"&&(Yl===null?Yl=new Set([this]):Yl.add(this));var r=a.stack;this.componentDidCatch(a.value,{componentStack:r!==null?r:""})})}function $C(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Mo(t,n,l,!0),n=Gt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ft===null?zc():n.alternate===null&&it===0&&(it=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===yc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),yf(e,a,l)),!1;case 22:return n.flags|=65536,a===yc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),yf(e,a,l)),!1}throw Error(z(435,n.tag))}return yf(e,a,l),zc(),!1}if(pe)return t=Gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Yf&&(e=Error(z(422),{cause:a}),is(Fn(e,n)))):(a!==Yf&&(t=Error(z(423),{cause:a}),is(Fn(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=Fn(a,n),l=am(e.stateNode,a,l),cf(e,l),it!==4&&(it=2)),!1;var o=Error(z(520),{cause:a});if(o=Fn(o,n),Wr===null?Wr=[o]:Wr.push(o),it!==4&&(it=2),t===null)return!0;a=Fn(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=am(n.stateNode,a,e),cf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Yl===null||!Yl.has(o))))return n.flags|=65536,l&=-l,n.lanes|=l,l=N0(l),E0(l,e,n,a),cf(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var bp=Error(z(461)),gt=!1;function Ct(e,t,n,a){t.child=e===null?Uv(t,null,n,a):Ao(t,e.child,n,a)}function Kb(e,t,n,a,l){n=n.render;var o=t.ref;if("ref"in a){var i={};for(var r in a)r!=="ref"&&(i[r]=a[r])}else i=a;return Ro(t),a=op(e,t,n,i,o,l),r=ip(),e!==null&&!gt?(rp(e,t,l),ul(e,t,l)):(pe&&r&&Yc(t),t.flags|=1,Ct(e,t,a,l),t.child)}function Fb(e,t,n,a,l){if(e===null){var o=n.type;return typeof o=="function"&&!Qm(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,w0(e,t,o,a,l)):(e=Ku(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!vp(e,l)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:ls,n(i,a)&&e.ref===t.ref)return ul(e,t,l)}return t.flags|=1,e=al(o,a),e.ref=t.ref,e.return=t,t.child=e}function w0(e,t,n,a,l){if(e!==null){var o=e.memoizedProps;if(ls(o,a)&&e.ref===t.ref)if(gt=!1,t.pendingProps=a=o,vp(e,l))(e.flags&131072)!==0&&(gt=!0);else return t.lanes=e.lanes,ul(e,t,l)}return lm(e,t,n,a,l)}function M0(e,t,n,a){var l=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~o}else a=0,t.child=null;return Qb(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qu(t,o!==null?o.cachePool:null),o!==null?Lb(t,o):Zf(),Pv(t);else return a=t.lanes=536870912,Qb(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(Qu(t,o.cachePool),Lb(t,o),jl(),t.memoizedState=null):(e!==null&&Qu(t,null),Zf(),jl());return Ct(e,t,l,n),t.child}function Qr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Qb(e,t,n,a,l){var o=Wm();return o=o===null?null:{parent:bt._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&Qu(t,null),Zf(),Pv(t),e!==null&&Mo(e,t,a,!0),t.childLanes=l,null}function Wu(e,t){return t=Zc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Zb(e,t,n){return Ao(t,e.child,null,n),e=Wu(t,t.pendingProps),e.flags|=2,kn(t),t.memoizedState=null,e}function WC(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(pe){if(a.mode==="hidden")return e=Wu(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Qr(null,e);if($f(t),(e=je)?(e=My(e,Qn),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Fl!==null?{id:Ha,overflow:Va}:null,retryLane:536870912,hydrationErrors:null},n=Dv(e),n.return=t,t.child=n,Ot=t,je=null)):e=null,e===null)throw Ql(t);return t.lanes=536870912,null}return Wu(t,a)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if($f(t),l)if(t.flags&256)t.flags&=-257,t=Zb(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(gt||Mo(e,t,n,!1),l=(n&e.childLanes)!==0,gt||l){if(Zl.current===null){if(a=Le,a!==null&&(i=av(a,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,_o(e,i),bn(a,e,i),bp;zc()}t=Zb(e,t,n)}else e=o.treeContext,je=Zn(i.nextSibling),Ot=t,pe=!0,ql=null,Qn=!1,e!==null&&Bv(t,e),t=Wu(t,a),t.flags|=134221824;return t}return e=al(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function fi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function lm(e,t,n,a,l){return Ro(t),n=op(e,t,n,a,void 0,l),a=ip(),e!==null&&!gt?(rp(e,t,l),ul(e,t,l)):(pe&&a&&Yc(t),t.flags|=1,Ct(e,t,n,l),t.child)}function $b(e,t,n,a,l,o){return Ro(t),t.updateQueue=null,n=jv(t,a,n,l),Xv(e),a=ip(),e!==null&&!gt?(rp(e,t,o),ul(e,t,o)):(pe&&a&&Yc(t),t.flags|=1,Ct(e,t,n,o),t.child)}function Wb(e,t,n,a,l){if(Ro(t),t.stateNode===null){var o=Ti,i=n.contextType;typeof i=="object"&&i!==null&&(o=_t(i)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=nm,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},tp(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?_t(i):Ti,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(ff(t,n,i,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&nm.enqueueReplaceState(o,o.state,null),Kr(t,a,o,l),Ir(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var r=t.memoizedProps,s=Do(n,r);o.props=s;var u=o.context,c=n.contextType;i=Ti,typeof c=="object"&&c!==null&&(i=_t(c));var p=n.getDerivedStateFromProps;c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(r||u!==i)&&Jb(t,o,a,i),Ol=!1;var f=t.memoizedState;o.state=f,Kr(t,a,o,l),Ir(),u=t.memoizedState,r||f!==u||Ol?(typeof p=="function"&&(ff(t,n,p,a),u=t.memoizedState),(s=Ol||Yb(t,n,s,a,f,u,i))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),o.props=a,o.state=u,o.context=i,a=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,Ff(e,t),i=t.memoizedProps,c=Do(n,i),o.props=c,p=t.pendingProps,f=o.context,u=n.contextType,s=Ti,typeof u=="object"&&u!==null&&(s=_t(u)),r=n.getDerivedStateFromProps,(u=typeof r=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||f!==s)&&Jb(t,o,a,s),Ol=!1,f=t.memoizedState,o.state=f,Kr(t,a,o,l),Ir();var m=t.memoizedState;i!==p||f!==m||Ol||e!==null&&e.dependencies!==null&&vc(e.dependencies)?(typeof r=="function"&&(ff(t,n,r,a),m=t.memoizedState),(c=Ol||Yb(t,n,c,a,f,m,s)||e!==null&&e.dependencies!==null&&vc(e.dependencies))?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,m,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,m,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=m),o.props=a,o.state=m,o.context=s,a=c):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,fi(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=Ao(t,e.child,null,l),t.child=Ao(t,null,n,l)):Ct(e,t,n,l),t.memoizedState=o.state,e=t.child):e=ul(e,t,l),e}function eg(e,t,n,a){return wo(),t.flags|=256,Ct(e,t,n,a),t.child}var om={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function im(e){return{baseLanes:e,cachePool:Vv()}}function rm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=On),e}function R0(e,t,n){var a=t.pendingProps,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(Ut.current&2)!==0),i&&(l=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(pe){if(l?Xl(t):jl(),(e=je)?(e=My(e,Qn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Fl!==null?{id:Ha,overflow:Va}:null,retryLane:536870912,hydrationErrors:null},n=Dv(e),n.return=t,t.child=n,Ot=t,je=null)):e=null,e===null)throw Ql(t);return Ap(e)?t.lanes=32:t.lanes=536870912,null}return o=a.children,a=a.fallback,l?(jl(),l=t.mode,o=Zc({mode:"hidden",children:o},l),a=xo(a,l,n,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=im(n),a.childLanes=rm(e,i,n),t.memoizedState=om,Qr(null,a)):(Xl(t),gp(t,o))}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(s!==null)return ex(e,t,o,i,a,s,r,n)}return l?(jl(),l=a.fallback,o=t.mode,r=e.child,s=r.sibling,a=al(r,{mode:"hidden",children:a.children}),a.subtreeFlags=r.subtreeFlags&1206910976,s!==null?l=al(s,l):(l=xo(l,o,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,Qr(null,a),a=t.child,l=e.child.memoizedState,l===null?l=im(n):(o=l.cachePool,o!==null?(r=bt._currentValue,o=o.parent!==r?{parent:r,pool:r}:o):o=Vv(),l={baseLanes:l.baseLanes|n,cachePool:o}),a.memoizedState=l,a.childLanes=rm(e,i,n),t.memoizedState=om,Qr(e.child,a)):(Xl(t),n=e.child,e=n.sibling,n=al(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function gp(e,t){return t=Zc({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Zc(e,t){return e=hn(22,e,null,t),e.lanes=0,e}function Bu(e,t,n){return Ao(t,e.child,null,n),e=gp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ex(e,t,n,a,l,o,i,r){if(n)return t.flags&256?(Xl(t),t.flags&=-257,Bu(e,t,r)):t.memoizedState!==null?(jl(),t.child=e.child,t.flags|=128,null):(jl(),o=l.fallback,i=t.mode,l=Zc({mode:"visible",children:l.children},i),o=xo(o,i,r,null),o.flags|=2,l.return=t,o.return=t,l.sibling=o,t.child=l,Ao(t,e.child,null,r),l=t.child,l.memoizedState=im(r),l.childLanes=rm(e,a,r),t.memoizedState=om,Qr(null,l));if(Xl(t),Ap(o)){if(a=o.nextSibling&&o.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(l=Error(z(419)),l.stack="",l.digest=a,is({value:l,source:null,stack:null})),Bu(e,t,r)}if(gt||Mo(e,t,r,!1),a=(r&e.childLanes)!==0,gt||a){if(Zl.current!==null)return Bu(e,t,r);if(a=Le,a!==null&&(l=av(a,r),l!==0&&l!==i.retryLane))throw i.retryLane=l,_o(e,l),bn(a,e,l),bp;return Dm(o)||zc(),Bu(e,t,r)}return Dm(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,je=Zn(o.nextSibling),Ot=t,pe=!0,ql=null,Qn=!1,e!==null&&Bv(t,e),t=gp(t,l.children),t.flags|=134221824,t)}function tg(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Fu(e.return,t,n)}function ng(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Cc(n)===null&&(t=e),e=e.sibling}return t}function Hu(e,t,n,a,l,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=l,i.treeForkCount=o)}function mf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function sm(e,t,n){var a=t.pendingProps,l=a.revealOrder,o=a.tail;a=a.children;var i=Ut.current;if(t.flags&128)return ss(t,i),null;var r=(i&2)!==0;if(r?(i=i&1|2,t.flags|=128):i&=1,ss(t,i),l==="backwards"&&e!==null?(mf(e),Ct(e,t,a,n),mf(e)):Ct(e,t,a,n),a=pe?os:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&tg(e,n,t);else if(e.tag===19)tg(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=ng(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,mf(t)),Hu(t,!0,l,null,o,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Cc(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Hu(t,!0,n,null,o,a);break;case"together":Hu(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=ng(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Hu(t,!1,l,n,o,a)}return t.child}function ag(e,t,n){var a=t.pendingProps;return Hl(t,t.type,a.value),Ct(e,t,a.children,n),t.child}function ul(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Wl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Mo(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=al(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=al(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function vp(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&vc(e)))}function tx(e,t,n){switch(t.tag){case 3:cc(t,t.stateNode.containerInfo),Hl(t,bt,e.memoizedState.cache),wo();break;case 27:case 5:Hf(t);break;case 4:cc(t,t.stateNode.containerInfo);break;case 10:Hl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,$f(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Xl(t),t.flags|=128,null;a=Mo(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?R0(e,t,n):(Xl(t),e=ul(e,t,n),e!==null?e.sibling:null)}Xl(t);break;case 19:if(t.flags&128)return sm(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Mo(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return sm(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ss(t,Ut.current),a)break;return null;case 22:return t.lanes=0,M0(e,t,n,t.pendingProps);case 24:Hl(t,bt,e.memoizedState.cache)}return ul(e,t,n)}function k0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)gt=!0;else{if(!vp(e,n)&&(t.flags&128)===0)return gt=!1,tx(e,t,n);gt=(e.flags&131072)!==0}else gt=!1,pe&&(t.flags&1048576)!==0&&zv(t,os,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=go(t.elementType),t.type=e,typeof e=="function")Qm(e)?(a=Do(e,a),t.tag=1,t=Wb(null,t,e,a,n)):(t.tag=0,t=lm(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===_m){t.tag=11,t=Kb(null,t,e,a,n);break e}else if(l===Lm){t.tag=14,t=Fb(null,t,e,a,n);break e}else if(l===za){t.tag=10,t.type=e,t=ag(null,t,n);break e}}throw t=zf(e)||e,Error(z(306,t,""))}}return t;case 0:return lm(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Do(a,t.pendingProps),Wb(e,t,a,l,n);case 3:e:{if(cc(t,t.stateNode.containerInfo),e===null)throw Error(z(387));a=t.pendingProps;var o=t.memoizedState;l=o.element,Ff(e,t),Kr(t,a,null,n);var i=t.memoizedState;if(a=i.cache,Hl(t,bt,a),a!==o.cache&&If(t,[bt],n,!0),Ir(),a=i.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=eg(e,t,a,n);break e}else if(a!==l){l=Fn(Error(z(424)),t),is(l),t=eg(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,je=Zn(e.firstChild),Ot=t,pe=!0,ql=null,Qn=!0,n=Uv(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(wo(),a===l){t=ul(e,t,n);break e}Ct(e,t,a,n)}t=t.child}return t;case 26:return fi(e,t),e===null?(n=Ag(t.type,null,t.pendingProps,null))?t.memoizedState=n:pe||(t.stateNode=vy(t.type,t.pendingProps,Ul.current,t)):t.memoizedState=Ag(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Hf(t),e===null&&pe&&(a=t.stateNode=Ry(t.type,t.pendingProps,Ul.current),Ot=t,Qn=!0,l=je,to(t.type)?(zm=l,je=Zn(a.firstChild)):je=l),Ct(e,t,t.pendingProps.children,n),fi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&pe&&((l=a=je)&&(a=Ix(a,t.type,t.pendingProps,Qn),a!==null?(t.stateNode=a,Ot=t,je=Zn(a.firstChild),Qn=!1,l=!0):l=!1),l||Ql(t)),Hf(t),l=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,km(l,o)?a=null:i!==null&&km(l,i)&&(t.flags|=32),t.memoizedState!==null&&(l=op(e,t,jC,null,null,n),Ii._currentValue=l),fi(e,t),Ct(e,t,a,n),t.child;case 6:return e===null&&pe&&((e=n=je)&&(n=Kx(n,t.pendingProps,Qn),n!==null?(t.stateNode=n,Ot=t,je=null,e=!0):e=!1),e||Ql(t)),null;case 13:return R0(e,t,n);case 4:return cc(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Ao(t,null,a,n):Ct(e,t,a,n),t.child;case 11:return Kb(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,fi(e,t),Ct(e,t,a,n),t.child;case 8:return Ct(e,t,t.pendingProps.children,n),t.child;case 12:return Ct(e,t,t.pendingProps.children,n),t.child;case 10:return ag(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,Ro(t),l=_t(l),a=a(l),t.flags|=1,Ct(e,t,a,n),t.child;case 14:return Fb(e,t,t.type,t.pendingProps,n);case 15:return w0(e,t,t.type,t.pendingProps,n);case 19:return sm(e,t,n);case 31:return WC(e,t,n);case 22:return M0(e,t,n,t.pendingProps);case 24:return Ro(t),a=_t(bt),e===null?(l=Wm(),l===null&&(l=Le,o=$m(),l.pooledCache=o,o.refCount++,o!==null&&(l.pooledCacheLanes|=n),l=o),t.memoizedState={parent:a,cache:l},tp(t),Hl(t,bt,l)):((e.lanes&n)!==0&&(Ff(e,t),Kr(t,null,null,n),Ir()),l=e.memoizedState,o=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Hl(t,bt,a)):(a=o.cache,Hl(t,bt,a),a!==l.cache&&If(t,[bt],n,!0))),Ct(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:pe&&Yc(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:fi(e,t),Ct(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function el(e){e.flags|=4}function pf(e,t,n,a,l){var o;if((o=(e.mode&32)!==0)&&(o=n===null?zg(t,a):zg(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(ly())e.flags|=8192;else throw No=yc,ep}else e.flags&=-16777217}function lg(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Dy(t))if(ly())e.flags|=8192;else throw No=yc,ep}function Vu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ev():536870912,e.lanes|=t,Gi|=t)}function zr(e,t){if(!pe)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Xe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function nx(e,t,n){var a=t.pendingProps;switch(Zm(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xe(t),null;case 1:return Xe(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ll(bt),_i(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ci(t)?el(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,uf())),Xe(t),null;case 26:var l=t.type,o=t.memoizedState;return e===null?(el(t),o!==null?(Xe(t),lg(t,o)):(Xe(t),pf(t,l,null,a,n))):o?o!==e.memoizedState?(el(t),Xe(t),lg(t,o)):(Xe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&el(t),Xe(t),pf(t,l,e,a,n)),null;case 27:if(dc(t),n=Ul.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&el(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Xe(t),t.subtreeFlags&=-33554433,null}e=_a.current,ci(t)?Ob(t,e):(e=Ry(l,a,n),t.stateNode=e,el(t))}return Xe(t),t.subtreeFlags&=-33554433,null;case 5:if(dc(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&el(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Xe(t),t.subtreeFlags&=-33554433,null}if(o=_a.current,ci(t))Ob(t,o);else{var i=fs(Ul.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?i.createElement(l,{is:a.is}):i.createElement(l)}}o[Vt]=t,o[vn]=a;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(qt(o,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&el(t)}}return Xe(t),t.subtreeFlags&=-33554433,pf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&el(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(z(166));if(e=Ul.current,ci(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Ot,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Vt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||by(e.nodeValue,n)),e||Ql(t,!0)}else e=fs(e).createTextNode(a),e[Vt]=t,t.stateNode=e}return Xe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=ci(t),n!==null){if(e===null){if(!a)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[Vt]=t}else wo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Xe(t),e=!1}else n=uf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(kn(t),t):(kn(t),null);if((t.flags&128)!==0)throw Error(z(558))}return Xe(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=ci(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(z(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(z(317));l[Vt]=t}else wo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Xe(t),l=!1}else l=uf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(kn(t),t):(kn(t),null)}return kn(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Vu(t,t.updateQueue),Xe(t),null);case 4:return _i(),e===null&&Mp(t.stateNode.containerInfo),t.flags|=67108864,Xe(t),null;case 10:return ll(t.type),Xe(t),null;case 19:if(ap(t),a=t.memoizedState,a===null)return Xe(t),null;if(l=(t.flags&128)!==0,o=a.rendering,o===null)if(l)zr(a,!1);else{if(it!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Cc(e),o!==null){for(t.flags|=128,zr(a,!1),e=o.updateQueue,t.updateQueue=e,Vu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ov(n,e),n=n.sibling;return ss(t,Ut.current&1|2),pe&&tl(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Dn()>Oc&&(t.flags|=128,l=!0,zr(a,!1),t.lanes=4194304)}else{if(!l)if(e=Cc(o),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Vu(t,e),zr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!o.alternate&&!pe)return Xe(t),null}else 2*Dn()-a.renderingStartTime>Oc&&n!==536870912&&(t.flags|=128,l=!0,zr(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Dn(),e.sibling=null,o=Ut.current,o=l?o&1|2:o&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||pe?ss(t,o):(n=o,Ye(Gt,t),Ye(Ut,n),Ft===null&&(Ft=t)),pe&&tl(t,a.treeForkCount),e}return Xe(t),null;case 22:case 23:return kn(t),np(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Xe(t),t.subtreeFlags&6&&(t.flags|=8192)):Xe(t),n=t.updateQueue,n!==null&&Vu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Lt(To),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ll(bt),Xe(t),null;case 25:return null;case 30:return t.flags|=33554432,Xe(t),null}throw Error(z(156,t.tag))}function ax(e,t){switch(Zm(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ll(bt),_i(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return dc(t),null;case 31:if(t.memoizedState!==null){if(kn(t),t.alternate===null)throw Error(z(340));wo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(kn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));wo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ap(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return _i(),null;case 10:return ll(t.type),null;case 22:case 23:return kn(t),np(),e!==null&&Lt(To),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ll(bt),null;case 25:return null;default:return null}}function A0(e,t){switch(Zm(t),t.tag){case 3:ll(bt),_i();break;case 26:case 27:case 5:dc(t);break;case 4:_i();break;case 31:t.memoizedState!==null&&kn(t);break;case 13:kn(t);break;case 19:ap(t);break;case 10:ll(t.type);break;case 22:case 23:kn(t),np(),e!==null&&Lt(To);break;case 24:ll(bt)}}function Es(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var o=n.create,i=n.inst;a=o(),i.destroy=a}n=n.next}while(n!==l)}}catch(r){Be(t,t.return,r)}}function $l(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var o=l.next;a=o;do{if((a.tag&e)===e){var i=a.inst,r=i.destroy;if(r!==void 0){i.destroy=void 0,l=t;var s=n,u=r;try{u()}catch(c){Be(l,s,c)}}}a=a.next}while(a!==o)}}catch(c){Be(t,t.return,c)}}function O0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Gv(t,n)}catch(a){Be(e,e.return,a)}}}function D0(e,t,n){n.props=Do(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Be(e,t,a)}}function Oa(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,o=il(e.memoizedProps,l);(l.ref===null||l.ref.name!==o)&&(l.ref=xy(o)),a=l.ref;break;case 7:if(e.stateNode===null){var i=new _n(e);gn(e.child,!1,Yx,i,void 0,void 0),e.stateNode=i}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(r){Be(e,t,r)}}function Ht(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){Be(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){Be(e,t,l)}else n.current=null}function wc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)wy(e.stateNode,t[n])}function og(e){for(var t=e.return;t!==null&&(Sp(t)&&wy(e.stateNode,t.stateNode),!yp(t));)t=t.return}function Zr(e){for(var t=e.return;t!==null&&(Sp(t)&&Jx(e.stateNode,t.stateNode),!yp(t));)t=t.return}function yp(e){return e.tag===5||e.tag===3||e.tag===27}function Sp(e){return e&&e.tag===7&&e.stateNode!==null}function um(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){Be(e,e.return,l)}}function hf(e,t,n){try{var a=e.stateNode;Mx(a,e.type,n,t),a[vn]=t}catch(l){Be(e,e.return,l)}}function z0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&to(e.type)||e.tag===4}function bf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||z0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&to(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function cm(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ba)),wc(e,a),Ne=!0;else if(l!==4&&(l===27&&(wc(e,a),a=null,to(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(cm(e,t,n,a),e=e.sibling;e!==null;)cm(e,t,n,a),e=e.sibling}function Mc(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),wc(e,a),Ne=!0;else if(l!==4&&(l===27&&(wc(e,a),a=null,to(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Mc(e,t,n,a),e=e.sibling;e!==null;)Mc(e,t,n,a),e=e.sibling}function B0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);qt(t,a,n),t[Vt]=e,t[vn]=n}catch(o){Be(e,e.return,o)}}var Rc=!1,An=null;function ig(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Rc=!0)}var Da=null;function rg(){var e=Da;return Da=null,e}var pn=0;function Wi(e,t,n,a,l){return pn=0,H0(e.child,t,n,a,l)}function H0(e,t,n,a,l){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(a!==null){var r=Am(i);a.push(r),r.view&&(o=!0)}else o||Am(i).view&&(o=!0);Rc=!0,yy(i,pn===0?t:t+"_"+pn,n),pn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||H0(e.child,t,n,a,l)&&(o=!0));e=e.sibling}return o}function Ua(e,t){for(;e!==null;)e.tag===5?Sy(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ua(e.child,t)),e=e.sibling}function ec(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ec(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=fl(t.default,t.share),t!=="none"&&(Wi(e,n,t,null,!1)||Ua(e.child,!1))}e=e.sibling}}function dm(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=il(a,n),o=fl(a.default,n.paired?a.share:a.enter);o!=="none"?Wi(e,l,o,null,!1)?(ec(e),n.paired||t||Pi(e,a.onEnter)):Ua(e.child,!1):ec(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)dm(e,t),e=e.sibling;else ec(e)}function fm(e){if(An!==null&&An.size!==0){var t=An;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var o=fl(n.default,n.share);if(o!=="none"&&(Wi(e,a,o,null,!1)?(o=e.stateNode,l.paired=o,o.paired=l,Pi(e,n.onShare)):Ua(e.child,!1)),t.delete(a),t.size===0)break}}}fm(e)}e=e.sibling}}}function mm(e){if(e.tag===30){var t=e.memoizedProps,n=il(t,e.stateNode),a=An!==null?An.get(n):void 0,l=fl(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(Wi(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,An.delete(n),Pi(e,t.onShare)):Pi(e,t.onExit):Ua(e.child,!1)),An!==null&&fm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)mm(e),e=e.sibling;else An!==null&&fm(e)}function V0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=il(t,e.stateNode);t=fl(t.default,t.update),e.flags&=-5,t!=="none"&&Wi(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&V0(e);e=e.sibling}}function pm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ua(e.child,!1))}pm(e)}e=e.sibling}}function tc(e){if(e.tag===30)e.stateNode.paired=null,Ua(e.child,!1),pm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)tc(e),e=e.sibling;else pm(e)}function _0(e){for(e=e.child;e!==null;)e.tag===30?Ua(e.child,!1):(e.subtreeFlags&33554432)!==0&&_0(e),e=e.sibling}function Cp(e,t,n,a,l,o,i){for(var r=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&pn<o.length){var u=o[pn],c=Am(s);(u.view||c.view)&&(r=!0);var p;if(p=(e.flags&4)===0)if(c.clip)p=!0;else{p=u.rect;var f=c.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&yy(s,pn===0?n:n+"_"+pn,l),r&&(e.flags&4)!==0||(Da===null&&(Da=[]),Da.push(s,pn===0?a:a+"_"+pn,t.memoizedProps)),pn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:Cp(e,t.child,n,a,l,o,i)&&(r=!0));t=t.sibling}return r}function L0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=il(n,a),o=fl(n.default,n.update);if(t){a=a.clones;var i=a===null?null:a.map(zx)}else i=e.memoizedState,e.memoizedState=null;a=e;var r=e.child;pn=0,l=Cp(a,r,l,l,o,i,!1),(e.flags&4)!==0&&l&&(t||Pi(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&L0(e,t);e=e.sibling}}var Rt=!1,Ae=!1,Ra=!1,gf=!1,sg=typeof WeakSet=="function"?WeakSet:Set,kt=null,ka=!1,Gr=!1,kc=!1,hm=!1;function lx(e,t,n){if(e=e.containerInfo,Mm=Ki,e=Tv(e),Im(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var o=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var r=0,s=-1,u=-1,c=0,p=0,f=e,m=null;t:for(;;){for(var v;f!==a||o!==0&&f.nodeType!==3||(s=r+o),f!==i||l!==0&&f.nodeType!==3||(u=r+l),f.nodeType===3&&(r+=f.nodeValue.length),(v=f.firstChild)!==null;)m=f,f=v;for(;;){if(f===e)break t;if(m===a&&++c===o&&(s=r),m===i&&++p===l&&(u=r),(v=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=v}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Rm={focusedElem:e,selectionRange:a},Ki=!1,n=(n&335544064)===n,kt=t,t=n?9270:1024;kt!==null;){if(e=kt,n&&(a=e.deletions,a!==null))for(o=0;o<a.length;o++)n&&mm(a[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&ig(e),_u(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&mm(a),_u(n);continue}else if(a!==null&&a.memoizedState!==null){n&&ig(e),_u(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,kt=a):(n&&V0(e),_u(n))}}An=null}function _u(e){for(;kt!==null;){var t=kt,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var o=t.stateNode;try{var i=Do(t.type,l);n=o.getSnapshotBeforeUpdate(i,a),o.__reactInternalSnapshotBeforeUpdate=n}catch(r){Be(t,t.return,r)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Om(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Om(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=il(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=fl(l.default,l.update),l!=="none"&&Wi(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(z(163))}if(a=t.sibling,a!==null){a.return=t.return,kt=a;break}kt=t.return}}function U0(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Aa(e,n),a&4&&Es(5,n);break;case 1:if(Aa(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Be(n,n.return,i)}else{var l=Do(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Be(n,n.return,i)}}a&64&&O0(n),a&512&&Oa(n,n.return);break;case 3:if(Aa(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Gv(e,t)}catch(i){Be(n,n.return,i)}}break;case 27:t===null&&a&4&&B0(n);case 26:case 5:Aa(e,n),t===null&&a&4&&um(n),a&512&&Oa(n,n.return);break;case 12:Aa(e,n);break;case 31:Aa(e,n),a&4&&X0(e,n);break;case 13:Aa(e,n),a&4&&j0(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=bx.bind(null,n),Fx(e,n))));break;case 22:if(a=n.memoizedState!==null||Rt,!a){var o=t!==null&&t.memoizedState!==null||Ae;t=Rt,l=Ae,Rt=a,(Ae=o)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),fa(e,n,a)):Aa(e,n),Rt=t,Ae=l}break;case 30:Aa(e,n),a&512&&Oa(n,n.return);break;case 7:a&512&&Oa(n,n.return);default:Aa(e,n)}}function bm(e,t){for(e=e.child;e!==null;)q0(e,t),e=e.sibling}function q0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;l.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Be(e,e.return,s)}gm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ne=!0}catch(s){Be(e,e.return,s)}break;case 18:try{var r=e.stateNode;t?Ng(r,!0):Ng(e.stateNode,!1)}catch(s){Be(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&bm(e,t);break;default:bm(e,t)}}function gm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:q0(n,a);break e;case 22:n.memoizedState===null&&gm(n,a);break e;default:gm(n,a)}}e=e.sibling}}function G0(e){var t=e.alternate;t!==null&&(e.alternate=null,G0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Uc(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ke=null,fn=!1;function da(e,t,n){for(n=n.child;n!==null;)P0(e,t,n),n=n.sibling}function P0(e,t,n){if(zn&&typeof zn.onCommitFiberUnmount=="function")try{zn.onCommitFiberUnmount(vs,n)}catch{}switch(n.tag){case 26:Ae||Ht(n,t),da(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ae&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ae||Ht(n,t),Zr(n);var a=Ke,l=fn;to(n.type)&&(Ke=n.stateNode,fn=!1),da(e,t,n),ky(n.stateNode,n.type,n.memoizedProps),Ke=a,fn=l;break;case 5:Ae||Ht(n,t),Zr(n);case 6:if(n.tag===6&&Zr(n),a=Ke,l=fn,Ke=null,da(e,t,n),Ke=a,fn=l,Ke!==null)if(fn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(n.stateNode),Ne=!0}catch(o){Be(n,t,o)}else try{Ke.removeChild(n.stateNode),Ne=!0}catch(o){Be(n,t,o)}break;case 18:Ke!==null&&(fn?(e=Ke,Tg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Fi(e)):Tg(Ke,n.stateNode));break;case 4:a=Ke,l=fn,Ke=n.stateNode.containerInfo,fn=!0,da(e,t,n),Ke=a,fn=l;break;case 0:case 11:case 14:case 15:$l(2,n,t),Ae||$l(4,n,t),da(e,t,n);break;case 1:Ae||(Ht(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&D0(n,t,a)),da(e,t,n);break;case 21:da(e,t,n);break;case 22:Ae=(a=Ae)||n.memoizedState!==null,da(e,t,n),Ae=a;break;case 30:Ht(n,t),da(e,t,n);break;case 7:Ae||Ht(n,t),da(e,t,n);break;default:da(e,t,n)}}function X0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Fi(e)}catch(n){Be(t,t.return,n)}}}function j0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Fi(e)}catch(n){Be(t,t.return,n)}}function ox(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new sg),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new sg),t;default:throw Error(z(435,e.tag))}}function Lu(e,t){var n=ox(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=gx.bind(null,e,a);a.then(l,l)}})}function nn(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var o=a[l],i=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if(to(s.type)){Ke=s.stateNode,fn=!1;break e}break;case 5:Ke=s.stateNode,fn=!1;break e;case 3:case 4:Ke=s.stateNode.containerInfo,fn=!0;break e}s=s.return}if(Ke===null)throw Error(z(160));P0(i,r,o),Ke=null,fn=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Y0(t,e,n),t=t.sibling}var ma=null;function Y0(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var o=0;o<a.length;o++){var i=a[o];i.ref.impl=i.nextImpl}nn(t,e,n),an(e),l&4&&($l(3,e,e.return),Es(3,e),$l(5,e,e.return));break;case 1:nn(t,e,n),an(e),l&512&&(Ae||a===null||Ht(a,a.return)),l&64&&Rt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ma,nn(t,e,n),an(e),l&512&&(Ae||a===null||Ht(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(Rt)e.stateNode=vy(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=o.ownerDocument||o;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[Cs]||a[Vt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),qt(a,t,n),a[Vt]=e,At(a),t=a;break e;case"link":if(o=Dg("link","href",l).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}a=l.createElement(t),qt(a,t,n),l.head.appendChild(a);break;case"meta":if(o=Dg("meta","content",l).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}a=l.createElement(t),qt(a,t,n),l.head.appendChild(a);break;default:throw Error(z(468,t))}a[Vt]=e,At(a),t=a}e.stateNode=t}else Rt||Bm(o,e.type,e.stateNode);else e.stateNode=Og(o,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||Ae||t.parentNode.removeChild(t)):l.count--,n===null?Rt||Bm(o,e.type,e.stateNode):Og(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&hf(e,e.memoizedProps,a.memoizedProps);break;case 27:nn(t,e,n),an(e),l&512&&(Ae||a===null||Ht(a,a.return)),a!==null&&l&4&&hf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(o=Ra,Ra=!1,nn(t,e,n),Ra=o,an(e),l&512&&(Ae||a===null||Ht(a,a.return)),e.flags&32){t=e.stateNode;try{Ui(t,""),Ne=!0}catch(c){Be(e,e.return,c)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,hf(e,t,a!==null?a.memoizedProps:t)),l&1024&&(gf=!0);break;case 6:if(nn(t,e,n),an(e),l&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Ne=!0}catch(c){Be(e,e.return,c)}}break;case 3:if(Ne=!1,oc=null,o=ma,ma=ms(t.containerInfo),nn(t,e,n),ma=o,an(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Fi(t.containerInfo)}catch(c){Be(e,e.return,c)}gf&&(gf=!1,J0(e)),Ne=!1;break;case 4:l=Ra,Ra=Rt,a=pb(),o=ma,ma=ms(e.stateNode.containerInfo),nn(t,e,n),an(e),ma=o,Ne&&Gr&&(kc=!0),Ne=a,Ra=l;break;case 12:nn(t,e,n),an(e);break;case 31:nn(t,e,n),an(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Lu(e,t)));break;case 13:nn(t,e,n),an(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&($c=Dn()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Lu(e,t)));break;case 22:o=e.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var r=Rt,s=Ae,u=Ra;Rt=r||o,Ra=u||o,Ae=s||i,nn(t,e,n),Ae=s,Ra=u,Rt=r,an(e),l&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||a===null||i||Rt||Ae||(t=i||Ae,n=Rt,a=Ae,Rt=o||Rt,Ae=t,kl(e,2),Rt=n,Ae=a),!o&&Ra||bm(e,o)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Lu(e,n))));break;case 19:nn(t,e,n),an(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Lu(e,t)));break;case 30:l&512&&(Ae||a===null||Ht(a,a.return)),l=pb(),o=Gr,i=(n&335544064)===n,r=e.memoizedProps,Gr=i&&fl(r.default,r.update)!=="none",nn(t,e,n),an(e),i&&a!==null&&Ne&&(e.flags|=4),Gr=o,Ne=l;break;case 21:break;case 7:l&512&&(Ae||a===null||Ht(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:nn(t,e,n),an(e)}}function an(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(z0(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(Sp(l)){var o=l.stateNode;a===null?a=[o]:a.push(o)}if(yp(l))break;l=l.return}var i=a;if(n==null)throw Error(z(160));switch(n.tag){case 27:var r=n.stateNode,s=bf(e);Mc(e,s,r,i);break;case 5:var u=n.stateNode;n.flags&32&&(Ui(u,""),n.flags&=-33);var c=bf(e);Mc(e,c,u,i);break;case 3:case 4:var p=n.stateNode.containerInfo,f=bf(e);cm(e,f,p,i);break;default:throw Error(z(161))}}catch(m){Be(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function J0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;J0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ki=!0,t.reset(),Ki=!1),e=e.sibling}}function di(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)I0(t,e),t=t.sibling;else L0(t,!1)}function I0(e,t){var n=e.alternate;if(n===null)dm(e,!1);else switch(e.tag){case 3:if(hm=ka=!1,rg(),di(t,e),!ka&&!kc){if(e=Da,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];Sy(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),hm=!0}Da=null;break;case 5:di(t,e);break;case 4:a=ka,ka=!1,di(t,e),ka&&(kc=!0),ka=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?dm(e,!1):di(t,e));break;case 30:a=ka,l=rg(),ka=!1,di(t,e),ka&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=il(o,i),i=il(n.memoizedProps,i);var r=fl(o.default,o.update);r==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,pn=0,t=Cp(e,n,t,i,r,o,!0),pn!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Pi(e,e.memoizedProps.onUpdate),Da=l):l!==null&&(l.push.apply(l,Da),Da=l),ka=(e.flags&32)!==0?!0:a;break;default:di(t,e)}}function Aa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)U0(e,t.alternate,t),t=t.sibling}function kl(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:$l(4,n,n.return),kl(n,a);break;case 1:Ht(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&D0(n,n.return,l),kl(n,a);break;case 27:(a&2)!==0&&ky(n.stateNode,n.type,n.memoizedProps);case 5:Ht(n,n.return),n.tag!==5&&n.tag!==27||Zr(n),kl(n,a);break;case 6:Zr(n);break;case 26:Ht(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||Ae||l.parentNode.removeChild(l),kl(n,a);break;case 22:n.memoizedState===null&&kl(n,a);break;case 30:Ht(n,n.return),kl(n,a);break;case 7:Ht(n,n.return);default:kl(n,a)}e=e.sibling}}function fa(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,o=t,i=o.flags,r=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:fa(l,o,n),Es(4,o);break;case 1:if(fa(l,o,n),a=o,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(c){Be(a,a.return,c)}if(a=o,l=a.updateQueue,l!==null){var s=a.stateNode;try{var u=l.shared.hiddenCallbacks;if(u!==null)for(l.shared.hiddenCallbacks=null,l=0;l<u.length;l++)qv(u[l],s)}catch(c){Be(a,a.return,c)}}r&&i&64&&O0(o),Oa(o,o.return);break;case 27:(n&2)!==0&&B0(o);case 5:o.tag!==5&&o.tag!==27||og(o),fa(l,o,n),r&&a===null&&i&4&&um(o),Oa(o,o.return);break;case 6:og(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||Rt||Bm(ms(s.ownerDocument),o.type,s),fa(l,o,n),r&&a===null&&i&4&&um(o),Oa(o,o.return);break;case 12:fa(l,o,n);break;case 31:fa(l,o,n),r&&i&4&&X0(l,o);break;case 13:fa(l,o,n),r&&i&4&&j0(l,o);break;case 22:o.memoizedState===null&&fa(l,o,n),Oa(o,o.return);break;case 30:fa(l,o,n),Oa(o,o.return);break;case 7:Oa(o,o.return);default:fa(l,o,n)}t=t.sibling}}function xp(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ts(n))}function Tp(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ts(e))}function jn(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)K0(e,t,n,a),t=t.sibling;else l&&_0(t)}function K0(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&tc(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:jn(e,t,n,a),o&2048&&Es(9,t);break;case 1:jn(e,t,n,a);break;case 3:jn(e,t,n,a),l&&hm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&Ts(o)));break;case 12:if(o&2048){jn(e,t,n,a),o=t.stateNode;try{var i=t.memoizedProps,r=i.id,s=i.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(u){Be(t,t.return,u)}}else jn(e,t,n,a);break;case 31:jn(e,t,n,a);break;case 13:jn(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?(l&&r!==null&&r.memoizedState===null&&tc(r),i._visibility&2?jn(e,t,n,a):$r(e,t)):(l&&r!==null&&r.memoizedState!==null&&tc(t),i._visibility&2?jn(e,t,n,a):(i._visibility|=2,mi(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),o&2048&&xp(r,t);break;case 24:jn(e,t,n,a),o&2048&&Tp(t.alternate,t);break;case 30:l&&(o=t.alternate,o!==null&&(Ua(o.child,!0),Ua(t.child,!0))),jn(e,t,n,a);break;default:jn(e,t,n,a)}}function mi(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,r=n,s=a,u=i.flags;switch(i.tag){case 0:case 11:case 15:mi(o,i,r,s,l),Es(8,i);break;case 23:break;case 22:var c=i.stateNode;i.memoizedState!==null?c._visibility&2?mi(o,i,r,s,l):$r(o,i):(c._visibility|=2,mi(o,i,r,s,l)),l&&u&2048&&xp(i.alternate,i);break;case 24:mi(o,i,r,s,l),l&&u&2048&&Tp(i.alternate,i);break;default:mi(o,i,r,s,l)}t=t.sibling}}function $r(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:$r(n,a),l&2048&&xp(a.alternate,a);break;case 24:$r(n,a),l&2048&&Tp(a.alternate,a);break;default:$r(n,a)}t=t.sibling}}var vo=8192;function ho(e,t,n){if(e.subtreeFlags&vo)for(e=e.child;e!==null;)F0(e,t,n),e=e.sibling}function F0(e,t,n){switch(e.tag){case 26:ho(e,t,n),e.flags&vo&&(e.memoizedState!==null?u2(n,ma,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Bg(n,e)));break;case 5:ho(e,t,n),e.flags&vo&&(e=e.stateNode,(t&335544128)===t&&Bg(n,e));break;case 3:case 4:var a=ma;ma=ms(e.stateNode.containerInfo),ho(e,t,n),ma=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=vo,vo=16777216,ho(e,t,n),vo=a):ho(e,t,n));break;case 30:if((e.flags&vo)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,An===null&&(An=new Map),An.set(a,l)}ho(e,t,n);break;default:ho(e,t,n)}}function Q0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Br(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];kt=a,$0(a,e)}Q0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Z0(e),e=e.sibling}function Z0(e){switch(e.tag){case 0:case 11:case 15:Br(e),e.flags&2048&&$l(9,e,e.return);break;case 3:Br(e);break;case 12:Br(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,nc(e)):Br(e);break;default:Br(e)}}function nc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];kt=a,$0(a,e)}Q0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:$l(8,t,t.return),nc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,nc(t));break;default:nc(t)}e=e.sibling}}function $0(e,t){for(;kt!==null;){var n=kt;switch(n.tag){case 0:case 11:case 15:$l(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ts(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,kt=a;else e:for(n=e;kt!==null;){a=kt;var l=a.sibling,o=a.return;if(G0(a),a===n){kt=null;break e}if(l!==null){l.return=o,kt=l;break e}kt=o}}}var ix={getCacheForType:function(e){var t=_t(bt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return _t(bt).controller.signal}},rx=typeof WeakMap=="function"?WeakMap:Map,Ee=0,Le=null,ve=null,Se=0,De=0,Mn=null,Vl=!1,er=!1,Np=!1,cl=0,it=0,Wl=0,Eo=0,Ac=0,On=0,Gi=0,Wr=null,mn=null,vm=!1,$c=0,W0=0,Oc=1/0,Dc=null,Yl=null,We=0,ha=null,zo=null,La=0,ym=0,Sm=null,ey=null,Bi=null,Hi=null,Vi=null,es=0,ac=null;function Hn(){return(Ee&2)!==0&&Se!==0?Se&-Se:ne.T!==null?wp():lv()}function ty(){if(On===0)if((Se&536870912)===0||pe){var e=Eu;Eu<<=1,(Eu&3932160)===0&&(Eu=262144),On=e}else On=536870912;return e=Gt.current,e!==null&&(e.flags|=32),On}function Pi(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=xy(il(e.memoizedProps,n))),Hi===null&&(Hi=[]),Hi.push(t.bind(null,a))}}function bn(e,t,n){(e===Le&&(De===2||De===9)||e.cancelPendingCommit!==null)&&(Xi(e,0),_l(e,Se,On,!1)),Ss(e,n),((Ee&2)===0||e!==Le)&&(e===Le&&((Ee&2)===0&&(Eo|=n),it===4&&_l(e,Se,On,!1)),Ga(e))}function ny(e,t,n){if((Ee&6)!==0)throw Error(z(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ys(e,t),l=a?cx(e,t):vf(e,t,!0),o=a;do{if(l===0){er&&!a&&_l(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!sx(n)){l=vf(e,t,!1),o=!1;continue}if(l===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var r=e;l=Wr;var s=r.current.memoizedState.isDehydrated;if(s&&(Xi(r,i).flags|=256),i=vf(r,i,!1),i!==2&&i!==6){if(Np&&!s){r.errorRecoveryDisabledLanes|=o,Eo|=o,l=4;break e}o=mn,mn=l,o!==null&&(mn===null?mn=o:mn.push.apply(mn,o))}l=i}if(o=!1,l!==2)continue}}if(l===1){Xi(e,0),_l(e,t,0,!0);break}e:{switch(a=e,o=l,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:_l(a,t,On,!Vl);break e;case 2:mn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(l=$c+300-Dn(),10<l)){if(_l(a,t,On,!Vl),Lc(a,0,!0)!==0)break e;La=t,a.timeoutHandle=Rp(ug.bind(null,a,n,mn,Dc,vm,t,On,Eo,Gi,Vl,o,"Throttled",-0,0),l);break e}ug(a,n,mn,Dc,vm,t,On,Eo,Gi,Vl,o,null,-0,0)}}break}while(!0);Ga(e)}function ug(e,t,n,a,l,o,i,r,s,u,c,p,f,m){e.timeoutHandle=-1;var v=t.subtreeFlags,T=(o&335544064)===o;if(p=null,(T||v&8192||(v&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ba},An=null,F0(t,o,p),T&&(v=p,T=e.containerInfo,T=(T.nodeType===9?T:T.ownerDocument).__reactViewTransition,T!=null&&(v.count++,v.waitingForViewTransition=!0,v=ps.bind(v),T.finished.then(v,v))),v=(o&62914560)===o?$c-Dn():(o&4194048)===o?W0-Dn():0,v=c2(p,v),v!==null)){La=o,e.cancelPendingCommit=v(dg.bind(null,e,t,o,n,a,l,i,r,s,u,c,p,null,f,m)),_l(e,o,i,!u);return}dg(e,t,o,n,a,l,i,r,s,u,c,p)}function sx(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],o=l.getSnapshot;l=l.value;try{if(!Vn(o(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function _l(e,t,n,a){t=Wg(e,t),t&=~Ac,t&=~Eo,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var o=31-Bn(l),i=1<<o;a[o]=-1,l&=~i}n!==0&&tv(e,n,t)}function Wc(){return(Ee&6)===0?(ws(0,!1),!1):!0}function Ep(){if(ve!==null){if(De===0)var e=ve.return;else e=ve,nl=Lo=null,sp(e),Oi=null,rs=0,e=ve;for(;e!==null;)A0(e.alternate,e),e=e.return;ve=null}}function Xi(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Ax(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),La=0,Ep(),Le=e,ve=n=al(e.current,null),Se=t,De=0,Mn=null,Vl=!1,er=ys(e,t),Np=!1,Gi=On=Ac=Eo=Wl=it=0,mn=Wr=null,vm=!1,cl=Wg(e,t),Xc(),n}function ay(e,t){ie=null,ne.H=Nc,t===$i||t===Jc?(t=Vb(),De=3):t===ep?(t=Vb(),De=4):De=t===bp?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Mn=t,ve===null&&(it=1,Ec(e,Fn(t,e.current)))}function ly(){var e=Gt.current;return e===null?!0:(Se&4194048)===Se?Ft===null:(Se&62914560)===Se||(Se&536870912)!==0?e===Ft:!1}function oy(){var e=ne.H;return ne.H=Nc,e===null?Nc:e}function iy(){var e=ne.A;return ne.A=ix,e}function zc(){it=4,Vl||(Se&4194048)!==Se&&Gt.current!==null||(er=!0),(Wl&134217727)===0&&(Eo&134217727)===0||Le===null||_l(Le,Se,On,!1)}function vf(e,t,n){var a=Ee;Ee|=2;var l=oy(),o=iy();(Le!==e||Se!==t)&&(Dc=null,Xi(e,t)),t=!1;var i=it;e:do try{if(De!==0&&ve!==null){var r=ve,s=Mn;switch(De){case 8:Ep(),i=6;break e;case 3:case 2:case 9:case 6:Gt.current===null&&(t=!0);var u=De;if(De=0,Mn=null,wi(e,r,s,u),n&&er){i=0;break e}break;default:u=De,De=0,Mn=null,wi(e,r,s,u)}}ux(),i=it;break}catch(c){ay(e,c)}while(!0);return t&&e.shellSuspendCounter++,nl=Lo=null,Ee=a,ne.H=l,ne.A=o,ve===null&&(Le=null,Se=0,Xc()),i}function ux(){for(;ve!==null;)ry(ve)}function cx(e,t){var n=Ee;Ee|=2;var a=oy(),l=iy();Le!==e||Se!==t?(Dc=null,Oc=Dn()+500,Xi(e,t)):er=ys(e,t);e:do try{if(De!==0&&ve!==null){t=ve;var o=Mn;t:switch(De){case 1:De=0,Mn=null,wi(e,t,o,1);break;case 2:case 9:if(Hb(o)){De=0,Mn=null,cg(t);break}t=function(){De!==2&&De!==9||Le!==e||(De=7),Ga(e)},o.then(t,t);break e;case 3:De=7;break e;case 4:De=5;break e;case 7:Hb(o)?(De=0,Mn=null,cg(t)):(De=0,Mn=null,wi(e,t,o,7));break;case 5:var i=null;switch(ve.tag){case 26:i=ve.memoizedState;case 5:case 27:var r=ve;if(i?Dy(i):r.stateNode.complete){De=0,Mn=null;var s=r.sibling;if(s!==null)ve=s;else{var u=r.return;u!==null?(ve=u,ed(u)):ve=null}break t}}De=0,Mn=null,wi(e,t,o,5);break;case 6:De=0,Mn=null,wi(e,t,o,6);break;case 8:Ep(),it=6;break e;default:throw Error(z(462))}}dx();break}catch(c){ay(e,c)}while(!0);return nl=Lo=null,ne.H=a,ne.A=l,Ee=n,ve!==null?0:(Le=null,Se=0,Xc(),it)}function dx(){for(;ve!==null&&!R1();)ry(ve)}function ry(e){var t=k0(e.alternate,e,cl);e.memoizedProps=e.pendingProps,t===null?ed(e):ve=t}function cg(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=$b(n,t,t.pendingProps,t.type,void 0,Se);break;case 11:t=$b(n,t,t.pendingProps,t.type.render,t.ref,Se);break;case 5:sp(t);var a=t;a===Ot&&(pe?(gc(a),a.tag===5&&a.stateNode!=null&&(je=a.stateNode)):(gc(a),pe=!0));default:A0(n,t),t=ve=Ov(t,cl),t=k0(n,t,cl)}e.memoizedProps=e.pendingProps,t===null?ed(e):ve=t}function wi(e,t,n,a){nl=Lo=null,sp(t),Oi=null,rs=0;var l=t.return;try{if($C(e,l,t,n,Se)){it=1,Ec(e,Fn(n,e.current)),ve=null;return}}catch(o){if(l!==null)throw ve=l,o;it=1,Ec(e,Fn(n,e.current)),ve=null;return}t.flags&32768?(pe||a===1?e=!0:er||(Se&536870912)!==0?e=!1:(Vl=e=!0,(a===2||a===9||a===3||a===6)&&(a=Gt.current,a!==null&&a.tag===13&&(a.flags|=16384))),sy(t,e)):ed(t)}function ed(e){var t=e;do{if((t.flags&32768)!==0){sy(t,Vl);return}e=t.return;var n=nx(t.alternate,t,cl);if(n!==null){ve=n;return}if(t=t.sibling,t!==null){ve=t;return}ve=t=e}while(t!==null);it===0&&(it=5)}function sy(e,t){do{var n=ax(e.alternate,e);if(n!==null){n.flags&=32767,ve=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ve=e;return}ve=e=n}while(e!==null);it=6,ve=null}function dg(e,t,n,a,l,o,i,r,s,u,c,p){e.cancelPendingCommit=null;do td();while(We!==0);if((Ee&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===Le&&(ve=Le=null,Se=0),zo=t,ha=e,La=n,Sm=l,ey=a,fx(e,t,n,i,r,s,p)}}function fx(e,t,n,a,l,o,i){var r=t.lanes|t.childLanes;if(ym=r,r|=Km,L1(e,n,r,a,l,o),Hi=null,(n&335544064)===n?(Vi=qC(e),a=10262):(Vi=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,vx(fc,function(){return Nm(),null})):(e.callbackNode=null,e.callbackPriority=0),Rc=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=ne.T,ne.T=null,l=we.p,we.p=2,o=Ee,Ee|=4;try{lx(e,t,n)}finally{Ee=o,we.p=l,ne.T=a}}We=1,Rc?Bi=Vx(i,e.containerInfo,Vi,Cm,xm,px,Tm,Nm,mx,null,null):(Cm(),xm(),Tm())}function mx(e){if(We!==0){var t=ha.onRecoverableError;t(e,{componentStack:null})}}function px(){We===3&&(We=0,I0(zo,ha),We=4)}function Cm(){if(We===1){We=0;var e=ha,t=zo,n=La,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=ne.T,ne.T=null;var l=we.p;we.p=2;var o=Ee;Ee|=4;try{Gr=kc=!1,Y0(t,e,n),n=Rm;var i=Tv(e.containerInfo),r=n.focusedElem,s=n.selectionRange;if(i!==r&&r&&r.ownerDocument&&xv(r.ownerDocument.documentElement,r)){if(s!==null&&Im(r)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in r)r.selectionStart=u,r.selectionEnd=Math.min(c,r.value.length);else{var p=r.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var m=f.getSelection(),v=r.textContent.length,T=Math.min(s.start,v),N=s.end===void 0?T:Math.min(s.end,v);!m.extend&&T>N&&(i=N,N=T,T=i);var h=Mb(r,T),b=Mb(r,N);if(h&&b&&(m.rangeCount!==1||m.anchorNode!==h.node||m.anchorOffset!==h.offset||m.focusNode!==b.node||m.focusOffset!==b.offset)){var C=p.createRange();C.setStart(h.node,h.offset),m.removeAllRanges(),T>N?(m.addRange(C),m.extend(b.node,b.offset)):(C.setEnd(b.node,b.offset),m.addRange(C))}}}}for(p=[],m=r;m=m.parentNode;)m.nodeType===1&&p.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<p.length;r++){var y=p[r];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Ki=!!Mm,Rm=Mm=null}finally{Ee=o,we.p=l,ne.T=a}}e.current=t,We=2}}function xm(){if(We===2){We=0;var e=ha,t=zo,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=ne.T,ne.T=null;var a=we.p;we.p=2;var l=Ee;Ee|=4;try{U0(e,t.alternate,t)}finally{Ee=l,we.p=a,ne.T=n}}We=3}}function Tm(){if(We===4||We===3){We=0;var e=Bi;Bi=null,k1();var t=ha,n=zo,a=La,l=ey,o=(a&335544064)===a?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?We=5:(We=0,zo=ha=null,uy(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(Yl=null),Gm(a),n=n.stateNode,zn&&typeof zn.onCommitFiberRoot=="function")try{zn.onCommitFiberRoot(vs,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=ne.T,o=we.p,we.p=2,ne.T=null;try{for(var i=t.onRecoverableError,r=0;r<l.length;r++){var s=l[r];i(s.value,{componentStack:s.stack})}}finally{ne.T=n,we.p=o}}if(l=Hi,i=Vi,Vi=null,l!==null&&(Hi=null,i===null&&(i=[]),e!==null))for(s=0;s<l.length;s++)n=(0,l[s])(i),n!==void 0&&e.finished.finally(n);(La&3)!==0&&td(),Ga(t),o=t.pendingLanes,(a&261930)!==0&&(o&42)!==0?t===ac?es++:(es=0,ac=t):(es=0,ac=null),ws(0,!1)}}function uy(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ts(t)))}function td(){return Bi!==null&&(Bi.skipTransition(),Bi=null),Cm(),xm(),Tm(),Nm()}function Nm(){if(We!==5)return!1;var e=ha,t=ym;ym=0;var n=Gm(La),a=ne.T,l=we.p;try{we.p=32>n?32:n,ne.T=null,n=Sm,Sm=null;var o=ha,i=La;if(We=0,zo=ha=null,La=0,(Ee&6)!==0)throw Error(z(331));var r=Ee;if(Ee|=4,Z0(o.current),K0(o,o.current,i,n),Ee=r,ws(0,!1),zn&&typeof zn.onPostCommitFiberRoot=="function")try{zn.onPostCommitFiberRoot(vs,o)}catch{}return!0}finally{we.p=l,ne.T=a,uy(e,t)}}function fg(e,t,n){t=Fn(n,t),t=am(e.stateNode,t,2),e=Pl(e,t,2),e!==null&&(Ss(e,2),Ga(e))}function Be(e,t,n){if(e.tag===3)fg(e,e,n);else for(;t!==null;){if(t.tag===3){fg(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Yl===null||!Yl.has(a))){e=Fn(n,e),n=N0(2),a=Pl(t,n,2),a!==null&&(E0(n,a,t,e),Ss(a,2),Ga(a));break}}t=t.return}}function yf(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new rx;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Np=!0,l.add(n),e=hx.bind(null,e,t,n),t.then(e,e))}function hx(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Le===e&&(Se&n)===n&&((it===4||it===3&&(Se&62914560)===Se&&300>Dn()-$c)&&(Ee&2)===0?Xi(e,0):Ac|=n,Gi===Se&&(Gi=0)),Ga(e)}function cy(e,t){t===0&&(t=ev()),e=_o(e,t),e!==null&&(Ss(e,t),Ga(e))}function bx(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),cy(e,n)}function gx(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(z(314))}a!==null&&a.delete(t),cy(e,n)}function vx(e,t){return Um(e,t)}var ji=null,pi=null,Em=!1,Bc=!1,Sf=!1,Ll=0;function Ga(e){e!==pi&&e.next===null&&(pi===null?ji=pi=e:pi=pi.next=e),Bc=!0,Em||(Em=!0,Sx())}function ws(e,t){if(!Sf&&Bc){Sf=!0;do for(var n=!1,a=ji;a!==null;){if(!t)if(e!==0){var l=a.pendingLanes;if(l===0)var o=0;else{var i=a.suspendedLanes,r=a.pingedLanes;o=(1<<31-Bn(42|e)+1)-1,o&=l&~(i&~r),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,mg(a,o))}else o=Se,o=Lc(a,a===Le?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||ys(a,o)||(n=!0,mg(a,o));a=a.next}while(n);Sf=!1}}function yx(){dy()}function dy(){Bc=Em=!1;var e=0;Ll!==0&&kx()&&(e=Ll);for(var t=Dn(),n=null,a=ji;a!==null;){var l=a.next,o=fy(a,t);o===0?(a.next=null,n===null?ji=l:n.next=l,l===null&&(pi=n)):(n=a,(e!==0||(o&3)!==0)&&(Bc=!0)),a=l}We!==0&&We!==5||ws(e,!1),Ll!==0&&(Ll=0)}function fy(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Bn(o),r=1<<i,s=l[i];s===-1?((r&n)===0||(r&a)!==0)&&(l[i]=_1(r,t)):s<=t&&(e.expiredLanes|=r),o&=~r}if(t=Le,n=Se,n=Lc(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(De===2||De===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Zd(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ys(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&Zd(a),Gm(n)){case 2:case 8:n=Zg;break;case 32:n=fc;break;case 268435456:n=$g;break;default:n=fc}return a=my.bind(null,e),n=Um(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&Zd(a),e.callbackPriority=2,e.callbackNode=null,2}function my(e,t){if(We!==0&&We!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(td()&&e.callbackNode!==n)return null;var a=Se;return a=Lc(e,e===Le?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(ny(e,a,t),fy(e,Dn()),e.callbackNode!=null&&e.callbackNode===n?my.bind(null,e):null)}function mg(e,t){if(td())return null;ny(e,t,!0)}function Sx(){Ox(function(){(Ee&6)!==0?Um(Qg,yx):dy()})}function wp(){if(Ll===0){var e=ko;e===0&&(e=Nu,Nu<<=1,(Nu&261888)===0&&(Nu=256)),Ll=e}return Ll}function pg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Yu(e)}function Cx(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var o=pg((l[vn]||null).action),i=a.submitter;i&&(t=(t=i[vn]||null)?pg(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var r=new qc("action","action",null,a,l);e.push({event:r,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ll!==0){var s=new FormData(l,i);tm(n,{pending:!0,data:s,method:l.method,action:o},null,s)}}else typeof o=="function"&&(r.preventDefault(),s=new FormData(l,i),tm(n,{pending:!0,data:s,method:l.method,action:o},o,s))},currentTarget:l}]})}}for(Uu=0;Uu<jf.length;Uu++)qu=jf[Uu],hg=qu.toLowerCase(),bg=qu[0].toUpperCase()+qu.slice(1),ba(hg,"on"+bg);var qu,hg,bg,Uu;ba(Ev,"onAnimationEnd");ba(wv,"onAnimationIteration");ba(Mv,"onAnimationStart");ba("dblclick","onDoubleClick");ba("focusin","onFocus");ba("focusout","onBlur");ba(DC,"onTransitionRun");ba(zC,"onTransitionStart");ba(BC,"onTransitionCancel");ba(Rv,"onTransitionEnd");Li("onMouseEnter",["mouseout","mouseover"]);Li("onMouseLeave",["mouseout","mouseover"]);Li("onPointerEnter",["pointerout","pointerover"]);Li("onPointerLeave",["pointerout","pointerover"]);Ho("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ho("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ho("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ho("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ho("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ho("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cs));function py(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var i=a.length-1;0<=i;i--){var r=a[i],s=r.instance,u=r.currentTarget;if(r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=u;try{o(l)}catch(c){pc(c)}l.currentTarget=null,o=s}else for(i=0;i<a.length;i++){if(r=a[i],s=r.instance,u=r.currentTarget,r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=u;try{o(l)}catch(c){pc(c)}l.currentTarget=null,o=s}}}}function ge(e,t){var n=t[cb];n===void 0&&(n=t[cb]=new Set);var a=e+"__bubble";n.has(a)||(hy(t,e,2,!1),n.add(a))}function Cf(e,t,n){var a=0;t&&(a|=4),hy(n,e,a,t)}var Gu="_reactListening"+Math.random().toString(36).slice(2);function Mp(e){if(!e[Gu]){e[Gu]=!0,iv.forEach(function(n){n!=="selectionchange"&&(xx.has(n)||Cf(n,!1,e),Cf(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Gu]||(t[Gu]=!0,Cf("selectionchange",!1,t))}}function hy(e,t,n,a){switch(Uy(t)){case 2:var l=p2;break;case 8:l=h2;break;default:l=Bp}n=l.bind(null,t,n,e),l=void 0,!qf||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function xf(e,t,n,a,l){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var r=a.stateNode.containerInfo;if(r===l)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===l)return;i=i.return}for(;r!==null;){if(i=yo(r),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=o=i;continue e}r=r.parentNode}}a=a.return}pv(function(){var u=o,c=Xm(n),p=[];e:{var f=kv.get(e);if(f!==void 0){var m=qc,v=e;switch(e){case"keypress":if(Iu(n)===0)break e;case"keydown":case"keyup":m=sC;break;case"focusin":v="focus",m=af;break;case"focusout":v="blur",m=af;break;case"beforeblur":case"afterblur":m=af;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=vb;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Q1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=mC;break;case Ev:case wv:case Mv:m=W1;break;case Rv:m=hC;break;case"scroll":case"scrollend":m=K1;break;case"wheel":m=gC;break;case"copy":case"cut":case"paste":m=tC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Sb;break;case"submit":m=dC;break;case"toggle":case"beforetoggle":m=yC}var T=(t&4)!==0,N=!T&&(e==="scroll"||e==="scrollend"),h=T?f!==null?f+"Capture":null:f;T=[];for(var b=u,C;b!==null;){var y=b;if(C=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||C===null||h===null||(y=ns(b,h),y!=null&&T.push(ds(b,y,C))),N)break;b=b.return}0<T.length&&(f=new m(f,v,null,n,c),p.push({event:f,listeners:T}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",m&&n!==Uf&&(v=n.relatedTarget||n.fromElement)&&(yo(v)||v[Qi]))break e;(f||m)&&(v=c.window===c?c:(m=c.ownerDocument)?m.defaultView||m.parentWindow:window,f?(m=n.relatedTarget||n.toElement,f=u,m=m?yo(m):null,m!==null&&(N=gs(m),T=m.tag,m!==N||T!==5&&T!==27&&T!==6)&&(m=null)):(f=null,m=u),f!==m&&(T=vb,y="onMouseLeave",h="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(T=Sb,y="onPointerLeave",h="onPointerEnter",b="pointer"),N=f==null?v:Ur(f),C=m==null?v:Ur(m),v=new T(y,b+"leave",f,n,c),v.target=N,v.relatedTarget=C,y=null,yo(c)===u&&(T=new T(h,b+"enter",m,n,c),T.target=C,T.relatedTarget=N,y=T),N=y,T=f&&m?Mf(f,m,Tx):null,f!==null&&gg(p,v,f,T,!1),m!==null&&N!==null&&gg(p,N,m,T,!0)))}e:{if(f=u?Ur(u):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var E=Nb;else if(Tb(f))if(Sv)E=kC;else{E=MC;var R=wC}else m=f.nodeName,!m||m.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&Pm(u.elementType)&&(E=Nb):E=RC;if(E&&(E=E(e,u))){yv(p,E,n,c);break e}R&&R(e,f,u)}switch(R=u?Ur(u):window,e){case"focusin":(Tb(R)||R.contentEditable==="true")&&(Si=R,Pf=u,jr=null);break;case"focusout":jr=Pf=Si=null;break;case"mousedown":Xf=!0;break;case"contextmenu":case"mouseup":case"dragend":Xf=!1,Rb(p,n,c);break;case"selectionchange":if(OC)break;case"keydown":case"keyup":Rb(p,n,c)}var A;if(Jm)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else yi?gv(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(bv&&n.locale!=="ko"&&(yi||M!=="onCompositionStart"?M==="onCompositionEnd"&&yi&&(A=hv()):(Bl=c,jm="value"in Bl?Bl.value:Bl.textContent,yi=!0)),R=Hc(u,M),0<R.length&&(M=new yb(M,e,null,n,c),p.push({event:M,listeners:R}),A?M.data=A:(A=vv(n),A!==null&&(M.data=A)))),(A=CC?xC(e,n):TC(e,n))&&(M=Hc(u,"onBeforeInput"),0<M.length&&(R=new yb("onBeforeInput","beforeinput",null,n,c),p.push({event:R,listeners:M}),R.data=A)),Cx(p,e,u,n,c)}py(p,t)})}function ds(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Hc(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,o=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||o===null||(l=ns(e,n),l!=null&&a.unshift(ds(e,l,o)),l=ns(e,t),l!=null&&a.push(ds(e,l,o))),e.tag===3)return a;e=e.return}return[]}function Tx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function gg(e,t,n,a,l){for(var o=t._reactName,i=[];n!==null&&n!==a;){var r=n,s=r.alternate,u=r.stateNode;if(r=r.tag,s!==null&&s===a)break;r!==5&&r!==26&&r!==27||u===null||(s=u,l?(u=ns(n,o),u!=null&&i.unshift(ds(n,u,s))):l||(u=ns(n,o),u!=null&&i.push(ds(n,u,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Nx=/\r\n?/g,Ex=/\u0000|\uFFFD/g;function vg(e){return(typeof e=="string"?e:""+e).replace(Nx,`
`).replace(Ex,"")}function by(e,t){return t=vg(t),vg(e)===t}function ze(e,t,n,a,l,o){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Ui(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Ui(e,""+a);else return;break;case"className":Mu(e,"class",a);break;case"tabIndex":Mu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Mu(e,n,a);break;case"style":mv(e,a,o);return;case"data":if(t!=="object"){Mu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Yu(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&ze(e,t,"name",l.name,l,null),ze(e,t,"formEncType",l.formEncType,l,null),ze(e,t,"formMethod",l.formMethod,l,null),ze(e,t,"formTarget",l.formTarget,l,null)):(ze(e,t,"encType",l.encType,l,null),ze(e,t,"method",l.method,l,null),ze(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Yu(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Ba);return;case"onScroll":a!=null&&ge("scroll",e);return;case"onScrollEnd":a!=null&&ge("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Yu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":ge("beforetoggle",e),ge("toggle",e),ju(e,"popover",a);break;case"xlinkActuate":Wa(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Wa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Wa(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Wa(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Wa(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Wa(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Wa(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Wa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Wa(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":ju(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=J1.get(n)||n,ju(e,n,a);else return}Ne=!0}function wm(e,t,n,a,l,o){switch(n){case"style":mv(e,a,o);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Ui(e,a);else if(typeof a=="number"||typeof a=="bigint")Ui(e,""+a);else return;break;case"onScroll":a!=null&&ge("scroll",e);return;case"onScrollEnd":a!=null&&ge("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Ba);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!rv.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),o=n.slice(2,l?n.length-7:void 0),t=e[vn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,a,l);break e}Ne=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):ju(e,n,a)}return}Ne=!0}function qt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",e),ge("load",e);var a=!1,l=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:ze(e,t,o,i,n,null)}}l&&ze(e,t,"srcSet",n.srcSet,n,null),a&&ze(e,t,"src",n.src,n,null);return;case"input":ge("invalid",e);var r=o=i=l=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var c=n[a];if(c!=null)switch(a){case"name":l=c;break;case"type":i=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":o=c;break;case"defaultValue":r=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(z(137,t));break;default:ze(e,t,a,c,n,null)}}cv(e,o,r,s,u,i,l,!1);return;case"select":ge("invalid",e),a=i=o=null;for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case"value":o=r;break;case"defaultValue":i=r;break;case"multiple":a=r;default:ze(e,t,l,r,n,null)}t=o,n=i,e.multiple=!!a,t!=null?Ri(e,!!a,t,!1):n!=null&&Ri(e,!!a,n,!0);return;case"textarea":ge("invalid",e),o=l=a=null;for(i in n)if(n.hasOwnProperty(i)&&(r=n[i],r!=null))switch(i){case"value":a=r;break;case"defaultValue":l=r;break;case"children":o=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(z(91));break;default:ze(e,t,i,r,n,null)}fv(e,a,l,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":ze(e,t,s,a,n,null));return;case"dialog":ge("beforetoggle",e),ge("toggle",e),ge("cancel",e),ge("close",e);break;case"iframe":case"object":ge("load",e);break;case"video":case"audio":for(a=0;a<cs.length;a++)ge(cs[a],e);break;case"image":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"embed":case"source":case"link":ge("error",e),ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:ze(e,t,u,a,n,null)}return;default:if(Pm(t)){for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!==void 0&&wm(e,t,c,a,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(a=n[r],a!=null&&ze(e,t,r,a,n,null))}var wx={};function Mx(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,o=null,i=null,r=null,s=null,u=null,c=null;for(m in n){var p=n[m];if(n.hasOwnProperty(m)&&p!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(m)||ze(e,t,m,null,a,p)}}for(var f in a){var m=a[f];if(p=n[f],a.hasOwnProperty(f)&&(m!=null||p!=null))switch(f){case"type":m!==p&&(Ne=!0),o=m;break;case"name":m!==p&&(Ne=!0),l=m;break;case"checked":m!==p&&(Ne=!0),u=m;break;case"defaultChecked":m!==p&&(Ne=!0),c=m;break;case"value":m!==p&&(Ne=!0),i=m;break;case"defaultValue":m!==p&&(Ne=!0),r=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(z(137,t));break;default:m!==p&&ze(e,t,f,m,a,p)}}Lf(e,i,r,s,u,c,o,l);return;case"select":m=i=r=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":m=s;default:a.hasOwnProperty(o)||ze(e,t,o,null,a,s)}for(l in a)if(o=a[l],s=n[l],a.hasOwnProperty(l)&&(o!=null||s!=null))switch(l){case"value":o!==s&&(Ne=!0),f=o;break;case"defaultValue":o!==s&&(Ne=!0),r=o;break;case"multiple":o!==s&&(Ne=!0),i=o;default:o!==s&&ze(e,t,l,o,a,s)}t=r,n=i,a=m,f!=null?Ri(e,!!n,f,!1):!!a!=!!n&&(t!=null?Ri(e,!!n,t,!0):Ri(e,!!n,n?[]:"",!1));return;case"textarea":m=f=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null&&!a.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:ze(e,t,r,null,a,l)}for(i in a)if(l=a[i],o=n[i],a.hasOwnProperty(i)&&(l!=null||o!=null))switch(i){case"value":l!==o&&(Ne=!0),f=l;break;case"defaultValue":l!==o&&(Ne=!0),m=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:l!==o&&ze(e,t,i,l,a,o)}dv(e,f,m);return;case"option":for(var v in n)f=n[v],n.hasOwnProperty(v)&&f!=null&&!a.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:ze(e,t,v,null,a,f));for(s in a)f=a[s],m=n[s],a.hasOwnProperty(s)&&f!==m&&(f!=null||m!=null)&&(s==="selected"?(f!==m&&(Ne=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):ze(e,t,s,f,a,m));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var T in n)f=n[T],n.hasOwnProperty(T)&&f!=null&&!a.hasOwnProperty(T)&&ze(e,t,T,null,a,f);for(u in a)if(f=a[u],m=n[u],a.hasOwnProperty(u)&&f!==m&&(f!=null||m!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(z(137,t));break;default:ze(e,t,u,f,a,m)}return;default:if(Pm(t)){for(var N in n)f=n[N],n.hasOwnProperty(N)&&f!==void 0&&!a.hasOwnProperty(N)&&wm(e,t,N,void 0,a,f);for(c in a)f=a[c],m=n[c],!a.hasOwnProperty(c)||f===m||f===void 0&&m===void 0||wm(e,t,c,f,a,m);return}}for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!a.hasOwnProperty(h)&&ze(e,t,h,null,a,f);for(p in a)f=a[p],m=n[p],!a.hasOwnProperty(p)||f===m||f==null&&m==null||ze(e,t,p,f,a,m)}function yg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Rx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],o=l.transferSize,i=l.initiatorType,r=l.duration;if(o&&r&&yg(i)){for(i=0,r=l.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>r)break;var c=s.transferSize,p=s.initiatorType;c&&yg(p)&&(s=s.responseEnd,i+=c*(s<r?1:(r-u)/(s-u)))}if(--a,t+=8*(o+i)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Mm=null,Rm=null;function fs(e){return e.nodeType===9?e:e.ownerDocument}function Sg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function gy(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function vy(e,t,n,a){return n=fs(n).createElement(e),n[Vt]=a,n[vn]=t,qt(n,e,t),At(n),n}function km(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Tf=null;function kx(){var e=window.event;return e&&e.type==="popstate"?e===Tf?!1:(Tf=e,!0):(Tf=null,!1)}var Rp=typeof setTimeout=="function"?setTimeout:void 0,Ax=typeof clearTimeout=="function"?clearTimeout:void 0,Cg=typeof Promise=="function"?Promise:void 0,xg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Rp,Ox=typeof queueMicrotask=="function"?queueMicrotask:typeof Cg<"u"?function(e){return Cg.resolve(null).then(e).catch(Dx)}:Rp;function Dx(e){setTimeout(function(){throw e})}function to(e){return e==="head"}function Tg(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),Fi(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Ef(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Ef(n);for(var o=n.firstChild;o;){var i=o.nextSibling,r=o.nodeName;o[Cs]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&Ef(e.ownerDocument.body);n=l}while(n);Fi(t)}function Ng(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function yy(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var o=t[l];0<o.width&&0<o.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Sy(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Cy(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Am(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Cy(t,n,e)}function zx(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Cy(t,n,e)}function Bx(e){return e.documentElement.clientHeight}function Hx(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Vx(e,t,n,a,l,o,i,r,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var f=u.defaultView,m=f.navigation&&f.navigation.transition,v=u.fonts.status;a();var T=[];if(v==="loaded"&&(Bx(u),u.fonts.status==="loading"&&T.push(u.fonts.ready)),v=T.length,e!==null)for(var N=e.suspenseyImages,h=0,b=0;b<N.length;b++){var C=N[b];if(!C.complete){var y=C.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(h+=zy(C),h>ic){T.length=v;break}C=new Promise(Hx.bind(C)),T.push(C)}}}if(0<T.length)return f=Promise.race([Promise.all(T),new Promise(function(E){return setTimeout(E,500)})]).then(l,l),(m?Promise.allSettled([m.finished,f]):f).then(o,o);if(l(),m)return m.finished.then(o,o);o()},types:n});u.__reactViewTransition=c;var p=[];return c.ready.then(function(){for(var f=u.documentElement.getAnimations({subtree:!0}),m=0;m<f.length;m++){var v=f[m],T=v.effect,N=T.pseudoElement;if(N!=null&&N.startsWith("::view-transition")){p.push(v),v=T.getKeyframes();for(var h=N=void 0,b=!0,C=0;C<v.length;C++){var y=v[C],E=y.width;if(N===void 0)N=E;else if(N!==E){b=!1;break}if(E=y.height,h===void 0)h=E;else if(h!==E){b=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}b&&N!==void 0&&h!==void 0&&(T.setKeyframes(v),b=getComputedStyle(T.target,T.pseudoElement),b.width!==N||b.height!==h)&&(b=v[0],b.width=N,b.height=h,b=v[v.length-1],b.width=N,b.height=h,T.setKeyframes(v))}}i()},function(f){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&s(f)}finally{a(),l(),i()}}),c.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),r()}),c}catch{return a(),l(),i(),null}}function So(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}So.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ue({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};So.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var o=n[l].effect;o!==null&&o.target===e&&o.pseudoElement===t&&a.push(n[l])}return a};So.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function xy(e){return{name:e,group:new So("group",e),imagePair:new So("image-pair",e),old:new So("old",e),new:new So("new",e)}}function _n(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}_n.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(Ty(o,e,t,n)===-1){var i=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(l=i.removeEventListener.bind(i,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=Yi(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:l}),gn(this._fragmentFiber.child,!1,_x,e,r,a)}this._eventListeners=o}};function _x(e,t,n,a){return xt(e).addEventListener(t,n,a),!1}_n.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=Ty(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var o=l.cleanup;l=Yi(l.optionsOrUseCapture),gn(this._fragmentFiber.child,!1,Lx,e,n,l),a.splice(t,1),o!==null&&o()}};function Lx(e,t,n,a){return xt(e).removeEventListener(t,n,a),!1}function Yi(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Eg(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Ty(e,t,n,a){if(e.length===0)return-1;a=Eg(a);for(var l=0;l<e.length;l++){var o=e[l];if(o.type===t&&o.listener===n&&Eg(o.optionsOrUseCapture)===a)return l}return-1}_n.prototype.dispatchEvent=function(e){var t=Bo(this._fragmentFiber);if(t===null)return!0;t=xt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var o=n[l];a.addEventListener(o.type,o.attachedListener,Yi(o.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)o=n[l],a.removeEventListener(o.type,o.attachedListener,Yi(o.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};_n.prototype.focus=function(e){gn(this._fragmentFiber.child,!0,Ny,e,void 0,void 0)};function Ny(e,t){return e.tag===6?!1:(e=xt(e),Qx(e,t))}_n.prototype.focusLast=function(e){var t=[];gn(this._fragmentFiber.child,!0,kp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Ny(t[n],e);n--);};function kp(e,t){return t.push(e),!1}_n.prototype.blur=function(){var e=Bo(this._fragmentFiber);e!==null&&(e=xt(e),e=fs(e).activeElement,e!==null&&gn(this._fragmentFiber.child,!1,Ux,e,void 0,void 0))};function Ux(e,t){return e.tag===6?!1:(e=xt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}_n.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),gn(this._fragmentFiber.child,!1,qx,e,void 0,void 0)};function qx(e,t){return e.tag===6||(e=xt(e),t.observe(e)),!1}_n.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),gn(this._fragmentFiber.child,!1,Gx,e,void 0,void 0);for(var n=t=0;n<pa.length;n++){var a=pa[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):pa[t++]=a}pa.length=t}};function Gx(e,t){return e.tag===6||(e=xt(e),t.unobserve(e)),!1}var pa=[],Nf=!1;function Px(e,t,n){pa.push({fragmentInstance:e,observer:t,instance:n}),Nf||(Nf=!0,Zx(function(){Nf=!1;var a=pa;pa=[];for(var l=0;l<a.length;l++){var o=a[l];o.observer.unobserve(o.instance)}}))}_n.prototype.getClientRects=function(){var e=[];return gn(this._fragmentFiber.child,!1,Xx,e,void 0,void 0),e};function Xx(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=xt(e),t.push.apply(t,e.getClientRects());return!1}_n.prototype.getRootNode=function(e){var t=Bo(this._fragmentFiber);return t===null?this:xt(t).getRootNode(e)};_n.prototype.compareDocumentPosition=function(e){var t=Bo(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];gn(this._fragmentFiber.child,!1,kp,n,void 0,void 0);var a=xt(t);if(n.length===0){if(n=a,lb(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Jg(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=xt(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=xt(n[0]),l=xt(n[n.length-1]);var o=lb(this._fragmentFiber)?t.parentElement:a;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),r=l.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=a&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||o&&l===e||s||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!o&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||jx(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function jx(e,t,n,a,l){var o=yo(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=l.ownerDocument,l===o||l===o.documentElement||l===o.body;e:{for(o=t,t=Bo(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=Mf(n,o,ob),t===null?t=!1:(gn(t,!0,S1,o,n),o=hi,hi=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===a)&&(t=Mf(a,o,ob),t===null?t=!1:(gn(t,!0,C1,o,a),o=hi,wf=hi=null,t=o!==null)),t):!1}function wg(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}_n.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];gn(this._fragmentFiber.child,!1,kp,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Jg(this._fragmentFiber);if(a=n?a[1]||a[0]||Bo(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=xt(a),wg(e,n);return}if(a=xt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=xt(l),wg(l,n)):xt(l).scrollIntoView(e),a+=n?-1:1}};function Yx(e,t){return e=xt(e),Ey(e,t),!1}function Ey(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function wy(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,Yi(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,r=0;r<pa.length;r++){var s=pa[r];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(pa[i++]=s)}pa.length=i,o.observe(e)}),Ey(e,t))}function Jx(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,Yi(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?Px(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Om(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Om(n),Uc(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Ix(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Cs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Zn(e.nextSibling),e===null)break}return null}function Kx(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Zn(e.nextSibling),e===null))return null;return e}function My(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Zn(e.nextSibling),e===null))return null;return e}function Dm(e){return e.data==="$?"||e.data==="$~"}function Ap(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Fx(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Zn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var zm=null;function Mg(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Zn(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Rg(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Qx(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function Zx(e){xg(function(){xg(function(t){return e(t)})})}function Ry(e,t,n){switch(t=fs(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function ky(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&ze(e,t,a,null,wx,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ba&&(e.onclick=null),Uc(e)}function Ef(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Uc(e)}var $n=new Map,kg=new Set;function ms(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ml=we.d;we.d={f:$x,r:Wx,D:e2,C:t2,L:n2,m:a2,X:o2,S:l2,M:i2};function $x(){var e=ml.f(),t=Wc();return e||t}function Wx(e){var t=Zi(e);t!==null&&t.tag===5&&t.type==="form"?m0(t):ml.r(e)}var tr=typeof document>"u"?null:document;function Ay(e,t,n){var a=tr;if(a&&typeof t=="string"&&t){var l=Kn(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),kg.has(l)||(kg.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),qt(t,"link",e),At(t),a.head.appendChild(t)))}}function e2(e){ml.D(e),Ay("dns-prefetch",e,null)}function t2(e,t){ml.C(e,t),Ay("preconnect",e,t)}function n2(e,t,n){ml.L(e,t,n);var a=tr;if(a&&e&&t){var l='link[rel="preload"][as="'+Kn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Kn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Kn(n.imageSizes)+'"]')):l+='[href="'+Kn(e)+'"]';var o=l;switch(t){case"style":o=Ji(e);break;case"script":o=nr(e)}if(!($n.has(o)||(e=Ue({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),$n.set(o,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(Ms(o))||t==="script"&&a.querySelector(Rs(o))))){var i=a.createElement("link");qt(i,"link",e),t==="style"&&(i[mc]=!0,i.onload=i.onerror=function(){ov(i)}),At(i),a.head.appendChild(i)}}}function a2(e,t){ml.m(e,t);var n=tr;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+Kn(a)+'"][href="'+Kn(e)+'"]',o=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=nr(e)}if(!$n.has(o)&&(e=Ue({rel:"modulepreload",href:e},t),$n.set(o,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Rs(o)))return}a=n.createElement("link"),qt(a,"link",e),At(a),n.head.appendChild(a)}}}function l2(e,t,n){ml.S(e,t,n);var a=tr;if(a&&e){var l=Mi(a).hoistableStyles,o=Ji(e);t=t||"default";var i=l.get(o);if(!i){var r={loading:0,preload:null};if(i=a.querySelector(Ms(o)))r.loading=5;else{e=Ue({rel:"stylesheet",href:e,"data-precedence":t},n),(n=$n.get(o))&&Op(e,n);var s=i=a.createElement("link");At(s),qt(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){r.loading|=1}),s.addEventListener("error",function(){r.loading|=2}),r.loading|=4,lc(i,t,a)}i={type:"stylesheet",instance:i,count:1,state:r},l.set(o,i)}}}function o2(e,t){ml.X(e,t);var n=tr;if(n&&e){var a=Mi(n).hoistableScripts,l=nr(e),o=a.get(l);o||(o=n.querySelector(Rs(l)),o||(e=Ue({src:e,async:!0},t),(t=$n.get(l))&&Dp(e,t),o=n.createElement("script"),At(o),qt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function i2(e,t){ml.M(e,t);var n=tr;if(n&&e){var a=Mi(n).hoistableScripts,l=nr(e),o=a.get(l);o||(o=n.querySelector(Rs(l)),o||(e=Ue({src:e,async:!0,type:"module"},t),(t=$n.get(l))&&Dp(e,t),o=n.createElement("script"),At(o),qt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function Ag(e,t,n,a){var l=(l=Ul.current)?ms(l):null;if(!l)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ji(n.href),t=Mi(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ji(n.href);var o=Mi(l).hoistableStyles,i=o.get(e);if(i||(l=l.ownerDocument||l,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=l.querySelector(Ms(e)))?o._p||(i.instance=o,i.state.loading=5):(o=$n.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},$n.set(e,o)),r2(l,e,o,i.state))),t&&a===null)throw Error(z(528,""));return i}if(t&&a!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=nr(n),t=Mi(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function Ji(e){return'href="'+Kn(e)+'"'}function Ms(e){return'link[rel="stylesheet"]['+e+"]"}function Oy(e){return Ue({},e,{"data-precedence":e.precedence,precedence:null})}function r2(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[mc]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[mc]=!0,t.onload=t.onerror=ov.bind(null,t),qt(t,"link",n),At(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function nr(e){return'[src="'+Kn(e)+'"]'}function Rs(e){return"script[async]"+e}function Og(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Kn(n.href)+'"]');if(a)return t.instance=a,At(a),a;var l=Ue({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),At(a),qt(a,"style",l),lc(a,n.precedence,e),t.instance=a;case"stylesheet":l=Ji(n.href);var o=e.querySelector(Ms(l));if(o)return t.state.loading|=4,t.instance=o,At(o),o;a=Oy(n),(l=$n.get(l))&&Op(a,l),o=(e.ownerDocument||e).createElement("link"),At(o);var i=o;return i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),qt(o,"link",a),t.state.loading|=4,lc(o,n.precedence,e),t.instance=o;case"script":return o=nr(n.src),(l=e.querySelector(Rs(o)))?(t.instance=l,At(l),l):(a=n,(l=$n.get(o))&&(a=Ue({},n),Dp(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),At(l),qt(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,lc(a,n.precedence,e));return t.instance}function lc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,o=l,i=0;i<a.length;i++){var r=a[i];if(r.dataset.precedence===t)o=r;else if(o!==l)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Op(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Dp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var oc=null;function Dg(e,t,n){if(oc===null){var a=new Map,l=oc=new Map;l.set(n,a)}else l=oc,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var o=n[l];if(!(o[Cs]||o[Vt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var r=a.get(i);r?r.push(o):a.set(i,[o])}}return a}function Bm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function s2(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function zg(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Dy(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function zy(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Bg(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=zy(t),e.suspenseyImages.push(t)),e=d2.bind(e),t.decode().then(e,e))}function u2(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=Ji(a.href),o=t.querySelector(Ms(l));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ps.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,At(o);return}o=t.ownerDocument||t,a=Oy(a),(l=$n.get(l))&&Op(a,l),o=o.createElement("link"),At(o);var i=o;i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),qt(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=ps.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ic=0;function c2(e,t){return e.stylesheets&&e.count===0&&rc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&rc(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&ic===0&&(ic=62500*Rx());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&rc(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>ic?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function By(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)rc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ps(){this.count--,By(this)}function d2(){this.imgCount--,By(this)}var Vc=null;function rc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Vc=new Map,t.forEach(f2,e),Vc=null,ps.call(e))}function f2(e,t){if(!(t.state.loading&4)){var n=Vc.get(e);if(n)var a=n.get(null);else{n=new Map,Vc.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<l.length;o++){var i=l[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),a=i)}a&&n.set(null,a)}l=t.instance,i=l.getAttribute("data-precedence"),o=n.get(i)||a,o===a&&n.set(null,l),n.set(i,l),this.count++,a=ps.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),o?o.parentNode.insertBefore(l,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Ii={$$typeof:za,Provider:null,Consumer:null,_currentValue:Co,_currentValue2:Co,_threadCount:0};function m2(e,t,n,a,l,o,i,r,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=$d(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$d(0),this.hiddenUpdates=$d(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Hy(e,t,n,a,l,o,i,r,s,u,c,p){return e=new m2(e,t,n,i,s,u,c,p,r),t=1,o===!0&&(t|=24),o=hn(3,null,null,t),e.current=o,o.stateNode=e,t=$m(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},tp(o),e}function Vy(e){return e?(e=Ti,e):Ti}function _y(e,t,n,a,l,o){l=Vy(l),a.context===null?a.context=l:a.pendingContext=l,a=Gl(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=Pl(e,a,t),n!==null&&(bn(n,e,t),Jr(n,e,t))}function Hg(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function zp(e,t){Hg(e,t),(e=e.alternate)&&Hg(e,t)}function Ly(e){if(e.tag===13||e.tag===31){var t=_o(e,67108864);t!==null&&bn(t,e,67108864),zp(e,67108864)}}function Vg(e){if(e.tag===13||e.tag===31){var t=Hn();t=qm(t);var n=_o(e,t);n!==null&&bn(n,e,t),zp(e,t)}}var Ki=!0;function p2(e,t,n,a){var l=ne.T;ne.T=null;var o=we.p;try{we.p=2,Bp(e,t,n,a)}finally{we.p=o,ne.T=l}}function h2(e,t,n,a){var l=ne.T;ne.T=null;var o=we.p;try{we.p=8,Bp(e,t,n,a)}finally{we.p=o,ne.T=l}}function Bp(e,t,n,a){if(Ki){var l=Hm(a);if(l===null)xf(e,t,a,_c,n),_g(e,a);else if(g2(l,e,t,n,a))a.stopPropagation();else if(_g(e,a),t&4&&-1<b2.indexOf(e)){for(;l!==null;){var o=Zi(l);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=bo(o.pendingLanes);if(i!==0){var r=o;for(r.pendingLanes|=2,r.entangledLanes|=2;i;){var s=1<<31-Bn(i);r.entanglements[1]|=s,i&=~s}Ga(o),(Ee&6)===0&&(Oc=Dn()+500,ws(0,!1))}}break;case 31:case 13:r=_o(o,2),r!==null&&bn(r,o,2),Wc(),zp(o,2)}if(o=Hm(a),o===null&&xf(e,t,a,_c,n),o===l)break;l=o}l!==null&&a.stopPropagation()}else xf(e,t,a,null,n)}}function Hm(e){return e=Xm(e),Hp(e)}var _c=null;function Hp(e){if(_c=null,e=yo(e),e!==null){var t=gs(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Xg(t),e!==null)return e;e=null}else if(n===31){if(e=jg(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return _c=e,null}function Uy(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(A1()){case Qg:return 2;case Zg:return 8;case fc:case O1:return 32;case $g:return 268435456;default:return 32}default:return 32}}var Vm=!1,Jl=null,Il=null,Kl=null,hs=new Map,bs=new Map,Dl=[],b2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function _g(e,t){switch(e){case"focusin":case"focusout":Jl=null;break;case"dragenter":case"dragleave":Il=null;break;case"mouseover":case"mouseout":Kl=null;break;case"pointerover":case"pointerout":hs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":bs.delete(t.pointerId)}}function Hr(e,t,n,a,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[l]},t!==null&&(t=Zi(t),t!==null&&Ly(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function g2(e,t,n,a,l){switch(t){case"focusin":return Jl=Hr(Jl,e,t,n,a,l),!0;case"dragenter":return Il=Hr(Il,e,t,n,a,l),!0;case"mouseover":return Kl=Hr(Kl,e,t,n,a,l),!0;case"pointerover":var o=l.pointerId;return hs.set(o,Hr(hs.get(o)||null,e,t,n,a,l)),!0;case"gotpointercapture":return o=l.pointerId,bs.set(o,Hr(bs.get(o)||null,e,t,n,a,l)),!0}return!1}function qy(e){var t=yo(e.target);if(t!==null){var n=gs(t);if(n!==null){if(t=n.tag,t===13){if(t=Xg(n),t!==null){e.blockedOn=t,ub(e.priority,function(){Vg(n)});return}}else if(t===31){if(t=jg(n),t!==null){e.blockedOn=t,ub(e.priority,function(){Vg(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function sc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Hm(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Uf=a,n.target.dispatchEvent(a),Uf=null}else return t=Zi(n),t!==null&&Ly(t),e.blockedOn=n,!1;t.shift()}return!0}function Lg(e,t,n){sc(e)&&n.delete(t)}function v2(){Vm=!1,Jl!==null&&sc(Jl)&&(Jl=null),Il!==null&&sc(Il)&&(Il=null),Kl!==null&&sc(Kl)&&(Kl=null),hs.forEach(Lg),bs.forEach(Lg)}function Pu(e,t){e.blockedOn===t&&(e.blockedOn=null,Vm||(Vm=!0,Tt.unstable_scheduleCallback(Tt.unstable_NormalPriority,v2)))}var Xu=null;function Ug(e){Xu!==e&&(Xu=e,Tt.unstable_scheduleCallback(Tt.unstable_NormalPriority,function(){Xu===e&&(Xu=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Hp(a||n)===null)continue;break}var o=Zi(n);o!==null&&(e.splice(t,3),t-=3,tm(o,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function Fi(e){function t(s){return Pu(s,e)}Jl!==null&&Pu(Jl,e),Il!==null&&Pu(Il,e),Kl!==null&&Pu(Kl,e),hs.forEach(t),bs.forEach(t);for(var n=0;n<Dl.length;n++){var a=Dl[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Dl.length&&(n=Dl[0],n.blockedOn===null);)qy(n),n.blockedOn===null&&Dl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],o=n[a+1],i=l[vn]||null;if(typeof o=="function")i||Ug(n);else if(i){var r=null;if(o&&o.hasAttribute("formAction")){if(l=o,i=o[vn]||null)r=i.formAction;else if(Hp(l)!==null)continue}else r=i.action;typeof r=="function"?n[a+1]=r:(n.splice(a,3),a-=3),Ug(n)}}}function Gy(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return l=i})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Vp(e){this._internalRoot=e}nd.prototype.render=Vp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,a=Hn();_y(n,a,e,t,null,null)};nd.prototype.unmount=Vp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;_y(e.current,2,null,e,null,null),Wc(),t[Qi]=null}};function nd(e){this._internalRoot=e}nd.prototype.unstable_scheduleHydration=function(e){if(e){var t=lv();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Dl.length&&t!==0&&t<Dl[n].priority;n++);Dl.splice(n,0,e),n===0&&qy(e)}};var qg=Gg.version;if(qg!=="19.3.1")throw Error(z(527,qg,"19.3.1"));we.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=y1(t),e=e!==null?Yg(e):null,e=e===null?null:e.stateNode,e};var y2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ne,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Vr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Vr.isDisabled&&Vr.supportsFiber))try{vs=Vr.inject(y2),zn=Vr}catch{}var Vr;ad.createRoot=function(e,t){if(!Pg(e))throw Error(z(299));var n=!1,a="",l=C0,o=x0,i=T0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Hy(e,1,!1,null,null,n,a,null,l,o,i,Gy),e[Qi]=t.current,Mp(e),new Vp(t)};ad.hydrateRoot=function(e,t,n){if(!Pg(e))throw Error(z(299));var a=!1,l="",o=C0,i=x0,r=T0,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=Hy(e,1,!0,t,n??null,a,l,s,o,i,r,Gy),t.context=Vy(null),n=t.current,a=Hn(),a=qm(a),l=Gl(a),l.callback=null,Pl(n,l,a),n=a,t.current.lanes=n,Ss(t,n),Ga(t),e[Qi]=t.current,Mp(e),new nd(t)};ad.version="19.3.1"});var Yy=wa((mw,jy)=>{"use strict";_();function Xy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xy)}catch(e){console.error(e)}}Xy(),jy.exports=Py()});var Qy=wa(id=>{"use strict";_();var T2=Symbol.for("react.transitional.element"),N2=Symbol.for("react.fragment");function Fy(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var l in t)l!=="key"&&(n[l]=t[l])}else n=t;return t=n.ref,{$$typeof:T2,type:e,key:a,ref:t!==void 0?t:null,props:n}}id.Fragment=N2;id.jsx=Fy;id.jsxs=Fy});var Z=wa((yw,Zy)=>{"use strict";_();Zy.exports=Qy()});_();var ee=L(ke(),1),_S=L(Yy(),1);var ra={};Od(ra,{Accordion:()=>rr,Alert:()=>co,AlertDialog:()=>Us,Allocation:()=>ch,ArrowDownIcon:()=>Kp,AspectRatio:()=>Ws,Attachment:()=>xr,Avatar:()=>Un,BackIcon:()=>pl,Badge:()=>cn,Blank:()=>Qa,Box:()=>oo,Breadcrumb:()=>Qs,Bubble:()=>Cr,Button:()=>Q,ButtonGroup:()=>Ls,Calendar:()=>Ko,CalendarIcon:()=>fd,Card:()=>Qo,Carousel:()=>Ks,Chart:()=>$o,CheckIcon:()=>Xt,Checkbox:()=>Nn,ChevronIcon:()=>Cn,ClockIcon:()=>Zp,CloseIcon:()=>sn,Cluster:()=>Nr,CodeBlock:()=>lt,Collapsible:()=>ir,Collection:()=>su,Combobox:()=>io,Command:()=>ro,CommandIcon:()=>zs,Confirm:()=>bd,ContextMenu:()=>Gs,CopyIcon:()=>ks,DataTable:()=>Ia,DatePicker:()=>vr,DateRange:()=>Cl,Dialog:()=>br,Direction:()=>au,DownIcon:()=>Wn,DownloadIcon:()=>Yp,Drawer:()=>js,DropIcon:()=>M2,DropdownMenu:()=>bl,Empty:()=>Sa,EyeIcon:()=>As,Field:()=>zt,FileIcon:()=>Xo,FirstIcon:()=>Pp,Fold:()=>xn,FoldX:()=>z2,Form:()=>Tl,FormField:()=>vt,FormSection:()=>ru,Fuse:()=>tt,GaugeIcon:()=>cd,GridIcon:()=>E2,HoverCard:()=>Hs,IconButton:()=>Ja,InfoIcon:()=>Qp,Inline:()=>ft,Input:()=>be,InputGroup:()=>ur,InputOTP:()=>cr,Item:()=>aa,Joined:()=>rt,Kbd:()=>yr,Label:()=>Ps,LastIcon:()=>Xp,Ledger:()=>Y2,ListIcon:()=>dd,Marker:()=>lu,Menubar:()=>qs,Message:()=>Fa,MessageScroller:()=>ou,MoonIcon:()=>Ip,MoreIcon:()=>Fp,MultiCombobox:()=>mr,MultiSelect:()=>va,NativeSelect:()=>pr,NavigationMenu:()=>Fs,Pagination:()=>gr,PersonIcon:()=>w2,Picker:()=>yl,PlusIcon:()=>Po,Popover:()=>jo,Pressable:()=>ih,PrinterIcon:()=>or,Progress:()=>ta,ProofCompare:()=>sh,Questionnaire:()=>Wo,RadioGroup:()=>Yo,Repeat:()=>oh,Resizable:()=>Js,ReturnIcon:()=>md,Reveal:()=>Tr,RevisionField:()=>uh,SNAPPY:()=>hd,ScrollArea:()=>nu,SearchIcon:()=>ar,Select:()=>Tn,SendIcon:()=>ud,Sentence:()=>ei,Separator:()=>eu,Sheet:()=>Xs,Sidebar:()=>Ys,SidebarIcon:()=>jp,Skeleton:()=>Zo,SlatsIcon:()=>Os,Slider:()=>ya,Spinner:()=>tu,Stack:()=>He,StackIcon:()=>Ds,Stage:()=>so,SunIcon:()=>Jp,Surface:()=>qn,Switch:()=>$t,Table:()=>Io,Tabs:()=>Jo,Tape:()=>hr,Textarea:()=>vl,TimeInput:()=>Fo,Toaster:()=>lh,Toggle:()=>lo,ToggleGroup:()=>fr,Tooltip:()=>Bs,Trace:()=>xl,TrashIcon:()=>lr,TrayIcon:()=>sd,Typography:()=>Sr,UpDownIcon:()=>rd,VisuallyHidden:()=>rh,WarnIcon:()=>hl,Wipe:()=>yd,clamp:()=>_e,cx:()=>Ce,engineName:()=>x2,loadRustEngine:()=>qp,makeSpring:()=>ga,outline:()=>Zt,rebalance:()=>Cd,reducedMotion:()=>Ln,report:()=>vd,rove:()=>Xa,rustField:()=>no,toast:()=>j2,useCheckpoint:()=>Sd,useControlled:()=>ue,useDirection:()=>q2,useField:()=>gl,useGlide:()=>_s,useHotkey:()=>Is,useIsoLayoutEffect:()=>fe,useMorph:()=>sr,useSieve:()=>gd,useSpring:()=>yn});_();_();var rn=L(ke(),1),Ce=(...e)=>e.filter(Boolean).join(" "),_e=(e,t,n)=>Math.min(n,Math.max(t,e)),fe=typeof window>"u"?rn.useEffect:rn.useLayoutEffect;function ue(e,t,n){let[a,l]=(0,rn.useState)(t),o=e===void 0?a:e,i=(0,rn.useRef)(n);fe(()=>{i.current=n});let r=(0,rn.useCallback)(s=>{l(s),i.current?.(s)},[]);return[o,r]}var od=8192,S2=()=>Array.from({length:5},()=>new Float32Array(od)),[Nt,Qt,Pt,Uo,qo]=S2(),C2=(e,t,n,a)=>{let l=n/a,o=0;for(let i=0;i<a;i++)for(let r=e;r<t;r++)Qt[r]+=((Pt[r]-Nt[r])*Uo[r]-Qt[r]*qo[r])*l,Nt[r]+=Qt[r]*l;for(let i=e;i<t;i++)Math.abs(Pt[i]-Nt[i])<.002&&Math.abs(Qt[i])<.02?(Nt[i]=Pt[i],Qt[i]=0):o++;return o},Jy=C2,Iy=!1,x2=()=>Iy?"rust":"js",no=null;async function qp(e){try{let t=e instanceof Promise?await(await e).arrayBuffer():e,{instance:n}=await WebAssembly.instantiate(t),a=n.exports,l=[a.x,a.v,a.t,a.k,a.c].map(o=>new Float32Array(a.memory.buffer,o(),od));return[Nt,Qt,Pt,Uo,qo].forEach((o,i)=>l[i].set(o)),[Nt,Qt,Pt,Uo,qo]=l,Jy=a.step,no={boxes:new Float32Array(a.memory.buffer,a.boxes(),256*6),hulls:new Float32Array(a.memory.buffer,a.hulls(),6144),cells:new Float32Array(a.memory.buffer,a.cells(),65536),run:a.field},Iy=!0}catch{return!1}}var Pa=[],ld=[],Go=new Set,_p=0,Lp=0,Ln=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Gp=e=>{Nt[e]=Pt[e],Qt[e]=0,Go.delete(e),Pa[e]?.paint(Nt[e],0),Pa[e]?.rest?.()},Ky=e=>{let t=Math.min((e-Lp)/1e3||.016666666666666666,.03333333333333333);Lp=e,Jy(0,Pa.length,t,8);for(let n of[...Go])Qt[n]===0&&Nt[n]===Pt[n]?Gp(n):Pa[n]?.paint(Nt[n],Qt[n]);_p=Go.size?requestAnimationFrame(Ky):0},Up=e=>{if(Ln())return Gp(e);Go.add(e),_p||(Lp=performance.now()-16,_p=requestAnimationFrame(Ky))};function ga(e,t,n=420,a=34,l){let o=ld.pop()??Pa.length;if(o>=od){let i=e;return{to(r){i=r,t(),l?.()},jump(r){i=r,t()},tune(){},get:()=>i,end(){}}}return Pa[o]={paint:t,rest:l},Nt[o]=Pt[o]=e,Qt[o]=0,Uo[o]=n,qo[o]=a,{to(i){Pt[o]===i&&Nt[o]===i||(Pt[o]=i,Up(o))},jump(i){Nt[o]=Pt[o]=i,Qt[o]=0,Go.delete(o),t()},tune(i,r){Uo[o]=i,qo[o]=r},get:()=>Nt[o],end(){Go.delete(o),Pa[o]=void 0,Nt[o]=Pt[o]=Qt[o]=0,ld.push(o)}}}function yn(e,t,n=420,a=34,l){let o=(0,rn.useRef)(-1),i=(0,rn.useRef)(t),r=(0,rn.useRef)(l),s=(0,rn.useRef)({x:e,k:n,c:a}),u=(0,rn.useRef)(null);return fe(()=>{i.current=t,r.current=l}),fe(()=>{let c=ld.pop()??Pa.length;if(c>=od){i.current(s.current.x,0);return}return Pa[c]={paint:(p,f)=>i.current(p,f),rest:()=>r.current?.()},Nt[c]=Pt[c]=s.current.x,Qt[c]=0,Uo[c]=s.current.k,qo[c]=s.current.c,o.current=c,i.current(Nt[c],0),()=>{s.current.x=Pt[c],Go.delete(c),Pa[c]=void 0,Nt[c]=Pt[c]=Qt[c]=0,ld.push(c),o.current=-1}},[]),u.current??={to(c){let p=o.current;if(p<0){s.current.x=c,i.current(c,0),r.current?.();return}Pt[p]=c,Up(p)},jump(c){let p=o.current;if(s.current.x=c,p<0){i.current(c,0);return}Pt[p]=c,Gp(p)},kick(c){let p=o.current;p<0||Ln()||(Qt[p]+=c,Up(p))},tune(c,p){let f=o.current;f>=0&&(Uo[f]=c,qo[f]=p)},get(){return o.current<0?s.current.x:Nt[o.current]}}}_();var ja=L(ke(),1);_();var j=L(Z(),1),Sn=e=>function({size:n=18,className:a}){return(0,j.jsx)("svg",{className:a?`sl-ico ${a}`:"sl-ico",width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.15,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e})},et=(...e)=>Sn(e.map(t=>(0,j.jsx)("path",{d:t},t))),ar=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,j.jsx)("path",{d:"m16 16 4.2 4.2"})]})),Po=et("M12 5v14","M5 12h14"),Xt=et("m5 12.5 4.6 4.6L19 7.5"),sn=et("M6 6l12 12","M18 6 6 18"),Cn=et("M9 5.8l5.1 4.9q1.4 1.3 0 2.6L9 18.2"),Pp=et("M5 5v14","M18 6l-5 5q-1 1 0 2l5 5"),Xp=et("M19 5v14","M6 6l5 5q1 1 0 2l-5 5"),pl=et("M15 5.8l-5.1 4.9q-1.4 1.3 0 2.6l5.1 4.9"),Wn=et("M5.8 9l4.9 5.1q1.3 1.4 2.6 0L18.2 9"),rd=et("m8 9.5 4-4 4 4","m8 14.5 4 4 4-4"),jp=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"3.5",y:"5",width:"17",height:"14",rx:"3.5"}),(0,j.jsx)("path",{d:"M9.5 5v14"})]})),sd=et("M4 13.5 6.3 6.6A2.3 2.3 0 0 1 8.5 5h7a2.3 2.3 0 0 1 2.2 1.6L20 13.5V17a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17z","M4 13.5h4.2l1.3 2.3h5l1.3-2.3H20"),E2=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,j.jsx)("rect",{x:"13.4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,j.jsx)("rect",{x:"4",y:"13.4",width:"6.6",height:"6.6",rx:"2"}),(0,j.jsx)("rect",{x:"13.4",y:"13.4",width:"6.6",height:"6.6",rx:"2"})]})),Yp=et("M12 4v11","m7.5 10.8 4.5 4.5 4.5-4.5","M5 19.5h14"),Jp=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("circle",{cx:"12",cy:"12",r:"3.8"}),(0,j.jsx)("path",{d:"M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.2 1.2M17.2 17.2l1.2 1.2M5.6 18.4l1.2-1.2M17.2 6.8l1.2-1.2"})]})),Ip=et("M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"),lr=et("M4.5 7h15","M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7","m6.5 7 .8 11a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-11"),ud=et("M20 4 10.8 13.2","M20 4l-5.6 16-3.6-6.8L4 9.6z"),cd=et("M5.2 17.5a8.5 8.5 0 1 1 13.6 0","m12 13.5 3.4-4.2"),dd=et("M9 6.5h11","M9 12h11","M9 17.5h11","M4.6 6.5h.01","M4.6 12h.01","M4.6 17.5h.01"),fd=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"4",y:"5.5",width:"16",height:"14.5",rx:"3.5"}),(0,j.jsx)("path",{d:"M4 10.2h16M8.5 3.5v3.6M15.5 3.5v3.6"})]})),or=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("path",{d:"M7.5 8V5.5A1.5 1.5 0 0 1 9 4h6a1.5 1.5 0 0 1 1.5 1.5V8"}),(0,j.jsx)("path",{d:"M7 16.5H6A2.5 2.5 0 0 1 3.5 14v-3.5A2.5 2.5 0 0 1 6 8h12a2.5 2.5 0 0 1 2.5 2.5V14a2.5 2.5 0 0 1-2.5 2.5h-1"}),(0,j.jsx)("rect",{x:"7.5",y:"13.5",width:"9",height:"6.5",rx:"1.5"})]})),w2=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("circle",{cx:"12",cy:"8.2",r:"3.7"}),(0,j.jsx)("path",{d:"M5 19.5c.8-3.3 3.6-5 7-5s6.200 1.700 7 5"})]})),Xo=et("M13.5 3.500H8A2.500 2.500 0 0 0 5.500 6v12A2.500 2.500 0 0 0 8 20.500h8a2.500 2.500 0 0 0 2.500-2.500V8.500z","M13.500 3.500v5h5"),ks=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"8.500",y:"8.500",width:"11.500",height:"11.500",rx:"3"}),(0,j.jsx)("path",{d:"M15.500 5.200A2.500 2.500 0 0 0 13.300 4H6.500A2.500 2.500 0 0 0 4 6.500v6.800a2.500 2.500 0 0 0 1.200 2.200"})]})),hl=et("M12 8.500v4.500","M12 16.500h.01","M10.200 4.800 3.300 16.700A2 2 0 0 0 5 19.700h14a2 2 0 0 0 1.700-3L13.800 4.800a2.100 2.100 0 0 0-3.600 0z"),Kp=et("M12 5v14","m6.500 13.500 5.500 5.500 5.500-5.500"),As=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("path",{d:"M2.800 12S6 5.800 12 5.800 21.200 12 21.200 12 18 18.200 12 18.200 2.800 12 2.800 12z"}),(0,j.jsx)("circle",{cx:"12",cy:"12",r:"2.800"}),(0,j.jsx)("path",{className:"slash",d:"M4.500 19.500 19.500 4.500"})]})),M2=et("M12 3.500s6 6.300 6 10.500a6 6 0 0 1-12 0c0-4.200 6-10.500 6-10.500z"),Fp=et("M6 12h.01","M12 12h.01","M18 12h.01"),Os=Sn((0,j.jsxs)("g",{fill:"currentColor",stroke:"none",transform:"skewX(-10) translate(2 0)",children:[(0,j.jsx)("rect",{x:"3",y:"6",width:"5",height:"15",rx:"2.5",opacity:".55"}),(0,j.jsx)("rect",{x:"10",y:"3",width:"5",height:"18",rx:"2.5"}),(0,j.jsx)("rect",{x:"17",y:"3",width:"5",height:"12",rx:"2.5",opacity:".75"})]})),Ds=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("path",{d:"M3 8q-1-1 0-1.5l8-4q1-.5 2 0l8 4q1 .5 0 1.5l-8 4q-1 .5-2 0z",fill:"currentColor",fillOpacity:".18"}),(0,j.jsx)("path",{d:"m3 12 8 4q1 .5 2 0l8-4m-18 5 8 4q1 .5 2 0l8-4"})]})),zs=et("M8.5 8.5h-3a3 3 0 1 1 3-3v13a3 3 0 1 1-3-3h13a3 3 0 1 1-3 3v-13a3 3 0 1 1 3 3z"),md=et("M20 5v6q0 4-4 4H4","m9 9-5 5q-1 1 0 2l5 5"),Qp=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"3",y:"3",width:"18",height:"18",rx:"7",fill:"currentColor",fillOpacity:".14"}),(0,j.jsx)("path",{d:"M12 11v5m0-9v.2"})]})),Zp=Sn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,j.jsx)("path",{d:"M12 6.5V12l4 2.5"})]}));_();var Dt=L(ke(),1);_();var $y=new Float32Array(65536),$p=new Float32Array(256*6),eS=new Float32Array(6144),pd=.42;function Wy(e,t,n,a){let l=n[a+4],o=Math.abs(e-n[a])-n[a+2]+l,i=Math.abs(t-n[a+1])-n[a+3]+l;if(o<=0||i<=0)return Math.max(o,i)-l;let r=o*o,s=i*i;return Math.sqrt(Math.sqrt(r*r+s*s))*pd+Math.sqrt(r+s)*(1-pd)-l}function R2(e,t,n,a,l,o,i){for(let r=0;r<a;r++)for(let s=0;s<n;s++){let u=o+s*l,c=i+r*l,p=1e6,f=1e6;for(let m=0;m<e*6;m+=6){let v=Wy(u,c,$p,m),T=$p[m+5],N=Math.max(T-Math.abs(p-v),0);p=Math.min(p,v)-N*N/T/4}for(let m=0;m<t*6;m+=6)f=Math.min(f,Wy(u,c,eS,m));$y[r*n+s]=Math.max(p,f)}return $y}function k2(e,t){let n=(o,i)=>Math.abs(o-i)<.6,a=(o,i,r,s,u)=>{let c=[];for(let p of[...o].sort((f,m)=>n(f[s],m[s])?f[i]-m[i]:f[s]-m[s])){let f=c.find(m=>n(m[s],p[s])&&n(m[u],p[u])&&p[i]-m[i]-m[r]<Math.min(m.k,p.k)/3.2&&p[i]>=m[i]);f?f[r]=Math.max(p[i]+p[r],f[i]+f[r])-f[i]:c.push({...p})}return c},l=a(e,"x","w","y","h");return t?l:a(l,"y","h","x","w")}var A2=[[],[3,0],[0,1],[3,1],[1,2],[3,0,1,2],[0,2],[3,2],[2,3],[2,0],[0,1,2,3],[2,1],[1,3],[1,0],[0,3],[]],O2=Array.from({length:9},(e,t)=>{let n=t/8*(Math.PI/2),a=Math.cos(n),l=Math.sin(n),o=1/((a**4+l**4)**.25*pd+1-pd);return[a*o,l*o]});function D2(e){let t=Math.min(e.r,e.w/2,e.h/2),n=i=>i.toFixed(2),a=[],l=(i,r,s)=>{for(let[u,c]of O2){let[p,f]=s(u,c);a.push([i+p*t,r+f*t])}};l(e.x+e.w-t,e.y+e.h-t,(i,r)=>[i,r]),l(e.x+t,e.y+e.h-t,(i,r)=>[-r,i]),l(e.x+t,e.y+t,(i,r)=>[-i,-r]),l(e.x+e.w-t,e.y+t,(i,r)=>[r,-i]);let o=`M${n(a[0][0])} ${n(a[0][1])}`;for(let i=0;i<4;i++){i&&(o+=`L${n(a[i*9][0])} ${n(a[i*9][1])}`);for(let r=0;r<8;r++){let s=i*9+r,u=a[r?s-1:s],c=a[s],p=a[s+1],f=a[r<7?s+2:s+1];o+=`C${n(c[0]+(p[0]-u[0])/6)} ${n(c[1]+(p[1]-u[1])/6)} ${n(p[0]-(f[0]-c[0])/6)} ${n(p[1]-(f[1]-c[1])/6)} ${n(p[0])} ${n(p[1])}`}}return o+"Z"}function Zt(e,t=!1){let n=k2(e,t),a=Math.min(n.length,256);if(!a)return"";let l=(g,S)=>(!t||Math.min(g.y+g.h,S.y+S.h)-Math.max(g.y,S.y)>0)&&Math.max(g.x-S.x-S.w,S.x-g.x-g.w,g.y-S.y-S.h,S.y-g.y-g.h)<Math.min(g.k,S.k)/2;if(!n.some((g,S)=>n.some((x,B)=>B<S&&l(g,x))))return n.slice(0,a).map(D2).join("");let o=1/0,i=1/0,r=-1/0,s=-1/0;for(let g=0;g<a;g++){let S=n[g];o=Math.min(o,S.x),i=Math.min(i,S.y),r=Math.max(r,S.x+S.w),s=Math.max(s,S.y+S.h)}let u=14,c=r-o+u*2,p=s-i+u*2,f=Math.max(1.5,Math.sqrt(c*p/3e4)),m=Math.ceil(c/f)+1,v=Math.ceil(p/f)+1,T=o-u,N=i-u;if(m*v>65536)return"";let h=no?.boxes??$p;for(let g=0;g<a;g++){let S=n[g],x=g*6,B=S.w/2,D=S.h/2;h[x]=S.x+B,h[x+1]=S.y+D,h[x+2]=B,h[x+3]=D,h[x+4]=Math.min(S.r,B,D),h[x+5]=Math.max(S.k,.01)}let b=no?.hulls??eS,C=0,y=(g,S)=>{if(C>=1024)return;let x=Math.min(g.x,S.x),B=Math.min(g.y,S.y),D=(Math.max(g.x+g.w,S.x+S.w)-x)/2,O=(Math.max(g.y+g.h,S.y+S.h)-B)/2;b.set([x+D,B+O,D,O,Math.min(Math.max(g.r,S.r),Math.max(Math.min(g.w,g.h),Math.min(S.w,S.h))/2),0],C++*6)};for(let g=0;g<a;g++){let S=n[g];y(S,S);for(let x=0;x<g;x++){let B=n[x];l(S,B)&&y(S,B)}}let E;no?(no.run(a,C,m,v,f,T,N),E=no.cells):E=R2(a,C,m,v,f,T,N);let R=new Map;for(let g=0;g<v-1;g++)for(let S=0;S<m-1;S++){let x=g*m+S,B=(E[x]<0?1:0)|(E[x+1]<0?2:0)|(E[x+m+1]<0?4:0)|(E[x+m]<0?8:0);if(B===0||B===15)continue;let D=[x*2,(x+1)*2+1,(x+m)*2,x*2+1],O=A2[B];for(let k=0;k<O.length;k+=2)R.set(D[O[k]],D[O[k+1]])}let A=g=>{let S=g>>1,x=S%m,B=(S-x)/m,D=E[S],O=E[g&1?S+m:S+1],k=D/(D-O);return g&1?[T+x*f,N+(B+k)*f]:[T+(x+k)*f,N+B*f]},M="";for(let g of R.keys()){if(!R.has(g))continue;let S=[];for(let O=g;O!==void 0&&R.has(O);){S.push(A(O));let k=R.get(O);R.delete(O),O=k}let x=S.filter((O,k)=>{let P=S[(k||S.length)-1],X=S[(k+1)%S.length];return Math.abs((O[0]-P[0])*(X[1]-P[1])-(O[1]-P[1])*(X[0]-P[0]))>.02});if(x.length<3)continue;let B=O=>O.toFixed(1),D=O=>{let k=x[O],P=x[(O+1)%x.length];return`${B((k[0]+P[0])/2)} ${B((k[1]+P[1])/2)}`};M+=`M${D(x.length-1)}`+x.map((O,k)=>`Q${B(O[0])} ${B(O[1])} ${D(k)}`).join("")+"Z"}return M}var ao=L(Z(),1);function rt({open:e,onClose:t,anchor:n,copy:a,children:l,label:o,role:i,id:r,align:s="start",flush:u,className:c,focus:p,tone:f="plain",reserveBelow:m}){let[v,T]=(0,Dt.useState)(e);e&&!v&&T(!0);let N=(0,Dt.useRef)(null),h=(0,Dt.useRef)(null),b=(0,Dt.useRef)(null),C=(0,Dt.useRef)(null),y=(0,Dt.useRef)(null),E=(0,Dt.useRef)(null),R=(0,Dt.useRef)(null),A=(0,Dt.useRef)(t),M=(0,Dt.useRef)(null);(0,Dt.useLayoutEffect)(()=>{A.current=t});let g=()=>{let x=R.current,B=_e(E.current?.get()??0,0,1);if(!x||!y.current||!C.current)return;let{a:D,p:O}=x,k=(Oe,mt)=>Oe+(mt-Oe)*B,P={x:k(D.x,O.x),y:k(D.y,O.y),w:Math.max(k(D.w,O.w),1),h:Math.max(k(D.h,O.h),1),r:k(D.r,O.r),k:O.k};u&&n.current&&n.current.style.setProperty("--sl-seam",Math.max(0,D.r-B*O.h)+"px");let X=u?Zt([{x:D.x,y:Math.min(D.y,P.y),w:D.w,h:Math.max(D.y+D.h,P.y+P.h)-Math.min(D.y,P.y),r:D.r,k:0}]):a===null?Zt([P]):Zt([D,P]);y.current.setAttribute("d",X),C.current.style.clipPath=`path("${X}")`,h.current&&(h.current.style.opacity=String(_e((B-.25)/.5,0,1)))},S=x=>{let B=n.current,D=N.current,O=h.current;if(!B||!D||!O)return;let k=u?0:a===null?4:2,P=document.documentElement.clientWidth,X=window.visualViewport,Oe=X?.offsetTop??0,mt=Oe+(X?.height??innerHeight),xe=10;if(x.bottom<Oe||x.top>mt||x.right<0||x.left>P){D.dataset.open==="true"&&A.current();return}O.style.removeProperty("--sl-room"),O.style.width=u?`${x.width}px`:"";let ua=mt-x.bottom-k-xe,ct=x.top-Oe-k-xe,Za=O.scrollHeight,dn=ua<Math.min(Za,440)&&ct>ua;O.style.setProperty("--sl-room",_e(dn?ct:ua,0,440)+"px"),D.dataset.side=dn?"above":"below",u&&(B.dataset.join=D.dataset.side);let{width:Pn,height:Ea}=O.getBoundingClientRect();m&&D.dataset.open==="true"&&B.parentElement?.style.setProperty("--sl-spread",dn?"0px":Ea+k+4+"px");let wt=s==="end"!=(getComputedStyle(B).direction==="rtl"),ca=u?x.left:_e(s==="center"?x.left+x.width/2-Pn/2:wt?x.right-Pn:x.left,xe,Math.max(xe,P-Pn-xe)),Y=dn?x.top-k-Ea:x.bottom+k,Te=Math.min(x.left,ca)-24,Ge=Math.min(x.top,Y)-24;D.style.left=`${Te}px`,D.style.top=`${Ge}px`,D.style.width=`${Math.max(x.right,ca+Pn)-Te+24}px`,D.style.height=`${Math.max(x.bottom,Y+Ea)-Ge+24}px`,O.style.left=`${ca-Te}px`,O.style.top=`${Y-Ge}px`,b.current&&Object.assign(b.current.style,{left:`${x.left-Te}px`,top:`${x.top-Ge}px`,width:`${x.width}px`,height:`${x.height}px`,fontSize:getComputedStyle(B).fontSize,letterSpacing:getComputedStyle(B).letterSpacing});let Yt=getComputedStyle(B),Mt=Math.min(parseFloat(dn?Yt.borderBottomLeftRadius:Yt.borderTopLeftRadius)||18,x.height/2),pt=parseFloat(getComputedStyle(O).borderTopLeftRadius)||22;R.current={a:{x:x.left-Te,y:x.top-Ge,w:x.width,h:x.height,r:Mt,k:34},p:{x:ca-Te,y:Y-Ge,w:Pn,h:Ea,r:pt,k:30}},g()};return(0,Dt.useLayoutEffect)(()=>{if(!v||!n.current)return;let x=N.current,B=n.current;x.showPopover?.(),E.current=ga(0,g,600,47,()=>{E.current?.get()===0&&T(!1)});let D=B.getBoundingClientRect();S(D);let O=0,k=!1,P=()=>{k=!0},X=()=>{let mt=B.getBoundingClientRect();(k||D.x!==mt.x||D.y!==mt.y||D.width!==mt.width||D.height!==mt.height)&&(D=mt,k=!1,S(D)),O=requestAnimationFrame(X)};O=requestAnimationFrame(X);let Oe=new ResizeObserver(P);return Oe.observe(h.current),window.visualViewport?.addEventListener("resize",P),window.visualViewport?.addEventListener("scroll",P),window.addEventListener("resize",P),()=>{cancelAnimationFrame(O),Oe.disconnect(),window.visualViewport?.removeEventListener("resize",P),window.visualViewport?.removeEventListener("scroll",P),window.removeEventListener("resize",P),m&&B.parentElement?.style.removeProperty("--sl-spread"),u&&(delete B.dataset.join,B.style.removeProperty("--sl-seam")),E.current?.end(),E.current=null,x.isConnected&&x.hidePopover?.()}},[v]),(0,Dt.useLayoutEffect)(()=>{if(m){let D=n.current?.parentElement;e?R.current&&N.current?.dataset.side==="below"&&D?.style.setProperty("--sl-spread",R.current.p.h+6+"px"):D?.style.removeProperty("--sl-spread")}E.current?.tune(e?600:760,e?47:52),E.current?.to(e?1:0);let x=h.current,B=D=>x?.querySelector(D);if(e&&p&&x&&!x.contains(document.activeElement)){M.current=n.current?.matches("button,a,input")?n.current:document.activeElement,(B("[data-autofocus], [data-d][tabindex='0'], [aria-selected=true]:is(button, a):not(:disabled)")??B("button:not(:disabled), a[href], input:not(:disabled), [tabindex='0']"))?.focus({preventScroll:!0});let D=document.activeElement;D instanceof HTMLElement&&x.contains(D)&&x.scrollHeight>x.clientHeight&&(x.scrollTop=D.offsetTop-(x.clientHeight-D.offsetHeight)/2)}!e&&M.current&&((N.current?.contains(document.activeElement)||document.activeElement===document.body)&&M.current.focus({preventScroll:!0}),M.current=null)},[e,v,p]),(0,Dt.useEffect)(()=>{if(!e)return;let x=D=>{let O=D.target;!n.current?.contains(O)&&!N.current?.contains(O)&&A.current()},B=D=>{D.target instanceof Element&&D.target.closest("[data-escape-local]")||D.key!=="Escape"||D.defaultPrevented||N.current?.querySelector(".sl-join[data-open=true]")||(D.preventDefault(),D.stopPropagation(),A.current(),(M.current??(n.current?.matches("button, a, input")?n.current:n.current?.querySelector("input:not([type=hidden])")??n.current?.querySelector("button")))?.focus({preventScroll:!0}))};return addEventListener("focusin",x,!0),addEventListener("pointerdown",x,!0),addEventListener("keydown",B,!0),()=>{removeEventListener("focusin",x,!0),removeEventListener("pointerdown",x,!0),removeEventListener("keydown",B,!0)}},[e,n]),v?(0,ao.jsxs)("div",{ref:N,popover:"manual",className:"sl-join","data-open":e,"data-flush":u||void 0,"data-tone":f,children:[(0,ao.jsx)("svg",{"aria-hidden":"true",children:(0,ao.jsx)("path",{ref:y})}),(0,ao.jsxs)("div",{ref:C,className:"sl-join-clip",children:[a!==void 0&&(0,ao.jsx)("div",{ref:b,className:"sl-join-face","aria-hidden":"true",onPointerDown:x=>x.preventDefault(),onClick:t,children:a}),(0,ao.jsx)("div",{ref:h,id:r,role:i,"aria-label":o,className:Ce("sl-join-panel",c),inert:!e,children:l})]})]}):null}var Xa=(e,t="button:not(:disabled), a[href]")=>{let n=[...e.currentTarget.querySelectorAll(t)],a=n.indexOf(document.activeElement),l={ArrowDown:a+1,ArrowUp:a-1,Home:0,End:n.length-1}[e.key];l===void 0||!n.length||(e.preventDefault(),n[(l+n.length)%n.length].focus())};var Fe=L(Z(),1);function xn({open:e,children:t,className:n,...a}){return(0,Fe.jsx)("div",{...a,className:Ce("sl-fold",n),inert:!e,"data-open":e,children:(0,Fe.jsx)("div",{children:t})})}function z2({open:e,children:t}){return(0,Fe.jsx)("span",{className:"sl-foldx","data-open":e,children:(0,Fe.jsx)("span",{children:t})})}function tS({label:e,children:t,on:n,set:a}){let l=(0,ja.useId)();return(0,Fe.jsxs)("div",{children:[(0,Fe.jsxs)("button",{type:"button",className:"sl-head","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:[(0,Fe.jsx)("span",{children:e}),(0,Fe.jsx)(Cn,{size:16,className:"sl-turn"})]}),(0,Fe.jsx)(xn,{open:n,id:l,children:(0,Fe.jsx)("div",{className:"sl-in",children:t})})]})}function ir({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=ue(n,a,l);return(0,Fe.jsx)("div",{className:"sl-list-box",children:(0,Fe.jsx)(tS,{label:e,on:o,set:i,children:t})})}function rr({items:e,multiple:t,value:n,defaultValue:a=[],onValueChange:l}){let[o,i]=ue(n,a,l);return(0,Fe.jsx)("div",{className:"sl-list-box",children:e.map(r=>(0,Fe.jsx)(tS,{label:r.label,on:o.includes(r.value),set:s=>i(s?t?[...o,r.value]:[r.value]:o.filter(u=>u!==r.value)),children:r.content},r.value))})}function Bs({children:e,text:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=ue(n,a,l),r=(0,ja.useRef)(null),s=(0,ja.useId)(),u=(0,ja.useRef)(void 0),c=(p,f)=>{clearTimeout(u.current),u.current=setTimeout(()=>i(p),f)};return(0,ja.useEffect)(()=>()=>clearTimeout(u.current),[]),(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsx)("button",{ref:r,type:"button",className:"sl-term","aria-describedby":o?s:void 0,onPointerEnter:p=>p.pointerType==="mouse"&&c(!0,180),onPointerLeave:()=>c(!1,80),onFocus:p=>p.currentTarget.matches(":focus-visible")&&c(!0,0),onBlur:()=>c(!1,0),onClick:()=>c(!0,0),children:e}),(0,Fe.jsx)(rt,{open:o,onClose:()=>i(!1),anchor:r,copy:e,id:s,role:"tooltip",align:"center",tone:"ink",className:"sl-tip",children:t})]})}function jo({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l,before:o,after:i}){let[r,s]=ue(n,a,l),u=(0,ja.useRef)(null),c=(0,ja.useId)();return(0,Fe.jsxs)("span",{children:[o,(0,Fe.jsx)("button",{ref:u,type:"button",className:"sl-term sl-term-pill","aria-expanded":r,"aria-controls":r?c:void 0,onClick:()=>s(!r),children:e}),i,(0,Fe.jsx)(rt,{open:r,onClose:()=>s(!1),anchor:u,copy:e,id:c,role:"dialog",className:"sl-pop",children:t})]})}var Hs=jo;_();var nt=L(ke(),1);_();var ea=L(ke(),1);var Ya=L(Z(),1),hd="linear(0, 0.022, 0.078, 0.155, 0.244, 0.338, 0.431, 0.52, 0.602, 0.676, 0.741, 0.798, 0.846, 0.886, 0.918, 0.945, 0.965, 0.981, 0.993, 1.002, 1.008, 1.012, 1.014, 1.015, 1.015, 1.015, 1.014, 1.012, 1.011, 1.009, 1.008, 1.007, 1.006, 1.004, 1.004, 1.003, 1)";function sr(e){let t=(0,ea.useRef)(null),n=(0,ea.useRef)(0),a=(0,ea.useRef)(void 0),l=(0,ea.useRef)(e);return fe(()=>{let o=t.current;if(!o)return;let i=a.current?.playState==="running",r=i?o.getBoundingClientRect().width:n.current;if(l.current===e){i||(n.current=o.offsetWidth);return}l.current=e,a.current?.cancel();let s=n.current=o.offsetWidth;r&&Math.abs(r-s)>1&&!Ln()&&(a.current=o.animate([{width:`${r}px`},{width:`${s}px`}],{duration:480,easing:hd}))}),t}var Vs=(e,t)=>{let n=0,a=0;for(let l=e;l&&l!==t&&(n+=l.offsetLeft,a+=l.offsetTop,!!t.contains(l.offsetParent));l=l.offsetParent);return{x:n,y:a,w:e.offsetWidth,h:e.offsetHeight}};function tt({at:e,one:t,rows:n,runs:a,radius:l=999,reach:o=42,trace:i="hover",className:r="",children:s}){let u=(0,ea.useRef)(null),c=(0,ea.useRef)(null),p=(0,ea.useRef)(null),f=(0,ea.useRef)(null),m=f.current??={bodies:new Map,bands:new Map,trip:null,hint:null,over:null,due:!1,dead:!1,stamp:-1e9},v=(E,R,A)=>{let M=E.w*R,g=E.h*R;return{x:E.x+E.w/2-M/2,y:E.y+E.h/2-g/2,w:M,h:g,r:l*R,k:A}},T=()=>{if(m.due=!1,m.dead||!u.current)return;let E=[];if(m.trip){let[A,M,g,S,x,B]=m.trip.map(k=>k.get()),D=Math.hypot(x-A,B-M),O=Math.min(D/(S*2.4),1);E.push(v({x:A,y:M,w:g,h:S},1-O*.07,o+14)),D>1&&E.push(v({x,y:B,w:g,h:S},1-O*.42,o+14))}else if(a)for(let A of m.bands.values())A.w.get()>3&&E.push({x:A.x.get(),y:A.y,w:A.w.get(),h:A.h,r:l,k:o});else for(let A of m.bodies.values()){let M=A.size.get();M>.04&&E.push(v(A.box,M,o))}let R=Zt(E,n);if(u.current.setAttribute("d",R),p.current&&(p.current.style.clipPath=R?`path("${R}")`:"inset(100%)"),c.current&&m.hint){let[A,M,g,S,x]=m.hint.map(D=>D.get()),B=i==="focus"?5:0;c.current.setAttribute("d",x<.02?"":Zt([v({x:A+B,y:M+B,w:g-B*2,h:S-B*2},1,0)])),c.current.style.opacity=String(Math.min(Math.max(x,0),1))}},N=()=>{m.due||(m.due=!0,queueMicrotask(T))},h=()=>u.current?.ownerSVGElement?.parentElement??null,b=E=>{let R=h();if(!R)return;let A=[...R.querySelectorAll('[data-fuse="true"]')].filter(M=>M.closest("[data-fuse-root]")===R);if(t){let M=A[0];if(!M){m.trip?.forEach(B=>B.end()),m.trip=null,N();return}let g=Vs(M,R),S=[g.x,g.y,g.w,g.h,g.x,g.y];m.trip||(m.trip=S.map((B,D)=>ga(B,N,D>3?260:480,D>3?32:42)));let x=Math.abs(m.trip[0].get()-g.x)<6||Math.abs(m.trip[1].get()-g.y)<6;E&&!x&&m.trip.forEach((B,D)=>B.jump([g.x+g.w*.08,g.y+g.h*.08,g.w*.84,g.h*.84,g.x+g.w*.08,g.y+g.h*.08][D])),m.trip.forEach((B,D)=>E?B.to(S[D]):B.jump(S[D]))}else if(a){let M=new Map;for(let D of A){let O=Vs(D,R),k=M.get(O.y);if(!k)M.set(O.y,O);else{let P=Math.max(k.x+k.w,O.x+O.w);k.x=Math.min(k.x,O.x),k.w=P-k.x}}let g=[...m.bands.values()].filter(D=>!D.going).map(D=>D.y),S=Math.min(...g),x=g.length>0;for(let[D,O]of M){let k=m.bands.get(D);if(k){k.going=!1,k.h=O.h,E?(k.x.to(O.x),k.w.to(O.w)):(k.x.jump(O.x),k.w.jump(O.w));continue}let P=x&&D<S,X={x:ga(E&&P?O.x+O.w:O.x,N,520,46),w:ga(E&&x?0:O.w,N,520,46,()=>{X.going&&X.w.get()<1&&(X.x.end(),X.w.end(),m.bands.delete(D),N())}),y:D,h:O.h,going:!1};m.bands.set(D,X),X.x.to(O.x),X.w.to(O.w)}let B=Math.min(...M.keys());for(let[D,O]of m.bands)if(!M.has(D)&&!O.going){if(!E||!M.size){O.x.end(),O.w.end(),m.bands.delete(D);continue}O.going=!0,D<B&&O.x.to(O.x.get()+O.w.get()),O.w.to(0)}}else{for(let M of A){let g=m.bodies.get(M),S=Vs(M,R);if(g)g.box=S,g.size.to(1);else{let x=ga(E?.8:1,N,420,36,()=>{x.get()===0&&(x.end(),m.bodies.delete(M),N())});m.bodies.set(M,{box:S,size:x}),x.to(1)}}for(let[M,g]of m.bodies)A.includes(M)||(E&&M.isConnected?(g.box=Vs(M,R),g.size.to(0)):(g.size.end(),m.bodies.delete(M)))}N()},C=E=>{let R=h();if(!R||m.over===E)return;m.over=E;let A=E&&(i==="focus"||E.dataset.fuse!=="true");if(A){let M=Vs(E,R),g=[M.x,M.y,M.w,M.h];m.hint||(m.hint=[...g,0].map((x,B)=>ga(x,N,B===4?300:520,B===4?30:40)));let S=m.hint[4].get()<.05||Math.abs(m.hint[1].get()-M.y)>6&&Math.abs(m.hint[0].get()-M.x)>6;g.forEach((x,B)=>S?m.hint[B].jump(x):m.hint[B].to(x))}m.hint?.[4].to(A?1:0)},y=(0,ea.useRef)(!1);return fe(()=>{m.stamp=performance.now();let E=m.over;E&&i==="hover"&&E.dataset.fuse==="true"&&m.hint?.[4].to(0),b(y.current&&!Ln()),y.current=!0},[e]),fe(()=>{m.dead=!1;let E=h();E.setAttribute("data-fuse-root","");let R=new ResizeObserver(()=>{if(b(!t||performance.now()-m.stamp<700),m.over&&i==="focus"){let k=m.over;m.over=null,C(k)}});R.observe(E);let A=new Set,M=()=>{for(let k of E.querySelectorAll("[data-fuse]"))A.has(k)||(A.add(k),R.observe(k))};M();let g=new MutationObserver(M);g.observe(E,{childList:!0,subtree:!0});let S=k=>{let P=k?.closest?.("[data-fuse]")??null;return P&&P.closest("[data-fuse-root]")===E&&!P.querySelector(":scope > :disabled")?P:null},x=k=>{k.pointerType==="mouse"&&C(S(k.target))},B=()=>C(null),D=k=>{let P=S(k.target);for(let X=k.target;!P&&X&&X!==E;X=X.parentElement){let Oe=X.closest("[data-fuse]");Oe?.closest("[data-fuse-root]")===E?P=Oe:X=Oe?.closest("[data-fuse-root]")??X}C(P)},O=k=>{E.contains(k.relatedTarget)||C(null)};return i==="hover"&&(E.addEventListener("pointerover",x),E.addEventListener("pointerleave",B)),i==="focus"&&(E.addEventListener("focusin",D),E.addEventListener("focusout",O)),()=>{m.dead=!0,R.disconnect(),g.disconnect(),E.removeEventListener("pointerover",x),E.removeEventListener("pointerleave",B),E.removeEventListener("focusin",D),E.removeEventListener("focusout",O),m.trip?.forEach(k=>k.end()),m.trip=null,m.hint?.forEach(k=>k.end()),m.hint=null,m.over=null,m.bodies.forEach(k=>k.size.end()),m.bodies.clear(),m.bands.forEach(k=>{k.x.end(),k.w.end()}),m.bands.clear(),y.current=!1}},[]),(0,Ya.jsxs)(Ya.Fragment,{children:[(0,Ya.jsxs)("svg",{className:`sl-fuse ${r}`,"data-ink":!!s||void 0,"aria-hidden":"true",children:[i!=="focus"&&(0,Ya.jsx)("path",{ref:c,className:"sl-ghost"}),(0,Ya.jsx)("path",{ref:u,className:"sl-body"}),i==="focus"&&(0,Ya.jsx)("path",{ref:c,className:"sl-ghost","data-trace":"focus"})]}),s&&(0,Ya.jsx)("div",{ref:p,className:"sl-ink","aria-hidden":"true",style:{clipPath:"inset(100%)"},children:s})]})}function _s(e){let t=(0,ea.useRef)(null),n=(0,ea.useRef)(new Map);return fe(()=>{let a=new Map;for(let l of t.current?.querySelectorAll(":scope > [data-key]")??[]){let o=l.dataset.key,i=l.offsetLeft,r=l.offsetTop,s=n.current.get(o);a.set(o,[i,r]),!(Ln()||!n.current.size)&&(s?(s[0]!==i||s[1]!==r)&&l.animate([{transform:`translate(${s[0]-i}px, ${s[1]-r}px)`},{transform:"none"}],{duration:380,easing:hd}):l.animate([{opacity:0,transform:"scale(.85)"},{opacity:1,transform:"none"}],{duration:260,easing:hd}))}n.current=a},[e]),t}var G=L(Z(),1);function Q({tone:e="plain",icon:t,onRun:n,onClick:a,className:l,children:o,disabled:i,...r}){let[s,u]=(0,nt.useState)({}),c=(0,nt.useRef)(void 0),p=(0,nt.useRef)(!0),f=s.busy?"busy":s.said?`said ${s.said}`:"rest",m=sr(f);return(0,nt.useEffect)(()=>(p.current=!0,()=>{p.current=!1,clearTimeout(c.current)}),[]),(0,G.jsxs)("button",{type:"button",...r,ref:n?m:r.ref,disabled:i,className:Ce("sl-btn",l),"data-tone":s.bad?"danger":e,"data-state":s.said?s.bad?"bad":"good":void 0,"aria-busy":s.busy||void 0,onClick:async v=>{if(s.busy){v.preventDefault();return}if(a?.(v),!n||v.defaultPrevented)return;clearTimeout(c.current),u({busy:!0});let T;try{T={said:await n()||void 0}}catch(N){T={bad:!0,said:N instanceof Error?N.message:"That did not work"}}p.current&&(u(T),T.said&&(c.current=setTimeout(()=>u({}),T.bad?6e3:2600)))},children:[(0,G.jsxs)("span",{className:f==="rest"?"sl-face":"sl-face sl-swap",children:[s.busy?(0,G.jsx)("i",{className:"sl-ring"}):s.said?s.bad?(0,G.jsx)(hl,{size:16}):(0,G.jsx)(Xt,{size:16,className:"sl-draw"}):t,s.busy?(0,G.jsx)("span",{className:"sl-vh",children:"Working"}):s.said??o]},f),n&&(0,G.jsx)("span",{className:"sl-vh",role:"status",children:s.said})]})}function Ja({icon:e,label:t,reveal:n,className:a,...l}){return(0,G.jsx)(Q,{...l,"aria-label":t,title:n?void 0:t,className:Ce("sl-icon",a),icon:e,children:n&&(0,G.jsx)("span",{className:"sl-foldx","aria-hidden":!0,children:(0,G.jsx)("span",{children:(0,G.jsx)("span",{children:t})})})})}function Ls({label:e,children:t}){return(0,G.jsx)("div",{className:"sl-group",role:"group","aria-label":e,children:t})}function lo({pressed:e,defaultPressed:t=!1,onPressedChange:n,...a}){let[l,o]=ue(e,t,n);return(0,G.jsx)(Q,{...a,className:Ce("sl-toggle",a.className),"aria-pressed":l,onClick:i=>{a.onClick?.(i),i.defaultPrevented||o(!l)}})}function bd({label:e,icon:t,question:n="Are you sure?",confirm:a="Yes",keep:l="Cancel",done:o="Done",onConfirm:i,onUndo:r,disabled:s}){let[u,c]=(0,nt.useState)("idle"),p=sr(u),f=(0,nt.useRef)(!1),m=T=>{f.current=!0,c(T)};(0,nt.useEffect)(()=>{f.current&&p.current?.querySelector("button")?.focus({preventScroll:!0})},[u,p]);let v=async()=>{m("busy");try{await i(),m("done")}catch{m("bad")}};return(0,G.jsxs)("span",{ref:p,className:"sl-confirm",role:"group","aria-label":e,"data-mode":u,onKeyDown:T=>{T.key==="Escape"&&u==="ask"&&(T.stopPropagation(),m("idle"))},children:[(0,G.jsx)("span",{role:"status",className:"sl-vh",children:{idle:"",ask:n,busy:"Working",done:o,bad:"That did not work"}[u]}),(0,G.jsxs)("span",{className:f.current?"sl-face sl-swap":"sl-face",children:[u==="idle"&&(0,G.jsx)("button",{type:"button",className:"sl-btn","data-tone":"danger",disabled:s,onClick:()=>m("ask"),children:(0,G.jsxs)("span",{className:"sl-face",children:[t,e]})}),u==="ask"&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("span",{"aria-hidden":!0,children:n}),(0,G.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>m("idle"),children:l}),(0,G.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",onClick:v,children:a})]}),u==="busy"&&(0,G.jsx)("span",{"aria-hidden":!0,children:(0,G.jsx)("i",{className:"sl-ring"})}),u==="done"&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)("span",{"aria-hidden":!0,className:"sl-ok",children:[(0,G.jsx)(Xt,{size:16,className:"sl-draw"}),o]}),r&&(0,G.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>{r(),m("idle")},children:"Undo"})]}),u==="bad"&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("span",{"aria-hidden":!0,children:"That did not work"}),(0,G.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>m("ask"),children:"Try again"})]})]},u)]})}function Us({description:e,label:t,icon:n,question:a="Are you sure?",confirm:l="Yes",keep:o="Cancel",done:i="Done",disabled:r,onConfirm:s,onUndo:u}){let c=(0,nt.useRef)(null),p=(0,nt.useId)(),[f,m]=(0,nt.useState)("ready"),v=(0,nt.useRef)(null);(0,nt.useEffect)(()=>{f==="done"&&v.current?.focus({preventScroll:!0})},[f]);let T=f==="busy",N=async()=>{if(!(T||r)){m("busy");try{await s(),c.current?.close(),m("done")}catch{m("failed")}}};return(0,G.jsxs)(G.Fragment,{children:[f==="done"?(0,G.jsxs)("span",{className:"sl-result",ref:v,tabIndex:-1,role:"status",children:[(0,G.jsx)(Xt,{}),i,u&&(0,G.jsx)(Q,{onClick:()=>{u(),m("ready")},children:"Undo"})]}):(0,G.jsx)(Q,{icon:n,disabled:r,tone:"danger","aria-haspopup":"dialog",onClick:()=>{m("ready"),c.current?.showModal()},children:t}),(0,G.jsxs)("dialog",{ref:c,className:"sl-alert-dialog",role:"alertdialog","aria-labelledby":p,"aria-describedby":e?p+"-note":void 0,onCancel:h=>{h.stopPropagation(),T&&h.preventDefault()},onKeyDown:h=>{h.key==="Escape"&&h.stopPropagation()},children:[(0,G.jsxs)("div",{className:"sl-decision",children:[(0,G.jsx)("span",{children:n??(0,G.jsx)(hl,{})}),(0,G.jsx)("div",{id:p,children:a}),e&&(0,G.jsx)("div",{id:p+"-note",className:"sl-decision-note",children:e})]}),f==="failed"&&(0,G.jsx)("p",{role:"alert",children:"Couldn\u2019t complete this action. Try again."}),(0,G.jsxs)("div",{className:"sl-decision-actions",children:[(0,G.jsx)(Q,{disabled:T,onClick:()=>c.current?.close(),children:o}),(0,G.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",disabled:T||r,onClick:N,children:T?"Working\u2026":l})]})]})]})}var nS=({items:e,after:t})=>e.map(n=>(0,G.jsxs)("button",{type:"button",role:"menuitem",className:"sl-item-btn","data-tone":n.tone,disabled:n.disabled,onClick:()=>{t(),n.onSelect()},children:[n.icon,(0,G.jsx)("span",{children:n.label}),n.keys&&(0,G.jsx)("kbd",{className:"sl-kbd",children:n.keys})]},n.label));function bl({label:e,icon:t,iconOnly:n,items:a,open:l,onOpenChange:o,align:i}){let[r,s]=ue(l,!1,o),u=(0,nt.useRef)(null),c=(0,nt.useId)(),p=(0,G.jsxs)("span",{className:"sl-face",children:[t,!n&&e,!n&&(0,G.jsx)(Wn,{size:15,className:"sl-flip"})]});return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Q,{ref:u,className:n?"sl-icon":void 0,"aria-haspopup":"menu","aria-expanded":r,"aria-controls":r?c:void 0,"aria-label":n?e:void 0,onClick:()=>s(!r),onKeyDown:f=>{f.key==="ArrowDown"&&(f.preventDefault(),s(!0))},children:p}),(0,G.jsx)(rt,{open:r,onClose:()=>s(!1),anchor:u,copy:p,id:c,role:"menu",label:e,align:i,focus:!0,children:(0,G.jsx)("div",{className:"sl-menu",onKeyDown:Xa,children:(0,G.jsx)(nS,{items:a,after:()=>{s(!1),u.current?.focus({preventScroll:!0})}})})})]})}function qs({label:e,menus:t}){let[n,a]=(0,nt.useState)(null);return(0,G.jsx)("div",{className:"sl-row-set",role:"group","aria-label":e,children:t.map(l=>(0,G.jsx)(bl,{...l,open:n===l.label,onOpenChange:o=>a(i=>o?l.label:i===l.label?null:i)},l.label))})}function Gs({label:e,items:t,children:n}){let[a,l]=(0,nt.useState)(!1),o=(0,nt.useRef)(null),i=(0,nt.useRef)(null),r=(0,nt.useRef)(null);return(0,G.jsxs)("div",{ref:r,className:"sl-ctx","data-open":a,onKeyDown:s=>{(s.key==="ContextMenu"||s.key==="F10"&&s.shiftKey)&&(s.preventDefault(),r.current?.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0})))},onContextMenu:s=>{s.preventDefault();let u=r.current.getBoundingClientRect(),c=s.clientX===0&&s.clientY===0;o.current.style.left=`${c?24:s.clientX-u.left-7}px`,o.current.style.top=`${c?u.height/2:s.clientY-u.top-7}px`,i.current=document.activeElement,l(!0)},children:[n,(0,G.jsx)("span",{ref:o,className:"sl-ctx-dot"}),(0,G.jsx)(rt,{open:a,onClose:()=>l(!1),anchor:o,copy:null,className:"sl-context",role:"menu",label:e,focus:!0,children:(0,G.jsxs)("div",{className:"sl-menu",onKeyDown:Xa,children:[(0,G.jsx)("strong",{"aria-hidden":!0,children:e}),(0,G.jsx)(nS,{items:t,after:()=>{l(!1),i.current?.focus({preventScroll:!0})}})]})})]})}_();var un=L(ke(),1);var Qe=L(Z(),1),aS=(0,un.createContext)(null);function zt({label:e,hint:t,error:n,children:a,className:l}){let o=(0,un.useId)(),i=o+"n",r=(0,un.isValidElement)(a)?a.props.id??o:o;return(0,Qe.jsxs)("div",{className:Ce("sl-field",l),children:[(0,Qe.jsx)("label",{className:"sl-label",htmlFor:r,children:e}),(0,Qe.jsx)(aS,{value:{id:r,note:n||t?i:void 0,bad:!!n},children:a}),(n||t)&&(0,Qe.jsx)("div",{id:i,role:n?"alert":void 0,className:n?"sl-err":"sl-hint",children:n||t},n?"e":"h")]})}function gl(e){let t=(0,un.use)(aS);return{...e,id:e.id??t?.id,"aria-describedby":[e["aria-describedby"],t?.note].filter(Boolean).join(" ")||void 0,"aria-invalid":e["aria-invalid"]??(t?.bad||void 0)}}var Ps=e=>(0,Qe.jsx)("label",{...e,className:Ce("sl-label",e.className)});function oo({bad:e,before:t,after:n,className:a,children:l,innerRef:o}){let i=(0,un.useRef)(null),r=o??i,s=(0,un.useRef)(e),u=yn(0,c=>{r.current&&(r.current.style.transform=c?`translateX(${c}px)`:"")},1100,15);return fe(()=>{e&&!s.current&&u.kick(260),s.current=e},[e,u]),(0,Qe.jsxs)("span",{ref:r,className:Ce("sl-box",a),"data-bad":e||void 0,children:[t&&(0,Qe.jsx)("span",{className:"sl-box-side",children:t}),l,n&&(0,Qe.jsx)("span",{className:"sl-box-side",children:n})]})}var B2=(e,t)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0}))};function be({className:e,before:t,after:n,clearable:a,onInput:l,innerRef:o,...i}){let r=gl(i),s=(0,un.useRef)(null),[u,c]=(0,un.useState)(!1),[p,f]=(0,un.useState)(()=>String(r.defaultValue??"").length),m=r.maxLength===void 0?null:r.maxLength-(r.value===void 0?p:String(r.value).length),v=r.type==="password",T=!r.readOnly&&!r.disabled&&(a??(!n&&!v&&(!r.type||/^(text|email|search|tel|url)$/.test(r.type)))),N=()=>s.current.previousElementSibling;return(0,Qe.jsxs)(oo,{innerRef:o,bad:!!r["aria-invalid"],className:e,before:t,after:n,children:[(0,Qe.jsx)("input",{...r,type:v&&u?"text":r.type,placeholder:r.placeholder??" ",onInput:h=>{l?.(h),r.maxLength!==void 0&&r.value===void 0&&f(h.currentTarget.value.length)}}),(0,Qe.jsxs)("span",{ref:s,className:"sl-box-help",children:[m!==null&&m<=20&&(0,Qe.jsx)("small",{role:"status","data-low":m<6||void 0,children:m}),T&&(0,Qe.jsx)("button",{type:"button",tabIndex:-1,className:"sl-clear","aria-label":"Clear",onPointerDown:h=>h.preventDefault(),onClick:()=>{let h=N();B2(h,""),h.focus()},children:(0,Qe.jsx)(sn,{size:16})}),v&&(0,Qe.jsx)("button",{type:"button",disabled:r.disabled,className:"sl-reveal","aria-label":u?"Hide password":"Show password","aria-pressed":u,onClick:()=>c(!u),children:(0,Qe.jsx)(As,{size:18})})]})]})}function vl({className:e,...t}){let n=gl(t);return(0,Qe.jsx)(oo,{bad:!!n["aria-invalid"],className:e,children:(0,Qe.jsx)("textarea",{...n})})}var ur=be;function cr({length:e=6,value:t,defaultValue:n="",onValueChange:a,onComplete:l,...o}){let[i,r]=ue(t,n,a);return(0,Qe.jsxs)("span",{className:"sl-otp",children:[(0,Qe.jsx)("input",{...gl(o),inputMode:"numeric",autoComplete:"one-time-code",value:i,onChange:s=>{o.onChange?.(s);let u=s.target.value.replace(/\D/g,"").slice(0,e);u!==i&&(r(u),u.length===e&&l?.(u))}}),Array.from({length:e},(s,u)=>(0,Qe.jsx)("b",{"aria-hidden":!0,"data-full":u<i.length,"data-on":u===Math.min(i.length,e-1),children:i[u]&&(0,Qe.jsx)("span",{children:i[u]},i[u])},u))]})}_();var ye=L(ke(),1);var H=L(Z(),1),H2=({on:e})=>(0,H.jsx)("svg",{className:"sl-mark",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,H.jsx)("path",{d:e?"M2.6 7.500 5.700 10.500 11.400 3.900":"M7 3v8M3 7h8"})}),Wp=({o:e,iconsOnly:t,many:n,on:a})=>(0,H.jsxs)(H.Fragment,{children:[n&&!e.icon&&(0,H.jsx)(H2,{on:a}),e.icon,!t&&(0,H.jsx)("span",{children:e.label}),e.hint&&(0,H.jsx)("small",{children:e.hint})]}),oS=({options:e,iconsOnly:t,many:n})=>e.map(a=>(0,H.jsx)("span",{className:"sl-peb",children:(0,H.jsx)(Wp,{o:a,iconsOnly:t,many:n,on:!0})},a.value));function iS(e){let t=(0,ye.useRef)(null),n=o=>document.elementFromPoint(o.clientX,o.clientY)?.closest("[data-v]"),a=(0,ye.useRef)(!1),l=()=>{t.current=null};return{swept:a,on:{onPointerDown:o=>{!o.isPrimary||o.button!==0||(a.current=!1,t.current={x:o.clientX,y:o.clientY,on:!1,last:""})},onPointerMove:o=>{let i=t.current;if(!i||!o.buttons)return;if(!i.on){if(Math.hypot(o.clientX-i.x,o.clientY-i.y)<7)return;i.on=a.current=!0;let s=document.elementFromPoint(i.x,i.y)?.closest("[data-v]");s&&o.currentTarget.contains(s)&&(i.last=s.dataset.v,e(i.last,!0))}let r=n(o);r&&o.currentTarget.contains(r)&&r.dataset.v!==i.last&&(i.last=r.dataset.v,e(i.last,!1))},onPointerUp:l,onPointerCancel:l,onPointerLeave:l}}}function Tn({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:u}){let[c,p]=ue(n,a??t.find(v=>!v.disabled)?.value??"",l),f=(0,ye.useId)(),m=iS(v=>{!i&&v!==c&&!t.find(T=>T.value===v)?.disabled&&p(v)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-fill":r,"data-soft":u||void 0,disabled:i,"aria-label":e,...m.on,children:[(0,H.jsx)(tt,{one:!0,at:`${c} ${t.length}`,children:(0,H.jsx)(oS,{options:t,iconsOnly:s})}),t.map(v=>(0,H.jsxs)("label",{className:"sl-peb","data-v":v.value,"data-fuse":v.value===c,title:s?v.label:void 0,children:[(0,H.jsx)("input",{type:"radio",name:o??f,value:v.value,checked:v.value===c,disabled:v.disabled,onChange:()=>p(v.value)}),(0,H.jsx)(Wp,{o:v,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:v.label})]},v.value))]})}function va({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:u,max:c}){let[p,f]=ue(n,a,l),m=(N,h)=>{i||t.find(b=>b.value===N)?.disabled||p.includes(N)===h||h&&c!==void 0&&p.length>=c||f(h?t.map(b=>b.value).filter(b=>b===N||p.includes(b)):p.filter(b=>b!==N))},v=(0,ye.useRef)(!0),T=iS((N,h)=>{h&&(v.current=!p.includes(N)),m(N,v.current)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-many":"true","data-fill":r,"data-soft":u||void 0,disabled:i,"aria-label":e,...T.on,children:[(0,H.jsx)(tt,{rows:!0,at:`${p} ${t.length}`,children:(0,H.jsx)(oS,{many:!0,options:t,iconsOnly:s})}),t.map(N=>{let h=p.includes(N.value);return(0,H.jsxs)("label",{className:"sl-peb","data-v":N.value,"data-fuse":h,title:s?N.label:void 0,onClick:b=>{b.detail&&T.swept.current&&b.preventDefault()},children:[(0,H.jsx)("input",{type:"checkbox",name:o,value:N.value,checked:h,disabled:N.disabled||!h&&c!==void 0&&p.length>=c,onChange:()=>m(N.value,!h)}),(0,H.jsx)(Wp,{many:!0,o:N,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:N.label})]},N.value)})]})}var fr=va;function mr({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,placeholder:r="Type to add",rows:s=5,show:u=6}){let[c,p]=ue(n,a,l),[f,m]=(0,ye.useState)(!1),[v,T]=(0,ye.useState)(""),[N,h]=(0,ye.useState)(!1),b=(0,ye.useMemo)(()=>new Map(t.map(x=>[x.value,x])),[t]),C=(0,ye.useRef)(null),y=(0,ye.useRef)(null),E=x=>p(c.includes(x)?c.filter(B=>B!==x):[...c,x]),R=gd(t,v,x=>{E(x.value),T("")},s,!0,f),A=()=>{m(!1),T(""),h(!1)},M=gl({}),g=N||c.length<=u+1?c:c.slice(-u),S=_s(g.join(" "));return(0,H.jsxs)("div",{className:"sl-combo","data-open":f,onBlur:x=>{x.currentTarget.contains(x.relatedTarget)||A()},children:[(0,H.jsx)(oo,{innerRef:y,bad:!!M["aria-invalid"],className:"sl-tokens",after:f?R.count:void 0,children:(0,H.jsxs)("span",{ref:S,className:"sl-token-row",role:"group","aria-label":`${e??"Choices"}, ${c.length} picked`,children:[g.length<c.length&&(0,H.jsxs)("button",{type:"button",className:"sl-token","data-key":"more",disabled:i,onClick:()=>h(!0),children:["+",c.length-g.length]}),g.map(x=>(0,H.jsxs)("button",{type:"button","data-key":x,className:"sl-token",disabled:i,"aria-label":`Remove ${b.get(x)?.label??x}`,onClick:()=>{E(x),C.current?.focus({preventScroll:!0})},children:[(0,H.jsx)("span",{children:b.get(x)?.label??x}),(0,H.jsx)(sn,{size:12})]},x)),(0,H.jsx)("input",{...M,ref:C,"aria-label":e,role:"combobox","aria-expanded":f,"aria-controls":f?R.id:void 0,"aria-autocomplete":"list","aria-activedescendant":f?R.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:c.length?"Add more":r,value:v,onClick:()=>m(!0),onChange:x=>{m(!0),T(x.target.value)},onKeyDown:x=>{x.nativeEvent.isComposing||(x.key==="Escape"&&f?(x.stopPropagation(),A()):x.key==="Backspace"&&!v&&c.length?p(c.slice(0,-1)):!f&&x.key==="ArrowDown"?(x.preventDefault(),m(!0)):f&&R.onKey(x.key)&&x.preventDefault())}})]})}),o&&c.map(x=>(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:x},x)),(0,H.jsx)(rt,{flush:!0,open:f,onClose:A,anchor:y,children:R.render(e??"Options",c)})]})}function Yo({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i}){let[r,s]=ue(n,a??"",l),u=(0,ye.useId)();return(0,H.jsxs)("div",{className:"sl-radios sl-list-box",role:"radiogroup","aria-label":e,children:[(0,H.jsx)(tt,{one:!0,at:r,radius:18}),t.map(c=>(0,H.jsxs)("label",{className:"sl-check","data-kind":"radio","data-fuse":c.value===r,children:[(0,H.jsx)("input",{type:"radio",name:o??u,value:c.value,checked:c.value===r,disabled:i||c.disabled,onChange:()=>s(c.value)}),(0,H.jsx)("i",{}),(0,H.jsxs)("span",{children:[c.label,c.hint&&(0,H.jsx)("small",{children:c.hint})]})]},c.value))]})}function Nn({children:e,hint:t,indeterminate:n=!1,className:a,...l}){let o=(0,ye.useRef)(null);return fe(()=>{o.current&&(o.current.indeterminate=n)},[n]),(0,H.jsxs)("label",{className:Ce("sl-check",a),children:[(0,H.jsx)("input",{...l,ref:o,type:"checkbox"}),(0,H.jsx)("i",{children:(0,H.jsxs)("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:[(0,H.jsx)("path",{className:"a",d:"m5.6 10.4 3 3 5.800-6.600"}),(0,H.jsx)("path",{className:"b",d:"M6 10h8"})]})}),(e||t)&&(0,H.jsxs)("span",{children:[e,t&&(0,H.jsx)("small",{children:t})]})]})}function $t({label:e,off:t,on:n,checked:a,defaultChecked:l=!1,onCheckedChange:o,...i}){let[r,s]=ue(a,l,o),u=r?n:t;return(0,H.jsxs)("label",{className:"sl-switch",children:[(0,H.jsx)("input",{...i,type:"checkbox",role:"switch","aria-label":e,checked:r,onChange:c=>{i.onChange?.(c),s(c.target.checked)}}),(0,H.jsx)("i",{"aria-hidden":!0,children:(0,H.jsx)("b",{children:(0,H.jsx)("svg",{viewBox:"0 0 14 14",width:"12",height:"12",children:(0,H.jsx)("path",{d:"M2.6 7.500 5.700 10.500 11.400 3.900"})})})}),u&&(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-swap",children:u},u)]})}function pr({options:e,className:t,...n}){let a=gl(n);return(0,H.jsx)(oo,{bad:!!a["aria-invalid"],className:t,after:(0,H.jsx)(rd,{size:16}),children:(0,H.jsx)("select",{...a,children:e.map(l=>(0,H.jsx)("option",{value:l.value,disabled:l.disabled,children:l.label},l.value))})})}var dr=6,lS=(e,t)=>Array.isArray(e)?e.includes(t):e===t;function gd(e,t,n,a,l=!1,o=!0){a=Math.max(1,Math.floor(a)||1);let i=(0,ye.useDeferredValue)(t.trim().toLowerCase()),r=(0,ye.useMemo)(()=>{if(!i)return e;let g=[],S=[],x=i.split(/\s+/);for(let B of e){let D=B.label.toLowerCase();D.startsWith(i)?g.push(B):x.every(O=>D.includes(O)||B.hint?.toLowerCase().includes(O))&&S.push(B)}return g.concat(S)},[e,i]),[s,u]=(0,ye.useState)(0),c=Math.max(0,Math.min(s,r.length-1)),[p,f]=(0,ye.useState)(0),m=(0,ye.useRef)(null),v=(0,ye.useId)(),[T,N]=(0,ye.useState)(40),h=(0,ye.useRef)(null);fe(()=>{let g=h.current;if(!o||!g)return;let S=()=>N(g.offsetHeight||40);S();let x=new ResizeObserver(S);return x.observe(g),()=>x.disconnect()},[o,!!r.length]);let b=(0,ye.useMemo)(()=>Math.max(0,r.findIndex(g=>!g.disabled)),[r]);fe(()=>{if(!o)return;u(b);let g=Math.max(0,b-a+1)*T;f(g),m.current&&(m.current.scrollTop=g)},[i,b,o,a,T]);let C=g=>{let S=Math.max(0,Math.min(r.length-1,g)),x=m.current;for(;r[S]?.disabled;)S+=g>c?1:-1;r[S]&&(u(S),x&&(S*T<x.scrollTop?x.scrollTop=S*T:(S+1)*T+dr*2>x.scrollTop+x.clientHeight&&(x.scrollTop=(S+1)*T+dr*2-x.clientHeight),f(x.scrollTop)))},y=g=>{if(t.trim().toLowerCase()!==i&&g==="Enter")return!0;if(g==="ArrowDown")C(c+1);else if(g==="ArrowUp")C(c-1);else if(g==="PageDown")C(c+a);else if(g==="PageUp")C(c-a);else if(g==="Enter"){let S=r[c];S&&!S.disabled&&n(S)}else return!1;return!0},E=Math.max(0,Math.floor(p/T)-3),R=Math.min(r.length,E+a+7),A=(0,H.jsx)("small",{role:"status",children:r.length?(0,H.jsxs)(H.Fragment,{children:[r.length.toLocaleString(),(0,H.jsx)("span",{className:"sl-vh",children:" matches"})]}):"No match"});return{onKey:y,render:(g,S)=>r.length===0?(0,H.jsx)("div",{id:v,role:"listbox","aria-label":g,"aria-multiselectable":l||void 0,children:(0,H.jsx)("p",{role:"option","aria-disabled":"true","aria-selected":"false",className:"sl-none",children:"Nothing matches. Try fewer letters."})}):(0,H.jsx)("div",{ref:m,className:"sl-list",role:"listbox",id:v,"aria-label":g,"aria-multiselectable":l||void 0,tabIndex:-1,style:{height:Math.min(a,r.length)*T+dr*2},onScroll:x=>f(x.currentTarget.scrollTop),children:(0,H.jsxs)("div",{role:"presentation",style:{height:r.length*T+dr*2},children:[(0,H.jsx)("i",{className:"sl-cursor",ref:h,style:{transform:`translateY(${c*T+dr}px)`}}),r.slice(E,R).map((x,B)=>{let D=E+B;return(0,H.jsxs)("div",{id:`${v}-${D}`,role:"option","aria-selected":lS(S,x.value),"aria-disabled":x.disabled,"aria-setsize":r.length,"aria-posinset":D+1,"data-active":D===c,className:"sl-opt",style:{top:D*T+dr,height:T},onPointerDown:O=>O.preventDefault(),onPointerMove:()=>!x.disabled&&D!==c&&u(D),onClick:()=>!x.disabled&&n(x),children:[x.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:x.label.slice(0,1).toUpperCase()}),(0,H.jsx)("span",{children:x.label}),x.hint&&(0,H.jsx)("small",{children:x.hint}),(0,H.jsx)("i",{children:lS(S,x.value)?(0,H.jsx)(Xt,{size:16,className:"sl-draw"}):D===c&&(0,H.jsx)(md,{size:15})})]},x.value)})]})}),count:A,id:v,current:r[c],activeId:c>=E&&c<R&&!r[c]?.disabled?`${v}-${c}`:void 0}}function yl({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Choose"}){let[s,u]=ue(n,a,l),[c,p]=(0,ye.useState)(!1),f=(0,ye.useRef)(null),m=(0,ye.useId)(),v=gl({}),T=t.find(h=>h.value===s),N=h=>{u(h.value),p(!1),f.current?.focus({preventScroll:!0})};return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("button",{ref:f,type:"button",...v,className:"sl-box sl-picker","data-open":c,"data-bad":v["aria-invalid"]||void 0,role:"combobox","aria-haspopup":"listbox","aria-expanded":c,"aria-controls":c?m:void 0,"aria-label":e?`${e}${T?`: ${T.label}`:""}`:void 0,disabled:i,onClick:()=>p(!c),onKeyDown:h=>{/^Arrow(Down|Up)$/.test(h.key)&&(h.preventDefault(),p(!0))},children:[T?.icon??(0,H.jsx)(Ds,{}),(0,H.jsx)("span",{"data-empty":!T||void 0,children:T?.label??r}),T?.hint&&(0,H.jsx)("small",{children:T.hint}),(0,H.jsx)(Wn,{size:16,className:"sl-flip"})]}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:s}),(0,H.jsx)(rt,{flush:!0,open:c,onClose:()=>p(!1),anchor:f,id:m,role:"listbox",label:e??"Options",focus:!0,children:(0,H.jsx)("div",{className:"sl-menu sl-pick-list",onKeyDown:h=>{if(h.key==="Tab"&&p(!1),Xa(h,"[role=option]:not(:disabled)"),h.key.length===1&&h.key.trim()&&!h.altKey&&!h.ctrlKey&&!h.metaKey){let b=[...h.currentTarget.querySelectorAll("button:not(:disabled)")],C=b.indexOf(document.activeElement)+1;[...b.slice(C),...b.slice(0,C)].find(y=>y.textContent?.trim().toLowerCase().startsWith(h.key.toLowerCase()))?.focus()}},children:t.map(h=>(0,H.jsxs)("button",{type:"button",role:"option","aria-selected":h.value===s,disabled:h.disabled,className:"sl-item-btn",onClick:()=>N(h),children:[(0,H.jsx)("i",{className:"sl-stop","aria-hidden":!0,children:h.value===s&&(0,H.jsx)(Xt,{size:14})}),h.icon,(0,H.jsx)("span",{children:h.label}),h.hint&&(0,H.jsx)("small",{children:h.hint})]},h.value))})})]})}function io({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Type to search",rows:s=5}){let[u,c]=ue(n,a,l),[p,f]=(0,ye.useState)(!1),[m,v]=(0,ye.useState)(""),T=(0,ye.useMemo)(()=>t.find(y=>y.value===u),[t,u]),N=(0,ye.useRef)(null),h=()=>{f(!1),v("")},b=gd(t,m,y=>{c(y.value),h()},s,!1,p),C=gl({});return(0,H.jsxs)("div",{className:"sl-combo","data-open":p,onBlur:y=>{y.currentTarget.contains(y.relatedTarget)||h()},children:[(0,H.jsx)(oo,{innerRef:N,bad:!!C["aria-invalid"],before:p?(0,H.jsx)(ar,{size:17}):T?.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:T?.label.slice(0,1).toUpperCase()??(0,H.jsx)(ar,{size:15})}),after:p?b.count:(0,H.jsx)(rd,{size:16}),children:(0,H.jsx)("input",{...C,"aria-label":e,role:"combobox","aria-expanded":p,"aria-controls":p?b.id:void 0,"aria-autocomplete":"list","aria-activedescendant":p?b.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:T?.label??r,value:p?m:T?.label??"",onClick:()=>f(!0),onChange:y=>{f(!0),v(y.target.value)},onKeyDown:y=>{y.nativeEvent.isComposing||(y.key==="Escape"&&p?(y.stopPropagation(),h()):!p&&y.key==="ArrowDown"?(y.preventDefault(),f(!0)):p&&b.onKey(y.key)&&y.preventDefault())}})}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:u}),(0,H.jsx)(rt,{flush:!0,open:p,onClose:h,anchor:N,children:b.render(e??"Options",u)})]})}function ro({label:e,items:t,placeholder:n="Search or jump to",rows:a=8,autoFocus:l}){let[o,i]=(0,ye.useState)(""),r=(0,ye.useRef)(null);(0,ye.useEffect)(()=>{l&&r.current?.focus({preventScroll:!0})},[l]);let s=gd(t,o,u=>{i(""),u.onSelect()},a);return(0,H.jsxs)("div",{className:"sl-combo sl-command",children:[(0,H.jsx)(oo,{before:(0,H.jsx)(zs,{size:19}),after:s.count,children:(0,H.jsx)("input",{ref:r,"data-autofocus":l||void 0,role:"combobox","aria-label":e,"aria-expanded":!0,"aria-controls":s.id,"aria-autocomplete":"list","aria-activedescendant":s.activeId,autoComplete:"off",spellCheck:!1,placeholder:n,value:o,onChange:u=>i(u.target.value),onKeyDown:u=>{u.nativeEvent.isComposing||(u.key==="Escape"&&o?(u.stopPropagation(),i("")):s.onKey(u.key)&&u.preventDefault())}})}),s.render(e),(0,H.jsxs)("div",{className:"sl-command-end",children:[(0,H.jsxs)("span",{children:[(0,H.jsx)("kbd",{children:"\u2191"}),(0,H.jsx)("kbd",{children:"\u2193"})," Move"]}),(0,H.jsxs)("button",{type:"button",disabled:!s.current||s.current.disabled,onClick:()=>s.onKey("Enter"),children:[(0,H.jsx)("span",{children:s.current?.label??"Run"}),(0,H.jsx)(md,{size:15})]})]})]})}_();var Et=L(ke(),1);var at=L(Z(),1);function hr({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s}){a>0||(a=1),n=Math.max(t,n);let[u,c]=ue(l,o??t,i),p=_e(u,t,n),[f,m]=(0,Et.useState)(null),v=10,T=(n-t)/a,N=Math.max(...[t,n,a].map(O=>String(O).split(".")[1]?.length??0)),h=O=>+(t+_e(Math.round(O),0,T)*a).toFixed(N),b=(Math.round(-t/a)%10+10)%10,C=(0,Et.useRef)(null),y=(0,Et.useRef)(null),E=(0,Et.useRef)([]),R=(0,Et.useRef)(null),A=(O,k)=>{if(!C.current||!y.current)return;let P=C.current.clientWidth/2,X=Math.floor(O/10)-6;y.current.style.setProperty("--o",`${((P-O*v-.75)%10+10)%10}px`),y.current.style.transform=`scaleX(${1+Math.min(Math.abs(k)*.0012,.12)})`,E.current.forEach((Oe,mt)=>{if(!Oe)return;let xe=(X+mt)*10+b,ua=xe>=0&&xe<=T;if(Oe.style.visibility=ua?"":"hidden",ua){let ct=String(h(xe));Oe.textContent!==ct&&(Oe.textContent=ct),Oe.style.transform=`translateX(${P+(xe-O)*v}px)`}})},M=yn((p-t)/a,A,230,27);fe(()=>{R.current||M.to((p-t)/a)},[p,t,a,M]),(0,Et.useEffect)(()=>{let O=new ResizeObserver(()=>A(M.get(),0));return O.observe(C.current),()=>O.disconnect()});let g=O=>{let k=h(O);M.to((k-t)/a),k!==p&&c(k)},S=O=>{s||O.button!==0||(O.currentTarget.setPointerCapture(O.pointerId),R.current={x:O.clientX,from:M.get(),px:O.clientX,t:O.timeStamp,v:0,moved:!1},M.tune(1500,76))},x=O=>{let k=R.current;if(!k)return;let P=Math.max(O.timeStamp-k.t,1);k.v=k.v*.6+.4*(k.px-O.clientX)/P*1e3/v,k.px=O.clientX,k.t=O.timeStamp,Math.abs(O.clientX-k.x)>3&&(k.moved=!0);let X=k.from+(k.x-O.clientX)/v;X<0&&(X*=.3),X>T&&(X=T+(X-T)*.3),M.to(X);let Oe=h(X);Oe!==p&&c(Oe)},B=O=>{let k=R.current;if(!k)return;R.current=null,M.tune(230,27);let P=O.currentTarget.getBoundingClientRect();k.moved?g(k.from+(k.x-k.px)/v+(O.timeStamp-k.t>80?0:k.v*.25)):g(k.from+(O.clientX-P.left-P.width/2)/v)},D=O=>{let k=Math.round((p-t)/a),P={ArrowRight:k+1,ArrowUp:k+1,ArrowLeft:k-1,ArrowDown:k-1,PageUp:k+10,PageDown:k-10,Home:0,End:T}[O.key];P!==void 0&&!s&&(O.preventDefault(),g(P))};return(0,at.jsxs)("div",{className:"sl-num",style:{"--ch":Math.max(String(h(0)).length,String(h(T)).length)},children:[(0,at.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:f??p,onChange:O=>{m(O.target.value);let k=+O.target.value;O.target.value!==""&&k>=t&&k<=n&&g((k-t)/a)},onBlur:()=>m(null)}),(0,at.jsx)("div",{ref:C,className:"sl-tape",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":p,"aria-disabled":s,onPointerDown:S,onPointerMove:x,onPointerUp:B,onPointerCancel:()=>{R.current=null,M.tune(230,27),M.to((p-t)/a)},onKeyDown:D,children:(0,at.jsx)("div",{ref:y,"aria-hidden":!0,children:Array.from({length:16},(O,k)=>(0,at.jsx)("b",{ref:P=>{E.current[k]=P}},k))})})]})}function ya({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s,unit:u="",typed:c=!0}){a>0||(a=1),n=Math.max(t,n);let[p,f]=ue(l,o??t,i),m=_e(p,t,n),[v,T]=(0,Et.useState)(null),[N,h]=(0,Et.useState)(!1),b=(0,Et.useRef)(null),C=(0,Et.useRef)(null),y=(0,Et.useRef)(null),E=(0,Et.useRef)(null),R=(0,Et.useRef)(null),A=Math.max(...[t,n,a].map(k=>String(k).split(".")[1]?.length??0)),M=k=>_e(+(t+Math.round((k-t)/a)*a).toFixed(A),t,n),g=()=>{let k=b.current?.clientWidth??0,P=12+S.get()*(k-24),X=x.get();C.current&&(C.current.style.width=`${P}px`),y.current?.setAttribute("transform",`translate(${P} 0)`),E.current?.setAttribute("d",Zt([{x:-12,y:10,w:24,h:24,r:12,k:26},...X>.03?[{x:-12-12*X,y:10-34*X,w:24+24*X,h:24+4*X,r:12,k:26}]:[]])),R.current&&(R.current.style.opacity=String(_e(X*2-1,0,1)),R.current.setAttribute("y",String(29-34*X)))},S=yn(n>t?_e((m-t)/(n-t),0,1):0,()=>B.current&&g(),700,52),x=yn(0,()=>B.current&&g(),420,30),B=(0,Et.useRef)(!1);fe(()=>{B.current=!0;let k=new ResizeObserver(g);return k.observe(b.current),g(),()=>k.disconnect()},[]),fe(()=>S.to(n>t?_e((m-t)/(n-t),0,1):0),[m,t,n,S]),fe(()=>x.to(N?1:0),[N,x]);let D=k=>{let P=b.current.getBoundingClientRect(),X=M(t+(k.clientX-P.left-12)/(P.width-24)*(n-t));X!==m&&f(X)},O=k=>{let P=Math.max(a,(n-t)/10),X={ArrowRight:m+a,ArrowUp:m+a,ArrowLeft:m-a,ArrowDown:m-a,PageUp:m+P,PageDown:m-P,Home:t,End:n}[k.key];X!==void 0&&!s&&(k.preventDefault(),f(M(X)),h(!0))};return(0,at.jsxs)("div",{className:"sl-slide","data-typed":c||void 0,"data-disabled":s||void 0,children:[(0,at.jsxs)("div",{ref:b,className:"sl-track",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":m,"aria-valuetext":u?`${m} ${u}`:void 0,"aria-disabled":s,onPointerDown:k=>{s||k.button!==0||(k.currentTarget.setPointerCapture(k.pointerId),h(!0),D(k))},onPointerMove:k=>{k.currentTarget.hasPointerCapture(k.pointerId)&&D(k)},onPointerUp:()=>h(!1),onPointerCancel:()=>h(!1),onKeyUp:()=>h(!1),onKeyDown:O,onBlur:()=>h(!1),children:[(0,at.jsx)("i",{ref:C}),(0,at.jsx)("svg",{"aria-hidden":"true",children:(0,at.jsxs)("g",{ref:y,children:[(0,at.jsx)("path",{ref:E}),(0,at.jsx)("text",{ref:R,textAnchor:"middle",children:m})]})})]}),c&&(0,at.jsxs)("span",{className:"sl-box sl-slide-n",children:[(0,at.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:v??m,onChange:k=>{T(k.target.value);let P=+k.target.value;k.target.value!==""&&P>=t&&P<=n&&f(M(P))},onBlur:()=>T(null)}),u&&(0,at.jsx)("small",{children:u})]})]})}function ta({label:e,value:t,max:n=100}){let a=(0,Et.useId)();return n=n>0?n:100,t!==void 0&&(t=_e(t,0,n)),(0,at.jsxs)("div",{className:"sl-bar",children:[(0,at.jsxs)("span",{className:"sl-count",style:{padding:0},children:[(0,at.jsx)("span",{id:a,children:e}),t!==void 0&&(0,at.jsxs)("span",{children:[Math.round(t/n*100),"%"]})]}),(0,at.jsx)("div",{role:"progressbar","aria-labelledby":a,"aria-valuemin":0,"aria-valuemax":n,"aria-valuenow":t,children:(0,at.jsx)("i",{"data-loop":t===void 0,style:t===void 0?void 0:{transform:`scaleX(${t/n})`}})})]})}_();var qe=L(ke(),1),rS=L(Id(),1);var ce=L(Z(),1),sS=(0,qe.createContext)(null);function so({title:e,children:t,className:n}){let[a,l]=(0,qe.useState)(null),[o,i]=(0,qe.useState)([]),r=(0,qe.useCallback)(f=>i(m=>m.some(v=>v.id===f.id)?m.map(v=>v.id===f.id?f:v):[...m,f]),[]),s=(0,qe.useCallback)(f=>i(m=>m.filter(v=>v.id!==f)),[]),u=o.filter(f=>f.kind==="dialog"),c=u.length?void 0:o.at(-1),p=(0,qe.useMemo)(()=>({slot:a,stack:o,put:r,drop:s}),[a,o,r,s]);return(0,ce.jsx)(sS,{value:p,children:(0,ce.jsxs)("div",{className:Ce("sl-stage",n),"data-beside":c?.kind==="sheet"?"end":c?.kind==="drawer"?"bottom":void 0,children:[(0,ce.jsx)("div",{className:"sl-stage-main",inert:u.length>0,children:t}),(0,ce.jsx)("div",{ref:l,style:{display:"contents"}}),u.map((f,m)=>{let v=m?u[m-1].title:e;return(0,ce.jsxs)("button",{type:"button",className:"sl-spine","data-at":m,style:{"--at":m,zIndex:20+m*2+1},onClick:()=>{for(let T of[...u].reverse().slice(0,u.length-m))T.close()},"aria-label":`Back to ${v}`,children:[(0,ce.jsx)(pl,{size:16}),(0,ce.jsx)("span",{children:v})]},f.id)})]})})}function eh({kind:e,open:t,onOpenChange:n,title:a,children:l,actions:o}){let i=(0,qe.use)(sS);if(!i)throw new Error(`Slat: put <${e[0].toUpperCase()+e.slice(1)}> inside a <Stage>.`);let{slot:r,stack:s,put:u,drop:c}=i,p=(0,qe.useId)(),[f,m]=(0,qe.useState)(t),v=(0,qe.useRef)(n);if(fe(()=>{v.current=n}),fe(()=>{t?(m(!0),u({id:p,kind:e,title:a,close:()=>v.current(!1)})):c(p)},[t,p,e,a,u,c]),fe(()=>()=>c(p),[p,c]),!f||!r)return null;let T=s.filter(b=>b.kind==="dialog"),N=T.findIndex(b=>b.id===p),h=t&&T.length>0&&T.at(-1).id!==p;return(0,rS.createPortal)((0,ce.jsx)(V2,{id:p,kind:e,open:t,title:a,actions:o,covered:h,depth:N,close:()=>v.current(!1),gone:()=>m(!1),children:l}),r)}function V2({id:e,kind:t,open:n,title:a,actions:l,covered:o,depth:i,close:r,gone:s,children:u}){let c=(0,qe.useRef)(null),p=(0,qe.useRef)(null),f=(0,qe.useRef)(Math.max(i,0)),m=(0,qe.useRef)(null);i>=0&&(f.current=i);let v=(0,qe.useRef)(null),T=(0,qe.useRef)(null),N=R=>{let A=c.current;if(!A)return;let M=t==="dialog"&&A.closest(".sl-stage")?.querySelector(`:scope > .sl-spine[data-at="${f.current}"]`);M&&(M.style.opacity=String(_e((.35-R)/.35,0,1)));let g=getComputedStyle(A).direction==="rtl"?-1:1,S=`calc(${R*100}% + ${R*56}px)`,x=`calc(${R*-100}% - ${R*56}px)`;if(t==="dialog"){let B=_e(1-R,0,1);m.current?.style.setProperty("--p",String(B)),A.style.opacity=String(B),A.style.transform=`translateX(${R*g*18}%) scale(${1-.055*R})`;return}A.style.transform=Math.abs(R)<5e-4?"none":t==="drawer"?`translateY(${S})`:`translateX(${g>0?S:x})`},h=yn(1,N,300,31,()=>{h.get()===1&&v.current===!1&&s()});fe(()=>{if(n){c.current.contains(document.activeElement)||(p.current=document.activeElement),v.current=!0,h.to(0);let R=c.current;(R.querySelector("[data-autofocus]")??R).focus({preventScroll:!0})}else{v.current=!1,h.to(1),T.current=null;let R=c.current,A=p.current;queueMicrotask(()=>{if(v.current||!(A instanceof HTMLElement)||!A.isConnected)return;let M=document.activeElement;(M===document.body||R?.contains(M)||M?.closest(".sl-spine"))&&A.focus({preventScroll:!0})})}},[n,h]),fe(()=>N(h.get()),[i]);let b=R=>{R.key==="Escape"&&!R.defaultPrevented&&(R.stopPropagation(),r())},C=R=>t==="drawer"?R.clientY:R.clientX*(getComputedStyle(c.current).direction==="rtl"?-1:1),y=()=>t==="drawer"?c.current.offsetHeight:c.current.offsetWidth,E=R=>{let A=T.current;if(T.current=null,!A?.on)return;let M=R.timeStamp-A.t>80?0:A.v,g=h.get();h.kick(M/y()),g>.35||M>650?r():h.to(0)};return(0,ce.jsxs)(ce.Fragment,{children:[t==="dialog"&&(0,ce.jsx)("div",{ref:m,className:"sl-veil","aria-hidden":!0,style:{zIndex:19+f.current*2},onClick:n&&!o?r:void 0}),(0,ce.jsxs)("section",{ref:c,role:"dialog","aria-labelledby":e,tabIndex:-1,inert:o||!n,className:"sl-panel","data-kind":t,"data-depth":t==="dialog"?f.current:void 0,onKeyDown:b,style:{"--at":t==="dialog"?f.current+1:0,zIndex:t==="dialog"?20+f.current*2:10,outline:0},children:[(0,ce.jsxs)("header",{onPointerDown:R=>{R.button!==0||!R.isPrimary||R.target.closest("button, a, input")||(R.currentTarget.setPointerCapture(R.pointerId),T.current={from:C(R),t:R.timeStamp,last:C(R),v:0,on:!1})},onPointerMove:R=>{let A=T.current;if(!A)return;let M=C(R),g=Math.max(R.timeStamp-A.t,1);if(A.v=A.v*.5+(M-A.last)/g*1e3*.5,A.last=M,A.t=R.timeStamp,!A.on&&Math.abs(M-A.from)<5)return;A.on=!0;let S=(M-A.from)/y();h.jump(S<0?S*.12:S)},onPointerUp:E,onPointerCancel:()=>{T.current=null,h.to(0)},children:[t!=="dialog"&&(0,ce.jsx)("i",{className:"sl-grab","aria-hidden":!0}),(0,ce.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-back","data-tone":"quiet","aria-label":"Back",onClick:r,children:(0,ce.jsx)(pl,{})}),(0,ce.jsx)("h2",{id:e,children:a}),l,(0,ce.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-close","aria-label":"Close",onClick:r,children:(0,ce.jsx)(sn,{size:16})})]}),(0,ce.jsx)("div",{className:"sl-panel-body",children:u})]})]})}var br=e=>(0,ce.jsx)(eh,{...e,kind:"dialog"}),Xs=e=>(0,ce.jsx)(eh,{...e,kind:"sheet"}),js=e=>(0,ce.jsx)(eh,{...e,kind:"drawer"});function Ys({label:e,groups:t,folded:n,defaultFolded:a=!1,onFoldedChange:l}){let[o,i]=ue(n,a,l),r=t.flatMap(s=>s.items).find(s=>s.current)?.href;return(0,ce.jsxs)("nav",{className:"sl-side","aria-label":e,"data-folded":o,children:[(0,ce.jsx)(tt,{one:!0,at:r}),(0,ce.jsx)("button",{type:"button",className:"sl-side-fold","aria-expanded":!o,"aria-label":o?"Widen sidebar":"Fold sidebar",onClick:()=>i(!o),children:(0,ce.jsx)("i",{"aria-hidden":!0,children:(0,ce.jsx)(jp,{size:20})})}),t.map((s,u)=>(0,ce.jsxs)("div",{children:[s.label&&(0,ce.jsx)("h3",{children:s.label}),s.items.map(c=>(0,ce.jsxs)("a",{href:c.href,"data-fuse":!!c.current,title:o?c.label:void 0,"aria-current":c.current?"page":void 0,"aria-label":o?c.label:void 0,onClick:c.onClick,children:[(0,ce.jsx)("i",{"aria-hidden":!0,children:c.icon??c.label.slice(0,1)}),(0,ce.jsx)("span",{children:c.label}),c.badge&&(0,ce.jsx)("small",{children:c.badge})]},c.href))]},u))]})}function Js({label:e,start:t,end:n,value:a,defaultValue:l=50,min:o=15,max:i=85,onValueChange:r}){let[s,u]=ue(a,l,r),c=(0,qe.useRef)(null);return(0,ce.jsxs)("div",{ref:c,className:"sl-split",style:{"--at":`${s}%`},children:[(0,ce.jsx)("div",{children:t}),(0,ce.jsx)("div",{role:"separator",tabIndex:0,"aria-label":e,"aria-orientation":"vertical","aria-valuemin":o,"aria-valuemax":i,"aria-valuenow":Math.round(s),onPointerDown:p=>p.currentTarget.setPointerCapture(p.pointerId),onPointerMove:p=>{if(!p.currentTarget.hasPointerCapture(p.pointerId))return;let f=c.current.getBoundingClientRect(),m=(p.clientX-f.left)/f.width*100;getComputedStyle(c.current).direction==="rtl"&&(m=100-m),u(_e(m,o,i))},onKeyDown:p=>{let f=getComputedStyle(p.currentTarget).direction==="rtl"?-2:2,m={ArrowLeft:-f,ArrowRight:f,Home:-100,End:100}[p.key];m&&(p.preventDefault(),u(_e(s+m,o,i)))}}),(0,ce.jsx)("div",{children:n})]})}function Is(e,t){let n=(0,qe.useRef)(t);fe(()=>{n.current=t}),(0,qe.useEffect)(()=>{let a=l=>{(l.metaKey||l.ctrlKey)&&l.key.toLowerCase()===e&&(l.preventDefault(),n.current())};return addEventListener("keydown",a),()=>removeEventListener("keydown",a)},[e])}_();var jt=L(ke(),1);var J=L(Z(),1);function Jo({tabs:e,value:t,defaultValue:n,onValueChange:a,label:l}){let[o,i]=ue(t,n??e[0]?.value??"",a),r=(0,jt.useId)(),s=e.some(y=>y.value===o)?o:e[0]?.value??"",u=(0,jt.useRef)(new Set);u.current.add(s);let c=(0,jt.useRef)(null),p=(0,jt.useRef)(null),f=(0,jt.useRef)(null),m=(0,jt.useRef)(null),v=(0,jt.useRef)(!1),T=()=>{let y=p.current,E=f.current;if(!y||!E||!m.current)return;let R=y.offsetHeight,A=Math.max(N.get()-y.scrollLeft,0),M=Math.min(N.get()+h.get()-y.scrollLeft,E.offsetWidth);m.current.setAttribute("d",Zt([{x:0,y:R,w:E.offsetWidth,h:E.offsetHeight,r:24,k:30},...M-A>20?[{x:A,y:0,w:M-A,h:R+30,r:18,k:30}]:[]]))},N=yn(0,()=>v.current&&T(),460,40),h=yn(0,()=>v.current&&T(),460,40),b=y=>{let E=p.current?.querySelector("[aria-selected=true]");if(!E){m.current?.removeAttribute("d");return}v.current=!0,y?(N.to(E.offsetLeft),h.to(E.offsetWidth)):(N.jump(E.offsetLeft),h.jump(E.offsetWidth)),T()},C=(0,jt.useRef)(!1);return fe(()=>{b(C.current),C.current=!0},[s,e]),fe(()=>{let y=new ResizeObserver(()=>b(!1));y.observe(p.current);for(let R of p.current.children)y.observe(R);let E=new ResizeObserver(T);return E.observe(f.current),()=>{y.disconnect(),E.disconnect()}},[e.length]),(0,J.jsxs)("div",{ref:c,className:"sl-tabs",children:[(0,J.jsx)("svg",{"aria-hidden":"true",children:(0,J.jsx)("path",{ref:m})}),(0,J.jsx)("div",{ref:p,role:"tablist","aria-label":l,onScroll:T,onKeyDown:y=>{if(!e.length)return;let E=getComputedStyle(y.currentTarget).direction==="rtl"?-1:1,R=e.findIndex(g=>g.value===s),A={ArrowRight:R+E,ArrowLeft:R-E,Home:0,End:e.length-1}[y.key];if(A===void 0)return;y.preventDefault();let M=(A+e.length)%e.length;i(e[M].value),p.current.children[M].focus()},children:e.map(y=>(0,J.jsx)("button",{type:"button",role:"tab",id:r+y.value,"aria-selected":y.value===s,"aria-controls":r,tabIndex:y.value===s?0:-1,onClick:()=>i(y.value),children:y.label},y.value))}),(0,J.jsx)("div",{ref:f,role:"tabpanel",id:r,"aria-labelledby":r+s,tabIndex:0,children:e.map(y=>(0,J.jsx)("div",{hidden:y.value!==s,className:y.value===s?"sl-swap":void 0,children:u.current.has(y.value)&&y.content},y.value))})]})}function Ks({label:e,children:t,itemWidth:n=320}){let a=(0,jt.useRef)(null),l=(0,jt.useRef)(null),[o,i]=(0,jt.useState)({start:!0,end:!1});fe(()=>{let s=a.current,u=()=>{let p=s.scrollWidth,f=Math.abs(s.scrollLeft),m=p-s.clientWidth,v=f<1,T=f>=m-1;i(N=>N.start===v&&N.end===T?N:{start:v,end:T}),l.current&&p&&(l.current.style.width=s.clientWidth/p*100+"%",l.current.style.marginInlineStart=Math.min(m,f)/p*100+"%")};u();let c=new ResizeObserver(u);return c.observe(s),s.firstElementChild&&c.observe(s.firstElementChild),s.addEventListener("scroll",u),()=>{c.disconnect(),s.removeEventListener("scroll",u)}},[t.length,n]);let r=s=>{let u=a.current,c=u.firstElementChild;if(!c)return;let p=c.offsetWidth+parseFloat(getComputedStyle(u).columnGap);u.scrollBy({left:s*p*(getComputedStyle(u).direction==="rtl"?-1:1),behavior:Ln()?"instant":"smooth"})};return(0,J.jsxs)("section",{"aria-label":e,style:{minWidth:0},children:[(0,J.jsx)("div",{ref:a,className:"sl-rail",tabIndex:0,role:"group","aria-label":`${e}, scrollable`,style:{"--w":`${n}px`},children:t.map((s,u)=>(0,J.jsx)("div",{children:s},u))}),(0,J.jsxs)("div",{className:"sl-group sl-rail-nav",children:[(0,J.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Previous",disabled:o.start,onClick:()=>r(-1),children:(0,J.jsx)(pl,{})}),(0,J.jsx)("span",{"aria-hidden":"true",children:(0,J.jsx)("i",{ref:l})}),(0,J.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Next",disabled:o.end,onClick:()=>r(1),children:(0,J.jsx)(Cn,{})})]})]})}function Fs({label:e,items:t}){let[n,a]=(0,jt.useState)(null);return(0,J.jsx)("nav",{"aria-label":e,children:(0,J.jsxs)("div",{className:"sl-nav",children:[(0,J.jsx)(tt,{one:!0,at:n??"here"}),t.map(l=>l.links?(0,J.jsx)(_2,{item:l,open:n===l.label,onOpen:o=>a(i=>o?l.label:i===l.label?null:i)},l.label):(0,J.jsx)("a",{"data-fuse":n===null&&!!l.current,href:l.href,"aria-current":l.current?"page":void 0,children:l.label},l.label))]})})}function _2({item:e,open:t,onOpen:n}){let a=(0,jt.useRef)(null),l=(0,jt.useId)(),o=(0,J.jsxs)(J.Fragment,{children:[e.label,(0,J.jsx)(Wn,{size:15,className:"sl-flip"})]});return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("button",{ref:a,type:"button","data-fuse":e.links.some(i=>i.current),"aria-expanded":t,"aria-controls":t?l:void 0,onClick:()=>n(!t),children:o}),(0,J.jsx)(rt,{open:t,onClose:()=>n(!1),anchor:a,copy:(0,J.jsx)("span",{className:"sl-nav-face",children:o}),id:l,role:"group",label:e.label,focus:!0,children:(0,J.jsx)("div",{className:"sl-links",onKeyDown:Xa,children:e.links.map(i=>(0,J.jsxs)("a",{href:i.href,"aria-current":i.current?"page":void 0,onClick:()=>n(!1),children:[i.label,i.hint&&(0,J.jsx)("small",{children:i.hint})]},i.label))})})]})}function Qs({items:e}){return(0,J.jsx)("nav",{"aria-label":"Breadcrumb",children:(0,J.jsx)("ol",{className:"sl-crumbs",children:e.map((t,n)=>(0,J.jsx)("li",{children:n<e.length-1?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("a",{href:t.href,children:t.label}),(0,J.jsx)(Cn,{size:14})]}):(0,J.jsx)("span",{"aria-current":"page",children:t.label})},n))})})}function gr({pages:e,page:t,defaultPage:n=1,onPageChange:a}){let[l,o]=ue(t,n,a);if(e<1)return null;let i=Math.min(e,Math.max(1,l));return(0,J.jsx)("nav",{"aria-label":"Pages",children:(0,J.jsxs)("div",{className:"sl-pages",children:[(0,J.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page 1",title:"First page",disabled:i===1,onClick:()=>o(1),children:(0,J.jsx)(Pp,{})}),(0,J.jsx)("button",{type:"button",className:"sl-page","aria-label":"Back a page",disabled:i<=1,onClick:()=>o(i-1),children:(0,J.jsx)(pl,{})}),(0,J.jsxs)("label",{className:"sl-jump",title:"Drag to jump to a page",children:[(0,J.jsx)("i",{style:{width:i/e*100+"%"}}),(0,J.jsx)("span",{"aria-current":"page",children:i}),(0,J.jsxs)("small",{children:["of ",e]}),(0,J.jsx)("input",{type:"range","aria-label":"Page","aria-valuetext":i+" of "+e,min:1,max:e,value:i,onChange:r=>o(r.target.valueAsNumber)})]}),(0,J.jsx)("button",{type:"button",className:"sl-page","aria-label":"Next page",disabled:i>=e,onClick:()=>o(i+1),children:(0,J.jsx)(Cn,{})}),(0,J.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page "+e,title:"Last page",disabled:i===e,onClick:()=>o(e),children:(0,J.jsx)(Xp,{})})]})})}_();var st=L(ke(),1);var Je=L(Z(),1),Io=e=>(0,Je.jsx)("div",{className:"sl-scroll sl-sheet",tabIndex:0,role:"group","aria-label":e["aria-label"]??"Table",children:(0,Je.jsx)("table",{...e,className:Ce("sl-table",e.className)})}),Zs=42;function Ia({label:e,rows:t,columns:n,rowKey:a,detail:l,detailHeight:o=128,height:i=420,rowHeight:r,minWidth:s=640,selected:u,defaultSelected:c,onSelectedChange:p,selectable:f,compact:m,compactHeight:v=68,empty:T="Nothing here yet."}){let[N,h]=(0,st.useState)(null),[b,C]=(0,st.useState)(null),[y,E]=(0,st.useState)(0),[R,A]=(0,st.useState)(!1),[M,g]=(0,st.useState)({top:0,h:600,w:1e3}),[S,x]=ue(u,c??new Set,p),[B,D]=(0,st.useState)(48),O=!!m&&M.w<560,k=O?v:r??B,P=O?0:s,X=(0,st.useRef)(null),Oe=(0,st.useRef)(!1),mt=(0,st.useRef)(0),xe=(0,st.useMemo)(()=>{let U=N&&n.find(te=>te.key===N.key)?.sort;if(!U)return t;let de=N.down?-1:1;return t.map(te=>[U(te),te]).sort(([te],[St])=>te<St?-de:te>St?de:0).map(([,te])=>te)},[t,N,n]),ua=!!l,ct=(0,st.useMemo)(()=>!ua||b===null?-1:xe.findIndex(U=>a(U)===b),[xe,b,a,ua]);(0,st.useEffect)(()=>{let U=X.current,de=U.querySelector(".sl-grid-measure"),te=new ResizeObserver(()=>{D(de.offsetHeight||48),g(St=>({...St,h:U.clientHeight,w:U.clientWidth}))});return te.observe(de),te.observe(U),()=>te.disconnect()},[]),(0,st.useEffect)(()=>{X.current&&(X.current.scrollTop=0),g(U=>U.top?{...U,top:0}:U),E(0),mt.current=0},[t,N]);let Za=(0,st.useRef)(!1);(0,st.useEffect)(()=>{if(!Za.current||ct<0)return;Za.current=!1;let U=X.current,de=ct*k,te=de+k+o+Zs;de<U.scrollTop?U.scrollTop=de:te>U.scrollTop+U.clientHeight&&(U.scrollTop=Math.min(de,te-U.clientHeight))},[ct,k,o]);let dn=U=>{Za.current=U!==null,A(!0),C(U)};(0,st.useEffect)(()=>{if(!R)return;let U=setTimeout(()=>A(!1),460);return()=>clearTimeout(U)},[R,b]);let Pn=ct>=0?o:0,Ea=U=>U*k+(ct>=0&&U>ct?Pn:0),wt=U=>{let de=Math.floor(U/k);return ct>=0&&de>ct?Math.max(ct,Math.floor((U-Pn)/k)):de},ca=Math.max(0,wt(M.top)-6),Y=Math.min(xe.length,wt(M.top+M.h)+7);(0,st.useEffect)(()=>{Oe.current&&(Oe.current=!1,X.current?.querySelector(`[data-i="${y}"]`)?.focus({preventScroll:!0}))});let Te=U=>{let de=Math.max(0,Math.min(xe.length-1,U)),te=X.current,St=Ea(de),wn=Zs;St<te.scrollTop?te.scrollTop=St:St+k+wn>te.scrollTop+te.clientHeight&&(te.scrollTop=St+k+wn-te.clientHeight),g(Jt=>({...Jt,top:te.scrollTop})),Oe.current=!0,E(de)},Ge=(U,de=!1)=>{let te=new Set(S),St=a(xe[U]),wn=!te.has(St),[Jt,GS]=de&&mt.current<xe.length?[Math.min(mt.current,U),Math.max(mt.current,U)]:[U,U];for(let kd=Jt;kd<=GS;kd++){let Eh=a(xe[kd]);wn?te.add(Eh):te.delete(Eh)}mt.current=U,x(te)},Yt=(U,de)=>{if(U.target!==U.currentTarget){U.key==="Escape"&&b!==null&&(U.stopPropagation(),E(de),Oe.current=!0,dn(null));return}let te=Math.max(1,Math.floor(M.h/k)-2),St={ArrowDown:de+1,ArrowUp:de-1,PageDown:de+te,PageUp:de-te,Home:0,End:xe.length-1}[U.key];if(St!==void 0)U.preventDefault(),Te(St);else if(U.key==="Enter"&&l){U.preventDefault();let wn=a(xe[de]);dn(b===wn?null:wn)}else U.key===" "&&f?(U.preventDefault(),Ge(de,U.shiftKey)):U.key==="Escape"&&b!==null&&(U.stopPropagation(),dn(null))},Mt=(f?O?"40px ":"52px ":"")+(O?"minmax(0, 1fr)":n.map(U=>U.width??"minmax(0, 1fr)").join(" "))+(l?O?" 32px":" 44px":""),pt=(0,st.useMemo)(()=>{if(!f||!S.size||!xe.length)return{all:!1,some:!1};let U=0;for(let de of xe)S.has(a(de))&&U++;return{all:U===xe.length,some:U>0}},[xe,S,f,a]),gu=()=>{let U=new Set(S);for(let de of xe)pt.all?U.delete(a(de)):U.add(a(de));x(U)};return(0,Je.jsxs)("div",{ref:X,className:"sl-grid",role:l?"treegrid":"grid","aria-label":e,"aria-rowcount":xe.length+1,"aria-multiselectable":f||void 0,tabIndex:-1,"data-slim":O||void 0,"data-whole-rows":ct<0&&M.h>Zs&&(M.h-Zs)%k===0||void 0,style:{height:i,"--sl-head-height":Zs+"px","--cols":Mt,"--rh":`${k}px`,"--minw":`${P}px`,"--sl-detail-in":f?"70px":"20px",containerType:"inline-size"},onScroll:U=>{let de=U.currentTarget.scrollTop;g(te=>te.top===de?te:{...te,top:de})},children:[(0,Je.jsx)("i",{className:"sl-grid-measure","aria-hidden":!0}),(0,Je.jsxs)("div",{className:"sl-grid-head sl-row",role:"row","aria-rowindex":1,children:[f&&(0,Je.jsx)("span",{role:"columnheader","aria-label":"Select",children:(0,Je.jsx)(Nn,{"aria-label":"Select all rows",checked:pt.all,disabled:!xe.length,indeterminate:pt.some&&!pt.all,onChange:gu})}),O?(0,Je.jsx)("span",{role:"columnheader",children:e}):n.map(U=>{let de=N?.key===U.key;return(0,Je.jsx)("span",{role:"columnheader","data-num":U.num,"aria-sort":de?N.down?"descending":"ascending":void 0,children:U.sort?(0,Je.jsx)("button",{type:"button",onClick:()=>h(de?N.down?null:{key:U.key,down:!0}:{key:U.key,down:!1}),children:U.header}):U.header},U.key)}),l&&(0,Je.jsx)("span",{role:"columnheader",children:(0,Je.jsx)("span",{className:"sl-vh",children:"Details"})})]}),xe.length===0?(0,Je.jsx)("div",{role:"row",children:(0,Je.jsx)("div",{role:"gridcell",style:{padding:20},children:T})}):(0,Je.jsx)("div",{role:"rowgroup","data-glide":R||void 0,className:"sl-grid-body",style:{height:xe.length*k+Pn},children:xe.slice(ca,Y).map((U,de)=>{let te=ca+de,St=a(U),wn=te===ct;return(0,Je.jsxs)("div",{"data-i":te,role:"row","aria-rowindex":te+2,"aria-selected":f?S.has(St):void 0,"aria-expanded":l?wn:void 0,"data-open":wn,tabIndex:te===y||y<ca&&de===0||y>=Y&&te===Y-1?0:-1,className:"sl-grid-row",style:{transform:`translateY(${Ea(te)}px)`,height:wn?k+o:k},onKeyDown:Jt=>Yt(Jt,te),onFocus:Jt=>{Jt.target===Jt.currentTarget&&E(te)},onClick:Jt=>{!l||Jt.target.closest("button, a, input, label, select, textarea, .sl-grid-detail")||(E(te),dn(wn?null:St))},children:[(0,Je.jsxs)("div",{className:"sl-row",role:"presentation",children:[f&&(0,Je.jsx)("span",{role:"gridcell",children:(0,Je.jsx)(Nn,{"aria-label":`Select row ${te+1}`,tabIndex:-1,checked:S.has(St),onChange:Jt=>Ge(te,Jt.nativeEvent.shiftKey)})}),O?(0,Je.jsx)("span",{role:"gridcell",className:"sl-slim",children:m(U)}):n.map(Jt=>(0,Je.jsx)("span",{role:"gridcell","data-num":Jt.num,children:Jt.cell(U)},Jt.key)),l&&(0,Je.jsx)("span",{role:"gridcell",className:"sl-more",children:(0,Je.jsx)(Cn,{size:16,className:"sl-turn"})})]}),wn&&(0,Je.jsx)("div",{className:"sl-grid-detail",role:"gridcell",style:{height:o},children:l(U)})]},St)})})]})}_();var Ze=L(ke(),1);var I=L(Z(),1),Sl=864e5,Ka=(e,t,n)=>new Date(0).setUTCFullYear(e,t,n),$s=e=>{let[t,n,a]=e.split("-").map(Number);return Ka(t,n-1,a)},uo=e=>new Date(e).toISOString().slice(0,10),L2=()=>{let e=new Date;return uo(Ka(e.getFullYear(),e.getMonth(),e.getDate()))};function cS({min:e="0001-01-01",max:t="9999-12-31",locale:n="en-GB",weekStart:a=1,focus:l,held:o,end:i,mark:r,onPick:s,onHover:u,many:c}){let[p,f]=(0,Ze.useState)(""),m=Y=>e&&Y<e?e:t&&Y>t?t:Y,[v,T]=(0,Ze.useState)(()=>m(l||"2026-01-01")),[N,h]=(0,Ze.useState)("days"),[b,C]=(0,Ze.useState)(0),y=(0,Ze.useRef)(null),E=Y=>{Y==="years"&&C(Math.min(9988,Math.max(1,g-4))),A.current=!0,h(Y)},R=(0,Ze.useRef)(null),A=(0,Ze.useRef)(!1);(0,Ze.useEffect)(()=>{let Y=L2();f(Y),l||(R.current?.contains(document.activeElement)&&(A.current=!0),T(m(Y)))},[]),(0,Ze.useEffect)(()=>{T(Y=>m(l||Y))},[l,e,t]),fe(()=>{A.current&&(A.current=!1,(N==="days"?R.current?.querySelector(`[data-d="${v}"]`):y.current?.querySelector("[aria-pressed=true]:not(:disabled)")??y.current?.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0}))},[v,N,b]);let M=new Date($s(v)),g=M.getUTCFullYear(),S=M.getUTCMonth(),x=Ka(g,S,1),B=x-(new Date(x).getUTCDay()-a+7)%7*Sl,D=Y=>{let Te=new Date(Ka(g,S+Y+1,0)).getUTCDate(),Ge=Ka(g,S+Y,Math.min(M.getUTCDate(),Te));return uo(Math.min(Ka(9999,11,31),Math.max(Ka(1,0,1),Ge)))},{monthTitle:O,monthLong:k,monthShort:P,weekday:X,shortDay:Oe,fullDate:mt}=(0,Ze.useMemo)(()=>{let Y=Te=>new Intl.DateTimeFormat(n,{...Te,timeZone:"UTC"}).format;return{monthLong:Y({month:"long"}),monthShort:Y({month:"short"}),monthTitle:Y({month:"long",year:"numeric"}),weekday:Y({weekday:"long"}),shortDay:Y({weekday:"short"}),fullDate:Y({dateStyle:"full"})}},[n]),xe=O(x),ua=Y=>{let Te=$s(v),Ge=getComputedStyle(Y.currentTarget).direction==="rtl"?-1:1,Yt={ArrowLeft:uo(Te-Ge*Sl),ArrowRight:uo(Te+Ge*Sl),ArrowUp:uo(Te-7*Sl),ArrowDown:uo(Te+7*Sl),PageUp:D(Y.shiftKey?-12:-1),PageDown:D(Y.shiftKey?12:1)}[Y.key];if(Yt){Y.preventDefault();let Mt=m(Yt.startsWith("+")?t:Yt);A.current=Mt!==v,T(Mt),u?.(Mt)}},ct=Number(e?.slice(0,4)??1),Za=Number(t?.slice(0,4)??9999),dn=Y=>m(D(Y)),Pn=Y=>N==="years"?Y<0?b<=ct:b+11>=Za:N==="months"?Y<0?g<=ct:g>=Za:dn(Y).slice(0,7)===v.slice(0,7),Ea=Y=>{N==="years"?C(Math.min(9988,Math.max(1,b+Y*12))):T(dn(N==="days"?Y:12*Y))},wt=N==="years",ca=wt?"12 years":N==="months"?"year":"month";return(0,I.jsxs)("div",{className:"sl-cal","data-escape-local":N!=="days"||void 0,onKeyDown:Y=>{Y.key==="Escape"&&N!=="days"&&(Y.preventDefault(),Y.stopPropagation(),E("days"))},children:[(0,I.jsxs)("header",{children:[(0,I.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose month, "+k(x),"aria-expanded":N==="months",onClick:()=>E(N==="months"?"days":"months"),children:[(0,I.jsx)("span",{children:k(x)}),(0,I.jsx)(Wn,{size:14})]}),(0,I.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose year, "+g,"aria-expanded":wt,onClick:()=>E(wt?"days":"years"),children:[g,(0,I.jsx)(Wn,{size:14})]}),(0,I.jsx)("span",{className:"sl-vh","aria-live":"polite",children:wt?b+"\u2013"+(b+11):xe}),(0,I.jsx)("button",{type:"button",className:"sl-step","aria-label":wt?"Previous 12 years":"Back a "+ca,disabled:Pn(-1),onClick:()=>Ea(-1),children:(0,I.jsx)(pl,{})}),(0,I.jsx)("button",{type:"button",className:"sl-step","aria-label":"Next "+ca,disabled:Pn(1),onClick:()=>Ea(1),children:(0,I.jsx)(Cn,{})})]}),N!=="days"?(0,I.jsx)("div",{className:"sl-periods",ref:y,role:"group","aria-label":wt?"Years":"Months",onKeyDown:Y=>{let Te=getComputedStyle(Y.currentTarget).direction==="rtl"?-1:1,Ge={ArrowLeft:-Te,ArrowRight:Te,ArrowUp:-3,ArrowDown:3}[Y.key];if(!Ge)return;Y.preventDefault();let Yt=Array.from(Y.currentTarget.querySelectorAll("button"));Yt[Yt.indexOf(Y.target)+Ge]?.focus()},children:Array.from({length:12},(Y,Te)=>{let Ge=wt?b+Te:g,Yt=wt?S:Te,Mt=Ka(Ge,Yt,1),pt=uo(Mt).slice(0,7);return(0,I.jsx)("button",{type:"button","aria-pressed":wt?Ge===g:Te===S,disabled:wt?Ge<ct||Ge>Za:!!(e&&pt<e.slice(0,7)||t&&pt>t.slice(0,7)),"aria-label":wt?String(Ge):k(Mt),onClick:()=>{T(dn((Ge-g)*12+Yt-S)),E(wt?"months":"days")},children:wt?Ge:P(Mt)},Te)})},N):(0,I.jsxs)("div",{ref:R,className:"sl-month",role:"grid","aria-multiselectable":c||void 0,"aria-label":xe,onKeyDown:ua,onPointerLeave:()=>u?.(null),children:[(0,I.jsx)(tt,{at:`${x} ${r}`,one:!c,runs:c,radius:19,reach:38}),(0,I.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(Y,Te)=>(0,I.jsx)("span",{role:"columnheader","aria-label":X(B+Te*Sl),children:Oe(B+Te*Sl)},Te))}),Array.from({length:6},(Y,Te)=>(0,I.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(Ge,Yt)=>{let Mt=B+(Te*7+Yt)*Sl,pt=uo(Mt),gu=o(pt);return(0,I.jsx)("div",{role:"gridcell","aria-selected":gu,"data-end":i?.(pt)||void 0,"data-fuse":gu,children:(0,I.jsx)("button",{type:"button","data-d":pt,"data-out":new Date(Mt).getUTCMonth()!==S,tabIndex:pt===v?0:-1,disabled:Mt<Ka(1,0,1)||Mt>Ka(9999,11,31)||pt<e||pt>t,"aria-current":pt===p?"date":void 0,"aria-label":mt(Mt),onPointerEnter:()=>u?.(m(pt)),onClick:()=>s(pt),children:new Date(Mt).getUTCDate()})},pt)})},Te))]},x)]})}function Ko({value:e,defaultValue:t="",onValueChange:n,...a}){let[l,o]=ue(e,t,n);return(0,I.jsx)(cS,{...a,focus:l,mark:l,held:i=>i===l,onPick:o})}function Cl({value:e,defaultValue:t={from:"",to:""},onValueChange:n,fold:a,label:l="Dates",...o}){let[i,r]=ue(e,t,n),[s,u]=(0,Ze.useState)(!1),c=(0,Ze.useId)(),p=(0,Ze.useRef)(null),[f,m]=(0,Ze.useState)(null),[v,T]=(0,Ze.useState)(null),N=()=>{u(!1),m(null),T(null)},h=f??i.from,b=f?v??f:i.to,[C,y]=h<=b?[h,b]:[b,h],E=C&&y?Math.round(($s(y)-$s(C))/Sl)+1:0,R=S=>new Intl.DateTimeFormat(o.locale??"en-GB",{day:"numeric",month:"short",timeZone:"UTC"}).format($s(S)),A=f?`${R(f)}, now pick the last day`:E?`${R(C)} to ${R(y)}`:a?"Pick two days":"Pick the first day",M=(0,I.jsx)(cS,{...o,many:!0,focus:f??i.from,mark:`${C} ${y}`,held:S=>!!C&&S>=C&&S<=y,end:S=>S===C||S===y,onHover:S=>f&&T(S),onPick:S=>{if(f){let[x,B]=S<f?[S,f]:[f,S];m(null),T(null),r({from:x,to:B}),a&&u(!1)}else m(S)}}),g=E>0&&!f&&(0,I.jsxs)("small",{children:[E," ",E===1?"day":"days"]});return a?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)("button",{ref:p,type:"button",className:"sl-box sl-picker","data-open":s,"aria-expanded":s,"aria-controls":s?c:void 0,onClick:()=>s?N():u(!0),children:[(0,I.jsxs)("b",{className:"sl-vh",children:[l,": "]}),(0,I.jsx)("span",{"data-empty":!E||void 0,children:A}),g,(0,I.jsx)(fd,{})]}),(0,I.jsx)(rt,{flush:!0,open:s,onClose:N,anchor:p,id:c,focus:!0,role:"dialog",label:l,children:(0,I.jsx)("div",{className:"sl-cal-pop",children:M})})]}):(0,I.jsxs)("div",{className:"sl-range",children:[M,(0,I.jsxs)("p",{role:"status",children:[(0,I.jsx)("span",{children:A}),g]})]})}function dS({type:e,value:t,defaultValue:n="",onValueChange:a,label:l,children:o,...i}){let[r,s]=ue(t,n,a),[u,c]=(0,Ze.useState)(!1),p=(0,Ze.useRef)(null),f=(0,Ze.useId)(),m=()=>c(!1),v=e==="date",T=v?"Calendar":"Choose time";return(0,I.jsxs)("div",{className:"sl-combo sl-temporal","data-open":u,children:[(0,I.jsx)(be,{...i,type:e,innerRef:p,value:r,"aria-label":l,onChange:N=>s(N.target.value),onKeyDown:N=>{N.altKey&&N.key==="ArrowDown"&&(N.preventDefault(),c(!0))},onClick:N=>N.preventDefault(),after:(0,I.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet",disabled:i.disabled,"aria-label":T,"aria-haspopup":"dialog","aria-controls":u?f:void 0,"aria-expanded":u,onClick:()=>c(!u),children:v?(0,I.jsx)(fd,{}):(0,I.jsx)(Zp,{})})}),(0,I.jsx)(rt,{flush:!0,open:u&&!i.disabled,onClose:m,anchor:p,id:f,focus:!0,role:"dialog",label:l??T,children:o(r,s,m)})]})}function vr({locale:e,weekStart:t,...n}){return(0,I.jsx)(dS,{...n,type:"date",children:(a,l,o)=>(0,I.jsx)("div",{className:"sl-cal-pop",children:(0,I.jsx)(Ko,{locale:e,weekStart:t,min:n.min,max:n.max,value:a,onValueChange:i=>{l(i),o()}})})})}var th=e=>String(e).padStart(2,"0");function uS({label:e,count:t,value:n,disabled:a,onSelect:l}){let o=(0,Ze.useRef)(null);return fe(()=>{let i=o.current,r=()=>{let u=i.querySelector("[aria-checked=true]");u&&i.clientHeight&&(i.scrollTop=u.offsetTop-(i.clientHeight-u.offsetHeight)/2)};r();let s=new ResizeObserver(r);return s.observe(i),()=>s.disconnect()},[n]),(0,I.jsxs)("div",{className:"sl-time-column",children:[(0,I.jsx)("strong",{children:e}),(0,I.jsx)("div",{ref:o,role:"radiogroup","aria-label":e,className:"sl-time-rail",onKeyDown:i=>{let r={ArrowUp:-1,ArrowDown:1,Home:-1,End:1}[i.key];if(!r)return;i.preventDefault();let s=i.key==="Home"?0:i.key==="End"?t-1:n+r;for(;s>=0&&s<t&&a(s);)s+=r;s>=0&&s<t&&(l(s),i.currentTarget.children[s]?.focus({preventScroll:!0}))},children:Array.from({length:t},(i,r)=>(0,I.jsx)("button",{type:"button",role:"radio","aria-checked":r===n,tabIndex:r===n?0:-1,"data-autofocus":r===n||void 0,disabled:a(r),onClick:()=>l(r),children:th(r)},r))})]})}function U2({value:e,min:t="00:00",max:n="23:59",set:a,close:l}){let o=p=>t<=n?p>=t&&p<=n:p>=t||p<=n,i=e&&o(e)?e:t,r=Number(i.slice(0,2)),s=Number(i.slice(3,5)),u=(p,f)=>th(p)+":"+th(f),c=p=>p===Number(t.slice(0,2))?t:u(p,0);return(0,I.jsxs)("div",{className:"sl-clock",onKeyDown:p=>{p.key==="Enter"&&p.target.matches("[role=radio]")&&(p.preventDefault(),l())},children:[(0,I.jsx)(uS,{label:"Hours",count:24,value:r,disabled:p=>!o(c(p)),onSelect:p=>a(o(u(p,s))?u(p,s):c(p))}),(0,I.jsx)(uS,{label:"Minutes",count:60,value:s,disabled:p=>!o(u(r,p)),onSelect:p=>a(u(r,p))}),(0,I.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:()=>{i!==e&&a(i),l()},children:["Done \xB7 ",i]})]})}function Fo(e){return(0,I.jsx)(dS,{...e,type:"time",children:(t,n,a)=>(0,I.jsx)(U2,{value:t,set:n,close:a,min:e.min,max:e.max})})}_();var na=L(ke(),1);var $=L(Z(),1),co=({title:e,tone:t="plain",children:n})=>(0,$.jsxs)("div",{className:"sl-alert","data-tone":t,role:t==="warn"?"alert":"note",children:[(0,$.jsx)("span",{className:"sl-signal",children:t==="warn"?(0,$.jsx)(hl,{size:21}):(0,$.jsx)(Qp,{size:21})}),(0,$.jsxs)("div",{children:[(0,$.jsx)("strong",{children:e}),n]})]}),Ws=({ratio:e=16/9,...t})=>(0,$.jsx)("div",{...t,style:{aspectRatio:e,overflow:"clip",...t.style}});function Un({name:e,src:t}){let[n,a]=(0,na.useState)(),l=e.trim().split(/\s+/).map(o=>o[0]).slice(0,2).join("");return(0,$.jsx)("span",{className:"sl-avatar",role:"img","aria-label":e,children:t&&n!==t?(0,$.jsx)("img",{src:t,alt:"",onError:()=>a(t)}):(0,$.jsx)("span",{"aria-hidden":!0,children:l})})}var cn=({tone:e="plain",...t})=>(0,$.jsxs)("span",{...t,"data-tone":e,className:Ce("sl-badge",t.className),children:[(0,$.jsx)("i",{"aria-hidden":!0}),t.children]}),Qo=({title:e,children:t,...n})=>(0,$.jsxs)("section",{...n,className:Ce("sl-card",n.className),children:[e&&(0,$.jsx)("h3",{children:e}),t]}),Sa=({title:e,children:t})=>(0,$.jsxs)("div",{className:"sl-empty",children:[(0,$.jsx)("strong",{children:e}),t]}),aa=({before:e,title:t,hint:n,after:a})=>(0,$.jsxs)("div",{className:"sl-item",children:[e,(0,$.jsxs)("div",{children:[t,n&&(0,$.jsx)("small",{children:n})]}),a]}),yr=e=>(0,$.jsx)("kbd",{...e,className:Ce("sl-kbd",e.className)}),eu=({orientation:e="horizontal"})=>e==="horizontal"?(0,$.jsx)("hr",{className:"sl-sep"}):(0,$.jsx)("div",{role:"separator","aria-orientation":"vertical",className:"sl-sep"}),Zo=({width:e="100%",height:t})=>(0,$.jsx)("span",{className:"sl-skel","aria-hidden":!0,style:{width:e,height:t}}),tu=({label:e="Loading"})=>(0,$.jsxs)("span",{className:"sl-spin",role:"status","aria-label":e,children:[(0,$.jsx)("i",{}),(0,$.jsx)("i",{}),(0,$.jsx)("i",{})]}),nu=({label:e,...t})=>(0,$.jsx)("div",{...t,tabIndex:0,role:"group","aria-label":e,className:Ce("sl-scroll",t.className)}),Sr=e=>(0,$.jsx)("div",{...e,className:Ce("sl-prose",e.className)}),fS=(0,na.createContext)("ltr"),q2=()=>(0,na.use)(fS),au=({dir:e,children:t})=>(0,$.jsx)(fS,{value:e,children:(0,$.jsx)("div",{dir:e,children:t})});function lt({code:e,title:t}){let[n,a]=(0,na.useState)("");return(0,na.useEffect)(()=>{if(!n)return;let l=setTimeout(()=>a(""),2e3);return()=>clearTimeout(l)},[n]),(0,$.jsxs)("div",{className:"sl-code",children:[(0,$.jsxs)("header",{children:[(0,$.jsx)("span",{children:t}),(0,$.jsxs)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":n||"Copy",onClick:()=>{Promise.resolve().then(()=>navigator.clipboard.writeText(e)).then(()=>a("Copied"),()=>a("Select it to copy"))},children:[n==="Copied"?(0,$.jsx)(Xt,{size:16,className:"sl-draw"}):(0,$.jsx)(ks,{size:16}),(0,$.jsx)("span",{className:"sl-vh",role:"status",children:n})]})]}),(0,$.jsx)("pre",{tabIndex:0,"aria-label":t??"Code",children:e})]})}function G2({share:e}){let t=(0,na.useRef)(null),n=yn(0,a=>{t.current&&(t.current.style.clipPath=`inset(${100-Math.max(a,0)}% 0 0 0 round 7px)`)},260,26);return fe(()=>n.to(e*100),[e,n]),(0,$.jsx)("i",{ref:t})}function $o({title:e,data:t,format:n=String,height:a=140}){let[l,o]=(0,na.useState)(null),i=t.reduce((u,c)=>Math.max(u,c.value),0),r=l===null?null:t[l],s=t.length<=7?t:t.filter((u,c)=>c===0||c===t.length-1);return(0,$.jsxs)("figure",{className:"sl-chart",style:{"--ht":`${a}px`},children:[(0,$.jsxs)("figcaption",{children:[(0,$.jsx)("strong",{children:e}),(0,$.jsx)("span",{"aria-live":"polite",children:r?`${r.label}: ${n(r.value)}`:t.length?`Highest: ${n(i)}`:"No data"})]}),(0,$.jsx)("div",{"data-hot":!!r||void 0,onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||o(null)},onPointerLeave:u=>{let c=Array.from(u.currentTarget.children).indexOf(document.activeElement);o(c<0?null:c)},onKeyDown:u=>{let c={ArrowRight:1,ArrowLeft:-1}[u.key];if(c){u.preventDefault();let p=Array.from(u.currentTarget.children).indexOf(u.target),f=getComputedStyle(u.currentTarget).direction==="rtl"?-c:c;u.currentTarget.children[p+f]?.focus({preventScroll:!0})}},children:t.map((u,c)=>(0,$.jsx)("button",{type:"button",tabIndex:c===(r?l:0)?0:-1,"data-at":c===l||void 0,"aria-label":`${u.label}: ${n(u.value)}`,onPointerMove:p=>{p.pointerType!=="touch"&&(p.movementX||p.movementY)&&o(c)},onFocus:()=>o(c),onClick:()=>o(c),children:(0,$.jsx)(G2,{share:i?Math.max(0,u.value)/i:0})},c))}),(0,$.jsx)("footer",{"aria-hidden":!0,"data-ends":s!==t||void 0,children:s.map((u,c)=>(0,$.jsx)("span",{children:u.label},c))})]})}_();var Ca=L(ke(),1);var ae=L(Z(),1),Cr=({children:e})=>(0,ae.jsx)("div",{className:"sl-bubble",children:e}),Fa=({from:e,side:t="start",time:n,children:a})=>(0,ae.jsxs)("article",{className:"sl-msg","data-side":t,"aria-label":`${e}${n?`, ${n}`:""}`,children:[(0,ae.jsx)(Un,{name:e}),(0,ae.jsxs)("div",{children:[(0,ae.jsx)(Cr,{children:a}),n&&(0,ae.jsx)("small",{children:n})]})]}),lu=({children:e})=>(0,ae.jsx)("div",{className:"sl-marker",children:e});function xr({name:e,size:t,progress:n,onRemove:a}){n!==void 0&&(n=Math.max(0,Math.min(n,100)));let l=n!==void 0&&n<100;return(0,ae.jsxs)("div",{className:"sl-attach",children:[(0,ae.jsx)("b",{"aria-hidden":!0,children:(0,ae.jsx)(Xo,{})}),(0,ae.jsxs)("span",{title:e,children:[(0,ae.jsx)("span",{children:e}),(0,ae.jsx)("small",{children:l?`Uploading, ${n}%`:t})]}),a&&(0,ae.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":`Remove ${e}`,onClick:a,children:(0,ae.jsx)(sn,{size:16})}),l&&(0,ae.jsx)("i",{style:{transform:`scaleX(${n/100})`,width:"100%"}})]})}function ou({label:e,count:t,children:n}){let a=(0,Ca.useRef)(null),l=(0,Ca.useRef)(!0),o=(0,Ca.useRef)(t),[i,r]=(0,Ca.useState)(0),s=()=>{let u=a.current;u.scrollTop=u.scrollHeight,l.current=!0,o.current=t,r(0)};return(0,Ca.useEffect)(()=>{l.current?s():r(Math.max(0,t-o.current))},[t]),(0,ae.jsxs)("div",{className:"sl-chat",children:[(0,ae.jsx)("div",{ref:a,role:"log","aria-label":e,tabIndex:0,onScroll:u=>{let c=u.currentTarget;l.current=c.scrollHeight-c.scrollTop-c.clientHeight<40,l.current&&(o.current=t,r(0))},children:n}),i>0&&(0,ae.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:s,children:[(0,ae.jsx)(Kp,{size:16}),i," new"]})]})}function Wo({questions:e,value:t,defaultValue:n={},onValueChange:a,onDone:l}){let[o,i]=ue(t,n,a),[r,s]=(0,Ca.useState)(0),[u,c]=(0,Ca.useState)(),p=e[r],f=p&&(u??o[p.id]??p.options.find(v=>!v.disabled)?.value),m=v=>{c(void 0),s(v)};return(0,ae.jsx)("div",{className:"sl-quest",children:e.map((v,T)=>T===r?(0,ae.jsxs)("section",{"aria-label":`Question ${T+1} of ${e.length}`,children:[(0,ae.jsx)("strong",{children:v.ask}),(0,ae.jsx)(Tn,{fill:!0,label:v.ask,options:v.options,value:f,onValueChange:c}),(0,ae.jsx)("div",{children:(0,ae.jsx)("button",{type:"button",className:"sl-btn","data-tone":"act",disabled:!p?.options.some(N=>!N.disabled&&N.value===f),onClick:()=>{let N={...o,[v.id]:f};i(N);let h=e.findIndex(b=>!(b.id in N));m(h<0?e.length:h),h<0&&l?.(N)},children:T===e.length-1?"Finish":"Next"})})]},v.id):o[v.id]!==void 0?(0,ae.jsxs)("button",{type:"button","aria-label":`${v.ask} ${v.options.find(N=>N.value===o[v.id])?.label}. Change`,onClick:()=>m(T),children:[(0,ae.jsx)("span",{children:v.ask}),(0,ae.jsx)("b",{children:v.options.find(N=>N.value===o[v.id])?.label}),(0,ae.jsx)(Cn,{size:16})]},v.id):null)})}function xl({label:e,steps:t,total:n,format:a=l=>l>=1e3?`${(l/1e3).toFixed(1)} s`:`${l} ms`}){let l=Math.max(1,n??t.reduce((o,i)=>Math.max(o,i.start+i.ms),0));return(0,ae.jsx)("ol",{className:"sl-trace","aria-label":e,children:t.map(o=>(0,ae.jsx)(P2,{s:o,end:l,format:a},o.id))})}function P2({s:e,end:t,format:n}){let[a,l]=(0,Ca.useState)(!1),o={className:"sl-trace-row","data-tone":e.tone,style:{"--w":`${Math.max(e.ms/t*100,1)}%`,"--l":`${e.start/t*100}%`}},i=!!(e.steps||e.detail),r=(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("span",{children:[i&&(0,ae.jsx)(Cn,{size:14,className:"sl-turn"}),e.label,e.tone==="warn"&&" (failed)"]}),(0,ae.jsx)("i",{"aria-hidden":!0}),(0,ae.jsx)("span",{children:n(e.ms)})]});return(0,ae.jsxs)("li",{children:[i?(0,ae.jsx)("button",{type:"button",...o,"aria-expanded":a,onClick:()=>l(!a),children:r}):(0,ae.jsx)("div",{...o,children:r}),i&&(0,ae.jsxs)(xn,{open:a,children:[e.detail,e.steps&&(0,ae.jsx)(xl,{label:e.label,steps:e.steps,total:t,format:n})]})]})}_();var la=L(ke(),1);var $e=L(Z(),1),iu=[],mS=[],nh=new Set,pS=e=>{iu=e,nh.forEach(t=>t())},X2=0;function vd(e,t={}){pS([{id:++X2,text:e,at:Date.now(),...t},...iu].slice(0,100))}var j2=vd;function hS(e){return nh.add(e),()=>{nh.delete(e)}}function ah(e){e.undo?.(),pS(iu.map(t=>t.id===e.id?{...t,undo:void 0,text:e.text+" Undone."}:t))}function Y2({idle:e="Nothing new."}){let t=(0,la.useSyncExternalStore)(hS,()=>iu,()=>mS),[n,a]=(0,la.useState)(!1),l=(0,la.useId)(),o=t[0];return(0,$e.jsxs)("section",{className:!o&&e===null?"sl-vh":"sl-ledger","aria-label":"Activity",children:[(0,$e.jsxs)("div",{children:[o&&(o.tone?(0,$e.jsx)(hl,{size:16}):(0,$e.jsx)(Xt,{size:16,className:"sl-draw"},o.id)),(0,$e.jsx)("p",{role:"status","data-tone":o?.tone,children:(0,$e.jsx)("span",{className:o&&"sl-swap",children:o?.text??e},o?.id)}),o?.undo&&(0,$e.jsx)("button",{type:"button",onClick:()=>ah(o),children:"Undo"}),t.length>1&&(0,$e.jsx)("button",{type:"button","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:n?"Fold":`${t.length-1} earlier`})]}),(0,$e.jsx)(xn,{open:n&&t.length>1,id:l,children:(0,$e.jsx)("ol",{children:t.slice(1).map(i=>(0,$e.jsxs)("li",{children:[(0,$e.jsx)("time",{children:new Date(i.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}),(0,$e.jsx)("span",{"data-tone":i.tone,children:i.text}),i.undo&&(0,$e.jsx)("button",{type:"button",onClick:()=>ah(i),children:"Undo"})]},i.id))})})]})}function lh({position:e="bottom-right",duration:t=4500}={}){let n=(0,la.useSyncExternalStore)(hS,()=>iu,()=>mS),[a]=(0,la.useState)(()=>Date.now()),[l,o]=(0,la.useState)(a),[i,r]=(0,la.useState)([]),s=n.filter(c=>c.at>=a&&c.at+t>l&&!i.includes(c.id)).slice(0,3),u=s.at(-1)?.at;return(0,la.useEffect)(()=>{if(u===void 0)return;let c=setTimeout(()=>o(Math.max(Date.now(),u+t)),Math.max(0,u+t-Date.now()));return()=>clearTimeout(c)},[u,t]),s.length?(0,$e.jsx)("aside",{className:"sl-toaster","data-position":e,"aria-label":"Notifications","aria-live":"polite",children:s.map(c=>{let p=()=>r(f=>[c.id,...f.slice(0,99)]);return(0,$e.jsxs)("div",{className:"sl-toast","data-tone":c.tone,children:[c.tone?(0,$e.jsx)(hl,{}):(0,$e.jsx)(Xt,{className:"sl-draw"}),(0,$e.jsx)("span",{children:c.text}),c.undo&&(0,$e.jsx)("button",{type:"button",onClick:()=>{p(),ah(c)},children:"Undo"}),(0,$e.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:p,children:(0,$e.jsx)(sn,{size:16})})]},c.id)})}):null}_();var Me=L(ke(),1);var re=L(Z(),1),bS=(0,Me.createContext)(null);function Tl({children:e,submit:t,onSubmit:n,ready:a="Everything is in place",label:l,columns:o=2}){let[i,r]=(0,Me.useState)([]),[s,u]=(0,Me.useState)(!1),c=(0,Me.useRef)(null);fe(()=>{let M=null;for(let g of c.current?.querySelectorAll("[data-grid]")??[]){M=null;for(let S of[...g.children].filter(x=>x.classList.contains("sl-cell")))S.removeAttribute("data-alone"),S.hasAttribute("data-wide")?(M?.setAttribute("data-alone",""),M=null):M=M?null:S;M?.setAttribute("data-alone","")}});let p=(0,Me.useRef)(null),f=(0,Me.useCallback)(M=>r(g=>{let S=g.findIndex(B=>B.id===M.id);if(S<0)return[...g,M];let x=[...g];return x[S]=M,x}),[]),m=(0,Me.useCallback)(M=>r(g=>g.filter(S=>S.id!==M)),[]),v=(0,Me.useRef)(!1),T=(0,Me.useRef)(new Set);(0,Me.useEffect)(()=>{let M=()=>{v.current=!0},g=()=>{v.current=!1;for(let S of T.current)setTimeout(S);T.current.clear()};return addEventListener("pointerdown",M,!0),addEventListener("pointerup",g,!0),addEventListener("pointercancel",g,!0),()=>{removeEventListener("pointerdown",M,!0),removeEventListener("pointerup",g,!0),removeEventListener("pointercancel",g,!0)}},[]);let N=(0,Me.useCallback)(M=>{v.current?T.current.add(M):M()},[]),h=(0,Me.useMemo)(()=>({put:f,drop:m,tried:s,calm:N}),[f,m,s,N]),b=i.filter(M=>M.needed).sort((M,g)=>M.el&&g.el&&M.el.compareDocumentPosition(g.el)&2?1:-1),C=b.filter(M=>!M.done),y=!C.length,E=M=>{M.el?.scrollIntoView({block:"nearest",behavior:Ln()?"instant":"smooth"}),M.el?.querySelector("input:not([type=hidden]), select, textarea, button, [tabindex='0']")?.focus({preventScroll:!0})},R=M=>{M.preventDefault(),p.current?.click()},A=i.map(M=>M.id+M.done+M.bad).join();return(0,re.jsx)(bS,{value:h,children:(0,re.jsx)(gS,{value:A,children:(0,re.jsxs)("form",{ref:c,className:"sl-form","data-columns":o,noValidate:!0,"aria-label":l,onSubmit:R,children:[(0,re.jsx)(vS,{stamp:A,children:e}),(0,re.jsxs)("div",{className:"sl-form-end","data-whole":y,children:[(0,re.jsx)("div",{className:"sl-steps","aria-hidden":!0,"data-whole":y,children:b.map(M=>(0,re.jsx)("i",{"data-on":M.done},M.id))}),(0,re.jsxs)("div",{role:"status",children:[y?(0,re.jsx)("strong",{className:"sl-swap",children:a},"ok"):(0,re.jsxs)("span",{children:[C.length," left: "]},"no"),!y&&C.slice(0,3).map(M=>(0,re.jsx)("button",{type:"button",className:"sl-term",onClick:()=>E(M),children:M.label},M.id)),C.length>3&&(0,re.jsxs)("span",{children:["and ",C.length-3," more"]})]}),(0,re.jsx)(Q,{tone:"act",onClick:M=>{y||(M.preventDefault(),u(!0),E(C[0]))},onRun:async()=>{let M=await n();return u(!1),M},children:(0,re.jsx)("span",{ref:M=>{p.current=M?.closest("button")??null},children:t})})]})]})})})}var gS=(0,Me.createContext)(""),vS=({stamp:e,children:t})=>(0,re.jsxs)("div",{className:"sl-form-grid","data-grid":!0,children:[(0,re.jsx)(tt,{at:e,radius:20,reach:40,trace:"none"}),t]});function ru({title:e,hint:t,children:n}){let a=(0,Me.use)(gS),l=(0,Me.useId)();return(0,re.jsxs)("section",{className:"sl-form-part","aria-labelledby":l,children:[(0,re.jsxs)("header",{children:[(0,re.jsx)("h3",{id:l,children:e}),t&&(0,re.jsx)("p",{children:t})]}),(0,re.jsx)(vS,{stamp:a,children:n})]})}function vt({name:e,label:t,hint:n,value:a,check:l,optional:o,wide:i,group:r,children:s}){let u=(0,Me.use)(bS);if(!u)throw new Error("Slat: put <FormField> inside a <Form>.");let c=(0,Me.useRef)(null),[p,f]=(0,Me.useState)(!1),m=a==null||typeof a=="string"&&!a.trim()||Array.isArray(a)&&!a.length,v=m?o?void 0:"Still needed":l?.(a),T=!m&&!v,{put:N,drop:h,tried:b}=u,C=v&&(b||p&&!m)?v:void 0,y=!!C;fe(()=>{N({id:e,label:t,done:T||!!o&&m,bad:y,needed:!o||!m,el:c.current})},[e,t,T,y,o,m,N]),fe(()=>()=>h(e),[e,h]);let E=n;return(0,re.jsx)("div",{ref:c,className:Ce("sl-cell",C&&"sl-cell-bad"),"data-wide":i||void 0,"data-fuse":T&&!C,"data-done":T||void 0,onBlur:R=>{R.currentTarget.contains(R.relatedTarget)||u.calm(()=>f(!0))},children:r?(0,re.jsxs)("div",{className:"sl-field",children:[(0,re.jsxs)("span",{className:"sl-label","aria-hidden":!0,children:[t,o&&(0,re.jsx)("i",{children:"Optional"})]}),s,(C||E)&&(0,re.jsx)("div",{role:C?"alert":void 0,className:C?"sl-err":"sl-hint",children:C||E},C?1:0)]}):(0,re.jsx)(zt,{label:o?(0,re.jsxs)(re.Fragment,{children:[t,(0,re.jsx)("i",{children:"Optional"})]}):t,hint:E,error:C,children:s})})}function oh({items:e,onItemsChange:t,blank:n,children:a,add:l="Add another",name:o,min:i=0}){let r=(0,Me.useRef)([]),s=(0,Me.useRef)(0),u=(0,Me.useRef)(null);for(;r.current.length<e.length;)r.current.push(s.current++);return(0,re.jsxs)("div",{ref:u,className:"sl-repeat",children:[e.map((c,p)=>(0,re.jsx)(J2,{children:(0,re.jsxs)("div",{className:"sl-repeat-row",role:"group","aria-label":`${o} ${p+1}`,children:[(0,re.jsx)("div",{children:a(c,f=>t(e.map((m,v)=>v===p?f:m)),p)}),(0,re.jsx)(Q,{className:"sl-icon",tone:"quiet","aria-label":`Remove ${o.toLowerCase()} ${p+1}`,disabled:e.length<=i,icon:(0,re.jsx)(sn,{size:15}),onClick:()=>{r.current.splice(p,1),t(e.filter((f,m)=>m!==p)),u.current?.querySelector(".sl-repeat-add")?.focus()}})]})},r.current[p])),(0,re.jsx)(Q,{className:"sl-repeat-add",tone:"quiet",icon:(0,re.jsx)(Po,{size:16}),onClick:()=>{t([...e,n()]),setTimeout(()=>{let c=u.current?.querySelectorAll(".sl-repeat-row");c?.[c.length-1]?.querySelector("input")?.focus({preventScroll:!0})},50)},children:l})]})}function J2({children:e}){let[t,n]=(0,Me.useState)(!1);return(0,Me.useEffect)(()=>n(!0),[]),(0,re.jsx)(xn,{open:t,children:e})}_();var oa=L(ke(),1);var ut=L(Z(),1);function ei({children:e,label:t}){let n=!1,a=0,l=[],o=[];return oa.Children.forEach(e,i=>{if(typeof i=="string")for(let r of i.split(/\s+/).filter(Boolean))o.push(n?"1":"0"),l.push((0,ut.jsx)("span",{"data-fuse":n,children:r},a++));else if((0,oa.isValidElement)(i)){let r=i.props.value;n=Array.isArray(r)?r.length>0:r!==void 0&&r!=="",o.push(n?`1${r}`:"0"),l.push((0,ut.jsx)("span",{"data-fuse":n,className:"sl-blank-slot",children:i},a++))}}),(0,ut.jsxs)("div",{className:"sl-sentence",role:"group","aria-label":t,children:[(0,ut.jsx)(tt,{at:o.join(),radius:20,reach:46,trace:"none"}),l]})}function Qa({label:e,placeholder:t,value:n,onValueChange:a,options:l,children:o,say:i}){let[r,s]=(0,oa.useState)(!1),u=(0,oa.useRef)(null),c=(0,oa.useId)(),p=Array.isArray(n),f=N=>p?n.includes(N):n===N,m=p?n.length>0:!!n,v=(0,oa.useMemo)(()=>{if(!m)return t;if(i)return i(n);let N=(p?n:[n]).map(h=>l?.find(b=>b.value===h)?.label??h);return N.length>1?`${N.slice(0,-1).join(", ")} and ${N.at(-1)}`:N[0]},[n,m,p,l,t,i]),T=(0,ut.jsxs)(ut.Fragment,{children:[(0,ut.jsx)("span",{children:v}),(0,ut.jsx)(Wn,{size:18,className:"sl-flip"})]});return(0,ut.jsxs)(ut.Fragment,{children:[(0,ut.jsx)("button",{ref:u,type:"button",className:"sl-blank","data-full":m,"aria-haspopup":l?"listbox":"dialog","aria-expanded":r,"aria-controls":r?c:void 0,"aria-label":`${e}: ${m?"":"not chosen, "}${typeof v=="string"?v:""}`,onClick:()=>s(!r),children:T}),(0,ut.jsx)(rt,{open:r,onClose:()=>s(!1),anchor:u,copy:(0,ut.jsx)("span",{className:"sl-blank",children:T}),id:c,role:l?"listbox":"dialog",label:e,focus:!0,className:"sl-blank-panel",children:l?(0,ut.jsx)("div",{className:"sl-menu","aria-multiselectable":p||void 0,onKeyDown:N=>Xa(N,"[role=option]"),children:l.map(N=>(0,ut.jsxs)("button",{type:"button",role:"option","aria-selected":f(N.value),className:"sl-item-btn",onClick:()=>{p?a(f(N.value)?n.filter(h=>h!==N.value):[...n,N.value]):(a(N.value),s(!1),u.current?.focus({preventScroll:!0}))},children:[(0,ut.jsx)("span",{children:N.label}),N.hint&&(0,ut.jsx)("small",{children:N.hint}),(0,ut.jsx)("i",{children:f(N.value)&&(0,ut.jsx)(Xt,{size:16})})]},N.value))}):o})]})}_();var yS=L(ke(),1);var ia=L(Z(),1);function qn({padding:e="md",radius:t="md",raised:n,className:a,...l}){return(0,ia.jsx)("div",{...l,className:Ce("sl-surface",a),"data-padding":e,"data-radius":t,"data-raised":n})}function He({gap:e="sm",className:t,...n}){return(0,ia.jsx)("div",{...n,"data-gap":e,className:Ce("sl-stack",t)})}function ft({gap:e="sm",className:t,...n}){return(0,ia.jsx)("div",{...n,"data-gap":e,className:Ce("sl-inline",t)})}function ih({className:e,...t}){return(0,ia.jsx)("button",{type:"button",...t,className:Ce("sl-pressable",e)})}function rh({className:e,...t}){return(0,ia.jsx)("span",{...t,className:Ce("sl-vh",e)})}var Tr=xn;function su(e){let t=(0,yS.useId)(),n=e.selection==="multiple",[a,l]=ue(e.value,e.defaultValue??(n?[]:void 0),i=>{e.selection==="multiple"?Array.isArray(i)&&e.onValueChange?.(i):typeof i=="string"&&e.onValueChange?.(i)}),o=a===void 0?[]:Array.isArray(a)?a:[a];return(0,ia.jsxs)("fieldset",{className:Ce("sl-collection",e.className),disabled:e.disabled,"aria-label":e.label,children:[e.connected&&(0,ia.jsx)(tt,{one:!n,at:JSON.stringify([a,e.options.map(i=>i.value)])}),e.options.map(({value:i,label:r,disabled:s})=>(0,ia.jsxs)("label",{"data-fuse":o.includes(i),children:[(0,ia.jsx)("input",{className:"sl-vh",type:n?"checkbox":"radio",name:e.name??t,value:i,disabled:s,checked:o.includes(i),onChange:u=>l(n?u.target.checked?[...o,i]:o.filter(c=>c!==i):i)}),r]},i))]})}function Nr(e){return(0,ia.jsx)(su,{...e,connected:!0})}_();var ti=L(ke(),1);var he=L(Z(),1);function yd({left:e,right:t,position:n}){let a=Number.isFinite(n)?_e(n,0,100):50;return(0,he.jsxs)("div",{className:"sl-wipe",inert:!0,children:[(0,he.jsx)("div",{children:t}),(0,he.jsx)("div",{style:{clipPath:`inset(0 ${100-a}% 0 0)`},children:e})]})}function sh({label:e,before:t,after:n,beforeLabel:a="Before",afterLabel:l="After",value:o,defaultValue:i=50,onValueChange:r,disabled:s}){let[u,c]=ue(o,i,r),p=Number.isFinite(u)?_e(Math.round(u),0,100):50;return(0,he.jsxs)("figure",{className:"sl-proof",children:[(0,he.jsxs)("div",{className:"sl-proof-frame",children:[(0,he.jsx)(yd,{position:p,left:t,right:n}),(0,he.jsx)("div",{"aria-hidden":!0,className:"sl-divider",style:{left:p+"%"},children:(0,he.jsx)("b",{style:{transform:`translateX(${17-p*.34}px)`},children:"\u2039 \u203A"})}),(0,he.jsx)("input",{type:"range",dir:"ltr","aria-label":e,"aria-valuetext":`${a} ${p}%, ${l} ${100-p}%`,value:p,disabled:s,onChange:f=>c(f.target.valueAsNumber)})]}),(0,he.jsxs)("figcaption",{dir:"ltr",children:[(0,he.jsx)("bdi",{children:a}),(0,he.jsxs)("span",{children:[p,"% / ",100-p,"%"]}),(0,he.jsx)("bdi",{children:l})]})]})}function Sd(e){let[t,n]=(0,ti.useState)({saved:e,draft:e}),a=!Object.is(t.draft,t.saved);return{previous:t.previous,saved:t.saved,draft:t.draft,dirty:a,canUndo:!!t.previous&&!a,edit:l=>n(o=>({...o,draft:l})),discard:()=>n(l=>({...l,draft:l.saved})),commit:()=>n(l=>Object.is(l.draft,l.saved)?l:{saved:l.draft,draft:l.draft,previous:{value:l.saved}}),undo:()=>n(l=>l.previous&&Object.is(l.draft,l.saved)?{saved:l.previous.value,draft:l.previous.value}:l)}}function uh({label:e,initialValue:t,onCommit:n,disabled:a}){let l=(0,ti.useId)(),o=Sd(t),i=(0,ti.useRef)(null),r=()=>{!o.dirty||a||(o.commit(),n?.(o.draft),i.current?.focus())};return(0,he.jsxs)("div",{className:"sl-revision",children:[(0,he.jsx)("label",{htmlFor:l,children:e}),(0,he.jsx)(be,{id:l,ref:i,value:o.draft,disabled:a,"aria-describedby":l+"-state",onChange:s=>o.edit(s.target.value),onKeyDown:s=>{s.nativeEvent.isComposing||(s.key==="Enter"&&(s.preventDefault(),r()),s.key==="Escape"&&o.dirty&&(s.preventDefault(),s.stopPropagation(),o.discard()))}}),(0,he.jsxs)("div",{className:"sl-revision-foot",children:[(0,he.jsx)("span",{id:l+"-state",role:"status",children:o.dirty?(0,he.jsxs)(he.Fragment,{children:["Was ",(0,he.jsx)("del",{children:o.saved||"Empty"})]}):o.canUndo?"Applied":"Edit to compare"}),o.dirty?(0,he.jsxs)(he.Fragment,{children:[(0,he.jsx)(Q,{disabled:a,tone:"quiet",onClick:()=>{o.discard(),i.current?.focus()},children:"Discard"}),(0,he.jsx)(Q,{disabled:a,tone:"act",onClick:r,children:"Apply"})]}):o.canUndo&&(0,he.jsx)(Q,{tone:"quiet",disabled:a,onClick:()=>{o.undo(),n?.(o.previous.value),i.current?.focus()},children:"Undo"})]})]})}function SS(e){let t=e.reduce((n,a)=>n+a.amount,0);if(!Number.isSafeInteger(t)||e.some(n=>n.amount<0||!Number.isInteger(n.amount))||new Set(e.map(n=>n.id)).size!==e.length)throw new RangeError("Allocation needs unique IDs and non-negative integer shares with a safe total.");return t}function Cd(e,t,n){SS(e);let a=e.find(f=>f.id===t),l=e.filter(f=>f.id!==t&&!f.locked);if(!a||a.locked||!l.length||!Number.isFinite(n))return[...e];let o=l.reduce((f,m)=>f+m.amount,0),i=_e(Math.round(n),0,o+a.amount),r=o+a.amount-i,s=BigInt(o||l.length),u=l.map(f=>{let m=BigInt(r)*BigInt(o?f.amount:1);return{item:f,amount:Number(m/s),fraction:Number(m%s)}}).sort((f,m)=>m.fraction-f.fraction),c=r-u.reduce((f,m)=>f+m.amount,0),p=new Map(u.map((f,m)=>[f.item.id,f.amount+ +(m<c)]));return p.set(t,i),e.map(f=>p.has(f.id)?{...f,amount:p.get(f.id)}:f)}function ch({label:e,value:t,defaultValue:n=[],onValueChange:a,disabled:l}){let[o,i]=ue(t,n,a),r=(0,ti.useRef)(null),s=()=>{r.current=null},u=SS(o),c=o.filter(f=>!f.locked),p=c.reduce((f,m)=>f+m.amount,0);return(0,he.jsxs)("fieldset",{className:"sl-allocation",disabled:l,children:[(0,he.jsxs)("legend",{children:[e," \xB7 ",u]}),(0,he.jsx)("div",{className:"sl-allocation-bar","aria-hidden":!0,children:o.map((f,m)=>(0,he.jsx)("span",{style:{flex:f.amount,opacity:1-m%4*.22}},f.id))}),o.map(f=>(0,he.jsxs)("div",{children:[(0,he.jsxs)("label",{children:[(0,he.jsx)("span",{children:f.label}),(0,he.jsx)("input",{type:"range",min:0,max:f.locked?f.amount:p,value:f.amount,disabled:f.locked||c.length<2||!p,onPointerDown:()=>{r.current=o},onPointerUp:s,onPointerCancel:s,onLostPointerCapture:s,onBlur:s,onKeyDown:s,onChange:m=>i(Cd(r.current??o,f.id,m.target.valueAsNumber))})]}),(0,he.jsx)("span",{children:f.amount}),(0,he.jsx)(Q,{tone:"quiet","aria-label":"Lock "+f.label,"aria-pressed":!!f.locked,onClick:()=>{s(),i(o.map(m=>m.id===f.id?{...m,locked:!m.locked}:m))},children:f.locked?"Locked":"Lock"})]},f.id))]})}_();_();var Wt={Select:{module:"choice",description:"One of a few, all in view. Slide across it.",category:"Choose",keywords:"segmented control choose one of three options single choice switch between visible choices",primitives:["Fuse"],usage:"Use two to six short, visible choices. Switch to Picker when labels take too much space."},Picker:{module:"choice",description:"The classic select. The list stays joined to its field.",category:"Choose",keywords:"dropdown list choose one option collapsed select",primitives:["Joined"],usage:"Keep a single selection compact. Use Combobox when people need to filter the list."},"Multi Select":{module:"choice",description:"Any of a few. Press and sweep for several.",category:"Choose",keywords:"choose several options checkbox pills",primitives:["Fuse"],usage:"Show a few independent choices together. Use Multi Combobox for long lists."},Combobox:{module:"choice",description:"Type to narrow 10,000 names.",category:"Choose",keywords:"autocomplete typeahead search thousands of customers searchable dropdown",primitives:["Joined"],usage:"Let someone find one item by typing a name or identifier."},"Multi Combobox":{module:"choice",description:"Pick many from thousands, kept as tags.",category:"Choose",keywords:"autocomplete multiselect tags chips search many customers",primitives:["Joined","useGlide"],usage:"Use a searchable list when people need to collect several items and review their tags."},Checkbox:{module:"choice",description:"The tick draws itself. Mixed state too.",category:"Choose",keywords:"tick consent agree mixed boolean",primitives:[],usage:"Ask for consent or include an optional extra before submission."},"Radio Group":{module:"choice",description:"One of several, with explanations.",category:"Choose",keywords:"choose one of three options radio buttons single choice with explanations",primitives:["Fuse"],usage:"Show mutually exclusive choices with a hint explaining each trade-off."},Switch:{module:"choice",description:"The thumb slides over and draws a tick.",category:"Choose",keywords:"toggle setting enable disable boolean",primitives:[],usage:"Apply a binary setting immediately, such as enabling notifications."},Toggle:{module:"action",description:"A button that stays down.",category:"Choose",keywords:"",primitives:[],usage:"Keep one tool active until it is pressed again."},"Toggle Group":{module:"choice",description:"Several can be on.",category:"Choose",keywords:"segmented buttons multiple",primitives:["Fuse"],usage:"Group independent toolbar states, such as bold and italic."},"Native Select":{module:"choice",description:"The system picker in a matching field.",category:"Choose",keywords:"dropdown system options",primitives:[],usage:"Use the platform picker when familiar mobile behavior matters more than custom rows."},Form:{module:"form",description:"Answers take color and join. Mistakes stand apart.",category:"Fill in",keywords:"validation submit errors",primitives:["Fuse","Reveal"],usage:"Guide people through several validated answers with a shared submit action."},Sentence:{module:"sentence",description:"A form you read. Color runs through the words as you answer.",category:"Fill in",keywords:"collect information conversationally inline natural language form",primitives:["Fuse","Joined"],usage:"Collect a few values in the context of a readable request."},Field:{module:"text",description:"Name, field and note, wired up for screen readers.",category:"Fill in",keywords:"validation label hint error",primitives:[],usage:"Wrap a control to associate its label, help and validation message."},Input:{module:"text",description:"Clears itself and shows a hidden password.",category:"Fill in",keywords:"textbox password email",primitives:[],usage:"Collect a single line of text, email or password."},"Input Group":{module:"text",description:"An icon, unit or button inside the field.",category:"Fill in",keywords:"",primitives:[],usage:"Show a fixed unit or an adjacent action within a text control."},Textarea:{module:"text",description:"Grows with the text.",category:"Fill in",keywords:"multiline comment",primitives:[],usage:"Collect notes that may wrap onto several lines."},"Input OTP":{module:"text",description:"One-time codes, one real field.",category:"Fill in",keywords:"verification pin one time password code",primitives:[],usage:"Collect a short verification code while preserving paste and autofill."},Label:{module:"text",description:"A name for a control.",category:"Fill in",keywords:"",primitives:[],usage:"Associate standalone label text with an input by matching htmlFor and id."},Slider:{module:"number",description:"The value rises out of the thumb while you drag.",category:"Fill in",keywords:"range number drag",primitives:[],usage:"Adjust a bounded quantity visually. Enable typed input when precision matters."},Tape:{module:"number",description:"A dial you flick, for long ranges on touch screens.",category:"Fill in",keywords:"select a large number on mobile wheel dial",primitives:[],usage:"Navigate a wide numeric range with touch gestures."},"Date Picker":{module:"date",description:"Type a date, or open the calendar.",category:"Fill in",keywords:"calendar date input",primitives:["Fuse","Joined"],usage:"Offer typed date entry alongside a calendar."},"Time Input":{module:"date",description:"Type a time or choose hours and minutes.",category:"Fill in",keywords:"clock hours minutes",primitives:["Joined"],usage:"Capture a local time with optional business-hour limits."},"Date Range":{module:"date",description:"Two presses, and the days join.",category:"Fill in",keywords:"period interval days",primitives:["Fuse","Joined"],usage:"Choose two endpoints for a trip, project or reporting period."},Calendar:{module:"date",description:"Jump by month or year, then choose a day.",category:"Fill in",keywords:"",primitives:["Fuse"],usage:"Keep dates visible while planning around nearby days."},Button:{module:"action",description:"Runs async work and says how it went.",category:"Act",keywords:"",primitives:["useMorph"],usage:"Run a direct action and report progress or failure on the trigger."},"Button Group":{module:"action",description:"Related buttons, joined.",category:"Act",keywords:"",primitives:[],usage:"Place closely related actions together without implying persistent selection."},"Dropdown Menu":{module:"action",description:"A menu that grows out of its button.",category:"Act",keywords:"actions menu dropdown",primitives:["Joined"],usage:"Hide secondary actions behind a single named trigger."},Menubar:{module:"action",description:"A row of menus.",category:"Act",keywords:"",primitives:["Joined"],usage:"Organize several groups of desktop commands in a horizontal bar."},"Context Menu":{module:"action",description:"Right-click: the menu grows from that point.",category:"Act",keywords:"",primitives:[],usage:"Offer shortcuts on an object alongside a visible alternative."},"Alert Dialog":{module:"action",description:"Confirm a decision with a safe default and optional undo.",category:"Act",keywords:"confirm a dangerous action remove delete warning modal",primitives:["useMorph"],usage:"Ask before a destructive action and provide undo when possible."},Command:{module:"choice",description:"Filter actions, move with the arrow keys and run with Enter.",category:"Act",keywords:"command palette quick search shortcuts",primitives:[],usage:"Search available actions or destinations from one keyboard-friendly list."},Popover:{module:"fold",description:"More about something, joined to its words.",category:"Open",keywords:"edit without leaving the page contextual popup",primitives:["Joined"],usage:"Show a short contextual explanation or small editor next to its trigger."},Tooltip:{module:"fold",description:"A short note on hover, focus or touch.",category:"Open",keywords:"hint help hover",primitives:["Joined"],usage:"Explain a compact control without hiding essential instructions."},"Hover Card":{module:"fold",description:"A card about a person or thing. Press to open.",category:"Open",keywords:"",primitives:["Joined"],usage:"Reveal a short profile or preview without navigating away."},Accordion:{module:"fold",description:"Sections that open in place.",category:"Open",keywords:"faq expand collapse sections",primitives:["Reveal"],usage:"Group several expandable answers under scannable headings."},Collapsible:{module:"fold",description:"One section that opens in place.",category:"Open",keywords:"",primitives:["Reveal"],usage:"Keep optional details out of the initial reading path."},Dialog:{module:"stage",description:"Focus on a task. Drag the header to return.",category:"Open",keywords:"modal popup window task overlay",primitives:[],usage:"Pause the current task for a focused review. Place it inside Stage."},Sheet:{module:"stage",description:"Shares the room, so both sides stay usable.",category:"Open",keywords:"edit without leaving the page side panel inspector",primitives:[],usage:"Keep supporting information beside the main task in a Stage."},Drawer:{module:"stage",description:"Shares the room from below.",category:"Open",keywords:"bottom sheet mobile overlay",primitives:[],usage:"Open a secondary task from the bottom of a Stage."},Tabs:{module:"panels",description:"The open tab and its panel are one shape.",category:"Move around",keywords:"switch sections navigation",primitives:[],usage:"Switch between peer panels without leaving the current context."},"Navigation Menu":{module:"panels",description:"Links for a site, with groups.",category:"Move around",keywords:"",primitives:["Fuse","Joined"],usage:"Group destinations in a site header."},Breadcrumb:{module:"panels",description:"Where you are and the way back.",category:"Move around",keywords:"path hierarchy",primitives:[],usage:"Show the path from a nested page back to its parents."},Pagination:{module:"panels",description:"The current page says how many there are.",category:"Move around",keywords:"",primitives:[],usage:"Split a large result set into individually addressable pages."},Sidebar:{module:"stage",description:"Folds to icons.",category:"Move around",keywords:"navigation rail",primitives:["Fuse"],usage:"Keep application destinations available beside the current workspace."},Carousel:{module:"panels",description:"Native scrolling with Previous and Next.",category:"Move around",keywords:"slides gallery",primitives:[],usage:"Browse a horizontal sequence of related cards."},Resizable:{module:"stage",description:"Drag the bar, or use arrow keys.",category:"Move around",keywords:"split panes divider",primitives:[],usage:"Let people divide the available space between two working panes."},"Scroll Area":{module:"show",description:"Native scrolling, thin bar.",category:"Move around",keywords:"overflow scrollbars",primitives:[],usage:"Constrain long content while retaining native scrolling."},"Data Table":{module:"table",description:"Rows open in place. Neighbors join when picked.",category:"See data",keywords:"grid sortable virtualized rows bulk selection",primitives:[],usage:"Use virtual rows for large datasets, selection or expandable details."},Table:{module:"table",description:"For small, plain tables.",category:"See data",keywords:"",primitives:[],usage:"Use semantic headers and cells for a small static dataset."},Chart:{module:"show",description:"The caption reads the bar you point at.",category:"See data",keywords:"bar graph visualization",primitives:[],usage:"Compare a short sequence of measurements with readable labels."},Trace:{module:"chat",description:"What ran, when and for how long.",category:"See data",keywords:"ai tool calls timeline",primitives:["Reveal"],usage:"Explain the duration and order of steps in a job or tool call."},Progress:{module:"number",description:"How far, or just that it is moving.",category:"See data",keywords:"loading percentage status",primitives:[],usage:"Show completion when a task has a measurable total. Omit value for an unknown duration."},"Message Scroller":{module:"chat",description:"Stays at the newest unless you scroll up.",category:"Talk",keywords:"chat thread history",primitives:[],usage:"Follow new messages while preserving the position of someone reading older ones."},Message:{module:"chat",description:"Who, what and when.",category:"Talk",keywords:"",primitives:[],usage:"Show an attributed contribution with its time and sender."},Bubble:{module:"chat",description:"One message body.",category:"Talk",keywords:"",primitives:[],usage:"Group a short passage within a conversation."},Marker:{module:"chat",description:"A quiet line in a conversation.",category:"Talk",keywords:"",primitives:[],usage:"Separate dates, participants or other changes in a transcript."},Attachment:{module:"chat",description:"A file, its progress, and Remove.",category:"Talk",keywords:"",primitives:[],usage:"Show the name and progress of an uploaded file."},Questionnaire:{module:"chat",description:"Answers fold into lines you can change.",category:"Talk",keywords:"collect information conversationally wizard survey chat",primitives:[],usage:"Collect answers one question at a time and let people revisit earlier choices."},Toast:{module:"report",description:"A temporary message in one of six screen positions.",category:"Talk",keywords:"notification temporary feedback snackbar undo",primitives:[],usage:"Acknowledge a completed action without interrupting the task. Keep critical errors visible inline."},Card:{module:"show",description:"A surface with a title.",category:"Build with",keywords:"",primitives:[],usage:"Give one subject a title and a contained surface."},Item:{module:"show",description:"A row with something on each side.",category:"Build with",keywords:"",primitives:[],usage:"Pair a primary label with metadata and an optional action."},Alert:{module:"show",description:"A plain statement on a soft tint.",category:"Build with",keywords:"notification banner warning error",primitives:[],usage:"Keep a warning or important update visible near the affected content."},Badge:{module:"show",description:"A short state, in words.",category:"Build with",keywords:"tag status pill",primitives:[],usage:"Summarize a status in a few words. Include text even when using color."},Avatar:{module:"show",description:"A photo, or initials.",category:"Build with",keywords:"",primitives:[],usage:"Identify a person with a photo and a fallback based on their name."},Typography:{module:"show",description:"Headings and text that belong together.",category:"Build with",keywords:"",primitives:[],usage:"Apply a consistent hierarchy to a block of prose."},"Code Block":{module:"show",description:"Code with Copy.",category:"Build with",keywords:"copy snippet syntax",primitives:[],usage:"Provide a command or source example with a copy action."},Empty:{module:"show",description:"What to do when there is nothing.",category:"Build with",keywords:"",primitives:[],usage:"Explain an empty result and offer a useful next step."},Kbd:{module:"show",description:"A key.",category:"Build with",keywords:"",primitives:[],usage:"Show a shortcut next to the action it activates."},Spinner:{module:"show",description:"Three slats pulse in sequence while work continues.",category:"Build with",keywords:"loading busy waiting",primitives:[],usage:"Indicate short waits without a known completion percentage."},Skeleton:{module:"show",description:"Holds the space while loading.",category:"Build with",keywords:"loading placeholder shimmer",primitives:[],usage:"Reserve the expected shape of content while it loads."},Separator:{module:"show",description:"A line.",category:"Build with",keywords:"",primitives:[],usage:"Separate unrelated groups without introducing another heading."},"Aspect Ratio":{module:"show",description:"Keeps a shape while the width changes.",category:"Build with",keywords:"",primitives:[],usage:"Reserve stable proportions for media across screen sizes."},Direction:{module:"show",description:"Right-to-left layouts.",category:"Build with",keywords:"rtl language",primitives:[],usage:"Set text flow for localized content in a subtree."},"Proof Compare":{module:"review",description:"Slide across two versions of the same work.",category:"Review",keywords:"wipe image overlay compare before after designs revisions proof",primitives:["Wipe"],usage:"Compare two aligned visual layers. Drag the divider or use the arrow keys. Describe both versions in their captions."},"Revision Field":{module:"review",description:"Edit a saved value with a visible checkpoint.",category:"Review",keywords:"draft edit undo revert apply discard inline revision",primitives:["useCheckpoint"],usage:"Review a proposed change alongside its previous value. Apply to establish a checkpoint or discard the draft."},Allocation:{module:"review",description:"Lock a share and redistribute the rest.",category:"Review",keywords:"budget split rebalance fixed total distribute resources quantities",primitives:["rebalance"],usage:"Divide a fixed number of units among several recipients. Lock the quantities that must stay unchanged."}};var en=Object.keys(Wt),xa=e=>e.toLowerCase().replaceAll(" ","-"),Nl=e=>"#components/"+xa(e),fo=e=>e.replaceAll(" ",""),Er=e=>e.toLowerCase().replace(/[\s_-]/g,""),dh=[...new Set(en.map(e=>Wt[e].category))].map(e=>[e,en.filter(t=>Wt[t].category===e)]),K2=en.map(e=>{let{keywords:t,description:n,usage:a,category:l,primitives:o}=Wt[e];return{n:e,title:Er(e),aliases:Er(t),body:Er([n,a,l,...o].join(" "))}});function CS(e,t=en){let n=new Set(t),a=Er(e);if(!a)return dh.map(([i,r])=>[i,r.filter(s=>n.has(s))]).filter(([,i])=>i.length);let l=e.toLowerCase().split(/[^a-z0-9]+/).filter(i=>i&&!["a","an","the","of","to","for","i","want","with","and","in"].includes(i)),o=K2.filter(({n:i})=>n.has(i)).map(({n:i,title:r,aliases:s,body:u})=>{let c=r===a?100:r.startsWith(a)?90:r.includes(a)?80:s.includes(a)?70:u.includes(a)?60:l.length&&l.every(p=>r.includes(p)||s.includes(p)||u.includes(p))?40:0;return{n:i,score:c}}).filter(i=>i.score).sort((i,r)=>r.score-i.score);return o.length?[["Results",o.map(i=>i.n)]]:[]}var Ta=oe;function fh(e){let t=Ta.examples[e].split("= {}")[0];return Object.fromEntries([...t.matchAll(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g)].map(([,n,a])=>[n,JSON.parse(a)]))}function xd(e,t={}){let n=fo(e);return Ta.examples[n].replace(/(export function \w+\()([^]*?)(\) \{)/,(l,o,i,r)=>o+i.replace(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g,(s,u)=>Object.hasOwn(t,u)?u+" = "+JSON.stringify(t[u]):s)+r)}_();var uu=(()=>{let e=7;return()=>(e=e*16807%2147483647)/2147483647})(),mh=e=>e[Math.floor(uu()*e.length)],F2=["North","Harbour","Olive","Paper","Stone","Linden","Copper","Maple","River","Salt","Field","Glass","Cedar","Union","Marble","Hazel","Signal","Quarry","Tidal","Ember"],Q2=["Studio","Press","Gallery","Books","Theatre","Cafe","Records","School","Museum","Market"],mo=Array.from({length:1e4},(e,t)=>({value:`c${t}`,label:`${F2[t%20]} ${Q2[Math.floor(t/20)%10]} ${Math.floor(t/200)+1}`,hint:mh(["Tirana","Durres","Vlore","Shkoder","Korce"])})),Td=Array.from({length:1e4},(e,t)=>{let n=10+Math.floor(uu()*490);return{id:`P-${1e4+t}`,customer:mo[Math.floor(uu()*400)].label,item:mh(["Poster 500 by 700","Programme, 24 pages","Postcard set","Book jacket","Menu, folded","Exhibition label"]),copies:n,total:Math.round(n*(1.4+uu()*5)),status:mh(["Queued","Printing","Shipped"]),due:new Date(Date.UTC(2027,0,4+Math.floor(uu()*80))).toISOString().slice(0,10)}}),Nd=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((e,t)=>({label:e,value:[320,410,385,520,610,240,90][t]}));var mu={};Od(mu,{Accordion:()=>$2,AccordionControlled:()=>Z2,Alert:()=>W2,AlertDialog:()=>eT,Allocation:()=>fu,AspectRatio:()=>tT,Attachment:()=>nT,Avatar:()=>aT,Badge:()=>lT,Breadcrumb:()=>oT,Bubble:()=>iT,Button:()=>rT,ButtonGroup:()=>sT,Calendar:()=>cT,CalendarControlled:()=>uT,Card:()=>dT,Carousel:()=>fT,Chart:()=>mT,Checkbox:()=>hT,CheckboxControlled:()=>pT,Checkpoint:()=>aE,Cluster:()=>KN,ClusterControlled:()=>IN,CodeBlock:()=>bT,Collapsible:()=>vT,CollapsibleControlled:()=>gT,Collection:()=>JN,CollectionControlled:()=>YN,Combobox:()=>ST,ComboboxControlled:()=>yT,Command:()=>CT,ContextMenu:()=>xT,DataTable:()=>TT,DatePicker:()=>MT,DatePickerControlled:()=>wT,DateRange:()=>VN,DateRangeControlled:()=>HN,Dialog:()=>RT,Direction:()=>kT,Drawer:()=>AT,DropdownMenu:()=>OT,Empty:()=>DT,Field:()=>zT,Form:()=>AN,Fuse:()=>$N,Glide:()=>tE,HoverCard:()=>BT,Inline:()=>jN,Input:()=>VT,InputControlled:()=>HT,InputGroup:()=>LT,InputGroupControlled:()=>_T,InputOTP:()=>qT,InputOTPControlled:()=>UT,Item:()=>GT,Joined:()=>WN,Kbd:()=>PT,Label:()=>XT,Marker:()=>jT,Menubar:()=>YT,Message:()=>JT,MessageScroller:()=>IT,Morph:()=>eE,MultiCombobox:()=>BN,MultiComboboxControlled:()=>zN,MultiSelect:()=>DN,MultiSelectControlled:()=>ON,NativeSelect:()=>FT,NativeSelectControlled:()=>KT,NavigationMenu:()=>QT,Pagination:()=>$T,PaginationControlled:()=>ZT,Picker:()=>LN,PickerControlled:()=>_N,Popover:()=>WT,Pressable:()=>FN,Progress:()=>eN,ProofCompare:()=>cu,Questionnaire:()=>tN,RadioGroup:()=>aN,RadioGroupControlled:()=>nN,Rebalance:()=>lE,Resizable:()=>lN,Reveal:()=>QN,RevisionField:()=>du,ScrollArea:()=>oN,Select:()=>rN,SelectControlled:()=>iN,Sentence:()=>UN,Separator:()=>sN,Sheet:()=>uN,Sidebar:()=>cN,Skeleton:()=>dN,Slider:()=>mN,SliderControlled:()=>fN,Spinner:()=>pN,Stack:()=>XN,Surface:()=>PN,Switch:()=>bN,SwitchControlled:()=>hN,Table:()=>gN,Tabs:()=>yN,TabsControlled:()=>vN,Tape:()=>GN,TapeControlled:()=>qN,Textarea:()=>CN,TextareaControlled:()=>SN,TimeInput:()=>ET,TimeInputControlled:()=>NT,Toast:()=>xN,Toggle:()=>NN,ToggleControlled:()=>TN,ToggleGroup:()=>wN,ToggleGroupControlled:()=>EN,Tooltip:()=>MN,Trace:()=>RN,Typography:()=>kN,VisuallyHidden:()=>ZN,Wipe:()=>nE});_();var W=L(ke(),1);var w=L(Z(),1);function Z2({multiple:e=!1}={}){let[t,n]=(0,W.useState)(["a"]);return(0,w.jsx)(rr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,value:t,onValueChange:n})}function $2({multiple:e=!1}={}){return(0,w.jsx)(rr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,defaultValue:["a"]})}function W2({title:e="Press 2 is offline"}={}){return(0,w.jsx)(co,{title:e,tone:"warn",children:"Ready for review"})}function eT({question:e="Remove this proof?"}={}){let[t,n]=(0,W.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Us,{label:"Remove proof",question:e,confirm:"Remove",onConfirm:()=>n(!0),onUndo:()=>n(!1)}),(0,w.jsx)("p",{role:"status",children:t?"Removed":"1 proof"})]})}function tT({text:e="Ready for review"}={}){return(0,w.jsx)(Ws,{ratio:16/9,children:e})}function nT({name:e="cover.png",progress:t=62}={}){return(0,w.jsx)(xr,{name:e,progress:t})}function aT({text:e="Mara Hoti"}={}){return(0,w.jsx)(Un,{name:e})}function lT({text:e="Shipped",warning:t=!1}={}){return(0,w.jsx)(cn,{tone:t?"warn":"good",children:e})}function oT({text:e="Orders"}={}){return(0,w.jsx)(Qs,{items:[{label:e,href:"#orders"},{label:"P-10004"}]})}function iT({text:e="The red looks heavy."}={}){return(0,w.jsx)(Cr,{children:e})}function rT({text:e="Save",disabled:t=!1,quiet:n=!1}={}){return(0,w.jsx)(Q,{disabled:t,tone:n?"quiet":"act",onRun:async()=>"Saved",children:e})}function sT({label:e="Align"}={}){return(0,w.jsxs)(Ls,{label:e,children:[(0,w.jsx)(Q,{children:"Left"}),(0,w.jsx)(Q,{children:"Right"})]})}function uT({mondayFirst:e=!0}={}){let[t,n]=(0,W.useState)("2027-01-14");return(0,w.jsx)(Ko,{weekStart:e?1:0,value:t,onValueChange:n})}function cT({mondayFirst:e=!0}={}){return(0,w.jsx)(Ko,{weekStart:e?1:0,defaultValue:"2027-01-14"})}function dT({title:e="Cotton rag"}={}){return(0,w.jsx)(Qo,{title:e,children:"Ready for review"})}function fT({text:e="Cotton"}={}){return(0,w.jsx)(Ks,{label:"Papers",itemWidth:180,children:[e,"Kraft","Card"].map(t=>(0,w.jsx)(Qo,{title:t},t))})}function mT({text:e="Prints"}={}){return(0,w.jsx)($o,{title:e,data:[{label:"Mon",value:300},{label:"Tue",value:480}]})}function pT({disabled:e=!1}={}){let[t,n]=(0,W.useState)(!0);return(0,w.jsx)(Nn,{hint:"A PDF by email",disabled:e,checked:t,onChange:a=>n(a.target.checked),children:"Send a proof"})}function hT({disabled:e=!1}={}){return(0,w.jsx)(Nn,{hint:"A PDF by email",disabled:e,defaultChecked:!0,children:"Send a proof"})}function bT({text:e="npm run check"}={}){return(0,w.jsx)(lt,{title:"Terminal",code:e})}function gT({label:e="Shipping notes"}={}){let[t,n]=(0,W.useState)(!1);return(0,w.jsx)(ir,{label:e,open:t,onOpenChange:n,children:"Leave at reception"})}function vT({label:e="Shipping notes"}={}){return(0,w.jsx)(ir,{label:e,defaultOpen:!1,children:"Leave at reception"})}function yT({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)("Kraft");return(0,w.jsx)(io,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function ST({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,w.jsx)(io,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function CT({label:e="Actions"}={}){let[t,n]=(0,W.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ro,{label:e,items:a}),(0,w.jsx)("p",{role:"status",children:t})]})}function xT({label:e="Actions"}={}){let[t,n]=(0,W.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Gs,{label:e,items:a,children:(0,w.jsx)("div",{tabIndex:0,children:"Right-click this proof"})}),(0,w.jsx)("p",{role:"status",children:t})]})}function TT({selectable:e=!0,detail:t=!1}={}){return(0,w.jsx)(Ia,{label:"Orders",selectable:e,detail:t?n=>(0,w.jsxs)("p",{children:["Proof for ",n.id]}):void 0,height:220,minWidth:220,rows:[{id:"P01"},{id:"P02"}],columns:[{key:"id",header:"Order",cell:n=>n.id}],rowKey:n=>n.id})}function NT({label:e="Pickup time"}={}){let[t,n]=(0,W.useState)("14:30");return(0,w.jsx)(Fo,{label:e,value:t,onValueChange:n})}function ET({label:e="Pickup time"}={}){return(0,w.jsx)(Fo,{label:e,defaultValue:"14:30"})}function wT({label:e="Due"}={}){let[t,n]=(0,W.useState)("2027-01-14");return(0,w.jsx)(vr,{label:e,value:t,onValueChange:n})}function MT({label:e="Due"}={}){return(0,w.jsx)(vr,{label:e,defaultValue:"2027-01-14"})}function RT({title:e="Review proof"}={}){let[t,n]=(0,W.useState)(!1);return(0,w.jsx)("div",{style:{height:320},children:(0,w.jsxs)(so,{title:"Orders",children:[(0,w.jsx)(Q,{onClick:()=>n(!0),children:"Review"}),(0,w.jsx)(br,{title:e,open:t,onOpenChange:n,children:(0,w.jsx)(Q,{onClick:()=>n(!1),children:"Done"})})]})})}function kT({rtl:e=!0}={}){return(0,w.jsx)(au,{dir:e?"rtl":"ltr",children:(0,w.jsx)("p",{children:"\u0645\u0631\u062D\u0628\u0627 Slat"})})}function AT({title:e="Review proof"}={}){let[t,n]=(0,W.useState)(!1);return(0,w.jsx)("div",{style:{height:320},children:(0,w.jsxs)(so,{title:"Orders",children:[(0,w.jsx)(Q,{onClick:()=>n(!0),children:"Review"}),(0,w.jsx)(js,{title:e,open:t,onOpenChange:n,children:(0,w.jsx)(Q,{onClick:()=>n(!1),children:"Done"})})]})})}function OT({label:e="Actions"}={}){let[t,n]=(0,W.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(bl,{label:e,items:a}),(0,w.jsx)("p",{role:"status",children:t})]})}function DT({title:e="No proofs yet"}={}){return(0,w.jsx)(Sa,{title:e,children:"Ready for review"})}function zT({label:e="Name"}={}){return(0,w.jsx)(zt,{label:e,hint:"As on the label",children:(0,w.jsx)(be,{maxLength:30})})}function BT({label:e="Mara Hoti"}={}){return(0,w.jsx)(Hs,{label:e,children:(0,w.jsx)(aa,{title:"Mara Hoti",hint:"Press room"})})}function HT({disabled:e=!1}={}){let[t,n]=(0,W.useState)("Mara");return(0,w.jsx)(be,{"aria-label":"Name",disabled:e,value:t,onChange:a=>n(a.target.value)})}function VT({disabled:e=!1}={}){return(0,w.jsx)(be,{"aria-label":"Name",disabled:e,defaultValue:"Mara"})}function _T({disabled:e=!1}={}){let[t,n]=(0,W.useState)("340");return(0,w.jsx)(ur,{"aria-label":"Price",after:"EUR",disabled:e,value:t,onChange:a=>n(a.target.value)})}function LT({disabled:e=!1}={}){return(0,w.jsx)(ur,{"aria-label":"Price",after:"EUR",disabled:e,defaultValue:"340"})}function UT({disabled:e=!1}={}){let[t,n]=(0,W.useState)("402");return(0,w.jsx)(cr,{"aria-label":"Code",disabled:e,value:t,onValueChange:n})}function qT({disabled:e=!1}={}){return(0,w.jsx)(cr,{"aria-label":"Code",disabled:e,defaultValue:"402"})}function GT({title:e="Press Room"}={}){return(0,w.jsx)(aa,{title:e,hint:"4 jobs",before:(0,w.jsx)(Un,{name:"Press Room"})})}function PT({text:e="K"}={}){return(0,w.jsx)(yr,{children:e})}function XT({text:e="Copies"}={}){let t=(0,W.useId)();return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ps,{htmlFor:t,children:e}),(0,w.jsx)(be,{id:t})]})}function jT({text:e="Mara joined"}={}){return(0,w.jsx)(lu,{children:e})}function YT({label:e="Actions"}={}){let[t,n]=(0,W.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(qs,{label:e,menus:[{label:e,items:a}]}),(0,w.jsx)("p",{role:"status",children:t})]})}function JT({from:e="Mara Hoti"}={}){return(0,w.jsx)(Fa,{from:e,time:"14:02",children:"Hi"})}function IT({text:e="Hello"}={}){return(0,w.jsx)("div",{style:{height:160},children:(0,w.jsx)(ou,{label:"Chat",count:1,children:(0,w.jsx)(Fa,{from:"Mara",children:e})})})}function KT({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)("Medium");return(0,w.jsx)(pr,{"aria-label":e,disabled:t,options:n,value:a,onChange:o=>l(o.target.value)})}function FT({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,w.jsx)(pr,{"aria-label":e,disabled:t,options:n,defaultValue:"Medium"})}function QT({text:e="Home"}={}){return(0,w.jsx)(Fs,{label:"Site",items:[{label:e,href:"#home"},{label:"Install",href:"#install"}]})}function ZT({pages:e=9}={}){let[t,n]=(0,W.useState)(1);return(0,w.jsx)(gr,{pages:e,page:t,onPageChange:n})}function $T({pages:e=9}={}){return(0,w.jsx)(gr,{pages:e,defaultPage:1})}function WT({label:e="300 gsm"}={}){return(0,w.jsx)(jo,{before:"Paper is ",label:e,children:(0,w.jsx)("p",{children:"About as thick as a postcard."})})}function eN({label:e="Blue plate",value:t=64,indeterminate:n=!1}={}){return(0,w.jsx)(ta,{label:e,value:n?void 0:t})}function tN({text:e="Format?"}={}){let[t,n]=(0,W.useState)("");return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Wo,{questions:[{id:"a",ask:e,options:["Book","Poster"].map(a=>({label:a,value:a}))}],onDone:a=>n(a.a??"")}),(0,w.jsx)("p",{role:"status",children:t})]})}function nN({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)("Medium");return(0,w.jsx)(Yo,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function aN({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,w.jsx)(Yo,{label:e,disabled:t,options:n,defaultValue:"Medium"})}function lN({text:e="Files"}={}){return(0,w.jsx)("div",{style:{height:180},children:(0,w.jsx)(Js,{label:"Panes",start:e,end:"Preview"})})}function oN({text:e="Pass"}={}){return(0,w.jsx)(nu,{label:"Notes",style:{height:120},children:Array.from({length:12},(t,n)=>(0,w.jsxs)("p",{children:[e," ",n+1]},n))})}function iN({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(r=>({value:r,label:r})),[o,i]=(0,W.useState)("Medium");return(0,w.jsx)(Tn,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function rN({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(o=>({value:o,label:o}));return(0,w.jsx)(Tn,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:"Medium"})}function sN({text:e="Below"}={}){return(0,w.jsxs)("div",{children:["Above",(0,w.jsx)(eu,{}),e]})}function uN({title:e="Review proof"}={}){let[t,n]=(0,W.useState)(!1);return(0,w.jsx)("div",{style:{height:320},children:(0,w.jsxs)(so,{title:"Orders",children:[(0,w.jsx)(Q,{onClick:()=>n(!0),children:"Review"}),(0,w.jsx)(Xs,{title:e,open:t,onOpenChange:n,children:(0,w.jsx)(Q,{onClick:()=>n(!1),children:"Done"})})]})})}function cN({text:e="Home"}={}){return(0,w.jsx)("div",{style:{height:260},children:(0,w.jsx)(Ys,{label:"Main",groups:[{items:[{label:e,href:"#home"}]}]})})}function dN({width:e="60%"}={}){return(0,w.jsx)(Zo,{width:e})}function fN({disabled:e=!1,typed:t=!1}={}){let[n,a]=(0,W.useState)(150);return(0,w.jsx)(ya,{label:"Copies",max:500,step:10,disabled:e,typed:t,value:n,onValueChange:a})}function mN({disabled:e=!1,typed:t=!1}={}){return(0,w.jsx)(ya,{label:"Copies",max:500,step:10,disabled:e,typed:t,defaultValue:150})}function pN({label:e="Loading"}={}){return(0,w.jsx)(tu,{label:e})}function hN({disabled:e=!1}={}){let[t,n]=(0,W.useState)(!1);return(0,w.jsx)($t,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,checked:t,onCheckedChange:n})}function bN({disabled:e=!1}={}){return(0,w.jsx)($t,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,defaultChecked:!1})}function gN({text:e="Cotton"}={}){return(0,w.jsxs)(Io,{"aria-label":"Papers",children:[(0,w.jsx)("thead",{children:(0,w.jsx)("tr",{children:(0,w.jsx)("th",{children:"Paper"})})}),(0,w.jsx)("tbody",{children:(0,w.jsx)("tr",{children:(0,w.jsx)("td",{children:e})})})]})}function vN({label:e="Order"}={}){let[t,n]=(0,W.useState)("p");return(0,w.jsx)(Jo,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],value:t,onValueChange:n})}function yN({label:e="Order"}={}){return(0,w.jsx)(Jo,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],defaultValue:"p"})}function SN({disabled:e=!1}={}){let[t,n]=(0,W.useState)("Leave at reception");return(0,w.jsx)(vl,{"aria-label":"Notes",disabled:e,value:t,onChange:a=>n(a.target.value)})}function CN({disabled:e=!1}={}){return(0,w.jsx)(vl,{"aria-label":"Notes",disabled:e,defaultValue:"Leave at reception"})}function xN({text:e="Proof archived"}={}){return(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Q,{onClick:()=>vd(e),children:"Notify"})})}function TN({disabled:e=!1}={}){let[t,n]=(0,W.useState)(!0);return(0,w.jsx)(lo,{disabled:e,pressed:t,onPressedChange:n,children:"Show grid"})}function NN({disabled:e=!1}={}){return(0,w.jsx)(lo,{disabled:e,defaultPressed:!0,children:"Show grid"})}function EN({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,W.useState)(["Cotton","Kraft"]);return(0,w.jsx)(fr,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function wN({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,w.jsx)(fr,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function MN({text:e="Grams per square metre"}={}){return(0,w.jsx)(Bs,{text:e,children:"300 gsm"})}function RN({text:e="Preflight"}={}){return(0,w.jsx)(xl,{label:"Job",steps:[{id:"a",label:e,start:0,ms:200,detail:"Completed"}]})}function kN({text:e="Title"}={}){return(0,w.jsxs)(Sr,{children:[(0,w.jsx)("h3",{children:e}),(0,w.jsx)("p",{children:"Text"})]})}function AN({submit:e="Sign up"}={}){let[t,n]=(0,W.useState)("");return(0,w.jsx)(Tl,{label:"Signup",submit:e,onSubmit:()=>"Saved",children:(0,w.jsx)(vt,{name:"mail",label:"Email",value:t,check:a=>a.includes("@")?void 0:"Add an @",children:(0,w.jsx)(be,{value:t,onChange:a=>n(a.target.value)})})})}function ON({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,W.useState)(["Cotton","Kraft"]);return(0,w.jsx)(va,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function DN({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,w.jsx)(va,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function zN({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)(["Cotton","Kraft"]);return(0,w.jsx)(mr,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function BN({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,w.jsx)(mr,{label:e,disabled:t,options:n,defaultValue:["Cotton","Kraft"]})}function HN({fold:e=!1}={}){let[t,n]=(0,W.useState)({from:"2027-01-14",to:"2027-01-19"});return(0,w.jsx)(Cl,{label:"Dates",fold:e,value:t,onValueChange:n})}function VN({fold:e=!1}={}){return(0,w.jsx)(Cl,{label:"Dates",fold:e,defaultValue:{from:"2027-01-14",to:"2027-01-19"}})}function _N({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,W.useState)("Kraft");return(0,w.jsx)(yl,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function LN({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,w.jsx)(yl,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function UN({label:e="Order"}={}){let[t,n]=(0,W.useState)();return(0,w.jsxs)(ei,{label:e,children:["Print on",(0,w.jsx)(Qa,{label:"Paper",placeholder:"which paper",value:t,onValueChange:n,options:["Kraft","Cotton"].map(a=>({label:a,value:a}))})]})}function qN({disabled:e=!1}={}){let[t,n]=(0,W.useState)(40);return(0,w.jsx)(hr,{label:"Copies",max:120,disabled:e,value:t,onValueChange:n})}function GN({disabled:e=!1}={}){return(0,w.jsx)(hr,{label:"Copies",max:120,disabled:e,defaultValue:40})}function PN({raised:e=!0}={}){return(0,w.jsx)(qn,{raised:e,children:"A sheet of cotton paper"})}function XN({text:e="Studio proof"}={}){return(0,w.jsxs)(He,{gap:"md",children:[(0,w.jsx)("strong",{children:e}),(0,w.jsx)("span",{children:"Second pass"})]})}function jN({text:e="Studio proof"}={}){return(0,w.jsxs)(ft,{children:[(0,w.jsx)("strong",{children:e}),(0,w.jsx)(cn,{children:"New"})]})}function YN({disabled:e=!1}={}){let[t,n]=(0,W.useState)("Solo");return(0,w.jsx)(su,{label:"Plan",disabled:e,value:t,onValueChange:n,options:["Solo","Team","Studio"].map(a=>({label:a,value:a}))})}function JN({disabled:e=!1}={}){return(0,w.jsx)(su,{label:"Plan",disabled:e,defaultValue:"Solo",options:["Solo","Team","Studio"].map(t=>({label:t,value:t}))})}function IN({disabled:e=!1}={}){let[t,n]=(0,W.useState)(["Cyan","Gold"]);return(0,w.jsx)(Nr,{label:"Inks",selection:"multiple",disabled:e,value:t,onValueChange:n,options:["Cyan","Gold","Black"].map(a=>({label:a,value:a}))})}function KN({disabled:e=!1}={}){return(0,w.jsx)(Nr,{label:"Inks",selection:"multiple",disabled:e,defaultValue:["Cyan","Gold"],options:["Cyan","Gold","Black"].map(t=>({label:t,value:t}))})}function FN({disabled:e=!1}={}){let[t,n]=(0,W.useState)(0);return(0,w.jsxs)(ih,{disabled:e,onClick:()=>n(t+1),children:["Prints \xB7 ",t]})}function QN({text:e="Delivery on Friday"}={}){let[t,n]=(0,W.useState)(!1);return(0,w.jsxs)("div",{children:[(0,w.jsx)(Q,{"aria-expanded":t,onClick:()=>n(!t),children:"Details"}),(0,w.jsx)(Tr,{open:t,children:e})]})}function ZN({text:e="Add another proof"}={}){let[t,n]=(0,W.useState)(0);return(0,w.jsxs)(Q,{onClick:()=>n(t+1),children:["+ ",t,(0,w.jsx)(rh,{children:e})]})}function $N({one:e=!1}={}){let[t,n]=(0,W.useState)(0);return(0,w.jsxs)("div",{style:{display:"flex",position:"relative",gap:6},children:[(0,w.jsx)(tt,{one:e,at:t}),["A","B","C"].map((a,l)=>(0,w.jsx)("button",{type:"button",style:{position:"relative",padding:16},"data-fuse":e?l===t:l<=t,"aria-pressed":e?l===t:l<=t,onClick:()=>n(l),children:a},a))]})}function WN({label:e="Paper"}={}){let t=(0,W.useRef)(null),[n,a]=(0,W.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Q,{ref:t,"aria-expanded":n,onClick:()=>a(!n),children:e}),(0,w.jsx)(rt,{role:"dialog",label:e,anchor:t,copy:e,focus:!0,open:n,onClose:()=>a(!1),children:(0,w.jsx)(Q,{onClick:()=>a(!1),children:"Use cotton"})})]})}function eE({text:e="Print another copy"}={}){let[t,n]=(0,W.useState)(!1),a=sr(t);return(0,w.jsx)(Q,{ref:a,onClick:()=>n(!t),children:t?e:"Print"})}function tE({text:e="Reverse"}={}){let[t,n]=(0,W.useState)(!1),a=_s(t);return(0,w.jsxs)(He,{children:[(0,w.jsx)("div",{ref:a,style:{display:"flex",gap:12},children:(t?["C","B","A"]:["A","B","C"]).map(l=>(0,w.jsx)("span",{"data-key":l,children:l},l))}),(0,w.jsx)(Q,{onClick:()=>n(!t),children:e})]})}function cu({disabled:e=!1,position:t=50}={}){let n=(a,l)=>(0,w.jsxs)("div",{style:{background:a,color:l,padding:"8%",fontSize:32,fontWeight:800,letterSpacing:"-.06em",lineHeight:1.1},children:["Studio",(0,w.jsx)("br",{}),"Edition 03",(0,w.jsx)("span",{style:{display:"block",height:28,background:l,borderRadius:50,marginTop:16}})]});return(0,w.jsx)(sh,{label:"Compare poster inks",defaultValue:t,beforeLabel:"Graphite",afterLabel:"Cobalt",before:n("#eeeae2","#24231e"),after:n("#244bea","#fff"),disabled:e},t)}function du({disabled:e=!1,title:t="Midnight in June"}={}){return(0,w.jsx)(uh,{label:"Edition title",initialValue:t,disabled:e},t)}function fu({disabled:e=!1,lockBooks:t=!1}={}){return(0,w.jsx)(ch,{label:"Print run",defaultValue:[{id:"a",label:"Posters",amount:50},{id:"b",label:"Cards",amount:30},{id:"c",label:"Books",amount:20,locked:t}],disabled:e},String(t))}function nE({position:e=40}={}){return(0,w.jsx)(yd,{left:(0,w.jsx)("div",{style:{height:96,background:"var(--sl-act)"}}),right:(0,w.jsx)("div",{style:{height:96,background:"var(--sl-body)"}}),position:e})}function aE({label:e="Title"}={}){let t=Sd("Untitled");return(0,w.jsxs)(He,{children:[(0,w.jsx)(be,{"aria-label":e,value:t.draft,onChange:n=>t.edit(n.target.value)}),(0,w.jsxs)(ft,{children:[(0,w.jsx)(Q,{disabled:!t.dirty,onClick:t.commit,children:"Apply"}),(0,w.jsx)(Q,{disabled:!t.dirty,onClick:t.discard,children:"Discard"}),(0,w.jsx)(Q,{disabled:!t.canUndo,onClick:t.undo,children:"Undo"})]}),(0,w.jsxs)("output",{children:["Saved \xB7 ",t.saved]})]})}function lE({amount:e=40}={}){let t=Cd([{id:"a",label:"A",amount:50},{id:"b",label:"B",amount:30},{id:"c",label:"C",amount:20}],"a",e);return(0,w.jsx)(He,{children:t.map(n=>(0,w.jsx)(ta,{label:n.label,value:n.amount},n.id))})}_();var Bt=L(ke(),1);_();var sa=L(ke(),1);var K=L(Z(),1),Ed={Wipe:"Reveal a percentage of one visual over another without changing their size.",rebalance:"Move whole units between shares while preserving the total and locked values.",useCheckpoint:"Stage a change, discard it or undo the last commit.",Surface:"Group content on a padded sheet with optional elevation.",Stack:"Arrange children vertically with a spacing token.",Inline:"Align children horizontally and wrap on narrow screens.",Collection:"Choose one or many rich labels with native form inputs.",Cluster:"Connect selected neighbors in a collection.",Pressable:"Apply press feedback to a native button.",Reveal:"Expand content in place and make collapsed content inert.",VisuallyHidden:"Keep a text alternative available to assistive technology.",Fuse:"Draw a shared outline behind marked siblings in a positioned container.",Joined:"Attach a top-layer panel to its trigger and restore focus on close.",useMorph:"Animate width when a label changes.",useGlide:"Animate direct children with stable data-key attributes as they move."},oE=e=>"#primitives/"+xa(e),iE={"Proof Compare":"Use arrow keys for fine changes and Home or End for a full version. Give each layer a descriptive label. The visual layers are inert.",Allocation:"Adjust shares with arrow keys. Use Space on a lock button to exclude that share. At least two unlocked shares are needed.","Revision Field":"Press Enter to apply or Escape to discard. Undo restores the previous value. The status line reports changes.",Wipe:"Only place decorative content in the inert layers. Provide equivalent text outside the overlay.","Table|Chart":"Provide a short name for the data. Use table headers or a text summary so comparison does not depend on color or pointer position.","Sidebar|Breadcrumb|Pagination":"Use descriptive destination names. Mark the current page and keep navigation in a predictable Tab order.","Native Select":"Preserve native keyboard and mobile picker behavior. Give the control a visible label.","Carousel|Scroll Area|Message Scroller":"Name the scrollable region. Make sure keyboard users can reach content outside the initial viewport.","Sentence|Questionnaire":"Give each choice a name that makes sense on its own. Use Tab to reach previous answers and Enter or Space to revise them.","Code Block|Attachment":"Give actions a specific name, such as Copy or Remove, and announce the result without moving focus.","Message|Bubble|Marker|Trace":"Keep the reading order chronological. Include a sender or step name in text. Tab to a disclosure and press Enter to expand it.","Badge|Item|Avatar|Card|Empty":"Keep the name or state in text. Avoid repeating an avatar label when the person's name is already visible beside it.",Tooltip:"Keep the trigger reachable with Tab and the information available on focus. Escape should dismiss the note.","Aspect Ratio|Direction|Separator|Typography|Kbd":"Use semantic child elements. Preserve the reading direction and check that content still fits at twice the text size.","Select|Radio Group|Collection":"Tab into the radio group, then use arrow keys to move the selection. Give the group a name.","Multi Select|Toggle Group|Checkbox|Switch|Cluster":"Tab between controls. Space changes the checked state. Keep the label stable.","Combobox|Multi Combobox|Command":"Type to filter, use \u2191 and \u2193 to highlight a result and Enter to choose it. Name the input independently of its placeholder.","Dialog|Sheet|Drawer":"Open from a named trigger. Press Escape to dismiss and check where focus returns.","Dropdown Menu|Menubar|Picker|Navigation Menu":"Open the trigger with the keyboard. Use arrow keys within the menu and Escape to dismiss.","Context Menu":"Focus the target and press Shift + F10. Provide a visible action for touch users.","Slider|Tape|Resizable":"Use arrow keys for precise adjustments. Include the unit in the accessible label.",Tabs:"Arrow keys move between tabs. Keep tab labels distinct and short.","Form|Field|Input|Textarea|Input OTP|Input Group|Label|Time Input|Date Picker":"Use Tab to follow the field order. Associate a visible label and describe validation errors in words.","Button|Toggle|Button Group|Alert Dialog|Collapsible|Accordion|Pressable|Popover|Hover Card|Reveal":"Tab to the trigger and activate with Enter or Space. Keep the focus ring visible.","Calendar|Date Range":"Provide a date format and make unavailable dates clear. Test selecting dates using only the keyboard.","Data Table":"Use Enter on a row with detail. Give sortable columns descriptive headers.","Progress|Spinner|Skeleton|Toast|Alert":"Give asynchronous updates a short status message. Avoid announcing every progress tick."};function rE(e){return Object.entries(iE).find(([t])=>t.split("|").includes(e))?.[1]??"Keep reading order consistent with the layout. Use descriptive text, avoid relying on color alone and verify any interactive children with Tab and Shift + Tab."}function ph({name:e,values:t={},controlled:n=!1}){let a=xd(e+(n?"Controlled":""),t),l=[...a.matchAll(/from "@\/components\/slat\/(\w+)"/g)].map(i=>i[1]),o=e in Wt?[xa(e),...l.filter(i=>i!==Wt[e].module)]:l;return(0,K.jsxs)("div",{className:"usage",children:[(0,K.jsx)(lt,{title:"Install",code:"npx shadcn add "+o.map(i=>"@slat/"+i).join(" ")}),(0,K.jsx)(lt,{title:"React \xB7 TypeScript",code:a}),e==="Toast"&&(0,K.jsxs)("p",{children:["Mount one ",(0,K.jsx)("code",{children:"<Toaster />"})," from the report module in your root layout."]})]})}function sE({children:e,active:t}){let n=(0,sa.useRef)(null),[a,l]=(0,sa.useState)(-1),[o,i]=(0,sa.useState)([]);return(0,sa.useLayoutEffect)(()=>{if(!t)return;let r=n.current,s=[],u=m=>{let v=m.target;l(s.findLastIndex(T=>v instanceof Node&&T.contains(v)))},c=()=>{let m=getComputedStyle(r),v=["--sl-r-field","--sl-r-card","--sl-r-pill","--sl-h","--sl-pad","--sl-size","--sl-small","--sl-space-1","--sl-space-2","--sl-space-3","--sl-space-4"],T=N=>{let h=v.filter(b=>m.getPropertyValue(b).trim()===N);return h.length?N+" ("+h.join(", ")+")":N};s=Array.from(r.querySelectorAll("*[class], button, input, [tabindex], [data-fuse], select, textarea, a")).filter(N=>N.getClientRects().length&&!N.closest('[aria-hidden="true"],[inert]')).slice(0,24),i(s.map(N=>{let h=getComputedStyle(N),b=N.getBoundingClientRect();return[N.getAttribute("class")?.split(" ")[0]||N.localName,Math.round(b.width)+" \xD7 "+Math.round(b.height),"r "+T(h.borderTopLeftRadius),"pad "+h.padding,"gap "+T(h.gap),N.tabIndex>=0&&!N.matches(":disabled")?"Focusable":"",N.dataset.fuse==="true"?"joined":""].filter(Boolean).join(" \xB7 ")}))},p=new ResizeObserver(c),f=new MutationObserver(c);return f.observe(r,{subtree:!0,attributes:!0,attributeFilter:["data-fuse","class","tabindex","disabled","aria-expanded"],childList:!0}),f.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","data-density","style"]}),r.addEventListener("pointerover",u),r.addEventListener("focusin",u),p.observe(r),r.firstElementChild&&p.observe(r.firstElementChild),c(),()=>{r.removeEventListener("pointerover",u),r.removeEventListener("focusin",u),p.disconnect(),f.disconnect()}},[t]),(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("div",{className:t?"demo dissect":"demo",ref:n,children:e}),t&&(0,K.jsxs)("div",{className:"measure",children:[(0,K.jsx)("b",{children:"Geometry \xB7 matching token values"}),a>=0&&(0,K.jsx)("div",{className:"reading",children:o[a]}),o.map((r,s)=>(0,K.jsx)("div",{children:r},s))]})]})}function xS(e){return e==="useMorph"?"Morph":e==="useGlide"?"Glide":e==="useCheckpoint"?"Checkpoint":e==="rebalance"?"Rebalance":e}function TS({name:e}){let t=mu[xS(e)];return(0,K.jsx)(t,{})}function hh({name:e}){let n=Object.hasOwn(Wt,e)?Wt[e]:void 0,a=n?fo(e):xS(e),[l,o]=(0,sa.useState)(!1),i=a+(l?"Controlled":""),r=mu[i],[s,u]=(0,sa.useState)(()=>fh(a)),[c,p]=(0,sa.useState)("Usage"),[f,m]=(0,sa.useState)(0),[v,T]=(0,sa.useState)(!1),N=e==="Toast"?[Ta.api.report,Ta.api.Toaster].join(`

`):e==="Reveal"?Ta.api.Fold:Ta.api[fo(e)],h=Object.keys(Ta.patterns).filter(y=>new RegExp("<"+fo(e)+"\\b").test(Ta.patterns[y])),b=n?en.filter(y=>Wt[y].category===n.category&&y!==e).sort((y,E)=>+(Wt[E].module===n.module)-+(Wt[y].module===n.module)).slice(0,4):en.filter(y=>Wt[y].primitives.includes(e)),C=(0,K.jsx)("div",{className:"specimen",children:(0,K.jsx)(r,{...s},i+f)});return(0,K.jsxs)("div",{className:"page handbook",children:[(0,K.jsxs)("a",{className:"crumb",href:n?"#components":"#primitives",children:["\u2190 ",n?"Components / "+n.category:"Primitives"]}),(0,K.jsx)("h1",{children:e}),(0,K.jsx)("p",{className:"soft",children:n?.usage??Ed[e]}),(0,K.jsxs)("section",{className:"bench",children:[(0,K.jsx)("div",{className:"stage-preview",children:(0,K.jsx)(sE,{active:v,children:C})}),(0,K.jsxs)("div",{className:"knobs",children:[(0,K.jsxs)(ft,{children:[(0,K.jsx)("strong",{children:"Properties"}),(0,K.jsx)(Q,{tone:"quiet",onClick:()=>{u(fh(a)),m(f+1),o(!1),T(c==="Anatomy")},children:"Reset"})]}),Object.hasOwn(mu,a+"Controlled")&&(0,K.jsx)($t,{label:"Controlled",checked:l,onCheckedChange:o,on:"Controlled",off:"Uncontrolled"}),Object.entries(s).map(([y,E])=>typeof E=="boolean"?(0,K.jsx)($t,{label:y,checked:E,onCheckedChange:R=>u({...s,[y]:R}),off:y,on:y},y):(0,K.jsx)(zt,{label:y,children:(0,K.jsx)(be,{type:typeof E=="number"?"number":"text",value:E,onChange:R=>u({...s,[y]:typeof E=="number"?_e(Math.round(Number(R.target.value)),y==="pages"?1:0,100):R.target.value})})},y)),(0,K.jsx)($t,{label:"Inspect geometry",checked:v,onCheckedChange:T,on:"Inspect geometry",off:"Inspect geometry"})]})]}),(0,K.jsx)(Tn,{label:"Documentation",value:c,onValueChange:y=>{p(y),T(y==="Anatomy")},options:["Usage","API","Anatomy","Accessibility"].map(y=>({label:y,value:y}))}),c==="Usage"?(0,K.jsx)(ph,{name:n?e:a,values:s,controlled:l}):c==="API"?(0,K.jsx)(lt,{title:"TypeScript declarations",code:N}):c==="Accessibility"?(0,K.jsx)(qn,{children:(0,K.jsx)("p",{children:rE(e)})}):(0,K.jsx)(qn,{children:(0,K.jsxs)(He,{children:[(0,K.jsx)("strong",{children:"Live anatomy"}),(0,K.jsx)("p",{children:"Point at a layer or focus a control to highlight its measurements. Dashed edges mark controls. Dimensions are in CSS pixels."}),(0,K.jsx)(ft,{children:n?.primitives.map(y=>(0,K.jsxs)("a",{className:"chip",href:oE(y),children:[y," \u2197"]},y))}),(0,K.jsxs)("p",{children:["Inspect computed colors and spacing in ",(0,K.jsx)("a",{href:"#foundations",children:"Foundations"}),"."]})]})}),h.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("h2",{children:"In practice"}),(0,K.jsx)(ft,{children:h.map(y=>{let E=y.replace(/([a-z])([A-Z])/g,"$1 $2");return(0,K.jsxs)("a",{className:"chip",href:"#patterns/"+xa(E),children:[E," \u2197"]},y)})})]}),b.length>0&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("h2",{children:n?"Related components":"Used by"}),(0,K.jsx)(ft,{children:b.map(y=>(0,K.jsxs)("a",{className:"chip",href:Nl(y),children:[y," \u2197"]},y))})]})]})}var se=L(Z(),1),{Button:uE}=ra,cE=new Set(["Form","Sentence"]),dE=new Set(["Select","Checkbox","Switch","Toggle","Toggle Group","Button","Button Group","Dropdown Menu","Menubar","Alert Dialog","Popover","Tooltip","Hover Card","Navigation Menu","Breadcrumb","Pagination","Message","Bubble","Marker","Toast","Badge","Avatar","Typography","Empty","Kbd","Spinner","Direction","Input OTP"]),fE=(0,Bt.memo)(function({n:t,examples:n,saved:a,toggle:l}){let[o,i]=(0,Bt.useState)();return(0,se.jsxs)("section",{className:Ce("tile",cE.has(t)&&"full"),"aria-label":t,children:[(0,se.jsxs)("header",{children:[(0,se.jsxs)("div",{children:[(0,se.jsx)("h3",{children:(0,se.jsxs)("a",{href:Nl(t),children:[t," ",(0,se.jsx)("span",{"aria-hidden":"true",children:"\u2197"})]})}),(0,se.jsx)("p",{children:Wt[t].description})]}),(0,se.jsxs)("div",{className:"tools",children:[(0,se.jsx)(Ja,{label:a?`Unsave ${t}`:`Save ${t}`,"aria-pressed":a,tone:"quiet",onClick:()=>l(t),icon:(0,se.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 20 20","aria-hidden":"true",children:(0,se.jsx)("path",{d:"M5 17V4Q5 2.5 6.5 2.5H13.5Q15 2.5 15 4V17L10 13.5Z",fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"})})}),(0,se.jsx)(lo,{pressed:o??!1,onPressedChange:i,"aria-label":`Code for ${t}`,children:"Code"})]})]}),(0,se.jsxs)("div",{className:"sample",children:[(0,se.jsx)("div",{className:"demo",children:(0,se.jsx)("div",{className:dE.has(t)?"":"f",children:n[t]()})}),(0,se.jsx)(xn,{open:o??!1,children:o!==void 0&&(0,se.jsx)(ph,{name:t})})]})]})});function NS({examples:e,Mark:t}){let[n,a]=(0,Bt.useState)(()=>history.state?.slatQuery??""),[l,o]=(0,Bt.useState)(dh[0][0]),[i,r]=(0,Bt.useState)(()=>{try{let h=JSON.parse(localStorage.getItem("slat-saved")??"[]");return Array.isArray(h)?en.filter(b=>h.includes(b)):[]}catch{return[]}}),[s,u]=(0,Bt.useState)(()=>history.state?.slatSaved??!1);(0,Bt.useEffect)(()=>{history.replaceState({...history.state,slatQuery:n,slatSaved:s},"")},[n,s]);let c=(0,Bt.useCallback)(h=>r(b=>b.includes(h)?b.filter(C=>C!==h):[...b,h]),[]);(0,Bt.useEffect)(()=>{try{localStorage.setItem("slat-saved",JSON.stringify(i))}catch{}},[i]);let p=Er(n),f=CS(n,s?i:en),m=f.reduce((h,[,b])=>h+b.length,0);Is("k",()=>{if(!document.querySelector(".sl-panel:not([inert]),.sl-join")){let h=document.querySelector("#find");h?.focus(),h?.select()}});let v=(0,Bt.useRef)(null),T=f.some(([h])=>h===l)?l:f[0]?.[0];(0,Bt.useEffect)(()=>{let h=v.current.closest("main"),b=v.current.querySelectorAll(".kind"),C=()=>{let y=h.getBoundingClientRect().top+Math.min(180,h.clientHeight*.3),E=b[0];for(let R of b){if(R.getBoundingClientRect().top>y)break;E=R}h.scrollTop>0&&h.scrollTop+h.clientHeight>=h.scrollHeight-1&&(E=b[b.length-1]),E&&o(E.dataset.kind)};return C(),h.addEventListener("scroll",C),()=>{h.removeEventListener("scroll",C)}},[p,s,i]),(0,Bt.useLayoutEffect)(()=>{v.current?.closest("main")?.scrollTo(0,0)},[p,s]);let N=h=>{v.current?.querySelector(`[data-kind="${h}"]`)?.scrollIntoView({behavior:Ln()?"auto":"smooth"})};return(0,se.jsxs)("div",{className:"lib",children:[(0,se.jsxs)("nav",{className:"rail","aria-label":"Kinds of component",children:[(0,se.jsx)(be,{id:"find","aria-label":"Find a component",placeholder:"Name or task\u2026",before:(0,se.jsx)(ar,{size:16}),value:n,onKeyDown:h=>{h.key==="Escape"&&a(""),h.key==="Enter"&&p&&!h.nativeEvent.isComposing&&f[0]?.[1][0]&&(location.hash=Nl(f[0][1][0]))},onChange:h=>a(h.target.value)}),(0,se.jsxs)("div",{className:"railset",children:[(0,se.jsx)(tt,{one:!0,at:T+String(f.length)}),f.map(([h,b])=>(0,se.jsxs)("button",{type:"button","data-fuse":h===T,"aria-current":h===T||void 0,onClick:()=>N(h),children:[h,(0,se.jsx)("small",{children:b.length})]},h))]})]}),(0,se.jsxs)("div",{className:"shelf",ref:v,children:[(0,se.jsxs)("div",{className:"library-title",children:[(0,se.jsx)("h1",{children:"Components"}),(0,se.jsx)(Tn,{label:"Collection",soft:!0,value:s?"saved":"all",onValueChange:h=>u(h==="saved"),options:[{value:"all",label:"All",hint:String(en.length)},{value:"saved",label:"Saved",hint:String(i.length)}]})]}),(0,se.jsx)("p",{className:"lead",role:"status",children:p||s?`${m} ${m===1?"component":"components"}`:"Open a component name for props, anatomy and usage."}),!p&&!s&&(0,se.jsx)("div",{className:"suggestions",children:["Choose one","Autocomplete","Modal","Loading","Notification"].map(h=>(0,se.jsx)("button",{onClick:()=>a(h),children:h},h))}),f.map(([h,b])=>(0,se.jsxs)("section",{"data-kind":h,className:"kind",children:[(0,se.jsxs)("h2",{children:[(0,se.jsx)(t,{size:22}),h]}),(0,se.jsx)("div",{className:"tiles",children:b.map(C=>(0,se.jsx)(fE,{examples:e,n:C,saved:i.includes(C),toggle:c},C))})]},h)),!m&&(0,se.jsxs)(Sa,{title:p?"No matching components":"No saved components yet",children:[(0,se.jsx)("p",{children:p?"Try a shorter word.":"Use the bookmark on any example to save it here."}),(0,se.jsx)(uE,{onClick:()=>{a(""),u(!1)},children:"Show all components"})]})]})]})}_();var ES=L(ke(),1);var F=L(Z(),1);function mE(){return(0,F.jsx)("svg",{viewBox:"0 0 490 320",className:"studio-art","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"round",strokeLinejoin:"round",children:(0,F.jsxs)("g",{transform:"translate(4 1)",children:[(0,F.jsx)("path",{d:"M90 287q27-7 88-3m42-4q33-6 92 1m-252 14q17-3 43-2",strokeWidth:"2.5"}),(0,F.jsx)("path",{d:"M161 181q-5 32-37 48l-29 32m119-78q-11 44 23 81",strokeWidth:"13"}),(0,F.jsx)("path",{fill:"currentColor",d:"M90 242q6 5 20 11l-9 18 26-3q22 0 23 13l-71 1q-4-7 11-40zm128 15 25-9 4 12q31-12 40 12l-58 7z"}),(0,F.jsxs)("g",{transform:"rotate(-11 173 148)",children:[(0,F.jsx)("path",{fill:"currentColor",d:"M83 66q44-6 141-1l19 143q-95-3-158 2z"}),(0,F.jsx)("path",{fill:"var(--sl-sheet)",d:"M98 54h142l16 144-151 2z"}),(0,F.jsx)("path",{fill:"var(--sl-sheet)",d:"M110 41q61 4 113-1l31 32q-3 64 6 112-79 6-143 0 2-69-7-143z"}),(0,F.jsx)("path",{d:"m222 42 1 32 30-2"}),(0,F.jsx)("path",{d:"M139 66h33m-32 13h17",strokeWidth:"6"}),(0,F.jsxs)("g",{fill:"currentColor",stroke:"none",children:[(0,F.jsx)("ellipse",{cx:"180",cy:"111",rx:"5",ry:"11"}),(0,F.jsx)("ellipse",{cx:"211",cy:"111",rx:"5",ry:"11"})]}),(0,F.jsx)("path",{d:"M175 133q17 27 40 1m-66-7-6 6m17-6-6 6m77-7-6 6",strokeWidth:"3"})]}),(0,F.jsx)("path",{d:"M103 106Q72 77 46 117q-21 28 5 59",strokeWidth:"10"}),(0,F.jsx)("path",{fill:"var(--sl-sheet)",d:"M55 163c-17-1-28 17-26 30 1 10 10 5 13-5-1 19 8 26 14 7 6 21 15 5 12-9 16 12 16-6 1-14z"}),(0,F.jsx)("path",{d:"M259 142q50-6 67 24",strokeWidth:"11"}),(0,F.jsxs)("g",{transform:"rotate(30 345 150)",children:[(0,F.jsx)("path",{fill:"var(--sl-act)",d:"M326 26q18-10 40 0l-1 196h-40z"}),(0,F.jsx)("path",{d:"M337 54v161m17-156v158",strokeWidth:"2.5"}),(0,F.jsx)("path",{fill:"var(--sl-sheet)",d:"M325 222l21 48 19-48-10-5-8 5-11-5z"}),(0,F.jsx)("path",{fill:"currentColor",d:"M338 252h15l-7 17z"}),(0,F.jsx)("path",{fill:"var(--sl-sheet)",d:"M326 46q24-5 40 1V26q-21-9-40 0z"}),(0,F.jsx)("path",{fill:"currentColor",d:"M326 25V14q2-12 21-11 16 1 19 10v13q-16-6-40-1z"})]}),(0,F.jsx)("path",{fill:"var(--sl-sheet)",d:"M308 146q-2-13 13-12l15 2q13 5 10 12 18 11 6 18 9 10-4 13 2 11-14 8l-15-6q-12-4-15-18z"}),(0,F.jsx)("path",{d:"m329 143 17 5m-18 8 22 9m-25 1 22 12",strokeWidth:"3"}),(0,F.jsx)("path",{stroke:"var(--sl-act)",strokeWidth:"6",d:"M284 256q65-19 101-2c19 8-63 11-55 21 6 7 72-4 107 3"}),(0,F.jsx)("path",{d:"M80 60 57 43m41 1L88 20M65 80l-22-3M424 168l24-16m-12 39 31-3M308 67l4-22",strokeWidth:"3.5"}),(0,F.jsx)("path",{fill:"var(--sl-act)",stroke:"var(--sl-act)",d:"M411 91q6 27 29 30-24 5-29 30-4-26-27-30 24-4 27-30z"}),(0,F.jsx)("path",{fill:"currentColor",d:"M303 87q1 14 14 16-13 3-15 17-3-14-15-17 12-2 16-16z"})]})})}var pE=[{name:"Sentence",label:"Print order",icon:or},{name:"Proof Compare",label:"Compare proofs",icon:As},{name:"Allocation",label:"Split a run",icon:Ds},{name:"Revision Field",label:"Review edits",icon:Xo}];function wS({children:e}){let[t,n]=(0,ES.useState)("Sentence");return(0,F.jsxs)("section",{className:"in introduction",children:[(0,F.jsxs)("div",{className:"hero-copy",children:[(0,F.jsxs)("div",{children:[(0,F.jsx)("h1",{children:"Components that fit together."}),(0,F.jsx)("p",{children:"A React library where selections join, menus stay attached, and every component comes with its source."}),(0,F.jsxs)("div",{className:"hero-actions",children:[(0,F.jsxs)("a",{href:"#components",children:["Explore ",en.length," components ",(0,F.jsx)("span",{"aria-hidden":!0,children:"\u2192"})]}),(0,F.jsx)("a",{href:"#install",children:"Get started"})]})]}),(0,F.jsx)(mE,{})]}),(0,F.jsxs)("div",{className:"workbench",children:[(0,F.jsxs)("div",{className:"demo-picker",children:[(0,F.jsx)(Tn,{soft:!0,label:"Try a component",value:t,onValueChange:n,options:pE.map(({label:a,name:l,icon:o})=>({label:a,value:l,icon:(0,F.jsx)(o,{size:17})}))}),(0,F.jsxs)("a",{href:Nl(t),children:["View docs ",(0,F.jsx)("span",{"aria-hidden":!0,children:"\u2197"})]})]}),(0,F.jsxs)("div",{className:"stagecard",children:[(0,F.jsx)("div",{hidden:t!=="Sentence",children:e}),(0,F.jsx)("div",{hidden:t!=="Proof Compare",children:(0,F.jsx)(cu,{})}),(0,F.jsx)("div",{hidden:t!=="Allocation",children:(0,F.jsx)(fu,{})}),(0,F.jsx)("div",{hidden:t!=="Revision Field",children:(0,F.jsx)(du,{})})]})]})]})}_();var bu=L(ke(),1);var pu={};Od(pu,{Address:()=>SE,Autosave:()=>yE,BulkActions:()=>TE,CommandCenter:()=>xE,ConditionalFields:()=>vE,ContextualEditing:()=>OE,Conversation:()=>ME,CreateAccount:()=>hE,EditableTable:()=>EE,FilterBuilder:()=>CE,InlineEditing:()=>gE,MasterDetail:()=>wE,Notifications:()=>NE,Onboarding:()=>bE,SelectionActions:()=>DE,Streaming:()=>kE,ToolResponse:()=>RE,UndoAction:()=>AE});_();var Re=L(ke(),1);var V=L(Z(),1);function hE(){let[e,t]=(0,Re.useState)(""),[n,a]=(0,Re.useState)(""),[l,o]=(0,Re.useState)("");return l?(0,V.jsx)(co,{title:"Welcome, "+l,children:"Your demo profile is ready."}):(0,V.jsxs)(Tl,{label:"Create account",submit:"Create demo profile",onSubmit:()=>o(n),children:[(0,V.jsx)(vt,{label:"Name",name:"name",value:n,children:(0,V.jsx)(be,{autoComplete:"name",value:n,onChange:i=>a(i.target.value)})}),(0,V.jsx)(vt,{label:"Email",name:"email",value:e,check:i=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i)?void 0:"Enter a valid email",children:(0,V.jsx)(be,{type:"email",autoComplete:"email",value:e,onChange:i=>t(i.target.value)})})]})}function bE(){let[e,t]=(0,Re.useState)(0),[n,a]=(0,Re.useState)(""),[l,o]=(0,Re.useState)(!0);return(0,V.jsxs)(He,{children:[(0,V.jsx)(ta,{label:"Setup",value:e+1,max:3}),e===0?(0,V.jsx)(zt,{label:"Studio",children:(0,V.jsx)(be,{value:n,onChange:i=>a(i.target.value)})}):e===1?(0,V.jsx)($t,{label:"Proofs",checked:l,onCheckedChange:o,off:"Skip proofs",on:"Email proofs"}):(0,V.jsx)(co,{title:n,children:l?"Email proofs":"Skip proofs"}),(0,V.jsxs)(ft,{children:[e>0&&(0,V.jsx)(Q,{onClick:()=>t(e-1),children:"Back"}),e<2&&(0,V.jsx)(Q,{disabled:!n.trim(),onClick:()=>t(e+1),children:"Continue"})]})]})}function gE(){let[e,t]=(0,Re.useState)("Studio poster"),[n,a]=(0,Re.useState)();return n===void 0?(0,V.jsxs)(ft,{children:[(0,V.jsx)("strong",{children:e}),(0,V.jsx)(Q,{onClick:()=>a(e),children:"Rename"})]}):(0,V.jsx)("form",{onSubmit:l=>{l.preventDefault(),n.trim()&&(t(n.trim()),a(void 0))},children:(0,V.jsxs)(ft,{children:[(0,V.jsx)(be,{"aria-label":"Order name",autoFocus:!0,value:n,onChange:l=>a(l.target.value),onKeyDown:l=>{l.key==="Escape"&&a(void 0)}}),(0,V.jsx)(Q,{type:"submit",children:"Save"}),(0,V.jsx)(Q,{onClick:()=>a(void 0),children:"Cancel"})]})})}function vE(){let[e,t]=(0,Re.useState)(!1);return(0,V.jsxs)(He,{children:[(0,V.jsx)(Nn,{checked:e,onChange:n=>t(n.target.checked),children:"Send by courier"}),(0,V.jsx)(Tr,{open:e,children:(0,V.jsx)(zt,{label:"Delivery instructions",children:(0,V.jsx)(vl,{disabled:!e})})})]})}function yE(){let[e,t]=(0,Re.useState)(()=>{try{return localStorage.getItem("slat-demo-studio")??""}catch{return""}}),[n,a]=(0,Re.useState)("");return(0,Re.useEffect)(()=>{if(n!=="Saving\u2026")return;let l=setTimeout(()=>{try{localStorage.setItem("slat-demo-studio",e),a("Saved on this device")}catch{a("Storage unavailable")}},450);return()=>clearTimeout(l)},[e,n]),(0,V.jsxs)(He,{children:[(0,V.jsx)(zt,{label:"Studio name",children:(0,V.jsx)(be,{value:e,onChange:l=>{t(l.target.value),a("Saving\u2026")}})}),(0,V.jsx)("small",{role:"status",children:n})]})}function SE(){let[e,t]=(0,Re.useState)({street:"",city:"",postal:""}),[n,a]=(0,Re.useState)("");return(0,V.jsxs)(He,{children:[(0,V.jsx)(Tl,{label:"Shipping address",submit:"Preview label",onSubmit:()=>a(Object.values(e).join(", ")),children:["street","city","postal"].map((l,o)=>(0,V.jsx)(vt,{name:l,label:["Street","City","Postal code"][o],value:e[l],children:(0,V.jsx)(be,{autoComplete:["address-line1","address-level2","postal-code"][o],value:e[l],onChange:i=>t({...e,[l]:i.target.value})})},l))}),(0,V.jsx)("output",{children:n})]})}function CE(){let[e,t]=(0,Re.useState)([]),[n,a]=(0,Re.useState)(0),l=[{ink:"Blue",copies:40},{ink:"Gold",copies:100},{ink:"Black",copies:80}];return(0,V.jsxs)(He,{children:[(0,V.jsx)(va,{label:"Ink",options:l.map(({ink:o})=>({label:o,value:o})),value:e,onValueChange:t}),(0,V.jsx)(ya,{label:"Minimum copies",value:n,onValueChange:a,max:100,typed:!0}),(0,V.jsxs)("output",{children:[l.filter(o=>o.copies>=n&&(!e.length||e.includes(o.ink))).length," orders"]})]})}function xE(){let[e,t]=(0,Re.useState)("Orders");return(0,V.jsxs)(He,{children:[(0,V.jsx)(ro,{label:"Go to",items:["Orders","Papers","Invoices"].map(n=>({value:n,label:n,onSelect:()=>t(n)}))}),(0,V.jsxs)("output",{children:["Current page \xB7 ",e]})]})}function TE(){let[e,t]=(0,Re.useState)(["Poster","Card","Menu"]),[n,a]=(0,Re.useState)([]);return(0,V.jsxs)(He,{children:[e.length?(0,V.jsx)(Nr,{label:"Jobs",selection:"multiple",options:e.map(l=>({value:l,label:l})),value:n,onValueChange:a}):(0,V.jsx)(Sa,{title:"All archived"}),(0,V.jsxs)(ft,{children:[(0,V.jsxs)(Q,{disabled:!n.length,onClick:()=>{t(e.filter(l=>!n.includes(l))),a([])},children:["Archive ",n.length]}),(0,V.jsx)(Q,{onClick:()=>{t(["Poster","Card","Menu"]),a([])},children:"Reset"})]})]})}function NE(){let[e,t]=(0,Re.useState)(["Proof approved","Courier arrived"]);return(0,V.jsxs)(He,{children:[(0,V.jsxs)(cn,{children:[e.length," unread"]}),e.map(n=>(0,V.jsx)(aa,{title:n,after:(0,V.jsx)(Q,{"aria-label":"Mark read "+n,onClick:()=>t(e.filter(a=>a!==n)),children:"Read"})},n)),!e.length&&(0,V.jsx)(Sa,{title:"All caught up"})]})}function EE(){let[e,t]=(0,Re.useState)([{name:"Poster",count:"100"},{name:"Menu",count:"40"}]);return(0,V.jsxs)(Io,{"aria-label":"Print queue",children:[(0,V.jsx)("thead",{children:(0,V.jsxs)("tr",{children:[(0,V.jsx)("th",{children:"Job"}),(0,V.jsx)("th",{children:"Copies"})]})}),(0,V.jsx)("tbody",{children:e.map(({name:n,count:a},l)=>(0,V.jsxs)("tr",{children:[(0,V.jsx)("td",{children:n}),(0,V.jsx)("td",{children:(0,V.jsx)(be,{"aria-label":"Copies for "+n,type:"number",min:1,value:a,onChange:o=>t(e.map((i,r)=>l===r?{...i,count:o.target.value}:i))})})]},n))})]})}function wE(){return(0,V.jsx)(Ia,{label:"Orders",height:240,minWidth:240,rows:[{title:"Poster",paper:"Cotton"},{title:"Menu",paper:"Card"}],columns:[{key:"title",header:"Job",cell:e=>e.title}],rowKey:e=>e.title,detail:e=>(0,V.jsxs)("p",{children:["Stock \xB7 ",e.paper]})})}function ME(){let[e,t]=(0,Re.useState)("");return(0,V.jsxs)(He,{children:[(0,V.jsx)(Wo,{questions:[["Book","Poster"],["Pickup","Courier"]].map((n,a)=>({id:String(a),ask:a?"Delivery?":"Format?",options:n.map(l=>({value:l,label:l}))})),onDone:n=>t(Object.values(n).join(" \xB7 "))}),(0,V.jsx)("output",{children:e})]})}function RE(){let[e,t]=(0,Re.useState)([]);return(0,V.jsxs)(He,{children:[(0,V.jsx)(Fa,{from:"You",children:"Check stock for 100 posters."}),(0,V.jsx)(Q,{onClick:()=>{let n=performance.now(),a=[120,80,50].reduce((l,o)=>l+o,0);t([{label:"Count sheets",start:0,ms:Math.max(1,Math.ceil(performance.now()-n)),id:"stock",detail:a+" sheets in stock"}])},children:"Check sample inventory"}),e.length>0&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(xl,{label:"Tools",steps:e}),(0,V.jsx)(Fa,{from:"Assistant",children:"There are enough sheets for 100 posters."})]})]})}function kE(){let[e,t]=(0,Re.useState)(0),n="Your proof is ready for review in the studio.".split(" ");return(0,Re.useEffect)(()=>{if(!e||e>=n.length)return;let a=setTimeout(()=>t(e+1),180);return()=>clearTimeout(a)},[e,n.length]),(0,V.jsxs)(He,{children:[(0,V.jsx)(Q,{onClick:()=>t(1),children:"Stream sample"}),(0,V.jsx)(ta,{label:"Response",value:e,max:n.length}),(0,V.jsx)("output",{children:n.slice(0,e).join(" ")})]})}function AE(){let[e,t]=(0,Re.useState)(!1);return e?(0,V.jsx)(aa,{title:"Proof archived",after:(0,V.jsx)(Q,{onClick:()=>t(!1),children:"Undo"})}):(0,V.jsx)(aa,{title:"Studio proof",after:(0,V.jsx)(Q,{onClick:()=>t(!0),children:"Archive"})})}function OE(){let[e,t]=(0,Re.useState)("Cotton");return(0,V.jsxs)(ei,{label:"Paper choice",children:["Print 100 copies on"," ",(0,V.jsx)(Qa,{label:"Stock",placeholder:"paper",options:["Cotton","Kraft","Card"].map(n=>({value:n,label:n})),value:e,onValueChange:t}),"."]})}function DE(){let[e,t]=(0,Re.useState)(new Set),[n,a]=(0,Re.useState)("");return(0,V.jsxs)(He,{children:[(0,V.jsx)(Ia,{label:"Proofs",height:184,minWidth:220,selectable:!0,selected:e,onSelectedChange:t,rows:["Cover","Index","Back"],columns:[{key:"proof",header:"Proof",cell:l=>l}],rowKey:l=>l}),(0,V.jsx)(Tr,{open:e.size>0,children:(0,V.jsxs)(Q,{onClick:()=>a(Array.from(e).join(", ")),children:["Preview ",e.size," proofs"]})}),(0,V.jsx)("output",{children:n})]})}_();var Na=L(ke(),1);var me=L(Z(),1),hu={hue:["Accent hue",0,360,288],chroma:["Chroma %",0,130,100],size:["Type size",12,22,15],space:["Spacing unit",2,8,4],radius:["Card radius",8,44,30],contrast:["Surface tint %",0,18,4],depth:["Press depth %",0,16,6],reach:["Connection reach",1,96,42],stiffness:["Stiffness",100,800,420],damping:["Damping",10,65,34],speed:["Playback %",20,150,100]},MS=Object.fromEntries(Object.entries(hu).map(([e,t])=>[e,t[3]]));function zE({v:e,overlay:t,still:n,run:a}){let l=(0,Na.useRef)(null),o=(0,Na.useRef)(null);return(0,Na.useEffect)(()=>{let i=e.speed/100,r=()=>{let u=248-150*_e(s.get(),0,1.1),c={x:20,y:46,w:66,h:66,r:e.radius,k:e.reach};l.current?.setAttribute("d",Zt([c,{...c,x:u}])),o.current?.setAttribute("x",String(u))},s=ga(0,r,e.stiffness*i*i,e.damping*i);return r(),n?s.jump(1):s.to(1),()=>s.end()},[e,a,n]),(0,me.jsxs)("svg",{viewBox:"0 0 336 158",width:"100%",role:"img","aria-label":"Two surfaces coming together",children:[(0,me.jsx)("path",{ref:l,fill:"var(--sl-act)"}),(0,me.jsxs)("g",{visibility:t?"visible":"hidden",fill:"none",stroke:"var(--sl-ink)",strokeDasharray:"4 3",children:[(0,me.jsx)("rect",{x:"20",y:"46",width:"66",height:"66"}),(0,me.jsx)("rect",{ref:o,y:"46",width:"66",height:"66"})]})]})}function RS({motion:e}){let[t,n]=(0,Na.useState)(MS),[a,l]=(0,Na.useState)(!0),[o,i]=(0,Na.useState)(!1),[r,s]=(0,Na.useState)(0),[u,c]=(0,Na.useState)("Onest"),p=u==="Onest"?'"Onest Variable", system-ui, sans-serif':u==="Serif"?"Georgia, serif":"ui-monospace, monospace",f={"--sl-hue":String(t.hue),"--sl-chroma":String(t.chroma/100),"--sl-size":t.size+"px","--sl-font":p,"--sl-r-card":t.radius+"px","--sl-press-depth":String(1-t.depth/100),"--sl-act":`light-dark(oklch(0.51 ${(t.chroma*.00205).toFixed(4)} ${t.hue}), oklch(0.52 ${(t.chroma*.0019).toFixed(4)} ${t.hue}))`,"--sl-surface-default":`color-mix(in oklab, var(--sl-act) ${t.contrast}%, var(--sl-sheet))`,...Object.fromEntries([1,2,3,4,6].map(v=>["--sl-space-"+v,v*t.space+"px"]))},m=e?["stiffness","damping","reach","radius","depth","speed"]:["hue","chroma","size","space","radius","contrast","depth"];return(0,me.jsxs)("div",{className:"page handbook",children:[(0,me.jsx)("h1",{children:"Playground"}),(0,me.jsxs)(ft,{children:[(0,me.jsx)("a",{href:"#playground",className:"chip","aria-current":e?void 0:"page",children:"Token studio"}),(0,me.jsx)("a",{className:"chip",href:"#playground/motion","aria-current":e?"page":void 0,children:"Motion lab"})]}),(0,me.jsxs)("section",{className:"bench",children:[(0,me.jsx)("div",{className:"demo",style:{...f,fontFamily:p,fontSize:t.size},children:(0,me.jsx)("div",{className:"specimen",children:e?(0,me.jsxs)(He,{children:[(0,me.jsx)(zE,{v:t,overlay:a,still:o,run:r}),(0,me.jsxs)(ft,{children:[(0,me.jsx)(Q,{tone:"act",onClick:()=>s(r+1),children:"Replay"}),(0,me.jsx)($t,{label:"Geometry",checked:a,onCheckedChange:l,on:"Geometry",off:"Geometry"}),(0,me.jsx)($t,{label:"Reduce motion",checked:o,onCheckedChange:i,on:"Reduced",off:"Reduce motion"})]}),(0,me.jsx)("small",{children:"Playback respects your system motion preference."})]}):(0,me.jsx)(qn,{padding:"xl",children:(0,me.jsxs)(He,{gap:"lg",children:[(0,me.jsx)("small",{children:"STUDIO / 03"}),(0,me.jsx)("strong",{style:{fontSize:"1.65em"},children:"Proof settings"}),(0,me.jsx)(zt,{label:"Project",children:(0,me.jsx)(be,{defaultValue:"Spring catalogue"})}),(0,me.jsx)(Tn,{label:"Stock",options:["Cotton","Card","Kraft"].map(v=>({label:v,value:v}))}),(0,me.jsx)(Nn,{defaultChecked:!0,children:"Email me a proof"}),(0,me.jsx)(Q,{tone:"act",onRun:async()=>"Saved",children:"Save settings"})]})})})}),(0,me.jsxs)("div",{className:"knobs",children:[(0,me.jsxs)(ft,{children:[(0,me.jsx)("strong",{children:e?"Motion":"Tokens"}),(0,me.jsx)(Q,{tone:"quiet",onClick:()=>{n(MS),c("Onest"),l(!0),i(!1)},children:"Reset"})]}),!e&&(0,me.jsx)(yl,{label:"Typeface",value:u,onValueChange:c,options:["Onest","Serif","Mono"].map(v=>({label:v,value:v}))}),m.map(v=>(0,me.jsxs)("label",{className:"tuner",children:[hu[v][0],(0,me.jsx)("span",{"aria-hidden":"true",children:t[v]}),(0,me.jsx)("input",{"aria-label":hu[v][0],type:"range",min:hu[v][1],max:hu[v][2],value:t[v],onChange:T=>n({...t,[v]:Number(T.target.value)})})]},v))]})]}),(0,me.jsx)(lt,{title:e?"Spring and geometry settings":"Theme CSS",code:e?`const speed = ${t.speed/100}
const spring = makeSpring(0, paint, ${t.stiffness} * speed ** 2, ${t.damping} * speed)
const geometry = { r: ${t.radius}, k: ${t.reach} }
// Call spring.end() on cleanup.`:`:root {
${Object.entries(f).map(([v,T])=>"  "+v+": "+T+";").join(`
`)}
}`})]})}var q=L(Z(),1),Md={components:"Components",foundations:"Foundations",primitives:"Primitives",patterns:"Patterns",playground:"Playground"},bh=Object.keys(Ed),BE=Object.keys(pu),wd=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2"),kS=e=>xa(wd(e)),HE={Forms:["CreateAccount","Onboarding","InlineEditing","ConditionalFields","Autosave","Address"],"Application interfaces":["FilterBuilder","CommandCenter","BulkActions","Notifications","EditableTable","MasterDetail"],Interactions:["Conversation","ToolResponse","Streaming","UndoAction","ContextualEditing","SelectionActions"]};function VE({item:e}){let t=BE.find(n=>kS(n)===e);if(t){let n=pu[t],a=Ta.patterns[t];return(0,q.jsxs)("div",{className:"page handbook",children:[(0,q.jsx)("a",{className:"crumb",href:"#patterns",children:"\u2190 Patterns"}),(0,q.jsx)("h1",{children:wd(t)}),(0,q.jsx)("div",{className:"demo",children:(0,q.jsx)("div",{className:"specimen",children:(0,q.jsx)(n,{})})}),(0,q.jsx)(ft,{children:[...new Set([...a.matchAll(/<(\w+)\b/g)].map(l=>l[1]))].map(l=>{let o=en.find(i=>fo(i)===l);return o?(0,q.jsx)("a",{className:"chip",href:Nl(o),children:o},l):bh.includes(l)?(0,q.jsx)("a",{className:"chip",href:"#primitives/"+xa(l),children:l},l):null})}),(0,q.jsx)(lt,{title:"Install pattern",code:"npx shadcn add @slat/pattern-"+e}),(0,q.jsx)(lt,{title:wd(t),code:a})]})}return(0,q.jsxs)("div",{className:"page handbook",children:[(0,q.jsx)("h1",{children:"Patterns"}),(0,q.jsx)("p",{className:"soft",children:"Open a working example to install it or copy its source. Examples use local sample data."}),Object.entries(HE).map(([n,a])=>(0,q.jsxs)("section",{children:[(0,q.jsx)("h2",{children:n}),(0,q.jsx)("div",{className:"recipes",children:a.map(l=>{let o=pu[l];return(0,q.jsxs)("article",{children:[(0,q.jsx)("h3",{children:(0,q.jsxs)("a",{href:"#patterns/"+kS(l),children:[wd(l)," \u2197"]})}),(0,q.jsx)("div",{className:"demo",children:(0,q.jsx)("div",{className:"specimen",children:(0,q.jsx)(o,{})})})]},l)})})]},n))]})}function _E(){let[e,t]=(0,bu.useState)({});return(0,bu.useEffect)(()=>{let n=document.documentElement,a=()=>{let o=getComputedStyle(n);t(Object.fromEntries(Array.from(o).filter(i=>i.startsWith("--sl-")).sort().map(i=>[i,o.getPropertyValue(i).trim()])))},l=new MutationObserver(a);return l.observe(n,{attributes:!0}),a(),()=>l.disconnect()},[]),(0,q.jsxs)("div",{className:"page handbook",children:[(0,q.jsx)("h1",{children:"Foundations"}),(0,q.jsxs)("p",{className:"soft",children:["Change appearance in the toolbar to see the active values."," ",(0,q.jsx)("a",{href:"#playground",children:"Customize tokens \u2197"})]}),(0,q.jsx)("div",{className:"swatches",children:["ground","sheet","raised","fill","body","act","ink","bad"].map(n=>(0,q.jsxs)("div",{children:[(0,q.jsx)("div",{style:{background:"var(--sl-"+n+")"}}),(0,q.jsx)("code",{children:n})]},n))}),(0,q.jsxs)("div",{className:"recipes",children:[(0,q.jsx)(qn,{children:(0,q.jsxs)(He,{children:[(0,q.jsx)("h2",{children:"Typography"}),(0,q.jsx)("strong",{style:{fontSize:"1.6em"},children:"Cotton rag, 300 gsm"}),(0,q.jsxs)("p",{children:["Body text \xB7 ",e["--sl-size"]]}),(0,q.jsxs)("small",{children:["Caption \xB7 ",e["--sl-small"]]})]})}),(0,q.jsx)(qn,{children:(0,q.jsxs)(He,{children:[(0,q.jsx)("h2",{children:"Geometry"}),["field","card","panel"].map(n=>(0,q.jsxs)("div",{style:{background:"var(--sl-body)",padding:12,borderRadius:"var(--sl-r-"+n+")"},children:[n," \xB7 ",e["--sl-r-"+n]]},n))]})}),(0,q.jsx)(qn,{children:(0,q.jsxs)(He,{children:[(0,q.jsx)("h2",{children:"Spacing"}),[1,2,3,4,6].map(n=>(0,q.jsxs)(ft,{children:[(0,q.jsx)("span",{style:{width:"var(--sl-space-"+n+")",height:16,background:"var(--sl-act)"}}),e["--sl-space-"+n]]},n))]})}),(0,q.jsx)(qn,{children:(0,q.jsxs)(He,{children:[(0,q.jsx)("h2",{children:"Interaction"}),(0,q.jsx)("p",{children:"Selected neighbors join. Panels grow from their triggers. Use text and native controls to preserve meaning without color. Tab through previews to inspect focus."}),(0,q.jsx)("a",{href:"#playground/motion",children:"Explore motion \u2197"})]})})]}),(0,q.jsx)("h2",{children:"CSS properties"}),(0,q.jsx)(lt,{title:"Resolved root tokens",code:Object.entries(e).map(([n,a])=>n+": "+a+";").join(`
`)})]})}function AS({section:e,item:t,children:n}){let a=en.find(o=>xa(o)===t),l=bh.find(o=>xa(o)===t);return(0,bu.useEffect)(()=>{let o=document.querySelector(".sections [aria-current]");return o&&(o.parentElement.scrollLeft=o.offsetLeft-o.parentElement.clientWidth/2+o.offsetWidth/2),document.title=(a??l??Md[e])+" \xB7 Slat",()=>{let i=document.querySelector(".sections [aria-current]");i&&(i.parentElement.scrollLeft=i.offsetLeft-i.parentElement.clientWidth/2+i.offsetWidth/2),document.title="Slat component library"}},[e,t]),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("nav",{"aria-label":"Library",className:"sections",children:Object.entries(Md).map(([o,i])=>(0,q.jsx)("a",{href:"#"+o,"aria-current":e===o?"page":void 0,children:i},o))}),e==="foundations"?(0,q.jsx)(_E,{}):e==="playground"?(0,q.jsx)(RS,{motion:t==="motion"}):e==="patterns"?(0,q.jsx)(VE,{item:t}):e==="primitives"?l?(0,q.jsx)(hh,{name:l}):(0,q.jsxs)("div",{className:"page handbook",children:[(0,q.jsx)("h1",{children:"Primitives"}),(0,q.jsx)("p",{className:"soft",children:"Compose new controls with the same layout, geometry and motion as Slat."}),(0,q.jsx)("div",{className:"recipes",children:bh.map(o=>(0,q.jsxs)("article",{children:[(0,q.jsx)("h3",{children:(0,q.jsxs)("a",{href:"#primitives/"+xa(o),children:[o," \u2197"]})}),(0,q.jsx)("p",{className:"soft",style:{paddingInline:12},children:Ed[o]}),(0,q.jsx)("div",{className:"demo",children:(0,q.jsx)(TS,{name:o})})]},o))}),(0,q.jsx)(lt,{title:"Install",code:"npx shadcn add @slat/primitives"})]}):a?(0,q.jsx)(hh,{name:a}):n]})}var d=L(Z(),1),{Button:yt,Select:ni,report:En}=ra,ai=e=>new Promise(t=>setTimeout(t,e)),Rd=e=>`\u20AC${e.toLocaleString("en")}`,li=e=>new Date(e+"T00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),Ch={Queued:"plain",Printing:"note",Shipped:"good"},OS=e=>{let t=Number(e.id.slice(2));return t>=2e4?-t:t},xh=e=>e.id,LS=[{id:"a",label:"Check files",start:0,ms:420,steps:[{id:"a1",label:"Fonts embedded",start:0,ms:90},{id:"a2",label:"Colors in range",start:90,ms:330}]},{id:"b",label:"Make plates",start:420,ms:1900},{id:"c",label:"Send to press 2",start:2320,ms:300,tone:"warn",detail:(0,d.jsx)("p",{children:"Press 2 was offline. Retried on press 1."})},{id:"d",label:"Send to press 1",start:2620,ms:540}],DS=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?void 0:e.includes("@")?"Finish the part after the @":"Add an @, like mara@example.com",Th={who:"",mail:"",copies:0,paper:"",extras:[],span:{from:"",to:""},how:"",street:"",people:[]};function Nh({start:e=Th,onDone:t,onAddCustomer:n}){let[a,l]=(0,ee.useState)(e),o=i=>r=>l(s=>({...s,[i]:r}));return(0,d.jsxs)(Tl,{label:"New order",submit:"Place order",ready:"Everything is in place",onSubmit:async()=>(await ai(900),t(a,mo.find(i=>i.value===a.who)?.label??""),"Placed"),children:[(0,d.jsxs)(ru,{title:"Who is it for",children:[(0,d.jsx)(vt,{name:"who",label:"Customer",value:a.who,hint:n?(0,d.jsxs)(d.Fragment,{children:["Not listed?"," ",(0,d.jsx)("button",{type:"button",className:"sl-term",onClick:n,children:"Add a customer"})]}):void 0,children:(0,d.jsx)(io,{options:mo,value:a.who,onValueChange:o("who"),placeholder:"Search 10,000 names"})}),(0,d.jsx)(vt,{name:"mail",label:"Send the proof to",value:a.mail,check:DS,children:(0,d.jsx)(be,{type:"email",value:a.mail,onChange:i=>o("mail")(i.target.value),placeholder:"mara@example.com"})})]}),(0,d.jsxs)(ru,{title:"What to print",children:[(0,d.jsx)(vt,{group:!0,name:"paper",label:"Paper",value:a.paper,children:(0,d.jsx)(ni,{label:"Paper",options:Gn("Newsprint","Cotton","Card","Tracing"),value:a.paper,onValueChange:o("paper")})}),(0,d.jsx)(vt,{group:!0,name:"copies",label:"Copies",value:a.copies||"",children:(0,d.jsx)(ya,{label:"Copies",min:0,max:500,step:10,value:a.copies,onValueChange:o("copies")})}),(0,d.jsx)(vt,{group:!0,wide:!0,optional:!0,name:"extras",label:"Finishing",value:a.extras,children:(0,d.jsx)(va,{label:"Finishing",options:Gn("Fold","Trim","Laminate","Round corners","Perforate","Number"),value:a.extras,onValueChange:o("extras")})})]}),(0,d.jsxs)(ru,{title:"When and where",children:[(0,d.jsx)(vt,{group:!0,name:"span",label:"Exhibition dates",value:a.span.from,children:(0,d.jsx)(Cl,{fold:!0,label:"Exhibition dates",value:a.span,onValueChange:o("span"),min:"2027-01-01"})}),(0,d.jsx)(vt,{group:!0,name:"how",label:"Delivery",value:a.how,children:(0,d.jsx)(ni,{label:"Delivery",options:Gn("Pick up","Courier"),value:a.how,onValueChange:o("how")})}),a.how==="Courier"&&(0,d.jsx)(vt,{wide:!0,name:"street",label:"Street and city",value:a.street,check:i=>i.trim().length<6?"Add the street and the city":void 0,children:(0,d.jsx)(be,{value:a.street,onChange:i=>o("street")(i.target.value),placeholder:"Rruga Myslym Shyri 12, Tirana"})}),(0,d.jsx)(vt,{wide:!0,group:!0,optional:!0,name:"people",label:"Also tell",value:a.people,check:i=>i.some(r=>!r.name||DS(r.mail))?"Each person needs a name and an email":void 0,children:(0,d.jsx)(oh,{name:"Person",add:"Add a person",items:a.people,onItemsChange:o("people"),blank:()=>({name:"",mail:""}),children:(i,r,s)=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(be,{clearable:!1,"aria-label":`Name, person ${s+1}`,placeholder:"Name",value:i.name,onChange:u=>r({...i,name:u.target.value})}),(0,d.jsx)(be,{clearable:!1,"aria-label":`Email, person ${s+1}`,type:"email",placeholder:"Email",value:i.mail,onChange:u=>r({...i,mail:u.target.value})})]})})})]})]})}function LE({open:e,onOpenChange:t,add:n}){let[a,l]=(0,ee.useState)(!1);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(br,{open:e,onOpenChange:t,title:"New order",children:(0,d.jsx)("div",{className:"formwrap",children:(0,d.jsx)(Nh,{onAddCustomer:()=>l(!0),onDone:(o,i)=>{n({customer:i,copies:o.copies,due:o.span.from,item:"Poster 500 by 700"}),t(!1)}})})}),(0,d.jsx)(br,{open:e&&a,onOpenChange:l,title:"Add a customer",children:(0,d.jsx)("div",{className:"formwrap",children:(0,d.jsx)(UE,{done:()=>l(!1)})})})]})}function UE({done:e}){let[t,n]=(0,ee.useState)(""),[a,l]=(0,ee.useState)(""),[o,i]=(0,ee.useState)("");return(0,d.jsxs)(Tl,{label:"New customer",submit:"Save draft",onSubmit:()=>{En(`${t} saved as a draft.`),e()},children:[(0,d.jsx)(vt,{name:"name",label:"Name",value:t,children:(0,d.jsx)(be,{"data-autofocus":!0,value:t,onChange:r=>n(r.target.value),placeholder:"Linden Press"})}),(0,d.jsx)(vt,{name:"city",label:"City",value:a,children:(0,d.jsx)(be,{value:a,onChange:r=>l(r.target.value),placeholder:"Tirana"})}),(0,d.jsx)(vt,{wide:!0,optional:!0,name:"note",label:"Notes",value:o,hint:"Your order is still open behind this. Drag this panel right to go back.",children:(0,d.jsx)(vl,{value:o,onChange:r=>i(r.target.value)})})]})}var Gn=(...e)=>e.map(t=>({value:t,label:t}));function zS(e){let t=(0,ee.useMemo)(()=>matchMedia(e),[e]),[n,a]=(0,ee.useState)(t.matches);return(0,ee.useEffect)(()=>{let l=()=>a(t.matches);return t.addEventListener("change",l),()=>t.removeEventListener("change",l)},[t]),n}function qE({go:e,density:t}){let[n,a]=(0,ee.useState)(Td),[l,o]=(0,ee.useState)("All"),[i,r]=(0,ee.useState)(""),[s,u]=(0,ee.useState)(new Set),[c,p]=(0,ee.useState)(null),f=zS("(max-width: 640px)"),m=zS("(pointer: coarse)"),v=(0,ee.useRef)(2e4),T=(0,ee.useRef)(null);Is("k",()=>{!c&&!document.querySelector("dialog[open]")&&T.current?.showModal()});let N=g=>{o(g),u(new Set)},h=[{label:"New order",icon:(0,d.jsx)(Po,{}),run:()=>p("new")},{label:"Press load",icon:(0,d.jsx)(cd,{}),run:()=>p("load")},{label:"Job log",icon:(0,d.jsx)(dd,{}),run:()=>p("log")},...["All","Queued","Printing","Shipped"].map(g=>({label:g+" orders",icon:(0,d.jsx)(sd,{}),run:()=>N(g)}))],b=mo.find(g=>g.value===i)?.label,C=(0,ee.useMemo)(()=>n.filter(g=>(l==="All"||g.status===l)&&(!b||g.customer===b)),[n,l,b]),y=(0,ee.useMemo)(()=>{let g={};for(let S of n)g[S.status]=(g[S.status]??0)+1;return g},[n]),E=g=>(g==="All"?n.length:y[g]??0).toLocaleString("en"),R=g=>{let S=n.filter(x=>g.has(x.id));a(n.filter(x=>!g.has(x.id))),u(new Set),En(`${g.size.toLocaleString()} ${g.size===1?"order":"orders"} removed.`,{undo:()=>a(x=>{let B=new Set(x.map(D=>D.id));return[...x,...S.filter(D=>!B.has(D.id))].sort((D,O)=>OS(D)-OS(O))})})},A=(g,S)=>{a(x=>x.map(B=>B.id===g?{...B,status:S}:B)),En(`${g} is now ${S.toLowerCase()}.`)},M=(0,ee.useMemo)(()=>[{key:"id",header:"Order",width:"100px",sort:g=>g.id,cell:g=>(0,d.jsx)("b",{className:"strong",children:g.id})},{key:"customer",header:"Customer",width:"minmax(140px, 1fr)",sort:g=>g.customer,cell:g=>g.customer},{key:"item",header:"Item",width:"minmax(156px, 1.1fr)",sort:g=>g.item,cell:g=>(0,d.jsx)("span",{className:"soft",children:g.item})},{key:"status",header:"Status",width:"120px",sort:g=>g.status,cell:g=>(0,d.jsx)(cn,{tone:Ch[g.status],children:g.status})},{key:"due",header:"Due",width:"88px",sort:g=>g.due,cell:g=>(0,d.jsx)("span",{className:"soft",children:li(g.due)})},{key:"copies",header:"Copies",width:"84px",num:!0,sort:g=>g.copies,cell:g=>g.copies},{key:"total",header:"Total",width:"108px",num:!0,sort:g=>g.total,cell:g=>Rd(g.total)}],[]);return(0,d.jsxs)(so,{title:"Orders",children:[(0,d.jsxs)("div",{className:"page orders",children:[(0,d.jsxs)("div",{className:"top",children:[(0,d.jsxs)("div",{children:[(0,d.jsxs)("div",{className:"studio",children:[(0,d.jsx)(Os,{}),"Press room"]}),(0,d.jsx)("h1",{children:"Orders"}),(0,d.jsx)("p",{className:"soft",role:"status",children:C.length===n.length?`${n.length.toLocaleString()} orders`:`${C.length.toLocaleString()} of ${n.length.toLocaleString()} orders`})]}),(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(Ja,{label:"Find an action",icon:(0,d.jsx)(zs,{}),onClick:()=>T.current?.showModal()}),(0,d.jsxs)("dialog",{className:"quick","aria-label":"Order commands",ref:T,onClick:g=>{g.target===g.currentTarget&&T.current?.close()},children:[(0,d.jsx)(ro,{label:"Order commands",placeholder:"Find an action or filter",rows:6,items:h.map(g=>({icon:g.icon,value:g.label,label:g.label,onSelect:()=>{T.current?.close(),g.run()}}))}),(0,d.jsx)(yt,{tone:"quiet",onClick:()=>T.current?.close(),children:"Close"})]}),(0,d.jsx)(yt,{className:"lesser",icon:(0,d.jsx)(cd,{}),onClick:()=>p(c==="load"?null:"load"),children:"Press load"}),(0,d.jsx)(yt,{className:"lesser",icon:(0,d.jsx)(dd,{}),onClick:()=>p(c==="log"?null:"log"),children:"Job log"}),(0,d.jsx)(yt,{tone:"act",icon:(0,d.jsx)(Po,{}),onClick:()=>p("new"),children:"New order"})]})]}),(0,d.jsxs)("div",{className:"filters",children:[(0,d.jsx)("fieldset",{className:"queue","aria-label":"Order status",children:["All","Queued","Printing","Shipped"].map(g=>(0,d.jsxs)("label",{children:[(0,d.jsx)("input",{type:"radio",name:"order-status",value:g,checked:l===g,onChange:()=>N(g)}),(0,d.jsx)("span",{children:g}),(0,d.jsx)("b",{children:E(g)}),(0,d.jsx)("i",{style:{width:g==="All"?"100%":(y[g]??0)/Math.max(1,n.length)*100+"%"}})]},g))}),(0,d.jsx)("div",{className:"who",children:(0,d.jsx)(io,{label:"Customer",options:mo,value:i,onValueChange:g=>{r(g),u(new Set)},placeholder:"All customers"})}),i&&(0,d.jsx)(Ja,{tone:"quiet",icon:(0,d.jsx)(sn,{size:16}),label:"Clear customer",onClick:()=>{r(""),u(new Set)}})]}),(0,d.jsx)(xn,{open:s.size>0,className:"bulkfold",children:(0,d.jsxs)("div",{className:"bulk",children:[(0,d.jsxs)("strong",{children:[s.size.toLocaleString()," selected"]}),(0,d.jsx)(yt,{icon:(0,d.jsx)(or,{}),onRun:async()=>(await ai(1100),"Labels sent"),children:"Print labels"}),(0,d.jsx)(bd,{icon:(0,d.jsx)(lr,{}),label:"Remove",question:`Remove ${s.size.toLocaleString()} ${s.size===1?"order":"orders"}?`,confirm:"Remove",onConfirm:()=>R(s)},n.length),(0,d.jsx)(yt,{tone:"quiet",onClick:()=>u(new Set),children:"Deselect"})]})}),(0,d.jsx)("div",{className:"tablebox",children:(0,d.jsx)(Ia,{label:"Orders",rows:C,columns:M,rowKey:xh,selectable:!0,selected:s,onSelectedChange:u,height:"100%",compact:qS,minWidth:912,rowHeight:t==="spacious"?60:t==="compact"&&!m?40:52,detailHeight:f?178:112,empty:(0,d.jsx)(Sa,{title:"No orders match",children:(0,d.jsx)("p",{children:"Try another status, or clear the customer."})}),detail:g=>(0,d.jsxs)("div",{className:"detail",children:[(0,d.jsxs)("p",{className:"soft",children:[g.copies," copies for ",g.customer,", due ",li(g.due),"."]}),(0,d.jsxs)("div",{children:[(0,d.jsx)(bl,{label:"Move to",items:["Queued","Printing","Shipped"].map(S=>({label:S,disabled:S===g.status,onSelect:()=>A(g.id,S)}))}),(0,d.jsx)(yt,{icon:(0,d.jsx)(ud,{}),onRun:async()=>{if(await ai(1e3),g.copies%3===0)throw new Error("Press 2 is offline");return"Proof sent"},children:"Send proof"}),(0,d.jsx)(bd,{icon:(0,d.jsx)(lr,{}),label:"Remove",question:"Remove this order?",confirm:"Remove",onConfirm:()=>R(new Set([g.id]))})]})]})})})]}),(0,d.jsx)(LE,{open:c==="new",onOpenChange:g=>p(g?"new":null),add:g=>{let S=`P-${v.current++}`;a([{...g,id:S,status:"Queued",total:g.copies*3},...n]),o("All"),r(""),En(`${S} placed for ${g.customer}.`,{undo:()=>a(x=>x.filter(B=>B.id!==S))})}}),(0,d.jsx)(Xs,{open:c==="load",onOpenChange:()=>p(null),title:"Press load",children:(0,d.jsxs)("div",{className:"stack wide",children:[(0,d.jsx)($o,{title:"Sheets per day",data:Nd,format:g=>`${g} sheets`}),(0,d.jsx)(ta,{label:"Press 1, blue plate",value:64}),(0,d.jsx)(ta,{label:"Press 2, connecting"}),(0,d.jsx)("p",{className:"soft",children:"The table beside this still works. Try selecting rows."}),(0,d.jsx)(yt,{onClick:()=>e("components"),children:"See all components"})]})}),(0,d.jsx)(js,{open:c==="log",onOpenChange:()=>p(null),title:"Job log for P-10004",children:(0,d.jsx)(xl,{label:"Job log",steps:LS})})]})}var gh=({kind:e})=>{let[t,n]=(0,ee.useState)(!1),[a,l]=(0,ee.useState)("Cotton"),[o,i]=(0,ee.useState)("14:30"),[r,s]=(0,ee.useState)(!1),u=ra[e],c=e==="Sheet"?"Paper stock":e==="Drawer"?"Pickup time":"Review proof";return(0,d.jsx)("div",{className:"mini proof-stage",children:(0,d.jsxs)(so,{title:"Proof",children:[(0,d.jsxs)("div",{className:"minipage",children:[(0,d.jsxs)("div",{className:"proof-art","aria-hidden":!0,children:[(0,d.jsx)("i",{}),(0,d.jsx)("i",{}),(0,d.jsx)("i",{})]}),(0,d.jsxs)("div",{className:"proof-row",children:[(0,d.jsxs)("div",{children:[(0,d.jsx)("strong",{children:"Studio poster"}),(0,d.jsx)("small",{children:e==="Sheet"?a:e==="Drawer"?o:r?"Approved":"Proof 03"})]}),(0,d.jsxs)(yt,{onClick:()=>n(!0),children:["Open ",e.toLowerCase()]})]})]}),(0,d.jsx)(u,{open:t,onOpenChange:n,title:c,children:e==="Sheet"?(0,d.jsx)(Yo,{label:"Paper stock",options:[{label:"Cotton",hint:"300 gsm",value:"Cotton"},{label:"Tracing",hint:"90 gsm",value:"Tracing"},{label:"Card",hint:"250 gsm",value:"Card"}],value:a,onValueChange:l}):e==="Drawer"?(0,d.jsx)(Fo,{label:"Pickup time",value:o,onValueChange:i}):(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)("p",{className:"soft",children:"Studio poster \xB7 100 copies on cotton rag"}),(0,d.jsx)(yt,{tone:"act",icon:(0,d.jsx)(Xt,{}),onClick:()=>{s(!r),n(!1)},children:r?"Reopen proof":"Approve proof"})]})})]})})},GE=()=>{let[e,t]=(0,ee.useState)(["Proof is ready.","The red looks heavy.","I can cut it by a tenth."]),[n,a]=(0,ee.useState)(0);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"mini",children:(0,d.jsx)(ou,{label:"Chat",count:e.length,children:e.map((l,o)=>(0,d.jsx)(Fa,{from:o%2?"Mara Hoti":"Press Room",side:o%2?"end":"start",children:l},o))})}),(0,d.jsx)(yt,{onClick:()=>{t([...e,["Sounds good.","Sending it now.","Thank you."][n%3]]),a(n+1)},children:"Add a message"})]})},wr=[{label:"Copy",icon:(0,d.jsx)(ks,{size:16}),onSelect:()=>En("Copied the order.")},{label:"Move",icon:(0,d.jsx)(ud,{size:16}),onSelect:()=>En("Moved.")},{label:"Remove",icon:(0,d.jsx)(lr,{size:16}),tone:"danger",onSelect:()=>En("Removed.",{undo(){}})}],PE={"Proof Compare":()=>(0,d.jsx)(cu,{}),"Revision Field":()=>(0,d.jsx)(du,{}),Allocation:()=>(0,d.jsx)(fu,{}),Accordion:()=>(0,d.jsx)(rr,{defaultValue:["a"],items:[{value:"a",label:"Delivery",content:"Bike courier, Thursday."},{value:"b",label:"Returns",content:"Send it back within 14 days."}]}),Alert:()=>(0,d.jsx)(co,{title:"Press 2 is offline",tone:"warn",children:"Jobs are going to press 1."}),Picker:()=>(0,d.jsx)(yl,{label:"Paper",defaultValue:"Cotton",options:[["Newsprint","45 gsm"],["Cotton","300 gsm"],["Card","250 gsm"],["Tracing","90 gsm"],["Kraft","120 gsm"]].map(([e,t])=>({value:e,label:e,hint:t}))}),Sentence:()=>(0,d.jsx)(US,{}),Tape:()=>(0,d.jsx)(hr,{label:"Copies",min:1,max:120,defaultValue:40}),"Alert Dialog":()=>(0,d.jsx)(Us,{icon:(0,d.jsx)(lr,{}),label:"Delete 3 proofs",question:"Delete 3 proofs?",description:"These files will leave your review queue. You can undo this action.",confirm:"Delete",done:"3 proofs deleted",onConfirm:()=>ai(500),onUndo:()=>{}}),"Aspect Ratio":()=>(0,d.jsx)(Ws,{ratio:16/7,style:{background:"var(--sl-tint)",color:"var(--sl-act-ink)",borderRadius:18,display:"grid",placeItems:"center"},children:"16 by 7"}),Attachment:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)(xr,{name:"poster-final.pdf",size:"4.2 MB",onRemove:()=>En("File removed.")}),(0,d.jsx)(xr,{name:"cover.png",progress:62})]}),Avatar:()=>(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(Un,{name:"Mara Hoti"}),(0,d.jsx)(Un,{name:"Press Room"}),(0,d.jsx)(Un,{name:"Ilir Dema"})]}),Badge:()=>(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(cn,{children:"Queued"}),(0,d.jsx)(cn,{tone:"note",children:"Printing"}),(0,d.jsx)(cn,{tone:"good",children:"Shipped"}),(0,d.jsx)(cn,{tone:"warn",children:"Late"})]}),Breadcrumb:()=>(0,d.jsx)(Qs,{items:[{label:"Shop",href:"#orders"},{label:"Orders",href:"#orders"},{label:"P-10004"}]}),Bubble:()=>(0,d.jsx)(Cr,{children:"The red looks heavy."}),Button:()=>(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(yt,{tone:"act",onRun:async()=>(await ai(900),"Saved"),children:"Save"}),(0,d.jsx)(yt,{onRun:async()=>{throw await ai(700),new Error("No connection")},children:"Fail"}),(0,d.jsx)(Ja,{icon:(0,d.jsx)(Po,{}),label:"Add page",reveal:!0})]}),"Button Group":()=>(0,d.jsxs)(Ls,{label:"Align",children:[(0,d.jsx)(yt,{children:"Left"}),(0,d.jsx)(yt,{children:"Center"}),(0,d.jsx)(yt,{children:"Right"})]}),Calendar:()=>(0,d.jsx)(Ko,{defaultValue:"2027-01-14"}),Card:()=>(0,d.jsxs)(Qo,{title:"Cotton rag",style:{background:"var(--sl-sheet)"},children:[(0,d.jsxs)("div",{className:"stocks","aria-hidden":!0,children:[(0,d.jsx)("i",{}),(0,d.jsx)("i",{}),(0,d.jsx)("i",{})]}),(0,d.jsxs)("div",{className:"spec",children:[(0,d.jsx)("span",{children:"Soft, uncoated"}),(0,d.jsx)(cn,{children:"300 gsm"})]})]}),Carousel:()=>(0,d.jsx)(Ks,{label:"Papers",itemWidth:180,children:["Newsprint","Cotton rag","Card","Tracing"].map(e=>(0,d.jsx)(Qo,{title:e,children:(0,d.jsx)("span",{className:"soft",children:"Sample sheet"})},e))}),Chart:()=>(0,d.jsx)($o,{title:"Sheets per day",data:Nd,height:110}),Checkbox:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)(Nn,{defaultChecked:!0,hint:"One PDF by email",children:"Send a proof"}),(0,d.jsx)(Nn,{indeterminate:!0,children:"Some rows"})]}),"Code Block":()=>(0,d.jsx)(lt,{title:"Terminal",code:"npx shadcn add @slat/select"}),Collapsible:()=>(0,d.jsx)(ir,{label:"Shipping notes",children:"Leave it with the front desk."}),Combobox:()=>(0,d.jsx)(io,{label:"Customer",options:mo,defaultValue:"c42",rows:4}),Command:()=>(0,d.jsx)(ro,{label:"Commands",rows:4,placeholder:"Find an action or page",items:[{label:"Open orders",value:"orders",hint:"Page",icon:(0,d.jsx)(sd,{}),onSelect:()=>{location.hash="orders"}},{label:"Install Slat",value:"install",hint:"Page",icon:(0,d.jsx)(Yp,{}),onSelect:()=>{location.hash="install"}},...wr.map(e=>({...e,value:e.label,hint:"Proof"}))]}),"Context Menu":()=>(0,d.jsx)(Gs,{label:"Proof actions",items:wr,children:(0,d.jsxs)("div",{tabIndex:0,className:"target",role:"group","aria-label":"Proof 3, right-click for actions",children:[(0,d.jsx)(Xo,{size:24}),(0,d.jsxs)("span",{children:["Proof 03.pdf",(0,d.jsx)("small",{children:"Right-click or tap the menu"})]}),(0,d.jsx)(Ja,{icon:(0,d.jsx)(Fp,{}),label:"Proof menu",onClick:e=>e.currentTarget.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0}))})]})}),"Data Table":()=>(0,d.jsx)(Ia,{label:"Recent orders",rows:YE,rowKey:xh,height:"calc(42px + 3 * var(--sl-table-row,48px))",minWidth:232,columns:JE,detail:e=>(0,d.jsxs)("p",{children:[e.copies," copies, due ",li(e.due)]}),detailHeight:48}),"Time Input":()=>(0,d.jsx)(Fo,{label:"Pickup time",defaultValue:"14:30"}),"Date Picker":()=>(0,d.jsx)(vr,{label:"Due",defaultValue:"2027-01-14"}),Dialog:()=>(0,d.jsx)(gh,{kind:"Dialog"}),Sheet:()=>(0,d.jsx)(gh,{kind:"Sheet"}),Drawer:()=>(0,d.jsx)(gh,{kind:"Drawer"}),Direction:()=>(0,d.jsx)(au,{dir:"rtl",children:(0,d.jsx)(ni,{label:"\u062D\u062C\u0645",options:Gn("\u0635\u063A\u064A\u0631","\u0645\u062A\u0648\u0633\u0637","\u0643\u0628\u064A\u0631")})}),"Dropdown Menu":()=>(0,d.jsx)(bl,{label:"Actions",items:wr}),Empty:()=>(0,d.jsx)(Sa,{title:"No proofs yet",children:(0,d.jsx)("p",{children:"Upload a PDF to make the first one."})}),Field:()=>(0,d.jsx)(zt,{label:"Name",hint:"As it appears on the label",children:(0,d.jsx)(be,{defaultValue:"Linden Press",maxLength:30})}),"Hover Card":()=>(0,d.jsx)(Hs,{before:"Checked by ",label:"Mara Hoti",children:(0,d.jsx)(aa,{before:(0,d.jsx)(Un,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),Input:()=>(0,d.jsxs)("div",{className:"stack pairs",children:[(0,d.jsx)(zt,{label:"Email",error:"Add an @, like mara@example.com",children:(0,d.jsx)(be,{defaultValue:"mara.example.com"})}),(0,d.jsx)(zt,{label:"Password",children:(0,d.jsx)(be,{type:"password",defaultValue:"linden-press",autoComplete:"off"})})]}),"Input Group":()=>(0,d.jsx)(ur,{"aria-label":"Price",defaultValue:"340",after:(0,d.jsx)("span",{children:"euro"})}),"Input OTP":()=>(0,d.jsx)(cr,{"aria-label":"Code",defaultValue:"402"}),Item:()=>(0,d.jsx)(aa,{before:(0,d.jsx)(Un,{name:"Press Room"}),title:"Press Room",hint:"4 jobs waiting",after:(0,d.jsx)(yt,{children:"Open"})}),Kbd:()=>(0,d.jsxs)("p",{children:[(0,d.jsx)(yr,{children:"Ctrl"})," ",(0,d.jsx)(yr,{children:"K"})," opens search"]}),Label:()=>(0,d.jsxs)("div",{className:"stack tightly",children:[(0,d.jsx)(Ps,{htmlFor:"lbl",children:"Copies"}),(0,d.jsx)(be,{id:"lbl",defaultValue:"40"})]}),Marker:()=>(0,d.jsx)(lu,{children:"Mara joined"}),Menubar:()=>(0,d.jsx)(qs,{label:"File",menus:[{label:"File",items:wr.slice(0,2)},{label:"Edit",items:wr}]}),Message:()=>(0,d.jsx)(Fa,{from:"Mara Hoti",time:"14:02",children:"The red looks heavy."}),"Message Scroller":()=>(0,d.jsx)(GE,{}),"Native Select":()=>(0,d.jsx)(pr,{"aria-label":"City",options:Gn("Tirana","Durres","Vlore")}),"Navigation Menu":()=>(0,d.jsx)(Fs,{label:"Site",items:[{label:"Home",href:"#components",current:!0},{label:"Papers",links:[{label:"Cotton rag",href:"#components",hint:"300 gsm"},{label:"Card",href:"#components",hint:"250 gsm"}]},{label:"Help",href:"#install"}]}),Pagination:()=>(0,d.jsx)(gr,{pages:9}),Popover:()=>(0,d.jsx)(jo,{before:"Paper is ",label:"300 gsm",children:(0,d.jsx)("p",{children:"That is about as thick as a postcard."})}),Progress:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)(ta,{label:"Blue plate",value:64}),(0,d.jsx)(ta,{label:"Connecting"})]}),Questionnaire:()=>(0,d.jsx)(Wo,{onDone:()=>En("Answers saved."),defaultValue:{a:"Poster"},questions:[{id:"a",ask:"What are you printing?",options:Gn("Poster","Book","Card")},{id:"b",ask:"How soon?",options:Gn("This week","Next week","No rush")}]}),"Radio Group":()=>(0,d.jsx)(Yo,{label:"Speed",defaultValue:"n",options:[{value:"n",label:"Normal",hint:"5 days"},{value:"f",label:"Fast",hint:"2 days, costs 20 euro more"}]}),Resizable:()=>(0,d.jsx)("div",{className:"mini",children:(0,d.jsx)(Js,{label:"Panes",start:(0,d.jsx)("div",{className:"pane",children:"Files"}),end:(0,d.jsx)("div",{className:"pane",children:"Preview"})})}),"Scroll Area":()=>(0,d.jsx)(nu,{label:"Notes",className:"sl-sheet passes",children:Array.from({length:9},(e,t)=>(0,d.jsxs)("p",{children:["Pass ",t+1," checked"]},t))}),Select:()=>(0,d.jsx)(ni,{label:"Size",options:Gn("Small","Medium","Large"),defaultValue:"Medium"}),Separator:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)("span",{children:"Above"}),(0,d.jsx)(eu,{}),(0,d.jsx)("span",{children:"Below"})]}),Sidebar:()=>(0,d.jsx)("div",{className:"mini",children:(0,d.jsx)(Ys,{label:"Example",defaultFolded:!1,groups:[{items:[{label:"Orders",href:"#orders"},{label:"Components",href:"#components",current:!0}]}]})}),Skeleton:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)(Zo,{width:"60%"}),(0,d.jsx)(Zo,{}),(0,d.jsx)(Zo,{width:"80%"})]}),Slider:()=>(0,d.jsx)(ya,{label:"Copies",min:0,max:500,step:10,defaultValue:180}),Spinner:()=>(0,d.jsx)(tu,{}),Switch:()=>(0,d.jsx)($t,{label:"Finish",off:"Matte finish",on:"Gloss finish"}),Table:()=>(0,d.jsxs)(Io,{"aria-label":"Papers",children:[(0,d.jsx)("thead",{children:(0,d.jsxs)("tr",{children:[(0,d.jsx)("th",{children:"Paper"}),(0,d.jsx)("th",{"data-num":!0,children:"Weight"})]})}),(0,d.jsxs)("tbody",{children:[(0,d.jsxs)("tr",{children:[(0,d.jsx)("td",{children:"Cotton rag"}),(0,d.jsx)("td",{"data-num":!0,children:"300 gsm"})]}),(0,d.jsxs)("tr",{children:[(0,d.jsx)("td",{children:"Card"}),(0,d.jsx)("td",{"data-num":!0,children:"250 gsm"})]})]})]}),Tabs:()=>(0,d.jsx)(Jo,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,d.jsx)("p",{children:"Second pass, three inks."})},{value:"d",label:"Delivery",content:(0,d.jsx)("p",{children:"Thursday morning."})},{value:"i",label:"Invoice",content:(0,d.jsx)("p",{children:"\u20AC340, due in 14 days."})}]}),Textarea:()=>(0,d.jsx)(zt,{label:"Notes",children:(0,d.jsx)(vl,{defaultValue:"Keep the red light."})}),Toast:()=>(0,d.jsx)(yt,{onClick:()=>En("Proof 4 moved to the archive.",{undo(){}}),children:"Report something"}),Toggle:()=>(0,d.jsx)(lo,{defaultPressed:!0,children:"Show grid"}),Form:()=>(0,d.jsx)(Nh,{start:{...Th,who:"c42",mail:"mara@example.com",paper:"Cotton",copies:180},onDone:(e,t)=>En(`Order placed for ${t}.`)}),"Multi Select":()=>(0,d.jsx)(va,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:Gn("Fold","Trim","Laminate","Round corners","Perforate","Number","Punch holes","Wrap")}),"Multi Combobox":()=>(0,d.jsx)(mr,{label:"Customers",options:mo,defaultValue:["c42","c7","c301"],rows:4}),"Date Range":()=>(0,d.jsx)(Cl,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}}),"Toggle Group":()=>(0,d.jsx)(fr,{label:"Inks",options:Gn("Blue","Red"),defaultValue:["Blue"]}),Tooltip:()=>(0,d.jsxs)("p",{children:["Weighs ",(0,d.jsx)(Bs,{text:"Grams per square metre",children:"300 gsm"}),", point at it"]}),Trace:()=>(0,d.jsx)(xl,{label:"Job",steps:LS}),Typography:()=>(0,d.jsxs)(Sr,{children:[(0,d.jsx)("h3",{children:"Keep the red light"}),(0,d.jsxs)("p",{children:["Heavy ink dries slowly. ",(0,d.jsx)("a",{href:"#install",children:"Read more"})]})]})},BS=({size:e=28})=>(0,d.jsx)("svg",{width:e,height:e,viewBox:"0 0 28 28","aria-hidden":"true",children:(0,d.jsx)("path",{fill:"currentColor",d:Zt([{x:1,y:3.5,w:18,h:10,r:5,k:7},{x:9,y:14.5,w:18,h:10,r:5,k:7}])})});function US({big:e}){let[t,n]=(0,ee.useState)(0),[a,l]=(0,ee.useState)(""),[o,i]=(0,ee.useState)([]),[r,s]=(0,ee.useState)({from:"",to:""}),u=t>0&&a&&o.length>0&&r.from;return(0,d.jsxs)("div",{className:"order",children:[(0,d.jsxs)(ei,{label:"Print order, as a sentence",children:["Print",(0,d.jsx)(Qa,{label:"Copies",placeholder:"how many",value:t?String(t):"",onValueChange:()=>{},children:(0,d.jsx)("div",{className:"blankpad",children:(0,d.jsx)(ya,{label:"Copies",min:0,max:500,step:10,value:t,onValueChange:n})})}),"posters on",(0,d.jsx)(Qa,{label:"Paper",placeholder:"which paper",value:a,onValueChange:l,options:[["cotton","300 gsm"],["newsprint","45 gsm"],["card","250 gsm"],["tracing paper","90 gsm"]].map(([c,p])=>({value:c,label:c,hint:p}))}),"then",(0,d.jsx)(Qa,{label:"Finishing",placeholder:"finish them",value:o,onValueChange:i,options:Gn("fold","trim","laminate","perforate")}),"and deliver",(0,d.jsx)(Qa,{label:"Delivery",placeholder:"on which days",value:r.from?r.from+r.to:"",say:()=>r.from===r.to?li(r.from):`${li(r.from)} to ${li(r.to)}`,onValueChange:()=>{},children:(0,d.jsx)("div",{className:"blankpad",children:(0,d.jsx)(Cl,{value:r,onValueChange:s,min:"2027-01-01"})})})]}),(0,d.jsxs)("div",{className:"order-end",children:[(0,d.jsx)(yt,{tone:"act",disabled:!u,onRun:async()=>(await ai(900),En("Your poster order was placed."),"Order placed"),children:"Place order"}),(0,d.jsx)("span",{children:u?"Reads right? Send it.":e?"Press the gray words to fill them in.":""})]})]})}function XE({go:e}){return(0,d.jsxs)("div",{className:"home",children:[(0,d.jsx)(wS,{children:(0,d.jsx)(US,{big:!0})}),(0,d.jsx)("section",{className:"band",children:(0,d.jsxs)("div",{className:"in rules",children:[(0,d.jsxs)("article",{className:"r1",children:[(0,d.jsx)("h2",{children:"Selections take color"}),(0,d.jsx)("p",{children:"Select a finish, then drag across the others to add them."}),(0,d.jsxs)("div",{children:[(0,d.jsx)(va,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:Gn("Fold","Trim","Laminate","Round corners","Perforate","Number")}),(0,d.jsx)(ya,{label:"Copies",max:500,step:10,defaultValue:220}),(0,d.jsx)($t,{label:"Send a proof",off:"Send a proof first",on:"Send a proof first",defaultChecked:!0})]})]}),(0,d.jsxs)("article",{className:"r2",children:[(0,d.jsx)("h2",{children:"Neighbors join"}),(0,d.jsx)("p",{children:"Pick a start and end date to join the days in between."}),(0,d.jsx)("div",{children:(0,d.jsx)(Cl,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}})})]}),(0,d.jsxs)("article",{className:"r3",children:[(0,d.jsx)("h2",{children:"What opens stays attached"}),(0,d.jsx)("p",{children:"Menus and lists grow out of the thing you pressed, as one shape. You never lose track of where something came from."}),(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(bl,{label:"Actions",icon:(0,d.jsx)(or,{}),items:wr}),(0,d.jsx)(jo,{before:"Checked by ",label:"Mara Hoti",children:(0,d.jsx)(aa,{before:(0,d.jsx)(Un,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),(0,d.jsx)("div",{className:"w200",children:(0,d.jsx)(yl,{label:"Paper",placeholder:"Choose a paper",options:Gn("Newsprint","Cotton","Card","Tracing","Kraft")})})]})]})]})}),(0,d.jsx)("section",{className:"band tintband",children:(0,d.jsxs)("div",{className:"in formshow",children:[(0,d.jsxs)("div",{className:"say",children:[(0,d.jsx)("h2",{children:"Forms people finish"}),(0,d.jsx)("p",{children:"Every good answer joins the one before it. What\u2019s left stays gray, and a mistake stands apart in red with the fix in plain words."}),(0,d.jsxs)("ul",{children:[(0,d.jsx)("li",{children:"Errors wait until someone leaves the field"}),(0,d.jsx)("li",{children:"The footer names what\u2019s missing and takes you there"}),(0,d.jsx)("li",{children:"Fields can appear when they\u2019re needed: choose Courier"})]})]}),(0,d.jsx)(Nh,{start:{...Th,who:"c42",mail:"mara@example.com",paper:"Cotton"},onDone:(t,n)=>En(`Order placed for ${n}.`)})]})}),(0,d.jsx)("section",{className:"band",children:(0,d.jsxs)("div",{className:"in",children:[(0,d.jsx)("h2",{children:"Explore 10,000 orders"}),(0,d.jsx)("a",{className:"orders-link",href:"#orders",children:"Open the example app \u2197"}),(0,d.jsx)("p",{className:"lead",children:"Sort a column, select a batch, or open a row for details."}),(0,d.jsxs)("div",{className:"work",children:[(0,d.jsx)("div",{className:"tablecard",children:(0,d.jsx)(Ia,{label:"Orders",rows:Td,columns:jE,rowKey:xh,selectable:!0,defaultSelected:new Set(["P-10002","P-10003","P-10004"]),height:"100%",minWidth:574,compact:qS,detailHeight:64,detail:t=>(0,d.jsxs)("p",{className:"soft",children:[t.copies," copies of ",t.item.toLowerCase(),", due ",li(t.due),"."]})})}),(0,d.jsxs)("div",{className:"sidecards",children:[(0,d.jsx)("div",{className:"card",children:(0,d.jsx)(Jo,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,d.jsx)("p",{children:"Second pass, three inks. Mara has checked the red."})},{value:"d",label:"Delivery",content:(0,d.jsx)("p",{children:"Bike courier, Thursday morning. Leave it with the front desk."})},{value:"i",label:"Invoice",content:(0,d.jsx)("p",{children:"\u20AC340, due in 14 days."})}]})}),(0,d.jsx)("div",{className:"card",children:(0,d.jsx)($o,{title:"Sheets per day",data:Nd,height:128})})]})]})]})}),(0,d.jsx)("section",{className:"band endband",children:(0,d.jsxs)("div",{className:"in",children:[(0,d.jsx)("h2",{children:"Take it apart. It\u2019s yours."}),(0,d.jsx)("p",{className:"lead",children:"React and TypeScript source in your project, one accent color to set, and nothing else to install."}),(0,d.jsxs)("div",{className:"endrow",children:[(0,d.jsx)(lt,{title:"Terminal",code:"npx shadcn add @slat/all"}),(0,d.jsx)(yt,{onClick:()=>e("install"),children:"How to install"})]})]})})]})}var qS=e=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("b",{className:"strong",children:e.customer}),(0,d.jsx)(cn,{tone:Ch[e.status],children:e.status}),(0,d.jsx)("span",{className:"soft",children:e.item}),(0,d.jsx)("span",{children:Rd(e.total)})]}),jE=[{key:"id",header:"Order",width:"100px",sort:e=>e.id,cell:e=>(0,d.jsx)("b",{className:"strong",children:e.id})},{key:"c",header:"Customer",width:"minmax(130px, 1fr)",sort:e=>e.customer,cell:e=>e.customer},{key:"s",header:"Status",width:"116px",sort:e=>e.status,cell:e=>(0,d.jsx)(cn,{tone:Ch[e.status],children:e.status})},{key:"t",header:"Total",width:"116px",num:!0,sort:e=>e.total,cell:e=>Rd(e.total)}],YE=Td.slice(0,40),JE=[{key:"id",header:"Order",width:"96px",sort:e=>e.id,cell:e=>(0,d.jsx)("b",{className:"strong",children:e.id})},{key:"t",header:"Total",num:!0,sort:e=>e.total,cell:e=>Rd(e.total)}],IE=()=>(0,d.jsxs)("div",{className:"page",children:[(0,d.jsxs)(Sr,{children:[(0,d.jsx)("h1",{children:"Install"}),(0,d.jsxs)("p",{children:["Slat is source code you own. Host the ",(0,d.jsx)("code",{children:"registry"})," folder from the download anywhere, then point your project at it."]})]}),(0,d.jsxs)("div",{className:"steps",children:[(0,d.jsx)(lt,{title:"components.json",code:`"registries": {
  "@slat": "https://your-site.com/slat/{name}.json"
}`}),(0,d.jsx)(lt,{title:"Add components",code:`npx shadcn add @slat/select
npx shadcn add @slat/data-table
npx shadcn add @slat/all`}),(0,d.jsx)(lt,{title:"Your root layout",code:`import "@/components/slat/slat.css"

<html data-style="paper">
<body className="sl" data-density="default" data-finish="matte">`}),(0,d.jsx)(lt,{title:"Make it yours",code:`:root {
  --sl-hue: 155;
  --sl-chroma: .72;
  --sl-r-card: 22px;
}`}),(0,d.jsx)(lt,{title:"A form",code:xd("Form")}),(0,d.jsx)(lt,{title:"Rust engine, optional",code:`import { loadRustEngine } from "@/components/slat/core"

loadRustEngine(fetch("/engine.wasm"))`})]})]}),HS=["home","components","orders","install"],KE={home:"Overview",components:"Library",orders:"Example app",install:"Install"},vh=[["Violet",288,1],["Cobalt",264,1],["Rose",5,.95],["Orange",42,.85],["Green",155,.72],["Ink",270,0]],Sh={get(){try{return JSON.parse(localStorage.getItem("slat")??"{}")}catch{return{}}},set(e){try{localStorage.setItem("slat",JSON.stringify(e))}catch{}}};function FE({saved:e}){let t=()=>location.hash.slice(1),[n,a]=(0,ee.useState)(t),l=(0,ee.useRef)(null),[o="",i=""]=n.split("/"),r=HS.includes(o)?o:Object.hasOwn(Md,o)?"components":"home",[s,u]=(0,ee.useState)(()=>e.dark??(document.documentElement.dataset.theme?document.documentElement.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches)),[c,p]=(0,ee.useState)(e.style??"paper"),[f,m]=(0,ee.useState)(e.density??(e.tight?"compact":"default")),[v,T]=(0,ee.useState)(e.finish??"matte"),[N,h]=(0,ee.useState)(e.position??"bottom-right"),[b,C]=(0,ee.useState)(!1),y=(0,ee.useRef)(null),[E,R]=(0,ee.useState)(vh.some(S=>S[0]===e.accent)?e.accent:"Cobalt");(0,ee.useEffect)(()=>{let S=()=>a(t());return addEventListener("hashchange",S),()=>removeEventListener("hashchange",S)},[]),(0,ee.useLayoutEffect)(()=>{l.current?.scrollTo(0,0)},[n]),(0,ee.useLayoutEffect)(()=>{let S=document.documentElement;S.dataset.still="";let x=setTimeout(()=>{delete S.dataset.still},60);return()=>clearTimeout(x)},[s,E]),(0,ee.useLayoutEffect)(()=>{let S=document.documentElement,[,x,B]=vh.find(D=>D[0]===E);S.dataset.style=c,S.dataset.theme=s?"dark":"light",S.dataset.density=f,S.dataset.finish=v,E==="Ink"?(S.dataset.accent="ink",S.style.removeProperty("--sl-hue"),S.style.removeProperty("--sl-chroma")):(delete S.dataset.accent,S.style.setProperty("--sl-hue",String(x)),S.style.setProperty("--sl-chroma",String(B))),window.claude?.hot?.snapshot?.(()=>({dark:s,density:f,finish:v,position:N,accent:E,style:c}))},[s,f,v,N,E,c]),(0,ee.useEffect)(()=>{let S=new MutationObserver(()=>{let x=document.documentElement.dataset.theme;x&&u(x==="dark")});return S.observe(document.documentElement,{attributeFilter:["data-theme"]}),()=>S.disconnect()},[]);let A=S=>Sh.set({...Sh.get(),...S}),M=(0,ee.useCallback)(S=>{location.hash=S},[]),g=(0,d.jsx)("span",{className:"swatch"});return(0,d.jsxs)("div",{className:"site","data-view":r,children:[(0,d.jsxs)("header",{className:"nav",children:[(0,d.jsxs)("a",{className:"logo",href:"#home","aria-label":"Slat, overview",children:[(0,d.jsx)(BS,{}),(0,d.jsx)("b",{children:"Slat"})]}),(0,d.jsxs)("nav",{"aria-label":"Main",className:"links",children:[(0,d.jsx)(tt,{one:!0,at:r}),HS.map(S=>(0,d.jsx)("a",{href:`#${S}`,"data-fuse":S===r,"aria-current":S===r?"page":void 0,children:S==="orders"?(0,d.jsxs)(d.Fragment,{children:["Example",(0,d.jsx)("span",{className:"ex",children:"\xA0app"})]}):KE[S]},S))]}),(0,d.jsxs)("div",{className:"look",children:[(0,d.jsx)(Ja,{ref:y,icon:(0,d.jsx)(Os,{size:20}),label:"Appearance","aria-expanded":b,"aria-haspopup":"dialog",onClick:()=>C(!b)}),(0,d.jsx)(rt,{anchor:y,open:b,onClose:()=>C(!1),copy:(0,d.jsx)(Os,{size:20}),align:"end",label:"Appearance",role:"dialog",focus:!0,children:(0,d.jsxs)("div",{className:"appearance",children:[(0,d.jsx)("strong",{children:"Style"}),(0,d.jsx)(ni,{label:"Style",value:c,onValueChange:S=>{p(S),A({style:S})},options:[{value:"paper",label:"Paper"},{value:"classic",label:"Classic"}]}),(0,d.jsx)("strong",{children:"Density"}),(0,d.jsx)(ni,{label:"Density",value:f,onValueChange:S=>{m(S),A({density:S})},options:["Compact","Default","Spacious"].map(S=>({value:S.toLowerCase(),label:S}))}),(0,d.jsx)("strong",{children:"Finish"}),(0,d.jsx)(ni,{label:"Finish",value:v,onValueChange:S=>{T(S),A({finish:S})},options:[{value:"matte",label:"Matte"},{value:"glossy",label:"Glossy"}]}),(0,d.jsx)("strong",{children:"Notifications"}),(0,d.jsx)("div",{className:"positions",children:["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"].map(S=>(0,d.jsx)("button",{type:"button","aria-pressed":N===S,"aria-label":S.replace("-"," "),onClick:()=>{h(S),A({position:S}),En("Notifications appear here.")},children:(0,d.jsx)("i",{})},S))})]})}),(0,d.jsx)(bl,{iconOnly:!0,align:"end",label:`Accent color, ${E}`,icon:g,items:vh.map(([S,x,B])=>({label:S,icon:(0,d.jsx)("span",{className:"swatch",style:{"--h":x,"--c":B},"data-ink":S==="Ink"||void 0,"data-own":!0}),onSelect:()=>{R(S),A({accent:S})}}))}),(0,d.jsx)(Ja,{icon:s?(0,d.jsx)(Ip,{}):(0,d.jsx)(Jp,{}),label:s?"Use light theme":"Use dark theme",onClick:()=>{u(!s),A({dark:!s})}})]})]}),(0,d.jsx)("main",{ref:l,children:r==="home"?(0,d.jsx)(XE,{go:M}):r==="components"?(0,d.jsx)(AS,{section:o,item:i,children:(0,d.jsx)(NS,{examples:PE,Mark:BS})},n):r==="orders"?(0,d.jsx)(qE,{density:f,go:M}):(0,d.jsx)(IE,{})}),(0,d.jsx)(lh,{position:N})]})}qp(Uint8Array.from(atob("AGFzbQEAAAABFwNgAAF/YAR/f31/AX9gB39/f399fX0AAwsKAAAAAAABAAAAAgUDAQAIBggBfwFBkPgfCwdFCwZtZW1vcnkCAAF4AAABdgABAXQAAgFrAAMBYwAEBHN0ZXAABQVib3hlcwAGBWh1bGxzAAcFY2VsbHMACAVmaWVsZAAJCsULCggAQYCIgIAACwgAQYCIgoAACwgAQYCIhIAACwgAQYCIhoAACwgAQYCIiIAAC7EEBQZ/AXsDfwJ7An1BACEEAkAgAUGAwAAgAUGAwABJGyIFIABNDQAgA0UNACAAQQJ0IQYgBSAAayIHQXxxIgggAGohCSACIAOzlSIC/RMhCkEAIQsgB0EESSEMA0AgACENAkACQCAMDQAgBiEBIAghDQNAIAFBgIiCgABqIgQgBP0AAgAiDiAKIAFBgIiEgABq/QACACABQYCIgIAAaiIE/QACACIP/eUBIAFBgIiGgABq/QACAP3mASAOIAFBgIiIgABq/QACAP3mAf3lAf3mAf3kASIO/QsCACAEIA8gCiAO/eYB/eQB/QsCACABQRBqIQEgDUF8aiINDQALIAkhDSAHIAhGDQELIA1BAnQhASAFIA1rIQ0DQCABQYCIgoAAaiIEIAQqAgAiECACIAFBgIiEgABqKgIAIAFBgIiAgABqIgQqAgAiEZMgAUGAiIaAAGoqAgCUIBAgAUGAiIiAAGoqAgCUk5SSIhA4AgAgBCARIAIgEJSSOAIAIAFBBGohASANQX9qIg0NAAsLIAtBAWoiCyADRw0ACyAAQQJ0IQFBACEEA0ACQAJAAkAgAUGAiIKAAGoiDSoCACICQwrXo7xeRQ0AIAJDCtejPF1FDQAgAUGAiISAAGoqAgAiECABQYCIgIAAaiILKgIAkyICQ28SAztdRQ0AIAJDbxIDu14NAQsgBEEBaiEEDAELIA1BADYCACALIBA4AgALIAFBBGohASAHQX9qIgcNAAsLIAQLCABBgIiKgAALCABBgLiKgAALCABBgPiLgAALxwYHAXsCfwF9AX8DewJ/BHsCQCADRQ0AIABBgAJLDQAgAUGACEsNACADIAJsQYCABEsNACACRQ0AIAT9E/0MAAAAAAAAgD8AAABAAABAQP3mASEHQQAhCANAIAggAmwhCSAIsyAElCAGkiEKQQAhCwNAIAcgC7MgBJQgBZL9E/3kASEM/QwAJHRJACR0SQAkdEkAJHRJIg0hDgJAIABFDQD9DAAkdEkAJHRJACR0SQAkdEkhDkGAiIqAACEPIAAhEANAIA4gD0EQav0JAgAiESAMIA/9CQIA/eUB/eABIA9BCGr9CQIA/eUB/eQBIhIgESAKIA9BBGoqAgCT/RP94AEgD0EMav0JAgD95QH95AEiE/3pAf0MAAAAAAAAAAAAAAAAAAAAACIU/egBIBIgFP3pASISIBL95gEiEiATIBT96QEiEyAT/eYBIhP95AH94wH9DOJ6FD/iehQ/4noUP+J6FD/95gEgEiAS/eYBIBMgE/3mAf3kAf3jAf3jAf0MPQrXPj0K1z49Ctc+PQrXPv3mAf3kAf3kASAR/eUBIhH96AEgD0EUav0JAgAiEiAOIBH95QH94AH95QEgFP3pASIUIBT95gEgEv3nAf0MAACAvgAAgL4AAIC+AACAvv3mAf3kASEOIA9BGGohDyAQQX9qIhANAAsLAkAgAUUNAP0MACR0SQAkdEkAJHRJACR0SSENQYC4ioAAIQ8gASEQA0AgDSAPQRBq/QkCACIUIAwgD/0JAgD95QH94AEgD0EIav0JAgD95QH95AEiEiAUIAogD0EEaioCAJP9E/3gASAPQQxq/QkCAP3lAf3kASIT/ekB/QwAAAAAAAAAAAAAAAAAAAAAIhH96AEgEiAR/ekBIhIgEv3mASISIBMgEf3pASIRIBH95gEiEf3kAf3jAf0M4noUP+J6FD/iehQ/4noUP/3mASASIBL95gEgESAR/eYB/eQB/eMB/eMB/Qw9Ctc+PQrXPj0K1z49Ctc+/eYB/eQB/eQBIBT95QH96AEhDSAPQRhqIQ8gEEF/aiIQDQALCyALIAlqQQJ0QYD4i4AAaiAOIA396QH9CwIAIAtBBGoiCyACSQ0ACyAIQQFqIgggA0cNAAsLCw=="),e=>e.charCodeAt(0)));var QE=(0,_S.createRoot)(document.getElementById("root")),yh=window.claude?.hot,VS=e=>QE.render((0,d.jsx)(FE,{saved:{...Sh.get(),...e}}));yh?.ready?yh.ready(VS):VS(yh?.data);})();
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
