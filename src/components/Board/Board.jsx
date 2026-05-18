import { useState, useRef } from "react";
import Column from "../Column/Column";
import styles from "./Board.module.css";

const COLUMNS = [
  { id: "todo", label: "To Do" },
  { id: "active", label: "Active" },
  { id: "done", label: "Done" },
];

const INITIAL_STATE = {
  todo: [
    {
      id: "c1",
      name: "Design system audit",
      desc: "Review existing components for consistency.",
    },
    {
      id: "c2",
      name: "API integration",
      desc: "Connect auth endpoints to the frontend.",
    },
    {
      id: "c3",
      name: "Write unit tests",
      desc: "Cover edge cases in the form validation logic.",
    },
    {
      id: "c4",
      name: "Accessibility pass",
      desc: "Ensure WCAG AA compliance across all views.",
    },
  ],
  active: [],
  done: [],
};

export default function Board() {
  const [cards, setCards] = useState(INITIAL_STATE);

  // drag state kept in a ref — no re-render needed while dragging
  const drag = useRef({
    card: null,
    srcCol: null,
    srcIdx: null,
    dstCol: null,
    dstIdx: null,
  });

  // --- card field updates ---
  function updateCard(colId, cardId, field, value) {
    setCards((prev) => ({
      ...prev,
      [colId]: prev[colId].map((c) =>
        c.id === cardId ? { ...c, [field]: value } : c,
      ),
    }));
  }

  // --- drag handlers (passed down) ---
  function onDragStart(card, colId, idx) {
    drag.current = { ...drag.current, card, srcCol: colId, srcIdx: idx };
  }

  function onDragOver(colId, idx) {
    drag.current.dstCol = colId;
    drag.current.dstIdx = idx;
  }

  function onDrop(colId) {
    const { card, srcCol, srcIdx, dstIdx } = drag.current;
    if (!card) return;

    const resolvedDst = dstIdx ?? cards[colId].length;

    setCards((prev) => {
      const next = { ...prev };

      // remove from source
      const src = [...next[srcCol]];
      src.splice(srcIdx, 1);
      next[srcCol] = src;

      // insert into destination
      const dst = srcCol === colId ? [...src] : [...next[colId]];
      dst.splice(resolvedDst, 0, card);
      next[colId] = dst;

      return next;
    });

    drag.current = {
      card: null,
      srcCol: null,
      srcIdx: null,
      dstCol: null,
      dstIdx: null,
    };
  }

  function onDragEnd() {
    drag.current = {
      card: null,
      srcCol: null,
      srcIdx: null,
      dstCol: null,
      dstIdx: null,
    };
  }

  return (
    <div className={styles.board}>
      {COLUMNS.map((col) => (
        <Column
          key={col.id}
          colId={col.id}
          label={col.label}
          cards={cards[col.id]}
          dragRef={drag}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onDragEnd={onDragEnd}
          onUpdateCard={updateCard}
        />
      ))}
    </div>
  );
}
