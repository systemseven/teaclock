import Link from "next/link";

export function Message({
  title,
  children,
  href = "/",
  action = "Back to the shop",
}: {
  title: string;
  children: React.ReactNode;
  href?: string;
  action?: string;
}) {
  return (
    <div className="wrap py-16">
      <h1 className="text-5xl">{title}</h1>
      <p className="mt-4 mb-8 max-w-prose text-xl">{children}</p>
      <Link href={href} className="btn">
        {action}
      </Link>
    </div>
  );
}
