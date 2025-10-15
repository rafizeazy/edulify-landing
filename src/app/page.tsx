"use client";

import React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sparkles,
  Menu,
  Star,
  Users,
  Shield,
  Laptop,
  PlayCircle,
  Code2,
  PenTool,
  Briefcase,
  Languages,
  Database,
  Megaphone,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

// -----------------------------------------------------------------------------
// DATA
// -----------------------------------------------------------------------------
const NAV = [
  { href: "#features", label: "Fitur" },
  { href: "#partners", label: "Partner" },
  { href: "#courses", label: "Kelas" },
  { href: "#about", label: "Tentang" },
  { href: "#contact", label: "Kontak" },
  { href: "#faq", label: "FAQ" },
];

const FEATURES = [
  {
    icon: <PlayCircle className="size-6" />,
    title: "Video & Quiz interaktif",
    desc: "Belajar lewat video singkat, kuis cepat, dan latihan terarah.",
  },
  {
    icon: <Users className="size-6" />,
    title: "Komunitas Belajar",
    desc: "Bergabung dengan komunitas untuk diskusi dan tantangan mingguan.",
  },
  {
    icon: <Shield className="size-6" />,
    title: "Aman & Nyaman",
    desc: "Privasi terjaga, tanpa iklan mengganggu, akses kapan saja.",
  },
  {
    icon: <Laptop className="size-6" />,
    title: "Responsif",
    desc: "Tampilan rapi dan ringan di HP maupun laptop.",
  },
];

const CATEGORIES = [
  { name: "Programming", courses: 124, icon: <Code2 className="size-6" /> },
  { name: "Design", courses: 78, icon: <PenTool className="size-6" /> },
  { name: "Business", courses: 56, icon: <Briefcase className="size-6" /> },
  { name: "Language", courses: 33, icon: <Languages className="size-6" /> },
  { name: "Data Science", courses: 64, icon: <Database className="size-6" /> },
  { name: "Marketing", courses: 41, icon: <Megaphone className="size-6" /> },
];

const TESTIMONIALS = [
  {
    name: "Rafi Imanullah",
    role: "Mahasiswa Informatika",
    quote:
      "Edulify bikin belajar konsisten. Materi terstruktur, progress jelas, UI rapi.",
  },
  {
    name: "Dewi Santika",
    role: "Guru SMK",
    quote: "Setup cepat. Kuis dan tugas harian memudahkan evaluasi siswa.",
  },
  {
    name: "Bima Pratama",
    role: "Frontend Developer",
    quote: "Komponen interaktifnya mantap. Lancar di perangkat low‑end.",
  },
  {
    name: "Rizky Maulana",
    role: "Data Analyst",
    quote: "Kelas Data Science‑nya ringkas dan to the point, langsung praktik.",
  },
];

const FAQS = [
  {
    q: "Edulify itu platform apa?",
    a: "Edulify adalah platform belajar online yang menyediakan berbagai kelas interaktif, komunitas diskusi, serta kemudahan mengelola materi dan progress belajar. Cocok untuk pelajar, mahasiswa, profesional, maupun guru.",
  },
  {
    q: "Bagaimana cara bergabung di Edulify?",
    a: "Cukup klik tombol Daftar, isi form singkat tanpa perlu upload dokumen apapun, lalu kamu bisa langsung mulai jelajahi materi gratis yang tersedia atau bergabung ke komunitas belajar.",
  },
  {
    q: "Apakah materi Edulify gratis?",
    a: "Sebagian besar materi dasar dan kelas komunitas dapat diakses gratis. Untuk kelas premium, biasanya tersedia promo atau diskon berkala dan bisa dibeli sesuai kebutuhan.",
  },
  {
    q: "Apakah Edulify aman untuk data saya?",
    a: "Ya, privasi dan keamanan pengguna menjadi prioritas kami. Data kamu disimpan secara terenkripsi, bebas iklan, dan tidak dibagikan ke pihak ketiga tanpa izin.",
  },
  {
    q: "Bisa diakses lewat HP atau harus laptop?",
    a: "Bisa diakses dari HP, tablet, maupun laptop. Seluruh fitur utama didesain responsif dan tetap ringan di semua perangkat.",
  },
  {
    q: "Apa keunggulan Edulify dibanding platform sejenis?",
    a: "Edulify menawarkan navigasi yang mudah, komunitas aktif, sistem progress tracking yang jelas, update materi berkala, serta tampilan yang modern dan nyaman digunakan.",
  },
];

// AUTH DIALOGS

import { Lock, User } from "lucide-react";

function AuthDialog({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const title = isSignup ? "Buat Akun" : "Masuk";
  const tagline = isSignup
    ? "Gabung bersama ribuan pembelajar, wujudkan karier impian!"
    : "Selamat datang kembali. Ayo lanjutkan petualangan belajarmu 🚀";
  const buttonText = isSignup ? "Daftar & Mulai Belajar" : "Masuk";

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className={
            isSignup
              ? "rounded-full bg-gradient-to-tr from-emerald-500 via-emerald-600 to-emerald-700 shadow-lg hover:shadow-xl transition-transform hover:-translate-y-0.5 text-white px-8 py-2 font-semibold text-base"
              : "rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 px-8 py-2 font-semibold text-base"
          }
          variant={isSignup ? "default" : "outline"}
        >
          {isSignup ? "Daftar" : "Masuk"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg rounded-2xl p-0 overflow-hidden">
        <div className="bg-gradient-to-br from-emerald-50 to-white p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold mb-1">
              {title} Edulify
            </DialogTitle>
            <DialogDescription className="text-base text-emerald-700 mb-6 font-medium">
              {tagline}
            </DialogDescription>
          </DialogHeader>
          <form
            className="grid gap-5"
            autoComplete="off"
            spellCheck={false}
            // onSubmit={} // Integrasi autentikasi ke API nanti
          >
            {isSignup && (
              <div className="grid gap-2">
                <Label
                  htmlFor="name"
                  className="font-semibold text-sm flex items-center gap-1"
                >
                  <User size={15} className="text-emerald-500" /> Nama Lengkap
                </Label>
                <Input
                  id="name"
                  placeholder="Nama lengkap kamu"
                  className="rounded-lg"
                  autoFocus
                  autoComplete="off"
                />
              </div>
            )}
            <div className="grid gap-2">
              <Label
                htmlFor="email"
                className="font-semibold text-sm flex items-center gap-1"
              >
                <Mail size={15} className="text-emerald-500" /> Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="namamu@email.com"
                className="rounded-lg"
                autoComplete="off"
              />
            </div>
            <div className="grid gap-2">
              <Label
                htmlFor="password"
                className="font-semibold text-sm flex items-center gap-1"
              >
                <Lock size={15} className="text-emerald-500" /> Kata Sandi
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Buat kata sandi unik"
                className="rounded-lg"
                autoComplete="off"
              />
            </div>
            <Button
              type="submit"
              className="mt-2 bg-emerald-600 hover:bg-emerald-700 transition font-semibold text-base py-2 rounded-xl shadow"
              size="lg"
            >
              {buttonText}
            </Button>
            {isSignup ? (
              <p className="text-xs text-muted-foreground mt-1 text-center">
                Dengan daftar, kamu menyetujui{" "}
                <a
                  href="/terms"
                  className="text-emerald-600 underline hover:font-semibold"
                >
                  Syarat & Ketentuan
                </a>{" "}
                dan{" "}
                <a
                  href="/privacy"
                  className="text-emerald-600 underline hover:font-semibold"
                >
                  Kebijakan Privasi
                </a>
                .
              </p>
            ) : (
              <p className="text-xs text-muted-foreground mt-1 text-center">
                Belum punya akun?{" "}
                <span className="text-emerald-600 font-semibold">
                  Daftar gratis sekarang
                </span>
              </p>
            )}
            <div className="flex items-center mt-4 gap-2 justify-center">
              <div className="h-px bg-emerald-100 flex-1" />
              <span className="text-xs text-muted-foreground">atau</span>
              <div className="h-px bg-emerald-100 flex-1" />
            </div>
            <Button
              type="button"
              variant="outline"
              className="rounded-lg flex items-center justify-center gap-2 border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold shadow-sm"
            >
              <img
                src="/assets/img/google.png"
                alt="Google"
                className="size-5"
                style={{ display: "inline-block" }}
              />
              {isSignup ? "Daftar dengan Google" : "Masuk dengan Google"}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AuthButtonsDesktop() {
  return (
    <div className="hidden items-center gap-2 md:flex">
      <AuthDialog mode="login" />
      <AuthDialog mode="signup" />
    </div>
  );
}

function AuthButtonsMobile() {
  return <AuthDialog mode="signup" />;
}

// NAVBAR

function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold">
          <Sparkles className="size-5 text-emerald-600" /> Edulify
        </a>

        {/* Desktop */}
        <nav className="hidden md:block">
          <NavigationMenu>
            <NavigationMenuList>
              {NAV.map((n) => (
                <NavigationMenuItem key={n.href}>
                  <NavigationMenuLink
                    href={n.href}
                    className="px-3 py-2 text-sm font-medium"
                  >
                    {n.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50"
          >
            <a href="#courses">Lihat Kelas</a>
          </Button>
          <AuthButtonsDesktop />
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="pt-10">
              <div className="grid gap-2">
                {NAV.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    className="py-2 text-lg"
                    onClick={() => setOpen(false)}
                  >
                    {n.label}
                  </a>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                  >
                    <a href="#courses">Lihat Kelas</a>
                  </Button>
                  <AuthButtonsMobile />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

// HERO + ILLUSTRATION (animated green cards)

function Hero() {
  const USE_HERO_IMAGE = true; // <— Ubah ke false untuk kartu hijau
  return (
    <section id="home" className="bg-gradient-to-b from-emerald-50 to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-28 pb-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge className="rounded-full bg-emerald-600 hover:bg-emerald-700">
            Belajar Online
          </Badge>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            Belajar online modern, ringan, dan mudah diakses untuk semua.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Edulify membantu kamu menemukan dan mengikuti kelas terbaik mulai
            dari pemrograman hingga desain dengan materi ringkas dan langsung
            praktik.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              asChild
              className="rounded-full bg-emerald-600 hover:bg-emerald-700 hover:shadow-lg hover:-translate-y-0.5"
            >
              <a href="#courses">
                Lihat Kelas <ArrowRight className="ml-2 size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50"
            >
              <a href="#features">Lihat Fitur</a>
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="size-4 text-yellow-500" />
              4.9 rating
            </div>
            <div className="flex items-center gap-1">
              <Users className="size-4" />
              5k+ learners
            </div>
            <div className="flex items-center gap-1">
              <Shield className="size-4 text-emerald-600" />
              Aman
            </div>
          </div>
        </motion.div>

        {/* Illustration */}
        {USE_HERO_IMAGE ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex items-center justify-center"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-emerald-100/60 blur-2xl" />
            <img
              src="/assets/img/hero-illustration.jpg"
              alt="Belajar Online"
              className="relative z-10 w-full max-w-md rounded-2xl border bg-white shadow-xl"
            />
          </motion.div>
        ) : (
          <div className="relative h-[340px] md:h-[420px]">
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ duration: 0.6 }}
              className="absolute left-6 top-6 w-64 sm:w-72 rounded-2xl border bg-white shadow-xl"
            >
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-emerald-700">
                    UI Design
                  </span>
                  <Badge className="bg-emerald-600">12 Modul</Badge>
                </div>
                <div className="mt-3 h-24 rounded-lg bg-emerald-100" />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="absolute right-6 top-10 w-64 sm:w-72 rounded-2xl border bg-white shadow-xl"
            >
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-emerald-700">
                    React
                  </span>
                  <Badge
                    variant="outline"
                    className="border-emerald-200 text-emerald-700"
                  >
                    Live
                  </Badge>
                </div>
                <div className="mt-3 h-24 rounded-lg bg-emerald-100" />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute left-10 bottom-4 w-64 sm:w-72 rounded-2xl border bg-white shadow-xl"
            >
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-emerald-700">
                    Python
                  </span>
                  <Badge variant="secondary">Baru</Badge>
                </div>
                <div className="mt-3 h-24 rounded-lg bg-emerald-100" />
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

// PARTNERS (infinite marquee with images)
const PARTNERS = [
  { name: "Binus", src: "/assets/logos/binus.png" },
  { name: "Presiden", src: "/assets/logos/president.png" },
  { name: "Triputra", src: "/assets/logos/triputra.png" },
  { name: "Horizon", src: "/assets/logos/horizon.png" },
  { name: "Telkom", src: "/assets/logos/telkom.png" },
  { name: "ITB", src: "/assets/logos/itb.png" },
];

function Partners() {
  const logos = [...PARTNERS, ...PARTNERS, ...PARTNERS];
  return (
    <section id="partners" className="py-12">
      <div className="mx-auto max-w-7xl px-4">
        <p className="text-center text-lg font-medium text-emerald-700">
          Partner Kami
        </p>
        <div
          className="relative mt-6 overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          {}
          <div className="marquee-track flex items-center gap-16">
            {logos.map((p, i) => (
              <div
                key={`t1-${i}`}
                className="group shrink-0 flex items-center justify-center rounded-xl bg-white/60 px-6 py-4"
              >
                <img
                  src={p.src}
                  alt={p.name}
                  className="h-16 w-36 object-contain transition-all duration-300"
                  loading="lazy"
                  height={64}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <style jsx global>{`
        @keyframes scrollX {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .marquee-track {
          width: 200%;
          display: flex;
          animation: scrollX 30s linear infinite;
        }
      `}</style>
    </section>
  );
}

// FEATURES
function Features() {
  return (
    <section id="features" className="py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-center text-3xl font-semibold">
          Belajar Online Jadi Mudah
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
          Materi terstruktur, langsung praktik, dan selalu up‑to‑date. Cocok
          untuk pemula hingga profesional.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <Card
              key={f.title}
              className="transition-transform hover:-translate-y-1 hover:shadow-lg"
            >
              <CardHeader className="space-y-1">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  {f.icon}
                </div>
                <CardTitle className="text-lg">{f.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {f.desc}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// COURSES
function Courses() {
  return (
    <section id="courses" className="bg-emerald-50 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-semibold">Kategori Populer</h2>
            <p className="text-muted-foreground">
              Pilih jalur belajar sesuai minatmu, kapan saja.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="hidden rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 md:inline-flex"
          >
            <a href="#">Lihat Semua</a>
          </Button>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Card key={c.name} className="group hover:shadow-lg transition-all">
              <CardHeader className="pb-2">
                <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  {c.icon}
                </div>
                <CardTitle className="text-lg">{c.name}</CardTitle>
                <CardDescription>{c.courses} kelas</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 text-sm text-muted-foreground">
                Kurasi materi terbaik, dari dasar hingga mahir, dengan contoh
                nyata.
              </CardContent>
              <div className="px-6 pb-6 flex justify-end">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300"
                >
                  <a href="#">Lihat</a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button
            asChild
            className="rounded-full bg-emerald-600 hover:bg-emerald-700 hover:shadow-lg hover:-translate-y-0.5"
          >
            <a href="#">Lihat Lainnya</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

// ABOUT

function About() {
  return (
    <section id="about" className="py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold">Tentang Edulify</h2>
          <p className="mt-3 text-muted-foreground">
            Edulify adalah situs belajar online yang menyajikan kelas ringkas
            dan berorientasi praktik. Kami percaya setiap orang berhak belajar
            dengan cara yang mudah diakses, tanpa hambatan teknis.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="mt-1 size-2 rounded-full bg-emerald-600" />{" "}
              Konten dengan mentor yang sudah expert
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 size-2 rounded-full bg-emerald-600" />{" "}
              Latihan & Quiz untuk mengukur pemahaman
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 size-2 rounded-full bg-emerald-600" />{" "}
              Komunitas untuk diskusi dan review tugas
            </li>
          </ul>
        </div>
        <div className="relative h-[280px] md:h-[340px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 rounded-2xl border bg-white shadow-xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="absolute -left-4 -top-4 h-24 w-40 rounded-xl bg-emerald-100"
          />
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute right-6 bottom-6 h-28 w-48 rounded-xl bg-emerald-100"
          />
        </div>
      </div>
    </section>
  );
}

// TESTIMONIALS (carousel)

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () =>
    setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const item = TESTIMONIALS[idx];

  useEffect(() => {
    const t = setInterval(
      () => setIdx((i) => (i + 1) % TESTIMONIALS.length),
      2500
    );
    return () => clearInterval(t);
  }, []);

  const variants = {
    enter: { opacity: 0, y: 12 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
  };

  return (
    <section className="py-16">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-3xl font-semibold">
          Dipercaya pembelajar & pengajar
        </h2>
        <div className="relative mt-8">
          <div className="absolute -left-2 top-1/2 -translate-y-1/2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Sebelumnya"
              onClick={prev}
              className="hover:bg-emerald-50"
            >
              <ChevronLeft className="size-4" />
            </Button>
          </div>
          <div className="absolute -right-2 top-1/2 -translate-y-1/2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Berikutnya"
              onClick={next}
              className="hover:bg-emerald-50"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
          <Card className="overflow-hidden">
            <CardContent className="p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={idx}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28 }}
                >
                  <div className="flex justify-center gap-2 text-emerald-600">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4" />
                    ))}
                  </div>
                  <p className="mt-3 text-base text-slate-700">
                    “{item.quote}”
                  </p>
                  <div className="mt-2 text-sm text-muted-foreground">
                    {item.name} — {item.role}
                  </div>
                </motion.div>
              </AnimatePresence>
            </CardContent>
          </Card>
          <div className="mt-3 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-1.5 w-5 rounded-full transition-colors ${
                  i === idx
                    ? "bg-emerald-600"
                    : "bg-emerald-200 hover:bg-emerald-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// FAQ

function Faq() {
  return (
    <section id="faq" className="py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-center text-3xl font-semibold">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="mt-6">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

// CONTACT

function Contact() {
  return (
    <section id="contact" className="bg-emerald-50 py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Hubungi Kami</CardTitle>
            <CardDescription>
              Kami senang mendengar saran, pertanyaan, atau kerja sama dari
              Anda.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="n">Nama</Label>
                <Input id="n" placeholder="Nama lengkap" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="e">Email</Label>
                <Input id="e" type="email" placeholder="nama@contoh.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="m">Pesan</Label>
                <Textarea id="m" placeholder="Tulis pesan Anda" />
              </div>
              <Button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                Kirim
              </Button>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Kontak</CardTitle>
            <CardDescription>
              Open Hours: Senin–Jumat, 09.00–17.00 WIB
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="size-4" /> support@edulify.com
            </div>
            <div className="flex items-center gap-2">
              <Phone className="size-4" /> (021) 1234‑56789
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="size-4 mt-0.5" /> Jl. Jenderal Sudirman No. 1,
              Jakarta
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

// CTA

function Cta() {
  return (
    <section
      id="cta"
      className="bg-gradient-to-tr from-emerald-100 via-emerald-50 to-white py-16"
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-semibold">Siap mulai belajar?</h2>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
          Daftar sekarang dan akses kelas gratis. Tingkatkan skill secara
          bertahap dengan kurikulum terarah.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            className="rounded-full bg-emerald-600 hover:bg-emerald-700 hover:shadow-lg hover:-translate-y-0.5"
          >
            <a href="#courses">Lihat Kelas</a>
          </Button>
          <AuthDialog mode="signup" />
        </div>
      </div>
    </section>
  );
}

// FOOTER

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Sparkles className="size-5 text-emerald-600" /> Edulify
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Platform belajar online modern dengan materi ringkas dan langsung
            praktik.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold">Navigasi</div>
          <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="#features" className="hover:underline">
                Fitur
              </a>
            </li>
            <li>
              <a href="#courses" className="hover:underline">
                Kelas
              </a>
            </li>
            <li>
              <a href="#about" className="hover:underline">
                Tentang
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline">
                Kontak
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Bantuan</div>
          <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="#faq" className="hover:underline">
                FAQ
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Kebijakan Privasi
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Syarat & Ketentuan
              </a>
            </li>
          </ul>
        </div>
      </div>
      <Separator />
      <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Edulify. All rights reserved.
      </div>
    </footer>
  );
}

// PAGE

export default function EdulifyLanding() {
  return (
    <div className="min-h-dvh bg-white text-slate-900">
      <NavBar />
      <main>
        <Hero />
        <Partners />
        <Features />
        <Courses />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
