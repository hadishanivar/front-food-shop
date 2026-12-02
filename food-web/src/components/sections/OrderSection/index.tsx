import React, { useState } from "react";
import ButtonComponent from "@/components/buttons/ButtonSections";
import CmsImage from "@/components/CmsImage";
import styles from "./style.module.scss";
import { Order as OrderComponent } from "@/types/sections/order";

interface OrderProps {
  order: OrderComponent[];
}

export default function OrderSection({ order }: OrderProps) {
  const item = order[0];
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className={styles.order} id="order">
      <h1 className={styles.heading}>
        <span>سفارش</span> آنلاین
      </h1>

      <div className={styles.row}>
        <figure className={styles.image}>
          <CmsImage
            image={item.image}
            alt={item.image.alt}
            width={700}
            height={600}
            sizes="(max-width: 991px) 100vw, 40vw"
          />
        </figure>

        <form onSubmit={handleSubmit}>
          <div className={styles.inputBox}>
            <label>
              <span>نام و نام خانوادگی</span>
              <input
                type="text"
                name="name"
                placeholder="نام خود را وارد کنید"
                required
              />
            </label>
            <label>
              <span>ایمیل</span>
              <input
                type="email"
                name="email"
                placeholder="example@email.com"
                dir="ltr"
                required
              />
            </label>
          </div>

          <div className={styles.inputBox}>
            <label>
              <span>شماره تماس</span>
              <input
                type="tel"
                name="phone"
                placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                dir="ltr"
                required
              />
            </label>
            <label>
              <span>نام غذا</span>
              <input
                type="text"
                name="food"
                placeholder="مثلاً چیزبرگر"
                required
              />
            </label>
          </div>

          <label className={styles.fullLabel}>
            <span>نشانی تحویل</span>
            <textarea
              className={styles.textarea}
              placeholder="نشانی کامل خود را بنویسید"
              name="address"
              id="address"
              cols={30}
              rows={10}
              required
            />
          </label>

          <ButtonComponent>ثبت سفارش</ButtonComponent>

          {submitted && (
            <p className={styles.successMessage} role="status">
              سفارشت با موفقیت ثبت شد! به‌زودی باهات تماس می‌گیریم.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
