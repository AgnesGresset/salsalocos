import { TextLink, type TextLinkHref } from "@/components/ui/text-link";

export type SiteLink = {
  href: TextLinkHref;
  label: string;
};

type LinkListProps = {
  items: readonly SiteLink[];
  label: string;
};

export function LinkList({ items, label }: LinkListProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-6">
        {items.map((item) => (
          <li key={item.label}>
            <TextLink href={item.href}>{item.label}</TextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
