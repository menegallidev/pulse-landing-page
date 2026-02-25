"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { navItems } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isScrolled, setIsScrolled] = useState(false);

  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 6);
      if (y < 180) {
        setActiveSection("");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        threshold: [0.1, 0.25, 0.4],
        rootMargin: "-35% 0px -52% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent transition-all duration-300",
        isScrolled && "border-border/80 bg-background/85 backdrop-blur-xl",
      )}
    >
      <div className="container-shell flex h-16 items-center justify-between">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="focus-ring rounded-md">
          <span className="text-lg font-semibold tracking-tight text-foreground">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "focus-ring rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors",
                activeSection === item.id && "bg-primary/10 text-primary",
                activeSection !== item.id && "hover:bg-secondary hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="#final-cta" className={buttonVariants({ size: "sm" })}>
            Começar
          </Link>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {isMenuOpen ? (
        <div className="border-t border-border bg-background/95 pb-4 pt-2 backdrop-blur md:hidden">
          <nav className="container-shell flex flex-col gap-1" aria-label="Navegação mobile">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={closeMenu}
                className={cn(
                  "focus-ring rounded-lg px-3 py-2 text-sm text-muted-foreground",
                  activeSection === item.id ? "bg-primary/10 text-primary" : "hover:bg-secondary",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#final-cta"
              onClick={closeMenu}
              className={cn(buttonVariants({ className: "mt-2 w-full" }))}
            >
              Começar
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
