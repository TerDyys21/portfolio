import { Text } from "./Text";

export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-sunken px-2.5 py-1 text-sm font-medium text-ink">
          <Text>{item}</Text>
        </li>
      ))}
    </ul>
  );
}
