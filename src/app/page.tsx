import HomeClient from "@/components/HomeClient";
import { getPets, getSuccessStories } from "@/lib/pets";

// Refresh listings from Supabase every 5 minutes (admin edits revalidate instantly).
export const revalidate = 300;

export default async function HomePage() {
  const [pets, stories] = await Promise.all([getPets(), getSuccessStories()]);
  return <HomeClient initialPets={pets} initialStories={stories} />;
}
