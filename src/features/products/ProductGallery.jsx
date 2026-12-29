import { useState, useEffect } from "react";
import styles from "./Products.module.css";

export default function ProductGallery({ images = [], titre = "Produit" }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const list = images.length > 0 ? images : ["https://picsum.photos/seed/shoplite/600/600"];
  const mainSrc = list[activeIndex] ?? list[0];

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrap}>
        <img src={mainSrc} alt={titre} className={styles.mainImage} />
      </div>
      {list.length > 1 && (
        <div className={styles.thumbs}>
          {list.map((src, idx) => (
            <button
              key={src + idx}
              type="button"
              className={`${styles.thumbBtn} ${idx === activeIndex ? styles.thumbBtnActive : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Afficher la vue ${idx + 1} de ${titre}`}
              aria-pressed={idx === activeIndex}
            >
              <img src={src} alt={`${titre} vue ${idx + 1}`} className={styles.thumbImg} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
