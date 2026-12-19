import type { ComponentProps } from "react";
import { textLinkClass } from "@/components/styles";
import { Link } from "@/i18n/navigation";

export type TextLinkHref = ComponentProps<typeof Link>["href"];

type TextLinkProps = {
  href: TextLinkHref;
  children: string;
};

export function TextLink({ href, children }: TextLinkProps) {
  return (
    <Link className={textLinkClass} href={href}>
      {children}
    </Link>
  );
}
