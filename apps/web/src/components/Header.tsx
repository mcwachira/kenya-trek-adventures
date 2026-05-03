"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();

  const navigation = [
    { name: t("nav.mountKenya"), href: "/mount-kenya" },
    { name: t("nav.safaris"), href: "/safaris" },
    { name: t("nav.dayTrips"), href: "/day-trips" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 w-full bg-white/95 dark:bg-brand-navy/95 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 xl:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link
              href="/"
              className="text-xl md:text-2xl font-bold gradient-text-teal"
            >
              Kenya Trek
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex space-x-8">
            {navigation.map((item) =>
              item.href.startsWith("#") ? (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    pathname === item.href
                      ? "text-brand-teal font-medium border-b-2 border-brand-orange"
                      : "text-foreground/80 hover:text-brand-teal"
                  }`}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    pathname === item.href
                      ? "text-brand-teal font-medium border-b-2 border-brand-orange"
                      : "text-foreground/80 hover:text-brand-teal"
                  }`}
                >
                  {item.name}
                </Link>
              ),
            )}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center space-x-4">
            <ThemeToggle />
            <LanguageSwitcher />
            <Link href="/contact">
              <Button className="bg-brand-orange hover:bg-brand-orange-dark text-white btn-orange-glow rounded-[--radius] px-5 py-2 font-semibold text-sm transition-all duration-200">
                {t("nav.bookNow")}
              </Button>
            </Link>
          </div>

          {/* Mobile: Book + Hamburger */}
          <div className="xl:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Link href="/contact" className="hidden sm:inline-flex">
              <Button
                size="sm"
                className="bg-brand-orange hover:bg-brand-orange-dark text-white btn-orange-glow rounded-[--radius] px-5 py-2 font-semibold text-sm transition-all duration-200"
              >
                {t("nav.bookNow")}
              </Button>
            </Link>
            <Link href="/contact" className="sm:hidden">
              <Button
                size="sm"
                className="bg-brand-orange hover:bg-brand-orange-dark text-white btn-orange-glow rounded-[--radius] px-3 py-2 font-semibold text-xs transition-all duration-200"
              >
                Book
              </Button>
            </Link>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <button className="text-muted-foreground hover:text-brand-teal p-2 transition-colors duration-200">
                  <Menu size={24} />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-card dark:bg-brand-navy border-border">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between py-4 border-b border-border">
                    <span className="text-xl font-bold gradient-text-teal">
                      Menu
                    </span>
                    <SheetClose asChild>
                      <button className="text-muted-foreground hover:text-brand-teal p-2 transition-colors duration-200">
                        <X size={24} />
                      </button>
                    </SheetClose>
                  </div>
                  <nav className="flex flex-col gap-2 py-6 flex-1">
                    {navigation.map((item) =>
                      item.href.startsWith("#") ? (
                        <a
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={`px-4 py-3 text-lg rounded-lg font-medium transition-colors ${
                            pathname === item.href
                              ? "text-brand-teal bg-brand-teal/10"
                              : "text-foreground/80 hover:text-brand-teal hover:bg-secondary dark:hover:bg-brand-navy-light"
                          }`}
                        >
                          {item.name}
                        </a>
                      ) : (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={`px-4 py-3 text-lg rounded-lg font-medium transition-colors ${
                            pathname === item.href
                              ? "text-brand-teal bg-brand-teal/10"
                              : "text-foreground/80 hover:text-brand-teal hover:bg-secondary dark:hover:bg-brand-navy-light"
                          }`}
                        >
                          {item.name}
                        </Link>
                      ),
                    )}
                  </nav>
                  <div className="py-4 border-t border-border space-y-4">
                    <Link href="/contact" onClick={() => setIsOpen(false)}>
                      <Button className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white btn-orange-glow rounded-[--radius] px-5 py-2 font-semibold text-sm transition-all duration-200">
                        {t("nav.bookNow")}
                      </Button>
                    </Link>
                    <div className="flex justify-center">
                      <LanguageSwitcher />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
