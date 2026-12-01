import { formatPrice } from "@/lib/format/currency";
import type { StayQuote } from "@/lib/hotels/stay";

interface BookingBreakdownProps {
  quote: StayQuote;
  nightlyPrice: number;
  extraPersonFee: number;
  currency: string;
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt>{label}</dt>
      <dd className="shrink-0">{value}</dd>
    </div>
  );
}

export function BookingBreakdown({ quote, nightlyPrice, extraPersonFee, currency }: BookingBreakdownProps) {
  const money = (amount: number) => formatPrice(amount, currency);
  const nights = quote.nights === 1 ? "night" : "nights";
  return (
    <dl className="space-y-2 border-t pt-4 text-sm">
      <Line label={`${money(nightlyPrice)} x ${quote.nights} ${nights}`} value={money(quote.roomTotal)} />
      {quote.extraGuests > 0 && (
        <Line
          label={`${quote.extraGuests} extra ${quote.extraGuests === 1 ? "guest" : "guests"} x ${money(extraPersonFee)} x ${quote.nights} ${nights}`}
          value={money(quote.extraGuestsTotal)}
        />
      )}
      {quote.cleaningFee > 0 && <Line label="Cleaning fee" value={money(quote.cleaningFee)} />}
      <div className="flex justify-between border-t pt-2 font-semibold">
        <dt>Total</dt>
        <dd>{money(quote.total)}</dd>
      </div>
    </dl>
  );
}
