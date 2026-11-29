"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const FINAL = [
  "Night log, 03:17. Exchange closing.",
  "Every subscriber has been disconnected except one.",
  "If you are reading this, a wrong turn brought you here. That is allowed.",
  "The page you dialed was taken down. Nobody was careless. It just went quiet.",
  "The line to Home is still open. Take it.",
];

const WRONG = [
  "The number you have dialed is not in service.",
  "All lines are busy. Hang up and try again.",
  "No answer. The exchange has been closed for years.",
  "That number was disconnected. Try the one written on the note.",
];

const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
const angle = (i: number) => -60 - i * 30;

export default function Exchange() {
  const path = usePathname();
  const [dialed, setDialed] = useState("");
  const [turn, setTurn] = useState(0);
  const [msg, setMsg] = useState(
    "Dial a 3 digit number using the dial below. The note on the wall may help."
  );
  const [connected, setConnected] = useState(false);
  const [secret, setSecret] = useState(false);
  const wrongIdx = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function press(n: number, i: number) {
    if (connected || dialed.length >= 3) return;
    setTurn(i * 30 + 60);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setTurn(0), 450);
    const next = dialed + n;
    setDialed(next);
    if (next.length < 3) {
      setMsg(`Dialing ${next}`);
      return;
    }
    if (next === "404") {
      setConnected(true);
      setMsg("Connected. The Night Operator is on the line.");
    } else if (next === "000") {
      setSecret(true);
      setMsg("Operator: \"Nobody dials 000 for fun. The note on the wall is honest. Dial 4, 0, 4.\"");
    } else {
      setMsg(WRONG[wrongIdx.current++ % WRONG.length]);
    }
  }

  function hangUp() {
    setDialed("");
    setConnected(false);
    setMsg("Receiver down. Dial a 3 digit number to try again.");
  }

  return (
    <main className="wrap">
      <header className="top">
        <p className="status">HTTP 404 · Exchange closed</p>
        <h1 className="title">Nobody picks up at this address.</h1>
        <p className="lede">
          The page <code className="path">{path}</code> does not exist on this site. The old
          telephone exchange that once connected it is shut, but one operator still answers the
          night line. You can leave any time with the link below.
        </p>
        <a className="home" href="/">Go to the home page</a>
      </header>

      <section className="booth" aria-label="Telephone exchange">
        <aside className="note">
          <p>Left on the wall, in red pencil:</p>
          <p className="red">Subscriber 404 still answers. Dial it. Do not let it ring out.</p>
        </aside>

        <div className="dialbox">
          <div className="dial" aria-label="Rotary dial">
            <div
              className="ring"
              style={{ transform: `rotate(${turn}deg)` }}
              aria-hidden="true"
            />
            {DIGITS.map((n, i) => (
              <button
                key={n}
                className="hole"
                style={{
                  transform: `rotate(${angle(i)}deg) translateX(104px) rotate(${-angle(i)}deg)`,
                }}
                onClick={() => press(n, i)}
                aria-label={`Dial ${n}`}
                disabled={connected}
              >
                {n}
              </button>
            ))}
            <div className="hub" aria-hidden="true">{dialed.padEnd(3, "·")}</div>
          </div>
          <button className="hang" onClick={hangUp}>Hang up</button>
        </div>
      </section>

      <p className="line" role="status" aria-live="polite">{msg}</p>

      {connected && (
        <section className="log" aria-label="Final broadcast from the night operator">
          {FINAL.map((l, i) => (
            <p key={i} style={{ animationDelay: `${i * 0.9}s` }}>{l}</p>
          ))}
          <a className="home big" href="/">Take the line home</a>
        </section>
      )}
      {secret && !connected && <p className="hint">Hint unlocked: 4 · 0 · 4</p>}
    </main>
  );
}
