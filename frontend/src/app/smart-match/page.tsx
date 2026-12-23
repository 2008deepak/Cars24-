"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, SlidersHorizontal, Sparkles } from "lucide-react";
import { carsAPI } from "@/lib/api/client";
import CarCard from "@/components/CarCard";
import type { Car } from "@/lib/search/engine";

const budgets = [500000, 800000, 1200000, 2000000];
const fuels = ["Any fuel", "Petrol", "Diesel", "CNG", "Electric", "Hybrid"];
const transmissions = ["Any transmission", "Manual", "Automatic"];
const money = (value: number) => `₹${(value / 100000).toLocaleString("en-IN", { maximumFractionDigits: 0 })} lakh`;

export default function SmartMatchPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [budget, setBudget] = useState(800000);
  const [fuel, setFuel] = useState("Any fuel");
  const [transmission, setTransmission] = useState("Any transmission");

  useEffect(() => {
    carsAPI.search({ pageSize: 100 }).then((res) => setCars(res.data?.cars || [])).catch(() => setCars([])).finally(() => setLoading(false));
  }, []);

  const matches = useMemo(() => cars
    .filter((car) => car.price <= budget)
    .filter((car) => fuel === "Any fuel" || car.fuelType?.toLowerCase() === fuel.toLowerCase())
    .filter((car) => transmission === "Any transmission" || car.transmission?.toLowerCase() === transmission.toLowerCase())
    .sort((a, b) => b.year - a.year || a.price - b.price), [cars, budget, fuel, transmission]);

  return <main className="min-h-screen bg-[#f7f8f8] text-[#17191c]">
    <section className="bg-[#142633] text-white"><div className="mx-auto max-w-[1160px] px-5 pb-10 pt-7 sm:px-8 sm:pb-14">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"><ArrowLeft className="h-4 w-4" /> Home</Link>
      <p className="mt-9 flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#ff8b5d]"><Sparkles className="h-4 w-4" /> Your car, your priorities</p>
      <h1 className="mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">Find a car that fits your budget and preferences.</h1>
      <p className="mt-4 max-w-xl leading-7 text-white/70">Choose a few basics and we’ll narrow the current listings down for you. You can change your picks any time.</p>
    </div></section>
    <div className="mx-auto grid max-w-[1160px] gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[310px_1fr] lg:py-10">
      <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-[#e95625]" /><h2 className="font-extrabold">Your preferences</h2></div>
        <fieldset className="mt-6"><legend className="text-sm font-bold">Maximum budget</legend><p className="mt-1 text-xs text-gray-500">Up to {money(budget)}</p><div className="mt-3 grid grid-cols-2 gap-2">{budgets.map((amount) => <button key={amount} onClick={() => setBudget(amount)} className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${budget === amount ? "border-[#172b3a] bg-[#172b3a] text-white" : "border-gray-200 hover:border-gray-400"}`}>{money(amount)}</button>)}</div></fieldset>
        <fieldset className="mt-6"><legend className="text-sm font-bold">Fuel type</legend><div className="mt-3 flex flex-wrap gap-2">{fuels.map((item) => <button key={item} onClick={() => setFuel(item)} className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${fuel === item ? "border-[#ff6b35] bg-[#fff1eb] text-[#bd431b]" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}>{item}</button>)}</div></fieldset>
        <fieldset className="mt-6"><legend className="text-sm font-bold">Transmission</legend><div className="mt-3 flex flex-wrap gap-2">{transmissions.map((item) => <button key={item} onClick={() => setTransmission(item)} className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${transmission === item ? "border-[#ff6b35] bg-[#fff1eb] text-[#bd431b]" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}>{item}</button>)}</div></fieldset>
      </aside>
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#e95625]">Your shortlist</p><h2 className="mt-1 text-2xl font-black">{loading ? "Finding matches…" : `${matches.length} ${matches.length === 1 ? "car" : "cars"} within your budget`}</h2></div><Link href="/buy" className="flex items-center gap-1 text-sm font-bold text-[#243b53] hover:text-[#e95625]">All filters <ArrowRight className="h-4 w-4" /></Link></div>
        {loading ? <div className="rounded-2xl border bg-white p-10 text-center text-sm text-gray-500">Loading available listings…</div> : matches.length ? <div className="grid gap-5 sm:grid-cols-2">{matches.slice(0, 12).map((car) => <CarCard key={car.id} car={car} />)}</div> : <div className="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#fff1eb] text-[#e95625]"><Check className="h-6 w-6" /></span><h3 className="mt-4 font-bold">No cars match these picks yet</h3><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">Try a higher budget or choose “Any” for fuel or transmission to see more available listings.</p><button onClick={() => { setFuel("Any fuel"); setTransmission("Any transmission"); }} className="mt-5 rounded-xl bg-[#172b3a] px-5 py-3 text-sm font-bold text-white hover:bg-[#253f52]">Show more options</button></div>}
        <p className="mt-5 text-xs leading-5 text-gray-500">Matches use listing price, fuel type, and transmission where those details are available. Review each listing for full details.</p>
      </section>
    </div>
  </main>;
}
