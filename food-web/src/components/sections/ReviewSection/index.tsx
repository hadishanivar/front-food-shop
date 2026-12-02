import React from "react";
import styles from "./style.module.scss";
import { FaStar, FaRegStar } from "react-icons/fa";
import CmsImage from "@/components/CmsImage";
import { Review as ReviewComponent } from "@/types/sections/review";

interface ReviewProps {
  review: ReviewComponent[];
}

export default function ReviewSection({ review }: ReviewProps) {
  return (
    <section className={styles.review} id="review">
      <h1 className={styles.heading}>
        نظرات <span>مشتریان</span>
      </h1>
      <div className={styles.boxContainer}>
        {review.map((item: ReviewComponent) => (
          <article key={item._id} className={styles.box}>
            {item.image && (
              <CmsImage
                className={styles.image}
                image={item.image}
                alt={item.image.alt}
                width={140}
                height={140}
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
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
