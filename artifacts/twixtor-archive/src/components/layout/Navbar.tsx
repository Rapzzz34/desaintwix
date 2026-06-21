import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { LogOut, LayoutDashboard, Heart, MessageSquare, User, Film, FolderOpen } from "lucide-react";
import Dock from "@/components/Dock";
import BubbleMenu from "@/components/BubbleMenu";
import Lottie from "lottie-react";
import searchAnim from "@assets/lottieflow-search-02-000000-easey_1781367392237.json";
import { useState } from "react";
import { DonationModal } from "@/components/DonationModal";
import { useDayNight } from "@/hooks/useDayNight";
import { motion, AnimatePresence } from "framer-motion";
import sunImg from "@assets/sun_nobg.png";
import moonImg from "@assets/moon_nobg.png";
import homeIconImg from "@assets/home3d_nobg.png";
import dividerImg from "@assets/divider_nobg.png";
import glassImg from "@assets/5d83ffd5d53db8a708e4367241421001_1782029767906.jpg";

function SearchIcon({ active }: { active: boolean }) {
  return (
    <Lottie
      animationData={searchAnim}
      loop={active}
      autoplay={active}
      style={{ width: 22, height: 22, filter: "invert(1)", opacity: active ? 1 : 0.6 }}
    />
  );
}

export function Navbar() {
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const [donationOpen, setDonationOpen] = useState(false);
  const tod = useDayNight();
  const isNight = tod === "night";

  const navLinks = [
    { href: "/",       label: "Home"   },
    { href: "/dramas", label: "Dramas" },
    { href: "/actors", label: "Actors" },
    { href: "/videos", label: "Browse" },
    { href: "/chat",   label: "Chat"   },
    { href: "/search", label: "Search" },
  ];

  const isSearchActive = location.startsWith("/search");

  const dockItems = [
    {
      icon: <img src={homeIconImg} alt="Home" style={{ width: 22, height: 22, objectFit: "contain" }} />,
      label: "Home",
      active: location === "/",
      onClick: () => setLocation("/"),
    },
    {
      icon: <FolderOpen size={18} />,
      label: "Kategori",
      active: location.startsWith("/dramas"),
      onClick: () => setLocation("/dramas"),
    },
    {
      icon: <SearchIcon active={isSearchActive} />,
      label: "Cari",
      active: isSearchActive,
      onClick: () => setLocation("/search"),
    },
    {
      icon: <MessageSquare size={18} />,
      label: "Chat",
      active: location.startsWith("/chat"),
      onClick: () => setLocation("/chat"),
    },
    {
      icon: user?.photoUrl ? (
        <img src={(user as any).photoUrl} alt={user.username} style={{ width: 22, height: 22, borderRadius: "50%", objectFit: "cover" }} />
      ) : (
        <User size={18} />
      ),
      label: user ? "Profil" : "Masuk",
      active: location.startsWith("/profile") || location.startsWith("/login"),
      onClick: () => setLocation(user ? "/profile" : "/login"),
    },
  ];

  const bubbleItems = [
    {
      label: "Home",
      onClick: () => setLocation("/"),
      hoverStyles: { bgColor: "rgba(255,255,255,0.1)", textColor: "#fff" },
    },
    {
      label: "Browse",
      onClick: () => setLocation("/videos"),
      hoverStyles: { bgColor: "rgba(192,132,252,0.2)", textColor: "#c084fc" },
    },
    {
      label: "Dramas",
      onClick: () => setLocation("/dramas"),
      hoverStyles: { bgColor: "rgba(244,114,182,0.2)", textColor: "#f472b6" },
    },
    {
      label: "Actors",
      onClick: () => setLocation("/actors"),
      hoverStyles: { bgColor: "rgba(56,189,248,0.2)", textColor: "#38bdf8" },
    },
    {
      label: "Chat",
      onClick: () => setLocation("/chat"),
      hoverStyles: { bgColor: "rgba(74,222,128,0.2)", textColor: "#4ade80" },
    },
    {
      label: "Search",
      onClick: () => setLocation("/search"),
      hoverStyles: { bgColor: "rgba(74,222,128,0.2)", textColor: "#4ade80" },
    },
    {
      label: "❤️ Support",
      onClick: () => setDonationOpen(true),
      hoverStyles: { bgColor: "rgba(236,72,153,0.2)", textColor: "#f472b6" },
    },
    ...(user
      ? [
          {
            label: user.role === "admin" ? "Admin" : "Profile",
            onClick: () => setLocation(user.role === "admin" ? "/admin" : "/profile"),
            hoverStyles: { bgColor: "rgba(251,146,60,0.2)", textColor: "#fb923c" },
          },
        ]
      : [
          {
            label: "Sign in",
            onClick: () => setLocation("/login"),
            hoverStyles: { bgColor: "rgba(255,255,255,0.12)", textColor: "#fff" },
          },
        ]),
  ];

  return (
    <>
      {/* ─── Desktop Header ─── */}
      <header className="hidden md:block sticky top-0 z-50 w-full border-b border-white/[0.05] bg-black/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-13 items-center px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
            <div className="flex flex-col leading-none">
              <span className="font-brand text-[15px] tracking-[0.12em] text-white group-hover:text-white/90 transition-colors">
                TWIXTOR
              </span>
              <span className="font-accent text-[9px] tracking-[0.35em] text-white/30 -mt-0.5">Archive</span>
            </div>
          </Link>

          <nav className="hidden md:flex ml-8 gap-1">
            {navLinks.map((link) => {
              const isActive = link.href === "/" ? location === "/" : location.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${
                    isActive
                      ? "text-white bg-white/8"
                      : "text-white/45 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/70" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={() => setDonationOpen(true)}
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all border border-pink-500/30 text-pink-400 hover:bg-pink-500/10 hover:border-pink-400/50 hover:text-pink-300"
            >
              <Heart className="h-3 w-3 fill-pink-400" />
              Support
            </button>
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors px-2.5 py-1.5 rounded-lg hover:bg-white/6"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Admin</span>
                  </Link>
                )}
                <Link
                  href="/profile"
                  className="hidden sm:flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors px-2.5 py-1.5 rounded-lg hover:bg-white/6"
                >
                  {(user as any).photoUrl ? (
                    <img src={(user as any).photoUrl} alt={user.username} className="w-5 h-5 rounded-full object-cover" />
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-[9px] font-bold text-white">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                  )}
                  {user.username}
                </Link>
                <button
                  onClick={logout}
                  className="hidden sm:flex items-center gap-1.5 text-xs text-white/30 hover:text-white transition-colors px-2.5 py-1.5 rounded-lg hover:bg-white/6"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden sm:block text-sm font-medium text-white/45 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="hidden sm:block text-sm font-bold bg-white hover:bg-white/90 text-black px-4 py-1.5 rounded-lg transition-colors"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ─── Mobile Header ─── */}
      <header className="md:hidden sticky top-0 z-50 w-full">
        {/* Main bar — 3-column flex, no absolute positioning */}
        <div
          className="flex items-center px-4 py-2"
          style={{
            background: isNight ? "rgba(0,0,0,0.92)" : "rgba(8,6,18,0.88)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
        >
          {/* Left: Home icon */}
          <Link href="/" className="flex-shrink-0">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center transition-transform active:scale-90"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.14)",
              }}
            >
              <img
                src={homeIconImg}
                alt="Home"
                style={{ width: 26, height: 26, objectFit: "contain", filter: isNight ? "grayscale(1) brightness(1.4)" : "none" }}
              />
            </div>
          </Link>

          {/* Center: Sun / Moon (inline, no absolute) */}
          <div className="flex-1 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {!isNight ? (
                <motion.img
                  key="sun"
                  src={sunImg}
                  alt="Sun"
                  initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotate: 30 }}
                  transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
                  style={{
                    width: 52, height: 52,
                    objectFit: "contain",
                    imageRendering: "pixelated",
                    filter: "drop-shadow(0 0 16px rgba(255,200,50,1)) drop-shadow(0 0 28px rgba(255,140,0,0.5))",
                  }}
                />
              ) : (
                <motion.img
                  key="moon"
                  src={moonImg}
                  alt="Moon"
                  initial={{ opacity: 0, scale: 0.5, rotate: 30 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotate: -30 }}
                  transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
                  style={{
                    width: 52, height: 52,
                    objectFit: "contain",
                    imageRendering: "pixelated",
                    filter: "drop-shadow(0 0 14px rgba(210,225,255,1)) drop-shadow(0 0 26px rgba(160,190,255,0.5))",
                  }}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Right: spacer aligning with fixed BubbleMenu */}
          <div className="flex-shrink-0 w-10 h-10" />
        </div>

        {/* Decorative divider — crop to center 28px to remove transparent padding */}
        <div
          style={{
            background: isNight ? "rgba(0,0,0,0.92)" : "rgba(8,6,18,0.88)",
            height: 28,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={dividerImg}
            alt=""
            style={{
              width: 300,
              height: 28,
              objectFit: "cover",
              objectPosition: "center center",
              display: "block",
              opacity: isNight ? 0.65 : 0.5,
              filter: isNight
                ? "invert(1) brightness(2.5)"
                : "invert(1) sepia(1) hue-rotate(255deg) saturate(1.8) brightness(0.85)",
            }}
          />
        </div>
      </header>

      {/* Mobile: BubbleMenu hamburger (top-right, fixed) */}
      <div className="md:hidden">
        <BubbleMenu
          hideLogo={true}
          useFixedPosition={true}
          menuBg={isNight ? "rgba(5,5,10,0.95)" : "rgba(12,12,18,0.88)"}
          menuContentColor="rgba(255,255,255,0.85)"
          menuAriaLabel="Open navigation"
          items={bubbleItems}
          animationEase="back.out(1.4)"
          animationDuration={0.38}
          staggerDelay={0.09}
        />
      </div>

      {/* Mobile Bottom Dock — full glass background bar */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-[400]"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        {/* Glass image layer */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${glassImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
            filter: isNight ? "grayscale(1) brightness(0.5)" : "brightness(0.35) saturate(1.4)",
          }}
        />
        {/* Blur overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: isNight
              ? "rgba(0,0,0,0.60)"
              : "rgba(10,6,28,0.55)",
            backdropFilter: "blur(22px)",
            WebkitBackdropFilter: "blur(22px)",
            borderTop: isNight
              ? "1px solid rgba(255,255,255,0.14)"
              : "1px solid rgba(168,85,247,0.25)",
          }}
        />

        {/* Custom nav items (no Dock component, so glass shows through) */}
        <div
          className="relative z-10 flex justify-around items-center"
          style={{ height: 64, paddingBottom: 6 }}
        >
          {dockItems.map((item, i) => (
            <button
              key={i}
              onClick={item.onClick}
              className="flex flex-col items-center gap-1 px-2 py-1 rounded-xl transition-all active:scale-90"
              style={{
                minWidth: 52,
                background: item.active
                  ? isNight ? "rgba(255,255,255,0.12)" : "rgba(168,85,247,0.18)"
                  : "transparent",
                border: item.active
                  ? isNight ? "1px solid rgba(255,255,255,0.18)" : "1px solid rgba(168,85,247,0.3)"
                  : "1px solid transparent",
              }}
            >
              <div
                style={{
                  color: item.active
                    ? isNight ? "#fff" : "#c084fc"
                    : isNight ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.5)",
                }}
              >
                {item.icon}
              </div>
              <span
                className="text-[9px] font-semibold tracking-wide"
                style={{
                  color: item.active
                    ? isNight ? "#fff" : "#c084fc"
                    : isNight ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.4)",
                }}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Donation Modal */}
      <DonationModal open={donationOpen} onClose={() => setDonationOpen(false)} />
    </>
  );
}
