import { useGetHome } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { VideoCard } from "@/components/video/VideoCard";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";
import { Link, useLocation } from "wouter";
import { Film, Users, Play, Music } from "lucide-react";
import Folder from "@/components/Folder";
import DomeGallery from "@/components/DomeGallery";
import Counter from "@/components/Counter";
import CardSwap, { Card } from "@/components/CardSwap";
import Carousel from "@/components/Carousel";
import BorderGlow from "@/components/BorderGlow";
import { useDayNight } from "@/hooks/useDayNight";
import { motion } from "framer-motion";
import sparkleImg from "@assets/sparkle_nobg.png";
import eyeImg from "@assets/eye_nobg.png";

const CATEGORIES = [
  { key: "kdrama",     label: "Kdrama",   color: "#a855f7" },
  { key: "cdrama",     label: "DraCin",   color: "#ec4899" },
  { key: "anime",      label: "Animasi",  color: "#3b82f6" },
  { key: "indo",       label: "IDrama",   color: "#22c55e" },
  { key: "series",     label: "Ydrama",   color: "#f59e0b" },
  { key: "film_barat", label: "Film Barat", color: "#6366f1" },
];

export default function Home() {
  const { data, isLoading } = useGetHome();
  const [, setLocation] = useLocation();
  const tod = useDayNight();
  const isNight = tod === "night";

  const posterUrls = (data?.featuredDramas ?? [])
    .map((d: any) => d.posterUrl)
    .filter(Boolean) as string[];

  const soloActorPhotos = ((data as any)?.featuredSoloActors ?? [])
    .map((a: any) => a.photoUrl)
    .filter(Boolean) as string[];

  const hasDomeGallery = posterUrls.length >= 3;
  const hasSoloGallery = soloActorPhotos.length >= 3;

  const videoItems = (data?.recentVideos ?? []).slice(0, 8).map((v: any) => ({
    id: v.id,
    title: v.title,
    description: v.dramaName ?? v.actorName ?? "Twixtor Clip",
    coverUrl: v.thumbnailUrl ?? null,
    icon: (
      <img
        src={eyeImg}
        alt="views"
        className="w-4 h-4 object-contain"
        style={{ filter: "invert(1)", opacity: 0.7 }}
      />
    ),
  }));

  const stats = data?.stats;
  const featuredDramas = data?.featuredDramas ?? [];

  /* ── night-mode accent helper ── */
  const nightStatBorder = "rgba(255,255,255,0.10)";
  const nightStatBg = "rgba(255,255,255,0.04)";
  const dayStatBg = "rgba(255,255,255,0.05)";

  return (
    <div
      className="min-h-screen text-foreground pb-24 md:pb-0 transition-colors duration-700"
      style={{ background: isNight ? "#000" : "hsl(var(--background))" }}
    >
      <Navbar />

      <main className="container mx-auto px-4 md:px-6 py-6 md:py-8">

        {/* ── Hero ── */}
        <div className="mb-6">
          <HandWrittenTitle title="TWIXTOR" subtitle="Archive" />

          {/* Stats + CardSwap row */}
          <div className="flex items-start justify-between gap-3 -mt-2">

            {/* Stats — stacked glass cards matching mockup */}
            {stats && (
              <div className="flex flex-col gap-2">
                {[
                  { icon: <Film className="h-3.5 w-3.5" />, label: "TOTAL DRAMAS", value: stats.totalDramas },
                  { icon: <Users className="h-3.5 w-3.5" />, label: "TOTAL ACTOR", value: stats.totalActors },
                  { icon: <Play className="h-3.5 w-3.5" />, label: "TOTAL CLIPS", value: stats.totalVideos },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-700"
                    style={{
                      background: isNight ? nightStatBg : dayStatBg,
                      border: `1px solid ${isNight ? nightStatBorder : "rgba(150,100,255,0.18)"}`,
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: isNight
                          ? "rgba(255,255,255,0.07)"
                          : "rgba(168,85,247,0.15)",
                        color: isNight ? "rgba(255,255,255,0.5)" : "rgba(192,132,252,0.8)",
                        border: `1px solid ${isNight ? "rgba(255,255,255,0.08)" : "rgba(168,85,247,0.2)"}`,
                      }}
                    >
                      {stat.icon}
                    </div>
                    <div>
                      <p
                        className="text-[8px] font-semibold uppercase tracking-widest mb-0.5"
                        style={{ color: isNight ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.3)" }}
                      >
                        {stat.label}
                      </p>
                      <Counter
                        value={stat.value}
                        places={[100, 10, 1]}
                        fontSize={14}
                        padding={1}
                        gap={1}
                        textColor={isNight ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0.9)"}
                        fontWeight={800}
                        gradientFrom="transparent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* CardSwap poster stack */}
            {featuredDramas.length >= 2 && (
              <div className="flex-shrink-0" style={{ width: 112, height: 158, position: "relative" }}>
                <CardSwap
                  width={100}
                  height={140}
                  cardDistance={22}
                  verticalDistance={28}
                  delay={4000}
                  pauseOnHover
                  skewAmount={4}
                  easing="elastic"
                  onCardClick={(i) => {
                    const drama = featuredDramas[i];
                    if (drama) setLocation(`/dramas/${drama.id}`);
                  }}
                >
                  {featuredDramas.slice(0, 4).map((drama: any) => (
                    <Card key={drama.id}>
                      {drama.posterUrl ? (
                        <img
                          src={drama.posterUrl}
                          alt={drama.name}
                          style={{ width: "100%", height: "100%", objectFit: "cover", filter: isNight ? "grayscale(0.5)" : "none" }}
                        />
                      ) : (
                        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "12px", gap: "6px" }}>
                          <Film style={{ width: 22, height: 22, color: "rgba(255,255,255,0.2)" }} />
                          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", textAlign: "center", lineHeight: 1.3 }}>{drama.name}</span>
                        </div>
                      )}
                    </Card>
                  ))}
                </CardSwap>
              </div>
            )}
          </div>
        </div>

        {/* ── Drama Gallery ── */}
        {hasDomeGallery && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-heading text-base font-semibold text-white">Drama Collection</h2>
              <Link href="/dramas" className="text-xs text-white/40 hover:text-white transition-colors">Lihat semua →</Link>
            </div>
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                height: "340px",
                border: `1px solid ${isNight ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.06)"}`,
              }}
            >
              <DomeGallery
                images={posterUrls}
                maxVerticalRotationDeg={11}
                minRadius={500}
                overlayBlurColor={isNight ? "#000000" : "#080808"}
                grayscale={isNight}
                imageBorderRadius="14px"
                openedImageBorderRadius="18px"
                openedImageWidth="220px"
                openedImageHeight="310px"
              />
            </div>
            <p className="text-center text-[10px] text-white/20 mt-1.5">Drag untuk menjelajahi</p>
          </section>
        )}

        {/* ── Kategori ── */}
        <section className="mb-12">
          <div className="relative">
            {/* Sparkle decoration */}
            <motion.img
              src={sparkleImg}
              alt=""
              className="absolute right-0 top-0 pointer-events-none"
              style={{
                width: 70,
                height: 70,
                objectFit: "contain",
                filter: isNight
                  ? "invert(1) brightness(1.5) opacity(0.5)"
                  : "brightness(1.2)",
                top: "-8px",
                right: "-8px",
              }}
              animate={{ rotate: [0, 8, -6, 0], scale: [1, 1.05, 0.97, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="flex items-center justify-between mb-4">
              <h2
                className="font-bouncy text-xl font-bold"
                style={{ color: isNight ? "#fff" : "#fff" }}
              >
                Kategori
              </h2>
              <Link href="/dramas" className="text-xs text-white/40 hover:text-white transition-colors">Lihat semua →</Link>
            </div>
          </div>

          {/* Horizontal scrollable folder row */}
          <div
            className="flex gap-4 overflow-x-auto pb-2"
            style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setLocation(`/dramas?category=${cat.key}`)}
                className="flex flex-col items-center gap-1.5 group flex-shrink-0"
                style={{ scrollSnapAlign: "start" }}
              >
                <div className="flex items-center justify-center" style={{ height: 80 }}>
                  <Folder
                    color={isNight ? "#888" : cat.color}
                    size={0.85}
                  />
                </div>
                <span
                  className="font-bouncy text-[11px] group-hover:text-white transition-colors"
                  style={{ color: isNight ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.6)" }}
                >
                  {cat.label}
                </span>
              </button>
            ))}
          </div>

          {/* Subtitle */}
          <p
            className="text-center text-sm mt-3 font-medium"
            style={{ color: isNight ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.4)" }}
          >
            Mempermudah akses dan menemukan koleksi dengan lebih cepat
          </p>
        </section>

        {/* ── Trending (Recent Clips carousel) ── */}
        {videoItems.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2
                className="font-bouncy text-xl font-bold"
                style={{ color: "#fff" }}
              >
                Trending
              </h2>
              <Link href="/videos" className="text-xs text-white/40 hover:text-white transition-colors">See all →</Link>
            </div>
            <div className="flex justify-start overflow-visible">
              <Carousel
                items={videoItems}
                baseWidth={Math.min(200, typeof window !== "undefined" ? window.innerWidth - 32 : 200)}
                autoplay
                autoplayDelay={3500}
                pauseOnHover
                loop
                round={false}
              />
            </div>
          </section>
        )}

        {/* ── KPOP / Solo Artists ── */}
        {hasSoloGallery && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Music className="h-3.5 w-3.5 text-white/40" />
                <h2
                  className="font-bouncy text-xl font-bold"
                  style={{ color: "#fff" }}
                >
                  KPOP
                </h2>
              </div>
              <Link href="/actors?tab=solo" className="text-xs text-white/40 hover:text-white transition-colors">Lihat semua →</Link>
            </div>
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                height: "300px",
                border: `1px solid ${isNight ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.06)"}`,
              }}
            >
              <DomeGallery
                images={soloActorPhotos}
                maxVerticalRotationDeg={9}
                minRadius={450}
                overlayBlurColor={isNight ? "#000000" : "#080808"}
                grayscale={isNight}
                imageBorderRadius="50%"
                openedImageBorderRadius="50%"
                openedImageWidth="200px"
                openedImageHeight="200px"
              />
            </div>
            <p className="text-center text-[10px] text-white/20 mt-1.5">Drag untuk menjelajahi</p>
          </section>
        )}

        {/* ── Popular Clips grid ── */}
        {(data?.popularVideos?.length ?? 0) > 0 && (
          <section className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-base font-semibold text-white">Popular Clips</h2>
              <Link href="/videos" className="text-xs text-white/40 hover:text-white transition-colors">See all →</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {data!.popularVideos!.map((video) => (
                <VideoCard key={video.id} video={video as any} />
              ))}
            </div>
          </section>
        )}

        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[9/16] rounded-xl bg-white/5 animate-pulse" />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
