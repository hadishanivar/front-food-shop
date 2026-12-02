import React from "react";
import styles from "./style.module.scss";
import ButtonComponent from "@/components/buttons/ButtonSections";
import CmsImage from "@/components/CmsImage";
import { Gallery as GalleryComponent } from "@/types/sections/gallery";

interface GalleryProps {
  gallery: GalleryComponent[];
}

export default function GallerySection({ gallery }: GalleryProps) {
  return (
    <section className={styles.gallery} id="gallery">
      <h1 className={styles.heading}>
        گالری <span>غذاهای ما</span>
      </h1>
      <div className={styles.boxContainer}>
        {gallery.map((item: GalleryComponent) => (
          <article key={item._id} className={styles.box}>
            {item.image && (
              <CmsImage
                className={styles.image}
                image={item.image}
                alt={item.image.alt}
                fill
                sizes="(max-width: 991px) 100vw, 33vw"
              />
            )}
            <div className={styles.content}>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <ButtonComponent>سفارش بده</ButtonComponent>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
