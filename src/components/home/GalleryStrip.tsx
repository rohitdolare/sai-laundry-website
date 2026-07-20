import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { galleryImages } from "@/content/gallery";

export async function GalleryStrip() {
  const t = await getTranslations("home");
  const tc = await getTranslations("common");
  const images = galleryImages.slice(0, 4);

  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={t("galleryEyebrow")}
            title={t("galleryTitle")}
          />
          <Link
            href="/gallery"
            className="inline-flex min-h-11 items-center text-sm tracking-wide text-gold hover:text-gold-soft"
          >
            {tc("seeAll")} →
          </Link>
        </div>

        <Stagger className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.map((img) => (
            <StaggerItem
              key={img.id}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width:768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-bg/20 transition-colors group-hover:bg-bg/5" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
