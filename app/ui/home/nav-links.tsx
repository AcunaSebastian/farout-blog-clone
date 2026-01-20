import Link from "next/link";

const link = [
  { name: "music", href: "/music" },
  { name: "film", href: "/film" },
  { name: "travel", href: "/travel" },
  { name: "art", href: "/art" },
];

export default function NavLinks() {
  return (
    <>
      {link.map((item) => (
        <div key={item.name} className="p-4">
          <Link href={item.href} className="cursor-pointer">
            <p className={`font-extrabold text-xl uppercase`}>{item.name}</p>
          </Link>
        </div>
      ))}
    </>
  );
}
