import { Button } from "@/components/ui/button";
import { LanguageDropdown } from "@/components/language-dropdown";
import { ProgressLink } from "@/components/progress";
import { Heart, ShoppingCart } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="fixed top-0 left-0 z-20 w-full border-b border-black/10 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <ProgressLink
          href="#"
          className="flex items-center gap-2 text-lg font-bold tracking-normal text-[#1A3263]"
          aria-label="Loukdo home"
        >
          <span className="relative flex size-9 items-center justify-center rounded-full bg-[#1A3263] text-sm font-bold text-white shadow-sm ring-1 ring-[#1A3263]/20">
            L
          </span>
          Loukdo
        </ProgressLink>

        <NavigationMenu viewport={false} className="hidden md:flex">
          <NavigationMenuList className="gap-1">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                <ProgressLink
                  href={item.href}
                  className="inline-flex h-9 w-max items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium text-black/70 transition-all outline-none hover:bg-[#1A3263]/10 hover:text-[#1A3263] focus:bg-[#1A3263]/10 focus:text-[#1A3263] focus-visible:ring-3 focus-visible:ring-[#1A3263]/30"
                >
                  {item.label}
                </ProgressLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <LanguageDropdown />
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="text-black/70 hover:bg-[#1A3263]/10 hover:text-[#1A3263]"
          >
            <ProgressLink href="#wishlist" aria-label="Wishlist">
              <Heart />
            </ProgressLink>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="text-black/70 hover:bg-[#1A3263]/10 hover:text-[#1A3263]"
          >
            <ProgressLink href="#cart" aria-label="Cart">
              <ShoppingCart />
            </ProgressLink>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="hidden text-black/70 hover:bg-[#1A3263]/10 hover:text-[#1A3263] md:inline-flex"
          >
            <ProgressLink href="#signin">Sign in</ProgressLink>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-[#1A3263]/20 bg-[#1A3263] text-white hover:bg-[#1A3263]/90 hover:text-white"
          >
            <ProgressLink href="#get-started">Get Started</ProgressLink>
          </Button>
        </div>
      </div>

      <nav className="flex border-t border-black/10 px-4 py-2 md:hidden">
        <div className="mx-auto flex w-full max-w-sm items-center justify-between text-sm text-black/70">
          {navItems.map((item) => (
            <ProgressLink
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-1 hover:bg-[#1A3263]/10 hover:text-[#1A3263]"
            >
              {item.label}
            </ProgressLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
