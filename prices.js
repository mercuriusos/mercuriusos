/* =============================================================================
   MERCURIUS OS — PRICES PER CURRENCY (single source of truth for amounts)
   -----------------------------------------------------------------------------
   - Amounts are whole numbers; main.js formats them for the chosen currency
     (format below), so the content files hold no prices.
   - tiers[i] matches pricing.tiers[i] in the content files.
     monthly = yearly ÷ 0.8 (20% yearly discount), rounded.
   - rate = the ROI calculator's hourly-rate slider in that currency.
   - EUR comes from the client brief. NOK and GBP are converted
     (≈ 11.7 NOK / 0.86 GBP per euro) and rounded.  // [CONFIRM] NOK + GBP prices
   - defaultFor: the currency a language starts with until the visitor picks one.
   ========================================================================== */

window.MERCURIOUS_PRICES = {
  order: ["EUR", "NOK", "GBP"],
  defaultFor: { no: "NOK", en: "GBP" }, // every other language: EUR
  fallback: "EUR",
  currencies: {
    EUR: {
      symbol: "€",
      format: "€{v}",
      names: { en: "Euro" },
      tiers: [
        { yearly: 99, monthly: 124 },
        { yearly: 299, monthly: 374 },
        { yearly: 899, monthly: 899 },
      ],
      rate: { min: 25, max: 150, step: 5, value: 60 },
    },
    NOK: {
      symbol: "kr",
      format: "{v} kr",
      names: { en: "Norwegian krone" },
      tiers: [
        { yearly: 1190, monthly: 1490 },
        { yearly: 3490, monthly: 4390 },
        { yearly: 10490, monthly: 10490 },
      ],
      rate: { min: 250, max: 1750, step: 50, value: 700 },
    },
    GBP: {
      symbol: "£",
      format: "£{v}",
      names: { en: "British pound" },
      tiers: [
        { yearly: 89, monthly: 111 },
        { yearly: 259, monthly: 324 },
        { yearly: 769, monthly: 769 },
      ],
      rate: { min: 20, max: 130, step: 5, value: 50 },
    },
  },
};
