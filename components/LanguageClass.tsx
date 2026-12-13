"use client";
import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import Button from "./Button";
import { WHATSAPP_URL } from "@/lib/site";

const languages = [
  {
    id: "01",
    name: "Bahasa Arab",
    script: "العربية",
    points: ["Dasar Reading", "Speaking", "Kosakata Sehari-hari"],
  },
  {
    id: "02",
    name: "Bahasa Inggris",
    script: "English",
    points: ["Basic Conversation", "Vocabulary", "Fun Grammar"],
  },
];

const reasons = [
  "Kelas Kecil & Interaktif",
  "Belajar Sambil Bermain",
  "Pengajar yang Berpengalaman",
];

const waMessage =
  "Assalamu'alaikum, saya ingin bertanya tentang Kelas Bahasa Arab & Bahasa Inggris untuk anak SD di Rumah Qur'an Qoribulloh.";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export default function LanguageClass() {
  return (
    <section
      id="kelas-bahasa"
      className="py-20 md:py-32 bg-white border-b border-primary/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-end mb-12 md:mb-16">
          <div className="lg:col-span-8">
            <SectionLabel number="[04]" text="Program Baru" />
            <motion.span
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="inline-block mb-5 bg-accent/10 border border-accent/20 text-accent text-xs font-semibold tracking-wide px-3 py-1.5"
            >
              ✨ Kini dibuka untuk anak SD
            </motion.span>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              className="text-3xl sm:text-5xl font-serif text-primary tracking-tight leading-tight"
            >
              Kelas Bahasa Arab &{" "}
              <span className="italic font-normal text-secondary">
                Bahasa Inggris
              </span>
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            className="lg:col-span-4 font-serif text-xl sm:text-2xl text-text/80 lg:text-right text-balance"
          >
            Dua Bahasa, Anak Lebih Percaya Diri.
          </motion.p>
        </div>

        {/* KARTU BAHASA */}
        <p className="font-mono text-xs uppercase tracking-wider text-text/50 mb-4">
          Apa yang dipelajari anak?
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 md:mb-16">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={i}
              className="group relative bg-background border border-primary/10 p-6 sm:p-10 transition-all duration-500 hover:border-primary/40 hover:shadow-md"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500" />
              <div className="flex justify-between items-start gap-4 mb-6">
                <div>
                  <span className="font-mono text-xs text-primary/40">
                    [{lang.id}]
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif text-primary mt-1">
                    {lang.name}
                  </h3>
                </div>
                <span
                  className="text-2xl sm:text-3xl text-accent/70 font-serif select-none"
                  lang={lang.id === "01" ? "ar" : "en"}
                >
                  {lang.script}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {lang.points.map((point) => (
                  <li
                    key={point}
                    className="bg-white border border-primary/10 text-sm text-text/80 px-3.5 py-2"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* KENAPA DI RQQ + CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="bg-primary text-white p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-2xl sm:text-3xl">Kenapa di RQQ?</h3>
            <ul className="space-y-3">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 shrink-0 rounded-full bg-accent text-white text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-white/90">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-white/15 lg:pl-12">
            <p className="text-white/80 leading-relaxed">
              Anak belajarnya nggak kaku, nggak takut salah, dan berani tampil.
              Cocok banget buat bekal sekolah dan masa depan anak.
            </p>
            <Button
              label="Tanya Kelas Bahasa via WhatsApp"
              href={`${WHATSAPP_URL}?text=${encodeURIComponent(waMessage)}`}
              variant="white"
              className="w-full sm:w-auto"
            />
          </div>
        </motion.div>
      </div>

      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none z-0" />
    </section>
  );
}
