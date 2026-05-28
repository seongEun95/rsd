import { notFound } from "next/navigation";
import { PlantDetailView } from "@/views/plant-detail/PlantDetailView";
import { plants } from "@/lib/mock/plants";

export default async function PlantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const plant = plants.find((p) => p.id === id);
  if (!plant) notFound();
  return <PlantDetailView plantId={id} />;
}
