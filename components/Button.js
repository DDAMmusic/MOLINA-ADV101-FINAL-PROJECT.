import Link from "next/link";

export default function Button({ href, label, primary }) {
  const style = primary ? "bg-blue-700 text-white" : "border border-current";
  return (
    <Link href={href} className={`inline-block rounded px-5 py-2 ${style}`}>
      {label}
    </Link>
  );
}
