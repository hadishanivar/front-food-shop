import React, { useEffect } from "react";
import styles from "./style.module.scss";
import CmsImage from "@/components/CmsImage";
import { Loader as LoaderComponent } from "@/types/layout/loader";

interface LoaderProps {
  loader: LoaderComponent[];
}

export default function Loader({ loader }: LoaderProps) {
  const item = loader[0];

  useEffect(() => {
    const loaderContainer = document.querySelector(
      `.${styles.loaderContainer}`,
    );
    const fadeOutInterval = setInterval(() => {
      if (loaderContainer) {
        loaderContainer.classList.add(styles.fadeOut);
        clearInterval(fadeOutInterval);
      }
    }, 3000);

    return () => clearInterval(fadeOutInterval);
  }, []);

  return (
    <figure className={styles.loaderContainer}>
      {item?.image && (
        <CmsImage
          className={styles.image}
          image={item.image}
          alt={item.image.alt}
          width={200}
          height={200}
          priority
        />
      )}
    </figure>
  );
}
