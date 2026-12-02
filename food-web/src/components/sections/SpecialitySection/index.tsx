import styles from "./style.module.scss";
import CmsImage from "@/components/CmsImage";
import { Speciality as SpecialityComponent } from "@/types/sections/speciality";

interface SpecialityProps {
  speciality: SpecialityComponent[];
}

export default function SpecialitySection({ speciality }: SpecialityProps) {
  return (
    <section className={styles.speciality} id="speciality">
      <h1 className={styles.heading}>
        تخصص <span>ما</span>
      </h1>
      <div className={styles.boxContainer}>
        {speciality.map((item: SpecialityComponent) => (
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
              {item.icon && (
                <CmsImage
                  image={item.icon}
                  alt={item.icon.alt}
                  width={90}
                  height={90}
                />
              )}
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
