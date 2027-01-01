"use strict";(()=>{var wS=Object.create;var yd=Object.defineProperty;var MS=Object.getOwnPropertyDescriptor;var RS=Object.getOwnPropertyNames;var AS=Object.getPrototypeOf,kS=Object.prototype.hasOwnProperty;var OS=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(a){throw n=[a],a}};var Na=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Sd=(e,t)=>{for(var n in t)yd(e,n,{get:t[n],enumerable:!0})},DS=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of RS(t))!kS.call(e,l)&&l!==n&&yd(e,l,{get:()=>t[l],enumerable:!(a=MS(t,l))||a.enumerable});return e};var U=(e,t,n)=>(n=e!=null?wS(AS(e)):{},DS(t||!e||!e.__esModule?yd(n,"default",{value:e,enumerable:!0}):n,e));var le,_=OS(()=>{le={api:{Button:`export declare function Button({ tone, icon, onRun, onClick, className, children, disabled, ...rest }: ButtonProps): React.JSX.Element;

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


export type ToastPosition = \`\${"top" | "bottom"}-\${"left" | "center" | "right"}\`;`,Sentence:`export declare function Sentence({ children, label }: {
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
}`}}});var wh=Na(ae=>{"use strict";_();var Td=Symbol.for("react.transitional.element"),BS=Symbol.for("react.portal"),HS=Symbol.for("react.fragment"),VS=Symbol.for("react.strict_mode"),_S=Symbol.for("react.profiler"),LS=Symbol.for("react.consumer"),US=Symbol.for("react.context"),GS=Symbol.for("react.forward_ref"),qS=Symbol.for("react.suspense"),XS=Symbol.for("react.memo"),vh=Symbol.for("react.lazy"),PS=Symbol.for("react.activity"),jS=Symbol.for("react.view_transition"),ph=Symbol.iterator;function YS(e){return e===null||typeof e!="object"?null:(e=ph&&e[ph]||e["@@iterator"],typeof e=="function"?e:null)}var yh={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Sh=Object.assign,Ch={};function ti(e,t,n){this.props=e,this.context=t,this.refs=Ch,this.updater=n||yh}ti.prototype.isReactComponent={};ti.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ti.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function xh(){}xh.prototype=ti.prototype;function Nd(e,t,n){this.props=e,this.context=t,this.refs=Ch,this.updater=n||yh}var Ed=Nd.prototype=new xh;Ed.constructor=Nd;Sh(Ed,ti.prototype);Ed.isPureReactComponent=!0;var hh=Array.isArray;function xd(){}var Ue={H:null,A:null,T:null,S:null},Th=Object.prototype.hasOwnProperty;function wd(e,t,n){var a=n.ref;return{$$typeof:Td,type:e,key:t,ref:a!==void 0?a:null,props:n}}function JS(e,t){return wd(e.type,t,e.props)}function Md(e){return typeof e=="object"&&e!==null&&e.$$typeof===Td}function KS(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var gh=/\/+/g;function Cd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?KS(""+e.key):t.toString(36)}function IS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(xd,xd):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ei(e,t,n,a,l){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Td:case BS:i=!0;break;case vh:return i=e._init,ei(i(e._payload),t,n,a,l)}}if(i)return l=l(e),i=a===""?"."+Cd(e,0):a,hh(l)?(n="",i!=null&&(n=i.replace(gh,"$&/")+"/"),ei(l,t,n,"",function(u){return u})):l!=null&&(Md(l)&&(l=JS(l,n+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(gh,"$&/")+"/")+i)),t.push(l)),1;i=0;var r=a===""?".":a+":";if(hh(e))for(var s=0;s<e.length;s++)a=e[s],o=r+Cd(a,s),i+=ei(a,t,n,o,l);else if(s=YS(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,o=r+Cd(a,s++),i+=ei(a,t,n,o,l);else if(o==="object"){if(typeof e.then=="function")return ei(IS(e),t,n,a,l);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function su(e,t,n){if(e==null)return e;var a=[],l=0;return ei(e,a,"","",function(o){return t.call(n,o,l++)}),a}function QS(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var bh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Nh(e){var t=Ue.T,n={};n.types=t!==null?t.types:null,Ue.T=n;try{var a=e(),l=Ue.S;l!==null&&l(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(xd,bh)}catch(o){bh(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ue.T=t}}function Eh(e){var t=Ue.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Nh(Eh.bind(null,e))}var FS={map:su,forEach:function(e,t,n){su(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return su(e,function(){t++}),t},toArray:function(e){return su(e,function(t){return t})||[]},only:function(e){if(!Md(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ae.Activity=PS;ae.Children=FS;ae.Component=ti;ae.Fragment=HS;ae.Profiler=_S;ae.PureComponent=Nd;ae.StrictMode=VS;ae.Suspense=qS;ae.ViewTransition=jS;ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ue;ae.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ue.H.useMemoCache(e)}};ae.addTransitionType=Eh;ae.cache=function(e){return function(){return e.apply(null,arguments)}};ae.cacheSignal=function(){return null};ae.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Sh({},e.props),l=e.key;if(t!=null)for(o in t.key!==void 0&&(l=""+t.key),t)!Th.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(a[o]=t[o]);var o=arguments.length-2;if(o===1)a.children=n;else if(1<o){for(var i=Array(o),r=0;r<o;r++)i[r]=arguments[r+2];a.children=i}return wd(e.type,l,a)};ae.createContext=function(e){return e={$$typeof:US,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:LS,_context:e},e};ae.createElement=function(e,t,n){var a,l={},o=null;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)Th.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=t[a]);var i=arguments.length-2;if(i===1)l.children=n;else if(1<i){for(var r=Array(i),s=0;s<i;s++)r[s]=arguments[s+2];l.children=r}if(e&&e.defaultProps)for(a in i=e.defaultProps,i)l[a]===void 0&&(l[a]=i[a]);return wd(e,o,l)};ae.createRef=function(){return{current:null}};ae.forwardRef=function(e){return{$$typeof:GS,render:e}};ae.isValidElement=Md;ae.lazy=function(e){return{$$typeof:vh,_payload:{_status:-1,_result:e},_init:QS}};ae.memo=function(e,t){return{$$typeof:XS,type:e,compare:t===void 0?null:t}};ae.startTransition=Nh;ae.unstable_useCacheRefresh=function(){return Ue.H.useCacheRefresh()};ae.use=function(e){return Ue.H.use(e)};ae.useActionState=function(e,t,n){return Ue.H.useActionState(e,t,n)};ae.useCallback=function(e,t){return Ue.H.useCallback(e,t)};ae.useContext=function(e){return Ue.H.useContext(e)};ae.useDebugValue=function(){};ae.useDeferredValue=function(e,t){return Ue.H.useDeferredValue(e,t)};ae.useEffect=function(e,t){return Ue.H.useEffect(e,t)};ae.useEffectEvent=function(e){return Ue.H.useEffectEvent(e)};ae.useId=function(){return Ue.H.useId()};ae.useImperativeHandle=function(e,t,n){return Ue.H.useImperativeHandle(e,t,n)};ae.useInsertionEffect=function(e,t){return Ue.H.useInsertionEffect(e,t)};ae.useLayoutEffect=function(e,t){return Ue.H.useLayoutEffect(e,t)};ae.useMemo=function(e,t){return Ue.H.useMemo(e,t)};ae.useOptimistic=function(e,t){return Ue.H.useOptimistic(e,t)};ae.useReducer=function(e,t,n){return Ue.H.useReducer(e,t,n)};ae.useRef=function(e){return Ue.H.useRef(e)};ae.useState=function(e){return Ue.H.useState(e)};ae.useSyncExternalStore=function(e,t,n){return Ue.H.useSyncExternalStore(e,t,n)};ae.useTransition=function(){return Ue.H.useTransition()};ae.version="19.3.1"});var De=Na((H2,Mh)=>{"use strict";_();Mh.exports=wh()});var _h=Na(je=>{"use strict";_();function Od(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,l=e[a];if(0<uu(l,t))e[a]=t,e[n]=l,n=a;else break e}}function Ea(e){return e.length===0?null:e[0]}function du(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,l=e.length,o=l>>>1;a<o;){var i=2*(a+1)-1,r=e[i],s=i+1,u=e[s];if(0>uu(r,n))s<l&&0>uu(u,r)?(e[a]=u,e[s]=n,a=s):(e[a]=r,e[i]=n,a=i);else if(s<l&&0>uu(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function uu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}je.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Rh=performance,je.unstable_now=function(){return Rh.now()}):(Rd=Date,Ah=Rd.now(),je.unstable_now=function(){return Rd.now()-Ah});var Rh,Rd,Ah,Fa=[],xl=[],ZS=1,Gn=null,Jt=3,Dd=!1,xr=!1,Tr=!1,zd=!1,Dh=typeof setTimeout=="function"?setTimeout:null,zh=typeof clearTimeout=="function"?clearTimeout:null,kh=typeof setImmediate<"u"?setImmediate:null;function cu(e){for(var t=Ea(xl);t!==null;){if(t.callback===null)du(xl);else if(t.startTime<=e)du(xl),t.sortIndex=t.expirationTime,Od(Fa,t);else break;t=Ea(xl)}}function Bd(e){if(Tr=!1,cu(e),!xr)if(Ea(Fa)!==null)xr=!0,ai||(ai=!0,ni());else{var t=Ea(xl);t!==null&&Hd(Bd,t.startTime-e)}}var ai=!1,Nr=-1,Bh=5,Hh=-1;function Vh(){return zd?!0:!(je.unstable_now()-Hh<Bh)}function Ad(){if(zd=!1,ai){var e=je.unstable_now();Hh=e;var t=!0;try{e:{xr=!1,Tr&&(Tr=!1,zh(Nr),Nr=-1),Dd=!0;var n=Jt;try{t:{for(cu(e),Gn=Ea(Fa);Gn!==null&&!(Gn.expirationTime>e&&Vh());){var a=Gn.callback;if(typeof a=="function"){Gn.callback=null,Jt=Gn.priorityLevel;var l=a(Gn.expirationTime<=e);if(e=je.unstable_now(),typeof l=="function"){Gn.callback=l,cu(e),t=!0;break t}Gn===Ea(Fa)&&du(Fa),cu(e)}else du(Fa);Gn=Ea(Fa)}if(Gn!==null)t=!0;else{var o=Ea(xl);o!==null&&Hd(Bd,o.startTime-e),t=!1}}break e}finally{Gn=null,Jt=n,Dd=!1}t=void 0}}finally{t?ni():ai=!1}}}var ni;typeof kh=="function"?ni=function(){kh(Ad)}:typeof MessageChannel<"u"?(kd=new MessageChannel,Oh=kd.port2,kd.port1.onmessage=Ad,ni=function(){Oh.postMessage(null)}):ni=function(){Dh(Ad,0)};var kd,Oh;function Hd(e,t){Nr=Dh(function(){e(je.unstable_now())},t)}je.unstable_IdlePriority=5;je.unstable_ImmediatePriority=1;je.unstable_LowPriority=4;je.unstable_NormalPriority=3;je.unstable_Profiling=null;je.unstable_UserBlockingPriority=2;je.unstable_cancelCallback=function(e){e.callback=null};je.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Bh=0<e?Math.floor(1e3/e):5};je.unstable_getCurrentPriorityLevel=function(){return Jt};je.unstable_next=function(e){switch(Jt){case 1:case 2:case 3:var t=3;break;default:t=Jt}var n=Jt;Jt=t;try{return e()}finally{Jt=n}};je.unstable_requestPaint=function(){zd=!0};je.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Jt;Jt=e;try{return t()}finally{Jt=n}};je.unstable_scheduleCallback=function(e,t,n){var a=je.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:ZS++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>a?(e.sortIndex=n,Od(xl,e),Ea(Fa)===null&&e===Ea(xl)&&(Tr?(zh(Nr),Nr=-1):Tr=!0,Hd(Bd,n-a))):(e.sortIndex=l,Od(Fa,e),xr||Dd||(xr=!0,ai||(ai=!0,ni()))),e};je.unstable_shouldYield=Vh;je.unstable_wrapCallback=function(e){var t=Jt;return function(){var n=Jt;Jt=t;try{return e.apply(this,arguments)}finally{Jt=n}}}});var Uh=Na((U2,Lh)=>{"use strict";_();Lh.exports=_h()});var Xh=Na(Kt=>{"use strict";_();var $S=De();function qh(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Tl(){}var Wt={d:{f:Tl,r:function(){throw Error(qh(522))},D:Tl,C:Tl,L:Tl,m:Tl,X:Tl,S:Tl,M:Tl},p:0,findDOMNode:null},WS=Symbol.for("react.portal"),e1=Symbol.for("react.recoverable"),Gh=Symbol.for("react.optimistic_key");function t1(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:WS,key:a==null?null:a===Gh?Gh:""+a,children:e,containerInfo:t,implementation:n}}var Er=$S.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function fu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Wt;Kt.browser=function(e){return{$$typeof:e1,_reason:e}};Kt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(qh(299));return t1(e,t,null,n)};Kt.flushSync=function(e){var t=Er.T,n=Wt.p;try{if(Er.T=null,Wt.p=2,e)return e()}finally{Er.T=t,Wt.p=n,Wt.d.f()}};Kt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Wt.d.C(e,t))};Kt.prefetchDNS=function(e){typeof e=="string"&&Wt.d.D(e)};Kt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=fu(n,t.crossOrigin),l=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Wt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:o}):n==="script"&&Wt.d.X(e,{crossOrigin:a,integrity:l,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Kt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=fu(t.as,t.crossOrigin);Wt.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Wt.d.M(e)};Kt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=fu(n,t.crossOrigin);Wt.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Kt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=fu(t.as,t.crossOrigin);Wt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Wt.d.m(e)};Kt.requestFormReset=function(e){Wt.d.r(e)};Kt.unstable_batchedUpdates=function(e,t){return e(t)};Kt.useFormState=function(e,t,n){return Er.H.useFormState(e,t,n)};Kt.useFormStatus=function(){return Er.H.useHostTransitionStatus()};Kt.version="19.3.1"});var Vd=Na((P2,jh)=>{"use strict";_();function Ph(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ph)}catch(e){console.error(e)}}Ph(),jh.exports=Xh()});var ky=Na(Kc=>{"use strict";_();var Ct=Uh(),Ab=De(),n1=Vd();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function kb(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function fs(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Ob(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Db(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Yh(e){if(fs(e)!==e)throw Error(z(188))}function a1(e){var t=e.alternate;if(!t){if(t=fs(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return Yh(l),e;if(o===a)return Yh(l),t;o=o.sibling}throw Error(z(188))}if(n.return!==a.return)n=l,a=o;else{for(var i=!1,r=l.child;r;){if(r===n){i=!0,n=l,a=o;break}if(r===a){i=!0,a=l,n=o;break}r=r.sibling}if(!i){for(r=o.child;r;){if(r===n){i=!0,n=o,a=l;break}if(r===a){i=!0,a=o,n=l;break}r=r.sibling}if(!i)throw Error(z(189))}}if(n.alternate!==a)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function zb(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=zb(e),t!==null)return t;e=e.sibling}return null}function pn(e,t,n,a,l,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&pn(e.child,t,n,a,l,o))return!0;e=e.sibling}return!1}function Oo(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Jh(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Bb(e){var t=[null,null],n=Oo(e);return n===null||Hb(t,e,n.child,{foundSelf:!1}),t}function Hb(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Hb(e,t,n.child,a))return!0;n=n.sibling}return!1}function St(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var ci=null,hf=null;function l1(e,t,n){return e===n?!0:e===t?(ci=e,!0):!1}function o1(e,t,n){return e===n?(hf=e,!1):e===t?(hf!==null&&(ci=e),!0):!1}function Kh(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function gf(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var o=t;o;o=n(o))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var He=Object.assign,i1=Symbol.for("react.element"),mu=Symbol.for("react.transitional.element"),Dr=Symbol.for("react.portal"),di=Symbol.for("react.fragment"),Vb=Symbol.for("react.strict_mode"),bf=Symbol.for("react.profiler"),_b=Symbol.for("react.consumer"),Oa=Symbol.for("react.context"),wm=Symbol.for("react.forward_ref"),vf=Symbol.for("react.suspense"),yf=Symbol.for("react.suspense_list"),Mm=Symbol.for("react.memo"),Ml=Symbol.for("react.lazy"),Sf=Symbol.for("react.activity"),r1=Symbol.for("react.legacy_hidden"),s1=Symbol.for("react.memo_cache_sentinel"),Cf=Symbol.for("react.view_transition"),u1=Symbol.for("react.recoverable"),Ih=Symbol.iterator;function wr(e){return e===null||typeof e!="object"?null:(e=Ih&&e[Ih]||e["@@iterator"],typeof e=="function"?e:null)}var c1=Symbol.for("react.client.reference");function xf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===c1?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case di:return"Fragment";case bf:return"Profiler";case Vb:return"StrictMode";case vf:return"Suspense";case yf:return"SuspenseList";case Sf:return"Activity";case Cf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Dr:return"Portal";case Oa:return e.displayName||"Context";case _b:return(e._context.displayName||"Context")+".Consumer";case wm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Mm:return t=e.displayName||null,t!==null?t:xf(e.type)||"Memo";case Ml:t=e._payload,e=e._init;try{return xf(e(t))}catch{}}return null}var zr=Array.isArray,ee=Ab.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ne=n1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,vo={pending:!1,data:null,method:null,action:null},Tf=[],fi=-1;function La(e){return{current:e}}function Vt(e){0>fi||(e.current=Tf[fi],Tf[fi]=null,fi--)}function Xe(e,t){fi++,Tf[fi]=e.current,e.current=t}var Ha=La(null),Fr=La(null),Vl=La(null),Wu=La(null);function ec(e,t){switch(Xe(Vl,t),Xe(Fr,e),Xe(Ha,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?sb(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=sb(t),e=oy(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Vt(Ha),Xe(Ha,e)}function Di(){Vt(Ha),Vt(Fr),Vt(Vl)}function Nf(e){var t=e.memoizedState;t!==null&&(Xi._currentValue=t.memoizedState,Xe(Wu,e)),t=Ha.current;var n=oy(t,e.type);t!==n&&(Xe(Fr,e),Xe(Ha,n))}function tc(e){Fr.current===e&&(Vt(Ha),Vt(Fr)),Wu.current===e&&(Vt(Wu),Xi._currentValue=vo)}var _d,Qh;function El(e){if(_d===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);_d=t&&t[1]||"",Qh=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+_d+e+Qh}var Ld=!1;function Ud(e,t){if(!e||Ld)return"";Ld=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(v){var m=v}Reflect.construct(e,[],p)}else{try{p.call()}catch(v){m=v}p=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(v){m=v}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(v){if(v&&m&&typeof v.stack=="string")return[v.stack,m.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),i=o[0],r=o[1];if(i&&r){var s=i.split(`
`),u=r.split(`
`);for(l=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;l<u.length&&!u[l].includes("DetermineComponentFrameRoot");)l++;if(a===s.length||l===u.length)for(a=s.length-1,l=u.length-1;1<=a&&0<=l&&s[a]!==u[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==u[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==u[l]){var c=`
`+s[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=l);break}}}finally{Ld=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?El(n):""}function d1(e,t){switch(e.tag){case 26:case 27:case 5:return El(e.type);case 16:return El("Lazy");case 13:return e.child!==t&&t!==null?El("Suspense Fallback"):El("Suspense");case 19:return El("SuspenseList");case 0:case 15:return Ud(e.type,!1);case 11:return Ud(e.type.render,!1);case 1:return Ud(e.type,!0);case 31:return El("Activity");case 30:return El("ViewTransition");default:return""}}function Fh(e){try{var t="",n=null;do t+=d1(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ef=Object.prototype.hasOwnProperty,Rm=Ct.unstable_scheduleCallback,Gd=Ct.unstable_cancelCallback,f1=Ct.unstable_shouldYield,m1=Ct.unstable_requestPaint,Rn=Ct.unstable_now,p1=Ct.unstable_getCurrentPriorityLevel,Lb=Ct.unstable_ImmediatePriority,Ub=Ct.unstable_UserBlockingPriority,nc=Ct.unstable_NormalPriority,h1=Ct.unstable_LowPriority,Gb=Ct.unstable_IdlePriority,g1=Ct.log,b1=Ct.unstable_setDisableYieldValue,ms=null,An=null;function kl(e){if(typeof g1=="function"&&b1(e),An&&typeof An.setStrictMode=="function")try{An.setStrictMode(ms,e)}catch{}}var kn=Math.clz32?Math.clz32:S1,v1=Math.log,y1=Math.LN2;function S1(e){return e>>>=0,e===0?32:31-(v1(e)/y1|0)|0}var pu=256,hu=262144,gu=4194304;function mo(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Rc(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var r=a&134217727;return r!==0?(a=r&~o,a!==0?l=mo(a):(i&=r,i!==0?l=mo(i):n||(n=r&~e,n!==0&&(l=mo(n))))):(r=a&~o,r!==0?l=mo(r):i!==0?l=mo(i):n||(n=a&~e,n!==0&&(l=mo(n)))),l===0?0:t!==0&&t!==l&&(t&o)===0&&(o=l&-l,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:l}function ps(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function qb(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-kn(n),l=1<<a;t|=e[a],n&=~l}return t}function C1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xb(){var e=gu;return gu<<=1,(gu&62914560)===0&&(gu=4194304),e}function qd(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function hs(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function x1(e,t,n,a,l,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=i&~n;0<n;){var c=31-kn(n),p=1<<c;r[c]=0,s[c]=-1;var m=u[c];if(m!==null)for(u[c]=null,c=0;c<m.length;c++){var f=m[c];f!==null&&(f.lane&=-536870913)}n&=~p}a!==0&&Pb(e,a,0),o!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function Pb(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-kn(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function jb(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-kn(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function Yb(e,t){var n=t&-t;return n=(n&42)!==0?1:Am(n),(n&(e.suspendedLanes|t))!==0?0:n}function Am(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function km(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Jb(){var e=Ne.p;return e!==0?e:(e=window.event,e===void 0?32:My(e.type))}function Zh(e,t){var n=Ne.p;try{return Ne.p=e,t()}finally{Ne.p=n}}var ul=Math.random().toString(36).slice(2),Bt="__reactFiber$"+ul,hn="__reactProps$"+ul,Yi="__reactContainer$"+ul,$h="__reactEvents$"+ul,T1="__reactListeners$"+ul,N1="__reactHandles$"+ul,Wh="__reactResources$"+ul,gs="__reactMarker$"+ul,ac="__reactLoad$"+ul;function Ac(e){delete e[Bt],delete e[hn],delete e[T1],delete e[N1]}function go(e){var t;if(t=e[Bt])return t;for(var n=e.parentNode;n;){if(t=n[Yi]||n[Bt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=gb(e);e!==null;){if(n=e[Bt])return n;e=gb(e)}return t}e=n,n=e.parentNode}return null}function Ji(e){if(e=e[Bt]||e[Yi]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Br(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function xi(e){var t=e[Wh];return t||(t=e[Wh]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Rt(e){e[gs]=!0}function Kb(e){e[ac]=void 0}var Ib=new Set,Qb={};function Do(e,t){zi(e,t),zi(e+"Capture",t)}function zi(e,t){for(Qb[e]=t,e=0;e<t.length;e++)Ib.add(t[e])}var E1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),eg={},tg={};function w1(e){return Ef.call(tg,e)?!0:Ef.call(eg,e)?!1:E1.test(e)?tg[e]=!0:(eg[e]=!0,!1)}var xe=!1;function ng(){var e=xe;return xe=!1,e}function Bu(e,t,n){if(w1(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function bu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Za(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Nn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Fb(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function M1(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function wf(e){if(!e._valueTracker){var t=Fb(e)?"checked":"value";e._valueTracker=M1(e,t,""+e[t])}}function Zb(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Fb(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var R1=/[\n"\\]/g;function Yn(e){return e.replace(R1,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Mf(e,t,n,a,l,o,i,r){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Nn(t)):e.value!==""+Nn(t)&&(e.value=""+Nn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?Xd(e,Nn(e.value)):Xd(e,Nn(t)):n!=null?Xd(e,Nn(n)):a!=null&&e.removeAttribute("value"),l==null&&o!=null&&(e.defaultChecked=!!o),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+Nn(r):e.removeAttribute("name")}function $b(e,t,n,a,l,o,i,r){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){wf(e);return}n=n!=null?""+Nn(n):"",t=t!=null?""+Nn(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=r?e.checked:!!a,e.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),wf(e)}function Xd(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ti(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Nn(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Wb(e,t,n){if(t!=null&&(t=""+Nn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Nn(n):""}function ev(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(z(92));if(zr(a)){if(1<a.length)throw Error(z(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Nn(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),wf(e)}function Bi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var A1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ag(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||A1.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function tv(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",xe=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(ag(e,l,a),xe=!0)}else for(var o in t)t.hasOwnProperty(o)&&ag(e,o,t[o])}function Om(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var k1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),O1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hu(e){return O1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Da(){}var Rf=null;function Dm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mi=null,Ni=null;function lg(e){var t=Ji(e);if(t&&(e=t.stateNode)){var n=e[hn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Mf(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Yn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[hn]||null;if(!l)throw Error(z(90));Mf(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Zb(a)}break e;case"textarea":Wb(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ti(e,!!n.multiple,t,!1)}}}var Pd=!1;function nv(e,t,n){if(Pd)return e(t,n);Pd=!0;try{var a=e(t);return a}finally{if(Pd=!1,(mi!==null||Ni!==null)&&(Pc(),mi&&(t=mi,e=Ni,Ni=mi=null,lg(t),e)))for(t=0;t<e.length;t++)lg(e[t])}}function Zr(e,t){var n=e.stateNode;if(n===null)return null;var a=n[hn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var al=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Af=!1;if(al)try{li={},Object.defineProperty(li,"passive",{get:function(){Af=!0}}),window.addEventListener("test",li,li),window.removeEventListener("test",li,li)}catch{Af=!1}var li,Ol=null,zm=null,Vu=null;function av(){if(Vu)return Vu;var e,t=zm,n=t.length,a,l="value"in Ol?Ol.value:Ol.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(a=1;a<=i&&t[n-a]===l[o-a];a++);return Vu=l.slice(e,1<a?1-a:void 0)}function _u(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vu(){return!0}function og(){return!1}function an(e){function t(n,a,l,o,i){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(o):o[r]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?vu:og,this.isPropagationStopped=og,this}return He(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=vu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=vu)},persist:function(){},isPersistent:vu}),t}var Zl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kc=an(Zl),bs=He({},Zl,{view:0,detail:0}),D1=an(bs),jd,Yd,Mr,Oc=He({},bs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Mr&&(Mr&&e.type==="mousemove"?(jd=e.screenX-Mr.screenX,Yd=e.screenY-Mr.screenY):Yd=jd=0,Mr=e),jd)},movementY:function(e){return"movementY"in e?e.movementY:Yd}}),ig=an(Oc),z1=He({},Oc,{dataTransfer:0}),B1=an(z1),H1=He({},bs,{relatedTarget:0}),Jd=an(H1),V1=He({},Zl,{animationName:0,elapsedTime:0,pseudoElement:0}),_1=an(V1),L1=He({},Zl,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),U1=an(L1),G1=He({},Zl,{data:0}),rg=an(G1),q1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},X1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},P1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function j1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=P1[e])?!!t[e]:!1}function Bm(){return j1}var Y1=He({},bs,{key:function(e){if(e.key){var t=q1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_u(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?X1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bm,charCode:function(e){return e.type==="keypress"?_u(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_u(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),J1=an(Y1),K1=He({},Oc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sg=an(K1),I1=He({},Zl,{submitter:0}),Q1=an(I1),F1=He({},bs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bm}),Z1=an(F1),$1=He({},Zl,{propertyName:0,elapsedTime:0,pseudoElement:0}),W1=an($1),eC=He({},Oc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),tC=an(eC),nC=He({},Zl,{newState:0,oldState:0,source:0}),aC=an(nC),lC=[9,13,27,32],Hm=al&&"CompositionEvent"in window,_r=null;al&&"documentMode"in document&&(_r=document.documentMode);var oC=al&&"TextEvent"in window&&!_r,lv=al&&(!Hm||_r&&8<_r&&11>=_r),ug=" ",cg=!1;function ov(e,t){switch(e){case"keyup":return lC.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function iv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var pi=!1;function iC(e,t){switch(e){case"compositionend":return iv(t);case"keypress":return t.which!==32?null:(cg=!0,ug);case"textInput":return e=t.data,e===ug&&cg?null:e;default:return null}}function rC(e,t){if(pi)return e==="compositionend"||!Hm&&ov(e,t)?(e=av(),Vu=zm=Ol=null,pi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return lv&&t.locale!=="ko"?null:t.data;default:return null}}var sC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!sC[e.type]:t==="textarea"}function rv(e,t,n,a){mi?Ni?Ni.push(a):Ni=[a]:mi=a,t=Ec(t,"onChange"),0<t.length&&(n=new kc("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Lr=null,$r=null;function uC(e){ny(e,0)}function Dc(e){var t=Br(e);if(Zb(t))return e}function fg(e,t){if(e==="change")return t}var sv=!1;al&&(al?(Su="oninput"in document,Su||(Kd=document.createElement("div"),Kd.setAttribute("oninput","return;"),Su=typeof Kd.oninput=="function"),yu=Su):yu=!1,sv=yu&&(!document.documentMode||9<document.documentMode));var yu,Su,Kd;function mg(){Lr&&(Lr.detachEvent("onpropertychange",uv),$r=Lr=null)}function uv(e){if(e.propertyName==="value"&&Dc($r)){var t=[];rv(t,$r,e,Dm(e)),nv(uC,t)}}function cC(e,t,n){e==="focusin"?(mg(),Lr=t,$r=n,Lr.attachEvent("onpropertychange",uv)):e==="focusout"&&mg()}function dC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Dc($r)}function fC(e,t){if(e==="click")return Dc(t)}function mC(e,t){if(e==="input"||e==="change")return Dc(t)}function pC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Dn=typeof Object.is=="function"?Object.is:pC;function Wr(e,t){if(Dn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Ef.call(t,l)||!Dn(e[l],t[l]))return!1}return!0}function kf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function pg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function hg(e,t){var n=pg(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=pg(n)}}function cv(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?cv(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function dv(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=kf(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=kf(e.document)}return t}function Vm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var hC=al&&"documentMode"in document&&11>=document.documentMode,hi=null,Of=null,Ur=null,Df=!1;function gg(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Df||hi==null||hi!==kf(a)||(a=hi,"selectionStart"in a&&Vm(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ur&&Wr(Ur,a)||(Ur=a,a=Ec(Of,"onSelect"),0<a.length&&(t=new kc("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=hi)))}function co(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var gi={animationend:co("Animation","AnimationEnd"),animationiteration:co("Animation","AnimationIteration"),animationstart:co("Animation","AnimationStart"),transitionrun:co("Transition","TransitionRun"),transitionstart:co("Transition","TransitionStart"),transitioncancel:co("Transition","TransitionCancel"),transitionend:co("Transition","TransitionEnd")},Id={},fv={};al&&(fv=document.createElement("div").style,"AnimationEvent"in window||(delete gi.animationend.animation,delete gi.animationiteration.animation,delete gi.animationstart.animation),"TransitionEvent"in window||delete gi.transitionend.transition);function zo(e){if(Id[e])return Id[e];if(!gi[e])return e;var t=gi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fv)return Id[e]=t[n];return e}var mv=zo("animationend"),pv=zo("animationiteration"),hv=zo("animationstart"),gC=zo("transitionrun"),bC=zo("transitionstart"),vC=zo("transitioncancel"),gv=zo("transitionend"),bv=new Map,zf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");zf.push("scrollEnd");function fa(e,t){bv.set(e,t),Do(t,[e])}var yC=0;function ll(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=da.identifierPrefix;var n=yC++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function bg(e){if(e==null||typeof e=="string")return e;var t=null,n=Oi;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function cl(e,t){return e=bg(e),t=bg(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var lc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Xn=[],bi=0,_m=0;function zc(){for(var e=bi,t=_m=bi=0;t<e;){var n=Xn[t];Xn[t++]=null;var a=Xn[t];Xn[t++]=null;var l=Xn[t];Xn[t++]=null;var o=Xn[t];if(Xn[t++]=null,a!==null&&l!==null){var i=a.pending;i===null?l.next=l:(l.next=i.next,i.next=l),a.pending=l}o!==0&&vv(n,l,o)}}function Bc(e,t,n,a){Xn[bi++]=e,Xn[bi++]=t,Xn[bi++]=n,Xn[bi++]=a,_m|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Lm(e,t,n,a){return Bc(e,t,n,a),oc(e)}function Bo(e,t){return Bc(e,null,null,t),oc(e)}function vv(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(l=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,l&&t!==null&&(l=31-kn(n),e=o.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),o):null}function oc(e){if(50<Qr)throw Qr=0,Ku=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var vi={};function SC(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fn(e,t,n,a){return new SC(e,t,n,a)}function Um(e){return e=e.prototype,!(!e||!e.isReactComponent)}function tl(e,t){var n=e.alternate;return n===null?(n=fn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function yv(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Lu(e,t,n,a,l,o){var i=0;if(a=e,typeof a=="function")Um(a)&&(i=1);else if(typeof a=="string")i=Jx(e,n,Ha.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Sf:return e=fn(31,n,t,l),e.elementType=Sf,e.lanes=o,e;case di:return yo(n.children,l,o,t);case Vb:i=8,l|=24;break;case bf:return e=fn(12,n,t,l|2),e.elementType=bf,e.lanes=o,e;case vf:return e=fn(13,n,t,l),e.elementType=vf,e.lanes=o,e;case yf:return e=fn(19,n,t,l),e.elementType=yf,e.lanes=o,e;case r1:case Cf:return e=l|32,e=fn(30,n,t,e),e.elementType=Cf,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Oa:i=10;break e;case _b:i=9;break e;case wm:i=11;break e;case Mm:i=14;break e;case Ml:i=16,a=null;break e}i=29,n=Error(z(130,e===null?"null":typeof e,"")),a=null}return t=fn(i,n,t,l),t.elementType=e,t.type=a,t.lanes=o,t}function yo(e,t,n,a){return e=fn(7,e,a,t),e.lanes=n,e}function Qd(e,t,n){return e=fn(6,e,null,t),e.lanes=n,e}function Sv(e){var t=fn(18,null,null,0);return t.stateNode=e,t}function Fd(e,t,n){return t=fn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var vg=new WeakMap;function Jn(e,t){if(typeof e=="object"&&e!==null){var n=vg.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Fh(t)},vg.set(e,t),t)}return{value:e,source:t,stack:Fh(t)}}var yi=[],Si=0,ic=null,es=0,Pn=[],jn=0,Jl=null,za=1,Ba="";function Wa(e,t){yi[Si++]=es,yi[Si++]=ic,ic=e,es=t}function Cv(e,t,n){Pn[jn++]=za,Pn[jn++]=Ba,Pn[jn++]=Jl,Jl=e;var a=za;e=Ba;var l=32-kn(a)-1;a&=~(1<<l),n+=1;var o=32-kn(t)+l;if(30<o){var i=l-l%5;o=(a&(1<<i)-1).toString(32),a>>=i,l-=i,za=1<<32-kn(t)+l|n<<l|a,Ba=o+e}else za=1<<o|n<<l|a,Ba=e}function Hc(e){e.return!==null&&(Wa(e,1),Cv(e,1,0))}function Gm(e){for(;e===ic;)ic=yi[--Si],yi[Si]=null,es=yi[--Si],yi[Si]=null;for(;e===Jl;)Jl=Pn[--jn],Pn[jn]=null,Ba=Pn[--jn],Pn[jn]=null,za=Pn[--jn],Pn[jn]=null}function xv(e,t){Pn[jn++]=za,Pn[jn++]=Ba,Pn[jn++]=Jl,za=t.id,Ba=t.overflow,Jl=e}var At=null,qe=null,fe=!1,_l=null,Kn=!1,Bf=Error(z(519));function Kl(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ts(Jn(t,e)),Bf}function yg(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Bt]=e,t[hn]=a,n){case"dialog":pe("cancel",t),pe("close",t);break;case"iframe":case"object":case"embed":pe("load",t);break;case"video":case"audio":for(n=0;n<os.length;n++)pe(os[n],t);break;case"source":pe("error",t);break;case"img":case"image":case"link":pe("error",t),pe("load",t);break;case"details":pe("toggle",t);break;case"input":pe("invalid",t),$b(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":pe("invalid",t);break;case"textarea":pe("invalid",t),ev(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||ly(t.textContent,n)?(a.popover!=null&&(pe("beforetoggle",t),pe("toggle",t)),a.onScroll!=null&&pe("scroll",t),a.onScrollEnd!=null&&pe("scrollend",t),a.onClick!=null&&(t.onclick=Da),t=!0):t=!1,t||Kl(e,!0)}function rc(e){for(At=e.return;At;)switch(At.tag){case 5:case 31:case 13:Kn=!1;return;case 27:case 3:Kn=!0;return;default:At=At.return}}function oi(e){if(e!==At)return!1;if(!fe)return rc(e),fe=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||vm(e.type,e.memoizedProps)),n=!n),n&&qe&&Kl(e),rc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));qe=hb(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));qe=hb(e)}else t===27?(t=qe,$l(e.type)?(e=xm,xm=null,qe=e):qe=t):qe=At?In(e.stateNode.nextSibling):null;return!0}function To(){qe=At=null,fe=!1}function Zd(){var e=_l;return e!==null&&(cn===null?cn=e:cn.push.apply(cn,e),_l=null),e}function ts(e){_l===null?_l=[e]:_l.push(e)}var Hf=La(null),Ho=null,el=null;function Dl(e,t,n){Xe(Hf,t._currentValue),t._currentValue=n}function nl(e){e._currentValue=Hf.current,Vt(Hf)}function Uu(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Vf(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var o=l.dependencies;if(o!==null){var i=l.child;o=o.firstContext;e:for(;o!==null;){var r=o;o=l;for(var s=0;s<t.length;s++)if(r.context===t[s]){o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),Uu(o.return,n,e),a||(i=null);break e}o=r.next}}else if(l.tag===18){if(i=l.return,i===null)throw Error(z(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Uu(i,n,e),i=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,i=l.alternate,i!==null&&(i.lanes|=n),Uu(l.return,n,e),i=l.child,i=i!==null?i.sibling:null):i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===e){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}}function No(e,t,n,a){e=null;for(var l=t,o=!1;l!==null;){if(!o){if((l.flags&524288)!==0)o=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var i=l.alternate;if(i===null)throw Error(z(387));if(i=i.memoizedProps,i!==null){var r=l.type;Dn(l.pendingProps.value,i.value)||(e!==null?e.push(r):e=[r])}}else if(l===Wu.current){if(i=l.alternate,i===null)throw Error(z(387));i.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Xi):e=[Xi])}l=l.return}return e!==null&&Vf(t,e,n,a),t.flags|=262144,e!==null}function sc(e){for(e=e.firstContext;e!==null;){if(!Dn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Eo(e){Ho=e,el=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ht(e){return Tv(Ho,e)}function Cu(e,t){return Ho===null&&Eo(e),Tv(e,t)}function Tv(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},el===null){if(e===null)throw Error(z(308));el=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else el=el.next=t;return n}var CC=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},xC=Ct.unstable_scheduleCallback,TC=Ct.unstable_NormalPriority,pt={$$typeof:Oa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qm(){return{controller:new CC,data:new Map,refCount:0}}function vs(e){e.refCount--,e.refCount===0&&xC(TC,function(){e.controller.abort()})}function Sg(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var Hr=null;function NC(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Gr=null,_f=0,wo=0,Ei=null;function EC(e,t){if(Gr===null){var n=Gr=[];_f=0,wo=hp(),Ei={status:"pending",value:void 0,then:function(a){n.push(a)}}}return _f++,t.then(Cg,Cg),t}function Cg(){if(--_f===0&&(Hr=null,Gr!==null)){Ei!==null&&(Ei.status="fulfilled");var e=Gr;Gr=null,wo=0,Ei=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function wC(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var xg=ee.S;ee.S=function(e,t){if(q0=Rn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&EC(e,t),Hr!==null)for(var n=Ui;n!==null;)Sg(n,Hr),n=n.next;if(n=e.types,n!==null){for(var a=Ui;a!==null;)Sg(a,n),a=a.next;if(wo!==0){a=Hr,a===null&&(a=Hr=[]);for(var l=0;l<n.length;l++){var o=n[l];a.indexOf(o)===-1&&a.push(o)}}}xg!==null&&xg(e,t)};var So=La(null);function Xm(){var e=So.current;return e!==null?e:Be.pooledCache}function Gu(e,t){t===null?Xe(So,So.current):Xe(So,t.pool)}function Nv(){var e=Xm();return e===null?null:{parent:pt._currentValue,pool:e}}var Ki=Error(z(460)),Pm=Error(z(474)),Vc=Error(z(542)),uc={then:function(){}};function Tg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ev(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Da,Da),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Eg(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(Da,Da);else{if(e=Be,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Eg(e),e}throw Co=t,Ki}}function po(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Co=n,Ki):n}}var Co=null;function Ng(){if(Co===null)throw Error(z(459));var e=Co;return Co=null,e}function Eg(e){if(e===Ki||e===Vc)throw Error(z(483))}var wi=null,ns=0;function xu(e){var t=ns;return ns+=1,wi===null&&(wi=[]),Ev(wi,e,t)}function Nl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Tu(e,t){throw t.$$typeof===i1?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function wv(e){function t(h,g){if(e){var S=h.deletions;S===null?(h.deletions=[g],h.flags|=16):S.push(g)}}function n(h,g){if(!e)return null;for(;g!==null;)t(h,g),g=g.sibling;return null}function a(h){for(var g=new Map;h!==null;)h.key===null?g.set(h.index,h):g.set(h.key,h),h=h.sibling;return g}function l(h,g){return h=tl(h,g),h.index=0,h.sibling=null,h}function o(h,g,S){return h.index=S,e?(S=h.alternate,S!==null?(S=S.index,S<g?(h.flags|=2,g):S):(h.flags|=134217730,g)):(h.flags|=1048576,g)}function i(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function r(h,g,S,y){return g===null||g.tag!==6?(g=Qd(S,h.mode,y),g.return=h,g):(g=l(g,S),g.return=h,g)}function s(h,g,S,y){var w=S.type;return w===di?(h=c(h,g,S.props.children,y,S.key),Nl(h,S),h):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Ml&&po(w)===g.type)?(g=l(g,S.props),Nl(g,S),g.return=h,g):(g=Lu(S.type,S.key,S.props,null,h.mode,y),Nl(g,S),g.return=h,g)}function u(h,g,S,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==S.containerInfo||g.stateNode.implementation!==S.implementation?(g=Fd(S,h.mode,y),g.return=h,g):(g=l(g,S.children||[]),g.return=h,g)}function c(h,g,S,y,w){return g===null||g.tag!==7?(g=yo(S,h.mode,y,w),g.return=h,g):(g=l(g,S),g.return=h,g)}function p(h,g,S){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=Qd(""+g,h.mode,S),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case mu:return S=Lu(g.type,g.key,g.props,null,h.mode,S),Nl(S,g),S.return=h,S;case Dr:return g=Fd(g,h.mode,S),g.return=h,g;case Ml:return g=po(g),p(h,g,S)}if(zr(g)||wr(g))return g=yo(g,h.mode,S,null),g.return=h,g;if(typeof g.then=="function")return p(h,xu(g),S);if(g.$$typeof===Oa)return p(h,Cu(h,g),S);Tu(h,g)}return null}function m(h,g,S,y){var w=g!==null?g.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return w!==null?null:r(h,g,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case mu:return S.key===w?s(h,g,S,y):null;case Dr:return S.key===w?u(h,g,S,y):null;case Ml:return S=po(S),m(h,g,S,y)}if(zr(S)||wr(S))return w!==null?null:c(h,g,S,y,null);if(typeof S.then=="function")return m(h,g,xu(S),y);if(S.$$typeof===Oa)return m(h,g,Cu(h,S),y);Tu(h,S)}return null}function f(h,g,S,y,w){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(S)||null,r(g,h,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case mu:return h=h.get(y.key===null?S:y.key)||null,s(g,h,y,w);case Dr:return h=h.get(y.key===null?S:y.key)||null,u(g,h,y,w);case Ml:return y=po(y),f(h,g,S,y,w)}if(zr(y)||wr(y))return h=h.get(S)||null,c(g,h,y,w,null);if(typeof y.then=="function")return f(h,g,S,xu(y),w);if(y.$$typeof===Oa)return f(h,g,S,Cu(g,y),w);Tu(g,y)}return null}function v(h,g,S,y){for(var w=null,R=null,k=g,C=g=0,b=null;k!==null&&C<S.length;C++){k.index>C?(b=k,k=null):b=k.sibling;var E=m(h,k,S[C],y);if(E===null){k===null&&(k=b);break}e&&k&&E.alternate===null&&t(h,k),g=o(E,g,C),R===null?w=E:R.sibling=E,R=E,k=b}if(C===S.length)return n(h,k),fe&&Wa(h,C),w;if(k===null){for(;C<S.length;C++)k=p(h,S[C],y),k!==null&&(g=o(k,g,C),R===null?w=k:R.sibling=k,R=k);return fe&&Wa(h,C),w}for(k=a(k);C<S.length;C++)b=f(k,h,C,S[C],y),b!==null&&(e&&(E=b.alternate,E!==null&&k.delete(E.key===null?C:E.key)),g=o(b,g,C),R===null?w=b:R.sibling=b,R=b);return e&&k.forEach(function(T){return t(h,T)}),fe&&Wa(h,C),w}function x(h,g,S,y){if(S==null)throw Error(z(151));for(var w=null,R=null,k=g,C=g=0,b=null,E=S.next();k!==null&&!E.done;C++,E=S.next()){k.index>C?(b=k,k=null):b=k.sibling;var T=m(h,k,E.value,y);if(T===null){k===null&&(k=b);break}e&&k&&T.alternate===null&&t(h,k),g=o(T,g,C),R===null?w=T:R.sibling=T,R=T,k=b}if(E.done)return n(h,k),fe&&Wa(h,C),w;if(k===null){for(;!E.done;C++,E=S.next())E=p(h,E.value,y),E!==null&&(g=o(E,g,C),R===null?w=E:R.sibling=E,R=E);return fe&&Wa(h,C),w}for(k=a(k);!E.done;C++,E=S.next())E=f(k,h,C,E.value,y),E!==null&&(e&&(b=E.alternate,b!==null&&k.delete(b.key===null?C:b.key)),g=o(E,g,C),R===null?w=E:R.sibling=E,R=E);return e&&k.forEach(function(B){return t(h,B)}),fe&&Wa(h,C),w}function N(h,g,S,y){if(typeof S=="object"&&S!==null&&S.type===di&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case mu:e:{for(var w=S.key;g!==null;){if(g.key===w){if(w=S.type,w===di){if(g.tag===7){n(h,g.sibling),y=l(g,S.props.children),Nl(y,S),y.return=h,h=y;break e}}else if(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Ml&&po(w)===g.type){n(h,g.sibling),y=l(g,S.props),Nl(y,S),y.return=h,h=y;break e}n(h,g);break}else t(h,g);g=g.sibling}S.type===di?(y=yo(S.props.children,h.mode,y,S.key),Nl(y,S),y.return=h,h=y):(y=Lu(S.type,S.key,S.props,null,h.mode,y),Nl(y,S),y.return=h,h=y)}return i(h);case Dr:e:{for(w=S.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===S.containerInfo&&g.stateNode.implementation===S.implementation){n(h,g.sibling),y=l(g,S.children||[]),y.return=h,h=y;break e}else{n(h,g);break}else t(h,g);g=g.sibling}y=Fd(S,h.mode,y),y.return=h,h=y}return i(h);case Ml:return S=po(S),N(h,g,S,y)}if(zr(S))return v(h,g,S,y);if(wr(S)){if(w=wr(S),typeof w!="function")throw Error(z(150));return S=w.call(S),x(h,g,S,y)}if(typeof S.then=="function")return N(h,g,xu(S),y);if(S.$$typeof===Oa)return N(h,g,Cu(h,S),y);Tu(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,g!==null&&g.tag===6?(n(h,g.sibling),y=l(g,S),y.return=h,h=y):(n(h,g),y=Qd(S,h.mode,y),y.return=h,h=y),i(h)):n(h,g)}return function(h,g,S,y){try{ns=0;var w=N(h,g,S,y);return wi=null,w}catch(k){if(k===Ki||k===Vc)throw k;var R=fn(29,k,null,h.mode);return R.lanes=y,R.return=h,R}}}var Mo=wv(!0),Mv=wv(!1),Rl=!1;function jm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ll(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ul(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Te&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=oc(e),vv(e,null,n),t}return Bc(e,a,t,n),oc(e)}function qr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,jb(e,n)}}function $d(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Uf=!1;function Xr(){if(Uf){var e=Ei;if(e!==null)throw e}}function Pr(e,t,n,a){Uf=!1;var l=e.updateQueue;Rl=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,r=l.shared.pending;if(r!==null){l.shared.pending=null;var s=r,u=s.next;s.next=null,i===null?o=u:i.next=u,i=s;var c=e.alternate;c!==null&&(c=c.updateQueue,r=c.lastBaseUpdate,r!==i&&(r===null?c.firstBaseUpdate=u:r.next=u,c.lastBaseUpdate=s))}if(o!==null){var p=l.baseState;i=0,c=u=s=null,r=o;do{var m=r.lane&-536870913,f=m!==r.lane;if(f?(be&m)===m:(a&m)===m){m!==0&&m===wo&&(Uf=!0),c!==null&&(c=c.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var v=e,x=r;m=t;var N=n;switch(x.tag){case 1:if(v=x.payload,typeof v=="function"){p=v.call(N,p,m);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,m=typeof v=="function"?v.call(N,p,m):v,m==null)break e;p=He({},p,m);break e;case 2:Rl=!0}}m=r.callback,m!==null&&(e.flags|=64,f&&(e.flags|=8192),f=l.callbacks,f===null?l.callbacks=[m]:f.push(m))}else f={lane:m,tag:r.tag,payload:r.payload,callback:r.callback,next:null},c===null?(u=c=f,s=p):c=c.next=f,i|=m;if(r=r.next,r===null){if(r=l.shared.pending,r===null)break;f=r,r=f.next,f.next=null,l.lastBaseUpdate=f,l.shared.pending=null}}while(!0);c===null&&(s=p),l.baseState=s,l.firstBaseUpdate=u,l.lastBaseUpdate=c,o===null&&(l.shared.lanes=0),Fl|=i,e.lanes=i,e.memoizedState=p}}function Rv(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function Av(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Rv(n[e],t)}var Il=La(null),cc=La(0);function wg(e,t){e=sl,Xe(cc,e),Xe(Il,t),sl=e|t.baseLanes}function Gf(){Xe(cc,sl),Xe(Il,Il.current)}function Ym(){sl=cc.current,Vt(Il),Vt(cc)}var Ut=La(null),It=null;function Gl(e){var t=e.alternate;Xe(_t,_t.current&1),Xe(Ut,e),It===null&&(t===null||Il.current!==null||t.memoizedState!==null)&&(It=e)}function qf(e){Xe(_t,_t.current),Xe(Ut,e),It===null&&(It=e)}function kv(e){e.tag===22?(Xe(_t,_t.current),Xe(Ut,e),It===null&&(It=e)):ql()}function ql(){Xe(_t,_t.current),Xe(Ut,Ut.current)}function En(e){Vt(Ut),It===e&&(It=null),Vt(_t)}var _t=La(0);function as(e,t){Xe(Ut,Ut.current),Xe(_t,t)}function Jm(e){Vt(_t),Vt(Ut),It===e&&(It=null)}function dc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Cm(n)||yp(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ol=0,oe=null,ze=null,mt=null,fc=!1,Mi=!1,Ro=!1,mc=0,ls=0,Ri=null,MC=0;function at(){throw Error(z(321))}function Km(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Dn(e[n],t[n]))return!1;return!0}function Im(e,t,n,a,l,o){return ol=o,oe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ee.H=e===null||e.memoizedState===null?r0:s0,Ro=!1,o=n(a,l),Ro=!1,Mi&&(o=Dv(t,n,a,l)),Ov(e),o}function Ov(e){ee.H=pc;var t=ze!==null&&ze.next!==null;if(ol=0,mt=ze=oe=null,fc=!1,ls=0,Ri=null,t)throw Error(z(300));e===null||ht||(e=e.dependencies,e!==null&&sc(e)&&(ht=!0))}function Dv(e,t,n,a){oe=e;var l=0;do{if(Mi&&(Ri=null),ls=0,Mi=!1,25<=l)throw Error(z(301));if(l+=1,mt=ze=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}ee.H=HC,o=t(n,a)}while(Mi);return o}function RC(){var e=ee.H,t=e.useState()[0];return t=typeof t.then=="function"?ys(t):t,e=e.useState()[0],(ze!==null?ze.memoizedState:null)!==e&&(oe.flags|=1024),t}function Qm(){var e=mc!==0;return mc=0,e}function Fm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Zm(e){if(fc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}fc=!1}ol=0,mt=ze=oe=null,Mi=!1,ls=mc=0,Ri=null}function nn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mt===null?oe.memoizedState=mt=e:mt=mt.next=e,mt}function ct(){if(ze===null){var e=oe.alternate;e=e!==null?e.memoizedState:null}else e=ze.next;var t=mt===null?oe.memoizedState:mt.next;if(t!==null)mt=t,ze=e;else{if(e===null)throw oe.alternate===null?Error(z(467)):Error(z(310));ze=e,e={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},mt===null?oe.memoizedState=mt=e:mt=mt.next=e}return mt}function _c(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ys(e){var t=ls;return ls+=1,Ri===null&&(Ri=[]),e=Ev(Ri,e,t),t=oe,(mt===null?t.memoizedState:mt.next)===null&&(t=t.alternate,ee.H=t===null||t.memoizedState===null?r0:s0),e}function Lc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ys(e);if(e.$$typeof===u1)return;if(e.$$typeof===Oa)return Ht(e)}throw Error(z(438,String(e)))}function $m(e){var t=null,n=oe.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=oe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=_c(),oe.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=s1;return t.index++,n}function il(e,t){return typeof t=="function"?t(e):t}function qu(e){var t=ct();return Wm(t,ze,e)}function Wm(e,t,n){var a=e.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=n;var l=e.baseQueue,o=a.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}t.baseQueue=l=o,a.pending=null}if(o=e.baseState,l===null)e.memoizedState=o;else{t=l.next;var r=i=null,s=null,u=t,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(be&p)===p:(ol&p)===p){var m=u.revertLane;if(m===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===wo&&(c=!0);else if((ol&m)===m){u=u.next,m===wo&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(r=s=p,i=o):s=s.next=p,oe.lanes|=m,Fl|=m;p=u.action,Ro&&n(o,p),o=u.hasEagerState?u.eagerState:n(o,p)}else m={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(r=s=m,i=o):s=s.next=m,oe.lanes|=p,Fl|=p;u=u.next}while(u!==null&&u!==t);if(s===null?i=o:s.next=r,!Dn(o,e.memoizedState)&&(ht=!0,c&&(n=Ei,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,a.lastRenderedState=o}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Wd(e){var t=ct(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);Dn(o,t.memoizedState)||(ht=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function zv(e,t,n){var a=oe,l=ct(),o=fe;if(o){if(n===void 0)throw Error(z(407));n=n()}else n=t();var i=!Dn((ze||l).memoizedState,n);if(i&&(l.memoizedState=n,ht=!0),l=l.queue,ep(Vv.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||i||mt!==null&&(mt.memoizedState.tag&1)!==0,Hi(e?9:8,{destroy:void 0},Hv.bind(null,a,l,n,t),null),e){if(a.flags|=2048,Be===null)throw Error(z(349));o||(ol&127)!==0||Bv(a,t,n)}return n}function Bv(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=oe.updateQueue,t===null?(t=_c(),oe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Hv(e,t,n,a){t.value=n,t.getSnapshot=a,_v(t)&&Lv(e)}function Vv(e,t,n){return n(function(){_v(t)&&Lv(e)})}function _v(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Dn(e,n)}catch{return!0}}function Lv(e){var t=Bo(e,2);t!==null&&mn(t,e,2)}function Xf(e){var t=nn();if(typeof e=="function"){var n=e;if(e=n(),Ro){kl(!0);try{n()}finally{kl(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:il,lastRenderedState:e},t}function Uv(e,t,n,a){return e.baseState=n,Wm(e,ze,typeof a=="function"?a:il)}function AC(e,t,n,a,l){if(Gc(e))throw Error(z(485));if(e=t.action,e!==null){var o={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};ee.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,Gv(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Gv(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var o=ee.T,i={};i.types=o!==null?o.types:null,ee.T=i;try{var r=n(l,a),s=ee.S;s!==null&&s(i,r),Mg(e,t,r)}catch(u){Pf(e,t,u)}finally{o!==null&&i.types!==null&&(o.types=i.types),ee.T=o}}else try{o=n(l,a),Mg(e,t,o)}catch(u){Pf(e,t,u)}}function Mg(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Rg(e,t,a)},function(a){return Pf(e,t,a)}):Rg(e,t,n)}function Rg(e,t,n){t.status="fulfilled",t.value=n,qv(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Gv(e,n)))}function Pf(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,qv(t),t=t.next;while(t!==a)}e.action=null}function qv(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Xv(e,t){return t}function Ag(e,t){if(fe){var n=Be.formState;if(n!==null){e:{var a=oe;if(fe){if(qe){t:{for(var l=qe,o=Kn;l.nodeType!==8;){if(!o){l=null;break t}if(l=In(l.nextSibling),l===null){l=null;break t}}o=l.data,l=o==="F!"||o==="F"?l:null}if(l){qe=In(l.nextSibling),a=l.data==="F!";break e}}Kl(a)}a=!1}a&&(t=n[0])}}return n=nn(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xv,lastRenderedState:t},n.queue=a,n=l0.bind(null,oe,a),a.dispatch=n,a=Xf(!1),o=lp.bind(null,oe,!1,a.queue),a=nn(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=AC.bind(null,oe,l,o,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function kg(e){var t=ct();return Pv(t,ze,e)}function Pv(e,t,n){if(t=Wm(e,t,Xv)[0],e=qu(il)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=ys(t)}catch(i){throw i===Ki?Vc:i}else a=t;t=ct();var l=t.queue,o=l.dispatch;return n!==t.memoizedState&&(oe.flags|=2048,Hi(9,{destroy:void 0},kC.bind(null,l,n),null)),[a,o,e]}function kC(e,t){e.action=t}function Og(e){var t=ct(),n=ze;if(n!==null)return Pv(t,n,e);ct(),t=t.memoizedState,n=ct();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Hi(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=oe.updateQueue,t===null&&(t=_c(),oe.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function jv(){return ct().memoizedState}function Xu(e,t,n,a){var l=nn();oe.flags|=e,l.memoizedState=Hi(1|t,{destroy:void 0},n,a===void 0?null:a)}function Uc(e,t,n,a){var l=ct();a=a===void 0?null:a;var o=l.memoizedState.inst;ze!==null&&a!==null&&Km(a,ze.memoizedState.deps)?l.memoizedState=Hi(t,o,n,a):(oe.flags|=e,l.memoizedState=Hi(1|t,o,n,a))}function Dg(e,t){Xu(8390656,8,e,t)}function ep(e,t){Uc(2048,8,e,t)}function OC(e){oe.flags|=4;var t=oe.updateQueue;if(t===null)t=_c(),oe.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Yv(e){var t=ct().memoizedState;return OC({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function Jv(e,t){return Uc(4,2,e,t)}function Kv(e,t){return Uc(4,4,e,t)}function Iv(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qv(e,t,n){n=n!=null?n.concat([e]):null,Uc(4,4,Iv.bind(null,t,e),n)}function tp(){}function Fv(e,t){var n=ct();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&Km(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Zv(e,t){var n=ct();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&Km(t,a[1]))return a[0];if(a=e(),Ro){kl(!0);try{e()}finally{kl(!1)}}return n.memoizedState=[a,t],a}function np(e,t,n){return n===void 0||(ol&1073741824)!==0&&(be&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=P0(),oe.lanes|=e,Fl|=e,n)}function $v(e,t,n,a){return Dn(n,t)?n:Il.current!==null?(e=np(e,n,a),Dn(e,t)||(ht=!0),e):(ol&106)===0||(ol&1073741824)!==0&&(be&261930)===0?(ht=!0,e.memoizedState=n):(e=P0(),oe.lanes|=e,Fl|=e,t)}function Wv(e,t,n,a,l){var o=Ne.p;Ne.p=o!==0&&8>o?o:8;var i=ee.T,r={};r.types=i!==null?i.types:null,ee.T=r,lp(e,!1,t,n);try{var s=l(),u=ee.S;if(u!==null&&u(r,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=wC(s,a);jr(e,t,c,On(e))}else jr(e,t,a,On(e))}catch(p){jr(e,t,{then:function(){},status:"rejected",reason:p},On())}finally{Ne.p=o,i!==null&&r.types!==null&&(i.types=r.types),ee.T=i}}function DC(){}function jf(e,t,n,a){if(e.tag!==5)throw Error(z(476));var l=e0(e).queue;Wv(e,l,t,vo,n===null?DC:function(){return t0(e),n(a)})}function e0(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:vo,baseState:vo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:il,lastRenderedState:vo},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:il,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function t0(e){var t=e0(e);t.next===null&&(t=e.alternate.memoizedState),jr(e,t.next.queue,{},On())}function ap(){return Ht(Xi)}function n0(){return ct().memoizedState}function a0(){return ct().memoizedState}function zC(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=On();e=Ll(n);var a=Ul(t,e,n);a!==null&&(mn(a,t,n),qr(a,t,n)),t={cache:qm()},e.payload=t;return}t=t.return}}function BC(e,t,n){var a=On();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Gc(e)?o0(t,n):(n=Lm(e,t,n,a),n!==null&&(mn(n,e,a),i0(n,t,a)))}function l0(e,t,n){var a=On();jr(e,t,n,a)}function jr(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gc(e))o0(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,r=o(i,n);if(l.hasEagerState=!0,l.eagerState=r,Dn(r,i))return Bc(e,t,l,0),Be===null&&zc(),!1}catch{}if(n=Lm(e,t,l,a),n!==null)return mn(n,e,a),i0(n,t,a),!0}return!1}function lp(e,t,n,a){if(a={lane:2,revertLane:hp(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Gc(e)){if(t)throw Error(z(479))}else t=Lm(e,n,a,2),t!==null&&mn(t,e,2)}function Gc(e){var t=e.alternate;return e===oe||t!==null&&t===oe}function o0(e,t){Mi=fc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function i0(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,jb(e,n)}}var pc={readContext:Ht,use:Lc,useCallback:at,useContext:at,useEffect:at,useImperativeHandle:at,useLayoutEffect:at,useInsertionEffect:at,useMemo:at,useReducer:at,useRef:at,useState:at,useDebugValue:at,useDeferredValue:at,useTransition:at,useSyncExternalStore:at,useId:at,useHostTransitionStatus:at,useFormState:at,useActionState:at,useOptimistic:at,useMemoCache:at,useCacheRefresh:at,useEffectEvent:at},r0={readContext:Ht,use:Lc,useCallback:function(e,t){return nn().memoizedState=[e,t===void 0?null:t],e},useContext:Ht,useEffect:Dg,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Xu(4194308,4,Iv.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Xu(4194308,4,e,t)},useInsertionEffect:function(e,t){Xu(4,2,e,t)},useMemo:function(e,t){var n=nn();t=t===void 0?null:t;var a=e();if(Ro){kl(!0);try{e()}finally{kl(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=nn();if(n!==void 0){var l=n(t);if(Ro){kl(!0);try{n(t)}finally{kl(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=BC.bind(null,oe,e),[a.memoizedState,e]},useRef:function(e){var t=nn();return e={current:e},t.memoizedState=e},useState:function(e){e=Xf(e);var t=e.queue,n=l0.bind(null,oe,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:tp,useDeferredValue:function(e,t){var n=nn();return np(n,e,t)},useTransition:function(){var e=Xf(!1);return e=Wv.bind(null,oe,e.queue,!0,!1),nn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=oe,l=nn();if(fe){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Be===null)throw Error(z(349));(be&127)!==0||Bv(a,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,Dg(Vv.bind(null,a,o,e),[e]),a.flags|=2048,Hi(9,{destroy:void 0},Hv.bind(null,a,o,n,t),null),n},useId:function(){var e=nn(),t=Be.identifierPrefix;if(fe){var n=Ba,a=za;n=(a&~(1<<32-kn(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=mc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=MC++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ap,useFormState:Ag,useActionState:Ag,useOptimistic:function(e){var t=nn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=lp.bind(null,oe,!0,n),n.dispatch=t,[e,t]},useMemoCache:$m,useCacheRefresh:function(){return nn().memoizedState=zC.bind(null,oe)},useEffectEvent:function(e){var t=nn(),n={impl:e};return t.memoizedState=n,function(){if((Te&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},s0={readContext:Ht,use:Lc,useCallback:Fv,useContext:Ht,useEffect:ep,useImperativeHandle:Qv,useInsertionEffect:Jv,useLayoutEffect:Kv,useMemo:Zv,useReducer:qu,useRef:jv,useState:function(){return qu(il)},useDebugValue:tp,useDeferredValue:function(e,t){var n=ct();return $v(n,ze.memoizedState,e,t)},useTransition:function(){var e=qu(il)[0],t=ct().memoizedState;return[typeof e=="boolean"?e:ys(e),t]},useSyncExternalStore:zv,useId:n0,useHostTransitionStatus:ap,useFormState:kg,useActionState:kg,useOptimistic:function(e,t){var n=ct();return Uv(n,ze,e,t)},useMemoCache:$m,useCacheRefresh:a0,useEffectEvent:Yv},HC={readContext:Ht,use:Lc,useCallback:Fv,useContext:Ht,useEffect:ep,useImperativeHandle:Qv,useInsertionEffect:Jv,useLayoutEffect:Kv,useMemo:Zv,useReducer:Wd,useRef:jv,useState:function(){return Wd(il)},useDebugValue:tp,useDeferredValue:function(e,t){var n=ct();return ze===null?np(n,e,t):$v(n,ze.memoizedState,e,t)},useTransition:function(){var e=Wd(il)[0],t=ct().memoizedState;return[typeof e=="boolean"?e:ys(e),t]},useSyncExternalStore:zv,useId:n0,useHostTransitionStatus:ap,useFormState:Og,useActionState:Og,useOptimistic:function(e,t){var n=ct();return ze!==null?Uv(n,ze,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:$m,useCacheRefresh:a0,useEffectEvent:Yv};function ef(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:He({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Yf={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=On(),l=Ll(a);l.payload=t,n!=null&&(l.callback=n),t=Ul(e,l,a),t!==null&&(mn(t,e,a),qr(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=On(),l=Ll(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Ul(e,l,a),t!==null&&(mn(t,e,a),qr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=On(),a=Ll(n);a.tag=2,t!=null&&(a.callback=t),t=Ul(e,a,n),t!==null&&(mn(t,e,n),qr(t,e,n))}};function zg(e,t,n,a,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,i):t.prototype&&t.prototype.isPureReactComponent?!Wr(n,a)||!Wr(l,o):!0}function Bg(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Yf.enqueueReplaceState(t,t.state,null)}function Ao(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=He({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function u0(e){lc(e)}function c0(e){console.error(e)}function d0(e){lc(e)}function hc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Hg(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Jf(e,t,n){return n=Ll(n),n.tag=3,n.payload={element:null},n.callback=function(){hc(e,t)},n}function f0(e){return e=Ll(e),e.tag=3,e}function m0(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var o=a.value;e.payload=function(){return l(o)},e.callback=function(){Hg(t,n,a)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Hg(t,n,a),typeof l!="function"&&(Xl===null?Xl=new Set([this]):Xl.add(this));var r=a.stack;this.componentDidCatch(a.value,{componentStack:r!==null?r:""})})}function VC(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&No(t,n,l,!0),n=Ut.current,n!==null){switch(n.tag){case 31:case 13:case 19:return It===null?Tc():n.alternate===null&&lt===0&&(lt=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===uc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),sf(e,a,l)),!1;case 22:return n.flags|=65536,a===uc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),sf(e,a,l)),!1}throw Error(z(435,n.tag))}return sf(e,a,l),Tc(),!1}if(fe)return t=Ut.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Bf&&(e=Error(z(422),{cause:a}),ts(Jn(e,n)))):(a!==Bf&&(t=Error(z(423),{cause:a}),ts(Jn(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=Jn(a,n),l=Jf(e.stateNode,a,l),$d(e,l),lt!==4&&(lt=2)),!1;var o=Error(z(520),{cause:a});if(o=Jn(o,n),Ir===null?Ir=[o]:Ir.push(o),lt!==4&&(lt=2),t===null)return!0;a=Jn(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=Jf(n.stateNode,a,e),$d(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Xl===null||!Xl.has(o))))return n.flags|=65536,l&=-l,n.lanes|=l,l=f0(l),m0(l,e,n,a),$d(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var op=Error(z(461)),ht=!1;function yt(e,t,n,a){t.child=e===null?Mv(t,null,n,a):Mo(t,e.child,n,a)}function Vg(e,t,n,a,l){n=n.render;var o=t.ref;if("ref"in a){var i={};for(var r in a)r!=="ref"&&(i[r]=a[r])}else i=a;return Eo(t),a=Im(e,t,n,i,o,l),r=Qm(),e!==null&&!ht?(Fm(e,t,l),rl(e,t,l)):(fe&&r&&Hc(t),t.flags|=1,yt(e,t,a,l),t.child)}function _g(e,t,n,a,l){if(e===null){var o=n.type;return typeof o=="function"&&!Um(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,p0(e,t,o,a,l)):(e=Lu(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!rp(e,l)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Wr,n(i,a)&&e.ref===t.ref)return rl(e,t,l)}return t.flags|=1,e=tl(o,a),e.ref=t.ref,e.return=t,t.child=e}function p0(e,t,n,a,l){if(e!==null){var o=e.memoizedProps;if(Wr(o,a)&&e.ref===t.ref)if(ht=!1,t.pendingProps=a=o,rp(e,l))(e.flags&131072)!==0&&(ht=!0);else return t.lanes=e.lanes,rl(e,t,l)}return Kf(e,t,n,a,l)}function h0(e,t,n,a){var l=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~o}else a=0,t.child=null;return Lg(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Gu(t,o!==null?o.cachePool:null),o!==null?wg(t,o):Gf(),kv(t);else return a=t.lanes=536870912,Lg(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(Gu(t,o.cachePool),wg(t,o),ql(),t.memoizedState=null):(e!==null&&Gu(t,null),Gf(),ql());return yt(e,t,l,n),t.child}function Yr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Lg(e,t,n,a,l){var o=Xm();return o=o===null?null:{parent:pt._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&Gu(t,null),Gf(),kv(t),e!==null&&No(e,t,a,!0),t.childLanes=l,null}function Pu(e,t){return t=qc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ug(e,t,n){return Mo(t,e.child,null,n),e=Pu(t,t.pendingProps),e.flags|=2,En(t),t.memoizedState=null,e}function _C(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(fe){if(a.mode==="hidden")return e=Pu(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Yr(null,e);if(qf(t),(e=qe)?(e=hy(e,Kn),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Jl!==null?{id:za,overflow:Ba}:null,retryLane:536870912,hydrationErrors:null},n=Sv(e),n.return=t,t.child=n,At=t,qe=null)):e=null,e===null)throw Kl(t);return t.lanes=536870912,null}return Pu(t,a)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(qf(t),l)if(t.flags&256)t.flags&=-257,t=Ug(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(ht||No(e,t,n,!1),l=(n&e.childLanes)!==0,ht||l){if(Il.current===null){if(a=Be,a!==null&&(i=Yb(a,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,Bo(e,i),mn(a,e,i),op;Tc()}t=Ug(e,t,n)}else e=o.treeContext,qe=In(i.nextSibling),At=t,fe=!0,_l=null,Kn=!1,e!==null&&xv(t,e),t=Pu(t,a),t.flags|=134221824;return t}return e=tl(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ri(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Kf(e,t,n,a,l){return Eo(t),n=Im(e,t,n,a,void 0,l),a=Qm(),e!==null&&!ht?(Fm(e,t,l),rl(e,t,l)):(fe&&a&&Hc(t),t.flags|=1,yt(e,t,n,l),t.child)}function Gg(e,t,n,a,l,o){return Eo(t),t.updateQueue=null,n=Dv(t,a,n,l),Ov(e),a=Qm(),e!==null&&!ht?(Fm(e,t,o),rl(e,t,o)):(fe&&a&&Hc(t),t.flags|=1,yt(e,t,n,o),t.child)}function qg(e,t,n,a,l){if(Eo(t),t.stateNode===null){var o=vi,i=n.contextType;typeof i=="object"&&i!==null&&(o=Ht(i)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Yf,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},jm(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?Ht(i):vi,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(ef(t,n,i,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&Yf.enqueueReplaceState(o,o.state,null),Pr(t,a,o,l),Xr(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var r=t.memoizedProps,s=Ao(n,r);o.props=s;var u=o.context,c=n.contextType;i=vi,typeof c=="object"&&c!==null&&(i=Ht(c));var p=n.getDerivedStateFromProps;c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(r||u!==i)&&Bg(t,o,a,i),Rl=!1;var m=t.memoizedState;o.state=m,Pr(t,a,o,l),Xr(),u=t.memoizedState,r||m!==u||Rl?(typeof p=="function"&&(ef(t,n,p,a),u=t.memoizedState),(s=Rl||zg(t,n,s,a,m,u,i))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),o.props=a,o.state=u,o.context=i,a=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,Lf(e,t),i=t.memoizedProps,c=Ao(n,i),o.props=c,p=t.pendingProps,m=o.context,u=n.contextType,s=vi,typeof u=="object"&&u!==null&&(s=Ht(u)),r=n.getDerivedStateFromProps,(u=typeof r=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==p||m!==s)&&Bg(t,o,a,s),Rl=!1,m=t.memoizedState,o.state=m,Pr(t,a,o,l),Xr();var f=t.memoizedState;i!==p||m!==f||Rl||e!==null&&e.dependencies!==null&&sc(e.dependencies)?(typeof r=="function"&&(ef(t,n,r,a),f=t.memoizedState),(c=Rl||zg(t,n,c,a,m,f,s)||e!==null&&e.dependencies!==null&&sc(e.dependencies))?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,f,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,f,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=f),o.props=a,o.state=f,o.context=s,a=c):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,ri(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=Mo(t,e.child,null,l),t.child=Mo(t,null,n,l)):yt(e,t,n,l),t.memoizedState=o.state,e=t.child):e=rl(e,t,l),e}function Xg(e,t,n,a){return To(),t.flags|=256,yt(e,t,n,a),t.child}var If={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qf(e){return{baseLanes:e,cachePool:Nv()}}function Ff(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Mn),e}function g0(e,t,n){var a=t.pendingProps,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(_t.current&2)!==0),i&&(l=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(fe){if(l?Gl(t):ql(),(e=qe)?(e=hy(e,Kn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Jl!==null?{id:za,overflow:Ba}:null,retryLane:536870912,hydrationErrors:null},n=Sv(e),n.return=t,t.child=n,At=t,qe=null)):e=null,e===null)throw Kl(t);return yp(e)?t.lanes=32:t.lanes=536870912,null}return o=a.children,a=a.fallback,l?(ql(),l=t.mode,o=qc({mode:"hidden",children:o},l),a=yo(a,l,n,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=Qf(n),a.childLanes=Ff(e,i,n),t.memoizedState=If,Yr(null,a)):(Gl(t),ip(t,o))}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(s!==null)return LC(e,t,o,i,a,s,r,n)}return l?(ql(),l=a.fallback,o=t.mode,r=e.child,s=r.sibling,a=tl(r,{mode:"hidden",children:a.children}),a.subtreeFlags=r.subtreeFlags&1206910976,s!==null?l=tl(s,l):(l=yo(l,o,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,Yr(null,a),a=t.child,l=e.child.memoizedState,l===null?l=Qf(n):(o=l.cachePool,o!==null?(r=pt._currentValue,o=o.parent!==r?{parent:r,pool:r}:o):o=Nv(),l={baseLanes:l.baseLanes|n,cachePool:o}),a.memoizedState=l,a.childLanes=Ff(e,i,n),t.memoizedState=If,Yr(e.child,a)):(Gl(t),n=e.child,e=n.sibling,n=tl(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function ip(e,t){return t=qc({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function qc(e,t){return e=fn(22,e,null,t),e.lanes=0,e}function Nu(e,t,n){return Mo(t,e.child,null,n),e=ip(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function LC(e,t,n,a,l,o,i,r){if(n)return t.flags&256?(Gl(t),t.flags&=-257,Nu(e,t,r)):t.memoizedState!==null?(ql(),t.child=e.child,t.flags|=128,null):(ql(),o=l.fallback,i=t.mode,l=qc({mode:"visible",children:l.children},i),o=yo(o,i,r,null),o.flags|=2,l.return=t,o.return=t,l.sibling=o,t.child=l,Mo(t,e.child,null,r),l=t.child,l.memoizedState=Qf(r),l.childLanes=Ff(e,a,r),t.memoizedState=If,Yr(null,l));if(Gl(t),yp(o)){if(a=o.nextSibling&&o.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(l=Error(z(419)),l.stack="",l.digest=a,ts({value:l,source:null,stack:null})),Nu(e,t,r)}if(ht||No(e,t,r,!1),a=(r&e.childLanes)!==0,ht||a){if(Il.current!==null)return Nu(e,t,r);if(a=Be,a!==null&&(l=Yb(a,r),l!==0&&l!==i.retryLane))throw i.retryLane=l,Bo(e,l),mn(a,e,l),op;return Cm(o)||Tc(),Nu(e,t,r)}return Cm(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,qe=In(o.nextSibling),At=t,fe=!0,_l=null,Kn=!1,e!==null&&xv(t,e),t=ip(t,l.children),t.flags|=134221824,t)}function Pg(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Uu(e.return,t,n)}function jg(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&dc(n)===null&&(t=e),e=e.sibling}return t}function Eu(e,t,n,a,l,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=l,i.treeForkCount=o)}function tf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Zf(e,t,n){var a=t.pendingProps,l=a.revealOrder,o=a.tail;a=a.children;var i=_t.current;if(t.flags&128)return as(t,i),null;var r=(i&2)!==0;if(r?(i=i&1|2,t.flags|=128):i&=1,as(t,i),l==="backwards"&&e!==null?(tf(e),yt(e,t,a,n),tf(e)):yt(e,t,a,n),a=fe?es:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Pg(e,n,t);else if(e.tag===19)Pg(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=jg(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,tf(t)),Eu(t,!0,l,null,o,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&dc(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Eu(t,!0,n,null,o,a);break;case"together":Eu(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=jg(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Eu(t,!1,l,n,o,a)}return t.child}function Yg(e,t,n){var a=t.pendingProps;return Dl(t,t.type,a.value),yt(e,t,a.children,n),t.child}function rl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Fl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(No(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=tl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=tl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function rp(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&sc(e)))}function UC(e,t,n){switch(t.tag){case 3:ec(t,t.stateNode.containerInfo),Dl(t,pt,e.memoizedState.cache),To();break;case 27:case 5:Nf(t);break;case 4:ec(t,t.stateNode.containerInfo);break;case 10:Dl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,qf(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Gl(t),t.flags|=128,null;a=No(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?g0(e,t,n):(Gl(t),e=rl(e,t,n),e!==null?e.sibling:null)}Gl(t);break;case 19:if(t.flags&128)return Zf(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(No(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return Zf(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),as(t,_t.current),a)break;return null;case 22:return t.lanes=0,h0(e,t,n,t.pendingProps);case 24:Dl(t,pt,e.memoizedState.cache)}return rl(e,t,n)}function b0(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ht=!0;else{if(!rp(e,n)&&(t.flags&128)===0)return ht=!1,UC(e,t,n);ht=(e.flags&131072)!==0}else ht=!1,fe&&(t.flags&1048576)!==0&&Cv(t,es,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=po(t.elementType),t.type=e,typeof e=="function")Um(e)?(a=Ao(e,a),t.tag=1,t=qg(null,t,e,a,n)):(t.tag=0,t=Kf(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===wm){t.tag=11,t=Vg(null,t,e,a,n);break e}else if(l===Mm){t.tag=14,t=_g(null,t,e,a,n);break e}else if(l===Oa){t.tag=10,t.type=e,t=Yg(null,t,n);break e}}throw t=xf(e)||e,Error(z(306,t,""))}}return t;case 0:return Kf(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Ao(a,t.pendingProps),qg(e,t,a,l,n);case 3:e:{if(ec(t,t.stateNode.containerInfo),e===null)throw Error(z(387));a=t.pendingProps;var o=t.memoizedState;l=o.element,Lf(e,t),Pr(t,a,null,n);var i=t.memoizedState;if(a=i.cache,Dl(t,pt,a),a!==o.cache&&Vf(t,[pt],n,!0),Xr(),a=i.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xg(e,t,a,n);break e}else if(a!==l){l=Jn(Error(z(424)),t),ts(l),t=Xg(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,qe=In(e.firstChild),At=t,fe=!0,_l=null,Kn=!0,n=Mv(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(To(),a===l){t=rl(e,t,n);break e}yt(e,t,a,n)}t=t.child}return t;case 26:return ri(e,t),e===null?(n=vb(t.type,null,t.pendingProps,null))?t.memoizedState=n:fe||(t.stateNode=iy(t.type,t.pendingProps,Vl.current,t)):t.memoizedState=vb(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Nf(t),e===null&&fe&&(a=t.stateNode=gy(t.type,t.pendingProps,Vl.current),At=t,Kn=!0,l=qe,$l(t.type)?(xm=l,qe=In(a.firstChild)):qe=l),yt(e,t,t.pendingProps.children,n),ri(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&fe&&((l=a=qe)&&(a=Ox(a,t.type,t.pendingProps,Kn),a!==null?(t.stateNode=a,At=t,qe=In(a.firstChild),Kn=!1,l=!0):l=!1),l||Kl(t)),Nf(t),l=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,vm(l,o)?a=null:i!==null&&vm(l,i)&&(t.flags|=32),t.memoizedState!==null&&(l=Im(e,t,RC,null,null,n),Xi._currentValue=l),ri(e,t),yt(e,t,a,n),t.child;case 6:return e===null&&fe&&((e=n=qe)&&(n=Dx(n,t.pendingProps,Kn),n!==null?(t.stateNode=n,At=t,qe=null,e=!0):e=!1),e||Kl(t)),null;case 13:return g0(e,t,n);case 4:return ec(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Mo(t,null,a,n):yt(e,t,a,n),t.child;case 11:return Vg(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,ri(e,t),yt(e,t,a,n),t.child;case 8:return yt(e,t,t.pendingProps.children,n),t.child;case 12:return yt(e,t,t.pendingProps.children,n),t.child;case 10:return Yg(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,Eo(t),l=Ht(l),a=a(l),t.flags|=1,yt(e,t,a,n),t.child;case 14:return _g(e,t,t.type,t.pendingProps,n);case 15:return p0(e,t,t.type,t.pendingProps,n);case 19:return Zf(e,t,n);case 31:return _C(e,t,n);case 22:return h0(e,t,n,t.pendingProps);case 24:return Eo(t),a=Ht(pt),e===null?(l=Xm(),l===null&&(l=Be,o=qm(),l.pooledCache=o,o.refCount++,o!==null&&(l.pooledCacheLanes|=n),l=o),t.memoizedState={parent:a,cache:l},jm(t),Dl(t,pt,l)):((e.lanes&n)!==0&&(Lf(e,t),Pr(t,null,null,n),Xr()),l=e.memoizedState,o=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Dl(t,pt,a)):(a=o.cache,Dl(t,pt,a),a!==l.cache&&Vf(t,[pt],n,!0))),yt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:fe&&Hc(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:ri(e,t),yt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function $a(e){e.flags|=4}function nf(e,t,n,a,l){var o;if((o=(e.mode&32)!==0)&&(o=n===null?Cb(t,a):Cb(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(J0())e.flags|=8192;else throw Co=uc,Pm}else e.flags&=-16777217}function Jg(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Sy(t))if(J0())e.flags|=8192;else throw Co=uc,Pm}function wu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Xb():536870912,e.lanes|=t,Vi|=t)}function Rr(e,t){if(!fe)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ge(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function GC(e,t,n){var a=t.pendingProps;switch(Gm(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(t),null;case 1:return Ge(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),nl(pt),Di(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(oi(t)?$a(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Zd())),Ge(t),null;case 26:var l=t.type,o=t.memoizedState;return e===null?($a(t),o!==null?(Ge(t),Jg(t,o)):(Ge(t),nf(t,l,null,a,n))):o?o!==e.memoizedState?($a(t),Ge(t),Jg(t,o)):(Ge(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&$a(t),Ge(t),nf(t,l,e,a,n)),null;case 27:if(tc(t),n=Vl.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&$a(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Ge(t),t.subtreeFlags&=-33554433,null}e=Ha.current,oi(t)?yg(t,e):(e=gy(l,a,n),t.stateNode=e,$a(t))}return Ge(t),t.subtreeFlags&=-33554433,null;case 5:if(tc(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&$a(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Ge(t),t.subtreeFlags&=-33554433,null}if(o=Ha.current,oi(t))yg(t,o);else{var i=rs(Vl.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?i.createElement(l,{is:a.is}):i.createElement(l)}}o[Bt]=t,o[hn]=a;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(Lt(o,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&$a(t)}}return Ge(t),t.subtreeFlags&=-33554433,nf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&$a(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(z(166));if(e=Vl.current,oi(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=At,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Bt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||ly(e.nodeValue,n)),e||Kl(t,!0)}else e=rs(e).createTextNode(a),e[Bt]=t,t.stateNode=e}return Ge(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=oi(t),n!==null){if(e===null){if(!a)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[Bt]=t}else To(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),e=!1}else n=Zd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(En(t),t):(En(t),null);if((t.flags&128)!==0)throw Error(z(558))}return Ge(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=oi(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(z(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(z(317));l[Bt]=t}else To(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),l=!1}else l=Zd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(En(t),t):(En(t),null)}return En(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),wu(t,t.updateQueue),Ge(t),null);case 4:return Di(),e===null&&gp(t.stateNode.containerInfo),t.flags|=67108864,Ge(t),null;case 10:return nl(t.type),Ge(t),null;case 19:if(Jm(t),a=t.memoizedState,a===null)return Ge(t),null;if(l=(t.flags&128)!==0,o=a.rendering,o===null)if(l)Rr(a,!1);else{if(lt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=dc(e),o!==null){for(t.flags|=128,Rr(a,!1),e=o.updateQueue,t.updateQueue=e,wu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)yv(n,e),n=n.sibling;return as(t,_t.current&1|2),fe&&Wa(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Rn()>Cc&&(t.flags|=128,l=!0,Rr(a,!1),t.lanes=4194304)}else{if(!l)if(e=dc(o),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,wu(t,e),Rr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!o.alternate&&!fe)return Ge(t),null}else 2*Rn()-a.renderingStartTime>Cc&&n!==536870912&&(t.flags|=128,l=!0,Rr(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Rn(),e.sibling=null,o=_t.current,o=l?o&1|2:o&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||fe?as(t,o):(n=o,Xe(Ut,t),Xe(_t,n),It===null&&(It=t)),fe&&Wa(t,a.treeForkCount),e}return Ge(t),null;case 22:case 23:return En(t),Ym(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ge(t),t.subtreeFlags&6&&(t.flags|=8192)):Ge(t),n=t.updateQueue,n!==null&&wu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Vt(So),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),nl(pt),Ge(t),null;case 25:return null;case 30:return t.flags|=33554432,Ge(t),null}throw Error(z(156,t.tag))}function qC(e,t){switch(Gm(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return nl(pt),Di(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return tc(t),null;case 31:if(t.memoizedState!==null){if(En(t),t.alternate===null)throw Error(z(340));To()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(En(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));To()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Jm(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Di(),null;case 10:return nl(t.type),null;case 22:case 23:return En(t),Ym(),e!==null&&Vt(So),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return nl(pt),null;case 25:return null;default:return null}}function v0(e,t){switch(Gm(t),t.tag){case 3:nl(pt),Di();break;case 26:case 27:case 5:tc(t);break;case 4:Di();break;case 31:t.memoizedState!==null&&En(t);break;case 13:En(t);break;case 19:Jm(t);break;case 10:nl(t.type);break;case 22:case 23:En(t),Ym(),e!==null&&Vt(So);break;case 24:nl(pt)}}function Ss(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var o=n.create,i=n.inst;a=o(),i.destroy=a}n=n.next}while(n!==l)}}catch(r){Oe(t,t.return,r)}}function Ql(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var o=l.next;a=o;do{if((a.tag&e)===e){var i=a.inst,r=i.destroy;if(r!==void 0){i.destroy=void 0,l=t;var s=n,u=r;try{u()}catch(c){Oe(l,s,c)}}}a=a.next}while(a!==o)}}catch(c){Oe(t,t.return,c)}}function y0(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Av(t,n)}catch(a){Oe(e,e.return,a)}}}function S0(e,t,n){n.props=Ao(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Oe(e,t,a)}}function Aa(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,o=ll(e.memoizedProps,l);(l.ref===null||l.ref.name!==o)&&(l.ref=cy(o)),a=l.ref;break;case 7:if(e.stateNode===null){var i=new zn(e);pn(e.child,!1,Ax,i,void 0,void 0),e.stateNode=i}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(r){Oe(e,t,r)}}function zt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){Oe(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){Oe(e,t,l)}else n.current=null}function gc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)py(e.stateNode,t[n])}function Kg(e){for(var t=e.return;t!==null&&(up(t)&&py(e.stateNode,t.stateNode),!sp(t));)t=t.return}function Jr(e){for(var t=e.return;t!==null&&(up(t)&&kx(e.stateNode,t.stateNode),!sp(t));)t=t.return}function sp(e){return e.tag===5||e.tag===3||e.tag===27}function up(e){return e&&e.tag===7&&e.stateNode!==null}function $f(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){Oe(e,e.return,l)}}function af(e,t,n){try{var a=e.stateNode;dx(a,e.type,n,t),a[hn]=t}catch(l){Oe(e,e.return,l)}}function C0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&$l(e.type)||e.tag===4}function lf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||C0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&$l(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Wf(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Da)),gc(e,a),xe=!0;else if(l!==4&&(l===27&&(gc(e,a),a=null,$l(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Wf(e,t,n,a),e=e.sibling;e!==null;)Wf(e,t,n,a),e=e.sibling}function bc(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),gc(e,a),xe=!0;else if(l!==4&&(l===27&&(gc(e,a),a=null,$l(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(bc(e,t,n,a),e=e.sibling;e!==null;)bc(e,t,n,a),e=e.sibling}function x0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Lt(t,a,n),t[Bt]=e,t[hn]=n}catch(o){Oe(e,e.return,o)}}var vc=!1,wn=null;function Ig(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(vc=!0)}var ka=null;function Qg(){var e=ka;return ka=null,e}var dn=0;function Ii(e,t,n,a,l){return dn=0,T0(e.child,t,n,a,l)}function T0(e,t,n,a,l){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(a!==null){var r=ym(i);a.push(r),r.view&&(o=!0)}else o||ym(i).view&&(o=!0);vc=!0,ry(i,dn===0?t:t+"_"+dn,n),dn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||T0(e.child,t,n,a,l)&&(o=!0));e=e.sibling}return o}function _a(e,t){for(;e!==null;)e.tag===5?sy(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||_a(e.child,t)),e=e.sibling}function ju(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ju(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=cl(t.default,t.share),t!=="none"&&(Ii(e,n,t,null,!1)||_a(e.child,!1))}e=e.sibling}}function em(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=ll(a,n),o=cl(a.default,n.paired?a.share:a.enter);o!=="none"?Ii(e,l,o,null,!1)?(ju(e),n.paired||t||_i(e,a.onEnter)):_a(e.child,!1):ju(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)em(e,t),e=e.sibling;else ju(e)}function tm(e){if(wn!==null&&wn.size!==0){var t=wn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var o=cl(n.default,n.share);if(o!=="none"&&(Ii(e,a,o,null,!1)?(o=e.stateNode,l.paired=o,o.paired=l,_i(e,n.onShare)):_a(e.child,!1)),t.delete(a),t.size===0)break}}}tm(e)}e=e.sibling}}}function nm(e){if(e.tag===30){var t=e.memoizedProps,n=ll(t,e.stateNode),a=wn!==null?wn.get(n):void 0,l=cl(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(Ii(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,wn.delete(n),_i(e,t.onShare)):_i(e,t.onExit):_a(e.child,!1)),wn!==null&&tm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)nm(e),e=e.sibling;else wn!==null&&tm(e)}function N0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=ll(t,e.stateNode);t=cl(t.default,t.update),e.flags&=-5,t!=="none"&&Ii(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&N0(e);e=e.sibling}}function am(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,_a(e.child,!1))}am(e)}e=e.sibling}}function Yu(e){if(e.tag===30)e.stateNode.paired=null,_a(e.child,!1),am(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Yu(e),e=e.sibling;else am(e)}function E0(e){for(e=e.child;e!==null;)e.tag===30?_a(e.child,!1):(e.subtreeFlags&33554432)!==0&&E0(e),e=e.sibling}function cp(e,t,n,a,l,o,i){for(var r=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&dn<o.length){var u=o[dn],c=ym(s);(u.view||c.view)&&(r=!0);var p;if(p=(e.flags&4)===0)if(c.clip)p=!0;else{p=u.rect;var m=c.rect;p=p.y!==m.y||p.x!==m.x||p.height!==m.height||p.width!==m.width}p&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&ry(s,dn===0?n:n+"_"+dn,l),r&&(e.flags&4)!==0||(ka===null&&(ka=[]),ka.push(s,dn===0?a:a+"_"+dn,t.memoizedProps)),dn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:cp(e,t.child,n,a,l,o,i)&&(r=!0));t=t.sibling}return r}function w0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=ll(n,a),o=cl(n.default,n.update);if(t){a=a.clones;var i=a===null?null:a.map(bx)}else i=e.memoizedState,e.memoizedState=null;a=e;var r=e.child;dn=0,l=cp(a,r,l,l,o,i,!1),(e.flags&4)!==0&&l&&(t||_i(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&w0(e,t);e=e.sibling}}var wt=!1,Me=!1,wa=!1,of=!1,Fg=typeof WeakSet=="function"?WeakSet:Set,Mt=null,Ma=!1,Vr=!1,yc=!1,lm=!1;function XC(e,t,n){if(e=e.containerInfo,gm=Pi,e=dv(e),Vm(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var o=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var r=0,s=-1,u=-1,c=0,p=0,m=e,f=null;t:for(;;){for(var v;m!==a||o!==0&&m.nodeType!==3||(s=r+o),m!==i||l!==0&&m.nodeType!==3||(u=r+l),m.nodeType===3&&(r+=m.nodeValue.length),(v=m.firstChild)!==null;)f=m,m=v;for(;;){if(m===e)break t;if(f===a&&++c===o&&(s=r),f===i&&++p===l&&(u=r),(v=m.nextSibling)!==null)break;m=f,f=m.parentNode}m=v}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(bm={focusedElem:e,selectionRange:a},Pi=!1,n=(n&335544064)===n,Mt=t,t=n?9270:1024;Mt!==null;){if(e=Mt,n&&(a=e.deletions,a!==null))for(o=0;o<a.length;o++)n&&nm(a[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ig(e),Mu(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&nm(a),Mu(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Ig(e),Mu(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,Mt=a):(n&&N0(e),Mu(n))}}wn=null}function Mu(e){for(;Mt!==null;){var t=Mt,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var o=t.stateNode;try{var i=Ao(t.type,l);n=o.getSnapshotBeforeUpdate(i,a),o.__reactInternalSnapshotBeforeUpdate=n}catch(r){Oe(t,t.return,r)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Sm(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Sm(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=ll(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=cl(l.default,l.update),l!=="none"&&Ii(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(z(163))}if(a=t.sibling,a!==null){a.return=t.return,Mt=a;break}Mt=t.return}}function M0(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Ra(e,n),a&4&&Ss(5,n);break;case 1:if(Ra(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){Oe(n,n.return,i)}else{var l=Ao(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){Oe(n,n.return,i)}}a&64&&y0(n),a&512&&Aa(n,n.return);break;case 3:if(Ra(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Av(e,t)}catch(i){Oe(n,n.return,i)}}break;case 27:t===null&&a&4&&x0(n);case 26:case 5:Ra(e,n),t===null&&a&4&&$f(n),a&512&&Aa(n,n.return);break;case 12:Ra(e,n);break;case 31:Ra(e,n),a&4&&O0(e,n);break;case 13:Ra(e,n),a&4&&D0(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=ex.bind(null,n),zx(e,n))));break;case 22:if(a=n.memoizedState!==null||wt,!a){var o=t!==null&&t.memoizedState!==null||Me;t=wt,l=Me,wt=a,(Me=o)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),sa(e,n,a)):Ra(e,n),wt=t,Me=l}break;case 30:Ra(e,n),a&512&&Aa(n,n.return);break;case 7:a&512&&Aa(n,n.return);default:Ra(e,n)}}function om(e,t){for(e=e.child;e!==null;)R0(e,t),e=e.sibling}function R0(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;l.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){Oe(e,e.return,s)}im(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,xe=!0}catch(s){Oe(e,e.return,s)}break;case 18:try{var r=e.stateNode;t?fb(r,!0):fb(e.stateNode,!1)}catch(s){Oe(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&om(e,t);break;default:om(e,t)}}function im(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:R0(n,a);break e;case 22:n.memoizedState===null&&im(n,a);break e;default:im(n,a)}}e=e.sibling}}function A0(e){var t=e.alternate;t!==null&&(e.alternate=null,A0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ac(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ye=null,un=!1;function ra(e,t,n){for(n=n.child;n!==null;)k0(e,t,n),n=n.sibling}function k0(e,t,n){if(An&&typeof An.onCommitFiberUnmount=="function")try{An.onCommitFiberUnmount(ms,n)}catch{}switch(n.tag){case 26:Me||zt(n,t),ra(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Me&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Me||zt(n,t),Jr(n);var a=Ye,l=un;$l(n.type)&&(Ye=n.stateNode,un=!1),ra(e,t,n),by(n.stateNode,n.type,n.memoizedProps),Ye=a,un=l;break;case 5:Me||zt(n,t),Jr(n);case 6:if(n.tag===6&&Jr(n),a=Ye,l=un,Ye=null,ra(e,t,n),Ye=a,un=l,Ye!==null)if(un)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(n.stateNode),xe=!0}catch(o){Oe(n,t,o)}else try{Ye.removeChild(n.stateNode),xe=!0}catch(o){Oe(n,t,o)}break;case 18:Ye!==null&&(un?(e=Ye,db(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ji(e)):db(Ye,n.stateNode));break;case 4:a=Ye,l=un,Ye=n.stateNode.containerInfo,un=!0,ra(e,t,n),Ye=a,un=l;break;case 0:case 11:case 14:case 15:Ql(2,n,t),Me||Ql(4,n,t),ra(e,t,n);break;case 1:Me||(zt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&S0(n,t,a)),ra(e,t,n);break;case 21:ra(e,t,n);break;case 22:Me=(a=Me)||n.memoizedState!==null,ra(e,t,n),Me=a;break;case 30:zt(n,t),ra(e,t,n);break;case 7:Me||zt(n,t),ra(e,t,n);break;default:ra(e,t,n)}}function O0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ji(e)}catch(n){Oe(t,t.return,n)}}}function D0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ji(e)}catch(n){Oe(t,t.return,n)}}function PC(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Fg),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Fg),t;default:throw Error(z(435,e.tag))}}function Ru(e,t){var n=PC(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=tx.bind(null,e,a);a.then(l,l)}})}function en(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var o=a[l],i=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if($l(s.type)){Ye=s.stateNode,un=!1;break e}break;case 5:Ye=s.stateNode,un=!1;break e;case 3:case 4:Ye=s.stateNode.containerInfo,un=!0;break e}s=s.return}if(Ye===null)throw Error(z(160));k0(i,r,o),Ye=null,un=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)z0(t,e,n),t=t.sibling}var ua=null;function z0(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var o=0;o<a.length;o++){var i=a[o];i.ref.impl=i.nextImpl}en(t,e,n),tn(e),l&4&&(Ql(3,e,e.return),Ss(3,e),Ql(5,e,e.return));break;case 1:en(t,e,n),tn(e),l&512&&(Me||a===null||zt(a,a.return)),l&64&&wt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ua,en(t,e,n),tn(e),l&512&&(Me||a===null||zt(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(wt)e.stateNode=iy(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=o.ownerDocument||o;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[gs]||a[Bt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),Lt(a,t,n),a[Bt]=e,Rt(a),t=a;break e;case"link":if(o=Sb("link","href",l).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}a=l.createElement(t),Lt(a,t,n),l.head.appendChild(a);break;case"meta":if(o=Sb("meta","content",l).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(a=o[i],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}a=l.createElement(t),Lt(a,t,n),l.head.appendChild(a);break;default:throw Error(z(468,t))}a[Bt]=e,Rt(a),t=a}e.stateNode=t}else wt||Tm(o,e.type,e.stateNode);else e.stateNode=yb(o,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||Me||t.parentNode.removeChild(t)):l.count--,n===null?wt||Tm(o,e.type,e.stateNode):yb(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&af(e,e.memoizedProps,a.memoizedProps);break;case 27:en(t,e,n),tn(e),l&512&&(Me||a===null||zt(a,a.return)),a!==null&&l&4&&af(e,e.memoizedProps,a.memoizedProps);break;case 5:if(o=wa,wa=!1,en(t,e,n),wa=o,tn(e),l&512&&(Me||a===null||zt(a,a.return)),e.flags&32){t=e.stateNode;try{Bi(t,""),xe=!0}catch(c){Oe(e,e.return,c)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,af(e,t,a!==null?a.memoizedProps:t)),l&1024&&(of=!0);break;case 6:if(en(t,e,n),tn(e),l&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,xe=!0}catch(c){Oe(e,e.return,c)}}break;case 3:if(xe=!1,Qu=null,o=ua,ua=ss(t.containerInfo),en(t,e,n),ua=o,tn(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{ji(t.containerInfo)}catch(c){Oe(e,e.return,c)}of&&(of=!1,B0(e)),xe=!1;break;case 4:l=wa,wa=wt,a=ng(),o=ua,ua=ss(e.stateNode.containerInfo),en(t,e,n),tn(e),ua=o,xe&&Vr&&(yc=!0),xe=a,wa=l;break;case 12:en(t,e,n),tn(e);break;case 31:en(t,e,n),tn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ru(e,t)));break;case 13:en(t,e,n),tn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Xc=Rn()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ru(e,t)));break;case 22:o=e.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var r=wt,s=Me,u=wa;wt=r||o,wa=u||o,Me=s||i,en(t,e,n),Me=s,wa=u,wt=r,tn(e),l&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||a===null||i||wt||Me||(t=i||Me,n=wt,a=Me,wt=o||wt,Me=t,wl(e,2),wt=n,Me=a),!o&&wa||om(e,o)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ru(e,n))));break;case 19:en(t,e,n),tn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ru(e,t)));break;case 30:l&512&&(Me||a===null||zt(a,a.return)),l=ng(),o=Vr,i=(n&335544064)===n,r=e.memoizedProps,Vr=i&&cl(r.default,r.update)!=="none",en(t,e,n),tn(e),i&&a!==null&&xe&&(e.flags|=4),Vr=o,xe=l;break;case 21:break;case 7:l&512&&(Me||a===null||zt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:en(t,e,n),tn(e)}}function tn(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(C0(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(up(l)){var o=l.stateNode;a===null?a=[o]:a.push(o)}if(sp(l))break;l=l.return}var i=a;if(n==null)throw Error(z(160));switch(n.tag){case 27:var r=n.stateNode,s=lf(e);bc(e,s,r,i);break;case 5:var u=n.stateNode;n.flags&32&&(Bi(u,""),n.flags&=-33);var c=lf(e);bc(e,c,u,i);break;case 3:case 4:var p=n.stateNode.containerInfo,m=lf(e);Wf(e,m,p,i);break;default:throw Error(z(161))}}catch(f){Oe(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function B0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;B0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Pi=!0,t.reset(),Pi=!1),e=e.sibling}}function ii(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)H0(t,e),t=t.sibling;else w0(t,!1)}function H0(e,t){var n=e.alternate;if(n===null)em(e,!1);else switch(e.tag){case 3:if(lm=Ma=!1,Qg(),ii(t,e),!Ma&&!yc){if(e=ka,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];sy(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),lm=!0}ka=null;break;case 5:ii(t,e);break;case 4:a=Ma,Ma=!1,ii(t,e),Ma&&(yc=!0),Ma=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?em(e,!1):ii(t,e));break;case 30:a=Ma,l=Qg(),Ma=!1,ii(t,e),Ma&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=ll(o,i),i=ll(n.memoizedProps,i);var r=cl(o.default,o.update);r==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,dn=0,t=cp(e,n,t,i,r,o,!0),dn!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(_i(e,e.memoizedProps.onUpdate),ka=l):l!==null&&(l.push.apply(l,ka),ka=l),Ma=(e.flags&32)!==0?!0:a;break;default:ii(t,e)}}function Ra(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)M0(e,t.alternate,t),t=t.sibling}function wl(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:Ql(4,n,n.return),wl(n,a);break;case 1:zt(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&S0(n,n.return,l),wl(n,a);break;case 27:(a&2)!==0&&by(n.stateNode,n.type,n.memoizedProps);case 5:zt(n,n.return),n.tag!==5&&n.tag!==27||Jr(n),wl(n,a);break;case 6:Jr(n);break;case 26:zt(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||Me||l.parentNode.removeChild(l),wl(n,a);break;case 22:n.memoizedState===null&&wl(n,a);break;case 30:zt(n,n.return),wl(n,a);break;case 7:zt(n,n.return);default:wl(n,a)}e=e.sibling}}function sa(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,o=t,i=o.flags,r=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:sa(l,o,n),Ss(4,o);break;case 1:if(sa(l,o,n),a=o,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(c){Oe(a,a.return,c)}if(a=o,l=a.updateQueue,l!==null){var s=a.stateNode;try{var u=l.shared.hiddenCallbacks;if(u!==null)for(l.shared.hiddenCallbacks=null,l=0;l<u.length;l++)Rv(u[l],s)}catch(c){Oe(a,a.return,c)}}r&&i&64&&y0(o),Aa(o,o.return);break;case 27:(n&2)!==0&&x0(o);case 5:o.tag!==5&&o.tag!==27||Kg(o),sa(l,o,n),r&&a===null&&i&4&&$f(o),Aa(o,o.return);break;case 6:Kg(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||wt||Tm(ss(s.ownerDocument),o.type,s),sa(l,o,n),r&&a===null&&i&4&&$f(o),Aa(o,o.return);break;case 12:sa(l,o,n);break;case 31:sa(l,o,n),r&&i&4&&O0(l,o);break;case 13:sa(l,o,n),r&&i&4&&D0(l,o);break;case 22:o.memoizedState===null&&sa(l,o,n),Aa(o,o.return);break;case 30:sa(l,o,n),Aa(o,o.return);break;case 7:Aa(o,o.return);default:sa(l,o,n)}t=t.sibling}}function dp(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&vs(n))}function fp(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&vs(e))}function qn(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)V0(e,t,n,a),t=t.sibling;else l&&E0(t)}function V0(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Yu(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:qn(e,t,n,a),o&2048&&Ss(9,t);break;case 1:qn(e,t,n,a);break;case 3:qn(e,t,n,a),l&&lm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&vs(o)));break;case 12:if(o&2048){qn(e,t,n,a),o=t.stateNode;try{var i=t.memoizedProps,r=i.id,s=i.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(u){Oe(t,t.return,u)}}else qn(e,t,n,a);break;case 31:qn(e,t,n,a);break;case 13:qn(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?(l&&r!==null&&r.memoizedState===null&&Yu(r),i._visibility&2?qn(e,t,n,a):Kr(e,t)):(l&&r!==null&&r.memoizedState!==null&&Yu(t),i._visibility&2?qn(e,t,n,a):(i._visibility|=2,si(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),o&2048&&dp(r,t);break;case 24:qn(e,t,n,a),o&2048&&fp(t.alternate,t);break;case 30:l&&(o=t.alternate,o!==null&&(_a(o.child,!0),_a(t.child,!0))),qn(e,t,n,a);break;default:qn(e,t,n,a)}}function si(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,r=n,s=a,u=i.flags;switch(i.tag){case 0:case 11:case 15:si(o,i,r,s,l),Ss(8,i);break;case 23:break;case 22:var c=i.stateNode;i.memoizedState!==null?c._visibility&2?si(o,i,r,s,l):Kr(o,i):(c._visibility|=2,si(o,i,r,s,l)),l&&u&2048&&dp(i.alternate,i);break;case 24:si(o,i,r,s,l),l&&u&2048&&fp(i.alternate,i);break;default:si(o,i,r,s,l)}t=t.sibling}}function Kr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:Kr(n,a),l&2048&&dp(a.alternate,a);break;case 24:Kr(n,a),l&2048&&fp(a.alternate,a);break;default:Kr(n,a)}t=t.sibling}}var ho=8192;function fo(e,t,n){if(e.subtreeFlags&ho)for(e=e.child;e!==null;)_0(e,t,n),e=e.sibling}function _0(e,t,n){switch(e.tag){case 26:fo(e,t,n),e.flags&ho&&(e.memoizedState!==null?Kx(n,ua,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&xb(n,e)));break;case 5:fo(e,t,n),e.flags&ho&&(e=e.stateNode,(t&335544128)===t&&xb(n,e));break;case 3:case 4:var a=ua;ua=ss(e.stateNode.containerInfo),fo(e,t,n),ua=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=ho,ho=16777216,fo(e,t,n),ho=a):fo(e,t,n));break;case 30:if((e.flags&ho)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,wn===null&&(wn=new Map),wn.set(a,l)}fo(e,t,n);break;default:fo(e,t,n)}}function L0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ar(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Mt=a,G0(a,e)}L0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)U0(e),e=e.sibling}function U0(e){switch(e.tag){case 0:case 11:case 15:Ar(e),e.flags&2048&&Ql(9,e,e.return);break;case 3:Ar(e);break;case 12:Ar(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ju(e)):Ar(e);break;default:Ar(e)}}function Ju(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Mt=a,G0(a,e)}L0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ql(8,t,t.return),Ju(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ju(t));break;default:Ju(t)}e=e.sibling}}function G0(e,t){for(;Mt!==null;){var n=Mt;switch(n.tag){case 0:case 11:case 15:Ql(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:vs(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Mt=a;else e:for(n=e;Mt!==null;){a=Mt;var l=a.sibling,o=a.return;if(A0(a),a===n){Mt=null;break e}if(l!==null){l.return=o,Mt=l;break e}Mt=o}}}var jC={getCacheForType:function(e){var t=Ht(pt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ht(pt).controller.signal}},YC=typeof WeakMap=="function"?WeakMap:Map,Te=0,Be=null,he=null,be=0,Ae=0,Tn=null,zl=!1,Qi=!1,mp=!1,sl=0,lt=0,Fl=0,xo=0,Sc=0,Mn=0,Vi=0,Ir=null,cn=null,rm=!1,Xc=0,q0=0,Cc=1/0,xc=null,Xl=null,Ze=0,da=null,ko=null,Va=0,sm=0,um=null,X0=null,Ai=null,ki=null,Oi=null,Qr=0,Ku=null;function On(){return(Te&2)!==0&&be!==0?be&-be:ee.T!==null?hp():Jb()}function P0(){if(Mn===0)if((be&536870912)===0||fe){var e=hu;hu<<=1,(hu&3932160)===0&&(hu=262144),Mn=e}else Mn=536870912;return e=Ut.current,e!==null&&(e.flags|=32),Mn}function _i(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=cy(ll(e.memoizedProps,n))),ki===null&&(ki=[]),ki.push(t.bind(null,a))}}function mn(e,t,n){(e===Be&&(Ae===2||Ae===9)||e.cancelPendingCommit!==null)&&(Li(e,0),Bl(e,be,Mn,!1)),hs(e,n),((Te&2)===0||e!==Be)&&(e===Be&&((Te&2)===0&&(xo|=n),lt===4&&Bl(e,be,Mn,!1)),Ua(e))}function j0(e,t,n){if((Te&6)!==0)throw Error(z(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ps(e,t),l=a?IC(e,t):rf(e,t,!0),o=a;do{if(l===0){Qi&&!a&&Bl(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!JC(n)){l=rf(e,t,!1),o=!1;continue}if(l===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var r=e;l=Ir;var s=r.current.memoizedState.isDehydrated;if(s&&(Li(r,i).flags|=256),i=rf(r,i,!1),i!==2&&i!==6){if(mp&&!s){r.errorRecoveryDisabledLanes|=o,xo|=o,l=4;break e}o=cn,cn=l,o!==null&&(cn===null?cn=o:cn.push.apply(cn,o))}l=i}if(o=!1,l!==2)continue}}if(l===1){Li(e,0),Bl(e,t,0,!0);break}e:{switch(a=e,o=l,o){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Bl(a,t,Mn,!zl);break e;case 2:cn=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(l=Xc+300-Rn(),10<l)){if(Bl(a,t,Mn,!zl),Rc(a,0,!0)!==0)break e;Va=t,a.timeoutHandle=bp(Zg.bind(null,a,n,cn,xc,rm,t,Mn,xo,Vi,zl,o,"Throttled",-0,0),l);break e}Zg(a,n,cn,xc,rm,t,Mn,xo,Vi,zl,o,null,-0,0)}}break}while(!0);Ua(e)}function Zg(e,t,n,a,l,o,i,r,s,u,c,p,m,f){e.timeoutHandle=-1;var v=t.subtreeFlags,x=(o&335544064)===o;if(p=null,(x||v&8192||(v&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Da},wn=null,_0(t,o,p),x&&(v=p,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(v.count++,v.waitingForViewTransition=!0,v=us.bind(v),x.finished.then(v,v))),v=(o&62914560)===o?Xc-Rn():(o&4194048)===o?q0-Rn():0,v=Ix(p,v),v!==null)){Va=o,e.cancelPendingCommit=v(Wg.bind(null,e,t,o,n,a,l,i,r,s,u,c,p,null,m,f)),Bl(e,o,i,!u);return}Wg(e,t,o,n,a,l,i,r,s,u,c,p)}function JC(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],o=l.getSnapshot;l=l.value;try{if(!Dn(o(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Bl(e,t,n,a){t=qb(e,t),t&=~Sc,t&=~xo,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var o=31-kn(l),i=1<<o;a[o]=-1,l&=~i}n!==0&&Pb(e,n,t)}function Pc(){return(Te&6)===0?(Cs(0,!1),!1):!0}function pp(){if(he!==null){if(Ae===0)var e=he.return;else e=he,el=Ho=null,Zm(e),wi=null,ns=0,e=he;for(;e!==null;)v0(e.alternate,e),e=e.return;he=null}}function Li(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,px(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Va=0,pp(),Be=e,he=n=tl(e.current,null),be=t,Ae=0,Tn=null,zl=!1,Qi=ps(e,t),mp=!1,Vi=Mn=Sc=xo=Fl=lt=0,cn=Ir=null,rm=!1,sl=qb(e,t),zc(),n}function Y0(e,t){oe=null,ee.H=pc,t===Ki||t===Vc?(t=Ng(),Ae=3):t===Pm?(t=Ng(),Ae=4):Ae=t===op?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Tn=t,he===null&&(lt=1,hc(e,Jn(t,e.current)))}function J0(){var e=Ut.current;return e===null?!0:(be&4194048)===be?It===null:(be&62914560)===be||(be&536870912)!==0?e===It:!1}function K0(){var e=ee.H;return ee.H=pc,e===null?pc:e}function I0(){var e=ee.A;return ee.A=jC,e}function Tc(){lt=4,zl||(be&4194048)!==be&&Ut.current!==null||(Qi=!0),(Fl&134217727)===0&&(xo&134217727)===0||Be===null||Bl(Be,be,Mn,!1)}function rf(e,t,n){var a=Te;Te|=2;var l=K0(),o=I0();(Be!==e||be!==t)&&(xc=null,Li(e,t)),t=!1;var i=lt;e:do try{if(Ae!==0&&he!==null){var r=he,s=Tn;switch(Ae){case 8:pp(),i=6;break e;case 3:case 2:case 9:case 6:Ut.current===null&&(t=!0);var u=Ae;if(Ae=0,Tn=null,Ci(e,r,s,u),n&&Qi){i=0;break e}break;default:u=Ae,Ae=0,Tn=null,Ci(e,r,s,u)}}KC(),i=lt;break}catch(c){Y0(e,c)}while(!0);return t&&e.shellSuspendCounter++,el=Ho=null,Te=a,ee.H=l,ee.A=o,he===null&&(Be=null,be=0,zc()),i}function KC(){for(;he!==null;)Q0(he)}function IC(e,t){var n=Te;Te|=2;var a=K0(),l=I0();Be!==e||be!==t?(xc=null,Cc=Rn()+500,Li(e,t)):Qi=ps(e,t);e:do try{if(Ae!==0&&he!==null){t=he;var o=Tn;t:switch(Ae){case 1:Ae=0,Tn=null,Ci(e,t,o,1);break;case 2:case 9:if(Tg(o)){Ae=0,Tn=null,$g(t);break}t=function(){Ae!==2&&Ae!==9||Be!==e||(Ae=7),Ua(e)},o.then(t,t);break e;case 3:Ae=7;break e;case 4:Ae=5;break e;case 7:Tg(o)?(Ae=0,Tn=null,$g(t)):(Ae=0,Tn=null,Ci(e,t,o,7));break;case 5:var i=null;switch(he.tag){case 26:i=he.memoizedState;case 5:case 27:var r=he;if(i?Sy(i):r.stateNode.complete){Ae=0,Tn=null;var s=r.sibling;if(s!==null)he=s;else{var u=r.return;u!==null?(he=u,jc(u)):he=null}break t}}Ae=0,Tn=null,Ci(e,t,o,5);break;case 6:Ae=0,Tn=null,Ci(e,t,o,6);break;case 8:pp(),lt=6;break e;default:throw Error(z(462))}}QC();break}catch(c){Y0(e,c)}while(!0);return el=Ho=null,ee.H=a,ee.A=l,Te=n,he!==null?0:(Be=null,be=0,zc(),lt)}function QC(){for(;he!==null&&!f1();)Q0(he)}function Q0(e){var t=b0(e.alternate,e,sl);e.memoizedProps=e.pendingProps,t===null?jc(e):he=t}function $g(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Gg(n,t,t.pendingProps,t.type,void 0,be);break;case 11:t=Gg(n,t,t.pendingProps,t.type.render,t.ref,be);break;case 5:Zm(t);var a=t;a===At&&(fe?(rc(a),a.tag===5&&a.stateNode!=null&&(qe=a.stateNode)):(rc(a),fe=!0));default:v0(n,t),t=he=yv(t,sl),t=b0(n,t,sl)}e.memoizedProps=e.pendingProps,t===null?jc(e):he=t}function Ci(e,t,n,a){el=Ho=null,Zm(t),wi=null,ns=0;var l=t.return;try{if(VC(e,l,t,n,be)){lt=1,hc(e,Jn(n,e.current)),he=null;return}}catch(o){if(l!==null)throw he=l,o;lt=1,hc(e,Jn(n,e.current)),he=null;return}t.flags&32768?(fe||a===1?e=!0:Qi||(be&536870912)!==0?e=!1:(zl=e=!0,(a===2||a===9||a===3||a===6)&&(a=Ut.current,a!==null&&a.tag===13&&(a.flags|=16384))),F0(t,e)):jc(t)}function jc(e){var t=e;do{if((t.flags&32768)!==0){F0(t,zl);return}e=t.return;var n=GC(t.alternate,t,sl);if(n!==null){he=n;return}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);lt===0&&(lt=5)}function F0(e,t){do{var n=qC(e.alternate,e);if(n!==null){n.flags&=32767,he=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){he=e;return}he=e=n}while(e!==null);lt=6,he=null}function Wg(e,t,n,a,l,o,i,r,s,u,c,p){e.cancelPendingCommit=null;do Yc();while(Ze!==0);if((Te&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===Be&&(he=Be=null,be=0),ko=t,da=e,Va=n,um=l,X0=a,FC(e,t,n,i,r,s,p)}}function FC(e,t,n,a,l,o,i){var r=t.lanes|t.childLanes;if(sm=r,r|=_m,x1(e,n,r,a,l,o),ki=null,(n&335544064)===n?(Oi=NC(e),a=10262):(Oi=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,nx(nc,function(){return mm(),null})):(e.callbackNode=null,e.callbackPriority=0),vc=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=ee.T,ee.T=null,l=Ne.p,Ne.p=2,o=Te,Te|=4;try{XC(e,t,n)}finally{Te=o,Ne.p=l,ee.T=a}}Ze=1,vc?Ai=Sx(i,e.containerInfo,Oi,cm,dm,$C,fm,mm,ZC,null,null):(cm(),dm(),fm())}function ZC(e){if(Ze!==0){var t=da.onRecoverableError;t(e,{componentStack:null})}}function $C(){Ze===3&&(Ze=0,H0(ko,da),Ze=4)}function cm(){if(Ze===1){Ze=0;var e=da,t=ko,n=Va,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=ee.T,ee.T=null;var l=Ne.p;Ne.p=2;var o=Te;Te|=4;try{Vr=yc=!1,z0(t,e,n),n=bm;var i=dv(e.containerInfo),r=n.focusedElem,s=n.selectionRange;if(i!==r&&r&&r.ownerDocument&&cv(r.ownerDocument.documentElement,r)){if(s!==null&&Vm(r)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in r)r.selectionStart=u,r.selectionEnd=Math.min(c,r.value.length);else{var p=r.ownerDocument||document,m=p&&p.defaultView||window;if(m.getSelection){var f=m.getSelection(),v=r.textContent.length,x=Math.min(s.start,v),N=s.end===void 0?x:Math.min(s.end,v);!f.extend&&x>N&&(i=N,N=x,x=i);var h=hg(r,x),g=hg(r,N);if(h&&g&&(f.rangeCount!==1||f.anchorNode!==h.node||f.anchorOffset!==h.offset||f.focusNode!==g.node||f.focusOffset!==g.offset)){var S=p.createRange();S.setStart(h.node,h.offset),f.removeAllRanges(),x>N?(f.addRange(S),f.extend(g.node,g.offset)):(S.setEnd(g.node,g.offset),f.addRange(S))}}}}for(p=[],f=r;f=f.parentNode;)f.nodeType===1&&p.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<p.length;r++){var y=p[r];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Pi=!!gm,bm=gm=null}finally{Te=o,Ne.p=l,ee.T=a}}e.current=t,Ze=2}}function dm(){if(Ze===2){Ze=0;var e=da,t=ko,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=ee.T,ee.T=null;var a=Ne.p;Ne.p=2;var l=Te;Te|=4;try{M0(e,t.alternate,t)}finally{Te=l,Ne.p=a,ee.T=n}}Ze=3}}function fm(){if(Ze===4||Ze===3){Ze=0;var e=Ai;Ai=null,m1();var t=da,n=ko,a=Va,l=X0,o=(a&335544064)===a?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?Ze=5:(Ze=0,ko=da=null,Z0(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(Xl=null),km(a),n=n.stateNode,An&&typeof An.onCommitFiberRoot=="function")try{An.onCommitFiberRoot(ms,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=ee.T,o=Ne.p,Ne.p=2,ee.T=null;try{for(var i=t.onRecoverableError,r=0;r<l.length;r++){var s=l[r];i(s.value,{componentStack:s.stack})}}finally{ee.T=n,Ne.p=o}}if(l=ki,i=Oi,Oi=null,l!==null&&(ki=null,i===null&&(i=[]),e!==null))for(s=0;s<l.length;s++)n=(0,l[s])(i),n!==void 0&&e.finished.finally(n);(Va&3)!==0&&Yc(),Ua(t),o=t.pendingLanes,(a&261930)!==0&&(o&42)!==0?t===Ku?Qr++:(Qr=0,Ku=t):(Qr=0,Ku=null),Cs(0,!1)}}function Z0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,vs(t)))}function Yc(){return Ai!==null&&(Ai.skipTransition(),Ai=null),cm(),dm(),fm(),mm()}function mm(){if(Ze!==5)return!1;var e=da,t=sm;sm=0;var n=km(Va),a=ee.T,l=Ne.p;try{Ne.p=32>n?32:n,ee.T=null,n=um,um=null;var o=da,i=Va;if(Ze=0,ko=da=null,Va=0,(Te&6)!==0)throw Error(z(331));var r=Te;if(Te|=4,U0(o.current),V0(o,o.current,i,n),Te=r,Cs(0,!1),An&&typeof An.onPostCommitFiberRoot=="function")try{An.onPostCommitFiberRoot(ms,o)}catch{}return!0}finally{Ne.p=l,ee.T=a,Z0(e,t)}}function eb(e,t,n){t=Jn(n,t),t=Jf(e.stateNode,t,2),e=Ul(e,t,2),e!==null&&(hs(e,2),Ua(e))}function Oe(e,t,n){if(e.tag===3)eb(e,e,n);else for(;t!==null;){if(t.tag===3){eb(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Xl===null||!Xl.has(a))){e=Jn(n,e),n=f0(2),a=Ul(t,n,2),a!==null&&(m0(n,a,t,e),hs(a,2),Ua(a));break}}t=t.return}}function sf(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new YC;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(mp=!0,l.add(n),e=WC.bind(null,e,t,n),t.then(e,e))}function WC(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Be===e&&(be&n)===n&&((lt===4||lt===3&&(be&62914560)===be&&300>Rn()-Xc)&&(Te&2)===0?Li(e,0):Sc|=n,Vi===be&&(Vi=0)),Ua(e)}function $0(e,t){t===0&&(t=Xb()),e=Bo(e,t),e!==null&&(hs(e,t),Ua(e))}function ex(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),$0(e,n)}function tx(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(z(314))}a!==null&&a.delete(t),$0(e,n)}function nx(e,t){return Rm(e,t)}var Ui=null,ui=null,pm=!1,Nc=!1,uf=!1,Hl=0;function Ua(e){e!==ui&&e.next===null&&(ui===null?Ui=ui=e:ui=ui.next=e),Nc=!0,pm||(pm=!0,lx())}function Cs(e,t){if(!uf&&Nc){uf=!0;do for(var n=!1,a=Ui;a!==null;){if(!t)if(e!==0){var l=a.pendingLanes;if(l===0)var o=0;else{var i=a.suspendedLanes,r=a.pingedLanes;o=(1<<31-kn(42|e)+1)-1,o&=l&~(i&~r),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,tb(a,o))}else o=be,o=Rc(a,a===Be?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||ps(a,o)||(n=!0,tb(a,o));a=a.next}while(n);uf=!1}}function ax(){W0()}function W0(){Nc=pm=!1;var e=0;Hl!==0&&mx()&&(e=Hl);for(var t=Rn(),n=null,a=Ui;a!==null;){var l=a.next,o=ey(a,t);o===0?(a.next=null,n===null?Ui=l:n.next=l,l===null&&(ui=n)):(n=a,(e!==0||(o&3)!==0)&&(Nc=!0)),a=l}Ze!==0&&Ze!==5||Cs(e,!1),Hl!==0&&(Hl=0)}function ey(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-kn(o),r=1<<i,s=l[i];s===-1?((r&n)===0||(r&a)!==0)&&(l[i]=C1(r,t)):s<=t&&(e.expiredLanes|=r),o&=~r}if(t=Be,n=be,n=Rc(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Ae===2||Ae===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Gd(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ps(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&Gd(a),km(n)){case 2:case 8:n=Ub;break;case 32:n=nc;break;case 268435456:n=Gb;break;default:n=nc}return a=ty.bind(null,e),n=Rm(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&Gd(a),e.callbackPriority=2,e.callbackNode=null,2}function ty(e,t){if(Ze!==0&&Ze!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Yc()&&e.callbackNode!==n)return null;var a=be;return a=Rc(e,e===Be?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(j0(e,a,t),ey(e,Rn()),e.callbackNode!=null&&e.callbackNode===n?ty.bind(null,e):null)}function tb(e,t){if(Yc())return null;j0(e,t,!0)}function lx(){hx(function(){(Te&6)!==0?Rm(Lb,ax):W0()})}function hp(){if(Hl===0){var e=wo;e===0&&(e=pu,pu<<=1,(pu&261888)===0&&(pu=256)),Hl=e}return Hl}function nb(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Hu(e)}function ox(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var o=nb((l[hn]||null).action),i=a.submitter;i&&(t=(t=i[hn]||null)?nb(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var r=new kc("action","action",null,a,l);e.push({event:r,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Hl!==0){var s=new FormData(l,i);jf(n,{pending:!0,data:s,method:l.method,action:o},null,s)}}else typeof o=="function"&&(r.preventDefault(),s=new FormData(l,i),jf(n,{pending:!0,data:s,method:l.method,action:o},o,s))},currentTarget:l}]})}}for(Au=0;Au<zf.length;Au++)ku=zf[Au],ab=ku.toLowerCase(),lb=ku[0].toUpperCase()+ku.slice(1),fa(ab,"on"+lb);var ku,ab,lb,Au;fa(mv,"onAnimationEnd");fa(pv,"onAnimationIteration");fa(hv,"onAnimationStart");fa("dblclick","onDoubleClick");fa("focusin","onFocus");fa("focusout","onBlur");fa(gC,"onTransitionRun");fa(bC,"onTransitionStart");fa(vC,"onTransitionCancel");fa(gv,"onTransitionEnd");zi("onMouseEnter",["mouseout","mouseover"]);zi("onMouseLeave",["mouseout","mouseover"]);zi("onPointerEnter",["pointerout","pointerover"]);zi("onPointerLeave",["pointerout","pointerover"]);Do("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Do("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Do("onBeforeInput",["compositionend","keypress","textInput","paste"]);Do("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Do("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Do("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var os="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ix=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(os));function ny(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var i=a.length-1;0<=i;i--){var r=a[i],s=r.instance,u=r.currentTarget;if(r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=u;try{o(l)}catch(c){lc(c)}l.currentTarget=null,o=s}else for(i=0;i<a.length;i++){if(r=a[i],s=r.instance,u=r.currentTarget,r=r.listener,s!==o&&l.isPropagationStopped())break e;o=r,l.currentTarget=u;try{o(l)}catch(c){lc(c)}l.currentTarget=null,o=s}}}}function pe(e,t){var n=t[$h];n===void 0&&(n=t[$h]=new Set);var a=e+"__bubble";n.has(a)||(ay(t,e,2,!1),n.add(a))}function cf(e,t,n){var a=0;t&&(a|=4),ay(n,e,a,t)}var Ou="_reactListening"+Math.random().toString(36).slice(2);function gp(e){if(!e[Ou]){e[Ou]=!0,Ib.forEach(function(n){n!=="selectionchange"&&(ix.has(n)||cf(n,!1,e),cf(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ou]||(t[Ou]=!0,cf("selectionchange",!1,t))}}function ay(e,t,n,a){switch(My(t)){case 2:var l=$x;break;case 8:l=Wx;break;default:l=Tp}n=l.bind(null,t,n,e),l=void 0,!Af||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function df(e,t,n,a,l){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var r=a.stateNode.containerInfo;if(r===l)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===l)return;i=i.return}for(;r!==null;){if(i=go(r),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=o=i;continue e}r=r.parentNode}}a=a.return}nv(function(){var u=o,c=Dm(n),p=[];e:{var m=bv.get(e);if(m!==void 0){var f=kc,v=e;switch(e){case"keypress":if(_u(n)===0)break e;case"keydown":case"keyup":f=J1;break;case"focusin":v="focus",f=Jd;break;case"focusout":v="blur",f=Jd;break;case"beforeblur":case"afterblur":f=Jd;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=ig;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=B1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=Z1;break;case mv:case pv:case hv:f=_1;break;case gv:f=W1;break;case"scroll":case"scrollend":f=D1;break;case"wheel":f=tC;break;case"copy":case"cut":case"paste":f=U1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=sg;break;case"submit":f=Q1;break;case"toggle":case"beforetoggle":f=aC}var x=(t&4)!==0,N=!x&&(e==="scroll"||e==="scrollend"),h=x?m!==null?m+"Capture":null:m;x=[];for(var g=u,S;g!==null;){var y=g;if(S=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||S===null||h===null||(y=Zr(g,h),y!=null&&x.push(is(g,y,S))),N)break;g=g.return}0<x.length&&(m=new f(m,v,null,n,c),p.push({event:m,listeners:x}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",f&&n!==Rf&&(v=n.relatedTarget||n.fromElement)&&(go(v)||v[Yi]))break e;(m||f)&&(v=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,m?(f=n.relatedTarget||n.toElement,m=u,f=f?go(f):null,f!==null&&(N=fs(f),x=f.tag,f!==N||x!==5&&x!==27&&x!==6)&&(f=null)):(m=null,f=u),m!==f&&(x=ig,y="onMouseLeave",h="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(x=sg,y="onPointerLeave",h="onPointerEnter",g="pointer"),N=m==null?v:Br(m),S=f==null?v:Br(f),v=new x(y,g+"leave",m,n,c),v.target=N,v.relatedTarget=S,y=null,go(c)===u&&(x=new x(h,g+"enter",f,n,c),x.target=S,x.relatedTarget=N,y=x),N=y,x=m&&f?gf(m,f,rx):null,m!==null&&ob(p,v,m,x,!1),f!==null&&N!==null&&ob(p,N,f,x,!0)))}e:{if(m=u?Br(u):window,f=m.nodeName&&m.nodeName.toLowerCase(),f==="select"||f==="input"&&m.type==="file")var w=fg;else if(dg(m))if(sv)w=mC;else{w=dC;var R=cC}else f=m.nodeName,!f||f.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?u&&Om(u.elementType)&&(w=fg):w=fC;if(w&&(w=w(e,u))){rv(p,w,n,c);break e}R&&R(e,m,u)}switch(R=u?Br(u):window,e){case"focusin":(dg(R)||R.contentEditable==="true")&&(hi=R,Of=u,Ur=null);break;case"focusout":Ur=Of=hi=null;break;case"mousedown":Df=!0;break;case"contextmenu":case"mouseup":case"dragend":Df=!1,gg(p,n,c);break;case"selectionchange":if(hC)break;case"keydown":case"keyup":gg(p,n,c)}var k;if(Hm)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else pi?ov(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(lv&&n.locale!=="ko"&&(pi||C!=="onCompositionStart"?C==="onCompositionEnd"&&pi&&(k=av()):(Ol=c,zm="value"in Ol?Ol.value:Ol.textContent,pi=!0)),R=Ec(u,C),0<R.length&&(C=new rg(C,e,null,n,c),p.push({event:C,listeners:R}),k?C.data=k:(k=iv(n),k!==null&&(C.data=k)))),(k=oC?iC(e,n):rC(e,n))&&(C=Ec(u,"onBeforeInput"),0<C.length&&(R=new rg("onBeforeInput","beforeinput",null,n,c),p.push({event:R,listeners:C}),R.data=k)),ox(p,e,u,n,c)}ny(p,t)})}function is(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ec(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,o=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||o===null||(l=Zr(e,n),l!=null&&a.unshift(is(e,l,o)),l=Zr(e,t),l!=null&&a.push(is(e,l,o))),e.tag===3)return a;e=e.return}return[]}function rx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ob(e,t,n,a,l){for(var o=t._reactName,i=[];n!==null&&n!==a;){var r=n,s=r.alternate,u=r.stateNode;if(r=r.tag,s!==null&&s===a)break;r!==5&&r!==26&&r!==27||u===null||(s=u,l?(u=Zr(n,o),u!=null&&i.unshift(is(n,u,s))):l||(u=Zr(n,o),u!=null&&i.push(is(n,u,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var sx=/\r\n?/g,ux=/\u0000|\uFFFD/g;function ib(e){return(typeof e=="string"?e:""+e).replace(sx,`
`).replace(ux,"")}function ly(e,t){return t=ib(t),ib(e)===t}function ke(e,t,n,a,l,o){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Bi(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Bi(e,""+a);else return;break;case"className":bu(e,"class",a);break;case"tabIndex":bu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":bu(e,n,a);break;case"style":tv(e,a,o);return;case"data":if(t!=="object"){bu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Hu(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&ke(e,t,"name",l.name,l,null),ke(e,t,"formEncType",l.formEncType,l,null),ke(e,t,"formMethod",l.formMethod,l,null),ke(e,t,"formTarget",l.formTarget,l,null)):(ke(e,t,"encType",l.encType,l,null),ke(e,t,"method",l.method,l,null),ke(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Hu(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Da);return;case"onScroll":a!=null&&pe("scroll",e);return;case"onScrollEnd":a!=null&&pe("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Hu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":pe("beforetoggle",e),pe("toggle",e),Bu(e,"popover",a);break;case"xlinkActuate":Za(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Za(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Za(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Za(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Za(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Za(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Za(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Za(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Za(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Bu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=k1.get(n)||n,Bu(e,n,a);else return}xe=!0}function hm(e,t,n,a,l,o){switch(n){case"style":tv(e,a,o);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(z(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Bi(e,a);else if(typeof a=="number"||typeof a=="bigint")Bi(e,""+a);else return;break;case"onScroll":a!=null&&pe("scroll",e);return;case"onScrollEnd":a!=null&&pe("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Da);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Qb.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),o=n.slice(2,l?n.length-7:void 0),t=e[hn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,a,l);break e}xe=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Bu(e,n,a)}return}xe=!0}function Lt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pe("error",e),pe("load",e);var a=!1,l=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:ke(e,t,o,i,n,null)}}l&&ke(e,t,"srcSet",n.srcSet,n,null),a&&ke(e,t,"src",n.src,n,null);return;case"input":pe("invalid",e);var r=o=i=l=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var c=n[a];if(c!=null)switch(a){case"name":l=c;break;case"type":i=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":o=c;break;case"defaultValue":r=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(z(137,t));break;default:ke(e,t,a,c,n,null)}}$b(e,o,r,s,u,i,l,!1);return;case"select":pe("invalid",e),a=i=o=null;for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case"value":o=r;break;case"defaultValue":i=r;break;case"multiple":a=r;default:ke(e,t,l,r,n,null)}t=o,n=i,e.multiple=!!a,t!=null?Ti(e,!!a,t,!1):n!=null&&Ti(e,!!a,n,!0);return;case"textarea":pe("invalid",e),o=l=a=null;for(i in n)if(n.hasOwnProperty(i)&&(r=n[i],r!=null))switch(i){case"value":a=r;break;case"defaultValue":l=r;break;case"children":o=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(z(91));break;default:ke(e,t,i,r,n,null)}ev(e,a,l,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":ke(e,t,s,a,n,null));return;case"dialog":pe("beforetoggle",e),pe("toggle",e),pe("cancel",e),pe("close",e);break;case"iframe":case"object":pe("load",e);break;case"video":case"audio":for(a=0;a<os.length;a++)pe(os[a],e);break;case"image":pe("error",e),pe("load",e);break;case"details":pe("toggle",e);break;case"embed":case"source":case"link":pe("error",e),pe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:ke(e,t,u,a,n,null)}return;default:if(Om(t)){for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!==void 0&&hm(e,t,c,a,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(a=n[r],a!=null&&ke(e,t,r,a,n,null))}var cx={};function dx(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,o=null,i=null,r=null,s=null,u=null,c=null;for(f in n){var p=n[f];if(n.hasOwnProperty(f)&&p!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(f)||ke(e,t,f,null,a,p)}}for(var m in a){var f=a[m];if(p=n[m],a.hasOwnProperty(m)&&(f!=null||p!=null))switch(m){case"type":f!==p&&(xe=!0),o=f;break;case"name":f!==p&&(xe=!0),l=f;break;case"checked":f!==p&&(xe=!0),u=f;break;case"defaultChecked":f!==p&&(xe=!0),c=f;break;case"value":f!==p&&(xe=!0),i=f;break;case"defaultValue":f!==p&&(xe=!0),r=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(z(137,t));break;default:f!==p&&ke(e,t,m,f,a,p)}}Mf(e,i,r,s,u,c,o,l);return;case"select":f=i=r=m=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":f=s;default:a.hasOwnProperty(o)||ke(e,t,o,null,a,s)}for(l in a)if(o=a[l],s=n[l],a.hasOwnProperty(l)&&(o!=null||s!=null))switch(l){case"value":o!==s&&(xe=!0),m=o;break;case"defaultValue":o!==s&&(xe=!0),r=o;break;case"multiple":o!==s&&(xe=!0),i=o;default:o!==s&&ke(e,t,l,o,a,s)}t=r,n=i,a=f,m!=null?Ti(e,!!n,m,!1):!!a!=!!n&&(t!=null?Ti(e,!!n,t,!0):Ti(e,!!n,n?[]:"",!1));return;case"textarea":f=m=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null&&!a.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:ke(e,t,r,null,a,l)}for(i in a)if(l=a[i],o=n[i],a.hasOwnProperty(i)&&(l!=null||o!=null))switch(i){case"value":l!==o&&(xe=!0),m=l;break;case"defaultValue":l!==o&&(xe=!0),f=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:l!==o&&ke(e,t,i,l,a,o)}Wb(e,m,f);return;case"option":for(var v in n)m=n[v],n.hasOwnProperty(v)&&m!=null&&!a.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:ke(e,t,v,null,a,m));for(s in a)m=a[s],f=n[s],a.hasOwnProperty(s)&&m!==f&&(m!=null||f!=null)&&(s==="selected"?(m!==f&&(xe=!0),e.selected=m&&typeof m!="function"&&typeof m!="symbol"):ke(e,t,s,m,a,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)m=n[x],n.hasOwnProperty(x)&&m!=null&&!a.hasOwnProperty(x)&&ke(e,t,x,null,a,m);for(u in a)if(m=a[u],f=n[u],a.hasOwnProperty(u)&&m!==f&&(m!=null||f!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(z(137,t));break;default:ke(e,t,u,m,a,f)}return;default:if(Om(t)){for(var N in n)m=n[N],n.hasOwnProperty(N)&&m!==void 0&&!a.hasOwnProperty(N)&&hm(e,t,N,void 0,a,m);for(c in a)m=a[c],f=n[c],!a.hasOwnProperty(c)||m===f||m===void 0&&f===void 0||hm(e,t,c,m,a,f);return}}for(var h in n)m=n[h],n.hasOwnProperty(h)&&m!=null&&!a.hasOwnProperty(h)&&ke(e,t,h,null,a,m);for(p in a)m=a[p],f=n[p],!a.hasOwnProperty(p)||m===f||m==null&&f==null||ke(e,t,p,m,a,f)}function rb(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function fx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],o=l.transferSize,i=l.initiatorType,r=l.duration;if(o&&r&&rb(i)){for(i=0,r=l.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>r)break;var c=s.transferSize,p=s.initiatorType;c&&rb(p)&&(s=s.responseEnd,i+=c*(s<r?1:(r-u)/(s-u)))}if(--a,t+=8*(o+i)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var gm=null,bm=null;function rs(e){return e.nodeType===9?e:e.ownerDocument}function sb(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function oy(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function iy(e,t,n,a){return n=rs(n).createElement(e),n[Bt]=a,n[hn]=t,Lt(n,e,t),Rt(n),n}function vm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ff=null;function mx(){var e=window.event;return e&&e.type==="popstate"?e===ff?!1:(ff=e,!0):(ff=null,!1)}var bp=typeof setTimeout=="function"?setTimeout:void 0,px=typeof clearTimeout=="function"?clearTimeout:void 0,ub=typeof Promise=="function"?Promise:void 0,cb=typeof requestAnimationFrame=="function"?requestAnimationFrame:bp,hx=typeof queueMicrotask=="function"?queueMicrotask:typeof ub<"u"?function(e){return ub.resolve(null).then(e).catch(gx)}:bp;function gx(e){setTimeout(function(){throw e})}function $l(e){return e==="head"}function db(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),ji(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")pf(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,pf(n);for(var o=n.firstChild;o;){var i=o.nextSibling,r=o.nodeName;o[gs]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&pf(e.ownerDocument.body);n=l}while(n);ji(t)}function fb(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function ry(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var o=t[l];0<o.width&&0<o.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function sy(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function uy(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ym(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return uy(t,n,e)}function bx(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return uy(t,n,e)}function vx(e){return e.documentElement.clientHeight}function yx(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Sx(e,t,n,a,l,o,i,r,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var m=u.defaultView,f=m.navigation&&m.navigation.transition,v=u.fonts.status;a();var x=[];if(v==="loaded"&&(vx(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),v=x.length,e!==null)for(var N=e.suspenseyImages,h=0,g=0;g<N.length;g++){var S=N[g];if(!S.complete){var y=S.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<m.innerHeight&&y.left<m.innerWidth){if(h+=Cy(S),h>Fu){x.length=v;break}S=new Promise(yx.bind(S)),x.push(S)}}}if(0<x.length)return m=Promise.race([Promise.all(x),new Promise(function(w){return setTimeout(w,500)})]).then(l,l),(f?Promise.allSettled([f.finished,m]):m).then(o,o);if(l(),f)return f.finished.then(o,o);o()},types:n});u.__reactViewTransition=c;var p=[];return c.ready.then(function(){for(var m=u.documentElement.getAnimations({subtree:!0}),f=0;f<m.length;f++){var v=m[f],x=v.effect,N=x.pseudoElement;if(N!=null&&N.startsWith("::view-transition")){p.push(v),v=x.getKeyframes();for(var h=N=void 0,g=!0,S=0;S<v.length;S++){var y=v[S],w=y.width;if(N===void 0)N=w;else if(N!==w){g=!1;break}if(w=y.height,h===void 0)h=w;else if(h!==w){g=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}g&&N!==void 0&&h!==void 0&&(x.setKeyframes(v),g=getComputedStyle(x.target,x.pseudoElement),g.width!==N||g.height!==h)&&(g=v[0],g.width=N,g.height=h,g=v[v.length-1],g.width=N,g.height=h,x.setKeyframes(v))}}i()},function(m){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof m=="object"&&m!==null&&m.name==="InvalidStateError"&&(m.message==="View transition was skipped because document visibility state is hidden."||m.message==="Skipping view transition because document visibility state has become hidden."||m.message==="Skipping view transition because viewport size changed."||m.message==="Transition was aborted because of invalid state")&&(m=null),m!==null&&s(m)}finally{a(),l(),i()}}),c.finished.finally(function(){for(var m=0;m<p.length;m++)p[m].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),r()}),c}catch{return a(),l(),i(),null}}function bo(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}bo.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:He({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};bo.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var o=n[l].effect;o!==null&&o.target===e&&o.pseudoElement===t&&a.push(n[l])}return a};bo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function cy(e){return{name:e,group:new bo("group",e),imagePair:new bo("image-pair",e),old:new bo("old",e),new:new bo("new",e)}}function zn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}zn.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(dy(o,e,t,n)===-1){var i=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(l=i.removeEventListener.bind(i,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=Gi(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:l}),pn(this._fragmentFiber.child,!1,Cx,e,r,a)}this._eventListeners=o}};function Cx(e,t,n,a){return St(e).addEventListener(t,n,a),!1}zn.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=dy(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var o=l.cleanup;l=Gi(l.optionsOrUseCapture),pn(this._fragmentFiber.child,!1,xx,e,n,l),a.splice(t,1),o!==null&&o()}};function xx(e,t,n,a){return St(e).removeEventListener(t,n,a),!1}function Gi(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function mb(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function dy(e,t,n,a){if(e.length===0)return-1;a=mb(a);for(var l=0;l<e.length;l++){var o=e[l];if(o.type===t&&o.listener===n&&mb(o.optionsOrUseCapture)===a)return l}return-1}zn.prototype.dispatchEvent=function(e){var t=Oo(this._fragmentFiber);if(t===null)return!0;t=St(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var o=n[l];a.addEventListener(o.type,o.attachedListener,Gi(o.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)o=n[l],a.removeEventListener(o.type,o.attachedListener,Gi(o.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};zn.prototype.focus=function(e){pn(this._fragmentFiber.child,!0,fy,e,void 0,void 0)};function fy(e,t){return e.tag===6?!1:(e=St(e),Bx(e,t))}zn.prototype.focusLast=function(e){var t=[];pn(this._fragmentFiber.child,!0,vp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!fy(t[n],e);n--);};function vp(e,t){return t.push(e),!1}zn.prototype.blur=function(){var e=Oo(this._fragmentFiber);e!==null&&(e=St(e),e=rs(e).activeElement,e!==null&&pn(this._fragmentFiber.child,!1,Tx,e,void 0,void 0))};function Tx(e,t){return e.tag===6?!1:(e=St(e),e===t||e.contains(t)?(t.blur(),!0):!1)}zn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),pn(this._fragmentFiber.child,!1,Nx,e,void 0,void 0)};function Nx(e,t){return e.tag===6||(e=St(e),t.observe(e)),!1}zn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),pn(this._fragmentFiber.child,!1,Ex,e,void 0,void 0);for(var n=t=0;n<ca.length;n++){var a=ca[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):ca[t++]=a}ca.length=t}};function Ex(e,t){return e.tag===6||(e=St(e),t.unobserve(e)),!1}var ca=[],mf=!1;function wx(e,t,n){ca.push({fragmentInstance:e,observer:t,instance:n}),mf||(mf=!0,Hx(function(){mf=!1;var a=ca;ca=[];for(var l=0;l<a.length;l++){var o=a[l];o.observer.unobserve(o.instance)}}))}zn.prototype.getClientRects=function(){var e=[];return pn(this._fragmentFiber.child,!1,Mx,e,void 0,void 0),e};function Mx(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=St(e),t.push.apply(t,e.getClientRects());return!1}zn.prototype.getRootNode=function(e){var t=Oo(this._fragmentFiber);return t===null?this:St(t).getRootNode(e)};zn.prototype.compareDocumentPosition=function(e){var t=Oo(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];pn(this._fragmentFiber.child,!1,vp,n,void 0,void 0);var a=St(t);if(n.length===0){if(n=a,Jh(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Bb(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=St(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=St(n[0]),l=St(n[n.length-1]);var o=Jh(this._fragmentFiber)?t.parentElement:a;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),r=l.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=a&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||o&&l===e||s||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!o&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Rx(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Rx(e,t,n,a,l){var o=go(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=l.ownerDocument,l===o||l===o.documentElement||l===o.body;e:{for(o=t,t=Oo(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=gf(n,o,Kh),t===null?t=!1:(pn(t,!0,l1,o,n),o=ci,ci=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===a)&&(t=gf(a,o,Kh),t===null?t=!1:(pn(t,!0,o1,o,a),o=ci,hf=ci=null,t=o!==null)),t):!1}function pb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}zn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];pn(this._fragmentFiber.child,!1,vp,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Bb(this._fragmentFiber);if(a=n?a[1]||a[0]||Oo(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=St(a),pb(e,n);return}if(a=St(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=St(l),pb(l,n)):St(l).scrollIntoView(e),a+=n?-1:1}};function Ax(e,t){return e=St(e),my(e,t),!1}function my(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function py(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,Gi(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,r=0;r<ca.length;r++){var s=ca[r];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(ca[i++]=s)}ca.length=i,o.observe(e)}),my(e,t))}function kx(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,Gi(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?wx(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Sm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Sm(n),Ac(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Ox(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[gs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=In(e.nextSibling),e===null)break}return null}function Dx(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=In(e.nextSibling),e===null))return null;return e}function hy(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=In(e.nextSibling),e===null))return null;return e}function Cm(e){return e.data==="$?"||e.data==="$~"}function yp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function zx(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function In(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var xm=null;function hb(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return In(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function gb(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Bx(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function Hx(e){cb(function(){cb(function(t){return e(t)})})}function gy(e,t,n){switch(t=rs(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function by(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&ke(e,t,a,null,cx,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Da&&(e.onclick=null),Ac(e)}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ac(e)}var Qn=new Map,bb=new Set;function ss(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var dl=Ne.d;Ne.d={f:Vx,r:_x,D:Lx,C:Ux,L:Gx,m:qx,X:Px,S:Xx,M:jx};function Vx(){var e=dl.f(),t=Pc();return e||t}function _x(e){var t=Ji(e);t!==null&&t.tag===5&&t.type==="form"?t0(t):dl.r(e)}var Fi=typeof document>"u"?null:document;function vy(e,t,n){var a=Fi;if(a&&typeof t=="string"&&t){var l=Yn(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),bb.has(l)||(bb.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),Lt(t,"link",e),Rt(t),a.head.appendChild(t)))}}function Lx(e){dl.D(e),vy("dns-prefetch",e,null)}function Ux(e,t){dl.C(e,t),vy("preconnect",e,t)}function Gx(e,t,n){dl.L(e,t,n);var a=Fi;if(a&&e&&t){var l='link[rel="preload"][as="'+Yn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Yn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Yn(n.imageSizes)+'"]')):l+='[href="'+Yn(e)+'"]';var o=l;switch(t){case"style":o=qi(e);break;case"script":o=Zi(e)}if(!(Qn.has(o)||(e=He({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Qn.set(o,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(xs(o))||t==="script"&&a.querySelector(Ts(o))))){var i=a.createElement("link");Lt(i,"link",e),t==="style"&&(i[ac]=!0,i.onload=i.onerror=function(){Kb(i)}),Rt(i),a.head.appendChild(i)}}}function qx(e,t){dl.m(e,t);var n=Fi;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+Yn(a)+'"][href="'+Yn(e)+'"]',o=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Zi(e)}if(!Qn.has(o)&&(e=He({rel:"modulepreload",href:e},t),Qn.set(o,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ts(o)))return}a=n.createElement("link"),Lt(a,"link",e),Rt(a),n.head.appendChild(a)}}}function Xx(e,t,n){dl.S(e,t,n);var a=Fi;if(a&&e){var l=xi(a).hoistableStyles,o=qi(e);t=t||"default";var i=l.get(o);if(!i){var r={loading:0,preload:null};if(i=a.querySelector(xs(o)))r.loading=5;else{e=He({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Qn.get(o))&&Sp(e,n);var s=i=a.createElement("link");Rt(s),Lt(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){r.loading|=1}),s.addEventListener("error",function(){r.loading|=2}),r.loading|=4,Iu(i,t,a)}i={type:"stylesheet",instance:i,count:1,state:r},l.set(o,i)}}}function Px(e,t){dl.X(e,t);var n=Fi;if(n&&e){var a=xi(n).hoistableScripts,l=Zi(e),o=a.get(l);o||(o=n.querySelector(Ts(l)),o||(e=He({src:e,async:!0},t),(t=Qn.get(l))&&Cp(e,t),o=n.createElement("script"),Rt(o),Lt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function jx(e,t){dl.M(e,t);var n=Fi;if(n&&e){var a=xi(n).hoistableScripts,l=Zi(e),o=a.get(l);o||(o=n.querySelector(Ts(l)),o||(e=He({src:e,async:!0,type:"module"},t),(t=Qn.get(l))&&Cp(e,t),o=n.createElement("script"),Rt(o),Lt(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(l,o))}}function vb(e,t,n,a){var l=(l=Vl.current)?ss(l):null;if(!l)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=qi(n.href),t=xi(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=qi(n.href);var o=xi(l).hoistableStyles,i=o.get(e);if(i||(l=l.ownerDocument||l,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=l.querySelector(xs(e)))?o._p||(i.instance=o,i.state.loading=5):(o=Qn.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Qn.set(e,o)),Yx(l,e,o,i.state))),t&&a===null)throw Error(z(528,""));return i}if(t&&a!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Zi(n),t=xi(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function qi(e){return'href="'+Yn(e)+'"'}function xs(e){return'link[rel="stylesheet"]['+e+"]"}function yy(e){return He({},e,{"data-precedence":e.precedence,precedence:null})}function Yx(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[ac]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[ac]=!0,t.onload=t.onerror=Kb.bind(null,t),Lt(t,"link",n),Rt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Zi(e){return'[src="'+Yn(e)+'"]'}function Ts(e){return"script[async]"+e}function yb(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Yn(n.href)+'"]');if(a)return t.instance=a,Rt(a),a;var l=He({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Rt(a),Lt(a,"style",l),Iu(a,n.precedence,e),t.instance=a;case"stylesheet":l=qi(n.href);var o=e.querySelector(xs(l));if(o)return t.state.loading|=4,t.instance=o,Rt(o),o;a=yy(n),(l=Qn.get(l))&&Sp(a,l),o=(e.ownerDocument||e).createElement("link"),Rt(o);var i=o;return i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),Lt(o,"link",a),t.state.loading|=4,Iu(o,n.precedence,e),t.instance=o;case"script":return o=Zi(n.src),(l=e.querySelector(Ts(o)))?(t.instance=l,Rt(l),l):(a=n,(l=Qn.get(o))&&(a=He({},n),Cp(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),Rt(l),Lt(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Iu(a,n.precedence,e));return t.instance}function Iu(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,o=l,i=0;i<a.length;i++){var r=a[i];if(r.dataset.precedence===t)o=r;else if(o!==l)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Sp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Cp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Qu=null;function Sb(e,t,n){if(Qu===null){var a=new Map,l=Qu=new Map;l.set(n,a)}else l=Qu,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var o=n[l];if(!(o[gs]||o[Bt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var r=a.get(i);r?r.push(o):a.set(i,[o])}}return a}function Tm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Jx(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Cb(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Sy(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Cy(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function xb(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Cy(t),e.suspenseyImages.push(t)),e=Qx.bind(e),t.decode().then(e,e))}function Kx(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=qi(a.href),o=t.querySelector(xs(l));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=us.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,Rt(o);return}o=t.ownerDocument||t,a=yy(a),(l=Qn.get(l))&&Sp(a,l),o=o.createElement("link"),Rt(o);var i=o;i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),Lt(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=us.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Fu=0;function Ix(e,t){return e.stylesheets&&e.count===0&&Zu(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Zu(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Fu===0&&(Fu=62500*fx());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zu(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Fu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function xy(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Zu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function us(){this.count--,xy(this)}function Qx(){this.imgCount--,xy(this)}var wc=null;function Zu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,wc=new Map,t.forEach(Fx,e),wc=null,us.call(e))}function Fx(e,t){if(!(t.state.loading&4)){var n=wc.get(e);if(n)var a=n.get(null);else{n=new Map,wc.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<l.length;o++){var i=l[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),a=i)}a&&n.set(null,a)}l=t.instance,i=l.getAttribute("data-precedence"),o=n.get(i)||a,o===a&&n.set(null,l),n.set(i,l),this.count++,a=us.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),o?o.parentNode.insertBefore(l,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Xi={$$typeof:Oa,Provider:null,Consumer:null,_currentValue:vo,_currentValue2:vo,_threadCount:0};function Zx(e,t,n,a,l,o,i,r,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qd(0),this.hiddenUpdates=qd(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ty(e,t,n,a,l,o,i,r,s,u,c,p){return e=new Zx(e,t,n,i,s,u,c,p,r),t=1,o===!0&&(t|=24),o=fn(3,null,null,t),e.current=o,o.stateNode=e,t=qm(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},jm(o),e}function Ny(e){return e?(e=vi,e):vi}function Ey(e,t,n,a,l,o){l=Ny(l),a.context===null?a.context=l:a.pendingContext=l,a=Ll(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=Ul(e,a,t),n!==null&&(mn(n,e,t),qr(n,e,t))}function Tb(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function xp(e,t){Tb(e,t),(e=e.alternate)&&Tb(e,t)}function wy(e){if(e.tag===13||e.tag===31){var t=Bo(e,67108864);t!==null&&mn(t,e,67108864),xp(e,67108864)}}function Nb(e){if(e.tag===13||e.tag===31){var t=On();t=Am(t);var n=Bo(e,t);n!==null&&mn(n,e,t),xp(e,t)}}var Pi=!0;function $x(e,t,n,a){var l=ee.T;ee.T=null;var o=Ne.p;try{Ne.p=2,Tp(e,t,n,a)}finally{Ne.p=o,ee.T=l}}function Wx(e,t,n,a){var l=ee.T;ee.T=null;var o=Ne.p;try{Ne.p=8,Tp(e,t,n,a)}finally{Ne.p=o,ee.T=l}}function Tp(e,t,n,a){if(Pi){var l=Nm(a);if(l===null)df(e,t,a,Mc,n),Eb(e,a);else if(tT(l,e,t,n,a))a.stopPropagation();else if(Eb(e,a),t&4&&-1<eT.indexOf(e)){for(;l!==null;){var o=Ji(l);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=mo(o.pendingLanes);if(i!==0){var r=o;for(r.pendingLanes|=2,r.entangledLanes|=2;i;){var s=1<<31-kn(i);r.entanglements[1]|=s,i&=~s}Ua(o),(Te&6)===0&&(Cc=Rn()+500,Cs(0,!1))}}break;case 31:case 13:r=Bo(o,2),r!==null&&mn(r,o,2),Pc(),xp(o,2)}if(o=Nm(a),o===null&&df(e,t,a,Mc,n),o===l)break;l=o}l!==null&&a.stopPropagation()}else df(e,t,a,null,n)}}function Nm(e){return e=Dm(e),Np(e)}var Mc=null;function Np(e){if(Mc=null,e=go(e),e!==null){var t=fs(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Ob(t),e!==null)return e;e=null}else if(n===31){if(e=Db(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Mc=e,null}function My(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(p1()){case Lb:return 2;case Ub:return 8;case nc:case h1:return 32;case Gb:return 268435456;default:return 32}default:return 32}}var Em=!1,Pl=null,jl=null,Yl=null,cs=new Map,ds=new Map,Al=[],eT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Eb(e,t){switch(e){case"focusin":case"focusout":Pl=null;break;case"dragenter":case"dragleave":jl=null;break;case"mouseover":case"mouseout":Yl=null;break;case"pointerover":case"pointerout":cs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ds.delete(t.pointerId)}}function kr(e,t,n,a,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[l]},t!==null&&(t=Ji(t),t!==null&&wy(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function tT(e,t,n,a,l){switch(t){case"focusin":return Pl=kr(Pl,e,t,n,a,l),!0;case"dragenter":return jl=kr(jl,e,t,n,a,l),!0;case"mouseover":return Yl=kr(Yl,e,t,n,a,l),!0;case"pointerover":var o=l.pointerId;return cs.set(o,kr(cs.get(o)||null,e,t,n,a,l)),!0;case"gotpointercapture":return o=l.pointerId,ds.set(o,kr(ds.get(o)||null,e,t,n,a,l)),!0}return!1}function Ry(e){var t=go(e.target);if(t!==null){var n=fs(t);if(n!==null){if(t=n.tag,t===13){if(t=Ob(n),t!==null){e.blockedOn=t,Zh(e.priority,function(){Nb(n)});return}}else if(t===31){if(t=Db(n),t!==null){e.blockedOn=t,Zh(e.priority,function(){Nb(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $u(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Nm(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Rf=a,n.target.dispatchEvent(a),Rf=null}else return t=Ji(n),t!==null&&wy(t),e.blockedOn=n,!1;t.shift()}return!0}function wb(e,t,n){$u(e)&&n.delete(t)}function nT(){Em=!1,Pl!==null&&$u(Pl)&&(Pl=null),jl!==null&&$u(jl)&&(jl=null),Yl!==null&&$u(Yl)&&(Yl=null),cs.forEach(wb),ds.forEach(wb)}function Du(e,t){e.blockedOn===t&&(e.blockedOn=null,Em||(Em=!0,Ct.unstable_scheduleCallback(Ct.unstable_NormalPriority,nT)))}var zu=null;function Mb(e){zu!==e&&(zu=e,Ct.unstable_scheduleCallback(Ct.unstable_NormalPriority,function(){zu===e&&(zu=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Np(a||n)===null)continue;break}var o=Ji(n);o!==null&&(e.splice(t,3),t-=3,jf(o,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function ji(e){function t(s){return Du(s,e)}Pl!==null&&Du(Pl,e),jl!==null&&Du(jl,e),Yl!==null&&Du(Yl,e),cs.forEach(t),ds.forEach(t);for(var n=0;n<Al.length;n++){var a=Al[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Al.length&&(n=Al[0],n.blockedOn===null);)Ry(n),n.blockedOn===null&&Al.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],o=n[a+1],i=l[hn]||null;if(typeof o=="function")i||Mb(n);else if(i){var r=null;if(o&&o.hasAttribute("formAction")){if(l=o,i=o[hn]||null)r=i.formAction;else if(Np(l)!==null)continue}else r=i.action;typeof r=="function"?n[a+1]=r:(n.splice(a,3),a-=3),Mb(n)}}}function Ay(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return l=i})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Ep(e){this._internalRoot=e}Jc.prototype.render=Ep.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,a=On();Ey(n,a,e,t,null,null)};Jc.prototype.unmount=Ep.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ey(e.current,2,null,e,null,null),Pc(),t[Yi]=null}};function Jc(e){this._internalRoot=e}Jc.prototype.unstable_scheduleHydration=function(e){if(e){var t=Jb();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Al.length&&t!==0&&t<Al[n].priority;n++);Al.splice(n,0,e),n===0&&Ry(e)}};var Rb=Ab.version;if(Rb!=="19.3.1")throw Error(z(527,Rb,"19.3.1"));Ne.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=a1(t),e=e!==null?zb(e):null,e=e===null?null:e.stateNode,e};var aT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ee,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Or=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Or.isDisabled&&Or.supportsFiber))try{ms=Or.inject(aT),An=Or}catch{}var Or;Kc.createRoot=function(e,t){if(!kb(e))throw Error(z(299));var n=!1,a="",l=u0,o=c0,i=d0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Ty(e,1,!1,null,null,n,a,null,l,o,i,Ay),e[Yi]=t.current,gp(e),new Ep(t)};Kc.hydrateRoot=function(e,t,n){if(!kb(e))throw Error(z(299));var a=!1,l="",o=u0,i=c0,r=d0,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=Ty(e,1,!0,t,n??null,a,l,s,o,i,r,Ay),t.context=Ny(null),n=t.current,a=On(),a=Am(a),l=Ll(a),l.callback=null,Ul(n,l,a),n=a,t.current.lanes=n,hs(t,n),Ua(t),e[Yi]=t.current,gp(e),new Jc(t)};Kc.version="19.3.1"});var zy=Na((K2,Dy)=>{"use strict";_();function Oy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Oy)}catch(e){console.error(e)}}Oy(),Dy.exports=ky()});var Ly=Na(Fc=>{"use strict";_();var rT=Symbol.for("react.transitional.element"),sT=Symbol.for("react.fragment");function _y(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var l in t)l!=="key"&&(n[l]=t[l])}else n=t;return t=n.ref,{$$typeof:rT,type:e,key:a,ref:t!==void 0?t:null,props:n}}Fc.Fragment=sT;Fc.jsx=_y;Fc.jsxs=_y});var Q=Na((W2,Uy)=>{"use strict";_();Uy.exports=Ly()});_();var $=U(De(),1),CS=U(zy(),1);var ya={};Sd(ya,{Accordion:()=>tr,Alert:()=>ro,AlertDialog:()=>zs,ArrowDownIcon:()=>_p,AspectRatio:()=>Ks,Attachment:()=>gr,Avatar:()=>Vn,BackIcon:()=>fl,Badge:()=>rn,Blank:()=>Ia,Box:()=>no,Breadcrumb:()=>js,Bubble:()=>hr,Button:()=>te,ButtonGroup:()=>Ds,Calendar:()=>jo,CalendarIcon:()=>nd,Card:()=>Jo,Carousel:()=>Xs,Chart:()=>Io,CheckIcon:()=>qt,Checkbox:()=>Sn,ChevronIcon:()=>vn,ClockIcon:()=>Xp,CloseIcon:()=>on,Cluster:()=>vr,CodeBlock:()=>nt,Collapsible:()=>er,Collection:()=>nu,Combobox:()=>ao,Command:()=>lo,CommandIcon:()=>Ms,Confirm:()=>rd,ContextMenu:()=>Hs,CopyIcon:()=>Es,DataTable:()=>Ya,DatePicker:()=>fr,DateRange:()=>yl,Dialog:()=>cr,Direction:()=>Zs,DownIcon:()=>Fn,DownloadIcon:()=>Bp,Drawer:()=>Ls,DropIcon:()=>dT,DropdownMenu:()=>pl,Empty:()=>ba,EyeIcon:()=>Lp,Field:()=>Ot,FileIcon:()=>Ns,FirstIcon:()=>Op,Fold:()=>yn,FoldX:()=>bT,Form:()=>Cl,FormField:()=>gt,FormSection:()=>tu,Fuse:()=>We,GaugeIcon:()=>ed,GridIcon:()=>uT,HoverCard:()=>As,IconButton:()=>ja,InfoIcon:()=>qp,Inline:()=>bt,Input:()=>ye,InputGroup:()=>ar,InputOTP:()=>lr,Item:()=>ea,Joined:()=>ot,Kbd:()=>mr,Label:()=>Vs,LastIcon:()=>Dp,Ledger:()=>AT,ListIcon:()=>td,Marker:()=>$s,Menubar:()=>Bs,Message:()=>Ka,MessageScroller:()=>Ws,MoonIcon:()=>Vp,MoreIcon:()=>Up,MultiCombobox:()=>rr,MultiSelect:()=>pa,NativeSelect:()=>sr,NavigationMenu:()=>Ps,Pagination:()=>dr,PersonIcon:()=>cT,Picker:()=>bl,PlusIcon:()=>Uo,Popover:()=>Go,Pressable:()=>Zp,PrinterIcon:()=>ad,Progress:()=>ga,Questionnaire:()=>Qo,RadioGroup:()=>qo,Repeat:()=>Fp,Resizable:()=>Gs,ReturnIcon:()=>ld,Reveal:()=>br,SNAPPY:()=>id,ScrollArea:()=>Fs,SearchIcon:()=>$i,Select:()=>$n,SendIcon:()=>Wc,Sentence:()=>Fo,Separator:()=>Is,Sheet:()=>_s,Sidebar:()=>Us,SidebarIcon:()=>zp,Skeleton:()=>Ko,SlatsIcon:()=>ws,Slider:()=>ha,Spinner:()=>Qs,Stack:()=>_e,StackIcon:()=>Gp,Stage:()=>oo,SunIcon:()=>Hp,Surface:()=>_n,Switch:()=>Ft,Table:()=>Po,Tabs:()=>Xo,Tape:()=>ur,Textarea:()=>gl,TimeInput:()=>Yo,Toaster:()=>Qp,Toggle:()=>to,ToggleGroup:()=>ir,Tooltip:()=>Rs,Trace:()=>Sl,TrashIcon:()=>Wi,TrayIcon:()=>$c,Typography:()=>pr,UpDownIcon:()=>Zc,VisuallyHidden:()=>$p,WarnIcon:()=>ml,clamp:()=>Je,cx:()=>ve,engineName:()=>iT,loadRustEngine:()=>Ap,makeSpring:()=>ma,outline:()=>Xt,reducedMotion:()=>Bn,report:()=>ud,rove:()=>qa,rustField:()=>Wl,toast:()=>RT,useControlled:()=>me,useDirection:()=>NT,useField:()=>hl,useGlide:()=>Os,useHotkey:()=>qs,useIsoLayoutEffect:()=>ce,useMorph:()=>nr,useSieve:()=>sd,useSpring:()=>gn});_();_();var ln=U(De(),1),ve=(...e)=>e.filter(Boolean).join(" "),Je=(e,t,n)=>Math.min(n,Math.max(t,e)),ce=typeof window>"u"?ln.useEffect:ln.useLayoutEffect;function me(e,t,n){let[a,l]=(0,ln.useState)(t),o=e===void 0?a:e,i=(0,ln.useRef)(n);ce(()=>{i.current=n});let r=(0,ln.useCallback)(s=>{l(s),i.current?.(s)},[]);return[o,r]}var Qc=8192,lT=()=>Array.from({length:5},()=>new Float32Array(Qc)),[xt,Qt,Gt,Vo,_o]=lT(),oT=(e,t,n,a)=>{let l=n/a,o=0;for(let i=0;i<a;i++)for(let r=e;r<t;r++)Qt[r]+=((Gt[r]-xt[r])*Vo[r]-Qt[r]*_o[r])*l,xt[r]+=Qt[r]*l;for(let i=e;i<t;i++)Math.abs(Gt[i]-xt[i])<.002&&Math.abs(Qt[i])<.02?(xt[i]=Gt[i],Qt[i]=0):o++;return o},By=oT,Hy=!1,iT=()=>Hy?"rust":"js",Wl=null;async function Ap(e){try{let t=e instanceof Promise?await(await e).arrayBuffer():e,{instance:n}=await WebAssembly.instantiate(t),a=n.exports,l=[a.x,a.v,a.t,a.k,a.c].map(o=>new Float32Array(a.memory.buffer,o(),Qc));return[xt,Qt,Gt,Vo,_o].forEach((o,i)=>l[i].set(o)),[xt,Qt,Gt,Vo,_o]=l,By=a.step,Wl={boxes:new Float32Array(a.memory.buffer,a.boxes(),256*6),hulls:new Float32Array(a.memory.buffer,a.hulls(),6144),cells:new Float32Array(a.memory.buffer,a.cells(),65536),run:a.field},Hy=!0}catch{return!1}}var Ga=[],Ic=[],Lo=new Set,wp=0,Mp=0,Bn=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,kp=e=>{xt[e]=Gt[e],Qt[e]=0,Lo.delete(e),Ga[e]?.paint(xt[e],0),Ga[e]?.rest?.()},Vy=e=>{let t=Math.min((e-Mp)/1e3||.016666666666666666,.03333333333333333);Mp=e,By(0,Ga.length,t,8);for(let n of[...Lo])Qt[n]===0&&xt[n]===Gt[n]?kp(n):Ga[n]?.paint(xt[n],Qt[n]);wp=Lo.size?requestAnimationFrame(Vy):0},Rp=e=>{if(Bn())return kp(e);Lo.add(e),wp||(Mp=performance.now()-16,wp=requestAnimationFrame(Vy))};function ma(e,t,n=420,a=34,l){let o=Ic.pop()??Ga.length;if(o>=Qc){let i=e;return{to(r){i=r,t(),l?.()},jump(r){i=r,t()},tune(){},get:()=>i,end(){}}}return Ga[o]={paint:t,rest:l},xt[o]=Gt[o]=e,Qt[o]=0,Vo[o]=n,_o[o]=a,{to(i){Gt[o]===i&&xt[o]===i||(Gt[o]=i,Rp(o))},jump(i){xt[o]=Gt[o]=i,Qt[o]=0,Lo.delete(o),t()},tune(i,r){Vo[o]=i,_o[o]=r},get:()=>xt[o],end(){Lo.delete(o),Ga[o]=void 0,xt[o]=Gt[o]=Qt[o]=0,Ic.push(o)}}}function gn(e,t,n=420,a=34,l){let o=(0,ln.useRef)(-1),i=(0,ln.useRef)(t),r=(0,ln.useRef)(l),s=(0,ln.useRef)({x:e,k:n,c:a}),u=(0,ln.useRef)(null);return ce(()=>{i.current=t,r.current=l}),ce(()=>{let c=Ic.pop()??Ga.length;if(c>=Qc){i.current(s.current.x,0);return}return Ga[c]={paint:(p,m)=>i.current(p,m),rest:()=>r.current?.()},xt[c]=Gt[c]=s.current.x,Qt[c]=0,Vo[c]=s.current.k,_o[c]=s.current.c,o.current=c,i.current(xt[c],0),()=>{s.current.x=Gt[c],Lo.delete(c),Ga[c]=void 0,xt[c]=Gt[c]=Qt[c]=0,Ic.push(c),o.current=-1}},[]),u.current??={to(c){let p=o.current;if(p<0){s.current.x=c,i.current(c,0),r.current?.();return}Gt[p]=c,Rp(p)},jump(c){let p=o.current;if(s.current.x=c,p<0){i.current(c,0);return}Gt[p]=c,kp(p)},kick(c){let p=o.current;p<0||Bn()||(Qt[p]+=c,Rp(p))},tune(c,p){let m=o.current;m>=0&&(Vo[m]=c,_o[m]=p)},get(){return o.current<0?s.current.x:xt[o.current]}}}_();var Xa=U(De(),1);_();var j=U(Q(),1),bn=e=>function({size:n=18,className:a}){return(0,j.jsx)("svg",{className:a?`sl-ico ${a}`:"sl-ico",width:n,height:n,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.15,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e})},$e=(...e)=>bn(e.map(t=>(0,j.jsx)("path",{d:t},t))),$i=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,j.jsx)("path",{d:"m16 16 4.2 4.2"})]})),Uo=$e("M12 5v14","M5 12h14"),qt=$e("m5 12.5 4.6 4.6L19 7.5"),on=$e("M6 6l12 12","M18 6 6 18"),vn=$e("M9 5.8l5.1 4.9q1.4 1.3 0 2.6L9 18.2"),Op=$e("M5 5v14","M18 6l-5 5q-1 1 0 2l5 5"),Dp=$e("M19 5v14","M6 6l5 5q1 1 0 2l-5 5"),fl=$e("M15 5.8l-5.1 4.9q-1.4 1.3 0 2.6l5.1 4.9"),Fn=$e("M5.8 9l4.9 5.1q1.3 1.4 2.6 0L18.2 9"),Zc=$e("m8 9.5 4-4 4 4","m8 14.5 4 4 4-4"),zp=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"3.5",y:"5",width:"17",height:"14",rx:"3.5"}),(0,j.jsx)("path",{d:"M9.5 5v14"})]})),$c=$e("M4 13.5 6.3 6.6A2.3 2.3 0 0 1 8.5 5h7a2.3 2.3 0 0 1 2.2 1.6L20 13.5V17a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17z","M4 13.5h4.2l1.3 2.3h5l1.3-2.3H20"),uT=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,j.jsx)("rect",{x:"13.4",y:"4",width:"6.6",height:"6.6",rx:"2"}),(0,j.jsx)("rect",{x:"4",y:"13.4",width:"6.6",height:"6.6",rx:"2"}),(0,j.jsx)("rect",{x:"13.4",y:"13.4",width:"6.6",height:"6.6",rx:"2"})]})),Bp=$e("M12 4v11","m7.5 10.8 4.5 4.5 4.5-4.5","M5 19.5h14"),Hp=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("circle",{cx:"12",cy:"12",r:"3.8"}),(0,j.jsx)("path",{d:"M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.2 1.2M17.2 17.2l1.2 1.2M5.6 18.4l1.2-1.2M17.2 6.8l1.2-1.2"})]})),Vp=$e("M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"),Wi=$e("M4.5 7h15","M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7","m6.5 7 .8 11a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-11"),Wc=$e("M20 4 10.8 13.2","M20 4l-5.6 16-3.6-6.8L4 9.6z"),ed=$e("M5.2 17.5a8.5 8.5 0 1 1 13.6 0","m12 13.5 3.4-4.2"),td=$e("M9 6.5h11","M9 12h11","M9 17.5h11","M4.6 6.5h.01","M4.6 12h.01","M4.6 17.5h.01"),nd=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"4",y:"5.5",width:"16",height:"14.5",rx:"3.5"}),(0,j.jsx)("path",{d:"M4 10.2h16M8.5 3.5v3.6M15.5 3.5v3.6"})]})),ad=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("path",{d:"M7.5 8V5.5A1.5 1.5 0 0 1 9 4h6a1.5 1.5 0 0 1 1.5 1.5V8"}),(0,j.jsx)("path",{d:"M7 16.5H6A2.5 2.5 0 0 1 3.5 14v-3.5A2.5 2.5 0 0 1 6 8h12a2.5 2.5 0 0 1 2.5 2.5V14a2.5 2.5 0 0 1-2.5 2.5h-1"}),(0,j.jsx)("rect",{x:"7.5",y:"13.5",width:"9",height:"6.5",rx:"1.5"})]})),cT=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("circle",{cx:"12",cy:"8.2",r:"3.7"}),(0,j.jsx)("path",{d:"M5 19.5c.8-3.3 3.6-5 7-5s6.200 1.700 7 5"})]})),Ns=$e("M13.5 3.500H8A2.500 2.500 0 0 0 5.500 6v12A2.500 2.500 0 0 0 8 20.500h8a2.500 2.500 0 0 0 2.500-2.500V8.500z","M13.500 3.500v5h5"),Es=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"8.500",y:"8.500",width:"11.500",height:"11.500",rx:"3"}),(0,j.jsx)("path",{d:"M15.500 5.200A2.500 2.500 0 0 0 13.300 4H6.500A2.500 2.500 0 0 0 4 6.500v6.800a2.500 2.500 0 0 0 1.200 2.200"})]})),ml=$e("M12 8.500v4.500","M12 16.500h.01","M10.200 4.800 3.300 16.700A2 2 0 0 0 5 19.700h14a2 2 0 0 0 1.700-3L13.800 4.800a2.100 2.100 0 0 0-3.600 0z"),_p=$e("M12 5v14","m6.500 13.500 5.500 5.500 5.500-5.500"),Lp=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("path",{d:"M2.800 12S6 5.800 12 5.800 21.200 12 21.200 12 18 18.200 12 18.200 2.800 12 2.800 12z"}),(0,j.jsx)("circle",{cx:"12",cy:"12",r:"2.800"}),(0,j.jsx)("path",{className:"slash",d:"M4.500 19.500 19.500 4.500"})]})),dT=$e("M12 3.500s6 6.300 6 10.500a6 6 0 0 1-12 0c0-4.200 6-10.500 6-10.500z"),Up=$e("M6 12h.01","M12 12h.01","M18 12h.01"),ws=bn((0,j.jsxs)("g",{fill:"currentColor",stroke:"none",transform:"skewX(-10) translate(2 0)",children:[(0,j.jsx)("rect",{x:"3",y:"6",width:"5",height:"15",rx:"2.5",opacity:".55"}),(0,j.jsx)("rect",{x:"10",y:"3",width:"5",height:"18",rx:"2.5"}),(0,j.jsx)("rect",{x:"17",y:"3",width:"5",height:"12",rx:"2.5",opacity:".75"})]})),Gp=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("path",{d:"M3 8q-1-1 0-1.5l8-4q1-.5 2 0l8 4q1 .5 0 1.5l-8 4q-1 .5-2 0z",fill:"currentColor",fillOpacity:".18"}),(0,j.jsx)("path",{d:"m3 12 8 4q1 .5 2 0l8-4m-18 5 8 4q1 .5 2 0l8-4"})]})),Ms=$e("M8.5 8.5h-3a3 3 0 1 1 3-3v13a3 3 0 1 1-3-3h13a3 3 0 1 1-3 3v-13a3 3 0 1 1 3 3z"),ld=$e("M20 5v6q0 4-4 4H4","m9 9-5 5q-1 1 0 2l5 5"),qp=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("rect",{x:"3",y:"3",width:"18",height:"18",rx:"7",fill:"currentColor",fillOpacity:".14"}),(0,j.jsx)("path",{d:"M12 11v5m0-9v.2"})]})),Xp=bn((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,j.jsx)("path",{d:"M12 6.5V12l4 2.5"})]}));_();var kt=U(De(),1);_();var Gy=new Float32Array(65536),Pp=new Float32Array(256*6),Xy=new Float32Array(6144),od=.42;function qy(e,t,n,a){let l=n[a+4],o=Math.abs(e-n[a])-n[a+2]+l,i=Math.abs(t-n[a+1])-n[a+3]+l;if(o<=0||i<=0)return Math.max(o,i)-l;let r=o*o,s=i*i;return Math.sqrt(Math.sqrt(r*r+s*s))*od+Math.sqrt(r+s)*(1-od)-l}function fT(e,t,n,a,l,o,i){for(let r=0;r<a;r++)for(let s=0;s<n;s++){let u=o+s*l,c=i+r*l,p=1e6,m=1e6;for(let f=0;f<e*6;f+=6){let v=qy(u,c,Pp,f),x=Pp[f+5],N=Math.max(x-Math.abs(p-v),0);p=Math.min(p,v)-N*N/x/4}for(let f=0;f<t*6;f+=6)m=Math.min(m,qy(u,c,Xy,f));Gy[r*n+s]=Math.max(p,m)}return Gy}function mT(e,t){let n=(o,i)=>Math.abs(o-i)<.6,a=(o,i,r,s,u)=>{let c=[];for(let p of[...o].sort((m,f)=>n(m[s],f[s])?m[i]-f[i]:m[s]-f[s])){let m=c.find(f=>n(f[s],p[s])&&n(f[u],p[u])&&p[i]-f[i]-f[r]<Math.min(f.k,p.k)/3.2&&p[i]>=f[i]);m?m[r]=Math.max(p[i]+p[r],m[i]+m[r])-m[i]:c.push({...p})}return c},l=a(e,"x","w","y","h");return t?l:a(l,"y","h","x","w")}var pT=[[],[3,0],[0,1],[3,1],[1,2],[3,0,1,2],[0,2],[3,2],[2,3],[2,0],[0,1,2,3],[2,1],[1,3],[1,0],[0,3],[]],hT=Array.from({length:9},(e,t)=>{let n=t/8*(Math.PI/2),a=Math.cos(n),l=Math.sin(n),o=1/((a**4+l**4)**.25*od+1-od);return[a*o,l*o]});function gT(e){let t=Math.min(e.r,e.w/2,e.h/2),n=i=>i.toFixed(2),a=[],l=(i,r,s)=>{for(let[u,c]of hT){let[p,m]=s(u,c);a.push([i+p*t,r+m*t])}};l(e.x+e.w-t,e.y+e.h-t,(i,r)=>[i,r]),l(e.x+t,e.y+e.h-t,(i,r)=>[-r,i]),l(e.x+t,e.y+t,(i,r)=>[-i,-r]),l(e.x+e.w-t,e.y+t,(i,r)=>[r,-i]);let o=`M${n(a[0][0])} ${n(a[0][1])}`;for(let i=0;i<4;i++){i&&(o+=`L${n(a[i*9][0])} ${n(a[i*9][1])}`);for(let r=0;r<8;r++){let s=i*9+r,u=a[r?s-1:s],c=a[s],p=a[s+1],m=a[r<7?s+2:s+1];o+=`C${n(c[0]+(p[0]-u[0])/6)} ${n(c[1]+(p[1]-u[1])/6)} ${n(p[0]-(m[0]-c[0])/6)} ${n(p[1]-(m[1]-c[1])/6)} ${n(p[0])} ${n(p[1])}`}}return o+"Z"}function Xt(e,t=!1){let n=mT(e,t),a=Math.min(n.length,256);if(!a)return"";let l=(b,E)=>(!t||Math.min(b.y+b.h,E.y+E.h)-Math.max(b.y,E.y)>0)&&Math.max(b.x-E.x-E.w,E.x-b.x-b.w,b.y-E.y-E.h,E.y-b.y-b.h)<Math.min(b.k,E.k)/2;if(!n.some((b,E)=>n.some((T,B)=>B<E&&l(b,T))))return n.slice(0,a).map(gT).join("");let o=1/0,i=1/0,r=-1/0,s=-1/0;for(let b=0;b<a;b++){let E=n[b];o=Math.min(o,E.x),i=Math.min(i,E.y),r=Math.max(r,E.x+E.w),s=Math.max(s,E.y+E.h)}let u=14,c=r-o+u*2,p=s-i+u*2,m=Math.max(1.5,Math.sqrt(c*p/3e4)),f=Math.ceil(c/m)+1,v=Math.ceil(p/m)+1,x=o-u,N=i-u;if(f*v>65536)return"";let h=Wl?.boxes??Pp;for(let b=0;b<a;b++){let E=n[b],T=b*6,B=E.w/2,D=E.h/2;h[T]=E.x+B,h[T+1]=E.y+D,h[T+2]=B,h[T+3]=D,h[T+4]=Math.min(E.r,B,D),h[T+5]=Math.max(E.k,.01)}let g=Wl?.hulls??Xy,S=0,y=(b,E)=>{if(S>=1024)return;let T=Math.min(b.x,E.x),B=Math.min(b.y,E.y),D=(Math.max(b.x+b.w,E.x+E.w)-T)/2,O=(Math.max(b.y+b.h,E.y+E.h)-B)/2;g.set([T+D,B+O,D,O,Math.min(Math.max(b.r,E.r),Math.max(Math.min(b.w,b.h),Math.min(E.w,E.h))/2),0],S++*6)};for(let b=0;b<a;b++){let E=n[b];y(E,E);for(let T=0;T<b;T++){let B=n[T];l(E,B)&&y(E,B)}}let w;Wl?(Wl.run(a,S,f,v,m,x,N),w=Wl.cells):w=fT(a,S,f,v,m,x,N);let R=new Map;for(let b=0;b<v-1;b++)for(let E=0;E<f-1;E++){let T=b*f+E,B=(w[T]<0?1:0)|(w[T+1]<0?2:0)|(w[T+f+1]<0?4:0)|(w[T+f]<0?8:0);if(B===0||B===15)continue;let D=[T*2,(T+1)*2+1,(T+f)*2,T*2+1],O=pT[B];for(let A=0;A<O.length;A+=2)R.set(D[O[A]],D[O[A+1]])}let k=b=>{let E=b>>1,T=E%f,B=(E-T)/f,D=w[E],O=w[b&1?E+f:E+1],A=D/(D-O);return b&1?[x+T*m,N+(B+A)*m]:[x+(T+A)*m,N+B*m]},C="";for(let b of R.keys()){if(!R.has(b))continue;let E=[];for(let O=b;O!==void 0&&R.has(O);){E.push(k(O));let A=R.get(O);R.delete(O),O=A}let T=E.filter((O,A)=>{let X=E[(A||E.length)-1],P=E[(A+1)%E.length];return Math.abs((O[0]-X[0])*(P[1]-X[1])-(O[1]-X[1])*(P[0]-X[0]))>.02});if(T.length<3)continue;let B=O=>O.toFixed(1),D=O=>{let A=T[O],X=T[(O+1)%T.length];return`${B((A[0]+X[0])/2)} ${B((A[1]+X[1])/2)}`};C+=`M${D(T.length-1)}`+T.map((O,A)=>`Q${B(O[0])} ${B(O[1])} ${D(A)}`).join("")+"Z"}return C}var eo=U(Q(),1);function ot({open:e,onClose:t,anchor:n,copy:a,children:l,label:o,role:i,id:r,align:s="start",flush:u,className:c,focus:p,tone:m="plain",reserveBelow:f}){let[v,x]=(0,kt.useState)(e);e&&!v&&x(!0);let N=(0,kt.useRef)(null),h=(0,kt.useRef)(null),g=(0,kt.useRef)(null),S=(0,kt.useRef)(null),y=(0,kt.useRef)(null),w=(0,kt.useRef)(null),R=(0,kt.useRef)(null),k=(0,kt.useRef)(t),C=(0,kt.useRef)(null);(0,kt.useLayoutEffect)(()=>{k.current=t});let b=()=>{let T=R.current,B=Je(w.current?.get()??0,0,1);if(!T||!y.current||!S.current)return;let{a:D,p:O}=T,A=(Re,dt)=>Re+(dt-Re)*B,X={x:A(D.x,O.x),y:A(D.y,O.y),w:Math.max(A(D.w,O.w),1),h:Math.max(A(D.h,O.h),1),r:A(D.r,O.r),k:O.k};u&&n.current&&n.current.style.setProperty("--sl-seam",Math.max(0,D.r-B*O.h)+"px");let P=u?Xt([{x:D.x,y:Math.min(D.y,X.y),w:D.w,h:Math.max(D.y+D.h,X.y+X.h)-Math.min(D.y,X.y),r:D.r,k:0}]):a===null?Xt([X]):Xt([D,X]);y.current.setAttribute("d",P),S.current.style.clipPath=`path("${P}")`,h.current&&(h.current.style.opacity=String(Je((B-.25)/.5,0,1)))},E=T=>{let B=n.current,D=N.current,O=h.current;if(!B||!D||!O)return;let A=u?0:a===null?4:2,X=document.documentElement.clientWidth,P=window.visualViewport,Re=P?.offsetTop??0,dt=Re+(P?.height??innerHeight),Se=10;if(T.bottom<Re||T.top>dt||T.right<0||T.left>X){D.dataset.open==="true"&&k.current();return}O.style.removeProperty("--sl-room"),O.style.width=u?`${T.width}px`:"";let oa=dt-T.bottom-A-Se,ut=T.top-Re-A-Se,Qa=O.scrollHeight,sn=oa<Math.min(Qa,440)&&ut>oa;O.style.setProperty("--sl-room",Je(sn?ut:oa,0,440)+"px"),D.dataset.side=sn?"above":"below",u&&(B.dataset.join=D.dataset.side);let{width:Un,height:Ta}=O.getBoundingClientRect();f&&D.dataset.open==="true"&&B.parentElement?.style.setProperty("--sl-spread",sn?"0px":Ta+A+4+"px");let Nt=s==="end"!=(getComputedStyle(B).direction==="rtl"),ia=u?T.left:Je(s==="center"?T.left+T.width/2-Un/2:Nt?T.right-Un:T.left,Se,Math.max(Se,X-Un-Se)),Y=sn?T.top-A-Ta:T.bottom+A,Ce=Math.min(T.left,ia)-24,Le=Math.min(T.top,Y)-24;D.style.left=`${Ce}px`,D.style.top=`${Le}px`,D.style.width=`${Math.max(T.right,ia+Un)-Ce+24}px`,D.style.height=`${Math.max(T.bottom,Y+Ta)-Le+24}px`,O.style.left=`${ia-Ce}px`,O.style.top=`${Y-Le}px`,g.current&&Object.assign(g.current.style,{left:`${T.left-Ce}px`,top:`${T.top-Le}px`,width:`${T.width}px`,height:`${T.height}px`,fontSize:getComputedStyle(B).fontSize,letterSpacing:getComputedStyle(B).letterSpacing});let jt=getComputedStyle(B),Et=Math.min(parseFloat(sn?jt.borderBottomLeftRadius:jt.borderTopLeftRadius)||18,T.height/2),ft=parseFloat(getComputedStyle(O).borderTopLeftRadius)||22;R.current={a:{x:T.left-Ce,y:T.top-Le,w:T.width,h:T.height,r:Et,k:34},p:{x:ia-Ce,y:Y-Le,w:Un,h:Ta,r:ft,k:30}},b()};return(0,kt.useLayoutEffect)(()=>{if(!v||!n.current)return;let T=N.current,B=n.current;T.showPopover?.(),w.current=ma(0,b,600,47,()=>{w.current?.get()===0&&x(!1)});let D=B.getBoundingClientRect();E(D);let O=0,A=!1,X=()=>{A=!0},P=()=>{let dt=B.getBoundingClientRect();(A||D.x!==dt.x||D.y!==dt.y||D.width!==dt.width||D.height!==dt.height)&&(D=dt,A=!1,E(D)),O=requestAnimationFrame(P)};O=requestAnimationFrame(P);let Re=new ResizeObserver(X);return Re.observe(h.current),window.visualViewport?.addEventListener("resize",X),window.visualViewport?.addEventListener("scroll",X),window.addEventListener("resize",X),()=>{cancelAnimationFrame(O),Re.disconnect(),window.visualViewport?.removeEventListener("resize",X),window.visualViewport?.removeEventListener("scroll",X),window.removeEventListener("resize",X),f&&B.parentElement?.style.removeProperty("--sl-spread"),u&&(delete B.dataset.join,B.style.removeProperty("--sl-seam")),w.current?.end(),w.current=null,T.isConnected&&T.hidePopover?.()}},[v]),(0,kt.useLayoutEffect)(()=>{if(f){let D=n.current?.parentElement;e?R.current&&N.current?.dataset.side==="below"&&D?.style.setProperty("--sl-spread",R.current.p.h+6+"px"):D?.style.removeProperty("--sl-spread")}w.current?.tune(e?600:760,e?47:52),w.current?.to(e?1:0);let T=h.current,B=D=>T?.querySelector(D);if(e&&p&&T&&!T.contains(document.activeElement)){C.current=n.current?.matches("button,a,input")?n.current:document.activeElement,(B("[data-autofocus], [data-d][tabindex='0'], [aria-selected=true]:is(button, a):not(:disabled)")??B("button:not(:disabled), a[href], input:not(:disabled), [tabindex='0']"))?.focus({preventScroll:!0});let D=document.activeElement;D instanceof HTMLElement&&T.contains(D)&&T.scrollHeight>T.clientHeight&&(T.scrollTop=D.offsetTop-(T.clientHeight-D.offsetHeight)/2)}!e&&C.current&&((N.current?.contains(document.activeElement)||document.activeElement===document.body)&&C.current.focus({preventScroll:!0}),C.current=null)},[e,v,p]),(0,kt.useEffect)(()=>{if(!e)return;let T=D=>{let O=D.target;!n.current?.contains(O)&&!N.current?.contains(O)&&k.current()},B=D=>{D.target instanceof Element&&D.target.closest("[data-escape-local]")||D.key!=="Escape"||D.defaultPrevented||N.current?.querySelector(".sl-join[data-open=true]")||(D.preventDefault(),D.stopPropagation(),k.current(),(C.current??(n.current?.matches("button, a, input")?n.current:n.current?.querySelector("input:not([type=hidden])")??n.current?.querySelector("button")))?.focus({preventScroll:!0}))};return addEventListener("focusin",T,!0),addEventListener("pointerdown",T,!0),addEventListener("keydown",B,!0),()=>{removeEventListener("focusin",T,!0),removeEventListener("pointerdown",T,!0),removeEventListener("keydown",B,!0)}},[e,n]),v?(0,eo.jsxs)("div",{ref:N,popover:"manual",className:"sl-join","data-open":e,"data-flush":u||void 0,"data-tone":m,children:[(0,eo.jsx)("svg",{"aria-hidden":"true",children:(0,eo.jsx)("path",{ref:y})}),(0,eo.jsxs)("div",{ref:S,className:"sl-join-clip",children:[a!==void 0&&(0,eo.jsx)("div",{ref:g,className:"sl-join-face","aria-hidden":"true",onPointerDown:T=>T.preventDefault(),onClick:t,children:a}),(0,eo.jsx)("div",{ref:h,id:r,role:i,"aria-label":o,className:ve("sl-join-panel",c),inert:!e,children:l})]})]}):null}var qa=(e,t="button:not(:disabled), a[href]")=>{let n=[...e.currentTarget.querySelectorAll(t)],a=n.indexOf(document.activeElement),l={ArrowDown:a+1,ArrowUp:a-1,Home:0,End:n.length-1}[e.key];l===void 0||!n.length||(e.preventDefault(),n[(l+n.length)%n.length].focus())};var Ke=U(Q(),1);function yn({open:e,children:t,className:n,...a}){return(0,Ke.jsx)("div",{...a,className:ve("sl-fold",n),inert:!e,"data-open":e,children:(0,Ke.jsx)("div",{children:t})})}function bT({open:e,children:t}){return(0,Ke.jsx)("span",{className:"sl-foldx","data-open":e,children:(0,Ke.jsx)("span",{children:t})})}function Py({label:e,children:t,on:n,set:a}){let l=(0,Xa.useId)();return(0,Ke.jsxs)("div",{children:[(0,Ke.jsxs)("button",{type:"button",className:"sl-head","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:[(0,Ke.jsx)("span",{children:e}),(0,Ke.jsx)(vn,{size:16,className:"sl-turn"})]}),(0,Ke.jsx)(yn,{open:n,id:l,children:(0,Ke.jsx)("div",{className:"sl-in",children:t})})]})}function er({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=me(n,a,l);return(0,Ke.jsx)("div",{className:"sl-list-box",children:(0,Ke.jsx)(Py,{label:e,on:o,set:i,children:t})})}function tr({items:e,multiple:t,value:n,defaultValue:a=[],onValueChange:l}){let[o,i]=me(n,a,l);return(0,Ke.jsx)("div",{className:"sl-list-box",children:e.map(r=>(0,Ke.jsx)(Py,{label:r.label,on:o.includes(r.value),set:s=>i(s?t?[...o,r.value]:[r.value]:o.filter(u=>u!==r.value)),children:r.content},r.value))})}function Rs({children:e,text:t,open:n,defaultOpen:a=!1,onOpenChange:l}){let[o,i]=me(n,a,l),r=(0,Xa.useRef)(null),s=(0,Xa.useId)(),u=(0,Xa.useRef)(void 0),c=(p,m)=>{clearTimeout(u.current),u.current=setTimeout(()=>i(p),m)};return(0,Xa.useEffect)(()=>()=>clearTimeout(u.current),[]),(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)("button",{ref:r,type:"button",className:"sl-term","aria-describedby":o?s:void 0,onPointerEnter:p=>p.pointerType==="mouse"&&c(!0,180),onPointerLeave:()=>c(!1,80),onFocus:p=>p.currentTarget.matches(":focus-visible")&&c(!0,0),onBlur:()=>c(!1,0),onClick:()=>c(!0,0),children:e}),(0,Ke.jsx)(ot,{open:o,onClose:()=>i(!1),anchor:r,copy:e,id:s,role:"tooltip",align:"center",tone:"ink",className:"sl-tip",children:t})]})}function Go({label:e,children:t,open:n,defaultOpen:a=!1,onOpenChange:l,before:o,after:i}){let[r,s]=me(n,a,l),u=(0,Xa.useRef)(null),c=(0,Xa.useId)();return(0,Ke.jsxs)("span",{children:[o,(0,Ke.jsx)("button",{ref:u,type:"button",className:"sl-term sl-term-pill","aria-expanded":r,"aria-controls":r?c:void 0,onClick:()=>s(!r),children:e}),i,(0,Ke.jsx)(ot,{open:r,onClose:()=>s(!1),anchor:u,copy:e,id:c,role:"dialog",className:"sl-pop",children:t})]})}var As=Go;_();var et=U(De(),1);_();var Zn=U(De(),1);var Pa=U(Q(),1),id="linear(0, 0.022, 0.078, 0.155, 0.244, 0.338, 0.431, 0.52, 0.602, 0.676, 0.741, 0.798, 0.846, 0.886, 0.918, 0.945, 0.965, 0.981, 0.993, 1.002, 1.008, 1.012, 1.014, 1.015, 1.015, 1.015, 1.014, 1.012, 1.011, 1.009, 1.008, 1.007, 1.006, 1.004, 1.004, 1.003, 1)";function nr(e){let t=(0,Zn.useRef)(null),n=(0,Zn.useRef)(0),a=(0,Zn.useRef)(void 0),l=(0,Zn.useRef)(e);return ce(()=>{let o=t.current;if(!o)return;let i=a.current?.playState==="running",r=i?o.getBoundingClientRect().width:n.current;if(l.current===e){i||(n.current=o.offsetWidth);return}l.current=e,a.current?.cancel();let s=n.current=o.offsetWidth;r&&Math.abs(r-s)>1&&!Bn()&&(a.current=o.animate([{width:`${r}px`},{width:`${s}px`}],{duration:480,easing:id}))}),t}var ks=(e,t)=>{let n=0,a=0;for(let l=e;l&&l!==t&&(n+=l.offsetLeft,a+=l.offsetTop,!!t.contains(l.offsetParent));l=l.offsetParent);return{x:n,y:a,w:e.offsetWidth,h:e.offsetHeight}};function We({at:e,one:t,rows:n,runs:a,radius:l=999,reach:o=42,trace:i="hover",className:r="",children:s}){let u=(0,Zn.useRef)(null),c=(0,Zn.useRef)(null),p=(0,Zn.useRef)(null),m=(0,Zn.useRef)(null),f=m.current??={bodies:new Map,bands:new Map,trip:null,hint:null,over:null,due:!1,dead:!1,stamp:-1e9},v=(w,R,k)=>{let C=w.w*R,b=w.h*R;return{x:w.x+w.w/2-C/2,y:w.y+w.h/2-b/2,w:C,h:b,r:l*R,k}},x=()=>{if(f.due=!1,f.dead||!u.current)return;let w=[];if(f.trip){let[k,C,b,E,T,B]=f.trip.map(A=>A.get()),D=Math.hypot(T-k,B-C),O=Math.min(D/(E*2.4),1);w.push(v({x:k,y:C,w:b,h:E},1-O*.07,o+14)),D>1&&w.push(v({x:T,y:B,w:b,h:E},1-O*.42,o+14))}else if(a)for(let k of f.bands.values())k.w.get()>3&&w.push({x:k.x.get(),y:k.y,w:k.w.get(),h:k.h,r:l,k:o});else for(let k of f.bodies.values()){let C=k.size.get();C>.04&&w.push(v(k.box,C,o))}let R=Xt(w,n);if(u.current.setAttribute("d",R),p.current&&(p.current.style.clipPath=R?`path("${R}")`:"inset(100%)"),c.current&&f.hint){let[k,C,b,E,T]=f.hint.map(D=>D.get()),B=i==="focus"?5:0;c.current.setAttribute("d",T<.02?"":Xt([v({x:k+B,y:C+B,w:b-B*2,h:E-B*2},1,0)])),c.current.style.opacity=String(Math.min(Math.max(T,0),1))}},N=()=>{f.due||(f.due=!0,queueMicrotask(x))},h=()=>u.current?.ownerSVGElement?.parentElement??null,g=w=>{let R=h();if(!R)return;let k=[...R.querySelectorAll('[data-fuse="true"]')].filter(C=>C.closest("[data-fuse-root]")===R);if(t){let C=k[0];if(!C){f.trip?.forEach(B=>B.end()),f.trip=null,N();return}let b=ks(C,R),E=[b.x,b.y,b.w,b.h,b.x,b.y];f.trip||(f.trip=E.map((B,D)=>ma(B,N,D>3?260:480,D>3?32:42)));let T=Math.abs(f.trip[0].get()-b.x)<6||Math.abs(f.trip[1].get()-b.y)<6;w&&!T&&f.trip.forEach((B,D)=>B.jump([b.x+b.w*.08,b.y+b.h*.08,b.w*.84,b.h*.84,b.x+b.w*.08,b.y+b.h*.08][D])),f.trip.forEach((B,D)=>w?B.to(E[D]):B.jump(E[D]))}else if(a){let C=new Map;for(let D of k){let O=ks(D,R),A=C.get(O.y);if(!A)C.set(O.y,O);else{let X=Math.max(A.x+A.w,O.x+O.w);A.x=Math.min(A.x,O.x),A.w=X-A.x}}let b=[...f.bands.values()].filter(D=>!D.going).map(D=>D.y),E=Math.min(...b),T=b.length>0;for(let[D,O]of C){let A=f.bands.get(D);if(A){A.going=!1,A.h=O.h,w?(A.x.to(O.x),A.w.to(O.w)):(A.x.jump(O.x),A.w.jump(O.w));continue}let X=T&&D<E,P={x:ma(w&&X?O.x+O.w:O.x,N,520,46),w:ma(w&&T?0:O.w,N,520,46,()=>{P.going&&P.w.get()<1&&(P.x.end(),P.w.end(),f.bands.delete(D),N())}),y:D,h:O.h,going:!1};f.bands.set(D,P),P.x.to(O.x),P.w.to(O.w)}let B=Math.min(...C.keys());for(let[D,O]of f.bands)if(!C.has(D)&&!O.going){if(!w||!C.size){O.x.end(),O.w.end(),f.bands.delete(D);continue}O.going=!0,D<B&&O.x.to(O.x.get()+O.w.get()),O.w.to(0)}}else{for(let C of k){let b=f.bodies.get(C),E=ks(C,R);if(b)b.box=E,b.size.to(1);else{let T=ma(w?.8:1,N,420,36,()=>{T.get()===0&&(T.end(),f.bodies.delete(C),N())});f.bodies.set(C,{box:E,size:T}),T.to(1)}}for(let[C,b]of f.bodies)k.includes(C)||(w&&C.isConnected?(b.box=ks(C,R),b.size.to(0)):(b.size.end(),f.bodies.delete(C)))}N()},S=w=>{let R=h();if(!R||f.over===w)return;f.over=w;let k=w&&(i==="focus"||w.dataset.fuse!=="true");if(k){let C=ks(w,R),b=[C.x,C.y,C.w,C.h];f.hint||(f.hint=[...b,0].map((T,B)=>ma(T,N,B===4?300:520,B===4?30:40)));let E=f.hint[4].get()<.05||Math.abs(f.hint[1].get()-C.y)>6&&Math.abs(f.hint[0].get()-C.x)>6;b.forEach((T,B)=>E?f.hint[B].jump(T):f.hint[B].to(T))}f.hint?.[4].to(k?1:0)},y=(0,Zn.useRef)(!1);return ce(()=>{f.stamp=performance.now();let w=f.over;w&&i==="hover"&&w.dataset.fuse==="true"&&f.hint?.[4].to(0),g(y.current&&!Bn()),y.current=!0},[e]),ce(()=>{f.dead=!1;let w=h();w.setAttribute("data-fuse-root","");let R=new ResizeObserver(()=>{if(g(!t||performance.now()-f.stamp<700),f.over&&i==="focus"){let A=f.over;f.over=null,S(A)}});R.observe(w);let k=new Set,C=()=>{for(let A of w.querySelectorAll("[data-fuse]"))k.has(A)||(k.add(A),R.observe(A))};C();let b=new MutationObserver(C);b.observe(w,{childList:!0,subtree:!0});let E=A=>{let X=A?.closest?.("[data-fuse]")??null;return X&&X.closest("[data-fuse-root]")===w&&!X.querySelector(":scope > :disabled")?X:null},T=A=>{A.pointerType==="mouse"&&S(E(A.target))},B=()=>S(null),D=A=>{let X=E(A.target);for(let P=A.target;!X&&P&&P!==w;P=P.parentElement){let Re=P.closest("[data-fuse]");Re?.closest("[data-fuse-root]")===w?X=Re:P=Re?.closest("[data-fuse-root]")??P}S(X)},O=A=>{w.contains(A.relatedTarget)||S(null)};return i==="hover"&&(w.addEventListener("pointerover",T),w.addEventListener("pointerleave",B)),i==="focus"&&(w.addEventListener("focusin",D),w.addEventListener("focusout",O)),()=>{f.dead=!0,R.disconnect(),b.disconnect(),w.removeEventListener("pointerover",T),w.removeEventListener("pointerleave",B),w.removeEventListener("focusin",D),w.removeEventListener("focusout",O),f.trip?.forEach(A=>A.end()),f.trip=null,f.hint?.forEach(A=>A.end()),f.hint=null,f.over=null,f.bodies.forEach(A=>A.size.end()),f.bodies.clear(),f.bands.forEach(A=>{A.x.end(),A.w.end()}),f.bands.clear(),y.current=!1}},[]),(0,Pa.jsxs)(Pa.Fragment,{children:[(0,Pa.jsxs)("svg",{className:`sl-fuse ${r}`,"data-ink":!!s||void 0,"aria-hidden":"true",children:[i!=="focus"&&(0,Pa.jsx)("path",{ref:c,className:"sl-ghost"}),(0,Pa.jsx)("path",{ref:u,className:"sl-body"}),i==="focus"&&(0,Pa.jsx)("path",{ref:c,className:"sl-ghost","data-trace":"focus"})]}),s&&(0,Pa.jsx)("div",{ref:p,className:"sl-ink","aria-hidden":"true",style:{clipPath:"inset(100%)"},children:s})]})}function Os(e){let t=(0,Zn.useRef)(null),n=(0,Zn.useRef)(new Map);return ce(()=>{let a=new Map;for(let l of t.current?.querySelectorAll(":scope > [data-key]")??[]){let o=l.dataset.key,i=l.offsetLeft,r=l.offsetTop,s=n.current.get(o);a.set(o,[i,r]),!(Bn()||!n.current.size)&&(s?(s[0]!==i||s[1]!==r)&&l.animate([{transform:`translate(${s[0]-i}px, ${s[1]-r}px)`},{transform:"none"}],{duration:380,easing:id}):l.animate([{opacity:0,transform:"scale(.85)"},{opacity:1,transform:"none"}],{duration:260,easing:id}))}n.current=a},[e]),t}var q=U(Q(),1);function te({tone:e="plain",icon:t,onRun:n,onClick:a,className:l,children:o,disabled:i,...r}){let[s,u]=(0,et.useState)({}),c=(0,et.useRef)(void 0),p=(0,et.useRef)(!0),m=s.busy?"busy":s.said?`said ${s.said}`:"rest",f=nr(m);return(0,et.useEffect)(()=>(p.current=!0,()=>{p.current=!1,clearTimeout(c.current)}),[]),(0,q.jsxs)("button",{type:"button",...r,ref:n?f:r.ref,disabled:i,className:ve("sl-btn",l),"data-tone":s.bad?"danger":e,"data-state":s.said?s.bad?"bad":"good":void 0,"aria-busy":s.busy||void 0,onClick:async v=>{if(s.busy){v.preventDefault();return}if(a?.(v),!n||v.defaultPrevented)return;clearTimeout(c.current),u({busy:!0});let x;try{x={said:await n()||void 0}}catch(N){x={bad:!0,said:N instanceof Error?N.message:"That did not work"}}p.current&&(u(x),x.said&&(c.current=setTimeout(()=>u({}),x.bad?6e3:2600)))},children:[(0,q.jsxs)("span",{className:m==="rest"?"sl-face":"sl-face sl-swap",children:[s.busy?(0,q.jsx)("i",{className:"sl-ring"}):s.said?s.bad?(0,q.jsx)(ml,{size:16}):(0,q.jsx)(qt,{size:16,className:"sl-draw"}):t,s.busy?(0,q.jsx)("span",{className:"sl-vh",children:"Working"}):s.said??o]},m),n&&(0,q.jsx)("span",{className:"sl-vh",role:"status",children:s.said})]})}function ja({icon:e,label:t,reveal:n,className:a,...l}){return(0,q.jsx)(te,{...l,"aria-label":t,title:n?void 0:t,className:ve("sl-icon",a),icon:e,children:n&&(0,q.jsx)("span",{className:"sl-foldx","aria-hidden":!0,children:(0,q.jsx)("span",{children:(0,q.jsx)("span",{children:t})})})})}function Ds({label:e,children:t}){return(0,q.jsx)("div",{className:"sl-group",role:"group","aria-label":e,children:t})}function to({pressed:e,defaultPressed:t=!1,onPressedChange:n,...a}){let[l,o]=me(e,t,n);return(0,q.jsx)(te,{...a,className:ve("sl-toggle",a.className),"aria-pressed":l,onClick:i=>{a.onClick?.(i),i.defaultPrevented||o(!l)}})}function rd({label:e,icon:t,question:n="Are you sure?",confirm:a="Yes",keep:l="Cancel",done:o="Done",onConfirm:i,onUndo:r,disabled:s}){let[u,c]=(0,et.useState)("idle"),p=nr(u),m=(0,et.useRef)(!1),f=x=>{m.current=!0,c(x)};(0,et.useEffect)(()=>{m.current&&p.current?.querySelector("button")?.focus({preventScroll:!0})},[u,p]);let v=async()=>{f("busy");try{await i(),f("done")}catch{f("bad")}};return(0,q.jsxs)("span",{ref:p,className:"sl-confirm",role:"group","aria-label":e,"data-mode":u,onKeyDown:x=>{x.key==="Escape"&&u==="ask"&&(x.stopPropagation(),f("idle"))},children:[(0,q.jsx)("span",{role:"status",className:"sl-vh",children:{idle:"",ask:n,busy:"Working",done:o,bad:"That did not work"}[u]}),(0,q.jsxs)("span",{className:m.current?"sl-face sl-swap":"sl-face",children:[u==="idle"&&(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"danger",disabled:s,onClick:()=>f("ask"),children:(0,q.jsxs)("span",{className:"sl-face",children:[t,e]})}),u==="ask"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{"aria-hidden":!0,children:n}),(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>f("idle"),children:l}),(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",onClick:v,children:a})]}),u==="busy"&&(0,q.jsx)("span",{"aria-hidden":!0,children:(0,q.jsx)("i",{className:"sl-ring"})}),u==="done"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)("span",{"aria-hidden":!0,className:"sl-ok",children:[(0,q.jsx)(qt,{size:16,className:"sl-draw"}),o]}),r&&(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>{r(),f("idle")},children:"Undo"})]}),u==="bad"&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{"aria-hidden":!0,children:"That did not work"}),(0,q.jsx)("button",{type:"button",className:"sl-btn",onClick:()=>f("ask"),children:"Try again"})]})]},u)]})}function zs({description:e,label:t,icon:n,question:a="Are you sure?",confirm:l="Yes",keep:o="Cancel",done:i="Done",disabled:r,onConfirm:s,onUndo:u}){let c=(0,et.useRef)(null),p=(0,et.useId)(),[m,f]=(0,et.useState)("ready"),v=(0,et.useRef)(null);(0,et.useEffect)(()=>{m==="done"&&v.current?.focus({preventScroll:!0})},[m]);let x=m==="busy",N=async()=>{if(!(x||r)){f("busy");try{await s(),c.current?.close(),f("done")}catch{f("failed")}}};return(0,q.jsxs)(q.Fragment,{children:[m==="done"?(0,q.jsxs)("span",{className:"sl-result",ref:v,tabIndex:-1,role:"status",children:[(0,q.jsx)(qt,{}),i,u&&(0,q.jsx)(te,{onClick:()=>{u(),f("ready")},children:"Undo"})]}):(0,q.jsx)(te,{icon:n,disabled:r,tone:"danger","aria-haspopup":"dialog",onClick:()=>{f("ready"),c.current?.showModal()},children:t}),(0,q.jsxs)("dialog",{ref:c,className:"sl-alert-dialog",role:"alertdialog","aria-labelledby":p,"aria-describedby":e?p+"-note":void 0,onCancel:h=>{h.stopPropagation(),x&&h.preventDefault()},onKeyDown:h=>{h.key==="Escape"&&h.stopPropagation()},children:[(0,q.jsxs)("div",{className:"sl-decision",children:[(0,q.jsx)("span",{children:n??(0,q.jsx)(ml,{})}),(0,q.jsx)("div",{id:p,children:a}),e&&(0,q.jsx)("div",{id:p+"-note",className:"sl-decision-note",children:e})]}),m==="failed"&&(0,q.jsx)("p",{role:"alert",children:"Couldn\u2019t complete this action. Try again."}),(0,q.jsxs)("div",{className:"sl-decision-actions",children:[(0,q.jsx)(te,{disabled:x,onClick:()=>c.current?.close(),children:o}),(0,q.jsx)("button",{type:"button",className:"sl-btn","data-tone":"stop",disabled:x||r,onClick:N,children:x?"Working\u2026":l})]})]})]})}var jy=({items:e,after:t})=>e.map(n=>(0,q.jsxs)("button",{type:"button",role:"menuitem",className:"sl-item-btn","data-tone":n.tone,disabled:n.disabled,onClick:()=>{t(),n.onSelect()},children:[n.icon,(0,q.jsx)("span",{children:n.label}),n.keys&&(0,q.jsx)("kbd",{className:"sl-kbd",children:n.keys})]},n.label));function pl({label:e,icon:t,iconOnly:n,items:a,open:l,onOpenChange:o,align:i}){let[r,s]=me(l,!1,o),u=(0,et.useRef)(null),c=(0,et.useId)(),p=(0,q.jsxs)("span",{className:"sl-face",children:[t,!n&&e,!n&&(0,q.jsx)(Fn,{size:15,className:"sl-flip"})]});return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(te,{ref:u,className:n?"sl-icon":void 0,"aria-haspopup":"menu","aria-expanded":r,"aria-controls":r?c:void 0,"aria-label":n?e:void 0,onClick:()=>s(!r),onKeyDown:m=>{m.key==="ArrowDown"&&(m.preventDefault(),s(!0))},children:p}),(0,q.jsx)(ot,{open:r,onClose:()=>s(!1),anchor:u,copy:p,id:c,role:"menu",label:e,align:i,focus:!0,children:(0,q.jsx)("div",{className:"sl-menu",onKeyDown:qa,children:(0,q.jsx)(jy,{items:a,after:()=>{s(!1),u.current?.focus({preventScroll:!0})}})})})]})}function Bs({label:e,menus:t}){let[n,a]=(0,et.useState)(null);return(0,q.jsx)("div",{className:"sl-row-set",role:"group","aria-label":e,children:t.map(l=>(0,q.jsx)(pl,{...l,open:n===l.label,onOpenChange:o=>a(i=>o?l.label:i===l.label?null:i)},l.label))})}function Hs({label:e,items:t,children:n}){let[a,l]=(0,et.useState)(!1),o=(0,et.useRef)(null),i=(0,et.useRef)(null),r=(0,et.useRef)(null);return(0,q.jsxs)("div",{ref:r,className:"sl-ctx","data-open":a,onKeyDown:s=>{(s.key==="ContextMenu"||s.key==="F10"&&s.shiftKey)&&(s.preventDefault(),r.current?.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0})))},onContextMenu:s=>{s.preventDefault();let u=r.current.getBoundingClientRect(),c=s.clientX===0&&s.clientY===0;o.current.style.left=`${c?24:s.clientX-u.left-7}px`,o.current.style.top=`${c?u.height/2:s.clientY-u.top-7}px`,i.current=document.activeElement,l(!0)},children:[n,(0,q.jsx)("span",{ref:o,className:"sl-ctx-dot"}),(0,q.jsx)(ot,{open:a,onClose:()=>l(!1),anchor:o,copy:null,className:"sl-context",role:"menu",label:e,focus:!0,children:(0,q.jsxs)("div",{className:"sl-menu",onKeyDown:qa,children:[(0,q.jsx)("strong",{"aria-hidden":!0,children:e}),(0,q.jsx)(jy,{items:t,after:()=>{l(!1),i.current?.focus({preventScroll:!0})}})]})})]})}_();var Hn=U(De(),1);var Ie=U(Q(),1),Yy=(0,Hn.createContext)(null);function Ot({label:e,hint:t,error:n,children:a,className:l}){let o=(0,Hn.useId)();return(0,Ie.jsxs)("div",{className:ve("sl-field",l),children:[(0,Ie.jsx)("label",{className:"sl-label",htmlFor:o,children:e}),(0,Ie.jsx)(Yy,{value:{id:o,note:n||t?o+"n":void 0,bad:!!n},children:a}),(n||t)&&(0,Ie.jsx)("div",{id:o+"n",role:n?"alert":void 0,className:n?"sl-err":"sl-hint",children:n||t},n?"e":"h")]})}function hl(e){let t=(0,Hn.use)(Yy);return{...e,id:e.id??t?.id,"aria-describedby":e["aria-describedby"]??t?.note,"aria-invalid":e["aria-invalid"]??(t?.bad||void 0)}}var Vs=e=>(0,Ie.jsx)("label",{...e,className:ve("sl-label",e.className)});function no({bad:e,before:t,after:n,className:a,children:l,innerRef:o}){let i=(0,Hn.useRef)(null),r=o??i,s=(0,Hn.useRef)(e),u=gn(0,c=>{r.current&&(r.current.style.transform=c?`translateX(${c}px)`:"")},1100,15);return ce(()=>{e&&!s.current&&u.kick(260),s.current=e},[e,u]),(0,Ie.jsxs)("span",{ref:r,className:ve("sl-box",a),"data-bad":e||void 0,children:[t&&(0,Ie.jsx)("span",{className:"sl-box-side",children:t}),l,n&&(0,Ie.jsx)("span",{className:"sl-box-side",children:n})]})}var vT=(e,t)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0}))};function ye({className:e,before:t,after:n,clearable:a,onInput:l,innerRef:o,...i}){let r=hl(i),s=(0,Hn.useRef)(null),[u,c]=(0,Hn.useState)(!1),[p,m]=(0,Hn.useState)(()=>String(r.defaultValue??"").length),f=r.maxLength===void 0?null:r.maxLength-(r.value===void 0?p:String(r.value).length),v=r.type==="password",x=!r.readOnly&&!r.disabled&&(a??(!n&&!v&&(!r.type||/^(text|email|search|tel|url)$/.test(r.type)))),N=()=>s.current.previousElementSibling;return(0,Ie.jsxs)(no,{innerRef:o,bad:!!r["aria-invalid"],className:e,before:t,after:n,children:[(0,Ie.jsx)("input",{...r,type:v&&u?"text":r.type,placeholder:r.placeholder??" ",onInput:h=>{l?.(h),r.maxLength!==void 0&&r.value===void 0&&m(h.currentTarget.value.length)}}),(0,Ie.jsxs)("span",{ref:s,className:"sl-box-help",children:[f!==null&&f<=20&&(0,Ie.jsx)("small",{role:"status","data-low":f<6||void 0,children:f}),x&&(0,Ie.jsx)("button",{type:"button",tabIndex:-1,className:"sl-clear","aria-label":"Clear",onPointerDown:h=>h.preventDefault(),onClick:()=>{let h=N();vT(h,""),h.focus()},children:(0,Ie.jsx)(on,{size:16})}),v&&(0,Ie.jsx)("button",{type:"button",disabled:r.disabled,className:"sl-reveal","aria-label":u?"Hide password":"Show password","aria-pressed":u,onClick:()=>c(!u),children:(0,Ie.jsx)(Lp,{size:18})})]})]})}function gl({className:e,...t}){let n=hl(t);return(0,Ie.jsx)(no,{bad:!!n["aria-invalid"],className:e,children:(0,Ie.jsx)("textarea",{...n})})}var ar=ye;function lr({length:e=6,value:t,defaultValue:n="",onValueChange:a,onComplete:l,...o}){let[i,r]=me(t,n,a);return(0,Ie.jsxs)("span",{className:"sl-otp",children:[(0,Ie.jsx)("input",{...hl(o),inputMode:"numeric",autoComplete:"one-time-code",value:i,onChange:s=>{o.onChange?.(s);let u=s.target.value.replace(/\D/g,"").slice(0,e);u!==i&&(r(u),u.length===e&&l?.(u))}}),Array.from({length:e},(s,u)=>(0,Ie.jsx)("b",{"aria-hidden":!0,"data-full":u<i.length,"data-on":u===Math.min(i.length,e-1),children:i[u]&&(0,Ie.jsx)("span",{children:i[u]},i[u])},u))]})}_();var ge=U(De(),1);var H=U(Q(),1),yT=({on:e})=>(0,H.jsx)("svg",{className:"sl-mark",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,H.jsx)("path",{d:e?"M2.6 7.500 5.700 10.500 11.400 3.900":"M7 3v8M3 7h8"})}),jp=({o:e,iconsOnly:t,many:n,on:a})=>(0,H.jsxs)(H.Fragment,{children:[n&&!e.icon&&(0,H.jsx)(yT,{on:a}),e.icon,!t&&(0,H.jsx)("span",{children:e.label}),e.hint&&(0,H.jsx)("small",{children:e.hint})]}),Ky=({options:e,iconsOnly:t,many:n})=>e.map(a=>(0,H.jsx)("span",{className:"sl-peb",children:(0,H.jsx)(jp,{o:a,iconsOnly:t,many:n,on:!0})},a.value));function Iy(e){let t=(0,ge.useRef)(null),n=o=>document.elementFromPoint(o.clientX,o.clientY)?.closest("[data-v]"),a=(0,ge.useRef)(!1),l=()=>{t.current=null};return{swept:a,on:{onPointerDown:o=>{!o.isPrimary||o.button!==0||(a.current=!1,t.current={x:o.clientX,y:o.clientY,on:!1,last:""})},onPointerMove:o=>{let i=t.current;if(!i||!o.buttons)return;if(!i.on){if(Math.hypot(o.clientX-i.x,o.clientY-i.y)<7)return;i.on=a.current=!0;let s=document.elementFromPoint(i.x,i.y)?.closest("[data-v]");s&&o.currentTarget.contains(s)&&(i.last=s.dataset.v,e(i.last,!0))}let r=n(o);r&&o.currentTarget.contains(r)&&r.dataset.v!==i.last&&(i.last=r.dataset.v,e(i.last,!1))},onPointerUp:l,onPointerCancel:l,onPointerLeave:l}}}function $n({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:u}){let[c,p]=me(n,a??t.find(v=>!v.disabled)?.value??"",l),m=(0,ge.useId)(),f=Iy(v=>{!i&&v!==c&&!t.find(x=>x.value===v)?.disabled&&p(v)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-fill":r,"data-soft":u||void 0,disabled:i,"aria-label":e,...f.on,children:[(0,H.jsx)(We,{one:!0,at:`${c} ${t.length}`,children:(0,H.jsx)(Ky,{options:t,iconsOnly:s})}),t.map(v=>(0,H.jsxs)("label",{className:"sl-peb","data-v":v.value,"data-fuse":v.value===c,title:s?v.label:void 0,children:[(0,H.jsx)("input",{type:"radio",name:o??m,value:v.value,checked:v.value===c,disabled:v.disabled,onChange:()=>p(v.value)}),(0,H.jsx)(jp,{o:v,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:v.label})]},v.value))]})}function pa({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,fill:r,iconsOnly:s,soft:u,max:c}){let[p,m]=me(n,a,l),f=(N,h)=>{i||t.find(g=>g.value===N)?.disabled||p.includes(N)===h||h&&c!==void 0&&p.length>=c||m(h?t.map(g=>g.value).filter(g=>g===N||p.includes(g)):p.filter(g=>g!==N))},v=(0,ge.useRef)(!0),x=Iy((N,h)=>{h&&(v.current=!p.includes(N)),f(N,v.current)});return(0,H.jsxs)("fieldset",{className:"sl-strip-set","data-many":"true","data-fill":r,"data-soft":u||void 0,disabled:i,"aria-label":e,...x.on,children:[(0,H.jsx)(We,{rows:!0,at:`${p} ${t.length}`,children:(0,H.jsx)(Ky,{many:!0,options:t,iconsOnly:s})}),t.map(N=>{let h=p.includes(N.value);return(0,H.jsxs)("label",{className:"sl-peb","data-v":N.value,"data-fuse":h,title:s?N.label:void 0,onClick:g=>{g.detail&&x.swept.current&&g.preventDefault()},children:[(0,H.jsx)("input",{type:"checkbox",name:o,value:N.value,checked:h,disabled:N.disabled||!h&&c!==void 0&&p.length>=c,onChange:()=>f(N.value,!h)}),(0,H.jsx)(jp,{many:!0,o:N,iconsOnly:s}),s&&(0,H.jsx)("span",{className:"sl-vh",children:N.label})]},N.value)})]})}var ir=pa;function rr({label:e,options:t,value:n,defaultValue:a=[],onValueChange:l,name:o,disabled:i,placeholder:r="Type to add",rows:s=5,show:u=6}){let[c,p]=me(n,a,l),[m,f]=(0,ge.useState)(!1),[v,x]=(0,ge.useState)(""),[N,h]=(0,ge.useState)(!1),g=(0,ge.useMemo)(()=>new Map(t.map(T=>[T.value,T])),[t]),S=(0,ge.useRef)(null),y=(0,ge.useRef)(null),w=T=>p(c.includes(T)?c.filter(B=>B!==T):[...c,T]),R=sd(t,v,T=>{w(T.value),x("")},s,!0,m),k=()=>{f(!1),x(""),h(!1)},C=hl({}),b=N||c.length<=u+1?c:c.slice(-u),E=Os(b.join(" "));return(0,H.jsxs)("div",{className:"sl-combo","data-open":m,onBlur:T=>{T.currentTarget.contains(T.relatedTarget)||k()},children:[(0,H.jsx)(no,{innerRef:y,bad:!!C["aria-invalid"],className:"sl-tokens",after:m?R.count:void 0,children:(0,H.jsxs)("span",{ref:E,className:"sl-token-row",role:"group","aria-label":`${e??"Choices"}, ${c.length} picked`,children:[b.length<c.length&&(0,H.jsxs)("button",{type:"button",className:"sl-token","data-key":"more",disabled:i,onClick:()=>h(!0),children:["+",c.length-b.length]}),b.map(T=>(0,H.jsxs)("button",{type:"button","data-key":T,className:"sl-token",disabled:i,"aria-label":`Remove ${g.get(T)?.label??T}`,onClick:()=>{w(T),S.current?.focus({preventScroll:!0})},children:[(0,H.jsx)("span",{children:g.get(T)?.label??T}),(0,H.jsx)(on,{size:12})]},T)),(0,H.jsx)("input",{...C,ref:S,"aria-label":e,role:"combobox","aria-expanded":m,"aria-controls":m?R.id:void 0,"aria-autocomplete":"list","aria-activedescendant":m?R.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:c.length?"Add more":r,value:v,onClick:()=>f(!0),onChange:T=>{f(!0),x(T.target.value)},onKeyDown:T=>{T.key==="Escape"&&m?(T.stopPropagation(),k()):T.key==="Backspace"&&!v&&c.length?p(c.slice(0,-1)):!m&&T.key==="ArrowDown"?(T.preventDefault(),f(!0)):m&&!T.nativeEvent.isComposing&&R.onKey(T.key)&&T.preventDefault()}})]})}),o&&c.map(T=>(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:T},T)),(0,H.jsx)(ot,{flush:!0,open:m,onClose:k,anchor:y,children:R.render(e??"Options",c)})]})}function qo({label:e,options:t,value:n,defaultValue:a,onValueChange:l,name:o,disabled:i}){let[r,s]=me(n,a??"",l),u=(0,ge.useId)();return(0,H.jsxs)("div",{className:"sl-radios sl-list-box",role:"radiogroup","aria-label":e,children:[(0,H.jsx)(We,{one:!0,at:r,radius:18}),t.map(c=>(0,H.jsxs)("label",{className:"sl-check","data-kind":"radio","data-fuse":c.value===r,children:[(0,H.jsx)("input",{type:"radio",name:o??u,value:c.value,checked:c.value===r,disabled:i||c.disabled,onChange:()=>s(c.value)}),(0,H.jsx)("i",{}),(0,H.jsxs)("span",{children:[c.label,c.hint&&(0,H.jsx)("small",{children:c.hint})]})]},c.value))]})}function Sn({children:e,hint:t,indeterminate:n=!1,className:a,...l}){let o=(0,ge.useRef)(null);return ce(()=>{o.current&&(o.current.indeterminate=n)},[n]),(0,H.jsxs)("label",{className:ve("sl-check",a),children:[(0,H.jsx)("input",{...l,ref:o,type:"checkbox"}),(0,H.jsx)("i",{children:(0,H.jsxs)("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:[(0,H.jsx)("path",{className:"a",d:"m5.6 10.4 3 3 5.800-6.600"}),(0,H.jsx)("path",{className:"b",d:"M6 10h8"})]})}),(e||t)&&(0,H.jsxs)("span",{children:[e,t&&(0,H.jsx)("small",{children:t})]})]})}function Ft({label:e,off:t,on:n,checked:a,defaultChecked:l=!1,onCheckedChange:o,...i}){let[r,s]=me(a,l,o),u=r?n:t;return(0,H.jsxs)("label",{className:"sl-switch",children:[(0,H.jsx)("input",{...i,type:"checkbox",role:"switch","aria-label":e,checked:r,onChange:c=>{i.onChange?.(c),s(c.target.checked)}}),(0,H.jsx)("i",{"aria-hidden":!0,children:(0,H.jsx)("b",{children:(0,H.jsx)("svg",{viewBox:"0 0 14 14",width:"12",height:"12",children:(0,H.jsx)("path",{d:"M2.6 7.500 5.700 10.500 11.400 3.900"})})})}),u&&(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-swap",children:u},u)]})}function sr({options:e,className:t,...n}){let a=hl(n);return(0,H.jsx)(no,{bad:!!a["aria-invalid"],className:t,after:(0,H.jsx)(Zc,{size:16}),children:(0,H.jsx)("select",{...a,children:e.map(l=>(0,H.jsx)("option",{value:l.value,disabled:l.disabled,children:l.label},l.value))})})}var or=6,Jy=(e,t)=>Array.isArray(e)?e.includes(t):e===t;function sd(e,t,n,a,l=!1,o=!0){a=Math.max(1,Math.floor(a)||1);let i=(0,ge.useDeferredValue)(t.trim().toLowerCase()),r=(0,ge.useMemo)(()=>{if(!i)return e;let b=[],E=[],T=i.split(/\s+/);for(let B of e){let D=B.label.toLowerCase();D.startsWith(i)?b.push(B):T.every(O=>D.includes(O)||B.hint?.toLowerCase().includes(O))&&E.push(B)}return b.concat(E)},[e,i]),[s,u]=(0,ge.useState)(0),c=Math.max(0,Math.min(s,r.length-1)),[p,m]=(0,ge.useState)(0),f=(0,ge.useRef)(null),v=(0,ge.useId)(),[x,N]=(0,ge.useState)(40),h=(0,ge.useRef)(null);ce(()=>{let b=h.current;if(!o||!b)return;let E=()=>N(b.offsetHeight||40);E();let T=new ResizeObserver(E);return T.observe(b),()=>T.disconnect()},[o,!!r.length]);let g=(0,ge.useMemo)(()=>Math.max(0,r.findIndex(b=>!b.disabled)),[r]);ce(()=>{if(!o)return;u(g);let b=Math.max(0,g-a+1)*x;m(b),f.current&&(f.current.scrollTop=b)},[i,g,o,a,x]);let S=b=>{let E=Math.max(0,Math.min(r.length-1,b)),T=f.current;for(;r[E]?.disabled;)E+=b>c?1:-1;r[E]&&(u(E),T&&(E*x<T.scrollTop?T.scrollTop=E*x:(E+1)*x+or*2>T.scrollTop+T.clientHeight&&(T.scrollTop=(E+1)*x+or*2-T.clientHeight),m(T.scrollTop)))},y=b=>{if(t.trim().toLowerCase()!==i&&b==="Enter")return!0;if(b==="ArrowDown")S(c+1);else if(b==="ArrowUp")S(c-1);else if(b==="PageDown")S(c+a);else if(b==="PageUp")S(c-a);else if(b==="Enter"){let E=r[c];E&&!E.disabled&&n(E)}else return!1;return!0},w=Math.max(0,Math.floor(p/x)-3),R=Math.min(r.length,w+a+7),k=(0,H.jsx)("small",{role:"status",children:r.length?(0,H.jsxs)(H.Fragment,{children:[r.length.toLocaleString(),(0,H.jsx)("span",{className:"sl-vh",children:" matches"})]}):"No match"});return{onKey:y,render:(b,E)=>r.length===0?(0,H.jsx)("p",{id:v,role:"status",className:"sl-none",children:"Nothing matches. Try fewer letters."}):(0,H.jsx)("div",{ref:f,className:"sl-list",role:"listbox",id:v,"aria-label":b,"aria-multiselectable":l||void 0,tabIndex:-1,style:{height:Math.min(a,r.length)*x+or*2},onScroll:T=>m(T.currentTarget.scrollTop),children:(0,H.jsxs)("div",{role:"presentation",style:{height:r.length*x+or*2},children:[(0,H.jsx)("i",{className:"sl-cursor",ref:h,style:{transform:`translateY(${c*x+or}px)`}}),r.slice(w,R).map((T,B)=>{let D=w+B;return(0,H.jsxs)("div",{id:`${v}-${D}`,role:"option","aria-selected":Jy(E,T.value),"aria-disabled":T.disabled,"aria-setsize":r.length,"aria-posinset":D+1,"data-active":D===c,className:"sl-opt",style:{top:D*x+or,height:x},onPointerDown:O=>O.preventDefault(),onPointerMove:()=>!T.disabled&&D!==c&&u(D),onClick:()=>!T.disabled&&n(T),children:[T.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:T.label.slice(0,1).toUpperCase()}),(0,H.jsx)("span",{children:T.label}),T.hint&&(0,H.jsx)("small",{children:T.hint}),(0,H.jsx)("i",{children:Jy(E,T.value)?(0,H.jsx)(qt,{size:16,className:"sl-draw"}):D===c&&(0,H.jsx)(ld,{size:15})})]},T.value)})]})}),count:k,id:v,current:r[c],activeId:c>=w&&c<R?`${v}-${c}`:void 0}}function bl({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Choose"}){let[s,u]=me(n,a,l),[c,p]=(0,ge.useState)(!1),m=(0,ge.useRef)(null),f=(0,ge.useId)(),v=hl({}),x=t.find(h=>h.value===s),N=h=>{u(h.value),p(!1),m.current?.focus({preventScroll:!0})};return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("button",{ref:m,type:"button",...v,className:"sl-box sl-picker","data-open":c,"data-bad":v["aria-invalid"]||void 0,role:"combobox","aria-haspopup":"listbox","aria-expanded":c,"aria-controls":c?f:void 0,"aria-label":e?`${e}${x?`: ${x.label}`:""}`:void 0,disabled:i,onClick:()=>p(!c),onKeyDown:h=>{/^Arrow(Down|Up)$/.test(h.key)&&(h.preventDefault(),p(!0))},children:[x?.icon??(0,H.jsx)(Gp,{}),(0,H.jsx)("span",{"data-empty":!x||void 0,children:x?.label??r}),x?.hint&&(0,H.jsx)("small",{children:x.hint}),(0,H.jsx)(Fn,{size:16,className:"sl-flip"})]}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:s}),(0,H.jsx)(ot,{flush:!0,open:c,onClose:()=>p(!1),anchor:m,id:f,role:"listbox",label:e??"Options",focus:!0,children:(0,H.jsx)("div",{className:"sl-menu sl-pick-list",onKeyDown:h=>{if(h.key==="Tab"&&p(!1),qa(h,"[role=option]:not(:disabled)"),h.key.length===1&&h.key.trim()&&!h.altKey&&!h.ctrlKey&&!h.metaKey){let g=[...h.currentTarget.querySelectorAll("button:not(:disabled)")],S=g.indexOf(document.activeElement)+1;[...g.slice(S),...g.slice(0,S)].find(y=>y.textContent?.trim().toLowerCase().startsWith(h.key.toLowerCase()))?.focus()}},children:t.map(h=>(0,H.jsxs)("button",{type:"button",role:"option","aria-selected":h.value===s,disabled:h.disabled,className:"sl-item-btn",onClick:()=>N(h),children:[(0,H.jsx)("i",{className:"sl-stop","aria-hidden":!0,children:h.value===s&&(0,H.jsx)(qt,{size:14})}),h.icon,(0,H.jsx)("span",{children:h.label}),h.hint&&(0,H.jsx)("small",{children:h.hint})]},h.value))})})]})}function ao({label:e,options:t,value:n,defaultValue:a="",onValueChange:l,name:o,disabled:i,placeholder:r="Type to search",rows:s=5}){let[u,c]=me(n,a,l),[p,m]=(0,ge.useState)(!1),[f,v]=(0,ge.useState)(""),x=(0,ge.useMemo)(()=>t.find(y=>y.value===u),[t,u]),N=(0,ge.useRef)(null),h=()=>{m(!1),v("")},g=sd(t,f,y=>{c(y.value),h()},s,!1,p),S=hl({});return(0,H.jsxs)("div",{className:"sl-combo","data-open":p,onBlur:y=>{y.currentTarget.contains(y.relatedTarget)||h()},children:[(0,H.jsx)(no,{innerRef:N,bad:!!S["aria-invalid"],before:p?(0,H.jsx)($i,{size:17}):x?.icon??(0,H.jsx)("span",{"aria-hidden":!0,className:"sl-initial",children:x?.label.slice(0,1).toUpperCase()??(0,H.jsx)($i,{size:15})}),after:p?g.count:(0,H.jsx)(Zc,{size:16}),children:(0,H.jsx)("input",{...S,"aria-label":e,role:"combobox","aria-expanded":p,"aria-controls":p?g.id:void 0,"aria-autocomplete":"list","aria-activedescendant":p?g.activeId:void 0,autoComplete:"off",spellCheck:!1,disabled:i,placeholder:x?.label??r,value:p?f:x?.label??"",onClick:()=>m(!0),onChange:y=>{m(!0),v(y.target.value)},onKeyDown:y=>{y.key==="Escape"&&p?(y.stopPropagation(),h()):!p&&y.key==="ArrowDown"?(y.preventDefault(),m(!0)):p&&!y.nativeEvent.isComposing&&g.onKey(y.key)&&y.preventDefault()}})}),o&&(0,H.jsx)("input",{type:"hidden",disabled:i,name:o,value:u}),(0,H.jsx)(ot,{flush:!0,open:p,onClose:h,anchor:N,children:g.render(e??"Options",u)})]})}function lo({label:e,items:t,placeholder:n="Search or jump to",rows:a=8,autoFocus:l}){let[o,i]=(0,ge.useState)(""),r=(0,ge.useRef)(null);(0,ge.useEffect)(()=>{l&&r.current?.focus({preventScroll:!0})},[l]);let s=sd(t,o,u=>{i(""),u.onSelect()},a);return(0,H.jsxs)("div",{className:"sl-combo sl-command",children:[(0,H.jsx)(no,{before:(0,H.jsx)(Ms,{size:19}),after:s.count,children:(0,H.jsx)("input",{ref:r,"data-autofocus":l||void 0,role:"combobox","aria-label":e,"aria-expanded":!0,"aria-controls":s.id,"aria-autocomplete":"list","aria-activedescendant":s.activeId,autoComplete:"off",spellCheck:!1,placeholder:n,value:o,onChange:u=>i(u.target.value),onKeyDown:u=>{u.nativeEvent.isComposing||(u.key==="Escape"&&o?(u.stopPropagation(),i("")):s.onKey(u.key)&&u.preventDefault())}})}),s.render(e),(0,H.jsxs)("div",{className:"sl-command-end",children:[(0,H.jsxs)("span",{children:[(0,H.jsx)("kbd",{children:"\u2191"}),(0,H.jsx)("kbd",{children:"\u2193"})," Move"]}),(0,H.jsxs)("button",{type:"button",disabled:!s.current||s.current.disabled,onClick:()=>s.onKey("Enter"),children:[(0,H.jsx)("span",{children:s.current?.label??"Run"}),(0,H.jsx)(ld,{size:15})]})]})]})}_();var Tt=U(De(),1);var tt=U(Q(),1);function ur({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s}){a>0||(a=1),n=Math.max(t,n);let[u,c]=me(l,o??t,i),p=Je(u,t,n),[m,f]=(0,Tt.useState)(null),v=10,x=(n-t)/a,N=Math.max(...[t,n,a].map(O=>String(O).split(".")[1]?.length??0)),h=O=>+(t+Je(Math.round(O),0,x)*a).toFixed(N),g=(Math.round(-t/a)%10+10)%10,S=(0,Tt.useRef)(null),y=(0,Tt.useRef)(null),w=(0,Tt.useRef)([]),R=(0,Tt.useRef)(null),k=(O,A)=>{if(!S.current||!y.current)return;let X=S.current.clientWidth/2,P=Math.floor(O/10)-6;y.current.style.setProperty("--o",`${((X-O*v-.75)%10+10)%10}px`),y.current.style.transform=`scaleX(${1+Math.min(Math.abs(A)*.0012,.12)})`,w.current.forEach((Re,dt)=>{if(!Re)return;let Se=(P+dt)*10+g,oa=Se>=0&&Se<=x;if(Re.style.visibility=oa?"":"hidden",oa){let ut=String(h(Se));Re.textContent!==ut&&(Re.textContent=ut),Re.style.transform=`translateX(${X+(Se-O)*v}px)`}})},C=gn((p-t)/a,k,230,27);ce(()=>{R.current||C.to((p-t)/a)},[p,t,a,C]),(0,Tt.useEffect)(()=>{let O=new ResizeObserver(()=>k(C.get(),0));return O.observe(S.current),()=>O.disconnect()});let b=O=>{let A=h(O);C.to((A-t)/a),A!==p&&c(A)},E=O=>{s||O.button!==0||(O.currentTarget.setPointerCapture(O.pointerId),R.current={x:O.clientX,from:C.get(),px:O.clientX,t:O.timeStamp,v:0,moved:!1},C.tune(1500,76))},T=O=>{let A=R.current;if(!A)return;let X=Math.max(O.timeStamp-A.t,1);A.v=A.v*.6+.4*(A.px-O.clientX)/X*1e3/v,A.px=O.clientX,A.t=O.timeStamp,Math.abs(O.clientX-A.x)>3&&(A.moved=!0);let P=A.from+(A.x-O.clientX)/v;P<0&&(P*=.3),P>x&&(P=x+(P-x)*.3),C.to(P);let Re=h(P);Re!==p&&c(Re)},B=O=>{let A=R.current;if(!A)return;R.current=null,C.tune(230,27);let X=O.currentTarget.getBoundingClientRect();A.moved?b(A.from+(A.x-A.px)/v+(O.timeStamp-A.t>80?0:A.v*.25)):b(A.from+(O.clientX-X.left-X.width/2)/v)},D=O=>{let A=Math.round((p-t)/a),X={ArrowRight:A+1,ArrowUp:A+1,ArrowLeft:A-1,ArrowDown:A-1,PageUp:A+10,PageDown:A-10,Home:0,End:x}[O.key];X!==void 0&&!s&&(O.preventDefault(),b(X))};return(0,tt.jsxs)("div",{className:"sl-num",style:{"--ch":Math.max(String(h(0)).length,String(h(x)).length)},children:[(0,tt.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:m??p,onChange:O=>{f(O.target.value);let A=+O.target.value;O.target.value!==""&&A>=t&&A<=n&&b((A-t)/a)},onBlur:()=>f(null)}),(0,tt.jsx)("div",{ref:S,className:"sl-tape",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":p,"aria-disabled":s,onPointerDown:E,onPointerMove:T,onPointerUp:B,onPointerCancel:()=>{R.current=null,C.tune(230,27),C.to((p-t)/a)},onKeyDown:D,children:(0,tt.jsx)("div",{ref:y,"aria-hidden":!0,children:Array.from({length:16},(O,A)=>(0,tt.jsx)("b",{ref:X=>{w.current[A]=X}},A))})})]})}function ha({label:e,min:t=0,max:n=100,step:a=1,value:l,defaultValue:o,onValueChange:i,name:r,disabled:s,unit:u="",typed:c=!0}){a>0||(a=1),n=Math.max(t,n);let[p,m]=me(l,o??t,i),f=Je(p,t,n),[v,x]=(0,Tt.useState)(null),[N,h]=(0,Tt.useState)(!1),g=(0,Tt.useRef)(null),S=(0,Tt.useRef)(null),y=(0,Tt.useRef)(null),w=(0,Tt.useRef)(null),R=(0,Tt.useRef)(null),k=Math.max(...[t,n,a].map(A=>String(A).split(".")[1]?.length??0)),C=A=>Je(+(t+Math.round((A-t)/a)*a).toFixed(k),t,n),b=()=>{let A=g.current?.clientWidth??0,X=12+E.get()*(A-24),P=T.get();S.current&&(S.current.style.width=`${X}px`),y.current?.setAttribute("transform",`translate(${X} 0)`),w.current?.setAttribute("d",Xt([{x:-12,y:10,w:24,h:24,r:12,k:26},...P>.03?[{x:-12-12*P,y:10-34*P,w:24+24*P,h:24+4*P,r:12,k:26}]:[]])),R.current&&(R.current.style.opacity=String(Je(P*2-1,0,1)),R.current.setAttribute("y",String(29-34*P)))},E=gn(n>t?Je((f-t)/(n-t),0,1):0,()=>B.current&&b(),700,52),T=gn(0,()=>B.current&&b(),420,30),B=(0,Tt.useRef)(!1);ce(()=>{B.current=!0;let A=new ResizeObserver(b);return A.observe(g.current),b(),()=>A.disconnect()},[]),ce(()=>E.to(n>t?Je((f-t)/(n-t),0,1):0),[f,t,n,E]),ce(()=>T.to(N?1:0),[N,T]);let D=A=>{let X=g.current.getBoundingClientRect(),P=C(t+(A.clientX-X.left-12)/(X.width-24)*(n-t));P!==f&&m(P)},O=A=>{let X=Math.max(a,(n-t)/10),P={ArrowRight:f+a,ArrowUp:f+a,ArrowLeft:f-a,ArrowDown:f-a,PageUp:f+X,PageDown:f-X,Home:t,End:n}[A.key];P!==void 0&&!s&&(A.preventDefault(),m(C(P)),h(!0))};return(0,tt.jsxs)("div",{className:"sl-slide","data-typed":c||void 0,"data-disabled":s||void 0,children:[(0,tt.jsxs)("div",{ref:g,className:"sl-track",role:"slider",tabIndex:s?-1:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":f,"aria-valuetext":u?`${f} ${u}`:void 0,"aria-disabled":s,onPointerDown:A=>{s||A.button!==0||(A.currentTarget.setPointerCapture(A.pointerId),h(!0),D(A))},onPointerMove:A=>{A.currentTarget.hasPointerCapture(A.pointerId)&&D(A)},onPointerUp:()=>h(!1),onPointerCancel:()=>h(!1),onKeyUp:()=>h(!1),onKeyDown:O,onBlur:()=>h(!1),children:[(0,tt.jsx)("i",{ref:S}),(0,tt.jsx)("svg",{"aria-hidden":"true",children:(0,tt.jsxs)("g",{ref:y,children:[(0,tt.jsx)("path",{ref:w}),(0,tt.jsx)("text",{ref:R,textAnchor:"middle",children:f})]})})]}),c&&(0,tt.jsxs)("span",{className:"sl-box sl-slide-n",children:[(0,tt.jsx)("input",{type:"number","aria-label":`${e}, typed`,min:t,max:n,step:a,disabled:s,name:r,value:v??f,onChange:A=>{x(A.target.value);let X=+A.target.value;A.target.value!==""&&X>=t&&X<=n&&m(C(X))},onBlur:()=>x(null)}),u&&(0,tt.jsx)("small",{children:u})]})]})}function ga({label:e,value:t,max:n=100}){let a=(0,Tt.useId)();return n=n>0?n:100,t!==void 0&&(t=Je(t,0,n)),(0,tt.jsxs)("div",{className:"sl-bar",children:[(0,tt.jsxs)("span",{className:"sl-count",style:{padding:0},children:[(0,tt.jsx)("span",{id:a,children:e}),t!==void 0&&(0,tt.jsxs)("span",{children:[Math.round(t/n*100),"%"]})]}),(0,tt.jsx)("div",{role:"progressbar","aria-labelledby":a,"aria-valuemin":0,"aria-valuemax":n,"aria-valuenow":t,children:(0,tt.jsx)("i",{"data-loop":t===void 0,style:t===void 0?void 0:{transform:`scaleX(${t/n})`}})})]})}_();var Ve=U(De(),1),Qy=U(Vd(),1);var se=U(Q(),1),Fy=(0,Ve.createContext)(null);function oo({title:e,children:t,className:n}){let[a,l]=(0,Ve.useState)(null),[o,i]=(0,Ve.useState)([]),r=(0,Ve.useCallback)(m=>i(f=>f.some(v=>v.id===m.id)?f.map(v=>v.id===m.id?m:v):[...f,m]),[]),s=(0,Ve.useCallback)(m=>i(f=>f.filter(v=>v.id!==m)),[]),u=o.filter(m=>m.kind==="dialog"),c=u.length?void 0:o.at(-1),p=(0,Ve.useMemo)(()=>({slot:a,stack:o,put:r,drop:s}),[a,o,r,s]);return(0,se.jsx)(Fy,{value:p,children:(0,se.jsxs)("div",{className:ve("sl-stage",n),"data-beside":c?.kind==="sheet"?"end":c?.kind==="drawer"?"bottom":void 0,children:[(0,se.jsx)("div",{className:"sl-stage-main",inert:u.length>0,children:t}),(0,se.jsx)("div",{ref:l,style:{display:"contents"}}),u.map((m,f)=>{let v=f?u[f-1].title:e;return(0,se.jsxs)("button",{type:"button",className:"sl-spine","data-at":f,style:{"--at":f,zIndex:20+f*2+1},onClick:()=>{for(let x of[...u].reverse().slice(0,u.length-f))x.close()},"aria-label":`Back to ${v}`,children:[(0,se.jsx)(fl,{size:16}),(0,se.jsx)("span",{children:v})]},m.id)})]})})}function Yp({kind:e,open:t,onOpenChange:n,title:a,children:l,actions:o}){let i=(0,Ve.use)(Fy);if(!i)throw new Error(`Slat: put <${e[0].toUpperCase()+e.slice(1)}> inside a <Stage>.`);let{slot:r,stack:s,put:u,drop:c}=i,p=(0,Ve.useId)(),[m,f]=(0,Ve.useState)(t),v=(0,Ve.useRef)(n);if(ce(()=>{v.current=n}),ce(()=>{t?(f(!0),u({id:p,kind:e,title:a,close:()=>v.current(!1)})):c(p)},[t,p,e,a,u,c]),ce(()=>()=>c(p),[p,c]),!m||!r)return null;let x=s.filter(g=>g.kind==="dialog"),N=x.findIndex(g=>g.id===p),h=t&&x.length>0&&x.at(-1).id!==p;return(0,Qy.createPortal)((0,se.jsx)(ST,{id:p,kind:e,open:t,title:a,actions:o,covered:h,depth:N,close:()=>v.current(!1),gone:()=>f(!1),children:l}),r)}function ST({id:e,kind:t,open:n,title:a,actions:l,covered:o,depth:i,close:r,gone:s,children:u}){let c=(0,Ve.useRef)(null),p=(0,Ve.useRef)(null),m=(0,Ve.useRef)(Math.max(i,0)),f=(0,Ve.useRef)(null);i>=0&&(m.current=i);let v=(0,Ve.useRef)(null),x=(0,Ve.useRef)(null),N=R=>{let k=c.current;if(!k)return;let C=t==="dialog"&&k.closest(".sl-stage")?.querySelector(`:scope > .sl-spine[data-at="${m.current}"]`);C&&(C.style.opacity=String(Je((.35-R)/.35,0,1)));let b=getComputedStyle(k).direction==="rtl"?-1:1,E=`calc(${R*100}% + ${R*56}px)`,T=`calc(${R*-100}% - ${R*56}px)`;if(t==="dialog"){let B=Je(1-R,0,1);f.current?.style.setProperty("--p",String(B)),k.style.opacity=String(B),k.style.transform=`translateX(${R*b*18}%) scale(${1-.055*R})`;return}k.style.transform=Math.abs(R)<5e-4?"none":t==="drawer"?`translateY(${E})`:`translateX(${b>0?E:T})`},h=gn(1,N,300,31,()=>{h.get()===1&&v.current===!1&&s()});ce(()=>{if(n){c.current.contains(document.activeElement)||(p.current=document.activeElement),v.current=!0,h.to(0);let R=c.current;(R.querySelector("[data-autofocus]")??R).focus({preventScroll:!0})}else{v.current=!1,h.to(1),x.current=null;let R=c.current,k=p.current;queueMicrotask(()=>{if(v.current||!(k instanceof HTMLElement)||!k.isConnected)return;let C=document.activeElement;(C===document.body||R?.contains(C)||C?.closest(".sl-spine"))&&k.focus({preventScroll:!0})})}},[n,h]),ce(()=>N(h.get()),[i]);let g=R=>{R.key==="Escape"&&!R.defaultPrevented&&(R.stopPropagation(),r())},S=R=>t==="drawer"?R.clientY:R.clientX*(getComputedStyle(c.current).direction==="rtl"?-1:1),y=()=>t==="drawer"?c.current.offsetHeight:c.current.offsetWidth,w=R=>{let k=x.current;if(x.current=null,!k?.on)return;let C=R.timeStamp-k.t>80?0:k.v,b=h.get();h.kick(C/y()),b>.35||C>650?r():h.to(0)};return(0,se.jsxs)(se.Fragment,{children:[t==="dialog"&&(0,se.jsx)("div",{ref:f,className:"sl-veil","aria-hidden":!0,style:{zIndex:19+m.current*2},onClick:n&&!o?r:void 0}),(0,se.jsxs)("section",{ref:c,role:"dialog","aria-labelledby":e,tabIndex:-1,inert:o||!n,className:"sl-panel","data-kind":t,"data-depth":t==="dialog"?m.current:void 0,onKeyDown:g,style:{"--at":t==="dialog"?m.current+1:0,zIndex:t==="dialog"?20+m.current*2:10,outline:0},children:[(0,se.jsxs)("header",{onPointerDown:R=>{R.button!==0||!R.isPrimary||R.target.closest("button, a, input")||(R.currentTarget.setPointerCapture(R.pointerId),x.current={from:S(R),t:R.timeStamp,last:S(R),v:0,on:!1})},onPointerMove:R=>{let k=x.current;if(!k)return;let C=S(R),b=Math.max(R.timeStamp-k.t,1);if(k.v=k.v*.5+(C-k.last)/b*1e3*.5,k.last=C,k.t=R.timeStamp,!k.on&&Math.abs(C-k.from)<5)return;k.on=!0;let E=(C-k.from)/y();h.jump(E<0?E*.12:E)},onPointerUp:w,onPointerCancel:()=>{x.current=null,h.to(0)},children:[t!=="dialog"&&(0,se.jsx)("i",{className:"sl-grab","aria-hidden":!0}),(0,se.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-back","data-tone":"quiet","aria-label":"Back",onClick:r,children:(0,se.jsx)(fl,{})}),(0,se.jsx)("h2",{id:e,children:a}),l,(0,se.jsx)("button",{type:"button",className:"sl-btn sl-icon sl-close","aria-label":"Close",onClick:r,children:(0,se.jsx)(on,{size:16})})]}),(0,se.jsx)("div",{className:"sl-panel-body",children:u})]})]})}var cr=e=>(0,se.jsx)(Yp,{...e,kind:"dialog"}),_s=e=>(0,se.jsx)(Yp,{...e,kind:"sheet"}),Ls=e=>(0,se.jsx)(Yp,{...e,kind:"drawer"});function Us({label:e,groups:t,folded:n,defaultFolded:a=!1,onFoldedChange:l}){let[o,i]=me(n,a,l),r=t.flatMap(s=>s.items).find(s=>s.current)?.href;return(0,se.jsxs)("nav",{className:"sl-side","aria-label":e,"data-folded":o,children:[(0,se.jsx)(We,{one:!0,at:r}),(0,se.jsx)("button",{type:"button",className:"sl-side-fold","aria-expanded":!o,"aria-label":o?"Widen sidebar":"Fold sidebar",onClick:()=>i(!o),children:(0,se.jsx)("i",{"aria-hidden":!0,children:(0,se.jsx)(zp,{size:20})})}),t.map((s,u)=>(0,se.jsxs)("div",{children:[s.label&&(0,se.jsx)("h3",{children:s.label}),s.items.map(c=>(0,se.jsxs)("a",{href:c.href,"data-fuse":!!c.current,title:o?c.label:void 0,"aria-current":c.current?"page":void 0,"aria-label":o?c.label:void 0,onClick:c.onClick,children:[(0,se.jsx)("i",{"aria-hidden":!0,children:c.icon??c.label.slice(0,1)}),(0,se.jsx)("span",{children:c.label}),c.badge&&(0,se.jsx)("small",{children:c.badge})]},c.href))]},u))]})}function Gs({label:e,start:t,end:n,value:a,defaultValue:l=50,min:o=15,max:i=85,onValueChange:r}){let[s,u]=me(a,l,r),c=(0,Ve.useRef)(null);return(0,se.jsxs)("div",{ref:c,className:"sl-split",style:{"--at":`${s}%`},children:[(0,se.jsx)("div",{children:t}),(0,se.jsx)("div",{role:"separator",tabIndex:0,"aria-label":e,"aria-orientation":"vertical","aria-valuemin":o,"aria-valuemax":i,"aria-valuenow":Math.round(s),onPointerDown:p=>p.currentTarget.setPointerCapture(p.pointerId),onPointerMove:p=>{if(!p.currentTarget.hasPointerCapture(p.pointerId))return;let m=c.current.getBoundingClientRect(),f=(p.clientX-m.left)/m.width*100;getComputedStyle(c.current).direction==="rtl"&&(f=100-f),u(Je(f,o,i))},onKeyDown:p=>{let m=getComputedStyle(p.currentTarget).direction==="rtl"?-2:2,f={ArrowLeft:-m,ArrowRight:m,Home:-100,End:100}[p.key];f&&(p.preventDefault(),u(Je(s+f,o,i)))}}),(0,se.jsx)("div",{children:n})]})}function qs(e,t){let n=(0,Ve.useRef)(t);ce(()=>{n.current=t}),(0,Ve.useEffect)(()=>{let a=l=>{(l.metaKey||l.ctrlKey)&&l.key.toLowerCase()===e&&(l.preventDefault(),n.current())};return addEventListener("keydown",a),()=>removeEventListener("keydown",a)},[e])}_();var Pt=U(De(),1);var J=U(Q(),1);function Xo({tabs:e,value:t,defaultValue:n,onValueChange:a,label:l}){let[o,i]=me(t,n??e[0]?.value??"",a),r=(0,Pt.useId)(),s=e.some(y=>y.value===o)?o:e[0]?.value??"",u=(0,Pt.useRef)(new Set);u.current.add(s);let c=(0,Pt.useRef)(null),p=(0,Pt.useRef)(null),m=(0,Pt.useRef)(null),f=(0,Pt.useRef)(null),v=(0,Pt.useRef)(!1),x=()=>{let y=p.current,w=m.current;if(!y||!w||!f.current)return;let R=y.offsetHeight,k=Math.max(N.get()-y.scrollLeft,0),C=Math.min(N.get()+h.get()-y.scrollLeft,w.offsetWidth);f.current.setAttribute("d",Xt([{x:0,y:R,w:w.offsetWidth,h:w.offsetHeight,r:24,k:30},...C-k>20?[{x:k,y:0,w:C-k,h:R+30,r:18,k:30}]:[]]))},N=gn(0,()=>v.current&&x(),460,40),h=gn(0,()=>v.current&&x(),460,40),g=y=>{let w=p.current?.querySelector("[aria-selected=true]");if(!w){f.current?.removeAttribute("d");return}v.current=!0,y?(N.to(w.offsetLeft),h.to(w.offsetWidth)):(N.jump(w.offsetLeft),h.jump(w.offsetWidth)),x()},S=(0,Pt.useRef)(!1);return ce(()=>{g(S.current),S.current=!0},[s,e]),ce(()=>{let y=new ResizeObserver(()=>g(!1));y.observe(p.current);for(let R of p.current.children)y.observe(R);let w=new ResizeObserver(x);return w.observe(m.current),()=>{y.disconnect(),w.disconnect()}},[e.length]),(0,J.jsxs)("div",{ref:c,className:"sl-tabs",children:[(0,J.jsx)("svg",{"aria-hidden":"true",children:(0,J.jsx)("path",{ref:f})}),(0,J.jsx)("div",{ref:p,role:"tablist","aria-label":l,onScroll:x,onKeyDown:y=>{if(!e.length)return;let w=getComputedStyle(y.currentTarget).direction==="rtl"?-1:1,R=e.findIndex(b=>b.value===s),k={ArrowRight:R+w,ArrowLeft:R-w,Home:0,End:e.length-1}[y.key];if(k===void 0)return;y.preventDefault();let C=(k+e.length)%e.length;i(e[C].value),p.current.children[C].focus()},children:e.map(y=>(0,J.jsx)("button",{type:"button",role:"tab",id:r+y.value,"aria-selected":y.value===s,"aria-controls":r,tabIndex:y.value===s?0:-1,onClick:()=>i(y.value),children:y.label},y.value))}),(0,J.jsx)("div",{ref:m,role:"tabpanel",id:r,"aria-labelledby":r+s,tabIndex:0,children:e.map(y=>(0,J.jsx)("div",{hidden:y.value!==s,className:y.value===s?"sl-swap":void 0,children:u.current.has(y.value)&&y.content},y.value))})]})}function Xs({label:e,children:t,itemWidth:n=320}){let a=(0,Pt.useRef)(null),l=(0,Pt.useRef)(null),[o,i]=(0,Pt.useState)({start:!0,end:!1});ce(()=>{let s=a.current,u=()=>{let p=s.scrollWidth,m=Math.abs(s.scrollLeft),f=p-s.clientWidth,v=m<1,x=m>=f-1;i(N=>N.start===v&&N.end===x?N:{start:v,end:x}),l.current&&p&&(l.current.style.width=s.clientWidth/p*100+"%",l.current.style.marginInlineStart=Math.min(f,m)/p*100+"%")};u();let c=new ResizeObserver(u);return c.observe(s),s.firstElementChild&&c.observe(s.firstElementChild),s.addEventListener("scroll",u),()=>{c.disconnect(),s.removeEventListener("scroll",u)}},[t.length,n]);let r=s=>{let u=a.current,c=u.firstElementChild;if(!c)return;let p=c.offsetWidth+parseFloat(getComputedStyle(u).columnGap);u.scrollBy({left:s*p*(getComputedStyle(u).direction==="rtl"?-1:1),behavior:Bn()?"instant":"smooth"})};return(0,J.jsxs)("section",{"aria-label":e,style:{minWidth:0},children:[(0,J.jsx)("div",{ref:a,className:"sl-rail",tabIndex:0,role:"group","aria-label":`${e}, scrollable`,style:{"--w":`${n}px`},children:t.map((s,u)=>(0,J.jsx)("div",{children:s},u))}),(0,J.jsxs)("div",{className:"sl-group sl-rail-nav",children:[(0,J.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Previous",disabled:o.start,onClick:()=>r(-1),children:(0,J.jsx)(fl,{})}),(0,J.jsx)("span",{"aria-hidden":"true",children:(0,J.jsx)("i",{ref:l})}),(0,J.jsx)("button",{type:"button",className:"sl-btn sl-icon","aria-label":"Next",disabled:o.end,onClick:()=>r(1),children:(0,J.jsx)(vn,{})})]})]})}function Ps({label:e,items:t}){let[n,a]=(0,Pt.useState)(null);return(0,J.jsx)("nav",{"aria-label":e,children:(0,J.jsxs)("div",{className:"sl-nav",children:[(0,J.jsx)(We,{one:!0,at:n??"here"}),t.map(l=>l.links?(0,J.jsx)(CT,{item:l,open:n===l.label,onOpen:o=>a(i=>o?l.label:i===l.label?null:i)},l.label):(0,J.jsx)("a",{"data-fuse":n===null&&!!l.current,href:l.href,"aria-current":l.current?"page":void 0,children:l.label},l.label))]})})}function CT({item:e,open:t,onOpen:n}){let a=(0,Pt.useRef)(null),l=(0,Pt.useId)(),o=(0,J.jsxs)(J.Fragment,{children:[e.label,(0,J.jsx)(Fn,{size:15,className:"sl-flip"})]});return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("button",{ref:a,type:"button","data-fuse":e.links.some(i=>i.current),"aria-expanded":t,"aria-controls":t?l:void 0,onClick:()=>n(!t),children:o}),(0,J.jsx)(ot,{open:t,onClose:()=>n(!1),anchor:a,copy:(0,J.jsx)("span",{className:"sl-nav-face",children:o}),id:l,role:"group",label:e.label,focus:!0,children:(0,J.jsx)("div",{className:"sl-links",onKeyDown:qa,children:e.links.map(i=>(0,J.jsxs)("a",{href:i.href,"aria-current":i.current?"page":void 0,onClick:()=>n(!1),children:[i.label,i.hint&&(0,J.jsx)("small",{children:i.hint})]},i.label))})})]})}function js({items:e}){return(0,J.jsx)("nav",{"aria-label":"Breadcrumb",children:(0,J.jsx)("ol",{className:"sl-crumbs",children:e.map((t,n)=>(0,J.jsx)("li",{children:n<e.length-1?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("a",{href:t.href,children:t.label}),(0,J.jsx)(vn,{size:14})]}):(0,J.jsx)("span",{"aria-current":"page",children:t.label})},n))})})}function dr({pages:e,page:t,defaultPage:n=1,onPageChange:a}){let[l,o]=me(t,n,a);if(e<1)return null;let i=Math.min(e,Math.max(1,l));return(0,J.jsx)("nav",{"aria-label":"Pages",children:(0,J.jsxs)("div",{className:"sl-pages",children:[(0,J.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page 1",title:"First page",disabled:i===1,onClick:()=>o(1),children:(0,J.jsx)(Op,{})}),(0,J.jsx)("button",{type:"button",className:"sl-page","aria-label":"Back a page",disabled:i<=1,onClick:()=>o(i-1),children:(0,J.jsx)(fl,{})}),(0,J.jsxs)("label",{className:"sl-jump",title:"Drag to jump to a page",children:[(0,J.jsx)("i",{style:{width:i/e*100+"%"}}),(0,J.jsx)("span",{"aria-current":"page",children:i}),(0,J.jsxs)("small",{children:["of ",e]}),(0,J.jsx)("input",{type:"range","aria-label":"Page","aria-valuetext":i+" of "+e,min:1,max:e,value:i,onChange:r=>o(r.target.valueAsNumber)})]}),(0,J.jsx)("button",{type:"button",className:"sl-page","aria-label":"Next page",disabled:i>=e,onClick:()=>o(i+1),children:(0,J.jsx)(vn,{})}),(0,J.jsx)("button",{type:"button",className:"sl-page","aria-label":"Page "+e,title:"Last page",disabled:i===e,onClick:()=>o(e),children:(0,J.jsx)(Dp,{})})]})})}_();var it=U(De(),1);var Pe=U(Q(),1),Po=e=>(0,Pe.jsx)("div",{className:"sl-scroll sl-sheet",tabIndex:0,role:"group","aria-label":e["aria-label"]??"Table",children:(0,Pe.jsx)("table",{...e,className:ve("sl-table",e.className)})}),Ys=42;function Ya({label:e,rows:t,columns:n,rowKey:a,detail:l,detailHeight:o=128,height:i=420,rowHeight:r,minWidth:s=640,selected:u,defaultSelected:c,onSelectedChange:p,selectable:m,compact:f,compactHeight:v=68,empty:x="Nothing here yet."}){let[N,h]=(0,it.useState)(null),[g,S]=(0,it.useState)(null),[y,w]=(0,it.useState)(0),[R,k]=(0,it.useState)(!1),[C,b]=(0,it.useState)({top:0,h:600,w:1e3}),[E,T]=me(u,c??new Set,p),[B,D]=(0,it.useState)(48),O=!!f&&C.w<560,A=O?v:r??B,X=O?0:s,P=(0,it.useRef)(null),Re=(0,it.useRef)(!1),dt=(0,it.useRef)(0),Se=(0,it.useMemo)(()=>{let L=N&&n.find(W=>W.key===N.key)?.sort;if(!L)return t;let ue=N.down?-1:1;return t.map(W=>[L(W),W]).sort(([W],[vt])=>W<vt?-ue:W>vt?ue:0).map(([,W])=>W)},[t,N,n]),oa=!!l,ut=(0,it.useMemo)(()=>!oa||g===null?-1:Se.findIndex(L=>a(L)===g),[Se,g,a,oa]);(0,it.useEffect)(()=>{let L=P.current,ue=L.querySelector(".sl-grid-measure"),W=new ResizeObserver(()=>{D(ue.offsetHeight||48),b(vt=>({...vt,h:L.clientHeight,w:L.clientWidth}))});return W.observe(ue),W.observe(L),()=>W.disconnect()},[]),(0,it.useEffect)(()=>{P.current&&(P.current.scrollTop=0),b(L=>L.top?{...L,top:0}:L),w(0),dt.current=0},[t,N]);let Qa=(0,it.useRef)(!1);(0,it.useEffect)(()=>{if(!Qa.current||ut<0)return;Qa.current=!1;let L=P.current,ue=ut*A,W=ue+A+o+Ys;ue<L.scrollTop?L.scrollTop=ue:W>L.scrollTop+L.clientHeight&&(L.scrollTop=Math.min(ue,W-L.clientHeight))},[ut,A,o]);let sn=L=>{Qa.current=L!==null,k(!0),S(L)};(0,it.useEffect)(()=>{if(!R)return;let L=setTimeout(()=>k(!1),460);return()=>clearTimeout(L)},[R,g]);let Un=ut>=0?o:0,Ta=L=>L*A+(ut>=0&&L>ut?Un:0),Nt=L=>{let ue=Math.floor(L/A);return ut>=0&&ue>ut?Math.max(ut,Math.floor((L-Un)/A)):ue},ia=Math.max(0,Nt(C.top)-6),Y=Math.min(Se.length,Nt(C.top+C.h)+7);(0,it.useEffect)(()=>{Re.current&&(Re.current=!1,P.current?.querySelector(`[data-i="${y}"]`)?.focus({preventScroll:!0}))});let Ce=L=>{let ue=Math.max(0,Math.min(Se.length-1,L)),W=P.current,vt=Ta(ue),xn=Ys;vt<W.scrollTop?W.scrollTop=vt:vt+A+xn>W.scrollTop+W.clientHeight&&(W.scrollTop=vt+A+xn-W.clientHeight),b(Yt=>({...Yt,top:W.scrollTop})),Re.current=!0,w(ue)},Le=(L,ue=!1)=>{let W=new Set(E),vt=a(Se[L]),xn=!W.has(vt),[Yt,ES]=ue&&dt.current<Se.length?[Math.min(dt.current,L),Math.max(dt.current,L)]:[L,L];for(let vd=Yt;vd<=ES;vd++){let mh=a(Se[vd]);xn?W.add(mh):W.delete(mh)}dt.current=L,T(W)},jt=(L,ue)=>{if(L.target!==L.currentTarget){L.key==="Escape"&&g!==null&&(L.stopPropagation(),w(ue),Re.current=!0,sn(null));return}let W=Math.max(1,Math.floor(C.h/A)-2),vt={ArrowDown:ue+1,ArrowUp:ue-1,PageDown:ue+W,PageUp:ue-W,Home:0,End:Se.length-1}[L.key];if(vt!==void 0)L.preventDefault(),Ce(vt);else if(L.key==="Enter"&&l){L.preventDefault();let xn=a(Se[ue]);sn(g===xn?null:xn)}else L.key===" "&&m?(L.preventDefault(),Le(ue,L.shiftKey)):L.key==="Escape"&&g!==null&&(L.stopPropagation(),sn(null))},Et=(m?O?"40px ":"52px ":"")+(O?"minmax(0, 1fr)":n.map(L=>L.width??"minmax(0, 1fr)").join(" "))+(l?O?" 32px":" 44px":""),ft=(0,it.useMemo)(()=>{if(!m||!E.size||!Se.length)return{all:!1,some:!1};let L=0;for(let ue of Se)E.has(a(ue))&&L++;return{all:L===Se.length,some:L>0}},[Se,E,m,a]),ru=()=>{let L=new Set(E);for(let ue of Se)ft.all?L.delete(a(ue)):L.add(a(ue));T(L)};return(0,Pe.jsxs)("div",{ref:P,className:"sl-grid",role:l?"treegrid":"grid","aria-label":e,"aria-rowcount":Se.length+1,"aria-multiselectable":m||void 0,tabIndex:-1,"data-slim":O||void 0,"data-whole-rows":ut<0&&C.h>Ys&&(C.h-Ys)%A===0||void 0,style:{height:i,"--sl-head-height":Ys+"px","--cols":Et,"--rh":`${A}px`,"--minw":`${X}px`,"--sl-detail-in":m?"70px":"20px",containerType:"inline-size"},onScroll:L=>{let ue=L.currentTarget.scrollTop;b(W=>W.top===ue?W:{...W,top:ue})},children:[(0,Pe.jsx)("i",{className:"sl-grid-measure","aria-hidden":!0}),(0,Pe.jsxs)("div",{className:"sl-grid-head sl-row",role:"row","aria-rowindex":1,children:[m&&(0,Pe.jsx)("span",{role:"columnheader","aria-label":"Select",children:(0,Pe.jsx)(Sn,{"aria-label":"Select all rows",checked:ft.all,disabled:!Se.length,indeterminate:ft.some&&!ft.all,onChange:ru})}),O?(0,Pe.jsx)("span",{role:"columnheader",children:e}):n.map(L=>{let ue=N?.key===L.key;return(0,Pe.jsx)("span",{role:"columnheader","data-num":L.num,"aria-sort":ue?N.down?"descending":"ascending":void 0,children:L.sort?(0,Pe.jsx)("button",{type:"button",onClick:()=>h(ue?N.down?null:{key:L.key,down:!0}:{key:L.key,down:!1}),children:L.header}):L.header},L.key)}),l&&(0,Pe.jsx)("span",{role:"columnheader",children:(0,Pe.jsx)("span",{className:"sl-vh",children:"Details"})})]}),Se.length===0?(0,Pe.jsx)("div",{role:"row",children:(0,Pe.jsx)("div",{role:"gridcell",style:{padding:20},children:x})}):(0,Pe.jsx)("div",{role:"rowgroup","data-glide":R||void 0,className:"sl-grid-body",style:{height:Se.length*A+Un},children:Se.slice(ia,Y).map((L,ue)=>{let W=ia+ue,vt=a(L),xn=W===ut;return(0,Pe.jsxs)("div",{"data-i":W,role:"row","aria-rowindex":W+2,"aria-selected":m?E.has(vt):void 0,"aria-expanded":l?xn:void 0,"data-open":xn,tabIndex:W===y||y<ia&&ue===0||y>=Y&&W===Y-1?0:-1,className:"sl-grid-row",style:{transform:`translateY(${Ta(W)}px)`,height:xn?A+o:A},onKeyDown:Yt=>jt(Yt,W),onFocus:Yt=>{Yt.target===Yt.currentTarget&&w(W)},onClick:Yt=>{!l||Yt.target.closest("button, a, input, label, select, textarea, .sl-grid-detail")||(w(W),sn(xn?null:vt))},children:[(0,Pe.jsxs)("div",{className:"sl-row",role:"presentation",children:[m&&(0,Pe.jsx)("span",{role:"gridcell",children:(0,Pe.jsx)(Sn,{"aria-label":`Select row ${W+1}`,tabIndex:-1,checked:E.has(vt),onChange:Yt=>Le(W,Yt.nativeEvent.shiftKey)})}),O?(0,Pe.jsx)("span",{role:"gridcell",className:"sl-slim",children:f(L)}):n.map(Yt=>(0,Pe.jsx)("span",{role:"gridcell","data-num":Yt.num,children:Yt.cell(L)},Yt.key)),l&&(0,Pe.jsx)("span",{role:"gridcell",className:"sl-more",children:(0,Pe.jsx)(vn,{size:16,className:"sl-turn"})})]}),xn&&(0,Pe.jsx)("div",{className:"sl-grid-detail",role:"gridcell",style:{height:o},children:l(L)})]},vt)})})]})}_();var Qe=U(De(),1);var K=U(Q(),1),vl=864e5,Ja=(e,t,n)=>new Date(0).setUTCFullYear(e,t,n),Js=e=>{let[t,n,a]=e.split("-").map(Number);return Ja(t,n-1,a)},io=e=>new Date(e).toISOString().slice(0,10),xT=()=>{let e=new Date;return io(Ja(e.getFullYear(),e.getMonth(),e.getDate()))};function $y({min:e="0001-01-01",max:t="9999-12-31",locale:n="en-GB",weekStart:a=1,focus:l,held:o,end:i,mark:r,onPick:s,onHover:u,many:c}){let[p,m]=(0,Qe.useState)(""),f=Y=>e&&Y<e?e:t&&Y>t?t:Y,[v,x]=(0,Qe.useState)(()=>f(l||"2026-01-01")),[N,h]=(0,Qe.useState)("days"),[g,S]=(0,Qe.useState)(0),y=(0,Qe.useRef)(null),w=Y=>{Y==="years"&&S(Math.min(9988,Math.max(1,b-4))),k.current=!0,h(Y)},R=(0,Qe.useRef)(null),k=(0,Qe.useRef)(!1);(0,Qe.useEffect)(()=>{let Y=xT();m(Y),l||(R.current?.contains(document.activeElement)&&(k.current=!0),x(f(Y)))},[]),(0,Qe.useEffect)(()=>{x(Y=>f(l||Y))},[l,e,t]),ce(()=>{k.current&&(k.current=!1,(N==="days"?R.current?.querySelector(`[data-d="${v}"]`):y.current?.querySelector("[aria-pressed=true]:not(:disabled)")??y.current?.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0}))},[v,N,g]);let C=new Date(Js(v)),b=C.getUTCFullYear(),E=C.getUTCMonth(),T=Ja(b,E,1),B=T-(new Date(T).getUTCDay()-a+7)%7*vl,D=Y=>{let Ce=new Date(Ja(b,E+Y+1,0)).getUTCDate(),Le=Ja(b,E+Y,Math.min(C.getUTCDate(),Ce));return io(Math.min(Ja(9999,11,31),Math.max(Ja(1,0,1),Le)))},{monthTitle:O,monthLong:A,monthShort:X,weekday:P,shortDay:Re,fullDate:dt}=(0,Qe.useMemo)(()=>{let Y=Ce=>new Intl.DateTimeFormat(n,{...Ce,timeZone:"UTC"}).format;return{monthLong:Y({month:"long"}),monthShort:Y({month:"short"}),monthTitle:Y({month:"long",year:"numeric"}),weekday:Y({weekday:"long"}),shortDay:Y({weekday:"short"}),fullDate:Y({dateStyle:"full"})}},[n]),Se=O(T),oa=Y=>{let Ce=Js(v),Le=getComputedStyle(Y.currentTarget).direction==="rtl"?-1:1,jt={ArrowLeft:io(Ce-Le*vl),ArrowRight:io(Ce+Le*vl),ArrowUp:io(Ce-7*vl),ArrowDown:io(Ce+7*vl),PageUp:D(Y.shiftKey?-12:-1),PageDown:D(Y.shiftKey?12:1)}[Y.key];if(jt){Y.preventDefault();let Et=f(jt.startsWith("+")?t:jt);k.current=Et!==v,x(Et),u?.(Et)}},ut=Number(e?.slice(0,4)??1),Qa=Number(t?.slice(0,4)??9999),sn=Y=>f(D(Y)),Un=Y=>N==="years"?Y<0?g<=ut:g+11>=Qa:N==="months"?Y<0?b<=ut:b>=Qa:sn(Y).slice(0,7)===v.slice(0,7),Ta=Y=>{N==="years"?S(Math.min(9988,Math.max(1,g+Y*12))):x(sn(N==="days"?Y:12*Y))},Nt=N==="years",ia=Nt?"12 years":N==="months"?"year":"month";return(0,K.jsxs)("div",{className:"sl-cal","data-escape-local":N!=="days"||void 0,onKeyDown:Y=>{Y.key==="Escape"&&N!=="days"&&(Y.preventDefault(),Y.stopPropagation(),w("days"))},children:[(0,K.jsxs)("header",{children:[(0,K.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose month, "+A(T),"aria-expanded":N==="months",onClick:()=>w(N==="months"?"days":"months"),children:[(0,K.jsx)("span",{children:A(T)}),(0,K.jsx)(Fn,{size:14})]}),(0,K.jsxs)("button",{type:"button",className:"sl-period","aria-label":"Choose year, "+b,"aria-expanded":Nt,onClick:()=>w(Nt?"days":"years"),children:[b,(0,K.jsx)(Fn,{size:14})]}),(0,K.jsx)("span",{className:"sl-vh","aria-live":"polite",children:Nt?g+"\u2013"+(g+11):Se}),(0,K.jsx)("button",{type:"button",className:"sl-step","aria-label":Nt?"Previous 12 years":"Back a "+ia,disabled:Un(-1),onClick:()=>Ta(-1),children:(0,K.jsx)(fl,{})}),(0,K.jsx)("button",{type:"button",className:"sl-step","aria-label":"Next "+ia,disabled:Un(1),onClick:()=>Ta(1),children:(0,K.jsx)(vn,{})})]}),N!=="days"?(0,K.jsx)("div",{className:"sl-periods",ref:y,role:"group","aria-label":Nt?"Years":"Months",onKeyDown:Y=>{let Ce=getComputedStyle(Y.currentTarget).direction==="rtl"?-1:1,Le={ArrowLeft:-Ce,ArrowRight:Ce,ArrowUp:-3,ArrowDown:3}[Y.key];if(!Le)return;Y.preventDefault();let jt=Array.from(Y.currentTarget.querySelectorAll("button"));jt[jt.indexOf(Y.target)+Le]?.focus()},children:Array.from({length:12},(Y,Ce)=>{let Le=Nt?g+Ce:b,jt=Nt?E:Ce,Et=Ja(Le,jt,1),ft=io(Et).slice(0,7);return(0,K.jsx)("button",{type:"button","aria-pressed":Nt?Le===b:Ce===E,disabled:Nt?Le<ut||Le>Qa:!!(e&&ft<e.slice(0,7)||t&&ft>t.slice(0,7)),"aria-label":Nt?String(Le):A(Et),onClick:()=>{x(sn((Le-b)*12+jt-E)),w(Nt?"months":"days")},children:Nt?Le:X(Et)},Ce)})},N):(0,K.jsxs)("div",{ref:R,className:"sl-month",role:"grid","aria-multiselectable":c||void 0,"aria-label":Se,onKeyDown:oa,onPointerLeave:()=>u?.(null),children:[(0,K.jsx)(We,{at:`${T} ${r}`,one:!c,runs:c,radius:19,reach:38}),(0,K.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(Y,Ce)=>(0,K.jsx)("span",{role:"columnheader","aria-label":P(B+Ce*vl),children:Re(B+Ce*vl)},Ce))}),Array.from({length:6},(Y,Ce)=>(0,K.jsx)("div",{className:"sl-week",role:"row",children:Array.from({length:7},(Le,jt)=>{let Et=B+(Ce*7+jt)*vl,ft=io(Et),ru=o(ft);return(0,K.jsx)("div",{role:"gridcell","aria-selected":ru,"data-end":i?.(ft)||void 0,"data-fuse":ru,children:(0,K.jsx)("button",{type:"button","data-d":ft,"data-out":new Date(Et).getUTCMonth()!==E,tabIndex:ft===v?0:-1,disabled:Et<Ja(1,0,1)||Et>Ja(9999,11,31)||ft<e||ft>t,"aria-current":ft===p?"date":void 0,"aria-label":dt(Et),onPointerEnter:()=>u?.(f(ft)),onClick:()=>s(ft),children:new Date(Et).getUTCDate()})},ft)})},Ce))]},T)]})}function jo({value:e,defaultValue:t="",onValueChange:n,...a}){let[l,o]=me(e,t,n);return(0,K.jsx)($y,{...a,focus:l,mark:l,held:i=>i===l,onPick:o})}function yl({value:e,defaultValue:t={from:"",to:""},onValueChange:n,fold:a,label:l="Dates",...o}){let[i,r]=me(e,t,n),[s,u]=(0,Qe.useState)(!1),c=(0,Qe.useId)(),p=(0,Qe.useRef)(null),[m,f]=(0,Qe.useState)(null),[v,x]=(0,Qe.useState)(null),N=()=>{u(!1),f(null),x(null)},h=m??i.from,g=m?v??m:i.to,[S,y]=h<=g?[h,g]:[g,h],w=S&&y?Math.round((Js(y)-Js(S))/vl)+1:0,R=E=>new Intl.DateTimeFormat(o.locale??"en-GB",{day:"numeric",month:"short",timeZone:"UTC"}).format(Js(E)),k=m?`${R(m)}, now pick the last day`:w?`${R(S)} to ${R(y)}`:a?"Pick two days":"Pick the first day",C=(0,K.jsx)($y,{...o,many:!0,focus:m??i.from,mark:`${S} ${y}`,held:E=>!!S&&E>=S&&E<=y,end:E=>E===S||E===y,onHover:E=>m&&x(E),onPick:E=>{if(m){let[T,B]=E<m?[E,m]:[m,E];f(null),x(null),r({from:T,to:B}),a&&u(!1)}else f(E)}}),b=w>0&&!m&&(0,K.jsxs)("small",{children:[w," ",w===1?"day":"days"]});return a?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("button",{ref:p,type:"button",className:"sl-box sl-picker","data-open":s,"aria-expanded":s,"aria-controls":s?c:void 0,onClick:()=>s?N():u(!0),children:[(0,K.jsxs)("b",{className:"sl-vh",children:[l,": "]}),(0,K.jsx)("span",{"data-empty":!w||void 0,children:k}),b,(0,K.jsx)(nd,{})]}),(0,K.jsx)(ot,{flush:!0,open:s,onClose:N,anchor:p,id:c,focus:!0,role:"dialog",label:l,children:(0,K.jsx)("div",{className:"sl-cal-pop",children:C})})]}):(0,K.jsxs)("div",{className:"sl-range",children:[C,(0,K.jsxs)("p",{role:"status",children:[(0,K.jsx)("span",{children:k}),b]})]})}function Wy({type:e,value:t,defaultValue:n="",onValueChange:a,label:l,children:o,...i}){let[r,s]=me(t,n,a),[u,c]=(0,Qe.useState)(!1),p=(0,Qe.useRef)(null),m=(0,Qe.useId)(),f=()=>c(!1),v=e==="date",x=v?"Calendar":"Choose time";return(0,K.jsxs)("div",{className:"sl-combo sl-temporal","data-open":u,children:[(0,K.jsx)(ye,{...i,type:e,innerRef:p,value:r,"aria-label":l,onChange:N=>s(N.target.value),onKeyDown:N=>{N.altKey&&N.key==="ArrowDown"&&(N.preventDefault(),c(!0))},onClick:N=>N.preventDefault(),after:(0,K.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet",disabled:i.disabled,"aria-label":x,"aria-haspopup":"dialog","aria-controls":u?m:void 0,"aria-expanded":u,onClick:()=>c(!u),children:v?(0,K.jsx)(nd,{}):(0,K.jsx)(Xp,{})})}),(0,K.jsx)(ot,{flush:!0,open:u&&!i.disabled,onClose:f,anchor:p,id:m,focus:!0,role:"dialog",label:l??x,children:o(r,s,f)})]})}function fr({locale:e,weekStart:t,...n}){return(0,K.jsx)(Wy,{...n,type:"date",children:(a,l,o)=>(0,K.jsx)("div",{className:"sl-cal-pop",children:(0,K.jsx)(jo,{locale:e,weekStart:t,min:n.min,max:n.max,value:a,onValueChange:i=>{l(i),o()}})})})}var Jp=e=>String(e).padStart(2,"0");function Zy({label:e,count:t,value:n,disabled:a,onSelect:l}){let o=(0,Qe.useRef)(null);return ce(()=>{let i=o.current,r=()=>{let u=i.querySelector("[aria-checked=true]");u&&i.clientHeight&&(i.scrollTop=u.offsetTop-(i.clientHeight-u.offsetHeight)/2)};r();let s=new ResizeObserver(r);return s.observe(i),()=>s.disconnect()},[n]),(0,K.jsxs)("div",{className:"sl-time-column",children:[(0,K.jsx)("strong",{children:e}),(0,K.jsx)("div",{ref:o,role:"radiogroup","aria-label":e,className:"sl-time-rail",onKeyDown:i=>{let r={ArrowUp:-1,ArrowDown:1,Home:-1,End:1}[i.key];if(!r)return;i.preventDefault();let s=i.key==="Home"?0:i.key==="End"?t-1:n+r;for(;s>=0&&s<t&&a(s);)s+=r;s>=0&&s<t&&(l(s),i.currentTarget.children[s]?.focus({preventScroll:!0}))},children:Array.from({length:t},(i,r)=>(0,K.jsx)("button",{type:"button",role:"radio","aria-checked":r===n,tabIndex:r===n?0:-1,"data-autofocus":r===n||void 0,disabled:a(r),onClick:()=>l(r),children:Jp(r)},r))})]})}function TT({value:e,min:t="00:00",max:n="23:59",set:a,close:l}){let o=p=>t<=n?p>=t&&p<=n:p>=t||p<=n,i=e&&o(e)?e:t,r=Number(i.slice(0,2)),s=Number(i.slice(3,5)),u=(p,m)=>Jp(p)+":"+Jp(m),c=p=>p===Number(t.slice(0,2))?t:u(p,0);return(0,K.jsxs)("div",{className:"sl-clock",onKeyDown:p=>{p.key==="Enter"&&p.target.matches("[role=radio]")&&(p.preventDefault(),l())},children:[(0,K.jsx)(Zy,{label:"Hours",count:24,value:r,disabled:p=>!o(c(p)),onSelect:p=>a(o(u(p,s))?u(p,s):c(p))}),(0,K.jsx)(Zy,{label:"Minutes",count:60,value:s,disabled:p=>!o(u(r,p)),onSelect:p=>a(u(r,p))}),(0,K.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:()=>{i!==e&&a(i),l()},children:["Done \xB7 ",i]})]})}function Yo(e){return(0,K.jsx)(Wy,{...e,type:"time",children:(t,n,a)=>(0,K.jsx)(TT,{value:t,set:n,close:a,min:e.min,max:e.max})})}_();var Wn=U(De(),1);var F=U(Q(),1),ro=({title:e,tone:t="plain",children:n})=>(0,F.jsxs)("div",{className:"sl-alert","data-tone":t,role:t==="warn"?"alert":"note",children:[(0,F.jsx)("span",{className:"sl-signal",children:t==="warn"?(0,F.jsx)(ml,{size:21}):(0,F.jsx)(qp,{size:21})}),(0,F.jsxs)("div",{children:[(0,F.jsx)("strong",{children:e}),n]})]}),Ks=({ratio:e=16/9,...t})=>(0,F.jsx)("div",{...t,style:{aspectRatio:e,overflow:"clip",...t.style}});function Vn({name:e,src:t}){let[n,a]=(0,Wn.useState)(),l=e.trim().split(/\s+/).map(o=>o[0]).slice(0,2).join("");return(0,F.jsx)("span",{className:"sl-avatar",role:"img","aria-label":e,children:t&&n!==t?(0,F.jsx)("img",{src:t,alt:"",onError:()=>a(t)}):(0,F.jsx)("span",{"aria-hidden":!0,children:l})})}var rn=({tone:e="plain",...t})=>(0,F.jsxs)("span",{...t,"data-tone":e,className:ve("sl-badge",t.className),children:[(0,F.jsx)("i",{"aria-hidden":!0}),t.children]}),Jo=({title:e,children:t,...n})=>(0,F.jsxs)("section",{...n,className:ve("sl-card",n.className),children:[e&&(0,F.jsx)("h3",{children:e}),t]}),ba=({title:e,children:t})=>(0,F.jsxs)("div",{className:"sl-empty",children:[(0,F.jsx)("strong",{children:e}),t]}),ea=({before:e,title:t,hint:n,after:a})=>(0,F.jsxs)("div",{className:"sl-item",children:[e,(0,F.jsxs)("div",{children:[t,n&&(0,F.jsx)("small",{children:n})]}),a]}),mr=e=>(0,F.jsx)("kbd",{...e,className:ve("sl-kbd",e.className)}),Is=({orientation:e="horizontal"})=>e==="horizontal"?(0,F.jsx)("hr",{className:"sl-sep"}):(0,F.jsx)("div",{role:"separator","aria-orientation":"vertical",className:"sl-sep"}),Ko=({width:e="100%",height:t})=>(0,F.jsx)("span",{className:"sl-skel","aria-hidden":!0,style:{width:e,height:t}}),Qs=({label:e="Loading"})=>(0,F.jsxs)("span",{className:"sl-spin",role:"status","aria-label":e,children:[(0,F.jsx)("i",{}),(0,F.jsx)("i",{}),(0,F.jsx)("i",{})]}),Fs=({label:e,...t})=>(0,F.jsx)("div",{...t,tabIndex:0,role:"group","aria-label":e,className:ve("sl-scroll",t.className)}),pr=e=>(0,F.jsx)("div",{...e,className:ve("sl-prose",e.className)}),eS=(0,Wn.createContext)("ltr"),NT=()=>(0,Wn.use)(eS),Zs=({dir:e,children:t})=>(0,F.jsx)(eS,{value:e,children:(0,F.jsx)("div",{dir:e,children:t})});function nt({code:e,title:t}){let[n,a]=(0,Wn.useState)("");return(0,Wn.useEffect)(()=>{if(!n)return;let l=setTimeout(()=>a(""),2e3);return()=>clearTimeout(l)},[n]),(0,F.jsxs)("div",{className:"sl-code",children:[(0,F.jsxs)("header",{children:[(0,F.jsx)("span",{children:t}),(0,F.jsxs)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":n||"Copy",onClick:()=>{Promise.resolve().then(()=>navigator.clipboard.writeText(e)).then(()=>a("Copied"),()=>a("Select it to copy"))},children:[n==="Copied"?(0,F.jsx)(qt,{size:16,className:"sl-draw"}):(0,F.jsx)(Es,{size:16}),(0,F.jsx)("span",{className:"sl-vh",role:"status",children:n})]})]}),(0,F.jsx)("pre",{tabIndex:0,"aria-label":t??"Code",children:e})]})}function ET({share:e}){let t=(0,Wn.useRef)(null),n=gn(0,a=>{t.current&&(t.current.style.clipPath=`inset(${100-Math.max(a,0)}% 0 0 0 round 7px)`)},260,26);return ce(()=>n.to(e*100),[e,n]),(0,F.jsx)("i",{ref:t})}function Io({title:e,data:t,format:n=String,height:a=140}){let[l,o]=(0,Wn.useState)(null),i=t.reduce((u,c)=>Math.max(u,c.value),0),r=l===null?null:t[l],s=t.length<=7?t:t.filter((u,c)=>c===0||c===t.length-1);return(0,F.jsxs)("figure",{className:"sl-chart",style:{"--ht":`${a}px`},children:[(0,F.jsxs)("figcaption",{children:[(0,F.jsx)("strong",{children:e}),(0,F.jsx)("span",{"aria-live":"polite",children:r?`${r.label}: ${n(r.value)}`:t.length?`Highest: ${n(i)}`:"No data"})]}),(0,F.jsx)("div",{"data-hot":!!r||void 0,onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||o(null)},onPointerLeave:u=>{let c=Array.from(u.currentTarget.children).indexOf(document.activeElement);o(c<0?null:c)},onKeyDown:u=>{let c={ArrowRight:1,ArrowLeft:-1}[u.key];if(c){u.preventDefault();let p=Array.from(u.currentTarget.children).indexOf(u.target),m=getComputedStyle(u.currentTarget).direction==="rtl"?-c:c;u.currentTarget.children[p+m]?.focus({preventScroll:!0})}},children:t.map((u,c)=>(0,F.jsx)("button",{type:"button",tabIndex:c===(r?l:0)?0:-1,"data-at":c===l||void 0,"aria-label":`${u.label}: ${n(u.value)}`,onPointerMove:p=>{p.pointerType!=="touch"&&(p.movementX||p.movementY)&&o(c)},onFocus:()=>o(c),onClick:()=>o(c),children:(0,F.jsx)(ET,{share:i?Math.max(0,u.value)/i:0})},c))}),(0,F.jsx)("footer",{"aria-hidden":!0,"data-ends":s!==t||void 0,children:s.map((u,c)=>(0,F.jsx)("span",{children:u.label},c))})]})}_();var va=U(De(),1);var ne=U(Q(),1),hr=({children:e})=>(0,ne.jsx)("div",{className:"sl-bubble",children:e}),Ka=({from:e,side:t="start",time:n,children:a})=>(0,ne.jsxs)("article",{className:"sl-msg","data-side":t,"aria-label":`${e}${n?`, ${n}`:""}`,children:[(0,ne.jsx)(Vn,{name:e}),(0,ne.jsxs)("div",{children:[(0,ne.jsx)(hr,{children:a}),n&&(0,ne.jsx)("small",{children:n})]})]}),$s=({children:e})=>(0,ne.jsx)("div",{className:"sl-marker",children:e});function gr({name:e,size:t,progress:n,onRemove:a}){n!==void 0&&(n=Math.max(0,Math.min(n,100)));let l=n!==void 0&&n<100;return(0,ne.jsxs)("div",{className:"sl-attach",children:[(0,ne.jsx)("b",{"aria-hidden":!0,children:(0,ne.jsx)(Ns,{})}),(0,ne.jsxs)("span",{title:e,children:[(0,ne.jsx)("span",{children:e}),(0,ne.jsx)("small",{children:l?`Uploading, ${n}%`:t})]}),a&&(0,ne.jsx)("button",{type:"button",className:"sl-btn sl-icon","data-tone":"quiet","aria-label":`Remove ${e}`,onClick:a,children:(0,ne.jsx)(on,{size:16})}),l&&(0,ne.jsx)("i",{style:{transform:`scaleX(${n/100})`,width:"100%"}})]})}function Ws({label:e,count:t,children:n}){let a=(0,va.useRef)(null),l=(0,va.useRef)(!0),o=(0,va.useRef)(t),[i,r]=(0,va.useState)(0),s=()=>{let u=a.current;u.scrollTop=u.scrollHeight,l.current=!0,o.current=t,r(0)};return(0,va.useEffect)(()=>{l.current?s():r(Math.max(0,t-o.current))},[t]),(0,ne.jsxs)("div",{className:"sl-chat",children:[(0,ne.jsx)("div",{ref:a,role:"log","aria-label":e,tabIndex:0,onScroll:u=>{let c=u.currentTarget;l.current=c.scrollHeight-c.scrollTop-c.clientHeight<40,l.current&&(o.current=t,r(0))},children:n}),i>0&&(0,ne.jsxs)("button",{type:"button",className:"sl-btn","data-tone":"act",onClick:s,children:[(0,ne.jsx)(_p,{size:16}),i," new"]})]})}function Qo({questions:e,value:t,defaultValue:n={},onValueChange:a,onDone:l}){let[o,i]=me(t,n,a),[r,s]=(0,va.useState)(0),[u,c]=(0,va.useState)(),p=e[r],m=p&&(u??o[p.id]??p.options.find(v=>!v.disabled)?.value),f=v=>{c(void 0),s(v)};return(0,ne.jsx)("div",{className:"sl-quest",children:e.map((v,x)=>x===r?(0,ne.jsxs)("section",{"aria-label":`Question ${x+1} of ${e.length}`,children:[(0,ne.jsx)("strong",{children:v.ask}),(0,ne.jsx)($n,{fill:!0,label:v.ask,options:v.options,value:m,onValueChange:c}),(0,ne.jsx)("div",{children:(0,ne.jsx)("button",{type:"button",className:"sl-btn","data-tone":"act",disabled:!p?.options.some(N=>!N.disabled&&N.value===m),onClick:()=>{let N={...o,[v.id]:m};i(N);let h=e.findIndex(g=>!(g.id in N));f(h<0?e.length:h),h<0&&l?.(N)},children:x===e.length-1?"Finish":"Next"})})]},v.id):o[v.id]!==void 0?(0,ne.jsxs)("button",{type:"button","aria-label":`${v.ask} ${v.options.find(N=>N.value===o[v.id])?.label}. Change`,onClick:()=>f(x),children:[(0,ne.jsx)("span",{children:v.ask}),(0,ne.jsx)("b",{children:v.options.find(N=>N.value===o[v.id])?.label}),(0,ne.jsx)(vn,{size:16})]},v.id):null)})}function Sl({label:e,steps:t,total:n,format:a=l=>l>=1e3?`${(l/1e3).toFixed(1)} s`:`${l} ms`}){let l=Math.max(1,n??t.reduce((o,i)=>Math.max(o,i.start+i.ms),0));return(0,ne.jsx)("ol",{className:"sl-trace","aria-label":e,children:t.map(o=>(0,ne.jsx)(wT,{s:o,end:l,format:a},o.id))})}function wT({s:e,end:t,format:n}){let[a,l]=(0,va.useState)(!1),o={className:"sl-trace-row","data-tone":e.tone,style:{"--w":`${Math.max(e.ms/t*100,1)}%`,"--l":`${e.start/t*100}%`}},i=!!(e.steps||e.detail),r=(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsxs)("span",{children:[i&&(0,ne.jsx)(vn,{size:14,className:"sl-turn"}),e.label,e.tone==="warn"&&" (failed)"]}),(0,ne.jsx)("i",{"aria-hidden":!0}),(0,ne.jsx)("span",{children:n(e.ms)})]});return(0,ne.jsxs)("li",{children:[i?(0,ne.jsx)("button",{type:"button",...o,"aria-expanded":a,onClick:()=>l(!a),children:r}):(0,ne.jsx)("div",{...o,children:r}),i&&(0,ne.jsxs)(yn,{open:a,children:[e.detail,e.steps&&(0,ne.jsx)(Sl,{label:e.label,steps:e.steps,total:t,format:n})]})]})}_();var ta=U(De(),1);var Fe=U(Q(),1),eu=[],tS=[],Kp=new Set,nS=e=>{eu=e,Kp.forEach(t=>t())},MT=0;function ud(e,t={}){nS([{id:++MT,text:e,at:Date.now(),...t},...eu].slice(0,100))}var RT=ud;function aS(e){return Kp.add(e),()=>{Kp.delete(e)}}function Ip(e){e.undo?.(),nS(eu.map(t=>t.id===e.id?{...t,undo:void 0,text:e.text+" Undone."}:t))}function AT({idle:e="Nothing new."}){let t=(0,ta.useSyncExternalStore)(aS,()=>eu,()=>tS),[n,a]=(0,ta.useState)(!1),l=(0,ta.useId)(),o=t[0];return(0,Fe.jsxs)("section",{className:!o&&e===null?"sl-vh":"sl-ledger","aria-label":"Activity",children:[(0,Fe.jsxs)("div",{children:[o&&(o.tone?(0,Fe.jsx)(ml,{size:16}):(0,Fe.jsx)(qt,{size:16,className:"sl-draw"},o.id)),(0,Fe.jsx)("p",{role:"status","data-tone":o?.tone,children:(0,Fe.jsx)("span",{className:o&&"sl-swap",children:o?.text??e},o?.id)}),o?.undo&&(0,Fe.jsx)("button",{type:"button",onClick:()=>Ip(o),children:"Undo"}),t.length>1&&(0,Fe.jsx)("button",{type:"button","aria-expanded":n,"aria-controls":l,onClick:()=>a(!n),children:n?"Fold":`${t.length-1} earlier`})]}),(0,Fe.jsx)(yn,{open:n&&t.length>1,id:l,children:(0,Fe.jsx)("ol",{children:t.slice(1).map(i=>(0,Fe.jsxs)("li",{children:[(0,Fe.jsx)("time",{children:new Date(i.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}),(0,Fe.jsx)("span",{"data-tone":i.tone,children:i.text}),i.undo&&(0,Fe.jsx)("button",{type:"button",onClick:()=>Ip(i),children:"Undo"})]},i.id))})})]})}function Qp({position:e="bottom-right",duration:t=4500}={}){let n=(0,ta.useSyncExternalStore)(aS,()=>eu,()=>tS),[a]=(0,ta.useState)(()=>Date.now()),[l,o]=(0,ta.useState)(a),[i,r]=(0,ta.useState)([]),s=n.filter(c=>c.at>=a&&c.at+t>l&&!i.includes(c.id)).slice(0,3),u=s.at(-1)?.at;return(0,ta.useEffect)(()=>{if(u===void 0)return;let c=setTimeout(()=>o(Math.max(Date.now(),u+t)),Math.max(0,u+t-Date.now()));return()=>clearTimeout(c)},[u,t]),s.length?(0,Fe.jsx)("aside",{className:"sl-toaster","data-position":e,"aria-label":"Notifications","aria-live":"polite",children:s.map(c=>{let p=()=>r(m=>[c.id,...m.slice(0,99)]);return(0,Fe.jsxs)("div",{className:"sl-toast","data-tone":c.tone,children:[c.tone?(0,Fe.jsx)(ml,{}):(0,Fe.jsx)(qt,{className:"sl-draw"}),(0,Fe.jsx)("span",{children:c.text}),c.undo&&(0,Fe.jsx)("button",{type:"button",onClick:()=>{p(),Ip(c)},children:"Undo"}),(0,Fe.jsx)("button",{type:"button","aria-label":"Dismiss",onClick:p,children:(0,Fe.jsx)(on,{size:16})})]},c.id)})}):null}_();var Ee=U(De(),1);var ie=U(Q(),1),lS=(0,Ee.createContext)(null);function Cl({children:e,submit:t,onSubmit:n,ready:a="Everything is in place",label:l,columns:o=2}){let[i,r]=(0,Ee.useState)([]),[s,u]=(0,Ee.useState)(!1),c=(0,Ee.useRef)(null);ce(()=>{let C=null;for(let b of c.current?.querySelectorAll("[data-grid]")??[]){C=null;for(let E of[...b.children].filter(T=>T.classList.contains("sl-cell")))E.removeAttribute("data-alone"),E.hasAttribute("data-wide")?(C?.setAttribute("data-alone",""),C=null):C=C?null:E;C?.setAttribute("data-alone","")}});let p=(0,Ee.useRef)(null),m=(0,Ee.useCallback)(C=>r(b=>{let E=b.findIndex(B=>B.id===C.id);if(E<0)return[...b,C];let T=[...b];return T[E]=C,T}),[]),f=(0,Ee.useCallback)(C=>r(b=>b.filter(E=>E.id!==C)),[]),v=(0,Ee.useRef)(!1),x=(0,Ee.useRef)(new Set);(0,Ee.useEffect)(()=>{let C=()=>{v.current=!0},b=()=>{v.current=!1;for(let E of x.current)setTimeout(E);x.current.clear()};return addEventListener("pointerdown",C,!0),addEventListener("pointerup",b,!0),addEventListener("pointercancel",b,!0),()=>{removeEventListener("pointerdown",C,!0),removeEventListener("pointerup",b,!0),removeEventListener("pointercancel",b,!0)}},[]);let N=(0,Ee.useCallback)(C=>{v.current?x.current.add(C):C()},[]),h=(0,Ee.useMemo)(()=>({put:m,drop:f,tried:s,calm:N}),[m,f,s,N]),g=i.filter(C=>C.needed).sort((C,b)=>C.el&&b.el&&C.el.compareDocumentPosition(b.el)&2?1:-1),S=g.filter(C=>!C.done),y=!S.length,w=C=>{C.el?.scrollIntoView({block:"nearest",behavior:Bn()?"instant":"smooth"}),C.el?.querySelector("input:not([type=hidden]), select, textarea, button, [tabindex='0']")?.focus({preventScroll:!0})},R=C=>{C.preventDefault(),p.current?.click()},k=i.map(C=>C.id+C.done+C.bad).join();return(0,ie.jsx)(lS,{value:h,children:(0,ie.jsx)(oS,{value:k,children:(0,ie.jsxs)("form",{ref:c,className:"sl-form","data-columns":o,noValidate:!0,"aria-label":l,onSubmit:R,children:[(0,ie.jsx)(iS,{stamp:k,children:e}),(0,ie.jsxs)("div",{className:"sl-form-end","data-whole":y,children:[(0,ie.jsx)("div",{className:"sl-steps","aria-hidden":!0,"data-whole":y,children:g.map(C=>(0,ie.jsx)("i",{"data-on":C.done},C.id))}),(0,ie.jsxs)("div",{role:"status",children:[y?(0,ie.jsx)("strong",{className:"sl-swap",children:a},"ok"):(0,ie.jsxs)("span",{children:[S.length," left: "]},"no"),!y&&S.slice(0,3).map(C=>(0,ie.jsx)("button",{type:"button",className:"sl-term",onClick:()=>w(C),children:C.label},C.id)),S.length>3&&(0,ie.jsxs)("span",{children:["and ",S.length-3," more"]})]}),(0,ie.jsx)(te,{tone:"act",onClick:C=>{y||(C.preventDefault(),u(!0),w(S[0]))},onRun:async()=>{let C=await n();return u(!1),C},children:(0,ie.jsx)("span",{ref:C=>{p.current=C?.closest("button")??null},children:t})})]})]})})})}var oS=(0,Ee.createContext)(""),iS=({stamp:e,children:t})=>(0,ie.jsxs)("div",{className:"sl-form-grid","data-grid":!0,children:[(0,ie.jsx)(We,{at:e,radius:20,reach:40,trace:"none"}),t]});function tu({title:e,hint:t,children:n}){let a=(0,Ee.use)(oS),l=(0,Ee.useId)();return(0,ie.jsxs)("section",{className:"sl-form-part","aria-labelledby":l,children:[(0,ie.jsxs)("header",{children:[(0,ie.jsx)("h3",{id:l,children:e}),t&&(0,ie.jsx)("p",{children:t})]}),(0,ie.jsx)(iS,{stamp:a,children:n})]})}function gt({name:e,label:t,hint:n,value:a,check:l,optional:o,wide:i,group:r,children:s}){let u=(0,Ee.use)(lS);if(!u)throw new Error("Slat: put <FormField> inside a <Form>.");let c=(0,Ee.useRef)(null),[p,m]=(0,Ee.useState)(!1),f=a==null||typeof a=="string"&&!a.trim()||Array.isArray(a)&&!a.length,v=f?o?void 0:"Still needed":l?.(a),x=!f&&!v,{put:N,drop:h,tried:g}=u,S=v&&(g||p&&!f)?v:void 0,y=!!S;ce(()=>{N({id:e,label:t,done:x||!!o&&f,bad:y,needed:!o||!f,el:c.current})},[e,t,x,y,o,f,N]),ce(()=>()=>h(e),[e,h]);let w=n;return(0,ie.jsx)("div",{ref:c,className:ve("sl-cell",S&&"sl-cell-bad"),"data-wide":i||void 0,"data-fuse":x&&!S,"data-done":x||void 0,onBlur:R=>{R.currentTarget.contains(R.relatedTarget)||u.calm(()=>m(!0))},children:r?(0,ie.jsxs)("div",{className:"sl-field",children:[(0,ie.jsxs)("span",{className:"sl-label","aria-hidden":!0,children:[t,o&&(0,ie.jsx)("i",{children:"Optional"})]}),s,(S||w)&&(0,ie.jsx)("div",{role:S?"alert":void 0,className:S?"sl-err":"sl-hint",children:S||w},S?1:0)]}):(0,ie.jsx)(Ot,{label:o?(0,ie.jsxs)(ie.Fragment,{children:[t,(0,ie.jsx)("i",{children:"Optional"})]}):t,hint:w,error:S,children:s})})}function Fp({items:e,onItemsChange:t,blank:n,children:a,add:l="Add another",name:o,min:i=0}){let r=(0,Ee.useRef)([]),s=(0,Ee.useRef)(0),u=(0,Ee.useRef)(null);for(;r.current.length<e.length;)r.current.push(s.current++);return(0,ie.jsxs)("div",{ref:u,className:"sl-repeat",children:[e.map((c,p)=>(0,ie.jsx)(kT,{children:(0,ie.jsxs)("div",{className:"sl-repeat-row",role:"group","aria-label":`${o} ${p+1}`,children:[(0,ie.jsx)("div",{children:a(c,m=>t(e.map((f,v)=>v===p?m:f)),p)}),(0,ie.jsx)(te,{className:"sl-icon",tone:"quiet","aria-label":`Remove ${o.toLowerCase()} ${p+1}`,disabled:e.length<=i,icon:(0,ie.jsx)(on,{size:15}),onClick:()=>{r.current.splice(p,1),t(e.filter((m,f)=>f!==p)),u.current?.querySelector(".sl-repeat-add")?.focus()}})]})},r.current[p])),(0,ie.jsx)(te,{className:"sl-repeat-add",tone:"quiet",icon:(0,ie.jsx)(Uo,{size:16}),onClick:()=>{t([...e,n()]),setTimeout(()=>{let c=u.current?.querySelectorAll(".sl-repeat-row");c?.[c.length-1]?.querySelector("input")?.focus({preventScroll:!0})},50)},children:l})]})}function kT({children:e}){let[t,n]=(0,Ee.useState)(!1);return(0,Ee.useEffect)(()=>n(!0),[]),(0,ie.jsx)(yn,{open:t,children:e})}_();var na=U(De(),1);var rt=U(Q(),1);function Fo({children:e,label:t}){let n=!1,a=0,l=[],o=[];return na.Children.forEach(e,i=>{if(typeof i=="string")for(let r of i.split(/\s+/).filter(Boolean))o.push(n?"1":"0"),l.push((0,rt.jsx)("span",{"data-fuse":n,children:r},a++));else if((0,na.isValidElement)(i)){let r=i.props.value;n=Array.isArray(r)?r.length>0:r!==void 0&&r!=="",o.push(n?`1${r}`:"0"),l.push((0,rt.jsx)("span",{"data-fuse":n,className:"sl-blank-slot",children:i},a++))}}),(0,rt.jsxs)("div",{className:"sl-sentence",role:"group","aria-label":t,children:[(0,rt.jsx)(We,{at:o.join(),radius:20,reach:46,trace:"none"}),l]})}function Ia({label:e,placeholder:t,value:n,onValueChange:a,options:l,children:o,say:i}){let[r,s]=(0,na.useState)(!1),u=(0,na.useRef)(null),c=(0,na.useId)(),p=Array.isArray(n),m=N=>p?n.includes(N):n===N,f=p?n.length>0:!!n,v=(0,na.useMemo)(()=>{if(!f)return t;if(i)return i(n);let N=(p?n:[n]).map(h=>l?.find(g=>g.value===h)?.label??h);return N.length>1?`${N.slice(0,-1).join(", ")} and ${N.at(-1)}`:N[0]},[n,f,p,l,t,i]),x=(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)("span",{children:v}),(0,rt.jsx)(Fn,{size:18,className:"sl-flip"})]});return(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)("button",{ref:u,type:"button",className:"sl-blank","data-full":f,"aria-haspopup":l?"listbox":"dialog","aria-expanded":r,"aria-controls":r?c:void 0,"aria-label":`${e}: ${f?"":"not chosen, "}${typeof v=="string"?v:""}`,onClick:()=>s(!r),children:x}),(0,rt.jsx)(ot,{open:r,onClose:()=>s(!1),anchor:u,copy:(0,rt.jsx)("span",{className:"sl-blank",children:x}),id:c,role:l?"listbox":"dialog",label:e,focus:!0,className:"sl-blank-panel",children:l?(0,rt.jsx)("div",{className:"sl-menu","aria-multiselectable":p||void 0,onKeyDown:N=>qa(N,"[role=option]"),children:l.map(N=>(0,rt.jsxs)("button",{type:"button",role:"option","aria-selected":m(N.value),className:"sl-item-btn",onClick:()=>{p?a(m(N.value)?n.filter(h=>h!==N.value):[...n,N.value]):(a(N.value),s(!1),u.current?.focus({preventScroll:!0}))},children:[(0,rt.jsx)("span",{children:N.label}),N.hint&&(0,rt.jsx)("small",{children:N.hint}),(0,rt.jsx)("i",{children:m(N.value)&&(0,rt.jsx)(qt,{size:16})})]},N.value))}):o})]})}_();var rS=U(De(),1);var aa=U(Q(),1);function _n({padding:e="md",radius:t="md",raised:n,className:a,...l}){return(0,aa.jsx)("div",{...l,className:ve("sl-surface",a),"data-padding":e,"data-radius":t,"data-raised":n})}function _e({gap:e="sm",className:t,...n}){return(0,aa.jsx)("div",{...n,"data-gap":e,className:ve("sl-stack",t)})}function bt({gap:e="sm",className:t,...n}){return(0,aa.jsx)("div",{...n,"data-gap":e,className:ve("sl-inline",t)})}function Zp({className:e,...t}){return(0,aa.jsx)("button",{type:"button",...t,className:ve("sl-pressable",e)})}function $p({className:e,...t}){return(0,aa.jsx)("span",{...t,className:ve("sl-vh",e)})}var br=yn;function nu(e){let t=(0,rS.useId)(),n=e.selection==="multiple",[a,l]=me(e.value,e.defaultValue??(n?[]:void 0),i=>{e.selection==="multiple"?Array.isArray(i)&&e.onValueChange?.(i):typeof i=="string"&&e.onValueChange?.(i)}),o=a===void 0?[]:Array.isArray(a)?a:[a];return(0,aa.jsxs)("fieldset",{className:ve("sl-collection",e.className),disabled:e.disabled,"aria-label":e.label,children:[e.connected&&(0,aa.jsx)(We,{one:!n,at:JSON.stringify([a,e.options.map(i=>i.value)])}),e.options.map(({value:i,label:r,disabled:s})=>(0,aa.jsxs)("label",{"data-fuse":o.includes(i),children:[(0,aa.jsx)("input",{className:"sl-vh",type:n?"checkbox":"radio",name:e.name??t,value:i,disabled:s,checked:o.includes(i),onChange:u=>l(n?u.target.checked?[...o,i]:o.filter(c=>c!==i):i)}),r]},i))]})}function vr(e){return(0,aa.jsx)(nu,{...e,connected:!0})}_();var Dt=U(De(),1);_();var Zt={Select:{module:"choice",description:"One of a few, all in view. Slide across it.",category:"Choose",keywords:"segmented control choose one of three options single choice switch between visible choices",primitives:["Fuse"],usage:"Use two to six short, visible choices. Switch to Picker when labels take too much space."},Picker:{module:"choice",description:"The classic select. The list stays joined to its field.",category:"Choose",keywords:"dropdown list choose one option collapsed select",primitives:["Joined"],usage:"Keep a single selection compact. Use Combobox when people need to filter the list."},"Multi Select":{module:"choice",description:"Any of a few. Press and sweep for several.",category:"Choose",keywords:"choose several options checkbox pills",primitives:["Fuse"],usage:"Show a few independent choices together. Use Multi Combobox for long lists."},Combobox:{module:"choice",description:"Type to narrow 10,000 names.",category:"Choose",keywords:"autocomplete typeahead search thousands of customers searchable dropdown",primitives:["Joined"],usage:"Let someone find one item by typing a name or identifier."},"Multi Combobox":{module:"choice",description:"Pick many from thousands, kept as tags.",category:"Choose",keywords:"autocomplete multiselect tags chips search many customers",primitives:["Joined","useGlide"],usage:"Use a searchable list when people need to collect several items and review their tags."},Checkbox:{module:"choice",description:"The tick draws itself. Mixed state too.",category:"Choose",keywords:"tick consent agree mixed boolean",primitives:[],usage:"Ask for consent or include an optional extra before submission."},"Radio Group":{module:"choice",description:"One of several, with explanations.",category:"Choose",keywords:"choose one of three options radio buttons single choice with explanations",primitives:["Fuse"],usage:"Show mutually exclusive choices with a hint explaining each trade-off."},Switch:{module:"choice",description:"The thumb slides over and draws a tick.",category:"Choose",keywords:"toggle setting enable disable boolean",primitives:[],usage:"Apply a binary setting immediately, such as enabling notifications."},Toggle:{module:"action",description:"A button that stays down.",category:"Choose",keywords:"",primitives:[],usage:"Keep one tool active until it is pressed again."},"Toggle Group":{module:"choice",description:"Several can be on.",category:"Choose",keywords:"segmented buttons multiple",primitives:["Fuse"],usage:"Group independent toolbar states, such as bold and italic."},"Native Select":{module:"choice",description:"The system picker in a matching field.",category:"Choose",keywords:"dropdown system options",primitives:[],usage:"Use the platform picker when familiar mobile behavior matters more than custom rows."},Form:{module:"form",description:"Answers take color and join. Mistakes stand apart.",category:"Fill in",keywords:"validation submit errors",primitives:["Fuse","Reveal"],usage:"Guide people through several validated answers with a shared submit action."},Sentence:{module:"sentence",description:"A form you read. Color runs through the words as you answer.",category:"Fill in",keywords:"collect information conversationally inline natural language form",primitives:["Fuse","Joined"],usage:"Collect a few values in the context of a readable request."},Field:{module:"text",description:"Name, field and note, wired up for screen readers.",category:"Fill in",keywords:"validation label hint error",primitives:[],usage:"Wrap a control to associate its label, help and validation message."},Input:{module:"text",description:"Clears itself and shows a hidden password.",category:"Fill in",keywords:"textbox password email",primitives:[],usage:"Collect a single line of text, email or password."},"Input Group":{module:"text",description:"An icon, unit or button inside the field.",category:"Fill in",keywords:"",primitives:[],usage:"Show a fixed unit or an adjacent action within a text control."},Textarea:{module:"text",description:"Grows with the text.",category:"Fill in",keywords:"multiline comment",primitives:[],usage:"Collect notes that may wrap onto several lines."},"Input OTP":{module:"text",description:"One-time codes, one real field.",category:"Fill in",keywords:"verification pin one time password code",primitives:[],usage:"Collect a short verification code while preserving paste and autofill."},Label:{module:"text",description:"A name for a control.",category:"Fill in",keywords:"",primitives:[],usage:"Associate standalone label text with an input by matching htmlFor and id."},Slider:{module:"number",description:"The value rises out of the thumb while you drag.",category:"Fill in",keywords:"range number drag",primitives:[],usage:"Adjust a bounded quantity visually. Enable typed input when precision matters."},Tape:{module:"number",description:"A dial you flick, for long ranges on touch screens.",category:"Fill in",keywords:"select a large number on mobile wheel dial",primitives:[],usage:"Navigate a wide numeric range with touch gestures."},"Date Picker":{module:"date",description:"Type a date, or open the calendar.",category:"Fill in",keywords:"calendar date input",primitives:["Fuse","Joined"],usage:"Offer typed date entry alongside a calendar."},"Time Input":{module:"date",description:"Type a time or choose hours and minutes.",category:"Fill in",keywords:"clock hours minutes",primitives:["Joined"],usage:"Capture a local time with optional business-hour limits."},"Date Range":{module:"date",description:"Two presses, and the days join.",category:"Fill in",keywords:"period interval days",primitives:["Fuse","Joined"],usage:"Choose two endpoints for a trip, project or reporting period."},Calendar:{module:"date",description:"Jump by month or year, then choose a day.",category:"Fill in",keywords:"",primitives:["Fuse"],usage:"Keep dates visible while planning around nearby days."},Button:{module:"action",description:"Runs async work and says how it went.",category:"Act",keywords:"",primitives:["useMorph"],usage:"Run a direct action and report progress or failure on the trigger."},"Button Group":{module:"action",description:"Related buttons, joined.",category:"Act",keywords:"",primitives:[],usage:"Place closely related actions together without implying persistent selection."},"Dropdown Menu":{module:"action",description:"A menu that grows out of its button.",category:"Act",keywords:"actions menu dropdown",primitives:["Joined"],usage:"Hide secondary actions behind a single named trigger."},Menubar:{module:"action",description:"A row of menus.",category:"Act",keywords:"",primitives:["Joined"],usage:"Organize several groups of desktop commands in a horizontal bar."},"Context Menu":{module:"action",description:"Right-click: the menu grows from that point.",category:"Act",keywords:"",primitives:[],usage:"Offer shortcuts on an object alongside a visible alternative."},"Alert Dialog":{module:"action",description:"Confirm a decision with a safe default and optional undo.",category:"Act",keywords:"confirm a dangerous action remove delete warning modal",primitives:["useMorph"],usage:"Ask before a destructive action and provide undo when possible."},Command:{module:"choice",description:"Filter actions, move with the arrow keys and run with Enter.",category:"Act",keywords:"command palette quick search shortcuts",primitives:[],usage:"Search available actions or destinations from one keyboard-friendly list."},Popover:{module:"fold",description:"More about something, joined to its words.",category:"Open",keywords:"edit without leaving the page contextual popup",primitives:["Joined"],usage:"Show a short contextual explanation or small editor next to its trigger."},Tooltip:{module:"fold",description:"A short note on hover, focus or touch.",category:"Open",keywords:"hint help hover",primitives:["Joined"],usage:"Explain a compact control without hiding essential instructions."},"Hover Card":{module:"fold",description:"A card about a person or thing. Press to open.",category:"Open",keywords:"",primitives:["Joined"],usage:"Reveal a short profile or preview without navigating away."},Accordion:{module:"fold",description:"Sections that open in place.",category:"Open",keywords:"faq expand collapse sections",primitives:["Reveal"],usage:"Group several expandable answers under scannable headings."},Collapsible:{module:"fold",description:"One section that opens in place.",category:"Open",keywords:"",primitives:["Reveal"],usage:"Keep optional details out of the initial reading path."},Dialog:{module:"stage",description:"Focus on a task. Drag the header to return.",category:"Open",keywords:"modal popup window task overlay",primitives:[],usage:"Pause the current task for a focused review. Place it inside Stage."},Sheet:{module:"stage",description:"Shares the room, so both sides stay usable.",category:"Open",keywords:"edit without leaving the page side panel inspector",primitives:[],usage:"Keep supporting information beside the main task in a Stage."},Drawer:{module:"stage",description:"Shares the room from below.",category:"Open",keywords:"bottom sheet mobile overlay",primitives:[],usage:"Open a secondary task from the bottom of a Stage."},Tabs:{module:"panels",description:"The open tab and its panel are one shape.",category:"Move around",keywords:"switch sections navigation",primitives:[],usage:"Switch between peer panels without leaving the current context."},"Navigation Menu":{module:"panels",description:"Links for a site, with groups.",category:"Move around",keywords:"",primitives:["Fuse","Joined"],usage:"Group destinations in a site header."},Breadcrumb:{module:"panels",description:"Where you are and the way back.",category:"Move around",keywords:"path hierarchy",primitives:[],usage:"Show the path from a nested page back to its parents."},Pagination:{module:"panels",description:"The current page says how many there are.",category:"Move around",keywords:"",primitives:[],usage:"Split a large result set into individually addressable pages."},Sidebar:{module:"stage",description:"Folds to icons.",category:"Move around",keywords:"navigation rail",primitives:["Fuse"],usage:"Keep application destinations available beside the current workspace."},Carousel:{module:"panels",description:"Native scrolling with Previous and Next.",category:"Move around",keywords:"slides gallery",primitives:[],usage:"Browse a horizontal sequence of related cards."},Resizable:{module:"stage",description:"Drag the bar, or use arrow keys.",category:"Move around",keywords:"split panes divider",primitives:[],usage:"Let people divide the available space between two working panes."},"Scroll Area":{module:"show",description:"Native scrolling, thin bar.",category:"Move around",keywords:"overflow scrollbars",primitives:[],usage:"Constrain long content while retaining native scrolling."},"Data Table":{module:"table",description:"Rows open in place. Neighbors join when picked.",category:"See data",keywords:"grid sortable virtualized rows bulk selection",primitives:[],usage:"Use virtual rows for large datasets, selection or expandable details."},Table:{module:"table",description:"For small, plain tables.",category:"See data",keywords:"",primitives:[],usage:"Use semantic headers and cells for a small static dataset."},Chart:{module:"show",description:"The caption reads the bar you point at.",category:"See data",keywords:"bar graph visualization",primitives:[],usage:"Compare a short sequence of measurements with readable labels."},Trace:{module:"chat",description:"What ran, when and for how long.",category:"See data",keywords:"ai tool calls timeline",primitives:["Reveal"],usage:"Explain the duration and order of steps in a job or tool call."},Progress:{module:"number",description:"How far, or just that it is moving.",category:"See data",keywords:"loading percentage status",primitives:[],usage:"Show completion when a task has a measurable total. Omit value for an unknown duration."},"Message Scroller":{module:"chat",description:"Stays at the newest unless you scroll up.",category:"Talk",keywords:"chat thread history",primitives:[],usage:"Follow new messages while preserving the position of someone reading older ones."},Message:{module:"chat",description:"Who, what and when.",category:"Talk",keywords:"",primitives:[],usage:"Show an attributed contribution with its time and sender."},Bubble:{module:"chat",description:"One message body.",category:"Talk",keywords:"",primitives:[],usage:"Group a short passage within a conversation."},Marker:{module:"chat",description:"A quiet line in a conversation.",category:"Talk",keywords:"",primitives:[],usage:"Separate dates, participants or other changes in a transcript."},Attachment:{module:"chat",description:"A file, its progress, and Remove.",category:"Talk",keywords:"",primitives:[],usage:"Show the name and progress of an uploaded file."},Questionnaire:{module:"chat",description:"Answers fold into lines you can change.",category:"Talk",keywords:"collect information conversationally wizard survey chat",primitives:[],usage:"Collect answers one question at a time and let people revisit earlier choices."},Toast:{module:"report",description:"A temporary message in one of six screen positions.",category:"Talk",keywords:"notification temporary feedback snackbar undo",primitives:[],usage:"Acknowledge a completed action without interrupting the task. Keep critical errors visible inline."},Card:{module:"show",description:"A surface with a title.",category:"Build with",keywords:"",primitives:[],usage:"Give one subject a title and a contained surface."},Item:{module:"show",description:"A row with something on each side.",category:"Build with",keywords:"",primitives:[],usage:"Pair a primary label with metadata and an optional action."},Alert:{module:"show",description:"A plain statement on a soft tint.",category:"Build with",keywords:"notification banner warning error",primitives:[],usage:"Keep a warning or important update visible near the affected content."},Badge:{module:"show",description:"A short state, in words.",category:"Build with",keywords:"tag status pill",primitives:[],usage:"Summarize a status in a few words. Include text even when using color."},Avatar:{module:"show",description:"A photo, or initials.",category:"Build with",keywords:"",primitives:[],usage:"Identify a person with a photo and a fallback based on their name."},Typography:{module:"show",description:"Headings and text that belong together.",category:"Build with",keywords:"",primitives:[],usage:"Apply a consistent hierarchy to a block of prose."},"Code Block":{module:"show",description:"Code with Copy.",category:"Build with",keywords:"copy snippet syntax",primitives:[],usage:"Provide a command or source example with a copy action."},Empty:{module:"show",description:"What to do when there is nothing.",category:"Build with",keywords:"",primitives:[],usage:"Explain an empty result and offer a useful next step."},Kbd:{module:"show",description:"A key.",category:"Build with",keywords:"",primitives:[],usage:"Show a shortcut next to the action it activates."},Spinner:{module:"show",description:"Three slats pulse in sequence while work continues.",category:"Build with",keywords:"loading busy waiting",primitives:[],usage:"Indicate short waits without a known completion percentage."},Skeleton:{module:"show",description:"Holds the space while loading.",category:"Build with",keywords:"loading placeholder shimmer",primitives:[],usage:"Reserve the expected shape of content while it loads."},Separator:{module:"show",description:"A line.",category:"Build with",keywords:"",primitives:[],usage:"Separate unrelated groups without introducing another heading."},"Aspect Ratio":{module:"show",description:"Keeps a shape while the width changes.",category:"Build with",keywords:"",primitives:[],usage:"Reserve stable proportions for media across screen sizes."},Direction:{module:"show",description:"Right-to-left layouts.",category:"Build with",keywords:"rtl language",primitives:[],usage:"Set text flow for localized content in a subtree."}};var $t=Object.keys(Zt),Sa=e=>e.toLowerCase().replaceAll(" ","-"),Zo=e=>"#components/"+Sa(e),so=e=>e.replaceAll(" ",""),yr=e=>e.toLowerCase().replace(/[\s_-]/g,""),Wp=[...new Set($t.map(e=>Zt[e].category))].map(e=>[e,$t.filter(t=>Zt[t].category===e)]),DT=$t.map(e=>{let{keywords:t,description:n,usage:a,category:l,primitives:o}=Zt[e];return{n:e,title:yr(e),aliases:yr(t),body:yr([n,a,l,...o].join(" "))}});function sS(e,t=$t){let n=new Set(t),a=yr(e);if(!a)return Wp.map(([i,r])=>[i,r.filter(s=>n.has(s))]).filter(([,i])=>i.length);let l=e.toLowerCase().split(/[^a-z0-9]+/).filter(i=>i&&!["a","an","the","of","to","for","i","want","with","and","in"].includes(i)),o=DT.filter(({n:i})=>n.has(i)).map(({n:i,title:r,aliases:s,body:u})=>{let c=r===a?100:r.startsWith(a)?90:r.includes(a)?80:s.includes(a)?70:u.includes(a)?60:l.length&&l.every(p=>r.includes(p)||s.includes(p)||u.includes(p))?40:0;return{n:i,score:c}}).filter(i=>i.score).sort((i,r)=>r.score-i.score);return o.length?[["Results",o.map(i=>i.n)]]:[]}_();var la=U(De(),1);var au={};Sd(au,{Accordion:()=>BT,AccordionControlled:()=>zT,Alert:()=>HT,AlertDialog:()=>VT,AspectRatio:()=>_T,Attachment:()=>LT,Avatar:()=>UT,Badge:()=>GT,Breadcrumb:()=>qT,Bubble:()=>XT,Button:()=>PT,ButtonGroup:()=>jT,Calendar:()=>JT,CalendarControlled:()=>YT,Card:()=>KT,Carousel:()=>IT,Chart:()=>QT,Checkbox:()=>ZT,CheckboxControlled:()=>FT,Cluster:()=>kE,ClusterControlled:()=>AE,CodeBlock:()=>$T,Collapsible:()=>eN,CollapsibleControlled:()=>WT,Collection:()=>RE,CollectionControlled:()=>ME,Combobox:()=>nN,ComboboxControlled:()=>tN,Command:()=>aN,ContextMenu:()=>lN,DataTable:()=>oN,DatePicker:()=>uN,DatePickerControlled:()=>sN,DateRange:()=>vE,DateRangeControlled:()=>bE,Dialog:()=>cN,Direction:()=>dN,Drawer:()=>fN,DropdownMenu:()=>mN,Empty:()=>pN,Field:()=>hN,Form:()=>fE,Fuse:()=>BE,Glide:()=>_E,HoverCard:()=>gN,Inline:()=>wE,Input:()=>vN,InputControlled:()=>bN,InputGroup:()=>SN,InputGroupControlled:()=>yN,InputOTP:()=>xN,InputOTPControlled:()=>CN,Item:()=>TN,Joined:()=>HE,Kbd:()=>NN,Label:()=>EN,Marker:()=>wN,Menubar:()=>MN,Message:()=>RN,MessageScroller:()=>AN,Morph:()=>VE,MultiCombobox:()=>gE,MultiComboboxControlled:()=>hE,MultiSelect:()=>pE,MultiSelectControlled:()=>mE,NativeSelect:()=>ON,NativeSelectControlled:()=>kN,NavigationMenu:()=>DN,Pagination:()=>BN,PaginationControlled:()=>zN,Picker:()=>SE,PickerControlled:()=>yE,Popover:()=>HN,Pressable:()=>OE,Progress:()=>VN,Questionnaire:()=>_N,RadioGroup:()=>UN,RadioGroupControlled:()=>LN,Resizable:()=>GN,Reveal:()=>DE,ScrollArea:()=>qN,Select:()=>PN,SelectControlled:()=>XN,Sentence:()=>CE,Separator:()=>jN,Sheet:()=>YN,Sidebar:()=>JN,Skeleton:()=>KN,Slider:()=>QN,SliderControlled:()=>IN,Spinner:()=>FN,Stack:()=>EE,Surface:()=>NE,Switch:()=>$N,SwitchControlled:()=>ZN,Table:()=>WN,Tabs:()=>tE,TabsControlled:()=>eE,Tape:()=>TE,TapeControlled:()=>xE,Textarea:()=>aE,TextareaControlled:()=>nE,TimeInput:()=>rN,TimeInputControlled:()=>iN,Toast:()=>lE,Toggle:()=>iE,ToggleControlled:()=>oE,ToggleGroup:()=>sE,ToggleGroupControlled:()=>rE,Tooltip:()=>uE,Trace:()=>cE,Typography:()=>dE,VisuallyHidden:()=>zE});_();var Z=U(De(),1),M=U(Q(),1);function zT({multiple:e=!1}={}){let[t,n]=(0,Z.useState)(["a"]);return(0,M.jsx)(tr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,value:t,onValueChange:n})}function BT({multiple:e=!1}={}){return(0,M.jsx)(tr,{items:[{value:"a",label:"Delivery",content:"Thursday"},{value:"b",label:"Pickup",content:"Friday"}],multiple:e,defaultValue:["a"]})}function HT({title:e="Press 2 is offline"}={}){return(0,M.jsx)(ro,{title:e,tone:"warn",children:"Ready for review"})}function VT({question:e="Remove this proof?"}={}){let[t,n]=(0,Z.useState)(!1);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(zs,{label:"Remove proof",question:e,confirm:"Remove",onConfirm:()=>n(!0),onUndo:()=>n(!1)}),(0,M.jsx)("p",{role:"status",children:t?"Removed":"1 proof"})]})}function _T({text:e="Ready for review"}={}){return(0,M.jsx)(Ks,{ratio:16/9,children:e})}function LT({name:e="cover.png",progress:t=62}={}){return(0,M.jsx)(gr,{name:e,progress:t})}function UT({text:e="Mara Hoti"}={}){return(0,M.jsx)(Vn,{name:e})}function GT({text:e="Shipped",warning:t=!1}={}){return(0,M.jsx)(rn,{tone:t?"warn":"good",children:e})}function qT({text:e="Orders"}={}){return(0,M.jsx)(js,{items:[{label:e,href:"#orders"},{label:"P-10004"}]})}function XT({text:e="The red looks heavy."}={}){return(0,M.jsx)(hr,{children:e})}function PT({text:e="Save",disabled:t=!1,quiet:n=!1}={}){return(0,M.jsx)(te,{disabled:t,tone:n?"quiet":"act",onRun:async()=>"Saved",children:e})}function jT({label:e="Align"}={}){return(0,M.jsxs)(Ds,{label:e,children:[(0,M.jsx)(te,{children:"Left"}),(0,M.jsx)(te,{children:"Right"})]})}function YT({mondayFirst:e=!0}={}){let[t,n]=(0,Z.useState)("2027-01-14");return(0,M.jsx)(jo,{weekStart:e?1:0,value:t,onValueChange:n})}function JT({mondayFirst:e=!0}={}){return(0,M.jsx)(jo,{weekStart:e?1:0,defaultValue:"2027-01-14"})}function KT({title:e="Cotton rag"}={}){return(0,M.jsx)(Jo,{title:e,children:"Ready for review"})}function IT({text:e="Cotton"}={}){return(0,M.jsx)(Xs,{label:"Papers",itemWidth:180,children:[e,"Kraft","Card"].map(t=>(0,M.jsx)(Jo,{title:t},t))})}function QT({text:e="Prints"}={}){return(0,M.jsx)(Io,{title:e,data:[{label:"Mon",value:300},{label:"Tue",value:480}]})}function FT({disabled:e=!1}={}){let[t,n]=(0,Z.useState)(!0);return(0,M.jsx)(Sn,{hint:"A PDF by email",disabled:e,checked:t,onChange:a=>n(a.target.checked),children:"Send a proof"})}function ZT({disabled:e=!1}={}){return(0,M.jsx)(Sn,{hint:"A PDF by email",disabled:e,defaultChecked:!0,children:"Send a proof"})}function $T({text:e="npm run check"}={}){return(0,M.jsx)(nt,{title:"Terminal",code:e})}function WT({label:e="Shipping notes"}={}){let[t,n]=(0,Z.useState)(!1);return(0,M.jsx)(er,{label:e,open:t,onOpenChange:n,children:"Leave at reception"})}function eN({label:e="Shipping notes"}={}){return(0,M.jsx)(er,{label:e,defaultOpen:!1,children:"Leave at reception"})}function tN({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,Z.useState)("Kraft");return(0,M.jsx)(ao,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function nN({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,M.jsx)(ao,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function aN({label:e="Actions"}={}){let[t,n]=(0,Z.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(lo,{label:e,items:a}),(0,M.jsx)("p",{role:"status",children:t})]})}function lN({label:e="Actions"}={}){let[t,n]=(0,Z.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Hs,{label:e,items:a,children:(0,M.jsx)("div",{tabIndex:0,children:"Right-click this proof"})}),(0,M.jsx)("p",{role:"status",children:t})]})}function oN({selectable:e=!0,detail:t=!1}={}){return(0,M.jsx)(Ya,{label:"Orders",selectable:e,detail:t?n=>(0,M.jsxs)("p",{children:["Proof for ",n.id]}):void 0,height:220,minWidth:220,rows:[{id:"P01"},{id:"P02"}],columns:[{key:"id",header:"Order",cell:n=>n.id}],rowKey:n=>n.id})}function iN({label:e="Pickup time"}={}){let[t,n]=(0,Z.useState)("14:30");return(0,M.jsx)(Yo,{label:e,value:t,onValueChange:n})}function rN({label:e="Pickup time"}={}){return(0,M.jsx)(Yo,{label:e,defaultValue:"14:30"})}function sN({label:e="Due"}={}){let[t,n]=(0,Z.useState)("2027-01-14");return(0,M.jsx)(fr,{label:e,value:t,onValueChange:n})}function uN({label:e="Due"}={}){return(0,M.jsx)(fr,{label:e,defaultValue:"2027-01-14"})}function cN({title:e="Review proof"}={}){let[t,n]=(0,Z.useState)(!1);return(0,M.jsx)("div",{style:{height:320},children:(0,M.jsxs)(oo,{title:"Orders",children:[(0,M.jsx)(te,{onClick:()=>n(!0),children:"Review"}),(0,M.jsx)(cr,{title:e,open:t,onOpenChange:n,children:(0,M.jsx)(te,{onClick:()=>n(!1),children:"Done"})})]})})}function dN({rtl:e=!0}={}){return(0,M.jsx)(Zs,{dir:e?"rtl":"ltr",children:(0,M.jsx)("p",{children:"\u0645\u0631\u062D\u0628\u0627 Slat"})})}function fN({title:e="Review proof"}={}){let[t,n]=(0,Z.useState)(!1);return(0,M.jsx)("div",{style:{height:320},children:(0,M.jsxs)(oo,{title:"Orders",children:[(0,M.jsx)(te,{onClick:()=>n(!0),children:"Review"}),(0,M.jsx)(Ls,{title:e,open:t,onOpenChange:n,children:(0,M.jsx)(te,{onClick:()=>n(!1),children:"Done"})})]})})}function mN({label:e="Actions"}={}){let[t,n]=(0,Z.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(pl,{label:e,items:a}),(0,M.jsx)("p",{role:"status",children:t})]})}function pN({title:e="No proofs yet"}={}){return(0,M.jsx)(ba,{title:e,children:"Ready for review"})}function hN({label:e="Name"}={}){return(0,M.jsx)(Ot,{label:e,hint:"As on the label",children:(0,M.jsx)(ye,{maxLength:30})})}function gN({label:e="Mara Hoti"}={}){return(0,M.jsx)(As,{label:e,children:(0,M.jsx)(ea,{title:"Mara Hoti",hint:"Press room"})})}function bN({disabled:e=!1}={}){let[t,n]=(0,Z.useState)("Mara");return(0,M.jsx)(ye,{"aria-label":"Name",disabled:e,value:t,onChange:a=>n(a.target.value)})}function vN({disabled:e=!1}={}){return(0,M.jsx)(ye,{"aria-label":"Name",disabled:e,defaultValue:"Mara"})}function yN({disabled:e=!1}={}){let[t,n]=(0,Z.useState)("340");return(0,M.jsx)(ar,{"aria-label":"Price",after:"EUR",disabled:e,value:t,onChange:a=>n(a.target.value)})}function SN({disabled:e=!1}={}){return(0,M.jsx)(ar,{"aria-label":"Price",after:"EUR",disabled:e,defaultValue:"340"})}function CN({disabled:e=!1}={}){let[t,n]=(0,Z.useState)("402");return(0,M.jsx)(lr,{"aria-label":"Code",disabled:e,value:t,onValueChange:n})}function xN({disabled:e=!1}={}){return(0,M.jsx)(lr,{"aria-label":"Code",disabled:e,defaultValue:"402"})}function TN({title:e="Press Room"}={}){return(0,M.jsx)(ea,{title:e,hint:"4 jobs",before:(0,M.jsx)(Vn,{name:"Press Room"})})}function NN({text:e="K"}={}){return(0,M.jsx)(mr,{children:e})}function EN({text:e="Copies"}={}){let t=(0,Z.useId)();return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Vs,{htmlFor:t,children:e}),(0,M.jsx)(ye,{id:t})]})}function wN({text:e="Mara joined"}={}){return(0,M.jsx)($s,{children:e})}function MN({label:e="Actions"}={}){let[t,n]=(0,Z.useState)("Ready"),a=["Edit","Archive"].map(l=>({label:l,value:l,onSelect:()=>n(l)}));return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Bs,{label:e,menus:[{label:e,items:a}]}),(0,M.jsx)("p",{role:"status",children:t})]})}function RN({from:e="Mara Hoti"}={}){return(0,M.jsx)(Ka,{from:e,time:"14:02",children:"Hi"})}function AN({text:e="Hello"}={}){return(0,M.jsx)("div",{style:{height:160},children:(0,M.jsx)(Ws,{label:"Chat",count:1,children:(0,M.jsx)(Ka,{from:"Mara",children:e})})})}function kN({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,Z.useState)("Medium");return(0,M.jsx)(sr,{"aria-label":e,disabled:t,options:n,value:a,onChange:o=>l(o.target.value)})}function ON({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,M.jsx)(sr,{"aria-label":e,disabled:t,options:n,defaultValue:"Medium"})}function DN({text:e="Home"}={}){return(0,M.jsx)(Ps,{label:"Site",items:[{label:e,href:"#home"},{label:"Install",href:"#install"}]})}function zN({pages:e=9}={}){let[t,n]=(0,Z.useState)(1);return(0,M.jsx)(dr,{pages:e,page:t,onPageChange:n})}function BN({pages:e=9}={}){return(0,M.jsx)(dr,{pages:e,defaultPage:1})}function HN({label:e="300 gsm"}={}){return(0,M.jsx)(Go,{before:"Paper is ",label:e,children:(0,M.jsx)("p",{children:"About as thick as a postcard."})})}function VN({label:e="Blue plate",value:t=64,indeterminate:n=!1}={}){return(0,M.jsx)(ga,{label:e,value:n?void 0:t})}function _N({text:e="Format?"}={}){let[t,n]=(0,Z.useState)("");return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Qo,{questions:[{id:"a",ask:e,options:["Book","Poster"].map(a=>({label:a,value:a}))}],onDone:a=>n(a.a??"")}),(0,M.jsx)("p",{role:"status",children:t})]})}function LN({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(o=>({value:o,label:o})),[a,l]=(0,Z.useState)("Medium");return(0,M.jsx)(qo,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function UN({label:e="Size",disabled:t=!1}={}){let n=["Small","Medium","Large"].map(a=>({value:a,label:a}));return(0,M.jsx)(qo,{label:e,disabled:t,options:n,defaultValue:"Medium"})}function GN({text:e="Files"}={}){return(0,M.jsx)("div",{style:{height:180},children:(0,M.jsx)(Gs,{label:"Panes",start:e,end:"Preview"})})}function qN({text:e="Pass"}={}){return(0,M.jsx)(Fs,{label:"Notes",style:{height:120},children:Array.from({length:12},(t,n)=>(0,M.jsxs)("p",{children:[e," ",n+1]},n))})}function XN({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(r=>({value:r,label:r})),[o,i]=(0,Z.useState)("Medium");return(0,M.jsx)($n,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function PN({label:e="Size",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Small","Medium","Large"].map(o=>({value:o,label:o}));return(0,M.jsx)($n,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:"Medium"})}function jN({text:e="Below"}={}){return(0,M.jsxs)("div",{children:["Above",(0,M.jsx)(Is,{}),e]})}function YN({title:e="Review proof"}={}){let[t,n]=(0,Z.useState)(!1);return(0,M.jsx)("div",{style:{height:320},children:(0,M.jsxs)(oo,{title:"Orders",children:[(0,M.jsx)(te,{onClick:()=>n(!0),children:"Review"}),(0,M.jsx)(_s,{title:e,open:t,onOpenChange:n,children:(0,M.jsx)(te,{onClick:()=>n(!1),children:"Done"})})]})})}function JN({text:e="Home"}={}){return(0,M.jsx)("div",{style:{height:260},children:(0,M.jsx)(Us,{label:"Main",groups:[{items:[{label:e,href:"#home"}]}]})})}function KN({width:e="60%"}={}){return(0,M.jsx)(Ko,{width:e})}function IN({disabled:e=!1,typed:t=!1}={}){let[n,a]=(0,Z.useState)(150);return(0,M.jsx)(ha,{label:"Copies",max:500,step:10,disabled:e,typed:t,value:n,onValueChange:a})}function QN({disabled:e=!1,typed:t=!1}={}){return(0,M.jsx)(ha,{label:"Copies",max:500,step:10,disabled:e,typed:t,defaultValue:150})}function FN({label:e="Loading"}={}){return(0,M.jsx)(Qs,{label:e})}function ZN({disabled:e=!1}={}){let[t,n]=(0,Z.useState)(!1);return(0,M.jsx)(Ft,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,checked:t,onCheckedChange:n})}function $N({disabled:e=!1}={}){return(0,M.jsx)(Ft,{label:"Finish",off:"Matte",on:"Gloss",disabled:e,defaultChecked:!1})}function WN({text:e="Cotton"}={}){return(0,M.jsxs)(Po,{"aria-label":"Papers",children:[(0,M.jsx)("thead",{children:(0,M.jsx)("tr",{children:(0,M.jsx)("th",{children:"Paper"})})}),(0,M.jsx)("tbody",{children:(0,M.jsx)("tr",{children:(0,M.jsx)("td",{children:e})})})]})}function eE({label:e="Order"}={}){let[t,n]=(0,Z.useState)("p");return(0,M.jsx)(Xo,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],value:t,onValueChange:n})}function tE({label:e="Order"}={}){return(0,M.jsx)(Xo,{label:e,tabs:[{value:"p",label:"Proof",content:"Second pass"},{value:"d",label:"Delivery",content:"Tomorrow"}],defaultValue:"p"})}function nE({disabled:e=!1}={}){let[t,n]=(0,Z.useState)("Leave at reception");return(0,M.jsx)(gl,{"aria-label":"Notes",disabled:e,value:t,onChange:a=>n(a.target.value)})}function aE({disabled:e=!1}={}){return(0,M.jsx)(gl,{"aria-label":"Notes",disabled:e,defaultValue:"Leave at reception"})}function lE({text:e="Proof archived"}={}){return(0,M.jsx)(M.Fragment,{children:(0,M.jsx)(te,{onClick:()=>ud(e),children:"Notify"})})}function oE({disabled:e=!1}={}){let[t,n]=(0,Z.useState)(!0);return(0,M.jsx)(to,{disabled:e,pressed:t,onPressedChange:n,children:"Show grid"})}function iE({disabled:e=!1}={}){return(0,M.jsx)(to,{disabled:e,defaultPressed:!0,children:"Show grid"})}function rE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,Z.useState)(["Cotton","Kraft"]);return(0,M.jsx)(ir,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function sE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,M.jsx)(ir,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function uE({text:e="Grams per square metre"}={}){return(0,M.jsx)(Rs,{text:e,children:"300 gsm"})}function cE({text:e="Preflight"}={}){return(0,M.jsx)(Sl,{label:"Job",steps:[{id:"a",label:e,start:0,ms:200,detail:"Completed"}]})}function dE({text:e="Title"}={}){return(0,M.jsxs)(pr,{children:[(0,M.jsx)("h3",{children:e}),(0,M.jsx)("p",{children:"Text"})]})}function fE({submit:e="Sign up"}={}){let[t,n]=(0,Z.useState)("");return(0,M.jsx)(Cl,{label:"Signup",submit:e,onSubmit:()=>"Saved",children:(0,M.jsx)(gt,{name:"mail",label:"Email",value:t,check:a=>a.includes("@")?void 0:"Add an @",children:(0,M.jsx)(ye,{value:t,onChange:a=>n(a.target.value)})})})}function mE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(r=>({value:r,label:r})),[o,i]=(0,Z.useState)(["Cotton","Kraft"]);return(0,M.jsx)(pa,{label:e,disabled:t,options:l,soft:n,fill:a,value:o,onValueChange:i})}function pE({label:e="Paper",disabled:t=!1,soft:n=!1,fill:a=!1}={}){let l=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o}));return(0,M.jsx)(pa,{label:e,disabled:t,options:l,soft:n,fill:a,defaultValue:["Cotton","Kraft"]})}function hE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,Z.useState)(["Cotton","Kraft"]);return(0,M.jsx)(rr,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function gE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,M.jsx)(rr,{label:e,disabled:t,options:n,defaultValue:["Cotton","Kraft"]})}function bE({fold:e=!1}={}){let[t,n]=(0,Z.useState)({from:"2027-01-14",to:"2027-01-19"});return(0,M.jsx)(yl,{label:"Dates",fold:e,value:t,onValueChange:n})}function vE({fold:e=!1}={}){return(0,M.jsx)(yl,{label:"Dates",fold:e,defaultValue:{from:"2027-01-14",to:"2027-01-19"}})}function yE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(o=>({value:o,label:o})),[a,l]=(0,Z.useState)("Kraft");return(0,M.jsx)(bl,{label:e,disabled:t,options:n,value:a,onValueChange:l})}function SE({label:e="Paper",disabled:t=!1}={}){let n=["Cotton","Kraft","Tracing"].map(a=>({value:a,label:a}));return(0,M.jsx)(bl,{label:e,disabled:t,options:n,defaultValue:"Kraft"})}function CE({label:e="Order"}={}){let[t,n]=(0,Z.useState)();return(0,M.jsxs)(Fo,{label:e,children:["Print on",(0,M.jsx)(Ia,{label:"Paper",placeholder:"which paper",value:t,onValueChange:n,options:["Kraft","Cotton"].map(a=>({label:a,value:a}))})]})}function xE({disabled:e=!1}={}){let[t,n]=(0,Z.useState)(40);return(0,M.jsx)(ur,{label:"Copies",max:120,disabled:e,value:t,onValueChange:n})}function TE({disabled:e=!1}={}){return(0,M.jsx)(ur,{label:"Copies",max:120,disabled:e,defaultValue:40})}function NE({raised:e=!0}={}){return(0,M.jsx)(_n,{raised:e,children:"A sheet of cotton paper"})}function EE({text:e="Studio proof"}={}){return(0,M.jsxs)(_e,{gap:"md",children:[(0,M.jsx)("strong",{children:e}),(0,M.jsx)("span",{children:"Second pass"})]})}function wE({text:e="Studio proof"}={}){return(0,M.jsxs)(bt,{children:[(0,M.jsx)("strong",{children:e}),(0,M.jsx)(rn,{children:"New"})]})}function ME({disabled:e=!1}={}){let[t,n]=(0,Z.useState)("Solo");return(0,M.jsx)(nu,{label:"Plan",disabled:e,value:t,onValueChange:n,options:["Solo","Team","Studio"].map(a=>({label:a,value:a}))})}function RE({disabled:e=!1}={}){return(0,M.jsx)(nu,{label:"Plan",disabled:e,defaultValue:"Solo",options:["Solo","Team","Studio"].map(t=>({label:t,value:t}))})}function AE({disabled:e=!1}={}){let[t,n]=(0,Z.useState)(["Cyan","Gold"]);return(0,M.jsx)(vr,{label:"Inks",selection:"multiple",disabled:e,value:t,onValueChange:n,options:["Cyan","Gold","Black"].map(a=>({label:a,value:a}))})}function kE({disabled:e=!1}={}){return(0,M.jsx)(vr,{label:"Inks",selection:"multiple",disabled:e,defaultValue:["Cyan","Gold"],options:["Cyan","Gold","Black"].map(t=>({label:t,value:t}))})}function OE({disabled:e=!1}={}){let[t,n]=(0,Z.useState)(0);return(0,M.jsxs)(Zp,{disabled:e,onClick:()=>n(t+1),children:["Prints \xB7 ",t]})}function DE({text:e="Delivery on Friday"}={}){let[t,n]=(0,Z.useState)(!1);return(0,M.jsxs)("div",{children:[(0,M.jsx)(te,{"aria-expanded":t,onClick:()=>n(!t),children:"Details"}),(0,M.jsx)(br,{open:t,children:e})]})}function zE({text:e="Add another proof"}={}){let[t,n]=(0,Z.useState)(0);return(0,M.jsxs)(te,{onClick:()=>n(t+1),children:["+ ",t,(0,M.jsx)($p,{children:e})]})}function BE({one:e=!1}={}){let[t,n]=(0,Z.useState)(0);return(0,M.jsxs)("div",{style:{display:"flex",position:"relative",gap:6},children:[(0,M.jsx)(We,{one:e,at:t}),["A","B","C"].map((a,l)=>(0,M.jsx)("button",{type:"button",style:{position:"relative",padding:16},"data-fuse":e?l===t:l<=t,"aria-pressed":e?l===t:l<=t,onClick:()=>n(l),children:a},a))]})}function HE({label:e="Paper"}={}){let t=(0,Z.useRef)(null),[n,a]=(0,Z.useState)(!1);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(te,{ref:t,"aria-expanded":n,onClick:()=>a(!n),children:e}),(0,M.jsx)(ot,{role:"dialog",label:e,anchor:t,copy:e,focus:!0,open:n,onClose:()=>a(!1),children:(0,M.jsx)(te,{onClick:()=>a(!1),children:"Use cotton"})})]})}function VE({text:e="Print another copy"}={}){let[t,n]=(0,Z.useState)(!1),a=nr(t);return(0,M.jsx)(te,{ref:a,onClick:()=>n(!t),children:t?e:"Print"})}function _E({text:e="Reverse"}={}){let[t,n]=(0,Z.useState)(!1),a=Os(t);return(0,M.jsxs)(_e,{children:[(0,M.jsx)("div",{ref:a,style:{display:"flex",gap:12},children:(t?["C","B","A"]:["A","B","C"]).map(l=>(0,M.jsx)("span",{"data-key":l,children:l},l))}),(0,M.jsx)(te,{onClick:()=>n(!t),children:e})]})}_();var Ca=le;function eh(e){let t=Ca.examples[e].split("= {}")[0];return Object.fromEntries([...t.matchAll(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g)].map(([,n,a])=>[n,JSON.parse(a)]))}function cd(e,t={}){let n=so(e);return Ca.examples[n].replace(/(export function \w+\()([^]*?)(\) \{)/,(l,o,i,r)=>o+i.replace(/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|true|false|\d+)/g,(s,u)=>Object.hasOwn(t,u)?u+" = "+JSON.stringify(t[u]):s)+r)}var I=U(Q(),1),dd={Surface:"Group content on a padded sheet with optional elevation.",Stack:"Arrange children vertically with a spacing token.",Inline:"Align children horizontally and wrap on narrow screens.",Collection:"Choose one or many rich labels with native form inputs.",Cluster:"Connect selected neighbors in a collection.",Pressable:"Apply press feedback to a native button.",Reveal:"Expand content in place and make collapsed content inert.",VisuallyHidden:"Keep a text alternative available to assistive technology.",Fuse:"Draw a shared outline behind marked siblings in a positioned container.",Joined:"Attach a top-layer panel to its trigger and restore focus on close.",useMorph:"Animate width when a label changes.",useGlide:"Animate direct children with stable data-key attributes as they move."},LE=e=>"#primitives/"+Sa(e),UE={"Select|Radio Group|Collection":"Tab into the radio group, then use arrow keys to move the selection. Give the group a name.","Multi Select|Toggle Group|Checkbox|Switch|Cluster":"Tab between controls. Space changes the checked state. Keep the label stable.","Combobox|Multi Combobox|Command":"Type to filter, use \u2191 and \u2193 to highlight a result and Enter to choose it. Name the input independently of its placeholder.","Dialog|Sheet|Drawer":"Open from a named trigger. Press Escape to dismiss and check where focus returns.","Dropdown Menu|Menubar|Picker|Navigation Menu":"Open the trigger with the keyboard. Use arrow keys within the menu and Escape to dismiss.","Context Menu":"Focus the target and press Shift + F10. Provide a visible action for touch users.","Slider|Tape|Resizable":"Use arrow keys for precise adjustments. Include the unit in the accessible label.",Tabs:"Arrow keys move between tabs. Keep tab labels distinct and short.","Form|Field|Input|Textarea|Input OTP|Input Group|Label|Time Input|Date Picker":"Use Tab to follow the field order. Associate a visible label and describe validation errors in words.","Button|Toggle|Button Group|Alert Dialog|Collapsible|Accordion|Pressable|Popover|Hover Card|Reveal":"Tab to the trigger and activate with Enter or Space. Keep the focus ring visible.","Calendar|Date Range":"Provide a date format and make unavailable dates clear. Test selecting dates using only the keyboard.","Data Table":"Use Enter on a row with detail. Give sortable columns descriptive headers.","Progress|Spinner|Skeleton|Toast|Alert":"Give asynchronous updates a short status message. Avoid announcing every progress tick."};function GE(e){return Object.entries(UE).find(([t])=>t.split("|").includes(e))?.[1]??"Keep reading order consistent with the layout. Use descriptive text, avoid relying on color alone and verify any interactive children with Tab and Shift + Tab."}function th({name:e,values:t={},controlled:n=!1}){let a=cd(e+(n?"Controlled":""),t),l=[...a.matchAll(/from "@\/components\/slat\/(\w+)"/g)].map(i=>i[1]),o=e in Zt?[Sa(e),...l.filter(i=>i!==Zt[e].module)]:l;return(0,I.jsxs)("div",{className:"usage",children:[(0,I.jsx)(nt,{title:"Install",code:"npx shadcn add "+o.map(i=>"@slat/"+i).join(" ")}),(0,I.jsx)(nt,{title:"React \xB7 TypeScript",code:a}),e==="Toast"&&(0,I.jsxs)("p",{children:["Mount one ",(0,I.jsx)("code",{children:"<Toaster />"})," from the report module in your root layout."]})]})}function qE({children:e,active:t}){let n=(0,la.useRef)(null),[a,l]=(0,la.useState)(-1),[o,i]=(0,la.useState)([]);return(0,la.useLayoutEffect)(()=>{if(!t)return;let r=n.current,s=[],u=f=>{let v=f.target;l(s.findLastIndex(x=>v instanceof Node&&x.contains(v)))},c=()=>{let f=getComputedStyle(r),v=["--sl-r-field","--sl-r-card","--sl-r-pill","--sl-h","--sl-pad","--sl-size","--sl-small","--sl-space-1","--sl-space-2","--sl-space-3","--sl-space-4"],x=N=>{let h=v.filter(g=>f.getPropertyValue(g).trim()===N);return h.length?N+" ("+h.join(", ")+")":N};s=Array.from(r.querySelectorAll("*[class], button, input, [tabindex], [data-fuse], select, textarea, a")).filter(N=>N.getClientRects().length&&!N.closest('[aria-hidden="true"],[inert]')).slice(0,24),i(s.map(N=>{let h=getComputedStyle(N),g=N.getBoundingClientRect();return[N.getAttribute("class")?.split(" ")[0]||N.localName,Math.round(g.width)+" \xD7 "+Math.round(g.height),"r "+x(h.borderTopLeftRadius),"pad "+h.padding,"gap "+x(h.gap),N.tabIndex>=0&&!N.matches(":disabled")?"Focusable":"",N.dataset.fuse==="true"?"joined":""].filter(Boolean).join(" \xB7 ")}))},p=new ResizeObserver(c),m=new MutationObserver(c);return m.observe(r,{subtree:!0,attributes:!0,attributeFilter:["data-fuse","class","tabindex","disabled","aria-expanded"],childList:!0}),m.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","data-density","style"]}),r.addEventListener("pointerover",u),r.addEventListener("focusin",u),p.observe(r),r.firstElementChild&&p.observe(r.firstElementChild),c(),()=>{r.removeEventListener("pointerover",u),r.removeEventListener("focusin",u),p.disconnect(),m.disconnect()}},[t]),(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)("div",{className:t?"demo dissect":"demo",ref:n,children:e}),t&&(0,I.jsxs)("div",{className:"measure",children:[(0,I.jsx)("b",{children:"Geometry \xB7 matching token values"}),a>=0&&(0,I.jsx)("div",{className:"reading",children:o[a]}),o.map((r,s)=>(0,I.jsx)("div",{children:r},s))]})]})}function uS({name:e}){let t=au[e==="useMorph"?"Morph":e==="useGlide"?"Glide":e];return(0,I.jsx)(t,{})}function nh({name:e}){let n=Object.hasOwn(Zt,e)?Zt[e]:void 0,a=e==="useMorph"?"Morph":e==="useGlide"?"Glide":so(e),[l,o]=(0,la.useState)(!1),i=a+(l?"Controlled":""),r=au[i],[s,u]=(0,la.useState)(()=>eh(a)),[c,p]=(0,la.useState)("Usage"),[m,f]=(0,la.useState)(0),[v,x]=(0,la.useState)(!1),N=e==="Toast"?[Ca.api.report,Ca.api.Toaster].join(`

`):e==="Reveal"?Ca.api.Fold:Ca.api[so(e)],h=Object.keys(Ca.patterns).filter(y=>new RegExp("<"+so(e)+"\\b").test(Ca.patterns[y])),g=n?$t.filter(y=>Zt[y].category===n.category&&y!==e).sort((y,w)=>+(Zt[w].module===n.module)-+(Zt[y].module===n.module)).slice(0,4):$t.filter(y=>Zt[y].primitives.includes(e)),S=(0,I.jsx)("div",{className:"specimen",children:(0,I.jsx)(r,{...s},i+m)});return(0,I.jsxs)("div",{className:"page handbook",children:[(0,I.jsxs)("a",{className:"crumb",href:n?"#components":"#primitives",children:["\u2190 ",n?"Components / "+n.category:"Primitives"]}),(0,I.jsx)("h1",{children:e}),(0,I.jsx)("p",{className:"soft",children:n?.usage??dd[e]}),(0,I.jsxs)("section",{className:"bench",children:[(0,I.jsx)("div",{className:"stage-preview",children:(0,I.jsx)(qE,{active:v,children:S})}),(0,I.jsxs)("div",{className:"knobs",children:[(0,I.jsxs)(bt,{children:[(0,I.jsx)("strong",{children:"Properties"}),(0,I.jsx)(te,{tone:"quiet",onClick:()=>{u(eh(a)),f(m+1),o(!1),x(c==="Anatomy")},children:"Reset"})]}),Object.hasOwn(au,a+"Controlled")&&(0,I.jsx)(Ft,{label:"Controlled",checked:l,onCheckedChange:o,on:"Controlled",off:"Uncontrolled"}),Object.entries(s).map(([y,w])=>typeof w=="boolean"?(0,I.jsx)(Ft,{label:y,checked:w,onCheckedChange:R=>u({...s,[y]:R}),off:y,on:y},y):(0,I.jsx)(Ot,{label:y,children:(0,I.jsx)(ye,{type:typeof w=="number"?"number":"text",value:w,onChange:R=>u({...s,[y]:typeof w=="number"?Je(Math.round(Number(R.target.value)),y==="pages"?1:0,100):R.target.value})})},y)),(0,I.jsx)(Ft,{label:"Inspect geometry",checked:v,onCheckedChange:x,on:"Inspect geometry",off:"Inspect geometry"})]})]}),(0,I.jsx)($n,{label:"Documentation",value:c,onValueChange:y=>{p(y),x(y==="Anatomy")},options:["Usage","API","Anatomy","Accessibility"].map(y=>({label:y,value:y}))}),c==="Usage"?(0,I.jsx)(th,{name:n?e:a,values:s,controlled:l}):c==="API"?(0,I.jsx)(nt,{title:"TypeScript declarations",code:N}):c==="Accessibility"?(0,I.jsx)(_n,{children:(0,I.jsx)("p",{children:GE(e)})}):(0,I.jsx)(_n,{children:(0,I.jsxs)(_e,{children:[(0,I.jsx)("strong",{children:"Live anatomy"}),(0,I.jsx)("p",{children:"Point at a layer or focus a control to highlight its measurements. Dashed edges mark controls. Dimensions are in CSS pixels."}),(0,I.jsx)(bt,{children:n?.primitives.map(y=>(0,I.jsxs)("a",{className:"chip",href:LE(y),children:[y," \u2197"]},y))}),(0,I.jsxs)("p",{children:["Inspect computed colors and spacing in ",(0,I.jsx)("a",{href:"#foundations",children:"Foundations"}),"."]})]})}),h.length>0&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)("h2",{children:"In practice"}),(0,I.jsx)(bt,{children:h.map(y=>{let w=y.replace(/([a-z])([A-Z])/g,"$1 $2");return(0,I.jsxs)("a",{className:"chip",href:"#patterns/"+Sa(w),children:[w," \u2197"]},y)})})]}),g.length>0&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)("h2",{children:n?"Related components":"Used by"}),(0,I.jsx)(bt,{children:g.map(y=>(0,I.jsxs)("a",{className:"chip",href:Zo(y),children:[y," \u2197"]},y))})]})]})}var re=U(Q(),1),{Button:XE}=ya,PE=new Set(["Form","Sentence"]),jE=new Set(["Select","Checkbox","Switch","Toggle","Toggle Group","Button","Button Group","Dropdown Menu","Menubar","Alert Dialog","Popover","Tooltip","Hover Card","Navigation Menu","Breadcrumb","Pagination","Message","Bubble","Marker","Toast","Badge","Avatar","Typography","Empty","Kbd","Spinner","Direction","Input OTP"]),YE=(0,Dt.memo)(function({n:t,examples:n,saved:a,toggle:l}){let[o,i]=(0,Dt.useState)();return(0,re.jsxs)("section",{className:ve("tile",PE.has(t)&&"full"),"aria-label":t,children:[(0,re.jsxs)("header",{children:[(0,re.jsxs)("div",{children:[(0,re.jsx)("h3",{children:(0,re.jsxs)("a",{href:Zo(t),children:[t," ",(0,re.jsx)("span",{"aria-hidden":"true",children:"\u2197"})]})}),(0,re.jsx)("p",{children:Zt[t].description})]}),(0,re.jsxs)("div",{className:"tools",children:[(0,re.jsx)(ja,{label:a?`Unsave ${t}`:`Save ${t}`,"aria-pressed":a,tone:"quiet",onClick:()=>l(t),icon:(0,re.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 20 20","aria-hidden":"true",children:(0,re.jsx)("path",{d:"M5 17V4Q5 2.5 6.5 2.5H13.5Q15 2.5 15 4V17L10 13.5Z",fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"})})}),(0,re.jsx)(to,{pressed:o??!1,onPressedChange:i,"aria-label":`Code for ${t}`,children:"Code"})]})]}),(0,re.jsxs)("div",{className:"sample",children:[(0,re.jsx)("div",{className:"demo",children:(0,re.jsx)("div",{className:jE.has(t)?"":"f",children:n[t]()})}),(0,re.jsx)(yn,{open:o??!1,children:o!==void 0&&(0,re.jsx)(th,{name:t})})]})]})});function cS({examples:e,Mark:t}){let[n,a]=(0,Dt.useState)(()=>history.state?.slatQuery??""),[l,o]=(0,Dt.useState)(Wp[0][0]),[i,r]=(0,Dt.useState)(()=>{try{let h=JSON.parse(localStorage.getItem("slat-saved")??"[]");return Array.isArray(h)?$t.filter(g=>h.includes(g)):[]}catch{return[]}}),[s,u]=(0,Dt.useState)(()=>history.state?.slatSaved??!1);(0,Dt.useEffect)(()=>{history.replaceState({...history.state,slatQuery:n,slatSaved:s},"")},[n,s]);let c=(0,Dt.useCallback)(h=>r(g=>g.includes(h)?g.filter(S=>S!==h):[...g,h]),[]);(0,Dt.useEffect)(()=>{try{localStorage.setItem("slat-saved",JSON.stringify(i))}catch{}},[i]);let p=yr(n),m=sS(n,s?i:$t),f=m.reduce((h,[,g])=>h+g.length,0);qs("k",()=>{if(!document.querySelector(".sl-panel:not([inert]),.sl-join")){let h=document.querySelector("#find");h?.focus(),h?.select()}});let v=(0,Dt.useRef)(null),x=m.some(([h])=>h===l)?l:m[0]?.[0];(0,Dt.useEffect)(()=>{let h=v.current.closest("main"),g=v.current.querySelectorAll(".kind"),S=()=>{let y=h.getBoundingClientRect().top+Math.min(180,h.clientHeight*.3),w=g[0];for(let R of g){if(R.getBoundingClientRect().top>y)break;w=R}h.scrollTop>0&&h.scrollTop+h.clientHeight>=h.scrollHeight-1&&(w=g[g.length-1]),w&&o(w.dataset.kind)};return S(),h.addEventListener("scroll",S),()=>{h.removeEventListener("scroll",S)}},[p,s,i]),(0,Dt.useLayoutEffect)(()=>{v.current?.closest("main")?.scrollTo(0,0)},[p,s]);let N=h=>{v.current?.querySelector(`[data-kind="${h}"]`)?.scrollIntoView({behavior:Bn()?"auto":"smooth"})};return(0,re.jsxs)("div",{className:"lib",children:[(0,re.jsxs)("nav",{className:"rail","aria-label":"Kinds of component",children:[(0,re.jsx)(ye,{id:"find","aria-label":"Find a component",placeholder:"Name or task\u2026",before:(0,re.jsx)($i,{size:16}),value:n,onKeyDown:h=>{h.key==="Escape"&&a(""),h.key==="Enter"&&p&&!h.nativeEvent.isComposing&&m[0]?.[1][0]&&(location.hash=Zo(m[0][1][0]))},onChange:h=>a(h.target.value)}),(0,re.jsxs)("div",{className:"railset",children:[(0,re.jsx)(We,{one:!0,at:x+String(m.length)}),m.map(([h,g])=>(0,re.jsxs)("button",{type:"button","data-fuse":h===x,"aria-current":h===x||void 0,onClick:()=>N(h),children:[h,(0,re.jsx)("small",{children:g.length})]},h))]})]}),(0,re.jsxs)("div",{className:"shelf",ref:v,children:[(0,re.jsxs)("div",{className:"library-title",children:[(0,re.jsx)("h1",{children:"Components"}),(0,re.jsx)($n,{label:"Collection",soft:!0,value:s?"saved":"all",onValueChange:h=>u(h==="saved"),options:[{value:"all",label:"All",hint:String($t.length)},{value:"saved",label:"Saved",hint:String(i.length)}]})]}),(0,re.jsx)("p",{className:"lead",role:"status",children:p||s?`${f} ${f===1?"component":"components"}`:"Open a component name for props, anatomy and usage."}),!p&&!s&&(0,re.jsx)("div",{className:"suggestions",children:["Choose one","Autocomplete","Modal","Loading","Notification"].map(h=>(0,re.jsx)("button",{onClick:()=>a(h),children:h},h))}),m.map(([h,g])=>(0,re.jsxs)("section",{"data-kind":h,className:"kind",children:[(0,re.jsxs)("h2",{children:[(0,re.jsx)(t,{size:22}),h]}),(0,re.jsx)("div",{className:"tiles",children:g.map(S=>(0,re.jsx)(YE,{examples:e,n:S,saved:i.includes(S),toggle:c},S))})]},h)),!f&&(0,re.jsxs)(ba,{title:p?"No matching components":"No saved components yet",children:[(0,re.jsx)("p",{children:p?"Try a shorter word.":"Use the bookmark on any example to save it here."}),(0,re.jsx)(XE,{onClick:()=>{a(""),u(!1)},children:"Show all components"})]})]})]})}_();var ou=U(De(),1);var lu={};Sd(lu,{Address:()=>ZE,Autosave:()=>FE,BulkActions:()=>e2,CommandCenter:()=>WE,ConditionalFields:()=>QE,ContextualEditing:()=>s2,Conversation:()=>l2,CreateAccount:()=>JE,EditableTable:()=>n2,FilterBuilder:()=>$E,InlineEditing:()=>IE,MasterDetail:()=>a2,Notifications:()=>t2,Onboarding:()=>KE,SelectionActions:()=>u2,Streaming:()=>i2,ToolResponse:()=>o2,UndoAction:()=>r2});_();var we=U(De(),1),V=U(Q(),1);function JE(){let[e,t]=(0,we.useState)(""),[n,a]=(0,we.useState)(""),[l,o]=(0,we.useState)("");return l?(0,V.jsx)(ro,{title:"Welcome, "+l,children:"Your demo profile is ready."}):(0,V.jsxs)(Cl,{label:"Create account",submit:"Create demo profile",onSubmit:()=>o(n),children:[(0,V.jsx)(gt,{label:"Name",name:"name",value:n,children:(0,V.jsx)(ye,{autoComplete:"name",value:n,onChange:i=>a(i.target.value)})}),(0,V.jsx)(gt,{label:"Email",name:"email",value:e,check:i=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i)?void 0:"Enter a valid email",children:(0,V.jsx)(ye,{type:"email",autoComplete:"email",value:e,onChange:i=>t(i.target.value)})})]})}function KE(){let[e,t]=(0,we.useState)(0),[n,a]=(0,we.useState)(""),[l,o]=(0,we.useState)(!0);return(0,V.jsxs)(_e,{children:[(0,V.jsx)(ga,{label:"Setup",value:e+1,max:3}),e===0?(0,V.jsx)(Ot,{label:"Studio",children:(0,V.jsx)(ye,{value:n,onChange:i=>a(i.target.value)})}):e===1?(0,V.jsx)(Ft,{label:"Proofs",checked:l,onCheckedChange:o,off:"Skip proofs",on:"Email proofs"}):(0,V.jsx)(ro,{title:n,children:l?"Email proofs":"Skip proofs"}),(0,V.jsxs)(bt,{children:[e>0&&(0,V.jsx)(te,{onClick:()=>t(e-1),children:"Back"}),e<2&&(0,V.jsx)(te,{disabled:!n.trim(),onClick:()=>t(e+1),children:"Continue"})]})]})}function IE(){let[e,t]=(0,we.useState)("Studio poster"),[n,a]=(0,we.useState)();return n===void 0?(0,V.jsxs)(bt,{children:[(0,V.jsx)("strong",{children:e}),(0,V.jsx)(te,{onClick:()=>a(e),children:"Rename"})]}):(0,V.jsx)("form",{onSubmit:l=>{l.preventDefault(),n.trim()&&(t(n.trim()),a(void 0))},children:(0,V.jsxs)(bt,{children:[(0,V.jsx)(ye,{"aria-label":"Order name",autoFocus:!0,value:n,onChange:l=>a(l.target.value),onKeyDown:l=>{l.key==="Escape"&&a(void 0)}}),(0,V.jsx)(te,{type:"submit",children:"Save"}),(0,V.jsx)(te,{onClick:()=>a(void 0),children:"Cancel"})]})})}function QE(){let[e,t]=(0,we.useState)(!1);return(0,V.jsxs)(_e,{children:[(0,V.jsx)(Sn,{checked:e,onChange:n=>t(n.target.checked),children:"Send by courier"}),(0,V.jsx)(br,{open:e,children:(0,V.jsx)(Ot,{label:"Delivery instructions",children:(0,V.jsx)(gl,{disabled:!e})})})]})}function FE(){let[e,t]=(0,we.useState)(()=>{try{return localStorage.getItem("slat-demo-studio")??""}catch{return""}}),[n,a]=(0,we.useState)("");return(0,we.useEffect)(()=>{if(n!=="Saving\u2026")return;let l=setTimeout(()=>{try{localStorage.setItem("slat-demo-studio",e),a("Saved on this device")}catch{a("Storage unavailable")}},450);return()=>clearTimeout(l)},[e,n]),(0,V.jsxs)(_e,{children:[(0,V.jsx)(Ot,{label:"Studio name",children:(0,V.jsx)(ye,{value:e,onChange:l=>{t(l.target.value),a("Saving\u2026")}})}),(0,V.jsx)("small",{role:"status",children:n})]})}function ZE(){let[e,t]=(0,we.useState)({street:"",city:"",postal:""}),[n,a]=(0,we.useState)("");return(0,V.jsxs)(_e,{children:[(0,V.jsx)(Cl,{label:"Shipping address",submit:"Preview label",onSubmit:()=>a(Object.values(e).join(", ")),children:["street","city","postal"].map((l,o)=>(0,V.jsx)(gt,{name:l,label:["Street","City","Postal code"][o],value:e[l],children:(0,V.jsx)(ye,{autoComplete:["address-line1","address-level2","postal-code"][o],value:e[l],onChange:i=>t({...e,[l]:i.target.value})})},l))}),(0,V.jsx)("output",{children:n})]})}function $E(){let[e,t]=(0,we.useState)([]),[n,a]=(0,we.useState)(0),l=[{ink:"Blue",copies:40},{ink:"Gold",copies:100},{ink:"Black",copies:80}];return(0,V.jsxs)(_e,{children:[(0,V.jsx)(pa,{label:"Ink",options:l.map(({ink:o})=>({label:o,value:o})),value:e,onValueChange:t}),(0,V.jsx)(ha,{label:"Minimum copies",value:n,onValueChange:a,max:100,typed:!0}),(0,V.jsxs)("output",{children:[l.filter(o=>o.copies>=n&&(!e.length||e.includes(o.ink))).length," orders"]})]})}function WE(){let[e,t]=(0,we.useState)("Orders");return(0,V.jsxs)(_e,{children:[(0,V.jsx)(lo,{label:"Go to",items:["Orders","Papers","Invoices"].map(n=>({value:n,label:n,onSelect:()=>t(n)}))}),(0,V.jsxs)("output",{children:["Current page \xB7 ",e]})]})}function e2(){let[e,t]=(0,we.useState)(["Poster","Card","Menu"]),[n,a]=(0,we.useState)([]);return(0,V.jsxs)(_e,{children:[e.length?(0,V.jsx)(vr,{label:"Jobs",selection:"multiple",options:e.map(l=>({value:l,label:l})),value:n,onValueChange:a}):(0,V.jsx)(ba,{title:"All archived"}),(0,V.jsxs)(bt,{children:[(0,V.jsxs)(te,{disabled:!n.length,onClick:()=>{t(e.filter(l=>!n.includes(l))),a([])},children:["Archive ",n.length]}),(0,V.jsx)(te,{onClick:()=>{t(["Poster","Card","Menu"]),a([])},children:"Reset"})]})]})}function t2(){let[e,t]=(0,we.useState)(["Proof approved","Courier arrived"]);return(0,V.jsxs)(_e,{children:[(0,V.jsxs)(rn,{children:[e.length," unread"]}),e.map(n=>(0,V.jsx)(ea,{title:n,after:(0,V.jsx)(te,{"aria-label":"Mark read "+n,onClick:()=>t(e.filter(a=>a!==n)),children:"Read"})},n)),!e.length&&(0,V.jsx)(ba,{title:"All caught up"})]})}function n2(){let[e,t]=(0,we.useState)([{name:"Poster",count:"100"},{name:"Menu",count:"40"}]);return(0,V.jsxs)(Po,{"aria-label":"Print queue",children:[(0,V.jsx)("thead",{children:(0,V.jsxs)("tr",{children:[(0,V.jsx)("th",{children:"Job"}),(0,V.jsx)("th",{children:"Copies"})]})}),(0,V.jsx)("tbody",{children:e.map(({name:n,count:a},l)=>(0,V.jsxs)("tr",{children:[(0,V.jsx)("td",{children:n}),(0,V.jsx)("td",{children:(0,V.jsx)(ye,{"aria-label":"Copies for "+n,type:"number",min:1,value:a,onChange:o=>t(e.map((i,r)=>l===r?{...i,count:o.target.value}:i))})})]},n))})]})}function a2(){return(0,V.jsx)(Ya,{label:"Orders",height:240,minWidth:240,rows:[{title:"Poster",paper:"Cotton"},{title:"Menu",paper:"Card"}],columns:[{key:"title",header:"Job",cell:e=>e.title}],rowKey:e=>e.title,detail:e=>(0,V.jsxs)("p",{children:["Stock \xB7 ",e.paper]})})}function l2(){let[e,t]=(0,we.useState)("");return(0,V.jsxs)(_e,{children:[(0,V.jsx)(Qo,{questions:[["Book","Poster"],["Pickup","Courier"]].map((n,a)=>({id:String(a),ask:a?"Delivery?":"Format?",options:n.map(l=>({value:l,label:l}))})),onDone:n=>t(Object.values(n).join(" \xB7 "))}),(0,V.jsx)("output",{children:e})]})}function o2(){let[e,t]=(0,we.useState)([]);return(0,V.jsxs)(_e,{children:[(0,V.jsx)(Ka,{from:"You",children:"Check stock for 100 posters."}),(0,V.jsx)(te,{onClick:()=>{let n=performance.now(),a=[120,80,50].reduce((l,o)=>l+o,0);t([{label:"Count sheets",start:0,ms:Math.max(1,Math.ceil(performance.now()-n)),id:"stock",detail:a+" sheets in stock"}])},children:"Check sample inventory"}),e.length>0&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Sl,{label:"Tools",steps:e}),(0,V.jsx)(Ka,{from:"Assistant",children:"There are enough sheets for 100 posters."})]})]})}function i2(){let[e,t]=(0,we.useState)(0),n="Your proof is ready for review in the studio.".split(" ");return(0,we.useEffect)(()=>{if(!e||e>=n.length)return;let a=setTimeout(()=>t(e+1),180);return()=>clearTimeout(a)},[e,n.length]),(0,V.jsxs)(_e,{children:[(0,V.jsx)(te,{onClick:()=>t(1),children:"Stream sample"}),(0,V.jsx)(ga,{label:"Response",value:e,max:n.length}),(0,V.jsx)("output",{children:n.slice(0,e).join(" ")})]})}function r2(){let[e,t]=(0,we.useState)(!1);return e?(0,V.jsx)(ea,{title:"Proof archived",after:(0,V.jsx)(te,{onClick:()=>t(!1),children:"Undo"})}):(0,V.jsx)(ea,{title:"Studio proof",after:(0,V.jsx)(te,{onClick:()=>t(!0),children:"Archive"})})}function s2(){let[e,t]=(0,we.useState)("Cotton");return(0,V.jsxs)(Fo,{label:"Paper choice",children:["Print 100 copies on"," ",(0,V.jsx)(Ia,{label:"Stock",placeholder:"paper",options:["Cotton","Kraft","Card"].map(n=>({value:n,label:n})),value:e,onValueChange:t}),"."]})}function u2(){let[e,t]=(0,we.useState)(new Set),[n,a]=(0,we.useState)("");return(0,V.jsxs)(_e,{children:[(0,V.jsx)(Ya,{label:"Proofs",height:184,minWidth:220,selectable:!0,selected:e,onSelectedChange:t,rows:["Cover","Index","Back"],columns:[{key:"proof",header:"Proof",cell:l=>l}],rowKey:l=>l}),(0,V.jsx)(br,{open:e.size>0,children:(0,V.jsxs)(te,{onClick:()=>a(Array.from(e).join(", ")),children:["Preview ",e.size," proofs"]})}),(0,V.jsx)("output",{children:n})]})}_();var xa=U(De(),1);var de=U(Q(),1),fd={hue:["Accent hue",0,360,288],chroma:["Chroma %",0,130,100],size:["Type size",12,22,15],space:["Spacing unit",2,8,4],radius:["Card radius",8,44,30],contrast:["Surface tint %",0,18,4],depth:["Press depth %",0,16,6],reach:["Connection reach",1,96,42],stiffness:["Stiffness",100,800,420],damping:["Damping",10,65,34],speed:["Playback %",20,150,100]},dS=Object.fromEntries(Object.entries(fd).map(([e,t])=>[e,t[3]]));function c2({v:e,overlay:t,still:n,run:a}){let l=(0,xa.useRef)(null),o=(0,xa.useRef)(null);return(0,xa.useEffect)(()=>{let i=e.speed/100,r=()=>{let u=248-150*Je(s.get(),0,1.1),c={x:20,y:46,w:66,h:66,r:e.radius,k:e.reach};l.current?.setAttribute("d",Xt([c,{...c,x:u}])),o.current?.setAttribute("x",String(u))},s=ma(0,r,e.stiffness*i*i,e.damping*i);return r(),n?s.jump(1):s.to(1),()=>s.end()},[e,a,n]),(0,de.jsxs)("svg",{viewBox:"0 0 336 158",width:"100%",role:"img","aria-label":"Two surfaces coming together",children:[(0,de.jsx)("path",{ref:l,fill:"var(--sl-act)"}),(0,de.jsxs)("g",{visibility:t?"visible":"hidden",fill:"none",stroke:"var(--sl-ink)",strokeDasharray:"4 3",children:[(0,de.jsx)("rect",{x:"20",y:"46",width:"66",height:"66"}),(0,de.jsx)("rect",{ref:o,y:"46",width:"66",height:"66"})]})]})}function fS({motion:e}){let[t,n]=(0,xa.useState)(dS),[a,l]=(0,xa.useState)(!0),[o,i]=(0,xa.useState)(!1),[r,s]=(0,xa.useState)(0),[u,c]=(0,xa.useState)("Onest"),p=u==="Onest"?'"Onest Variable", system-ui, sans-serif':u==="Serif"?"Georgia, serif":"ui-monospace, monospace",m={"--sl-hue":String(t.hue),"--sl-chroma":String(t.chroma/100),"--sl-size":t.size+"px","--sl-font":p,"--sl-r-card":t.radius+"px","--sl-press-depth":String(1-t.depth/100),"--sl-act":`light-dark(oklch(0.51 ${(t.chroma*.00205).toFixed(4)} ${t.hue}), oklch(0.52 ${(t.chroma*.0019).toFixed(4)} ${t.hue}))`,"--sl-surface-default":`color-mix(in oklab, var(--sl-act) ${t.contrast}%, var(--sl-sheet))`,...Object.fromEntries([1,2,3,4,6].map(v=>["--sl-space-"+v,v*t.space+"px"]))},f=e?["stiffness","damping","reach","radius","depth","speed"]:["hue","chroma","size","space","radius","contrast","depth"];return(0,de.jsxs)("div",{className:"page handbook",children:[(0,de.jsx)("h1",{children:"Playground"}),(0,de.jsxs)(bt,{children:[(0,de.jsx)("a",{href:"#playground",className:"chip","aria-current":e?void 0:"page",children:"Token studio"}),(0,de.jsx)("a",{className:"chip",href:"#playground/motion","aria-current":e?"page":void 0,children:"Motion lab"})]}),(0,de.jsxs)("section",{className:"bench",children:[(0,de.jsx)("div",{className:"demo",style:{...m,fontFamily:p,fontSize:t.size},children:(0,de.jsx)("div",{className:"specimen",children:e?(0,de.jsxs)(_e,{children:[(0,de.jsx)(c2,{v:t,overlay:a,still:o,run:r}),(0,de.jsxs)(bt,{children:[(0,de.jsx)(te,{tone:"act",onClick:()=>s(r+1),children:"Replay"}),(0,de.jsx)(Ft,{label:"Geometry",checked:a,onCheckedChange:l,on:"Geometry",off:"Geometry"}),(0,de.jsx)(Ft,{label:"Reduce motion",checked:o,onCheckedChange:i,on:"Reduced",off:"Reduce motion"})]}),(0,de.jsx)("small",{children:"Playback respects your system motion preference."})]}):(0,de.jsx)(_n,{padding:"xl",children:(0,de.jsxs)(_e,{gap:"lg",children:[(0,de.jsx)("small",{children:"STUDIO / 03"}),(0,de.jsx)("strong",{style:{fontSize:"1.65em"},children:"Proof settings"}),(0,de.jsx)(Ot,{label:"Project",children:(0,de.jsx)(ye,{defaultValue:"Spring catalogue"})}),(0,de.jsx)($n,{label:"Stock",options:["Cotton","Card","Kraft"].map(v=>({label:v,value:v}))}),(0,de.jsx)(Sn,{defaultChecked:!0,children:"Email me a proof"}),(0,de.jsx)(te,{tone:"act",onRun:async()=>"Saved",children:"Save settings"})]})})})}),(0,de.jsxs)("div",{className:"knobs",children:[(0,de.jsxs)(bt,{children:[(0,de.jsx)("strong",{children:e?"Motion":"Tokens"}),(0,de.jsx)(te,{tone:"quiet",onClick:()=>{n(dS),c("Onest"),l(!0),i(!1)},children:"Reset"})]}),!e&&(0,de.jsx)(bl,{label:"Typeface",value:u,onValueChange:c,options:["Onest","Serif","Mono"].map(v=>({label:v,value:v}))}),f.map(v=>(0,de.jsxs)("label",{className:"tuner",children:[fd[v][0],(0,de.jsx)("output",{children:t[v]}),(0,de.jsx)("input",{type:"range",min:fd[v][1],max:fd[v][2],value:t[v],onChange:x=>n({...t,[v]:Number(x.target.value)})})]},v))]})]}),(0,de.jsx)(nt,{title:e?"Spring and geometry settings":"Theme CSS",code:e?`const speed = ${t.speed/100}
const spring = makeSpring(0, paint, ${t.stiffness} * speed ** 2, ${t.damping} * speed)
const geometry = { r: ${t.radius}, k: ${t.reach} }
// Call spring.end() on cleanup.`:`:root {
${Object.entries(m).map(([v,x])=>"  "+v+": "+x+";").join(`
`)}
}`})]})}var G=U(Q(),1),pd={components:"Components",foundations:"Foundations",primitives:"Primitives",patterns:"Patterns",playground:"Playground"},ah=Object.keys(dd),d2=Object.keys(lu),md=e=>e.replace(/([a-z])([A-Z])/g,"$1 $2"),mS=e=>Sa(md(e)),f2={Forms:["CreateAccount","Onboarding","InlineEditing","ConditionalFields","Autosave","Address"],"Application interfaces":["FilterBuilder","CommandCenter","BulkActions","Notifications","EditableTable","MasterDetail"],Interactions:["Conversation","ToolResponse","Streaming","UndoAction","ContextualEditing","SelectionActions"]};function m2({item:e}){let t=d2.find(n=>mS(n)===e);if(t){let n=lu[t],a=Ca.patterns[t];return(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("a",{className:"crumb",href:"#patterns",children:"\u2190 Patterns"}),(0,G.jsx)("h1",{children:md(t)}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)("div",{className:"specimen",children:(0,G.jsx)(n,{})})}),(0,G.jsx)(bt,{children:[...new Set([...a.matchAll(/<(\w+)\b/g)].map(l=>l[1]))].map(l=>{let o=$t.find(i=>so(i)===l);return o?(0,G.jsx)("a",{className:"chip",href:Zo(o),children:o},l):ah.includes(l)?(0,G.jsx)("a",{className:"chip",href:"#primitives/"+Sa(l),children:l},l):null})}),(0,G.jsx)(nt,{title:"Install pattern",code:"npx shadcn add @slat/pattern-"+e}),(0,G.jsx)(nt,{title:md(t),code:a})]})}return(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Patterns"}),(0,G.jsx)("p",{className:"soft",children:"Open a working example to install it or copy its source. Examples use local sample data."}),Object.entries(f2).map(([n,a])=>(0,G.jsxs)("section",{children:[(0,G.jsx)("h2",{children:n}),(0,G.jsx)("div",{className:"recipes",children:a.map(l=>{let o=lu[l];return(0,G.jsxs)("article",{children:[(0,G.jsx)("h3",{children:(0,G.jsxs)("a",{href:"#patterns/"+mS(l),children:[md(l)," \u2197"]})}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)("div",{className:"specimen",children:(0,G.jsx)(o,{})})})]},l)})})]},n))]})}function p2(){let[e,t]=(0,ou.useState)({});return(0,ou.useEffect)(()=>{let n=document.documentElement,a=()=>{let o=getComputedStyle(n);t(Object.fromEntries(Array.from(o).filter(i=>i.startsWith("--sl-")).sort().map(i=>[i,o.getPropertyValue(i).trim()])))},l=new MutationObserver(a);return l.observe(n,{attributes:!0}),a(),()=>l.disconnect()},[]),(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Foundations"}),(0,G.jsxs)("p",{className:"soft",children:["Change appearance in the toolbar to see the active values."," ",(0,G.jsx)("a",{href:"#playground",children:"Customize tokens \u2197"})]}),(0,G.jsx)("div",{className:"swatches",children:["ground","sheet","raised","fill","body","act","ink","bad"].map(n=>(0,G.jsxs)("div",{children:[(0,G.jsx)("div",{style:{background:"var(--sl-"+n+")"}}),(0,G.jsx)("code",{children:n})]},n))}),(0,G.jsxs)("div",{className:"recipes",children:[(0,G.jsx)(_n,{children:(0,G.jsxs)(_e,{children:[(0,G.jsx)("h2",{children:"Typography"}),(0,G.jsx)("strong",{style:{fontSize:"1.6em"},children:"Cotton rag, 300 gsm"}),(0,G.jsxs)("p",{children:["Body text \xB7 ",e["--sl-size"]]}),(0,G.jsxs)("small",{children:["Caption \xB7 ",e["--sl-small"]]})]})}),(0,G.jsx)(_n,{children:(0,G.jsxs)(_e,{children:[(0,G.jsx)("h2",{children:"Geometry"}),["field","card","panel"].map(n=>(0,G.jsxs)("div",{style:{background:"var(--sl-body)",padding:12,borderRadius:"var(--sl-r-"+n+")"},children:[n," \xB7 ",e["--sl-r-"+n]]},n))]})}),(0,G.jsx)(_n,{children:(0,G.jsxs)(_e,{children:[(0,G.jsx)("h2",{children:"Spacing"}),[1,2,3,4,6].map(n=>(0,G.jsxs)(bt,{children:[(0,G.jsx)("span",{style:{width:"var(--sl-space-"+n+")",height:16,background:"var(--sl-act)"}}),e["--sl-space-"+n]]},n))]})}),(0,G.jsx)(_n,{children:(0,G.jsxs)(_e,{children:[(0,G.jsx)("h2",{children:"Interaction"}),(0,G.jsx)("p",{children:"Selected neighbors join. Panels grow from their triggers. Use text and native controls to preserve meaning without color. Tab through previews to inspect focus."}),(0,G.jsx)("a",{href:"#playground/motion",children:"Explore motion \u2197"})]})})]}),(0,G.jsx)("h2",{children:"CSS properties"}),(0,G.jsx)(nt,{title:"Resolved root tokens",code:Object.entries(e).map(([n,a])=>n+": "+a+";").join(`
`)})]})}function pS({section:e,item:t,children:n}){let a=$t.find(o=>Sa(o)===t),l=ah.find(o=>Sa(o)===t);return(0,ou.useEffect)(()=>{let o=document.querySelector(".sections [aria-current]");return o&&(o.parentElement.scrollLeft=o.offsetLeft-o.parentElement.clientWidth/2+o.offsetWidth/2),document.title=(a??l??pd[e])+" \xB7 Slat",()=>{let i=document.querySelector(".sections [aria-current]");i&&(i.parentElement.scrollLeft=i.offsetLeft-i.parentElement.clientWidth/2+i.offsetWidth/2),document.title="Slat component library"}},[e,t]),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("nav",{"aria-label":"Library",className:"sections",children:Object.entries(pd).map(([o,i])=>(0,G.jsx)("a",{href:"#"+o,"aria-current":e===o?"page":void 0,children:i},o))}),e==="foundations"?(0,G.jsx)(p2,{}):e==="playground"?(0,G.jsx)(fS,{motion:t==="motion"}):e==="patterns"?(0,G.jsx)(m2,{item:t}):e==="primitives"?l?(0,G.jsx)(nh,{name:l}):(0,G.jsxs)("div",{className:"page handbook",children:[(0,G.jsx)("h1",{children:"Primitives"}),(0,G.jsx)("p",{className:"soft",children:"Compose new controls with the same layout, geometry and motion as Slat."}),(0,G.jsx)("div",{className:"recipes",children:ah.map(o=>(0,G.jsxs)("article",{children:[(0,G.jsx)("h3",{children:(0,G.jsxs)("a",{href:"#primitives/"+Sa(o),children:[o," \u2197"]})}),(0,G.jsx)("p",{className:"soft",style:{paddingInline:12},children:dd[o]}),(0,G.jsx)("div",{className:"demo",children:(0,G.jsx)(uS,{name:o})})]},o))}),(0,G.jsx)(nt,{title:"Install",code:"npx shadcn add @slat/primitives"})]}):a?(0,G.jsx)(nh,{name:a}):n]})}_();var iu=(()=>{let e=7;return()=>(e=e*16807%2147483647)/2147483647})(),lh=e=>e[Math.floor(iu()*e.length)],h2=["North","Harbour","Olive","Paper","Stone","Linden","Copper","Maple","River","Salt","Field","Glass","Cedar","Union","Marble","Hazel","Signal","Quarry","Tidal","Ember"],g2=["Studio","Press","Gallery","Books","Theatre","Cafe","Records","School","Museum","Market"],uo=Array.from({length:1e4},(e,t)=>({value:`c${t}`,label:`${h2[t%20]} ${g2[Math.floor(t/20)%10]} ${Math.floor(t/200)+1}`,hint:lh(["Tirana","Durres","Vlore","Shkoder","Korce"])})),hd=Array.from({length:1e4},(e,t)=>{let n=10+Math.floor(iu()*490);return{id:`P-${1e4+t}`,customer:uo[Math.floor(iu()*400)].label,item:lh(["Poster 500 by 700","Programme, 24 pages","Postcard set","Book jacket","Menu, folded","Exhibition label"]),copies:n,total:Math.round(n*(1.4+iu()*5)),status:lh(["Queued","Printing","Shipped"]),due:new Date(Date.UTC(2027,0,4+Math.floor(iu()*80))).toISOString().slice(0,10)}}),gd=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((e,t)=>({label:e,value:[320,410,385,520,610,240,90][t]}));var d=U(Q(),1),{Button:st,Select:Cr,report:Cn}=ya,$o=e=>new Promise(t=>setTimeout(t,e)),bd=e=>`\u20AC${e.toLocaleString("en")}`,Wo=e=>new Date(e+"T00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),uh={Queued:"plain",Printing:"note",Shipped:"good"},hS=e=>{let t=Number(e.id.slice(2));return t>=2e4?-t:t},ch=e=>e.id,xS=[{id:"a",label:"Check files",start:0,ms:420,steps:[{id:"a1",label:"Fonts embedded",start:0,ms:90},{id:"a2",label:"Colors in range",start:90,ms:330}]},{id:"b",label:"Make plates",start:420,ms:1900},{id:"c",label:"Send to press 2",start:2320,ms:300,tone:"warn",detail:(0,d.jsx)("p",{children:"Press 2 was offline. Retried on press 1."})},{id:"d",label:"Send to press 1",start:2620,ms:540}],gS=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?void 0:e.includes("@")?"Finish the part after the @":"Add an @, like mara@example.com",dh={who:"",mail:"",copies:0,paper:"",extras:[],span:{from:"",to:""},how:"",street:"",people:[]};function fh({start:e=dh,onDone:t,onAddCustomer:n}){let[a,l]=(0,$.useState)(e),o=i=>r=>l(s=>({...s,[i]:r}));return(0,d.jsxs)(Cl,{label:"New order",submit:"Place order",ready:"Everything is in place",onSubmit:async()=>(await $o(900),t(a,uo.find(i=>i.value===a.who)?.label??""),"Placed"),children:[(0,d.jsxs)(tu,{title:"Who is it for",children:[(0,d.jsx)(gt,{name:"who",label:"Customer",value:a.who,hint:n?(0,d.jsxs)(d.Fragment,{children:["Not listed?"," ",(0,d.jsx)("button",{type:"button",className:"sl-term",onClick:n,children:"Add a customer"})]}):void 0,children:(0,d.jsx)(ao,{options:uo,value:a.who,onValueChange:o("who"),placeholder:"Search 10,000 names"})}),(0,d.jsx)(gt,{name:"mail",label:"Send the proof to",value:a.mail,check:gS,children:(0,d.jsx)(ye,{type:"email",value:a.mail,onChange:i=>o("mail")(i.target.value),placeholder:"mara@example.com"})})]}),(0,d.jsxs)(tu,{title:"What to print",children:[(0,d.jsx)(gt,{group:!0,name:"paper",label:"Paper",value:a.paper,children:(0,d.jsx)(Cr,{label:"Paper",options:Ln("Newsprint","Cotton","Card","Tracing"),value:a.paper,onValueChange:o("paper")})}),(0,d.jsx)(gt,{group:!0,name:"copies",label:"Copies",value:a.copies||"",children:(0,d.jsx)(ha,{label:"Copies",min:0,max:500,step:10,value:a.copies,onValueChange:o("copies")})}),(0,d.jsx)(gt,{group:!0,wide:!0,optional:!0,name:"extras",label:"Finishing",value:a.extras,children:(0,d.jsx)(pa,{label:"Finishing",options:Ln("Fold","Trim","Laminate","Round corners","Perforate","Number"),value:a.extras,onValueChange:o("extras")})})]}),(0,d.jsxs)(tu,{title:"When and where",children:[(0,d.jsx)(gt,{group:!0,name:"span",label:"Exhibition dates",value:a.span.from,children:(0,d.jsx)(yl,{fold:!0,label:"Exhibition dates",value:a.span,onValueChange:o("span"),min:"2027-01-01"})}),(0,d.jsx)(gt,{group:!0,name:"how",label:"Delivery",value:a.how,children:(0,d.jsx)(Cr,{label:"Delivery",options:Ln("Pick up","Courier"),value:a.how,onValueChange:o("how")})}),a.how==="Courier"&&(0,d.jsx)(gt,{wide:!0,name:"street",label:"Street and city",value:a.street,check:i=>i.trim().length<6?"Add the street and the city":void 0,children:(0,d.jsx)(ye,{value:a.street,onChange:i=>o("street")(i.target.value),placeholder:"Rruga Myslym Shyri 12, Tirana"})}),(0,d.jsx)(gt,{wide:!0,group:!0,optional:!0,name:"people",label:"Also tell",value:a.people,check:i=>i.some(r=>!r.name||gS(r.mail))?"Each person needs a name and an email":void 0,children:(0,d.jsx)(Fp,{name:"Person",add:"Add a person",items:a.people,onItemsChange:o("people"),blank:()=>({name:"",mail:""}),children:(i,r,s)=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(ye,{clearable:!1,"aria-label":`Name, person ${s+1}`,placeholder:"Name",value:i.name,onChange:u=>r({...i,name:u.target.value})}),(0,d.jsx)(ye,{clearable:!1,"aria-label":`Email, person ${s+1}`,type:"email",placeholder:"Email",value:i.mail,onChange:u=>r({...i,mail:u.target.value})})]})})})]})]})}function b2({open:e,onOpenChange:t,add:n}){let[a,l]=(0,$.useState)(!1);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(cr,{open:e,onOpenChange:t,title:"New order",children:(0,d.jsx)("div",{className:"formwrap",children:(0,d.jsx)(fh,{onAddCustomer:()=>l(!0),onDone:(o,i)=>{n({customer:i,copies:o.copies,due:o.span.from,item:"Poster 500 by 700"}),t(!1)}})})}),(0,d.jsx)(cr,{open:e&&a,onOpenChange:l,title:"Add a customer",children:(0,d.jsx)("div",{className:"formwrap",children:(0,d.jsx)(v2,{done:()=>l(!1)})})})]})}function v2({done:e}){let[t,n]=(0,$.useState)(""),[a,l]=(0,$.useState)(""),[o,i]=(0,$.useState)("");return(0,d.jsxs)(Cl,{label:"New customer",submit:"Save draft",onSubmit:()=>{Cn(`${t} saved as a draft.`),e()},children:[(0,d.jsx)(gt,{name:"name",label:"Name",value:t,children:(0,d.jsx)(ye,{"data-autofocus":!0,value:t,onChange:r=>n(r.target.value),placeholder:"Linden Press"})}),(0,d.jsx)(gt,{name:"city",label:"City",value:a,children:(0,d.jsx)(ye,{value:a,onChange:r=>l(r.target.value),placeholder:"Tirana"})}),(0,d.jsx)(gt,{wide:!0,optional:!0,name:"note",label:"Notes",value:o,hint:"Your order is still open behind this. Drag this panel right to go back.",children:(0,d.jsx)(gl,{value:o,onChange:r=>i(r.target.value)})})]})}var Ln=(...e)=>e.map(t=>({value:t,label:t}));function bS(e){let t=(0,$.useMemo)(()=>matchMedia(e),[e]),[n,a]=(0,$.useState)(t.matches);return(0,$.useEffect)(()=>{let l=()=>a(t.matches);return t.addEventListener("change",l),()=>t.removeEventListener("change",l)},[t]),n}function y2({go:e,density:t}){let[n,a]=(0,$.useState)(hd),[l,o]=(0,$.useState)("All"),[i,r]=(0,$.useState)(""),[s,u]=(0,$.useState)(new Set),[c,p]=(0,$.useState)(null),m=bS("(max-width: 640px)"),f=bS("(pointer: coarse)"),v=(0,$.useRef)(2e4),x=(0,$.useRef)(null);qs("k",()=>{!c&&!document.querySelector("dialog[open]")&&x.current?.showModal()});let N=b=>{o(b),u(new Set)},h=[{label:"New order",icon:(0,d.jsx)(Uo,{}),run:()=>p("new")},{label:"Press load",icon:(0,d.jsx)(ed,{}),run:()=>p("load")},{label:"Job log",icon:(0,d.jsx)(td,{}),run:()=>p("log")},...["All","Queued","Printing","Shipped"].map(b=>({label:b+" orders",icon:(0,d.jsx)($c,{}),run:()=>N(b)}))],g=uo.find(b=>b.value===i)?.label,S=(0,$.useMemo)(()=>n.filter(b=>(l==="All"||b.status===l)&&(!g||b.customer===g)),[n,l,g]),y=(0,$.useMemo)(()=>{let b={};for(let E of n)b[E.status]=(b[E.status]??0)+1;return b},[n]),w=b=>(b==="All"?n.length:y[b]??0).toLocaleString("en"),R=b=>{let E=n.filter(T=>b.has(T.id));a(n.filter(T=>!b.has(T.id))),u(new Set),Cn(`${b.size.toLocaleString()} ${b.size===1?"order":"orders"} removed.`,{undo:()=>a(T=>{let B=new Set(T.map(D=>D.id));return[...T,...E.filter(D=>!B.has(D.id))].sort((D,O)=>hS(D)-hS(O))})})},k=(b,E)=>{a(T=>T.map(B=>B.id===b?{...B,status:E}:B)),Cn(`${b} is now ${E.toLowerCase()}.`)},C=(0,$.useMemo)(()=>[{key:"id",header:"Order",width:"100px",sort:b=>b.id,cell:b=>(0,d.jsx)("b",{className:"strong",children:b.id})},{key:"customer",header:"Customer",width:"minmax(140px, 1fr)",sort:b=>b.customer,cell:b=>b.customer},{key:"item",header:"Item",width:"minmax(156px, 1.1fr)",sort:b=>b.item,cell:b=>(0,d.jsx)("span",{className:"soft",children:b.item})},{key:"status",header:"Status",width:"120px",sort:b=>b.status,cell:b=>(0,d.jsx)(rn,{tone:uh[b.status],children:b.status})},{key:"due",header:"Due",width:"88px",sort:b=>b.due,cell:b=>(0,d.jsx)("span",{className:"soft",children:Wo(b.due)})},{key:"copies",header:"Copies",width:"84px",num:!0,sort:b=>b.copies,cell:b=>b.copies},{key:"total",header:"Total",width:"108px",num:!0,sort:b=>b.total,cell:b=>bd(b.total)}],[]);return(0,d.jsxs)(oo,{title:"Orders",children:[(0,d.jsxs)("div",{className:"page orders",children:[(0,d.jsxs)("div",{className:"top",children:[(0,d.jsxs)("div",{children:[(0,d.jsxs)("div",{className:"studio",children:[(0,d.jsx)(ws,{}),"Press room"]}),(0,d.jsx)("h1",{children:"Orders"}),(0,d.jsx)("p",{className:"soft",role:"status",children:S.length===n.length?`${n.length.toLocaleString()} orders`:`${S.length.toLocaleString()} of ${n.length.toLocaleString()} orders`})]}),(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(ja,{label:"Find an action",icon:(0,d.jsx)(Ms,{}),onClick:()=>x.current?.showModal()}),(0,d.jsxs)("dialog",{className:"quick","aria-label":"Order commands",ref:x,onClick:b=>{b.target===b.currentTarget&&x.current?.close()},children:[(0,d.jsx)(lo,{label:"Order commands",placeholder:"Find an action or filter",rows:6,items:h.map(b=>({icon:b.icon,value:b.label,label:b.label,onSelect:()=>{x.current?.close(),b.run()}}))}),(0,d.jsx)(st,{tone:"quiet",onClick:()=>x.current?.close(),children:"Close"})]}),(0,d.jsx)(st,{className:"lesser",icon:(0,d.jsx)(ed,{}),onClick:()=>p(c==="load"?null:"load"),children:"Press load"}),(0,d.jsx)(st,{className:"lesser",icon:(0,d.jsx)(td,{}),onClick:()=>p(c==="log"?null:"log"),children:"Job log"}),(0,d.jsx)(st,{tone:"act",icon:(0,d.jsx)(Uo,{}),onClick:()=>p("new"),children:"New order"})]})]}),(0,d.jsxs)("div",{className:"filters",children:[(0,d.jsx)("fieldset",{className:"queue","aria-label":"Order status",children:["All","Queued","Printing","Shipped"].map(b=>(0,d.jsxs)("label",{children:[(0,d.jsx)("input",{type:"radio",name:"order-status",value:b,checked:l===b,onChange:()=>N(b)}),(0,d.jsx)("span",{children:b}),(0,d.jsx)("b",{children:w(b)}),(0,d.jsx)("i",{style:{width:b==="All"?"100%":(y[b]??0)/Math.max(1,n.length)*100+"%"}})]},b))}),(0,d.jsx)("div",{className:"who",children:(0,d.jsx)(ao,{label:"Customer",options:uo,value:i,onValueChange:b=>{r(b),u(new Set)},placeholder:"All customers"})}),i&&(0,d.jsx)(ja,{tone:"quiet",icon:(0,d.jsx)(on,{size:16}),label:"Clear customer",onClick:()=>{r(""),u(new Set)}})]}),(0,d.jsx)(yn,{open:s.size>0,className:"bulkfold",children:(0,d.jsxs)("div",{className:"bulk",children:[(0,d.jsxs)("strong",{children:[s.size.toLocaleString()," selected"]}),(0,d.jsx)(st,{icon:(0,d.jsx)(ad,{}),onRun:async()=>(await $o(1100),"Labels sent"),children:"Print labels"}),(0,d.jsx)(rd,{icon:(0,d.jsx)(Wi,{}),label:"Remove",question:`Remove ${s.size.toLocaleString()} ${s.size===1?"order":"orders"}?`,confirm:"Remove",onConfirm:()=>R(s)},n.length),(0,d.jsx)(st,{tone:"quiet",onClick:()=>u(new Set),children:"Deselect"})]})}),(0,d.jsx)("div",{className:"tablebox",children:(0,d.jsx)(Ya,{label:"Orders",rows:S,columns:C,rowKey:ch,selectable:!0,selected:s,onSelectedChange:u,height:"100%",compact:NS,minWidth:912,rowHeight:t==="spacious"?60:t==="compact"&&!f?40:52,detailHeight:m?178:112,empty:(0,d.jsx)(ba,{title:"No orders match",children:(0,d.jsx)("p",{children:"Try another status, or clear the customer."})}),detail:b=>(0,d.jsxs)("div",{className:"detail",children:[(0,d.jsxs)("p",{className:"soft",children:[b.copies," copies for ",b.customer,", due ",Wo(b.due),"."]}),(0,d.jsxs)("div",{children:[(0,d.jsx)(pl,{label:"Move to",items:["Queued","Printing","Shipped"].map(E=>({label:E,disabled:E===b.status,onSelect:()=>k(b.id,E)}))}),(0,d.jsx)(st,{icon:(0,d.jsx)(Wc,{}),onRun:async()=>{if(await $o(1e3),b.copies%3===0)throw new Error("Press 2 is offline");return"Proof sent"},children:"Send proof"}),(0,d.jsx)(rd,{icon:(0,d.jsx)(Wi,{}),label:"Remove",question:"Remove this order?",confirm:"Remove",onConfirm:()=>R(new Set([b.id]))})]})]})})})]}),(0,d.jsx)(b2,{open:c==="new",onOpenChange:b=>p(b?"new":null),add:b=>{let E=`P-${v.current++}`;a([{...b,id:E,status:"Queued",total:b.copies*3},...n]),o("All"),r(""),Cn(`${E} placed for ${b.customer}.`,{undo:()=>a(T=>T.filter(B=>B.id!==E))})}}),(0,d.jsx)(_s,{open:c==="load",onOpenChange:()=>p(null),title:"Press load",children:(0,d.jsxs)("div",{className:"stack wide",children:[(0,d.jsx)(Io,{title:"Sheets per day",data:gd,format:b=>`${b} sheets`}),(0,d.jsx)(ga,{label:"Press 1, blue plate",value:64}),(0,d.jsx)(ga,{label:"Press 2, connecting"}),(0,d.jsx)("p",{className:"soft",children:"The table beside this still works. Try selecting rows."}),(0,d.jsx)(st,{onClick:()=>e("components"),children:"See all components"})]})}),(0,d.jsx)(Ls,{open:c==="log",onOpenChange:()=>p(null),title:"Job log for P-10004",children:(0,d.jsx)(Sl,{label:"Job log",steps:xS})})]})}var oh=({kind:e})=>{let[t,n]=(0,$.useState)(!1),[a,l]=(0,$.useState)("Cotton"),[o,i]=(0,$.useState)("14:30"),[r,s]=(0,$.useState)(!1),u=ya[e],c=e==="Sheet"?"Paper stock":e==="Drawer"?"Pickup time":"Review proof";return(0,d.jsx)("div",{className:"mini proof-stage",children:(0,d.jsxs)(oo,{title:"Proof",children:[(0,d.jsxs)("div",{className:"minipage",children:[(0,d.jsxs)("div",{className:"proof-art","aria-hidden":!0,children:[(0,d.jsx)("i",{}),(0,d.jsx)("i",{}),(0,d.jsx)("i",{})]}),(0,d.jsxs)("div",{className:"proof-row",children:[(0,d.jsxs)("div",{children:[(0,d.jsx)("strong",{children:"Studio poster"}),(0,d.jsx)("small",{children:e==="Sheet"?a:e==="Drawer"?o:r?"Approved":"Proof 03"})]}),(0,d.jsxs)(st,{onClick:()=>n(!0),children:["Open ",e.toLowerCase()]})]})]}),(0,d.jsx)(u,{open:t,onOpenChange:n,title:c,children:e==="Sheet"?(0,d.jsx)(qo,{label:"Paper stock",options:[{label:"Cotton",hint:"300 gsm",value:"Cotton"},{label:"Tracing",hint:"90 gsm",value:"Tracing"},{label:"Card",hint:"250 gsm",value:"Card"}],value:a,onValueChange:l}):e==="Drawer"?(0,d.jsx)(Yo,{label:"Pickup time",value:o,onValueChange:i}):(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)("p",{className:"soft",children:"Studio poster \xB7 100 copies on cotton rag"}),(0,d.jsx)(st,{tone:"act",icon:(0,d.jsx)(qt,{}),onClick:()=>{s(!r),n(!1)},children:r?"Reopen proof":"Approve proof"})]})})]})})},S2=()=>{let[e,t]=(0,$.useState)(["Proof is ready.","The red looks heavy.","I can cut it by a tenth."]),[n,a]=(0,$.useState)(0);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"mini",children:(0,d.jsx)(Ws,{label:"Chat",count:e.length,children:e.map((l,o)=>(0,d.jsx)(Ka,{from:o%2?"Mara Hoti":"Press Room",side:o%2?"end":"start",children:l},o))})}),(0,d.jsx)(st,{onClick:()=>{t([...e,["Sounds good.","Sending it now.","Thank you."][n%3]]),a(n+1)},children:"Add a message"})]})},Sr=[{label:"Copy",icon:(0,d.jsx)(Es,{size:16}),onSelect:()=>Cn("Copied the order.")},{label:"Move",icon:(0,d.jsx)(Wc,{size:16}),onSelect:()=>Cn("Moved.")},{label:"Remove",icon:(0,d.jsx)(Wi,{size:16}),tone:"danger",onSelect:()=>Cn("Removed.",{undo(){}})}],C2={Accordion:()=>(0,d.jsx)(tr,{defaultValue:["a"],items:[{value:"a",label:"Delivery",content:"Bike courier, Thursday."},{value:"b",label:"Returns",content:"Send it back within 14 days."}]}),Alert:()=>(0,d.jsx)(ro,{title:"Press 2 is offline",tone:"warn",children:"Jobs are going to press 1."}),Picker:()=>(0,d.jsx)(bl,{label:"Paper",defaultValue:"Cotton",options:[["Newsprint","45 gsm"],["Cotton","300 gsm"],["Card","250 gsm"],["Tracing","90 gsm"],["Kraft","120 gsm"]].map(([e,t])=>({value:e,label:e,hint:t}))}),Sentence:()=>(0,d.jsx)(TS,{}),Tape:()=>(0,d.jsx)(ur,{label:"Copies",min:1,max:120,defaultValue:40}),"Alert Dialog":()=>(0,d.jsx)(zs,{icon:(0,d.jsx)(Wi,{}),label:"Delete 3 proofs",question:"Delete 3 proofs?",description:"These files will leave your review queue. You can undo this action.",confirm:"Delete",done:"3 proofs deleted",onConfirm:()=>$o(500),onUndo:()=>{}}),"Aspect Ratio":()=>(0,d.jsx)(Ks,{ratio:16/7,style:{background:"var(--sl-tint)",color:"var(--sl-act-ink)",borderRadius:18,display:"grid",placeItems:"center"},children:"16 by 7"}),Attachment:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)(gr,{name:"poster-final.pdf",size:"4.2 MB",onRemove:()=>Cn("File removed.")}),(0,d.jsx)(gr,{name:"cover.png",progress:62})]}),Avatar:()=>(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(Vn,{name:"Mara Hoti"}),(0,d.jsx)(Vn,{name:"Press Room"}),(0,d.jsx)(Vn,{name:"Ilir Dema"})]}),Badge:()=>(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(rn,{children:"Queued"}),(0,d.jsx)(rn,{tone:"note",children:"Printing"}),(0,d.jsx)(rn,{tone:"good",children:"Shipped"}),(0,d.jsx)(rn,{tone:"warn",children:"Late"})]}),Breadcrumb:()=>(0,d.jsx)(js,{items:[{label:"Shop",href:"#orders"},{label:"Orders",href:"#orders"},{label:"P-10004"}]}),Bubble:()=>(0,d.jsx)(hr,{children:"The red looks heavy."}),Button:()=>(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(st,{tone:"act",onRun:async()=>(await $o(900),"Saved"),children:"Save"}),(0,d.jsx)(st,{onRun:async()=>{throw await $o(700),new Error("No connection")},children:"Fail"}),(0,d.jsx)(ja,{icon:(0,d.jsx)(Uo,{}),label:"Add page",reveal:!0})]}),"Button Group":()=>(0,d.jsxs)(Ds,{label:"Align",children:[(0,d.jsx)(st,{children:"Left"}),(0,d.jsx)(st,{children:"Center"}),(0,d.jsx)(st,{children:"Right"})]}),Calendar:()=>(0,d.jsx)(jo,{defaultValue:"2027-01-14"}),Card:()=>(0,d.jsxs)(Jo,{title:"Cotton rag",style:{background:"var(--sl-sheet)"},children:[(0,d.jsxs)("div",{className:"stocks","aria-hidden":!0,children:[(0,d.jsx)("i",{}),(0,d.jsx)("i",{}),(0,d.jsx)("i",{})]}),(0,d.jsxs)("div",{className:"spec",children:[(0,d.jsx)("span",{children:"Soft, uncoated"}),(0,d.jsx)(rn,{children:"300 gsm"})]})]}),Carousel:()=>(0,d.jsx)(Xs,{label:"Papers",itemWidth:180,children:["Newsprint","Cotton rag","Card","Tracing"].map(e=>(0,d.jsx)(Jo,{title:e,children:(0,d.jsx)("span",{className:"soft",children:"Sample sheet"})},e))}),Chart:()=>(0,d.jsx)(Io,{title:"Sheets per day",data:gd,height:110}),Checkbox:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)(Sn,{defaultChecked:!0,hint:"One PDF by email",children:"Send a proof"}),(0,d.jsx)(Sn,{indeterminate:!0,children:"Some rows"})]}),"Code Block":()=>(0,d.jsx)(nt,{title:"Terminal",code:"npx shadcn add @slat/select"}),Collapsible:()=>(0,d.jsx)(er,{label:"Shipping notes",children:"Leave it with the front desk."}),Combobox:()=>(0,d.jsx)(ao,{label:"Customer",options:uo,defaultValue:"c42",rows:4}),Command:()=>(0,d.jsx)(lo,{label:"Commands",rows:4,placeholder:"Find an action or page",items:[{label:"Open orders",value:"orders",hint:"Page",icon:(0,d.jsx)($c,{}),onSelect:()=>{location.hash="orders"}},{label:"Install Slat",value:"install",hint:"Page",icon:(0,d.jsx)(Bp,{}),onSelect:()=>{location.hash="install"}},...Sr.map(e=>({...e,value:e.label,hint:"Proof"}))]}),"Context Menu":()=>(0,d.jsx)(Hs,{label:"Proof actions",items:Sr,children:(0,d.jsxs)("div",{tabIndex:0,className:"target",role:"group","aria-label":"Proof 3, right-click for actions",children:[(0,d.jsx)(Ns,{size:24}),(0,d.jsxs)("span",{children:["Proof 03.pdf",(0,d.jsx)("small",{children:"Right-click or tap the menu"})]}),(0,d.jsx)(ja,{icon:(0,d.jsx)(Up,{}),label:"Proof menu",onClick:e=>e.currentTarget.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0}))})]})}),"Data Table":()=>(0,d.jsx)(Ya,{label:"Recent orders",rows:E2,rowKey:ch,height:"calc(42px + 3 * var(--sl-table-row,48px))",minWidth:232,columns:w2,detail:e=>(0,d.jsxs)("p",{children:[e.copies," copies, due ",Wo(e.due)]}),detailHeight:48}),"Time Input":()=>(0,d.jsx)(Yo,{label:"Pickup time",defaultValue:"14:30"}),"Date Picker":()=>(0,d.jsx)(fr,{label:"Due",defaultValue:"2027-01-14"}),Dialog:()=>(0,d.jsx)(oh,{kind:"Dialog"}),Sheet:()=>(0,d.jsx)(oh,{kind:"Sheet"}),Drawer:()=>(0,d.jsx)(oh,{kind:"Drawer"}),Direction:()=>(0,d.jsx)(Zs,{dir:"rtl",children:(0,d.jsx)(Cr,{label:"\u062D\u062C\u0645",options:Ln("\u0635\u063A\u064A\u0631","\u0645\u062A\u0648\u0633\u0637","\u0643\u0628\u064A\u0631")})}),"Dropdown Menu":()=>(0,d.jsx)(pl,{label:"Actions",items:Sr}),Empty:()=>(0,d.jsx)(ba,{title:"No proofs yet",children:(0,d.jsx)("p",{children:"Upload a PDF to make the first one."})}),Field:()=>(0,d.jsx)(Ot,{label:"Name",hint:"As it appears on the label",children:(0,d.jsx)(ye,{defaultValue:"Linden Press",maxLength:30})}),"Hover Card":()=>(0,d.jsx)(As,{before:"Checked by ",label:"Mara Hoti",children:(0,d.jsx)(ea,{before:(0,d.jsx)(Vn,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),Input:()=>(0,d.jsxs)("div",{className:"stack pairs",children:[(0,d.jsx)(Ot,{label:"Email",error:"Add an @, like mara@example.com",children:(0,d.jsx)(ye,{defaultValue:"mara.example.com"})}),(0,d.jsx)(Ot,{label:"Password",children:(0,d.jsx)(ye,{type:"password",defaultValue:"linden-press",autoComplete:"off"})})]}),"Input Group":()=>(0,d.jsx)(ar,{"aria-label":"Price",defaultValue:"340",after:(0,d.jsx)("span",{children:"euro"})}),"Input OTP":()=>(0,d.jsx)(lr,{"aria-label":"Code",defaultValue:"402"}),Item:()=>(0,d.jsx)(ea,{before:(0,d.jsx)(Vn,{name:"Press Room"}),title:"Press Room",hint:"4 jobs waiting",after:(0,d.jsx)(st,{children:"Open"})}),Kbd:()=>(0,d.jsxs)("p",{children:[(0,d.jsx)(mr,{children:"Ctrl"})," ",(0,d.jsx)(mr,{children:"K"})," opens search"]}),Label:()=>(0,d.jsxs)("div",{className:"stack tightly",children:[(0,d.jsx)(Vs,{htmlFor:"lbl",children:"Copies"}),(0,d.jsx)(ye,{id:"lbl",defaultValue:"40"})]}),Marker:()=>(0,d.jsx)($s,{children:"Mara joined"}),Menubar:()=>(0,d.jsx)(Bs,{label:"File",menus:[{label:"File",items:Sr.slice(0,2)},{label:"Edit",items:Sr}]}),Message:()=>(0,d.jsx)(Ka,{from:"Mara Hoti",time:"14:02",children:"The red looks heavy."}),"Message Scroller":()=>(0,d.jsx)(S2,{}),"Native Select":()=>(0,d.jsx)(sr,{"aria-label":"City",options:Ln("Tirana","Durres","Vlore")}),"Navigation Menu":()=>(0,d.jsx)(Ps,{label:"Site",items:[{label:"Home",href:"#components",current:!0},{label:"Papers",links:[{label:"Cotton rag",href:"#components",hint:"300 gsm"},{label:"Card",href:"#components",hint:"250 gsm"}]},{label:"Help",href:"#install"}]}),Pagination:()=>(0,d.jsx)(dr,{pages:9}),Popover:()=>(0,d.jsx)(Go,{before:"Paper is ",label:"300 gsm",children:(0,d.jsx)("p",{children:"That is about as thick as a postcard."})}),Progress:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)(ga,{label:"Blue plate",value:64}),(0,d.jsx)(ga,{label:"Connecting"})]}),Questionnaire:()=>(0,d.jsx)(Qo,{onDone:()=>Cn("Answers saved."),defaultValue:{a:"Poster"},questions:[{id:"a",ask:"What are you printing?",options:Ln("Poster","Book","Card")},{id:"b",ask:"How soon?",options:Ln("This week","Next week","No rush")}]}),"Radio Group":()=>(0,d.jsx)(qo,{label:"Speed",defaultValue:"n",options:[{value:"n",label:"Normal",hint:"5 days"},{value:"f",label:"Fast",hint:"2 days, costs 20 euro more"}]}),Resizable:()=>(0,d.jsx)("div",{className:"mini",children:(0,d.jsx)(Gs,{label:"Panes",start:(0,d.jsx)("div",{className:"pane",children:"Files"}),end:(0,d.jsx)("div",{className:"pane",children:"Preview"})})}),"Scroll Area":()=>(0,d.jsx)(Fs,{label:"Notes",className:"sl-sheet passes",children:Array.from({length:9},(e,t)=>(0,d.jsxs)("p",{children:["Pass ",t+1," checked"]},t))}),Select:()=>(0,d.jsx)(Cr,{label:"Size",options:Ln("Small","Medium","Large"),defaultValue:"Medium"}),Separator:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)("span",{children:"Above"}),(0,d.jsx)(Is,{}),(0,d.jsx)("span",{children:"Below"})]}),Sidebar:()=>(0,d.jsx)("div",{className:"mini",children:(0,d.jsx)(Us,{label:"Example",defaultFolded:!1,groups:[{items:[{label:"Orders",href:"#orders"},{label:"Components",href:"#components",current:!0}]}]})}),Skeleton:()=>(0,d.jsxs)("div",{className:"stack",children:[(0,d.jsx)(Ko,{width:"60%"}),(0,d.jsx)(Ko,{}),(0,d.jsx)(Ko,{width:"80%"})]}),Slider:()=>(0,d.jsx)(ha,{label:"Copies",min:0,max:500,step:10,defaultValue:180}),Spinner:()=>(0,d.jsx)(Qs,{}),Switch:()=>(0,d.jsx)(Ft,{label:"Finish",off:"Matte finish",on:"Gloss finish"}),Table:()=>(0,d.jsxs)(Po,{"aria-label":"Papers",children:[(0,d.jsx)("thead",{children:(0,d.jsxs)("tr",{children:[(0,d.jsx)("th",{children:"Paper"}),(0,d.jsx)("th",{"data-num":!0,children:"Weight"})]})}),(0,d.jsxs)("tbody",{children:[(0,d.jsxs)("tr",{children:[(0,d.jsx)("td",{children:"Cotton rag"}),(0,d.jsx)("td",{"data-num":!0,children:"300 gsm"})]}),(0,d.jsxs)("tr",{children:[(0,d.jsx)("td",{children:"Card"}),(0,d.jsx)("td",{"data-num":!0,children:"250 gsm"})]})]})]}),Tabs:()=>(0,d.jsx)(Xo,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,d.jsx)("p",{children:"Second pass, three inks."})},{value:"d",label:"Delivery",content:(0,d.jsx)("p",{children:"Thursday morning."})},{value:"i",label:"Invoice",content:(0,d.jsx)("p",{children:"\u20AC340, due in 14 days."})}]}),Textarea:()=>(0,d.jsx)(Ot,{label:"Notes",children:(0,d.jsx)(gl,{defaultValue:"Keep the red light."})}),Toast:()=>(0,d.jsx)(st,{onClick:()=>Cn("Proof 4 moved to the archive.",{undo(){}}),children:"Report something"}),Toggle:()=>(0,d.jsx)(to,{defaultPressed:!0,children:"Show grid"}),Form:()=>(0,d.jsx)(fh,{start:{...dh,who:"c42",mail:"mara@example.com",paper:"Cotton",copies:180},onDone:(e,t)=>Cn(`Order placed for ${t}.`)}),"Multi Select":()=>(0,d.jsx)(pa,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:Ln("Fold","Trim","Laminate","Round corners","Perforate","Number","Punch holes","Wrap")}),"Multi Combobox":()=>(0,d.jsx)(rr,{label:"Customers",options:uo,defaultValue:["c42","c7","c301"],rows:4}),"Date Range":()=>(0,d.jsx)(yl,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}}),"Toggle Group":()=>(0,d.jsx)(ir,{label:"Inks",options:Ln("Blue","Red"),defaultValue:["Blue"]}),Tooltip:()=>(0,d.jsxs)("p",{children:["Weighs ",(0,d.jsx)(Rs,{text:"Grams per square metre",children:"300 gsm"}),", point at it"]}),Trace:()=>(0,d.jsx)(Sl,{label:"Job",steps:xS}),Typography:()=>(0,d.jsxs)(pr,{children:[(0,d.jsx)("h3",{children:"Keep the red light"}),(0,d.jsxs)("p",{children:["Heavy ink dries slowly. ",(0,d.jsx)("a",{href:"#install",children:"Read more"})]})]})},x2=(0,d.jsx)("svg",{className:"print",viewBox:"0 0 360 240","aria-hidden":"true",children:[0,1,2,3].map(e=>(0,d.jsx)("path",{fill:"currentColor",opacity:.12+e*.13,transform:`translate(${e*54} ${e*24})`,d:Xt([{x:0,y:0,w:132,h:76,r:38,k:50},{x:60,y:82,w:132,h:76,r:38,k:50}])},e))}),vS=({size:e=28})=>(0,d.jsx)("svg",{width:e,height:e,viewBox:"0 0 28 28","aria-hidden":"true",children:(0,d.jsx)("path",{fill:"currentColor",d:Xt([{x:1,y:3.5,w:18,h:10,r:5,k:7},{x:9,y:14.5,w:18,h:10,r:5,k:7}])})});function TS({big:e}){let[t,n]=(0,$.useState)(0),[a,l]=(0,$.useState)(""),[o,i]=(0,$.useState)([]),[r,s]=(0,$.useState)({from:"",to:""}),u=t>0&&a&&o.length>0&&r.from;return(0,d.jsxs)("div",{className:"order",children:[(0,d.jsxs)(Fo,{label:"Print order, as a sentence",children:["Print",(0,d.jsx)(Ia,{label:"Copies",placeholder:"how many",value:t?String(t):"",onValueChange:()=>{},children:(0,d.jsx)("div",{className:"blankpad",children:(0,d.jsx)(ha,{label:"Copies",min:0,max:500,step:10,value:t,onValueChange:n})})}),"posters on",(0,d.jsx)(Ia,{label:"Paper",placeholder:"which paper",value:a,onValueChange:l,options:[["cotton","300 gsm"],["newsprint","45 gsm"],["card","250 gsm"],["tracing paper","90 gsm"]].map(([c,p])=>({value:c,label:c,hint:p}))}),"then",(0,d.jsx)(Ia,{label:"Finishing",placeholder:"finish them",value:o,onValueChange:i,options:Ln("fold","trim","laminate","perforate")}),"and deliver",(0,d.jsx)(Ia,{label:"Delivery",placeholder:"on which days",value:r.from?r.from+r.to:"",say:()=>r.from===r.to?Wo(r.from):`${Wo(r.from)} to ${Wo(r.to)}`,onValueChange:()=>{},children:(0,d.jsx)("div",{className:"blankpad",children:(0,d.jsx)(yl,{value:r,onValueChange:s,min:"2027-01-01"})})})]}),(0,d.jsxs)("div",{className:"order-end",children:[(0,d.jsx)(st,{tone:"act",disabled:!u,onRun:async()=>(await $o(900),Cn("Your poster order was placed."),"Order placed"),children:"Place order"}),(0,d.jsx)("span",{children:u?"Reads right? Send it.":e?"Press the gray words to fill them in.":""})]})]})}function T2({go:e}){return(0,d.jsxs)("div",{className:"home",children:[(0,d.jsx)("section",{className:"hero",children:(0,d.jsxs)("div",{className:"in",children:[x2,(0,d.jsx)("h1",{children:"Choices that fit together"}),(0,d.jsx)("p",{children:"Slat is a React component library. Pick a paper or a quantity below and watch your choices join into a single shape."}),(0,d.jsx)("div",{className:"stagecard",children:(0,d.jsx)(TS,{big:!0})}),(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsxs)(st,{onClick:()=>e("components"),children:["Explore ",$t.length," components"]}),(0,d.jsx)(st,{tone:"quiet",onClick:()=>e("orders"),children:"Open the example app"})]})]})}),(0,d.jsx)("section",{className:"band",children:(0,d.jsxs)("div",{className:"in rules",children:[(0,d.jsxs)("article",{className:"r1",children:[(0,d.jsx)("h2",{children:"Selections take color"}),(0,d.jsx)("p",{children:"Select a finish, then drag across the others to add them."}),(0,d.jsxs)("div",{children:[(0,d.jsx)(pa,{label:"Finishing",defaultValue:["Fold","Trim","Number"],options:Ln("Fold","Trim","Laminate","Round corners","Perforate","Number")}),(0,d.jsx)(ha,{label:"Copies",max:500,step:10,defaultValue:220}),(0,d.jsx)(Ft,{label:"Send a proof",off:"Send a proof first",on:"Send a proof first",defaultChecked:!0})]})]}),(0,d.jsxs)("article",{className:"r2",children:[(0,d.jsx)("h2",{children:"Neighbors join"}),(0,d.jsx)("p",{children:"Pick a start and end date to join the days in between."}),(0,d.jsx)("div",{children:(0,d.jsx)(yl,{defaultValue:{from:"2027-01-14",to:"2027-01-26"}})})]}),(0,d.jsxs)("article",{className:"r3",children:[(0,d.jsx)("h2",{children:"What opens stays attached"}),(0,d.jsx)("p",{children:"Menus and lists grow out of the thing you pressed, as one shape. You never lose track of where something came from."}),(0,d.jsxs)("div",{className:"sl-group",children:[(0,d.jsx)(pl,{label:"Actions",icon:(0,d.jsx)(ad,{}),items:Sr}),(0,d.jsx)(Go,{before:"Checked by ",label:"Mara Hoti",children:(0,d.jsx)(ea,{before:(0,d.jsx)(Vn,{name:"Mara Hoti"}),title:"Mara Hoti",hint:"Color checks, press room"})}),(0,d.jsx)("div",{className:"w200",children:(0,d.jsx)(bl,{label:"Paper",placeholder:"Choose a paper",options:Ln("Newsprint","Cotton","Card","Tracing","Kraft")})})]})]})]})}),(0,d.jsx)("section",{className:"band tintband",children:(0,d.jsxs)("div",{className:"in formshow",children:[(0,d.jsxs)("div",{className:"say",children:[(0,d.jsx)("h2",{children:"Forms people finish"}),(0,d.jsx)("p",{children:"Every good answer joins the one before it. What\u2019s left stays gray, and a mistake stands apart in red with the fix in plain words."}),(0,d.jsxs)("ul",{children:[(0,d.jsx)("li",{children:"Errors wait until someone leaves the field"}),(0,d.jsx)("li",{children:"The footer names what\u2019s missing and takes you there"}),(0,d.jsx)("li",{children:"Fields can appear when they\u2019re needed: choose Courier"})]})]}),(0,d.jsx)(fh,{start:{...dh,who:"c42",mail:"mara@example.com",paper:"Cotton"},onDone:(t,n)=>Cn(`Order placed for ${n}.`)})]})}),(0,d.jsx)("section",{className:"band",children:(0,d.jsxs)("div",{className:"in",children:[(0,d.jsx)("h2",{children:"Explore 10,000 orders"}),(0,d.jsx)("p",{className:"lead",children:"Sort a column, select a batch, or open a row for details."}),(0,d.jsxs)("div",{className:"work",children:[(0,d.jsx)("div",{className:"tablecard",children:(0,d.jsx)(Ya,{label:"Orders",rows:hd,columns:N2,rowKey:ch,selectable:!0,defaultSelected:new Set(["P-10002","P-10003","P-10004"]),height:"100%",minWidth:574,compact:NS,detailHeight:64,detail:t=>(0,d.jsxs)("p",{className:"soft",children:[t.copies," copies of ",t.item.toLowerCase(),", due ",Wo(t.due),"."]})})}),(0,d.jsxs)("div",{className:"sidecards",children:[(0,d.jsx)("div",{className:"card",children:(0,d.jsx)(Xo,{label:"Order",tabs:[{value:"p",label:"Proof",content:(0,d.jsx)("p",{children:"Second pass, three inks. Mara has checked the red."})},{value:"d",label:"Delivery",content:(0,d.jsx)("p",{children:"Bike courier, Thursday morning. Leave it with the front desk."})},{value:"i",label:"Invoice",content:(0,d.jsx)("p",{children:"\u20AC340, due in 14 days."})}]})}),(0,d.jsx)("div",{className:"card",children:(0,d.jsx)(Io,{title:"Sheets per day",data:gd,height:128})})]})]})]})}),(0,d.jsx)("section",{className:"band endband",children:(0,d.jsxs)("div",{className:"in",children:[(0,d.jsx)("h2",{children:"Take it apart. It\u2019s yours."}),(0,d.jsx)("p",{className:"lead",children:"React and TypeScript source in your project, one accent color to set, and nothing else to install."}),(0,d.jsxs)("div",{className:"endrow",children:[(0,d.jsx)(nt,{title:"Terminal",code:"npx shadcn add @slat/all"}),(0,d.jsx)(st,{onClick:()=>e("install"),children:"How to install"})]})]})})]})}var NS=e=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("b",{className:"strong",children:e.customer}),(0,d.jsx)(rn,{tone:uh[e.status],children:e.status}),(0,d.jsx)("span",{className:"soft",children:e.item}),(0,d.jsx)("span",{children:bd(e.total)})]}),N2=[{key:"id",header:"Order",width:"100px",sort:e=>e.id,cell:e=>(0,d.jsx)("b",{className:"strong",children:e.id})},{key:"c",header:"Customer",width:"minmax(130px, 1fr)",sort:e=>e.customer,cell:e=>e.customer},{key:"s",header:"Status",width:"116px",sort:e=>e.status,cell:e=>(0,d.jsx)(rn,{tone:uh[e.status],children:e.status})},{key:"t",header:"Total",width:"116px",num:!0,sort:e=>e.total,cell:e=>bd(e.total)}],E2=hd.slice(0,40),w2=[{key:"id",header:"Order",width:"96px",sort:e=>e.id,cell:e=>(0,d.jsx)("b",{className:"strong",children:e.id})},{key:"t",header:"Total",num:!0,sort:e=>e.total,cell:e=>bd(e.total)}],M2=()=>(0,d.jsxs)("div",{className:"page",children:[(0,d.jsxs)(pr,{children:[(0,d.jsx)("h1",{children:"Install"}),(0,d.jsxs)("p",{children:["Slat is source code you own. Host the ",(0,d.jsx)("code",{children:"registry"})," folder from the download anywhere, then point your project at it."]})]}),(0,d.jsxs)("div",{className:"steps",children:[(0,d.jsx)(nt,{title:"components.json",code:`"registries": {
  "@slat": "https://your-site.com/slat/{name}.json"
}`}),(0,d.jsx)(nt,{title:"Add components",code:`npx shadcn add @slat/select
npx shadcn add @slat/data-table
npx shadcn add @slat/all`}),(0,d.jsx)(nt,{title:"Your root layout",code:`import "@/components/slat/slat.css"

<body className="sl" data-density="default" data-finish="matte">`}),(0,d.jsx)(nt,{title:"Make it yours",code:`:root {
  --sl-hue: 155;
  --sl-chroma: .72;
  --sl-r-card: 22px;
}`}),(0,d.jsx)(nt,{title:"A form",code:cd("Form")}),(0,d.jsx)(nt,{title:"Rust engine, optional",code:`import { loadRustEngine } from "@/components/slat/core"

loadRustEngine(fetch("/engine.wasm"))`})]})]}),yS=["home","components","orders","install"],R2={home:"Overview",components:"Library",orders:"Example app",install:"Install"},ih=[["Violet",288,1],["Cobalt",264,1],["Rose",5,.95],["Orange",42,.85],["Green",155,.72],["Ink",270,0]],sh={get(){try{return JSON.parse(localStorage.getItem("slat")??"{}")}catch{return{}}},set(e){try{localStorage.setItem("slat",JSON.stringify(e))}catch{}}};function A2({saved:e}){let t=()=>location.hash.slice(1),[n,a]=(0,$.useState)(t),l=(0,$.useRef)(null),[o="",i=""]=n.split("/"),r=yS.includes(o)?o:Object.hasOwn(pd,o)?"components":"home",[s,u]=(0,$.useState)(()=>e.dark??(document.documentElement.dataset.theme?document.documentElement.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches)),[c,p]=(0,$.useState)(e.density??(e.tight?"compact":"default")),[m,f]=(0,$.useState)(e.finish??"matte"),[v,x]=(0,$.useState)(e.position??"bottom-right"),[N,h]=(0,$.useState)(!1),g=(0,$.useRef)(null),[S,y]=(0,$.useState)(ih.some(C=>C[0]===e.accent)?e.accent:"Violet");(0,$.useEffect)(()=>{let C=()=>a(t());return addEventListener("hashchange",C),()=>removeEventListener("hashchange",C)},[]),(0,$.useLayoutEffect)(()=>{l.current?.scrollTo(0,0)},[n]),(0,$.useLayoutEffect)(()=>{let C=document.documentElement;C.dataset.still="";let b=setTimeout(()=>{delete C.dataset.still},60);return()=>clearTimeout(b)},[s,S]),(0,$.useLayoutEffect)(()=>{let C=document.documentElement,[,b,E]=ih.find(T=>T[0]===S);C.dataset.theme=s?"dark":"light",C.dataset.density=c,C.dataset.finish=m,S==="Ink"?(C.dataset.accent="ink",C.style.removeProperty("--sl-hue"),C.style.removeProperty("--sl-chroma")):(delete C.dataset.accent,C.style.setProperty("--sl-hue",String(b)),C.style.setProperty("--sl-chroma",String(E))),window.claude?.hot?.snapshot?.(()=>({dark:s,density:c,finish:m,position:v,accent:S}))},[s,c,m,v,S]),(0,$.useEffect)(()=>{let C=new MutationObserver(()=>{let b=document.documentElement.dataset.theme;b&&u(b==="dark")});return C.observe(document.documentElement,{attributeFilter:["data-theme"]}),()=>C.disconnect()},[]);let w=C=>sh.set({...sh.get(),...C}),R=(0,$.useCallback)(C=>{location.hash=C},[]),k=(0,d.jsx)("span",{className:"swatch"});return(0,d.jsxs)("div",{className:"site","data-view":r,children:[(0,d.jsxs)("header",{className:"nav",children:[(0,d.jsxs)("a",{className:"logo",href:"#home","aria-label":"Slat, overview",children:[(0,d.jsx)(vS,{}),(0,d.jsx)("b",{children:"Slat"})]}),(0,d.jsxs)("nav",{"aria-label":"Main",className:"links",children:[(0,d.jsx)(We,{one:!0,at:r}),yS.map(C=>(0,d.jsx)("a",{href:`#${C}`,"data-fuse":C===r,"aria-current":C===r?"page":void 0,children:C==="orders"?(0,d.jsxs)(d.Fragment,{children:["Example",(0,d.jsx)("span",{className:"ex",children:"\xA0app"})]}):R2[C]},C))]}),(0,d.jsxs)("div",{className:"look",children:[(0,d.jsx)(ja,{ref:g,icon:(0,d.jsx)(ws,{size:20}),label:"Appearance","aria-expanded":N,"aria-haspopup":"dialog",onClick:()=>h(!N)}),(0,d.jsx)(ot,{anchor:g,open:N,onClose:()=>h(!1),copy:(0,d.jsx)(ws,{size:20}),align:"end",label:"Appearance",role:"dialog",focus:!0,children:(0,d.jsxs)("div",{className:"appearance",children:[(0,d.jsx)("strong",{children:"Density"}),(0,d.jsx)(Cr,{label:"Density",value:c,onValueChange:C=>{p(C),w({density:C})},options:["Compact","Default","Spacious"].map(C=>({value:C.toLowerCase(),label:C}))}),(0,d.jsx)("strong",{children:"Finish"}),(0,d.jsx)(Cr,{label:"Finish",value:m,onValueChange:C=>{f(C),w({finish:C})},options:[{value:"matte",label:"Matte"},{value:"glossy",label:"Glossy"}]}),(0,d.jsx)("strong",{children:"Notifications"}),(0,d.jsx)("div",{className:"positions",children:["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"].map(C=>(0,d.jsx)("button",{type:"button","aria-pressed":v===C,"aria-label":C.replace("-"," "),onClick:()=>{x(C),w({position:C}),Cn("Notifications appear here.")},children:(0,d.jsx)("i",{})},C))})]})}),(0,d.jsx)(pl,{iconOnly:!0,align:"end",label:`Accent color, ${S}`,icon:k,items:ih.map(([C,b,E])=>({label:C,icon:(0,d.jsx)("span",{className:"swatch",style:{"--h":b,"--c":E},"data-ink":C==="Ink"||void 0,"data-own":!0}),onSelect:()=>{y(C),w({accent:C})}}))}),(0,d.jsx)(ja,{icon:s?(0,d.jsx)(Vp,{}):(0,d.jsx)(Hp,{}),label:s?"Use light theme":"Use dark theme",onClick:()=>{u(!s),w({dark:!s})}})]})]}),(0,d.jsx)("main",{ref:l,children:r==="home"?(0,d.jsx)(T2,{go:R}):r==="components"?(0,d.jsx)(pS,{section:o,item:i,children:(0,d.jsx)(cS,{examples:C2,Mark:vS})},n):r==="orders"?(0,d.jsx)(y2,{density:c,go:R}):(0,d.jsx)(M2,{})}),(0,d.jsx)(Qp,{position:v})]})}Ap(Uint8Array.from(atob("AGFzbQEAAAABFwNgAAF/YAR/f31/AX9gB39/f399fX0AAwsKAAAAAAABAAAAAgUDAQAIBggBfwFBkPgfCwdFCwZtZW1vcnkCAAF4AAABdgABAXQAAgFrAAMBYwAEBHN0ZXAABQVib3hlcwAGBWh1bGxzAAcFY2VsbHMACAVmaWVsZAAJCsULCggAQYCIgIAACwgAQYCIgoAACwgAQYCIhIAACwgAQYCIhoAACwgAQYCIiIAAC7EEBQZ/AXsDfwJ7An1BACEEAkAgAUGAwAAgAUGAwABJGyIFIABNDQAgA0UNACAAQQJ0IQYgBSAAayIHQXxxIgggAGohCSACIAOzlSIC/RMhCkEAIQsgB0EESSEMA0AgACENAkACQCAMDQAgBiEBIAghDQNAIAFBgIiCgABqIgQgBP0AAgAiDiAKIAFBgIiEgABq/QACACABQYCIgIAAaiIE/QACACIP/eUBIAFBgIiGgABq/QACAP3mASAOIAFBgIiIgABq/QACAP3mAf3lAf3mAf3kASIO/QsCACAEIA8gCiAO/eYB/eQB/QsCACABQRBqIQEgDUF8aiINDQALIAkhDSAHIAhGDQELIA1BAnQhASAFIA1rIQ0DQCABQYCIgoAAaiIEIAQqAgAiECACIAFBgIiEgABqKgIAIAFBgIiAgABqIgQqAgAiEZMgAUGAiIaAAGoqAgCUIBAgAUGAiIiAAGoqAgCUk5SSIhA4AgAgBCARIAIgEJSSOAIAIAFBBGohASANQX9qIg0NAAsLIAtBAWoiCyADRw0ACyAAQQJ0IQFBACEEA0ACQAJAAkAgAUGAiIKAAGoiDSoCACICQwrXo7xeRQ0AIAJDCtejPF1FDQAgAUGAiISAAGoqAgAiECABQYCIgIAAaiILKgIAkyICQ28SAztdRQ0AIAJDbxIDu14NAQsgBEEBaiEEDAELIA1BADYCACALIBA4AgALIAFBBGohASAHQX9qIgcNAAsLIAQLCABBgIiKgAALCABBgLiKgAALCABBgPiLgAALxwYHAXsCfwF9AX8DewJ/BHsCQCADRQ0AIABBgAJLDQAgAUGACEsNACADIAJsQYCABEsNACACRQ0AIAT9E/0MAAAAAAAAgD8AAABAAABAQP3mASEHQQAhCANAIAggAmwhCSAIsyAElCAGkiEKQQAhCwNAIAcgC7MgBJQgBZL9E/3kASEM/QwAJHRJACR0SQAkdEkAJHRJIg0hDgJAIABFDQD9DAAkdEkAJHRJACR0SQAkdEkhDkGAiIqAACEPIAAhEANAIA4gD0EQav0JAgAiESAMIA/9CQIA/eUB/eABIA9BCGr9CQIA/eUB/eQBIhIgESAKIA9BBGoqAgCT/RP94AEgD0EMav0JAgD95QH95AEiE/3pAf0MAAAAAAAAAAAAAAAAAAAAACIU/egBIBIgFP3pASISIBL95gEiEiATIBT96QEiEyAT/eYBIhP95AH94wH9DOJ6FD/iehQ/4noUP+J6FD/95gEgEiAS/eYBIBMgE/3mAf3kAf3jAf3jAf0MPQrXPj0K1z49Ctc+PQrXPv3mAf3kAf3kASAR/eUBIhH96AEgD0EUav0JAgAiEiAOIBH95QH94AH95QEgFP3pASIUIBT95gEgEv3nAf0MAACAvgAAgL4AAIC+AACAvv3mAf3kASEOIA9BGGohDyAQQX9qIhANAAsLAkAgAUUNAP0MACR0SQAkdEkAJHRJACR0SSENQYC4ioAAIQ8gASEQA0AgDSAPQRBq/QkCACIUIAwgD/0JAgD95QH94AEgD0EIav0JAgD95QH95AEiEiAUIAogD0EEaioCAJP9E/3gASAPQQxq/QkCAP3lAf3kASIT/ekB/QwAAAAAAAAAAAAAAAAAAAAAIhH96AEgEiAR/ekBIhIgEv3mASISIBMgEf3pASIRIBH95gEiEf3kAf3jAf0M4noUP+J6FD/iehQ/4noUP/3mASASIBL95gEgESAR/eYB/eQB/eMB/eMB/Qw9Ctc+PQrXPj0K1z49Ctc+/eYB/eQB/eQBIBT95QH96AEhDSAPQRhqIQ8gEEF/aiIQDQALCyALIAlqQQJ0QYD4i4AAaiAOIA396QH9CwIAIAtBBGoiCyACSQ0ACyAIQQFqIgggA0cNAAsLCw=="),e=>e.charCodeAt(0)));var k2=(0,CS.createRoot)(document.getElementById("root")),rh=window.claude?.hot,SS=e=>k2.render((0,d.jsx)(A2,{saved:{...sh.get(),...e}}));rh?.ready?rh.ready(SS):SS(rh?.data);})();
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
