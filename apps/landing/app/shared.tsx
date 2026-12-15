import { profile as p } from "@/content/profile";

export function Stats() {
  return (
    <dl className="stats">
      {p.stats.map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Contacts() {
  return (
    <div className="contacts">
      {p.contacts.map(([name, url]) => (
        <a key={name} href={url}>
          {name} ↗
        </a>
      ))}
    </div>
  );
}
