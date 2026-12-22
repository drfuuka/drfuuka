"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { monsterImage, monsterName, monsters, topTier } from "@/data/monsters";

type Cell = { tier: number; key: number } | null;

const SLOTS = 12;
const START = [1, 1, 2, 2, 3, 4, 5, 6];

const opening = (): Cell[] =>
  Array.from({ length: SLOTS }, (_, i) => (START[i] ? { tier: START[i], key: i } : null));

/** Always leaves a move on the board: a lonely monster gets its twin. */
function pickTier(cells: Cell[], best: number) {
  const tally = new Map<number, number>();
  cells.forEach((cell) => cell && tally.set(cell.tier, (tally.get(cell.tier) ?? 0) + 1));
  const hasPair = Array.from(tally).some(([tier, n]) => n > 1 && tier < topTier);
  const singles = Array.from(tally.keys()).filter((tier) => tier < topTier).sort((a, b) => b - a);
  if (!hasPair && singles.length) return singles[Math.floor(Math.random() * Math.min(3, singles.length))];
  return Math.max(1, best - 1 - Math.floor(Math.random() * 3));
}

export function MergeBoard() {
  const [cells, setCells] = useState<Cell[]>(opening);
  const [best, setBest] = useState(6);
  const [merges, setMerges] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [burst, setBurst] = useState<number | null>(null);
  const [news, setNews] = useState("Drag a monster onto its twin, or pick one and then the other.");
  const nextKey = useRef(100);
  const ghostRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef<{ from: number; x: number; y: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = useState<number | null>(null);

  const drop = useCallback(
    (from: number, to: number) => {
      const a = cells[from];
      const b = cells[to];
      if (!a || from === to) return;
      const next = [...cells];

      if (b && b.tier === a.tier && a.tier < topTier) {
        const tier = a.tier + 1;
        const record = Math.max(best, tier);
        next[from] = null;
        next[to] = { tier, key: nextKey.current++ };
        // Every merge hatches one egg, so the board never runs dry.
        const empty = next.flatMap((cell, i) => (cell ? [] : [i]));
        const spot = empty[Math.floor(Math.random() * empty.length)];
        next[spot] = { tier: pickTier(next, record), key: nextKey.current++ };
        setBest(record);
        setMerges((n) => n + 1);
        setBurst(to);
        setNews(
          tier === topTier
            ? "Apex. That is the top of the ladder, all forty of them."
            : tier > best
              ? `New monster: ${monsterName(tier)}, tier ${tier} of ${topTier}.`
              : `Two ${monsterName(a.tier)}s make one ${monsterName(tier)}.`
        );
      } else {
        next[to] = a;
        next[from] = b;
      }
      setCells(next);
    },
    [cells, best]
  );

  useEffect(() => {
    if (burst === null) return;
    const timer = setTimeout(() => setBurst(null), 560);
    return () => clearTimeout(timer);
  }, [burst, merges]);

  const choose = (slot: number) => {
    if (picked === null) {
      if (cells[slot]) setPicked(slot);
      return;
    }
    drop(picked, slot);
    setPicked(null);
  };

  const hatch = () => {
    const empty = cells.flatMap((cell, i) => (cell ? [] : [i]));
    if (!empty.length) {
      setNews("The board is full. Merge a pair to make room.");
      return;
    }
    const next = [...cells];
    const tier = pickTier(cells, best);
    next[empty[0]] = { tier, key: nextKey.current++ };
    setCells(next);
    setNews(`Hatched: ${monsterName(tier)}, tier ${tier}.`);
  };

  const moveGhost = (x: number, y: number) => {
    const ghost = ghostRef.current;
    if (ghost) ghost.style.transform = `translate(${x}px, ${y}px) translate(-50%, -60%) scale(1.12)`;
  };

  return (
    <div>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {cells.map((cell, i) => (
          <button
            key={i}
            type="button"
            data-slot={i}
            aria-pressed={picked === i}
            aria-label={cell ? `${monsterName(cell.tier)}, tier ${cell.tier}` : "Empty slot"}
            className={`${cell ? "touch-none" : ""} ${burst === i ? "z-10" : ""} relative aspect-square select-none rounded-lg bg-royal-deep outline-offset-[-3px] transition-colors hover:bg-royal-light aria-pressed:bg-sun data-[over=true]:bg-royal-light`}
            onClick={(e) => {
              // Keyboard and assistive clicks; pointers are handled below.
              if (e.detail === 0) choose(i);
            }}
            onPointerDown={(e) => {
              drag.current = { from: i, x: e.clientX, y: e.clientY, moved: false };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const held = drag.current;
              if (!held || !cells[held.from]) return;
              if (!held.moved && Math.hypot(e.clientX - held.x, e.clientY - held.y) > 6) {
                held.moved = true;
                setPicked(null);
                setDragging(held.from);
              }
              if (held.moved) moveGhost(e.clientX, e.clientY);
            }}
            onPointerUp={(e) => {
              const held = drag.current;
              drag.current = null;
              setDragging(null);
              if (!held) return;
              if (!held.moved) {
                choose(i);
                return;
              }
              const target = document
                .elementFromPoint(e.clientX, e.clientY)
                ?.closest<HTMLElement>("[data-slot]");
              if (target) drop(held.from, Number(target.dataset.slot));
            }}
            onPointerCancel={() => {
              drag.current = null;
              setDragging(null);
            }}
          >
            {burst === i ? (
              <span aria-hidden className="ring-out absolute inset-0 rounded-full border-[6px] border-sun" />
            ) : null}
            {cell ? (
              <span
                key={cell.key}
                className="pop-in pointer-events-none absolute inset-[4%]"
                style={{ opacity: dragging === i ? 0.25 : 1 }}
              >
                <Image
                  src={monsterImage(cell.tier)}
                  alt=""
                  fill
                  unoptimized
                  draggable={false}
                  className="object-contain"
                />
              </span>
            ) : null}
            {cell ? (
              <span
                className="tnum pointer-events-none absolute left-2 top-1.5 text-sm font-bold"
                style={{ color: picked === i ? "#17111F" : "#FFFFFF" }}
              >
                {cell.tier}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {dragging !== null && cells[dragging] ? (
        <div
          ref={(el) => {
            ghostRef.current = el;
            if (el && drag.current) moveGhost(drag.current.x, drag.current.y);
          }}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-50 h-28 w-28 md:h-36 md:w-36"
        >
          <Image src={monsterImage(cells[dragging]!.tier)} alt="" fill unoptimized className="object-contain" />
        </div>
      ) : null}

      <div className="mt-5 flex items-center justify-between gap-5">
        <p aria-live="polite" className="flex min-h-[3.5rem] items-center text-lead font-bold leading-snug">
          {news}
        </p>
        <button type="button" onClick={hatch} className="btn shrink-0 bg-sun text-ink">
          Hatch an egg
        </button>
      </div>

      <div className="mt-8 border-t-2 border-royal-light pt-5">
        <p className="tnum text-base">
          <strong>{best}</strong> of {topTier} discovered, {merges} {merges === 1 ? "merge" : "merges"}
        </p>
        <ul className="mt-3 grid grid-cols-8 gap-1 sm:grid-cols-10 lg:grid-cols-[repeat(20,minmax(0,1fr))]">
          {monsters.map((name, i) => {
            const known = i < best;
            return (
              <li key={name} title={known ? name : `Tier ${i + 1}`} className="relative aspect-square">
                <Image
                  src={monsterImage(i + 1)}
                  alt={known ? name : ""}
                  fill
                  unoptimized
                  loading="lazy"
                  className="object-contain transition-[filter,opacity] duration-500"
                  style={known ? undefined : { filter: "brightness(0)", opacity: 0.38 }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
