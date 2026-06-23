import { StoryCategory } from "@/types";

/** A gradient is a tuple of 2+ colors, typed for expo-linear-gradient. */
export type Gradient = readonly [string, string, ...string[]];

/**
 * Premium dark-green → gold brand gradients used across the whole app.
 */
export const gradients = {
  brand: ["#0A3D2E", "#0F5132", "#C9A227"] as const,
  brandSoft: ["#10663F", "#1C7A53", "#E0C46A"] as const,
  night: ["#04221A", "#073527", "#7A5E18"] as const,
  gold: ["#A87C1F", "#D4AF37", "#F2D98B"] as const,
  glass: ["#FFFFFF", "#F1F5F9"] as const,
} satisfies Record<string, Gradient>;

/**
 * Per-category gradients — all kept within the dark-green/gold family for a
 * consistent premium look, with subtle variation per category.
 */
export const categoryGradients: Record<StoryCategory, Gradient> = {
  adventure: ["#0A3D2E", "#C9A227"],
  animals: ["#0F5132", "#D4AF37"],
  islamic: ["#073527", "#B8860B"],
  fantasy: ["#114A33", "#E0C46A"],
  space: ["#052E22", "#CDA53C"],
};
