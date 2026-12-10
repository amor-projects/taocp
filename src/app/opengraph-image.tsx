import { SITE } from "@/lib/site";
import { createSocialImage, SOCIAL_IMAGE_SIZE } from "@/lib/social-image";

export const alt = "The Art of Computer Programming: A playful companion to Volume 1";
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage({
    eyebrow: "A PLAYFUL COMPANION TO VOLUME 1",
    title: SITE.name,
    description: SITE.description,
  });
}
