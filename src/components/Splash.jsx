import chef from "@/assets/chef.webp";
import Ticket from "@/components/Ticket";
import { MENU } from "@/config/menu";
import { endSplash, hasSplash } from "@/utils/splash";
import { playTurn } from "@/utils/turnPlayer";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// In ms. The video is 2.3 s; the arch and the ticket are timed in index.css.
const PLAY_MS = 2250;
const LEAVE_MS = 700;
const SKIP_MS = 200;
// Slow connection: not ready this long after the page was opened, no splash
const START_BEFORE_MS = 2500;

// The name comes out while the avatar turns to us
const NAME_AT_MS = 1150;
const NAME_TOO_LATE_MS = 1700;

const WORDS = ["Nabil", "Chabab"];

const root = document.documentElement;
let pending = hasSplash;

/** Where the hero has its avatar and each word of the name. */
const measure = () => {
  const text = [];
  const title = document.querySelector(".hero-name");
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) text.push(walker.currentNode);

  const words = WORDS.map((word) => {
    const node = text.find(({ data }) => data.includes(word));
    const range = document.createRange();
    const start = node.data.indexOf(word);
    range.setStart(node, start);
    range.setEnd(node, start + word.length);
    return range.getBoundingClientRect();
  });
  return {
    stage: document.querySelector(".hero-stage").getBoundingClientRect(),
    words,
    fontSize: parseFloat(getComputedStyle(title).fontSize),
  };
};

/**
 * Everything is placed where the hero has it, then moved to the middle of the
 * screen. To leave, it only has to go back: it lands exactly on the hero.
 */
const layout = ({ stage, words, fontSize }) => {
  const vw = root.clientWidth;
  const vh = window.innerHeight;
  const wide = vw >= 1024;

  // The body, from hair to shoes, is 1.45 times as tall as the stage is wide
  const bodyHeight = wide ? vh * 0.84 : Math.min(vh * 0.62, vw * 1.45);
  const scale = bodyHeight / (stage.width * 1.45);
  const top = vh * (wide ? 0.95 : 0.93) - bodyHeight * 1.02;
  const box = ({ left, top: y, width }) => ({ left, top: y, width });
  const move = (x, y, s) => `translate(${x}px, ${y}px) scale(${s})`;

  // Clear of the arch and the ticket
  const gap = bodyHeight * 0.45;
  const room = vw / 2 - gap - vw * 0.04;
  const widest = Math.max(...words.map(({ width }) => width));
  const wordScale = wide
    ? Math.min(room / widest, (vh * 0.36) / fontSize)
    : Math.min(
        (vw * 0.8) / widest,
        // Two lines above the head, which only touches the second one
        (top - vh * 0.05) / (words[0].height * 1.45),
      );

  return {
    fontSize,
    stage: {
      ...box(stage),
      "--from": move(
        vw / 2 - (stage.width * scale) / 2 - stage.left,
        top - stage.top,
        scale,
      ),
    },
    words: words.map((word, index) => {
      const width = word.width * wordScale;
      const height = word.height * wordScale;
      let x = vw / 2 - width / 2;
      let y = vh * 0.06 + index * height * 0.8;
      if (wide) {
        x = index ? vw / 2 + gap : vw / 2 - gap - width;
        y = vh * 0.4 - height / 2;
      }
      return {
        ...box(word),
        lineHeight: `${word.height}px`,
        "--from": move(x - word.left, y - word.top, wordScale),
      };
    }),
  };
};

/** Short opening of the home page: the avatar turns around and takes its place. */
const Splash = () => {
  // wait, play, leave, skip or done
  const [phase, setPhase] = useState(pending ? "wait" : "done");
  const [places, setPlaces] = useState(null);
  // Delay of the name in ms, null until its font is there
  const [nameDelay, setNameDelay] = useState(null);
  const played = useRef(pending);
  const video = useRef(null);
  const canvas = useRef(null);
  const drawing = useRef(false);

  // The hero waits for this too, see [data-splash] in index.css
  useLayoutEffect(() => {
    if (!played.current) return;
    root.dataset.splash = phase;
    pending = false;
    if (phase === "done") endSplash();
  }, [phase]);

  useEffect(
    () => () => {
      delete root.dataset.splash;
      delete root.dataset.splashName;
    },
    [],
  );

  useEffect(() => {
    if (phase !== "wait") return undefined;
    let active = true;
    const next = (value) => {
      if (active) setPhase(value);
      active = false;
    };
    const timer = setTimeout(
      () => next("done"),
      Math.max(0, START_BEFORE_MS - performance.now()),
    );
    drawing.current = true;
    playTurn({
      file: window.splashTurn,
      video: video.current,
      canvas: canvas.current,
      isActive: () => active || drawing.current,
      onStart: () => {
        if (!active) return;
        setPlaces(layout(measure()));
        next("play");
      },
    }).catch(() => next("done"));
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [phase]);

  // Text that changes size, as fonts arrive, moves the hero: aim again
  useEffect(() => {
    if (phase !== "play") return undefined;
    const observer = new ResizeObserver(() => setPlaces(layout(measure())));
    observer.observe(document.querySelector(".hero-name").parentElement);
    return () => observer.disconnect();
  }, [phase]);

  // The font can arrive after the start: only the name needs it
  useEffect(() => {
    if (phase !== "play") return undefined;
    let active = true;
    const start = performance.now();
    root.dataset.splashName = "late";
    document.fonts.load('800 1em "Barlow Condensed"').then(
      () => {
        const elapsed = performance.now() - start;
        if (!active || elapsed > NAME_TOO_LATE_MS) return;
        delete root.dataset.splashName;
        setPlaces(layout(measure()));
        setNameDelay(Math.max(0, NAME_AT_MS - elapsed));
      },
      () => {},
    );
    return () => (active = false);
  }, [phase]);

  useEffect(() => {
    if (phase === "done") drawing.current = false;
    const after = {
      play: [PLAY_MS, "leave"],
      leave: [LEAVE_MS, "done"],
      skip: [SKIP_MS, "done"],
    }[phase];
    if (!after) return undefined;
    const timer = setTimeout(() => setPhase(after[1]), after[0]);
    return () => clearTimeout(timer);
  }, [phase]);

  // Any sign that the visitor wants the page, or a new screen size, ends it
  useEffect(() => {
    if (phase === "done" || phase === "skip") return undefined;
    const skip = () => setPhase("skip");
    const events = ["pointerdown", "wheel", "touchmove", "keydown", "resize"];
    events.forEach((type) =>
      window.addEventListener(type, skip, { passive: true }),
    );
    return () =>
      events.forEach((type) => window.removeEventListener(type, skip));
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className="splash" data-phase={phase} aria-hidden="true">
      <div className="splash-room" />
      <video ref={video} className="splash-video" muted playsInline />
      {nameDelay !== null &&
        WORDS.map((word, index) => (
          <span
            key={word}
            className="splash-word font-display"
            style={{ ...places.words[index], fontSize: places.fontSize }}
          >
            <span style={{ animationDelay: `${nameDelay}ms` }}>{word}</span>
          </span>
        ))}
      <div className="splash-stage" style={places?.stage}>
        <div className="splash-body">
          <div className="splash-arch" />
          <canvas
            ref={canvas}
            width={480}
            height={984}
            className="splash-turn"
          />
          <img src={chef} alt="" className="splash-chef" />
        </div>
        <div className="splash-ticket">
          <Ticket {...MENU} />
        </div>
      </div>
    </div>
  );
};

export default Splash;
