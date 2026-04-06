"use client";
import { Users, Pill, Star, MapPin, UserRound, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import data from "@/data/home.json";
import Counter from "../services/Counter";


// ─── Types ───────────────────────────────────────────────────────────────────

type IconKey = "users" | "pill" | "star" | "map-pin" | "pharmacist";

interface StatItem {
  label: string;
  value: string;
  icon: string;
}

interface StatCardProps {
  icon: IconKey;
  value: string | number;
  label?: string;
  sub?: string;
  className?: string;
  noBackground?: boolean;
}

interface ImageCardProps {
  src: string;
  alt?: string;
  className?: string;
}

interface StarRatingProps {
  value: number;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const iconMap: Record<IconKey, LucideIcon> = {
  users: Users,
  pill: Pill,
  star: Star,
  "map-pin": MapPin,
  pharmacist: UserRound,
};

// Placeholder images
const pharmacyImg =
  "/home/stat1.webp";
const labImg =
  "/home/stat2.webp";

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ value }: StarRatingProps) {
  const full = Math.floor(value);
  return (
    <div className="flex gap-[3px] items-center justify-center">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-[18px] h-[18px]"
          viewBox="0 0 24 24"
          fill={i < full ? "#1F2937" : "none"}
          stroke="#1F2937"
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      <span className="text-[14px] font-bold ml-1 text-slate-800"><Counter end={value} decimals={1} /></span>
    </div>
  );
}

function StatCard({ icon, value, label, sub, className = "", noBackground = false }: StatCardProps) {
  const Icon = iconMap[icon];
  const isRating = icon === "star";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 0.1
      }}
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}
      className={`rounded-2xl flex flex-col items-center justify-center gap-2 min-h-[180px] p-8 transition-shadow duration-300 ${noBackground ? "bg-transparent" : "bg-[#F1F5F9]"
        } ${className}`}
    >
      {isRating ? (
        <>
          <StarRating value={parseFloat(String(value))} />
          <div className="text-black font-satoshi font-normal text-[16px] leading-[1.5] text-center md:text-[16px] md:leading-[24px] lg:text-[18px] lg:leading-[26px] whitespace-pre-line">
            {sub}
          </div>
        </>
      ) : (
        <>
          {Icon && (
            <div className="mb-2">
              <Icon size={42} className="text-[#0088CC]" strokeWidth={1} />
            </div>
          )}
          <span className="font-plus-jakarta font-medium text-[32px] leading-[1.2] text-center md:text-[36px] md:leading-[40px] lg:text-[40px] lg:leading-[43px] text-black">
            <Counter end={parseFloat(String(value))} />{String(value).replace(/[0-9.]/g, '')}
          </span>
          {label && (
            <span className="font-satoshi font-medium text-[16px] leading-[1.4] md:text-[16px] md:leading-[24px] lg:text-[18px] lg:leading-[26px] text-black mt-1">
              {label}
            </span>
          )}
        </>
      )}
    </motion.div>
  );
}

function ImageCard({ src, alt = "pharmacy", className = "" }: ImageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className={`rounded-2xl overflow-hidden min-h-[180px] cursor-pointer transition-transform duration-300 relative ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover block"
      />
    </motion.div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

const Stats = () => {
  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-6 overflow-x-hidden">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 md:gap-5">
        {/* ── Row 1 ── */}

        {/* Title card (spans 2) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-[#162544] rounded-[20px] p-6 md:p-8 flex flex-col justify-center col-span-1 sm:col-span-2 min-h-[180px] md:min-h-[200px]"
        >
          <h2 className="text-white font-plus-jakarta font-medium text-[32px] leading-[1.2] md:text-[32px] md:leading-[40px] lg:text-[36px] lg:leading-[44px] mb-4 ">
            Our Journey in numbers
          </h2>
          <p className="text-white font-satoshi font-normal text-[16px] leading-[1.6] md:text-[16px] md:leading-[24px] lg:text-[18px] lg:leading-[26px] max-w-[100%]">
            From a single neighborhood pharmacy to a trusted health network across the Emirates. Our growth is fueled by a commitment to excellence and the well-being of the communities we serve.
          </p>
        </motion.div>

        {/* Customers/day */}
        <StatCard
          icon="users"
          value="2000+"
          label="Customers/day"
        />

        {/* Pharmacy image */}
        <ImageCard src={pharmacyImg} alt="Pharmacists assisting" />

        {/* Pharmacists */}
        <StatCard icon="pharmacist" value="50+" label="Pharmacists" />

        {/* ── Row 2 ── */}

        {/* Authentic medicines */}
        <StatCard
          icon="pill"
          value="10k"
          label="Authentic medicines"
        />

        {/* Rating (spans 2) */}
        <StatCard
          icon="star"
          value="4.8"
          sub={"Based on 100k reviews\n1500 satisfied patients love our services"}
          noBackground={true}
          className="col-span-1 sm:col-span-2"
        />

        {/* Branches */}
        <StatCard
          icon="map-pin"
          value="10+"
          label="Branches"
        />

        {/* Lab image */}
        <ImageCard src={labImg} alt="Scientist working in lab" />
      </div>
    </section>
  );
};

export default Stats;