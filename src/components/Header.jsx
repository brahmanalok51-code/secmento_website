import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Bot,
} from "lucide-react";
import secmentoLogo from "../assets/logo.png";

const PRODUCTS_MEGA_MENU = [
  {
    key: "governance",
    label: "Governance",
    href: "/services.html#governance",
    items: [
      {
        name: "Policy Management",
        desc: "Author, version and attest policies",
        href: "/policy-management.html",
      },
      {
        name: "Access Reviews",
        desc: "Periodic least-privilege campaigns",
        href: "/access-reviews.html",
      },
      {
        name: "Governance Frameworks",
        desc: "Shared controls across standards",
        href: "/governance-frameworks.html",
      },
      {
        name: "Executive Reporting",
        desc: "Board-ready posture snapshots",
        href: "/executive-reporting.html",
      },
    ],
  },
  {
    key: "risk",
    label: "Risk",
    href: "/services.html#risk",
    items: [
      {
        name: "Risk Register & Treatment",
        desc: "Score, treat and track risk",
        href: "/risk-register-treatment.html",
      },
      {
        name: "Business Impact Analysis (BIA)",
        desc: "Know what matters most",
        href: "/business-impact-analysis.html",
        badge: "NEW",
      },
      {
        name: "IT & Cyber Risk",
        desc: "Technical risk, in one place",
        href: "/it-cyber-risk.html",
      },
      {
        name: "Third-Party Risk (TPRM)",
        desc: "Vendor risk, end to end",
        href: "/third-party-risk.html",
        badge: "NEW",
      },
    ],
  },
  {
    key: "compliance",
    label: "Compliance",
    href: "/services.html#compliance",
    items: [
      {
        name: "Continuous Controls Monitoring",
        desc: "Automated & manual test cadence",
        href: "/continuous-controls-monitoring.html",
      },
      {
        name: "Control Mapping",
        desc: "Map once across ISO, SOC 2 & DPDP",
        href: "/control-mapping.html",
      },
      {
        name: "Evidence Vault",
        desc: "Versioned proof linked to controls",
        href: "/evidence-vault.html",
      },
      {
        name: "Export-ready Packs",
        desc: "One-click auditor handovers",
        href: "/export-ready-packs.html",
      },
    ],
  },
  {
    key: "audit",
    label: "Audit",
    href: "/services.html#audit",
    items: [
      {
        name: "Internal & External Audits",
        desc: "Scope, sample and sign off",
        href: "/internal-external-audits.html",
      },
      {
        name: "Gap Findings",
        desc: "Track remediation to closure",
        href: "/gap-findings.html",
      },
      {
        name: "Audit Trail",
        desc: "Immutable timestamped history",
        href: "/audit-trail.html",
      },
      {
        name: "Readiness Assessments",
        desc: "Pre-certification gap checks",
        href: "/readiness-assessments.html",
      },
    ],
  },
  {
    key: "security-privacy",
    label: "Security & Privacy",
    href: "/services.html#security-privacy",
    items: [
      {
        name: "Vulnerability & Cloud Security",
        desc: "App scans & AWS/Azure/GCP CSPM",
        href: "/vulnerability-cloud-security.html",
      },
      {
        name: "Privacy by Design",
        desc: "GDPR & India DPDP workflows",
        href: "/privacy-by-design.html",
      },
      {
        name: "Incident & Breach Response",
        desc: "SLA triage & regulator clocks",
        href: "/incident-breach-response.html",
      },
      {
        name: "Trust Center",
        desc: "Shareable live security posture",
        href: "/trust-center.html",
      },
    ],
  },
];

export default function Header({ activePage = "home" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeMegaCategory, setActiveMegaCategory] = useState("governance");
  const [clickedKey, setClickedKey] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const [mobileMegaCat, setMobileMegaCat] = useState("governance");
  const headerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const navItems = [
    { name: "Home", href: "/index.html", key: "home" },
    { name: "About", href: "/about.html", key: "about" },
    {
      name: "Products",
      href: "/services.html",
      key: "products",
      megaMenu: true,
    },
    {
      name: "Use Cases",
      href: "/index.html#industries",
      key: "use-cases",
      dropdown: [
        {
          name: "Industries",
          href: "/index.html#industries",
          desc: "BFSI, SaaS, Telecom, Healthcare & PSU",
        },
      ],
    },
  ];

  const handleNavEnter = (key) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (key === "products" && openDropdown !== "products") {
      setActiveMegaCategory("governance");
    }
    setOpenDropdown(key);
  };

  const handleNavLeave = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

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

  const activeCategoryObj =
    PRODUCTS_MEGA_MENU.find((c) => c.key === activeMegaCategory) ||
    PRODUCTS_MEGA_MENU[0];

  return (
    <div
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-2 pointer-events-none"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      {/* Thin Top Strip Above Header */}
      <div className="pointer-events-auto w-full mb-1.5 flex items-center justify-center bg-sky-700 -mt-2">
        <div className="w-full bg-sky-600 text-white border border-sky-200/80 px-4 py-1 text-[11px] sm:text-xs font-medium tracking-wide text-center shadow-sm backdrop-blur-md truncate font-semibold">
          Built by a security & compliance team · AI-powered assessments,
          remediation & reporting · Human-in-the-loop · Evidence-backed, privacy
          by design.
        </div>
      </div>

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
              const hasDropdown = Boolean(item.dropdown?.length || item.megaMenu);
              const isOpen = openDropdown === item.key;
              const isClicked = clickedKey === item.key;

              return (
                <div
                  key={item.key}
                  className={item.megaMenu ? "static" : "relative"}
                  onMouseEnter={() => hasDropdown && handleNavEnter(item.key)}
                  onMouseLeave={() => hasDropdown && handleNavLeave()}
                >
                  {hasDropdown ? (
                    <motion.a
                      href={item.href}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06 + idx * 0.04,
                      }}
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
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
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
                          if (!isOpen && item.megaMenu) {
                            setActiveMegaCategory("governance");
                          }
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
                      transition={{
                        duration: 0.35,
                        delay: 0.06 + idx * 0.04,
                      }}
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
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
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

                  {/* Attractive Products Mega Menu */}
                  <AnimatePresence>
                    {item.megaMenu && isOpen && (
                      <motion.div
                        onMouseEnter={() => handleNavEnter(item.key)}
                        onMouseLeave={handleNavLeave}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="absolute left-0 right-0 top-full pt-3 z-50 before:content-[''] before:absolute before:-top-5 before:inset-x-0 before:h-5"
                      >
                        <div className="max-w-7xl mx-auto rounded-3xl bg-white/98 backdrop-blur-xl border border-sky-100 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.28)] overflow-hidden grid grid-cols-12">
                          {/* Left Category Column */}
                          <div className="col-span-3 border-r border-slate-100 bg-slate-50/70 p-3 space-y-1">
                            {PRODUCTS_MEGA_MENU.map((cat) => {
                              const isCatActive = cat.key === activeMegaCategory;
                              return (
                                <a
                                  key={cat.key}
                                  href={cat.href}
                                  onMouseEnter={() =>
                                    setActiveMegaCategory(cat.key)
                                  }
                                  onClick={(e) => {
                                    setActiveMegaCategory(cat.key);
                                    handleSectionAnchorClick(e, cat.href);
                                    setOpenDropdown(null);
                                  }}
                                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold border transition-colors cursor-pointer ${
                                    isCatActive
                                      ? "bg-sky-50 text-sky-700 shadow-xs border-sky-200/70"
                                      : "text-slate-700 border-transparent hover:bg-white hover:text-slate-900"
                                  }`}
                                >
                                  <span>{cat.label}</span>
                                  <ChevronRight
                                    className={`w-4 h-4 text-sky-600 transition-opacity ${
                                      isCatActive ? "opacity-100" : "opacity-0"
                                    }`}
                                  />
                                </a>
                              );
                            })}
                          </div>

                          {/* Middle Clickable Items Grid */}
                          <div className="col-span-6 p-5 grid grid-cols-2 gap-3 content-start min-h-[220px]">
                            {activeCategoryObj.items.map((sub) => (
                              <a
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className="group p-3.5 rounded-2xl border border-transparent hover:border-sky-200/80 hover:bg-sky-50/70 transition-colors"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                                    {sub.name}
                                  </span>
                                  {sub.badge && (
                                    <span className="px-2 py-0.5 text-[10px] font-extrabold tracking-wider uppercase rounded-md bg-sky-100 text-sky-700 border border-sky-200/80">
                                      {sub.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                  {sub.desc}
                                </p>
                              </a>
                            ))}
                          </div>

                          {/* Right Featured LOKO Card */}
                          <div className="col-span-3 p-3.5">
                            <div className="h-full rounded-2xl bg-gradient-to-br from-[#0b2a5b] via-[#0c5a7a] to-[#0f766e] p-4 text-white flex flex-col justify-between shadow-lg">
                              <div>
                                <div className="flex items-center justify-between mb-3">
                                  <span className="text-[10px] font-extrabold tracking-widest uppercase text-sky-200 inline-flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" />
                                    FEATURED
                                  </span>
                                  <span className="px-2 py-0.5 rounded-md bg-white text-slate-900 text-[10px] font-extrabold tracking-wider uppercase">
                                    NEW
                                  </span>
                                </div>

                                <div className="rounded-xl bg-white p-3 flex items-center justify-center gap-2.5 text-slate-900 shadow-sm mb-3.5">
                                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-teal-500 flex items-center justify-center text-white">
                                    <Bot className="w-5 h-5" />
                                  </div>
                                  <div className="text-left">
                                    <div className="text-xs font-extrabold tracking-tight">
                                      LOKO AI
                                    </div>
                                    <div className="text-[10px] text-slate-500 font-semibold">
                                      Copilot Active
                                    </div>
                                  </div>
                                </div>

                                <div className="text-base font-extrabold tracking-tight">
                                  LOKO
                                </div>
                                <div className="text-xs font-semibold text-sky-100 mt-0.5">
                                  Your GRC co-pilot
                                </div>
                                <p className="text-[11px] text-white/85 mt-2 leading-relaxed">
                                  Drafts policies, maps controls and flags gaps
                                  — human approves every decision.
                                </p>
                              </div>

                              <a
                                href="/loko.html"
                                onClick={() => setOpenDropdown(null)}
                                className="mt-4 w-full py-2.5 px-3 rounded-xl bg-white text-[#0b3b66] text-xs font-extrabold text-center hover:bg-sky-50 transition-colors shadow-sm"
                              >
                                Explore LOKO →
                              </a>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Standard Desktop Dropdown Menu */}
                  <AnimatePresence>
                    {item.dropdown && isOpen && (
                      <motion.div
                        onMouseEnter={() => handleNavEnter(item.key)}
                        onMouseLeave={handleNavLeave}
                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute left-1/2 -translate-x-1/2 pt-3 w-72 z-50 before:content-[''] before:absolute before:-top-5 before:inset-x-0 before:h-5"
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
              href="/contact.html#demo-form"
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
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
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
            className="pointer-events-auto lg:hidden mt-2 max-w-7xl mx-auto rounded-3xl bg-white/95 backdrop-blur-lg border border-sky-100 shadow-xl p-4 space-y-1.5 max-h-[80vh] overflow-y-auto"
          >
            {navItems.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length || item.megaMenu);
              const isExpanded = Boolean(mobileExpanded[item.key]);
              const activeMobileCatObj =
                PRODUCTS_MEGA_MENU.find((c) => c.key === mobileMegaCat) ||
                PRODUCTS_MEGA_MENU[0];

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
                        {isExpanded && item.megaMenu && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-3 pr-1 pb-2 space-y-2"
                          >
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {PRODUCTS_MEGA_MENU.map((cat) => (
                                <a
                                  key={cat.key}
                                  href={cat.href}
                                  onClick={(e) => {
                                    setMobileMegaCat(cat.key);
                                    handleSectionAnchorClick(e, cat.href);
                                    setMobileMenuOpen(false);
                                  }}
                                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                    mobileMegaCat === cat.key
                                      ? "bg-sky-600 text-white"
                                      : "bg-slate-100 text-slate-700"
                                  }`}
                                >
                                  {cat.label}
                                </a>
                              ))}
                            </div>
                            <div className="space-y-1">
                              {activeMobileCatObj.items.map((sub) => (
                                <a
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                                >
                                  {sub.name}
                                </a>
                              ))}
                              <a
                                href="/loko.html"
                                onClick={() => setMobileMenuOpen(false)}
                                className="block px-3 py-2 rounded-xl text-xs font-extrabold text-teal-700 bg-teal-50/80"
                              >
                                Explore LOKO →
                              </a>
                            </div>
                          </motion.div>
                        )}
                        {isExpanded && item.dropdown && (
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
                href="/contact.html#demo-form"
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
