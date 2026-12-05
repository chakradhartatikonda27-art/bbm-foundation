export const dynamic = "force-dynamic";

import ELearningClient from "@/components/ELearningClient";
import prisma from "@/lib/db";

export const metadata = {
  title: "E-learning — BBM Foundation",
  description: "Explore free e-learning courses, servant leadership modules, and BBM Roadmap training for community leaders.",
};

export default async function ELearningPage() {
  const dbResources = await prisma.resource.findMany({
    where: { category: "E_LEARNING" },
    orderBy: { createdAt: "desc" },
  }).catch(() => []);

  return <ELearningClient dbResources={dbResources} />;
}
