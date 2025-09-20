"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

// ✅ lucide icons that exist:
import {
  Menu,
  Info,
  Book,
  Heart,
  Phone,
  ChevronDown,
  X,
} from "lucide-react";

// ✅ mosque icon from react-icons:
import { FaMosque } from "react-icons/fa";

import { motion, AnimatePresence } from "framer-motion";

interface NavLink {
  name: string;
  href?: string;
  icon?: React.ElementType; // now optional
  dropdown?: {
    name: string;
    href: string;
  }[];
}

const navLinks: NavLink[] = [
  { name: "Home", href: "/", icon: FaMosque },
  { name: "About Us", href: "/about", icon: Info },
  {
    name: "Islamic Resources",
    icon: Book,
    dropdown: [
      { name: "Prayer Times", href: "/prayer-times" },
      { name: "Quran", href: "/quran" },
      { name: "Hadith", href: "/hadith" },
      { name: "Articles", href: "/articles" },
    ],
  },
  {
    name: "Community",
    // no icon here, it's fine now
    dropdown: [
      { name: "Events", href: "/events" },
      { name: "Volunteer", href: "/volunteer" },
      { name: "Donations", href: "/donate" },
    ],
  },
  { name: "Contact Us", href: "/contact", icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
<motion.nav
  initial={{ y: -80, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  className="fixed top-0 left-0 right-0 z-50 
    bg-gradient-to-r from-emerald-900 via-green-700 to-[#7DB92B] /* ✅ only green */
    backdrop-blur-sm border-b border-green-900 shadow-lg"
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-34">   {/* ✅ new height */}
      {/* Logo */}
      <Link href="/" className="text-2xl font-bold text-white flex items-center h-full">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center h-full"  /* ✅ keep centered */
        >
          Islam<span className="text-green-300">Connect</span> {/* ✅ changed yellow text to green */}
        </motion.span>
      </Link>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center space-x-8 h-full">
        {navLinks.map((link, index) => (
          <div
            key={link.name}
            className="relative group flex items-center h-full"
            onMouseEnter={() => setOpenDropdown(link.name)}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Link
                href={link.href || "#"}
                className="flex items-center gap-1 text-white group-hover:text-green-200 transition-colors duration-300 h-full"
              >
                {link.name}
                {link.dropdown && (
                  <ChevronDown className="w-4 h-4 mt-0.5 transition-transform duration-300 group-hover:rotate-180" />
                )}
              </Link>
            </motion.div>
            {/* dropdown stays same */}

                {link.dropdown && openDropdown === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25 }}
                    className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-xl p-3 w-56 z-50"
                  >
                    {link.dropdown.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-all"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop CTA buttons */}
          <motion.div
            className="hidden md:flex items-center space-x-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link href="/donate">
              <Button className="bg-yellow-400 hover:bg-yellow-500 text-green-900 shadow-lg">
                <Heart className="h-4 w-4 mr-1" />
                Donate
              </Button>
            </Link>
          </motion.div>

          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  className="text-white hover:text-yellow-200 p-2 rounded-lg transition-all"
                >
                  <Menu className="w-6 h-6" />
                </motion.button>
              </SheetTrigger>

              <AnimatePresence>
                {isOpen && (
                  <SheetContent
                    side="left"
                    className="w-[300px] sm:w-[350px] bg-emerald-900 border-r border-green-700 p-0"
                  >
                    <div className="flex items-center justify-between px-4 py-4 border-b border-green-700">
                      <span className="font-bold text-xl text-white">
                        IslamConnect
                      </span>
                      <motion.button
                        onClick={() => setIsOpen(false)}
                        whileHover={{ rotate: 90, scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                        className="p-2 rounded-full bg-green-800 hover:bg-green-700"
                      >
                        <X className="h-6 w-6 text-white" />
                      </motion.button>
                    </div>

                    <div className="flex flex-col space-y-4 px-4 mt-4">
                      {navLinks.map((link) => {
                        const IconComponent = link.icon;
                        return (
                          <motion.div
                            key={link.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4 }}
                          >
                            {link.dropdown ? (
                              <details className="group">
                                <summary className="flex items-center justify-between text-white p-3 rounded-lg cursor-pointer hover:bg-green-800">
                                  <div className="flex items-center space-x-3">
                                    {IconComponent && (
                                      <IconComponent className="h-5 w-5" />
                                    )}
                                    <span className="font-medium text-lg">
                                      {link.name}
                                    </span>
                                  </div>
                                  <ChevronDown className="h-5 w-5 transition-transform duration-300 group-open:rotate-180" />
                                </summary>
                                <div className="ml-10 mt-2 space-y-2">
                                  {link.dropdown.map((item, idx) => (
                                    <Link
                                      key={idx}
                                      href={item.href}
                                      onClick={() => setIsOpen(false)}
                                      className="block text-gray-300 hover:text-yellow-300 transition-colors duration-200"
                                    >
                                      {item.name}
                                    </Link>
                                  ))}
                                </div>
                              </details>
                            ) : (
                              <Link
                                href={link.href!}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center space-x-3 text-white hover:text-yellow-300 transition-colors duration-300 p-3 rounded-lg hover:bg-green-800"
                              >
                                {IconComponent && (
                                  <IconComponent className="h-5 w-5" />
                                )}
                                <span className="font-medium text-lg">
                                  {link.name}
                                </span>
                              </Link>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="flex flex-col space-y-3 px-4 pt-4 border-t border-green-700 mt-6">
                      <Link href="/donate">
                        <Button className="bg-yellow-400 hover:bg-yellow-500 text-green-900 w-full shadow-lg">
                          <Heart className="h-4 w-4 mr-1" />
                          Donate
                        </Button>
                      </Link>
                    </div>
                  </SheetContent>
                )}
              </AnimatePresence>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
