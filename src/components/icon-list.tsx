import { Icon, type IconName } from "@/components/icon";
import { TextLink } from "@/components/text-link";

interface Item {
  name: string;
  description: string;
  icon: IconName;
  url?: string;
}

export function IconList({ items }: { items: Item[] }) {
  return (
    <ul className="border-b border-rule">
      {items.map((item) => (
        <li
          key={item.name}
          className="grid grid-cols-[32px_minmax(0,1fr)] border-t border-rule py-4 sm:grid-cols-[36px_128px_minmax(0,1fr)]"
        >
          <Icon name={item.icon} />
          <span>
            {item.url ? (
              <TextLink href={item.url}>{item.name}</TextLink>
            ) : (
              item.name
            )}
          </span>
          <p className="col-start-2 text-soft sm:col-start-3">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
