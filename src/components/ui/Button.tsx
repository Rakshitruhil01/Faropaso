import Link from "next/link";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";
export type ButtonSize = "md" | "lg";

interface Common {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}
type AsLink = Common & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

/** Buttons and button-styled links. 44px minimum target. Inside a band, tokens adapt automatically. */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  const cls = [styles.btn, styles[variant], size === "lg" ? styles.lg : "", className].filter(Boolean).join(" ");
  const arrowPath = "M5 15 15 5M7 5h8v8";
  const inner = (
    <>
      <span className={styles.label}>{children}</span>
      {variant === "primary" && "href" in rest && rest.href !== undefined ? (
        <span className={styles.arrow} aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={arrowPath} /></svg>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={arrowPath} /></svg>
        </span>
      ) : null}
    </>
  );
  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchor } = rest as Omit<AsLink, keyof Common>;
    const external = /^(https?:|mailto:|tel:)/.test(href);
    return external ? (
      <a className={cls} href={href} {...anchor}>{inner}</a>
    ) : (
      <Link className={cls} href={href} {...anchor}>{inner}</Link>
    );
  }
  const { type = "button", ...button } = rest as Omit<AsButton, keyof Common>;
  return <button className={cls} type={type} {...button}>{inner}</button>;
}
