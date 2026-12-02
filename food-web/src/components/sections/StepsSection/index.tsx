import React from "react";
import styles from "./style.module.scss";
import CmsImage from "@/components/CmsImage";
import { Steps as StepsComponent } from "@/types/sections/steps";

interface StepsProps {
  steps: StepsComponent[];
}

export default function StepsSection({ steps }: StepsProps) {
  return (
    <section className={styles.steps}>
      <h1 className={styles.heading}>
        روش <span>سفارش</span>
      </h1>

      <div className={styles.stepsContainer}>
        {steps.map((item: StepsComponent) => (
          <article key={item._id} className={styles.box}>
            {item.image && (
              <CmsImage
                className={styles.image}
                image={item.image}
                alt={item.image.alt}
                width={220}
                height={220}
              />
            )}
            <h2>{item.title}</h2>
          </article>
        ))}
      </div>
    </section>
  );
}
