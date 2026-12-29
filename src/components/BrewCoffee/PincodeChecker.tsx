import React, { useState } from "react";
import { CheckCircle2, MapPin, Truck } from "lucide-react";

export function isBangaloreSameDayPincode(pincode: string): boolean {
  const clean = pincode.trim();
  return /^560\d{3}$/.test(clean);
}

export function PincodeChecker({ compact = false }: { compact?: boolean }) {
  const [pincode, setPincode] = useState("");
  const [checkedCode, setCheckedCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^[1-9]\d{5}$/.test(clean)) {
      setError("Enter a valid 6-digit Indian pincode (e.g. 560038)");
      setCheckedCode(null);
      return;
    }
    setError(null);
    setCheckedCode(clean);
  };

  const isSameDay = checkedCode ? isBangaloreSameDayPincode(checkedCode) : false;

  return (
    <div
      className={`rounded-2xl border border-border bg-background ${
        compact ? "p-3" : "p-4"
      } space-y-2`}
    >
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="size-3.5 text-accent" />
          Check Bangalore Same-Day Delivery
        </span>
        <span className="text-[0.65rem] text-muted-foreground font-normal">
          Try 560038
        </span>
      </div>

      <form onSubmit={handleCheck} className="flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={pincode}
          onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
          placeholder="Enter 6-digit pincode"
          className="flex-1 min-w-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs text-foreground focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Check
        </button>
      </form>

      {error && <p className="text-[0.7rem] text-destructive font-medium">{error}</p>}

      {checkedCode && !error && (
        <div
          className={`flex items-start gap-2 rounded-xl px-3 py-2 text-[0.72rem] ${
            isSameDay
              ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
              : "bg-muted/60 text-foreground border border-border"
          }`}
        >
          {isSameDay ? (
            <CheckCircle2 className="size-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Truck className="size-4 shrink-0 mt-0.5 text-accent" />
          )}
          <div>
            {isSameDay ? (
              <>
                <p className="font-bold">
                  Same-Day Delivery Available in Bangalore ({checkedCode})!
                </p>
                <p className="text-[0.68rem] opacity-85">
                  Order before 2:00 PM IST for fresh delivery today.
                </p>
              </>
            ) : (
              <>
                <p className="font-bold">
                  Pan-India Express Delivery to {checkedCode}
                </p>
                <p className="text-[0.68rem] text-muted-foreground">
                  Dispatched within 24 hrs · Arrives in 2–5 business days.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
