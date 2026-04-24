"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition duration-500",
        "nav-readable",
        scrolled
          ? "border-b border-white/10 bg-[#071120]/85 shadow-2xl shadow-black/20 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center border border-[#C9A84C]/60 bg-[#C9A84C]/10 text-sm font-semibold text-[#C9A84C]">
            TFD
          </span>
          <span className="font-serif text-xl text-white">TFD Properties</span>
        </Link>
        <div className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm text-white/68 transition hover:text-[#C9A84C]",
                pathname === item.href && "text-[#C9A84C]",
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/listings" className="btn-ghost">
            Explore
          </Link>
          <Link href="/contact" className="btn-gold">
            Book Consultation 
          </Link>
        </div>
        <button
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="grid size-11 place-items-center border border-white/15 bg-white/5 text-white xl:hidden"
        >
          <Menu size={20} />
        </button>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#06101f]/96 backdrop-blur-xl xl:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-serif text-xl text-white">TFD Properties</span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid size-11 place-items-center border border-white/15 text-white"
              >
                <X size={20} />
              </button>
            </div>
            <div className="grid gap-3 px-5 pt-8">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.035 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/10 py-4 font-serif text-3xl text-white"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
