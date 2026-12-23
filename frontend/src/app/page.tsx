"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BadgeIndianRupee, CarFront, ChevronRight, CircleCheck, FileSearch, MapPin, Search, ShieldCheck, Sparkles, Tag } from "lucide-react";
import { carsAPI } from "@/lib/api/client";
import CarCard from "@/components/CarCard";
import type { Car } from "@/lib/search/engine";

const cities = ["Delhi NCR", "Bengaluru", "Mumbai", "Hyderabad", "Pune", "Chennai"];
const paths = [
  { label: "Buy a used car", detail: "Browse inspected cars", href: "/buy", icon: CarFront },
  { label: "Sell your car", detail: "Get a price estimate", href: "/sell", icon: Tag },
  { label: "Get a car loan", detail: "Plan your monthly EMI", href: "/loans", icon: BadgeIndianRupee },
  { label: "Check a vehicle", detail: "View vehicle details", href: "/car-check", icon: FileSearch },
];

export default function HomePage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("Delhi NCR");
  const router = useRouter();

  useEffect(() => {
    carsAPI.getFeatured().then((res) => setCars(res.data || [])).catch(() => setCars([]));
  }, []);

  function search(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (city) params.set("city", city);
    router.push(`/buy?${params.toString()}`);
  }

  return (
    <main className="bg-white text-[#17191c]">
      <section className="relative isolate min-h-[520px] overflow-hidden bg-[#111820]">
        <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=2000&q=85" alt="Car on an open road" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101820]/95 via-[#101820]/75 to-[#101820]/15" />
        <div className="mx-auto flex min-h-[520px] max-w-[1240px] items-center px-5 py-16 sm:px-8">
          <div className="w-full max-w-[680px]">
            <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-white/80"><MapPin className="h-4 w-4 text-[#ff6b35]" /> Find a car near you</p>
            <h1 className="max-w-xl text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl">Your next car is closer than you think.</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75 sm:text-lg">Explore pre-owned cars, compare the details, and find one that fits your everyday drive.</p>
            <form onSubmit={search} className="mt-8 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row">
              <label className="flex items-center gap-2 border-b border-gray-200 px-3 sm:w-44 sm:border-b-0 sm:border-r">
                <MapPin className="h-4 w-4 shrink-0 text-[#ff6b35]" />
                <select aria-label="Choose a city" value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-transparent py-3 text-sm font-semibold outline-none">
                  {cities.map((name) => <option key={name}>{name}</option>)}
                </select>
              </label>
              <div className="flex min-w-0 flex-1 items-center gap-2 px-3">
                <Search className="h-5 w-5 shrink-0 text-gray-400" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search make or model" className="min-w-0 flex-1 py-3 text-sm outline-none placeholder:text-gray-400" />
              </div>
              <button className="rounded-xl bg-[#ff6b35] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#e95625]">Explore cars</button>
            </form>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-white/75">
              <span className="mr-1">Popular:</span>
              {["Swift", "Baleno", "Creta", "Punch"].map((model) => <button key={model} onClick={() => router.push(`/buy?q=${model}`)} className="rounded-full border border-white/30 px-3 py-1.5 transition hover:border-white hover:bg-white/10">{model}</button>)}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 hidden w-[28%] max-w-[420px] border-l border-t border-white/20 bg-[#111820]/75 p-5 text-white backdrop-blur sm:block">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#ff8b5d]">A better way to choose</p>
          <p className="mt-2 text-sm leading-6 text-white/85">Browse listings, save your favourites, and compare cars side by side.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#e95625]">Start here</p><h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">What are you looking to do?</h2></div>
          <Link href="/buy" className="hidden items-center gap-1 text-sm font-bold text-[#243b53] hover:text-[#e95625] sm:flex">Explore all <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map(({ label, detail, href, icon: Icon }) => <Link key={href} href={href} className="group flex min-h-28 items-center gap-4 rounded-2xl border border-gray-200 p-5 transition hover:border-[#ff6b35] hover:shadow-lg"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#fff1eb] text-[#e95625]"><Icon className="h-5 w-5" /></span><span className="min-w-0 flex-1"><span className="block font-bold">{label}</span><span className="mt-1 block text-sm text-gray-500">{detail}</span></span><ChevronRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#e95625]" /></Link>)}
        </div>
      </section>

      <section className="border-y border-[#eee9e6] bg-[#fff8f4]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-7 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-start gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#ff6b35] text-white"><Sparkles className="h-5 w-5" /></span><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#e95625]">A little help choosing</p><h2 className="mt-1 text-xl font-black">Find a car that fits your budget and preferences.</h2><p className="mt-1 text-sm text-gray-600">Set a budget, pick your fuel and transmission, then see matching listings.</p></div></div>
          <Link href="/smart-match" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#172b3a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#253f52]">Find my match <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#e95625]">The latest arrivals</p><h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Cars to get you started</h2><p className="mt-2 text-sm text-gray-500">Explore available listings and see the details for each car.</p></div><Link href="/buy" className="flex items-center gap-1 text-sm font-bold text-[#243b53] hover:text-[#e95625]">All cars <ArrowRight className="h-4 w-4" /></Link></div>
        {cars.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{cars.slice(0, 4).map((car) => <CarCard key={car.id} car={car} />)}</div> : <div className="rounded-2xl border border-dashed border-gray-300 px-5 py-10 text-center"><CircleCheck className="mx-auto h-7 w-7 text-gray-400" /><p className="mt-3 font-semibold">Browse all available cars</p><p className="mt-1 text-sm text-gray-500">Featured listings will appear here when available.</p><Link href="/buy" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#e95625]">Explore listings <ArrowRight className="h-4 w-4" /></Link></div>}
      </section>
      <section className="border-t border-gray-200 bg-[#f7f8f8]"><div className="mx-auto grid max-w-[1240px] gap-5 px-5 py-10 text-sm sm:grid-cols-3 sm:px-8">{[{ icon: ShieldCheck, title: "Make an informed choice", text: "Review the information available on every listing." }, { icon: CircleCheck, title: "Keep your shortlist close", text: "Save cars and return to them from your wishlist." }, { icon: BadgeIndianRupee, title: "Plan your purchase", text: "Estimate a loan payment before you decide." }].map(({ icon: Icon, title, text }) => <div key={title} className="flex gap-3"><Icon className="h-5 w-5 shrink-0 text-[#e95625]" /><div><p className="font-bold">{title}</p><p className="mt-1 text-gray-500">{text}</p></div></div>)}</div></section>
    </main>
  );
}
