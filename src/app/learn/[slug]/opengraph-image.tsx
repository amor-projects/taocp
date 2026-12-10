import { notFound } from "next/navigation";
import { listInstallmentSlugs } from "@/lib/content";
import { getInstallment } from "@/lib/roadmap";
import { createSocialImage, SOCIAL_IMAGE_SIZE } from "@/lib/social-image";

export const alt = "A TAOCP Companion study installment";
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await listInstallmentSlugs()).map((slug) => ({ slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const installment = getInstallment(slug);
  if (!installment) notFound();

  return createSocialImage({
    eyebrow: `INSTALLMENT ${String(installment.n).padStart(2, "0")} / ${installment.sections}`,
    title: installment.title,
    description: installment.summary,
  });
}
