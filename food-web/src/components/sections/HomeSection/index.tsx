import ButtonComponent from "@/components/buttons/ButtonSections";
import CmsImage from "@/components/CmsImage";
import styles from "./style.module.scss";
import { Home as HomeComponent } from "@/types/sections/home";

interface HomeProps {
  home: HomeComponent[];
}

export default function HomeSection({ home }: HomeProps) {
  const item = home[0];

  return (
    <section className={styles.home} id="home">
      <article className={styles.content}>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <ButtonComponent>سفارش بده</ButtonComponent>
      </article>
      <figure className={styles.image}>
        <CmsImage
          className={styles.image}
          image={item.image}
          alt={item.image.alt}
          width={500}
          height={500}
          priority
        />
      </figure>
    </section>
  );
}
