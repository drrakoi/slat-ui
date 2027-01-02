import { useState, type ReactNode } from "react"
import * as S from "../src"
import { link, names } from "./catalog"
import { Allocation, ProofCompare, RevisionField } from "./examples"

function StudioArt() {
  return (
    <svg
      viewBox="0 0 490 320"
      className="studio-art"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="translate(4 1)">
        <path d="M90 287q27-7 88-3m42-4q33-6 92 1m-252 14q17-3 43-2" strokeWidth="2.5" />
        <path d="M161 181q-5 32-37 48l-29 32m119-78q-11 44 23 81" strokeWidth="13" />
        <path
          fill="currentColor"
          d="M90 242q6 5 20 11l-9 18 26-3q22 0 23 13l-71 1q-4-7 11-40zm128 15 25-9 4 12q31-12 40 12l-58 7z"
        />
        <g transform="rotate(-11 173 148)">
          <path fill="currentColor" d="M83 66q44-6 141-1l19 143q-95-3-158 2z" />
          <path fill="var(--sl-sheet)" d="M98 54h142l16 144-151 2z" />
          <path fill="var(--sl-sheet)" d="M110 41q61 4 113-1l31 32q-3 64 6 112-79 6-143 0 2-69-7-143z" />
          <path d="m222 42 1 32 30-2" />
          <path d="M139 66h33m-32 13h17" strokeWidth="6" />
          <g fill="currentColor" stroke="none">
            <ellipse cx="180" cy="111" rx="5" ry="11" />
            <ellipse cx="211" cy="111" rx="5" ry="11" />
          </g>
          <path d="M175 133q17 27 40 1m-66-7-6 6m17-6-6 6m77-7-6 6" strokeWidth="3" />
        </g>
        <path d="M103 106Q72 77 46 117q-21 28 5 59" strokeWidth="10" />
        <path
          fill="var(--sl-sheet)"
          d="M55 163c-17-1-28 17-26 30 1 10 10 5 13-5-1 19 8 26 14 7 6 21 15 5 12-9 16 12 16-6 1-14z"
        />
        <path d="M259 142q50-6 67 24" strokeWidth="11" />
        <g transform="rotate(30 345 150)">
          <path fill="var(--sl-act)" d="M326 26q18-10 40 0l-1 196h-40z" />
          <path d="M337 54v161m17-156v158" strokeWidth="2.5" />
          <path fill="var(--sl-sheet)" d="M325 222l21 48 19-48-10-5-8 5-11-5z" />
          <path fill="currentColor" d="M338 252h15l-7 17z" />
          <path fill="var(--sl-sheet)" d="M326 46q24-5 40 1V26q-21-9-40 0z" />
          <path fill="currentColor" d="M326 25V14q2-12 21-11 16 1 19 10v13q-16-6-40-1z" />
        </g>
        <path
          fill="var(--sl-sheet)"
          d="M308 146q-2-13 13-12l15 2q13 5 10 12 18 11 6 18 9 10-4 13 2 11-14 8l-15-6q-12-4-15-18z"
        />
        <path d="m329 143 17 5m-18 8 22 9m-25 1 22 12" strokeWidth="3" />
        <path
          stroke="var(--sl-act)"
          strokeWidth="6"
          d="M284 256q65-19 101-2c19 8-63 11-55 21 6 7 72-4 107 3"
        />
        <path
          d="M80 60 57 43m41 1L88 20M65 80l-22-3M424 168l24-16m-12 39 31-3M308 67l4-22"
          strokeWidth="3.5"
        />
        <path
          fill="var(--sl-act)"
          stroke="var(--sl-act)"
          d="M411 91q6 27 29 30-24 5-29 30-4-26-27-30 24-4 27-30z"
        />
        <path fill="currentColor" d="M303 87q1 14 14 16-13 3-15 17-3-14-15-17 12-2 16-16z" />
      </g>
    </svg>
  )
}

const demos = [
  { name: "Sentence", label: "Print order", icon: S.PrinterIcon },
  { name: "Proof Compare", label: "Compare proofs", icon: S.EyeIcon },
  { name: "Allocation", label: "Split a run", icon: S.StackIcon },
  { name: "Revision Field", label: "Review edits", icon: S.FileIcon },
]
export function Overview({ children }: { children: ReactNode }) {
  const [current, set] = useState("Sentence")
  return (
    <section className="introduction">
      <div className="in">
        <div className="hero-copy">
          <div>
            <h1>
              Components <span>that fit together.</span>
            </h1>
            <p>A React library with joined selections, attached menus, and source code you can edit.</p>
            <div className="hero-actions">
              <a href="#components">
                Browse {names.length} components <span aria-hidden>→</span>
              </a>
              <a href="#install">Get started</a>
            </div>
          </div>
          <StudioArt />
        </div>
        <div className="workbench">
          <div className="demo-picker">
            <S.Select
              soft
              label="Try a component"
              value={current}
              onValueChange={set}
              options={demos.map(({ label, name, icon: Icon }) => ({
                label,
                value: name,
                icon: <Icon size={17} />,
              }))}
            />
            <a href={link(current)}>
              View docs <span aria-hidden>↗</span>
            </a>
          </div>
          <div className="stagecard">
            <div hidden={current !== "Sentence"}>{children}</div>
            <div hidden={current !== "Proof Compare"}>
              <ProofCompare />
            </div>
            <div hidden={current !== "Allocation"}>
              <Allocation />
            </div>
            <div hidden={current !== "Revision Field"}>
              <RevisionField />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
