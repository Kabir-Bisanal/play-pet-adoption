import type { PetProfile } from "@/data/pets";

/**
 * Human-friendly label + CSS modifier for a pet's public listing status.
 */
export function getPetStatusBadge(status: PetProfile["status"]): { label: string; modifier: string } {
  switch (status) {
    case "pending":
      return { label: "Adoption Pending", modifier: " pending" };
    case "adopted":
      return { label: "Adopted", modifier: " adopted" };
    default:
      return { label: "Available", modifier: "" };
  }
}

/**
 * Label for the corner species badge. Status-like labels ("Adopted!", "In Progress")
 * are already shown by the status badge, so fall back to the species name instead.
 */
export function getPetBadgeLabel(pet: Pick<PetProfile, "badgeLabel" | "species">): string {
  const label = (pet.badgeLabel || "").trim();
  if (!label || /adopt|progress|pending|draft|archiv|available/i.test(label)) {
    return pet.species === "cat" ? "Cat" : pet.species === "dog" ? "Dog" : "Companion";
  }
  return label;
}
