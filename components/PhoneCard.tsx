import type { Phone } from "@/lib/data/phones";

export default function PhoneCard({ phone }: { phone: Phone }) {
  return (
    <div className="border rounded-2xl p-4 flex flex-col">
      <div className="font-semibold">{phone.brand} {phone.model}</div>
      <div className="text-sm text-gray-600">{phone.storage} GB</div>
      <div className="mt-2 text-lg font-bold">₹{phone.price.toLocaleString()}</div>
      <button className="mt-4 px-4 py-2 rounded-xl border hover:bg-gray-50">
        View Details
      </button>
    </div>
  );
}
