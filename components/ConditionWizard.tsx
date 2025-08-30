'use client';

import { PHONES } from "@/lib/data/phones";
import { useMemo, useState } from "react";

type Condition = {
  label: string;
  key: string;
  deduction: number; // INR
};

const CONDITIONS: Condition[] = [
  { label: "Screen cracked", key: "screen", deduction: 4000 },
  { label: "Battery health below 80%", key: "battery", deduction: 2000 },
  { label: "Camera issue", key: "camera", deduction: 1500 },
  { label: "No power / boot issue", key: "boot", deduction: 5000 },
];

function validateIMEI(imei: string) {
  // Basic Luhn check for IMEI (14 digits payload + 1 check)
  const s = imei.replace(/\D/g, "");
  if (s.length !== 15) return false;
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    let d = parseInt(s[i], 10);
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
  }
  const check = (10 - (sum % 10)) % 10;
  return check === parseInt(s[14], 10);
}

export default function ConditionWizard() {
  const [modelId, setModelId] = useState(PHONES[0].id);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [imei, setImei] = useState("");
  const [pincode, setPincode] = useState("");

  const selected = useMemo(() => PHONES.find(p => p.id === modelId)!, [modelId]);

  const quote = useMemo(() => {
    let q = selected.baseSellPrice;
    for (const c of CONDITIONS) {
      if (checked[c.key]) q -= c.deduction;
    }
    if (q < 500) q = 500;
    return q;
  }, [checked, selected]);

  const toggle = (key: string) => setChecked(prev => ({...prev, [key]: !prev[key]}));

  const verified = imei.length === 15 && validateIMEI(imei) && /^\d{6}$/.test(pincode);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm">Select Brand & Model</label>
          <select
            className="border rounded-xl px-3 py-2 w-full"
            value={modelId}
            onChange={(e) => setModelId(e.target.value)}
          >
            {PHONES.map(p => (
              <option key={p.id} value={p.id}>{p.brand} {p.model} • {p.storage} GB</option>
            ))}
          </select>

          <div className="mt-4">
            <div className="font-medium mb-2">Conditioning Checklist</div>
            <div className="space-y-2">
              {CONDITIONS.map(c => (
                <label key={c.key} className="flex items-center gap-2">
                  <input type="checkbox" checked={!!checked[c.key]} onChange={() => toggle(c.key)} />
                  <span>{c.label} <span className="text-xs text-gray-600">(−₹{c.deduction})</span></span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="border rounded-2xl p-4">
          <div className="text-sm text-gray-600">Instant Quote</div>
          <div className="text-3xl font-bold mt-1">₹{quote.toLocaleString()}</div>
          <div className="text-xs text-gray-600 mt-1">Base price: ₹{selected.baseSellPrice.toLocaleString()}</div>

          <div className="mt-6 space-y-3">
            <div>
              <label className="text-sm">IMEI (15 digits)</label>
              <input
                className="border rounded-xl px-3 py-2 w-full mt-1"
                placeholder="e.g., 353918111234567"
                value={imei}
                onChange={(e) => setImei(e.target.value)}
                maxLength={15}
              />
              {imei && (<p className={`text-xs mt-1 ${validateIMEI(imei) ? 'text-green-600' : 'text-red-600'}`}>
                {validateIMEI(imei) ? 'IMEI looks valid' : 'Invalid IMEI format'}
              </p>)}
            </div>

            <div>
              <label className="text-sm">Pickup Pincode</label>
              <input
                className="border rounded-xl px-3 py-2 w-full mt-1"
                placeholder="6-digit pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                maxLength={6}
              />
            </div>

            <button
              className="mt-2 px-4 py-2 rounded-xl border w-full disabled:opacity-50"
              disabled={!verified}
              onClick={() => alert('Pickup scheduled! You will receive payment after device verification.')}
            >
              Schedule Pickup
            </button>
            <p className="text-xs text-gray-600">
              We’ll verify the IMEI and condition at pickup. Final quote may adjust after inspection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
