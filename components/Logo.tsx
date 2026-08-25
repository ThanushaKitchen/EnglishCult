import { site } from "@/data/site";

export function Logo({ footer = false }: { footer?: boolean }) {
  return <span className={`brand-lockup${footer ? " brand-lockup-footer" : ""}`} aria-hidden="true">
    <span className="brand-emblem">
      <span className="brand-initials">EC</span>
      <span className="brand-bridge"><i/><i/><i/></span>
    </span>
    <span className="brand-words">
      <strong>{site.name}</strong>
      <small>English · Education · Excellence</small>
    </span>
  </span>;
}
