'use client';

import { useEffect, useState } from 'react';
import {
  Anchor,
  Menu,
  X,
  Search,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Ship,
  Bookmark,
  Command as CommandIcon,
  Inbox,
  Newspaper,
  GitCompare,
} from 'lucide-react';
import { useSite } from '@/store/site';
import type { CatalogData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Icon } from './icon';
import { ThemeToggle } from './theme-toggle';

export function Header({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const view = useSite((s) => s.view);
  const openRfq = useSite((s) => s.openRfq);
  const mobileNavOpen = useSite((s) => s.mobileNavOpen);
  const setMobileNav = useSite((s) => s.setMobileNav);
  const setSearchOpen = useSite((s) => s.setSearchOpen);
  const setSavedOpen = useSite((s) => s.setSavedOpen);
  const savedCount = useSite((s) => s.saved.length);
  const reqCount = useSite((s) => s.requests.length);
  const compareCount = useSite((s) => s.compare.length);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const s = catalog?.settings;
  const cats = catalog?.categories ?? [];

  const isActive = (name: string) => view.name === name;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* top bar */}
      <div className="hidden border-b border-white/10 bg-navy-deep text-mist md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs">
          <div className="flex items-center gap-5">
            {s?.phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-gold" />
                {s.phone}
              </span>
            )}
            {s?.email && (
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-gold" />
                {s.email}
              </span>
            )}
            {s?.hours && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" />
                {s.hours}
              </span>
            )}
          </div>
          <div className="inline-flex items-center gap-1.5 text-mist/80">
            <Ship className="h-3.5 w-3.5 text-gold" />
            <span>Worldwide marine spare parts supply & logistics</span>
          </div>
        </div>
      </div>

      {/* main nav */}
      <div
        className={`border-b border-mist bg-white/95 backdrop-blur transition-shadow ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 text-navy">
          {/* logo */}
          <button
            onClick={() => go({ name: 'home' })}
            className="flex items-center gap-2.5"
            aria-label="ABC Marine Spare Part home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-navy-deep to-navy text-gold shadow-md">
              <Anchor className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-base font-extrabold tracking-tight text-navy">
                ABC<span className="text-navy"> Marine</span>
              </span>
              <span className="hidden whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:block">
                Spare Part Supplier
              </span>
            </span>
          </button>

          {/* desktop nav */}
          <NavigationMenu className="ml-1 hidden xl:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  active={isActive('home')}
                  onClick={() => go({ name: 'home' })}
                >
                  Home
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[640px] grid-cols-2 gap-1 p-3">
                    {cats.slice(0, 8).map((c) => (
                      <button
                        key={c.id}
                        onClick={() => go({ name: 'catalog', category: c.slug })}
                        className="flex items-start gap-2.5 rounded-md p-2.5 text-left hover:bg-accent"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                          <Icon name={c.icon} className="h-4 w-4" />
                        </span>
                        <span className="flex flex-col">
                          <span className="text-sm font-semibold text-navy">{c.name}</span>
                          <span className="line-clamp-1 text-xs text-muted-foreground">
                            {c.description?.slice(0, 60)}
                          </span>
                        </span>
                      </button>
                    ))}
                    <button
                      onClick={() => go({ name: 'catalog' })}
                      className="col-span-2 mt-1 rounded-md bg-sand p-2.5 text-center text-sm font-semibold text-primary hover:bg-mist"
                    >
                      View all categories →
                    </button>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  active={isActive('services')}
                  onClick={() => go({ name: 'services' })}
                >
                  Services
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  active={isActive('insights')}
                  onClick={() => go({ name: 'insights' })}
                >
                  Insights
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  active={isActive('about')}
                  onClick={() => go({ name: 'about' })}
                >
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  active={isActive('contact')}
                  onClick={() => go({ name: 'contact' })}
                >
                  Contact
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={`${navigationMenuTriggerStyle()} flex-row gap-1.5`}
                  active={isActive('requests')}
                  onClick={() => go({ name: 'requests' })}
                >
                  <Inbox className="h-4 w-4" />
                  My Requests
                  {reqCount > 0 && (
                    <span className="ml-0.5 rounded-full bg-gold px-1.5 text-[10px] font-bold text-navy">
                      {reqCount}
                    </span>
                  )}
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* search (opens command palette) */}
          <button
            onClick={() => setSearchOpen(true)}
            className="relative ml-auto hidden h-9 items-center gap-2 rounded-full border border-mist bg-sand/40 px-3 text-sm text-navy/75 transition hover:border-gold/50 hover:bg-sand md:flex lg:w-40 xl:w-44"
            aria-label="Open quick search"
          >
            <Search className="h-4 w-4 shrink-0" />
            <span className="hidden flex-1 whitespace-nowrap text-left lg:inline">Search parts…</span>
            <kbd className="hidden rounded border border-mist bg-white px-1.5 text-[10px] font-medium text-navy/60 xl:inline">
              ⌘K
            </kbd>
          </button>

          {/* action buttons */}
          <div className="ml-auto flex items-center gap-0.5 md:ml-2">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              aria-label={`Compare (${compareCount})`}
              onClick={() => go({ name: 'compare' })}
            >
              <GitCompare className="h-5 w-5" />
              {compareCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-navy px-1 text-[10px] font-bold text-white dark:bg-white dark:text-navy">
                  {compareCount}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              aria-label={`My RFQ list (${savedCount})`}
              onClick={() => setSavedOpen(true)}
            >
              <Bookmark className="h-5 w-5" />
              {savedCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-navy">
                  {savedCount}
                </span>
              )}
            </Button>
            <ThemeToggle />
            <Button
              onClick={() => openRfq()}
              className="hidden h-9 bg-gold px-3 text-navy hover:brightness-95 sm:inline-flex"
            >
              Request a Quote
            </Button>
          </div>

          {/* mobile menu */}
          <Sheet open={mobileNavOpen} onOpenChange={setMobileNav}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] overflow-y-auto p-0">
              <div className="flex items-center justify-between border-b p-4">
                <span className="flex items-center gap-2 font-extrabold">
                  <Anchor className="h-5 w-5 text-gold" />
                  ABC Marine
                </span>
                <SheetClose asChild>
                  <Button variant="ghost" size="icon" aria-label="Close menu">
                    <X className="h-5 w-5" />
                  </Button>
                </SheetClose>
              </div>
              <div className="p-4">
                <button
                  onClick={() => {
                    setMobileNav(false);
                    setSearchOpen(true);
                  }}
                  className="relative mb-4 flex w-full items-center gap-2 rounded-md border border-border bg-muted/40 px-3 py-2.5 text-sm text-muted-foreground"
                >
                  <Search className="h-4 w-4" />
                  <span className="flex-1 text-left">Search parts…</span>
                  <kbd className="rounded border border-border bg-background px-1.5 text-[10px]">⌘K</kbd>
                </button>
                <nav className="flex flex-col gap-1">
                  <MobileLink active={isActive('home')} onClick={() => go({ name: 'home' })}>
                    Home
                  </MobileLink>
                  <MobileLink
                    active={isActive('catalog') && view.name === 'catalog' && !(view as any).category}
                    onClick={() => go({ name: 'catalog' })}
                  >
                    All Products
                  </MobileLink>
                  <div className="mt-2 px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Categories
                  </div>
                  {cats.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => go({ name: 'catalog', category: c.slug })}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
                    >
                      <Icon name={c.icon} className="h-4 w-4 text-primary" />
                      {c.name}
                    </button>
                  ))}
                  <div className="mt-2 px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Company
                  </div>
                  <MobileLink active={isActive('services')} onClick={() => go({ name: 'services' })}>
                    Services
                  </MobileLink>
                  <MobileLink active={isActive('insights')} onClick={() => go({ name: 'insights' })}>
                    <span className="inline-flex items-center gap-1.5">
                      <Newspaper className="h-4 w-4" /> Insights
                    </span>
                  </MobileLink>
                  <MobileLink active={isActive('compare')} onClick={() => go({ name: 'compare' })}>
                    <span className="inline-flex items-center gap-1.5">
                      <GitCompare className="h-4 w-4" /> Compare
                      {compareCount > 0 && (
                        <span className="rounded-full bg-navy px-1.5 text-[10px] font-bold text-white dark:bg-white dark:text-navy">
                          {compareCount}
                        </span>
                      )}
                    </span>
                  </MobileLink>
                  <MobileLink active={isActive('about')} onClick={() => go({ name: 'about' })}>
                    About Us
                  </MobileLink>
                  <MobileLink active={isActive('contact')} onClick={() => go({ name: 'contact' })}>
                    Contact
                  </MobileLink>
                  <MobileLink active={isActive('requests')} onClick={() => go({ name: 'requests' })}>
                    <span className="inline-flex items-center gap-1.5">
                      <Inbox className="h-4 w-4" /> My Requests
                      {reqCount > 0 && (
                        <span className="rounded-full bg-gold px-1.5 text-[10px] font-bold text-navy">
                          {reqCount}
                        </span>
                      )}
                    </span>
                  </MobileLink>
                </nav>
                <Button
                  className="mt-4 w-full bg-gold text-navy hover:brightness-95"
                  onClick={() => {
                    setMobileNav(false);
                    openRfq();
                  }}
                >
                  Request a Quote
                </Button>
                <Button
                  variant="outline"
                  className="mt-2 w-full"
                  onClick={() => {
                    setMobileNav(false);
                    setSavedOpen(true);
                  }}
                >
                  <Bookmark className="mr-2 h-4 w-4" /> My RFQ List
                  {savedCount > 0 && (
                    <span className="ml-1 rounded-full bg-gold px-1.5 text-[10px] font-bold text-navy">
                      {savedCount}
                    </span>
                  )}
                </Button>
                {s?.phone && (
                  <a
                    href={`tel:${s.phone.replace(/\s/g, '')}`}
                    className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-primary"
                  >
                    <Phone className="h-4 w-4" /> {s.phone}
                  </a>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function MobileLink({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-accent ${
        active ? 'bg-primary/10 text-primary' : ''
      }`}
    >
      {children}
    </button>
  );
}
