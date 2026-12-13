"use client";

import { useEffect, useRef, useState } from "react";

export default function Arcade({
  game,
  close,
}: {
  game: "snake" | "matrix";
  close: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const direction = useRef(1);
  const [round, setRound] = useState(0);
  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext("2d")!;
    node.focus();
    const drops = Array.from({ length: 40 }, () => Math.random() * -40);
    let snake = [210, 209, 208],
      food = 217,
      heading = 1;
    direction.current = 1;
    const timer = setInterval(
      () => {
        if (game === "matrix") {
          ctx.fillStyle = "rgba(5,14,11,.12)";
          ctx.fillRect(0, 0, 480, 288);
          ctx.font = "13px monospace";
          ctx.fillStyle = "#94f3ae";
          drops.forEach((y, i) => {
            ctx.fillText(
              String.fromCharCode(0x30a1 + Math.floor(Math.random() * 84)),
              i * 12,
              y * 14,
            );
            drops[i] = y > 21 && Math.random() > 0.84 ? 0 : y + 1;
          });
          return;
        }
        if (direction.current !== -heading) heading = direction.current;
        const head = snake[0] + heading;
        const wall =
          head < 0 ||
          head >= 540 ||
          (heading === 1 && head % 30 === 0) ||
          (heading === -1 && head % 30 === 29);
        if (head !== food) snake.pop();
        if (wall || snake.includes(head)) {
          clearInterval(timer);
          ctx.fillStyle = "#111e";
          ctx.fillRect(0, 100, 480, 78);
          ctx.fillStyle = "#fff";
          ctx.font = "18px monospace";
          ctx.fillText("Game over · Score " + (snake.length - 2), 130, 145);
          return;
        }
        snake = [head, ...snake];
        if (head === food) {
          const free = Array.from({ length: 540 }, (_, i) => i).filter(
            (i) => !snake.includes(i),
          );
          if (!free.length) {
            clearInterval(timer);
            ctx.fillText("You win!", 200, 140);
            return;
          }
          food = free[Math.floor(Math.random() * free.length)];
        }
        ctx.fillStyle = "#101813";
        ctx.fillRect(0, 0, 480, 288);
        [food, ...snake].forEach((n, i) => {
          ctx.fillStyle = i === 0 ? "#ff8558" : i === 1 ? "#fff" : "#a8dc95";
          ctx.fillRect((n % 30) * 16, Math.floor(n / 30) * 16, 14, 14);
        });
      },
      game === "matrix" ? 55 : 175,
    );
    return () => clearInterval(timer);
  }, [game, round]);
  const keys: Record<string, number> = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowUp: -30,
    ArrowDown: 30,
  };
  return (
    <div
      className="arcade"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
        if (keys[e.key]) {
          e.preventDefault();
          direction.current = keys[e.key];
        }
      }}
    >
      <canvas
        width={480}
        height={288}
        tabIndex={0}
        ref={canvas}
        aria-label={game + " animation"}
      />
      <div>
        {game === "snake" && (
          <>
            {Object.entries(keys).map(([name, value], i) => (
              <button
                key={name}
                aria-label={name}
                onClick={() => (direction.current = value)}
              >
                {"←→↑↓"[i]}
              </button>
            ))}
            <button onClick={() => setRound((r) => r + 1)}>Restart</button>
          </>
        )}
        <button onClick={close}>Exit</button>
      </div>
    </div>
  );
}
