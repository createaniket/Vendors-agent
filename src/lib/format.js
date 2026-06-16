export function formatPrice(value) {
  if (value == null) return "£—";
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(value);
}

export const PROPERTY_TYPES = [
  { value: "detached", label: "Detached" },
  { value: "semi_detached", label: "Semi-detached" },
  { value: "terraced", label: "Terraced" },
  { value: "flat", label: "Flat / Apartment" },
  { value: "bungalow", label: "Bungalow" },
  { value: "land", label: "Land" },
  { value: "other", label: "Other" },
];

export function propertyTypeLabel(v) {
  return PROPERTY_TYPES.find((p) => p.value === v)?.label ?? v;
}
