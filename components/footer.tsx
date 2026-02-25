import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { footerColumns } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const socialLinks = [
  { label: "Twitter", href: "#", icon: Twitter },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "GitHub", href: "#", icon: Github },
  { label: "Instagram", href: "#", icon: Instagram },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-border/80 py-10 md:mt-24 md:py-14">
      <div className="container-shell space-y-8">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div className="space-y-3">
            <Link href="/" className="focus-ring inline-flex rounded-md text-lg font-semibold tracking-tight">
              {siteConfig.name}
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">{siteConfig.description}</p>
            <div className="flex items-center gap-2 pt-1">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="focus-ring rounded-sm text-sm text-muted-foreground hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator />

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. Todos os direitos reservados.</p>
          <p>Feito para portfólio com Next.js, Tailwind e UI minimalista.</p>
        </div>
      </div>
    </footer>
  );
}
