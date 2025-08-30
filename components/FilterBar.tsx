'use client';

import { BRANDS } from "@/lib/data/phones";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function FilterBar() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [brand, setBrand] = useState<string>(searchParams.get("brand") ?? "All");
  const [sort, setSort] = useState<string>(searchParams.get("sort") ?? "relevance");

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    brand === "All" ? params.delete("brand") : params.set("brand", brand);
    sort === "relevance" ? params.delete("sort") : params.set("sort", sort);
    router.replace(`/buy?${params.toString()}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brand, sort]);

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <label className="text-sm">Brand</label>
      <select value={brand} onChange={(e) => setBrand(e.target.value)} className="border rounded-xl px-3 py-2">
        <option>All</option>
        {BRANDS.map(b => <option key={b}>{b}</option>)}
      </select>

      <label className="text-sm ml-2">Sort</label>
      <select value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded-xl px-3 py-2">
        <option value="relevance">Relevance</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
}
