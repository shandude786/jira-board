import { useState } from "react";
import Card from "../Card/Card";
import styles from "./Column.module.css";

export default function Column({
  colId,
  label,
  cards,
  dragRef,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onUpdateCard,
}) {
  const [isOver, setIsOver] = useState(false);
  const [dropIdx, setDropIdx] = useState(null);

  function getDropIndex(e, containerEl) {
    const cardEls = [...containerEl.querySelectorAll("[data-card-idx]")];
    for (const el of cardEls) {
      const { top, height } = el.getBoundingClientRect();
      if (e.clientY < top + height / 2) {
        return parseInt(el.dataset.cardIdx);
      }
    }
    return cards.length; // append to end
  }

  function handleDragOver(e) {
    e.preventDefault();
    setIsOver(true);
    const idx = getDropIndex(e, e.currentTarget.querySelector("[data-body]"));
    setDropIdx(idx);
    onDragOver(colId, idx);
  }

  function handleDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsOver(false);
      setDropIdx(null);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    onDrop(colId);
    setIsOver(false);
    setDropIdx(null);
  }

  return (
    <div
      className={`${styles.col} ${isOver ? styles.over : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className={styles.header}>
        <span className={styles.title}>{label}</span>
        <span className={styles.count}>{cards.length}</span>
      </div>

      <div className={styles.body} data-body>
        {cards.map((card, idx) => (
          <div key={card.id} data-card-idx={idx}>
            {dropIdx === idx && dragRef.current.srcCol !== null && (
              <div className={styles.dropLine} />
            )}
            <Card
              card={card}
              colId={colId}
              idx={idx}
              dragRef={dragRef}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onUpdate={(field, val) =>
                onUpdateCard(colId, card.id, field, val)
              }
            />
          </div>
        ))}

        {/* drop indicator at the end */}
        {dropIdx === cards.length && dragRef.current.srcCol !== null && (
          <div className={styles.dropLine} />
        )}
      </div>
    </div>
  );
}
