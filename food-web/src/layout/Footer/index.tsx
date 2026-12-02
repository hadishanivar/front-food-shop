import React from "react";
import { FaGithub } from "react-icons/fa";
import styles from "./style.module.scss";
import { Footer as FooterComponent } from "@/types/layout/footer";
import ButtonSections from "@/components/buttons/ButtonSections";

// GitHub: https://github.com/hadishanivar

interface FooterProps {
  footer: FooterComponent[];
}

export default function Footer({ footer }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.share}>
        {footer.map((item: FooterComponent) => (
          <ButtonSections key={item._id}>{item.span}</ButtonSections>
        ))}
      </div>

      <h1 className={styles.credit}>
        ساخته شده توسط{" "}
        <a
          href="https://github.com/hadishanivar"
          target="_blank"
          rel="noreferrer"
        >
          هادی شنیور
        </a>{" "}
        | تمامی حقوق محفوظ است!
      </h1>

      <p className={styles.github}>
        <a
          href="https://github.com/hadishanivar"
          target="_blank"
          rel="noreferrer"
          aria-label="گیت‌هاب هادی شنیور"
        >
          <FaGithub />
          github.com/hadishanivar
        </a>
      </p>
    </footer>
  );
}
