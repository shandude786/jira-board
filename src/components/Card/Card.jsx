import { useRef } from "react";
import styles from "./Card.module.css";

export default function Card({
  card,
  colId,
  idx,
  dragRef,
  onDragStart,
  onDragEnd,
  onUpdate,
}) {
  const isDragging = dragRef.current.card?.id === card.id;

  const descRef = useRef(null);

  function autoResize(el) {
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }

  return (
    <div
      className={`${styles.card} ${isDragging ? styles.dragging : ""}`}
      draggable
      onDragStart={() => onDragStart(card, colId, idx)}
      onDragEnd={onDragEnd}
    >
      <span className={styles.handle} aria-hidden="true">
        ⠿
      </span>

      <input
        type="text"
        className={styles.name}
        placeholder="Card title"
        value={card.name}
        onChange={(e) => onUpdate("name", e.target.value)}
        onMouseDown={(e) => e.stopPropagation()}
      />

      <div className={styles.divider} />

      <textarea
        ref={descRef}
        className={styles.desc}
        placeholder="Add a description…"
        rows={1}
        value={card.desc}
        onChange={(e) => {
          onUpdate("desc", e.target.value);
          autoResize(e.target);
        }}
        onMouseDown={(e) => e.stopPropagation()}
      />
    </div>
  );
}
