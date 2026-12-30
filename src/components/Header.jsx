import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X, ChevronDown } from "lucide-react";
import secmentoLogo from "../assets/logo.png";

export default function Header({ activePage = "home" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [clickedKey, setClickedKey] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const headerRef = useRef(null);

  const navItems = [
    { name: "Home", href: "/index.html", key: "home" },
    { name: "About", href: "/about.html", key: "about" },
    { name: "Products", href: "/services.html#catalogue", key: "products" },
    { name: "Services", href: "/services.html", key: "services" },
    {
      name: "Use Cases",
      href: "/index.html#industries",
      key: "use-cases",
      dropdown: [
        { name: "Industries", href: "/index.html#industries", desc: "BFSI, SaaS, Telecom, Healthcare & PSU" },
      ],
    },
    { name: "Solutions", href: "/solutions.html", key: "solutions" },
    {
      name: "Platform",
      href: "/platform.html",
      key: "platform",
      dropdown: [
        { name: "Risk & Resilience", href: "/platform.html#risk-resilience", desc: "Risk register & Business Impact Analysis" },
        { name: "TPRM, SecOps & Privacy", href: "/platform.html#pillars", desc: "Vendor risk, cloud posture, GDPR & DPDP" },
        { name: "Integrations", href: "/platform.html#integrations", desc: "AWS, Azure, Jira, ServiceNow & APIs" },
        { name: "Onboarding", href: "/platform.html#onboarding", desc: "Launch in three steps & stay audit-ready" },
      ],
    },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const triggerClickAnim = (key) => {
    setClickedKey(key);
    setTimeout(() => setClickedKey(null), 420);
  };

  const toggleMobileSub = (key) => {
    setMobileExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSectionAnchorClick = (e, href) => {
    const [targetPath, hash] = href.split("#");
    if (!hash) return;

    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const normalizedTarget = targetPath.replace(/\/+$/, "") || "/";
    const isSamePage =
      currentPath === normalizedTarget ||
      (normalizedTarget === "/index.html" && currentPath === "/");

    if (isSamePage) {
      const targetEl = document.getElementById(hash);
      if (targetEl) {
        e.preventDefault();
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${hash}`);
      }
    }
  };

  return (
    <div
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`pointer-events-auto max-w-7xl mx-auto rounded-full border transition-all duration-300 backdrop-blur-md ${
          scrolled
            ? "bg-white/88 border-sky-200/90 shadow-[0_12px_34px_rgba(2,132,199,0.16)]"
            : "bg-white/80 border-sky-100/90 shadow-[0_6px_24px_rgba(15,23,42,0.08)]"
        }`}
      >
        <div className="px-5 sm:px-7 h-18 sm:h-[82px] flex items-center justify-between gap-3">
          {/* Left: Larger HD SecMento Logo */}
          <motion.a
            href="/index.html"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => triggerClickAnim("logo")}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
            className="flex items-center shrink-0"
          >
            <img
              src={secmentoLogo}
              alt="SecMento — Security Mentor"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </motion.a>

          {/* Center: Bold Animated Nav Links + Dropdowns */}
          <nav
            className="hidden lg:flex items-center gap-0.5"
            aria-label="Main Navigation"
          >
            {navItems.map((item, idx) => {
              const isActive = activePage === item.key;
              const hasDropdown = Boolean(item.dropdown?.length);
              const isOpen = openDropdown === item.key;
              const isClicked = clickedKey === item.key;

              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.key)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  {hasDropdown ? (
                    <motion.a
                      href={item.href}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.06 + idx * 0.04 }}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.93 }}
                      onClick={() => {
                        triggerClickAnim(item.key);
                        setOpenDropdown(null);
                      }}
                      className={`relative px-3.5 py-2 rounded-full text-sm font-bold transition-colors flex items-center gap-1 cursor-pointer ${
                        isActive || isOpen
                          ? "text-sky-700"
                          : "text-slate-800 hover:text-sky-600"
                      }`}
                    >
                      {(isActive || isOpen) && (
                        <motion.span
                          layoutId="activeNavPill"
                          className="absolute inset-0 rounded-full bg-sky-50/90 border border-sky-200/80 -z-10"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      {isClicked && (
                        <motion.span
                          initial={{ scale: 0.6, opacity: 0.7 }}
                          animate={{ scale: 1.35, opacity: 0 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="absolute inset-0 rounded-full bg-sky-300/40 pointer-events-none"
                        />
                      )}
                      <span>{item.name}</span>
                      <ChevronDown
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          triggerClickAnim(item.key);
                          setOpenDropdown(isOpen ? null : item.key);
                        }}
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-sky-600" : ""
                        }`}
                      />
                    </motion.a>
                  ) : (
                    <motion.a
                      href={item.href}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.06 + idx * 0.04 }}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.93 }}
                      onClick={(e) => {
                        triggerClickAnim(item.key);
                        handleSectionAnchorClick(e, item.href);
                      }}
                      className={`relative px-3.5 py-2 rounded-full text-sm font-bold transition-colors inline-flex items-center ${
                        isActive
                          ? "text-sky-700"
                          : "text-slate-800 hover:text-sky-600"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          className="absolute inset-0 rounded-full bg-sky-50/90 border border-sky-200/80 -z-10"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      {isClicked && (
                        <motion.span
                          initial={{ scale: 0.6, opacity: 0.7 }}
                          animate={{ scale: 1.35, opacity: 0 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="absolute inset-0 rounded-full bg-sky-300/40 pointer-events-none"
                        />
                      )}
                      {item.name}
                    </motion.a>
                  )}

                  {/* Desktop Dropdown Menu */}
                  <AnimatePresence>
                    {hasDropdown && isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute left-1/2 -translate-x-1/2 pt-3 w-72 z-50"
                      >
                        <div className="rounded-2xl bg-white/95 backdrop-blur-lg border border-sky-100 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.22)] p-2 space-y-1">
                          {item.dropdown.map((sub) => (
                            <motion.a
                              key={sub.name}
                              href={sub.href}
                              whileHover={{ x: 4 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={(e) => {
                                handleSectionAnchorClick(e, sub.href);
                                setOpenDropdown(null);
                              }}
                              className="block px-3.5 py-2.5 rounded-xl hover:bg-sky-50/90 transition-colors"
                            >
                              <div className="text-sm font-bold text-slate-900">
                                {sub.name}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {sub.desc}
                              </div>
                            </motion.a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right: Animated CTA Button */}
          <div className="hidden lg:flex items-center shrink-0">
            <motion.a
              href="/contact.html"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-sky-600 transition-colors shadow-sm flex items-center gap-1.5"
            >
              Get a demo <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-slate-800 hover:bg-sky-50 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto lg:hidden mt-2 max-w-7xl mx-auto rounded-3xl bg-white/95 backdrop-blur-lg border border-sky-100 shadow-xl p-4 space-y-1.5"
          >
            {navItems.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length);
              const isExpanded = Boolean(mobileExpanded[item.key]);

              return (
                <div key={item.key}>
                  {hasDropdown ? (
                    <>
                      <div className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-bold text-slate-800 hover:bg-sky-50/80">
                        <a
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex-1 text-left"
                        >
                          {item.name}
                        </a>
                        <button
                          type="button"
                          onClick={() => toggleMobileSub(item.key)}
                          className="p-1 rounded-lg hover:bg-sky-100/70"
                          aria-label={`Toggle ${item.name} submenu`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? "rotate-180 text-sky-600" : ""
                            }`}
                          />
                        </button>
                      </div>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4 space-y-1"
                          >
                            {item.dropdown.map((sub) => (
                              <a
                                key={sub.name}
                                href={sub.href}
                                onClick={(e) => {
                                  handleSectionAnchorClick(e, sub.href);
                                  setMobileMenuOpen(false);
                                }}
                                className="block px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-sky-50 hover:text-sky-700"
                              >
                                {sub.name}
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <motion.a
                      href={item.href}
                      whileTap={{ scale: 0.97 }}
                      onClick={(e) => {
                        handleSectionAnchorClick(e, item.href);
                        setMobileMenuOpen(false);
                      }}
                      className={`block px-4 py-2.5 rounded-2xl text-sm font-bold transition-colors ${
                        activePage === item.key
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-800 hover:bg-sky-50/80 hover:text-sky-600"
                      }`}
                    >
                      {item.name}
                    </motion.a>
                  )}
                </div>
              );
            })}
            <div className="pt-2 mt-2 border-t border-slate-100">
              <a
                href="/contact.html"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-sky-600 transition-colors flex items-center justify-center gap-1.5"
              >
                Get a demo <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
