import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full mt-stack-xl bg-background border-t border-primary/10">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-stack-lg gap-gutter max-w-full">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <span className="font-label-caps text-label-caps text-primary uppercase">Przemysław Kruk</span>
          <span className="font-label-caps text-label-caps text-on-surface-variant opacity-60">
            © 2024 Przemysław Kruk. All rights reserved.
          </span>
        </div>
        <div className="flex gap-gutter">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            Instagram
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            Facebook
          </a>
          <Link
            href="/#contact"
            className="font-label-caps text-label-caps text-primary font-bold hover:text-primary/70 transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
