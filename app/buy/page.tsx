import FilterBar from "@/components/FilterBar";
import PhoneCard from "@/components/PhoneCard";
import { PHONES } from "@/lib/data/phones";

function sortPhones(sort: string, list: typeof PHONES) {
  if (sort === "price-asc") return [...list].sort((a,b) => a.price - b.price);
  if (sort === "price-desc") return [...list].sort((a,b) => b.price - a.price);
  return list;
}

function filterByBrand(brand: string | null, list: typeof PHONES) {
  if (!brand) return list;
  return list.filter(p => p.brand === brand);
}

export default function BuyPage({ searchParams }: { searchParams: { brand?: string; sort?: string }}) {
  const brand = searchParams.brand ?? null;
  const sort = searchParams.sort ?? "relevance";
  const filtered = filterByBrand(brand, PHONES);
  const sorted = sortPhones(sort, filtered);

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Buy Smartphones</h1>
      <FilterBar />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sorted.map(p => <PhoneCard key={p.id} phone={p} />)}
      </div>
    </section>
  );
}
