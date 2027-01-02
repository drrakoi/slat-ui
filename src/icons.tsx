import type { ReactNode } from "react"

const make = (d: ReactNode) =>
  function Icon({ size = 18, className }: { size?: number; className?: string }) {
    return (
      <svg
        className={className ? `sl-ico ${className}` : "sl-ico"}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.15}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {d}
      </svg>
    )
  }
const p = (...d: string[]) => make(d.map((x) => <path key={x} d={x} />))
export const SearchIcon = /* @__PURE__ */ make(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.2 4.2" />
  </>,
)
export const PlusIcon = /* @__PURE__ */ p("M12 5v14", "M5 12h14")
export const CheckIcon = /* @__PURE__ */ p("m5 12.5 4.6 4.6L19 7.5")
export const CloseIcon = /* @__PURE__ */ p("M6 6l12 12", "M18 6 6 18")
export const ChevronIcon = /* @__PURE__ */ p("M9 5.8l5.1 4.9q1.4 1.3 0 2.6L9 18.2")
export const FirstIcon = /* @__PURE__ */ p("M5 5v14", "M18 6l-5 5q-1 1 0 2l5 5")
export const LastIcon = /* @__PURE__ */ p("M19 5v14", "M6 6l5 5q1 1 0 2l-5 5")
export const BackIcon = /* @__PURE__ */ p("M15 5.8l-5.1 4.9q-1.4 1.3 0 2.6l5.1 4.9")
export const DownIcon = /* @__PURE__ */ p("M5.8 9l4.9 5.1q1.3 1.4 2.6 0L18.2 9")
export const UpDownIcon = /* @__PURE__ */ p("m8 9.5 4-4 4 4", "m8 14.5 4 4 4-4")
export const SidebarIcon = /* @__PURE__ */ make(
  <>
    <rect x="3.5" y="5" width="17" height="14" rx="3.5" />
    <path d="M9.5 5v14" />
  </>,
)
export const TrayIcon = /* @__PURE__ */ p(
  "M4 13.5 6.3 6.6A2.3 2.3 0 0 1 8.5 5h7a2.3 2.3 0 0 1 2.2 1.6L20 13.5V17a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17z",
  "M4 13.5h4.2l1.3 2.3h5l1.3-2.3H20",
)
export const GridIcon = /* @__PURE__ */ make(
  <>
    <rect x="4" y="4" width="6.6" height="6.6" rx="2" />
    <rect x="13.4" y="4" width="6.6" height="6.6" rx="2" />
    <rect x="4" y="13.4" width="6.6" height="6.6" rx="2" />
    <rect x="13.4" y="13.4" width="6.6" height="6.6" rx="2" />
  </>,
)
export const DownloadIcon = /* @__PURE__ */ p("M12 4v11", "m7.5 10.8 4.5 4.5 4.5-4.5", "M5 19.5h14")
export const SunIcon = /* @__PURE__ */ make(
  <>
    <circle cx="12" cy="12" r="3.8" />
    <path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.2 1.2M17.2 17.2l1.2 1.2M5.6 18.4l1.2-1.2M17.2 6.8l1.2-1.2" />
  </>,
)
export const MoonIcon = /* @__PURE__ */ p("M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z")
export const TrashIcon = /* @__PURE__ */ p(
  "M4.5 7h15",
  "M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7",
  "m6.5 7 .8 11a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-11",
)
export const SendIcon = /* @__PURE__ */ p("M20 4 10.8 13.2", "M20 4l-5.6 16-3.6-6.8L4 9.6z")
export const GaugeIcon = /* @__PURE__ */ p("M5.2 17.5a8.5 8.5 0 1 1 13.6 0", "m12 13.5 3.4-4.2")
export const ListIcon = /* @__PURE__ */ p(
  "M9 6.5h11",
  "M9 12h11",
  "M9 17.5h11",
  "M4.6 6.5h.01",
  "M4.6 12h.01",
  "M4.6 17.5h.01",
)
export const CalendarIcon = /* @__PURE__ */ make(
  <>
    <rect x="4" y="5.5" width="16" height="14.5" rx="3.5" />
    <path d="M4 10.2h16M8.5 3.5v3.6M15.5 3.5v3.6" />
  </>,
)
export const PrinterIcon = /* @__PURE__ */ make(
  <>
    <path d="M7.5 8V5.5A1.5 1.5 0 0 1 9 4h6a1.5 1.5 0 0 1 1.5 1.5V8" />
    <path d="M7 16.5H6A2.5 2.5 0 0 1 3.5 14v-3.5A2.5 2.5 0 0 1 6 8h12a2.5 2.5 0 0 1 2.5 2.5V14a2.5 2.5 0 0 1-2.5 2.5h-1" />
    <rect x="7.5" y="13.5" width="9" height="6.5" rx="1.5" />
  </>,
)
export const PersonIcon = /* @__PURE__ */ make(
  <>
    <circle cx="12" cy="8.2" r="3.7" />
    <path d="M5 19.5c.8-3.3 3.6-5 7-5s6.200 1.700 7 5" />
  </>,
)
export const FileIcon = /* @__PURE__ */ p(
  "M13.5 3.500H8A2.500 2.500 0 0 0 5.500 6v12A2.500 2.500 0 0 0 8 20.500h8a2.500 2.500 0 0 0 2.500-2.500V8.500z",
  "M13.500 3.500v5h5",
)
export const CopyIcon = /* @__PURE__ */ make(
  <>
    <rect x="8.500" y="8.500" width="11.500" height="11.500" rx="3" />
    <path d="M15.500 5.200A2.500 2.500 0 0 0 13.300 4H6.500A2.500 2.500 0 0 0 4 6.500v6.800a2.500 2.500 0 0 0 1.200 2.200" />
  </>,
)
export const WarnIcon = /* @__PURE__ */ p(
  "M12 8.500v4.500",
  "M12 16.500h.01",
  "M10.200 4.800 3.300 16.700A2 2 0 0 0 5 19.700h14a2 2 0 0 0 1.700-3L13.800 4.800a2.100 2.100 0 0 0-3.600 0z",
)
export const ArrowDownIcon = /* @__PURE__ */ p("M12 5v14", "m6.500 13.500 5.500 5.500 5.500-5.500")
export const EyeIcon = /* @__PURE__ */ make(
  <>
    <path d="M2.800 12S6 5.800 12 5.800 21.200 12 21.200 12 18 18.200 12 18.200 2.800 12 2.800 12z" />
    <circle cx="12" cy="12" r="2.800" />
    <path className="slash" d="M4.500 19.500 19.500 4.500" />
  </>,
)
export const DropIcon = /* @__PURE__ */ p(
  "M12 3.500s6 6.300 6 10.500a6 6 0 0 1-12 0c0-4.200 6-10.500 6-10.500z",
)
export const MoreIcon = /* @__PURE__ */ p("M6 12h.01", "M12 12h.01", "M18 12h.01")

export const SlatsIcon = /* @__PURE__ */ make(
  <g fill="currentColor" stroke="none" transform="skewX(-10) translate(2 0)">
    <rect x="3" y="6" width="5" height="15" rx="2.5" opacity=".55" />
    <rect x="10" y="3" width="5" height="18" rx="2.5" />
    <rect x="17" y="3" width="5" height="12" rx="2.5" opacity=".75" />
  </g>,
)
export const StackIcon = /* @__PURE__ */ make(
  <>
    <path
      d="M3 8q-1-1 0-1.5l8-4q1-.5 2 0l8 4q1 .5 0 1.5l-8 4q-1 .5-2 0z"
      fill="currentColor"
      fillOpacity=".18"
    />
    <path d="m3 12 8 4q1 .5 2 0l8-4m-18 5 8 4q1 .5 2 0l8-4" />
  </>,
)
export const CommandIcon = /* @__PURE__ */ p(
  "M8.5 8.5h-3a3 3 0 1 1 3-3v13a3 3 0 1 1-3-3h13a3 3 0 1 1-3 3v-13a3 3 0 1 1 3 3z",
)
export const ReturnIcon = /* @__PURE__ */ p("M20 5v6q0 4-4 4H4", "m9 9-5 5q-1 1 0 2l5 5")
export const InfoIcon = /* @__PURE__ */ make(
  <>
    <rect x="3" y="3" width="18" height="18" rx="7" fill="currentColor" fillOpacity=".14" />
    <path d="M12 11v5m0-9v.2" />
  </>,
)
export const ClockIcon = /* @__PURE__ */ make(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 6.5V12l4 2.5" />
  </>,
)
export const GripIcon = /* @__PURE__ */ p(
  "M9 6h.01",
  "M15 6h.01",
  "M9 12h.01",
  "M15 12h.01",
  "M9 18h.01",
  "M15 18h.01",
)
export const HistoryIcon = /* @__PURE__ */ p(
  "M4 4.5v4.500h4.500",
  "M4.600 9A8.300 8.300 0 1 1 3.700 13",
  "M12 7.800V12l3 2",
)
