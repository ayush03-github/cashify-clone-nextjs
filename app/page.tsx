import Link from "next/link";

export default function Home() {
  return (
    <section className="py-12">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Sell or Buy Smartphones — fast, fair, and hassle‑free.
          </h1>
          <p className="mt-4 text-lg text-gray-700">
            Get instant quotes for your old device, or shop certified refurbished phones.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/sell" className="px-5 py-3 rounded-2xl border hover:bg-gray-50">
              Sell Phones
            </Link>
            <Link href="/buy" className="px-5 py-3 rounded-2xl border hover:bg-gray-50">
              Buy Phones
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border p-6">
          <ul className="space-y-3">
            <li>• Instant price quotes</li>
            <li>• Free doorstep pickup</li>
            <li>• UPI / Bank transfer payments</li>
            <li>• 6‑month warranty on refurbished</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
