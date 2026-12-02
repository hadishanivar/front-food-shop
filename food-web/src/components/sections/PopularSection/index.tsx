import React from "react";
import styles from "./style.module.scss";
import { FaStar, FaRegStar } from "react-icons/fa";
import ButtonComponent from "@/components/buttons/ButtonSections";
import CmsImage from "@/components/CmsImage";
import { Popular as PopularComponent } from "@/types/sections/popular";

interface PopularProps {
  popular: PopularComponent[];
}

export default function PopularSection({ popular }: PopularProps) {
  return (
    <section className={styles.popular} id="popular">
      <h1 className={styles.heading}>
        محبوب‌ترین <span>غذاها</span>
      </h1>
      <div className={styles.boxContainer}>
        {popular.map((item: PopularComponent) => (
          <article key={item._id} className={styles.box}>
            <span className={styles.price}>{item.span}</span>
            {item.image && (
              <CmsImage
                className={styles.image}
                image={item.image}
                alt={item.image.alt}
                width={600}
                height={450}
                sizes="(max-width: 991px) 100vw, 33vw"
              />
            )}
            <h2>{item.title}</h2>
            <div className={styles.stars}>
              <FaStar></FaStar>
              <FaStar></FaStar>
              <FaStar></FaStar>
              <FaStar></FaStar>
              <FaStar></FaStar>
              <FaRegStar></FaRegStar>
            </div>
            <ButtonComponent>سفارش بده</ButtonComponent>
          </article>
        ))}
      </div>
    </section>
  );
}
