import Image from "next/image";

/** Logo resmi Dug Press. */
export default function Logo({ title = "Dug Press" }: { title?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt={title}
      width={935}
      height={439}
      priority
      className="logo-img"
    />
  );
}
