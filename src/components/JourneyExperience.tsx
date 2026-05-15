"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { JourneySceneId, SceneAudioController } from "@/lib/sceneAudio";

type SceneId = JourneySceneId;

const sceneOrder: SceneId[] = ["freeze", "void", "anchor", "deploy", "map"];
const keyboardSeed = "invoicevendorstatement";
const flashTerms = ["invoice", "statement", "vendor", "revenue", "liability", "contract"];

const asset = {
  void:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBuUSzutbFOvvapmvUa94Nes_AtrAisrc1RcsiBOKKM_vbeyonYAx3Y9e7HPrboZPVo1k4-5CccBYi74SnoYJh7Cm7bWts0GlZnvuLdSK5NbnuLPGlqA3DTBA0Wtw2tbn1ZJIc66nYq54xjigW3Rny--H089J3Ad_XBHvhWu2h0HFGwEfoXkgmi93vNR_8WsAibhHkykCi6OfMS-dcu_5BFwqMrbtH2KBQ4-0OfVWtw4fPDEPFELZjY70dQ-4MPY2WymjfMfMqbKG4",
  invoice:
    "https://lh3.googleusercontent.com/aida/ADBb0uhi09VJv9GyFVnthnHNZqzxvcMAPPapAN7X9GHXLe-hsRHSuERwNr0lwFg4SvacXIqDMn1kCgksuyD7GXBYcu_He1fZyMSF30OJf37PJOGQER3x6DLZVohyJPiNnv9lYfJeGsOd9OXv_cOsT6YzglduO3nSXYzfMixjMkSJvfHp0j13H1JFZLVDNh4JSu-FYedngxMl1FaRbuv7MaM_H0JShYbizIU_8ih1l79xnsu9nl-UK92zgn98_g",
  doc:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAe90o1qECJRTwfC9AQdfLaC_OgBpne9FY7zHxDbeQ-Mdhi1HJ5G9wgZtjGFAChf32I4W9ej_NgbkmxOEUp1fyisikziAmU6Z3xxLSttmx68GlcLPVbBjXvfCF7sFJy85frvXaEL53APZLJS27K_PwXJxduVTPr4CD1AlyQxs2hN1JFF66WWbtsT8h_mtf3kGWNj2AV7f3C6NlDk0Y5gOKk8NSbC27l-toHJL2jKGvOnxYHeJBlmJlvJO3KLOGyTfnohl97VBgLEH8",
  bot:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuArOwU-b8-ICbauGwzcX9G9xwznW76qVBgXEkFYJz5fv-ez2zA7frVeTmmDa-7QhXEE-XWRruajLpG_I5xAP-aL83pUX9xGbjkOUE6YUN82oJXNQXI66YbbYsCqvfEm6yr15XF3OTyobI5nR1S8Z6GR8JuuomxDIndDQ2RKCuh73PJyrS5SrR2AeR22paVuubU-7Uak0Jax0ZpEbJ-xmGhFsgPZtKcUxv7plSii5HoCHdKjYbmtxvOCnmB5kIEmr8a3vqAx6yuy6aE",
  map:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAZkco5QM_KCwb_DmFy-VVw_KoM_ILlOGvVNtXz4yKt4HgrQtSjY3Kf-HsaEWeJhNhV-hKcMN9x6oD576DDaxqh9KSihBWG8FTfnfWwaXxzwGQKoodB8b3KN1vGw0kroMZztEOCHdMH82izpNqIvRG8o8dyerf7ngHZG5VCGsLQ-rtAHayrizfOvb5iXyZepiP8Z7GJaBbMqoE2wXnkbBrOw-2N3iFArtvpj5wLSRzKiQIXghAsYGFDbxgckTV87xg_MJcB95cka5A",
};

function scrambleLetters(source: string) {
  const letters = source.toUpperCase().split("");
  for (let index = letters.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [letters[index], letters[swapIndex]] = [letters[swapIndex], letters[index]];
  }
  return letters.slice(0, 10);
}

type IconName =
  | "add"
  | "add_circle"
  | "arrow_forward"
  | "bolt"
  | "brush"
  | "call_end"
  | "history_edu"
  | "hub"
  | "insights"
  | "mic"
  | "notifications"
  | "open_in_new"
  | "person"
  | "psychology"
  | "send"
  | "settings"
  | "smart_toy"
  | "tips_and_updates"
  | "translate"
  | "videocam"
  | "volume_off"
  | "volume_up"
  | "warehouse";

const iconPaths: Record<IconName, string[]> = {
  add: ["M12 5v14", "M5 12h14"],
  add_circle: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M12 8v8", "M8 12h8"],
  arrow_forward: ["M5 12h14", "M13 6l6 6-6 6"],
  bolt: ["M13 2 4 14h7l-1 8 10-13h-7l0-7Z"],
  brush: ["M9 18c-1.7 0-3 1.3-3 3", "M9 18c1.7 0 3 1.3 3 3", "M15 4l5 5-8.5 8.5a3.5 3.5 0 0 1-5-5L15 4Z"],
  call_end: ["M6 15l3-3 3 2 3-2 3 3 2-2c-4.6-4.5-11.4-4.5-16 0l2 2Z"],
  history_edu: ["M5 19V5a2 2 0 0 1 2-2h11v16H7a2 2 0 0 0-2 2Z", "M8 7h7", "M8 11h5"],
  hub: ["M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M5 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M19 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M10 7 6.5 16", "M14 7l3.5 9"],
  insights: ["M4 18V8", "M10 18V4", "M16 18v-7", "M22 18H2", "M20 6l-4 4-3-3-5 5"],
  mic: ["M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Z", "M19 11a7 7 0 0 1-14 0", "M12 18v4", "M8 22h8"],
  notifications: ["M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z", "M10 21h4"],
  open_in_new: ["M14 3h7v7", "M21 3l-9 9", "M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"],
  person: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M4 21a8 8 0 0 1 16 0"],
  psychology: ["M9 18H7a4 4 0 0 1-1-7.9A6 6 0 0 1 17.5 7 4.5 4.5 0 0 1 16 15.8V22", "M12 9v4", "M10 11h4"],
  send: ["M22 2 11 13", "M22 2l-7 20-4-9-9-4 20-7Z"],
  settings: ["M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z", "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2 3.5-.2-.1a1.7 1.7 0 0 0-1.9.3l-.3.2a1.7 1.7 0 0 0-.8 1.7v.2h-4v-.2a1.7 1.7 0 0 0-.8-1.7l-.3-.2a1.7 1.7 0 0 0-1.9-.3l-.2.1-2-3.5.1-.1a1.7 1.7 0 0 0 .3-1.9v-.4a1.7 1.7 0 0 0-1.4-1.1H4v-4h.2a1.7 1.7 0 0 0 1.4-1.1V8a1.7 1.7 0 0 0-.3-1.9L5.2 6l2-3.5.2.1a1.7 1.7 0 0 0 1.9-.3l.3-.2A1.7 1.7 0 0 0 10.4.4V.2h4v.2a1.7 1.7 0 0 0 .8 1.7l.3.2a1.7 1.7 0 0 0 1.9.3l.2-.1 2 3.5-.1.1a1.7 1.7 0 0 0-.3 1.9v.4a1.7 1.7 0 0 0 1.4 1.1h.2v4h-.2a1.7 1.7 0 0 0-1.4 1.1l.2.4Z"],
  smart_toy: ["M9 4h6", "M12 4v3", "M6 8h12a3 3 0 0 1 3 3v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-6a3 3 0 0 1 3-3Z", "M9 14h.01", "M15 14h.01", "M9 18h6"],
  tips_and_updates: ["M9 18h6", "M10 22h4", "M12 2a7 7 0 0 0-4 12.7c.8.6 1 1.4 1 2.3h6c0-.9.2-1.7 1-2.3A7 7 0 0 0 12 2Z"],
  translate: ["M4 5h10", "M9 3v2", "M6 9c1 2.3 2.7 4.2 5 5.5", "M12 9c-.9 2.1-2.5 4-5 5.5", "M14 21l4-9 4 9", "M16 17h4"],
  videocam: ["M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z", "M16 10l6-4v12l-6-4"],
  volume_off: ["M4 9v6h4l5 4V5L8 9H4Z", "M19 9l-4 4", "M15 9l4 4"],
  volume_up: ["M4 9v6h4l5 4V5L8 9H4Z", "M16 8a5 5 0 0 1 0 8", "M19 5a9 9 0 0 1 0 14"],
  warehouse: ["M3 10 12 4l9 6v10H3V10Z", "M7 20v-7h10v7", "M7 13h10", "M10 16h4"],
};

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg className={`app-icon ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true">
      {iconPaths[name].map((path, index) => (
        <path key={`${name}-${index}`} d={path} />
      ))}
    </svg>
  );
}

export default function JourneyExperience() {
  const refs = useRef<Record<SceneId, HTMLElement | null>>({
    freeze: null,
    void: null,
    anchor: null,
    deploy: null,
    map: null,
  });
  const holdTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioRef = useRef<SceneAudioController | null>(null);
  const [activeScene, setActiveScene] = useState<SceneId>("freeze");
  const [soundOn, setSoundOn] = useState(false);
  const [soundVolume, setSoundVolume] = useState(72);
  const [timeLeft, setTimeLeft] = useState(8);
  const [typed, setTyped] = useState("");
  const [keyboard, setKeyboard] = useState(() => keyboardSeed.toUpperCase().split("").slice(0, 10));
  const [freezeDone, setFreezeDone] = useState(false);
  const [cards, setCards] = useState(flashTerms);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [anchored, setAnchored] = useState(false);
  const [reply, setReply] = useState("");
  const [sentReply, setSentReply] = useState("");
  const [deployed, setDeployed] = useState(false);

  const activeIndex = sceneOrder.indexOf(activeScene);

  if (audioRef.current == null) {
    audioRef.current = new SceneAudioController();
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (top) {
          setActiveScene(top.target.id as SceneId);
        }
      },
      { threshold: [0.45, 0.7], rootMargin: "-10% 0px -15% 0px" },
    );

    Object.values(refs.current).forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    audioRef.current?.setScene(activeScene);
  }, [activeScene]);

  useEffect(() => {
    audioRef.current?.setVolume(soundVolume / 100);
  }, [soundVolume]);

  useEffect(() => {
    if (activeScene !== "freeze" || freezeDone) return;

    const timer = window.setInterval(() => {
      setKeyboard(scrambleLetters(keyboardSeed));
      setTimeLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setFreezeDone(true);
          return 0;
        }
        return current - 1;
      });
    }, 900);

    return () => window.clearInterval(timer);
  }, [activeScene, freezeDone]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) clearInterval(holdTimerRef.current);
      audioRef.current?.destroy();
    };
  }, []);

  async function toggleSound() {
    const nextSoundOn = !soundOn;
    setSoundOn(nextSoundOn);

    if (nextSoundOn) {
      audioRef.current?.setVolume(soundVolume / 100);
      await audioRef.current?.enable(activeScene);
      audioRef.current?.playAccent("success");
      return;
    }

    audioRef.current?.disable();
  }

  function goTo(id: SceneId) {
    audioRef.current?.playAccent("transition");
    refs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function pressKey(letter: string) {
    if (freezeDone) return;
    audioRef.current?.playAccent("tap");
    setTyped((current) => `${current}${letter.toLowerCase()}`.slice(0, 7));
  }

  function retryFreeze() {
    setTyped("");
    setTimeLeft(8);
    setFreezeDone(false);
    setKeyboard(scrambleLetters(keyboardSeed));
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!isDragging) return;
    setDragX((current) => current + event.movementX);
  }

  function releaseCard() {
    if (!isDragging) return;
    setIsDragging(false);
    if (Math.abs(dragX) > 90) {
      audioRef.current?.playAccent("transition");
      setCards((current) => current.slice(1));
      setDragX(0);
      return;
    }
    setDragX(0);
  }

  function startHold() {
    if (anchored || holdTimerRef.current) return;

    holdTimerRef.current = setInterval(() => {
      setHoldProgress((current) => {
        const next = current + 7;
        if (next >= 100) {
          if (holdTimerRef.current) {
            clearInterval(holdTimerRef.current);
            holdTimerRef.current = null;
          }
          audioRef.current?.playAccent("success");
          setAnchored(true);
          return 100;
        }
        return next;
      });
    }, 80);
  }

  function stopHold() {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (!anchored) setHoldProgress(0);
  }

  function sendReply() {
    audioRef.current?.playAccent("send");
    setSentReply(reply);
    const hasInvoice = /\binvoice\b/i.test(reply);
    setDeployed(hasInvoice);
    if (hasInvoice) {
      audioRef.current?.playAccent("success");
      window.setTimeout(() => goTo("map"), 500);
    }
  }

  return (
    <main className="interactive-kotoka">
      <header className="kotoka-topbar">
        <button className="brand-button" type="button" onClick={() => goTo("freeze")}>
          KOTOKA
        </button>
        <nav aria-label="หลัก">
          {[
            ["freeze", "ค้นพบ"],
            ["anchor", "ห้องทดลองของฉัน"],
            ["deploy", "ความท้าทาย"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={activeScene === id ? "is-active" : ""}
              onClick={() => goTo(id as SceneId)}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="top-icons" aria-label="เครื่องมือ">
          <button
            type="button"
            className={soundOn ? "sound-toggle is-on" : "sound-toggle"}
            aria-label={soundOn ? "Turn scene sound off" : "Turn scene sound on"}
            aria-pressed={soundOn}
            onClick={toggleSound}
          >
            <Icon name={soundOn ? "volume_up" : "volume_off"} />
          </button>
          <label className="volume-control" aria-label="Scene volume">
            <input
              type="range"
              min="0"
              max="100"
              value={soundVolume}
              onChange={(event) => setSoundVolume(Number(event.target.value))}
              aria-label="Scene volume"
              style={{ "--volume": `${soundVolume}%` } as CSSProperties}
            />
            <span>{soundVolume}%</span>
          </label>
          <button type="button" aria-label="Notifications">
            <Icon name="notifications" />
          </button>
          <button type="button" aria-label="Settings">
            <Icon name="settings" />
          </button>
          <span className="avatar-orb" />
        </div>
      </header>

      <nav className="scene-progress" aria-label="เลือกฉาก">
        {sceneOrder.map((scene, index) => (
          <button
            key={scene}
            type="button"
            className={activeIndex === index ? "is-current" : ""}
            onClick={() => goTo(scene)}
          >
            {index + 1}
          </button>
        ))}
      </nav>

      <section
        id="freeze"
        ref={(node) => {
          refs.current.freeze = node;
        }}
        className="journey-scene freeze-scene"
      >
        <div className="scene-grid freeze-grid">
          <div className="meeting-panel">
            <Image
              src="/anxiety.svg"
              alt="ผู้เรียนกำลังกังวลหน้าจอระบบขัดข้อง"
              fill
              priority
              unoptimized
              className="meeting-illustration"
            />
            <div className="call-pill">
              <span />
              สายที่สนทนา: 04:22
            </div>
            <div className="call-controls">
              <button type="button">
                <Icon name="mic" />
              </button>
              <button type="button">
                <Icon name="videocam" />
              </button>
              <button type="button" className="end-call">
                <Icon name="call_end" />
              </button>
            </div>
            <div className="anxiety-card">
              <div>
                <span>ระดับความกังวล</span>
                <strong>84%</strong>
              </div>
              <div className="meter">
                <span style={{ width: "84%" }} />
              </div>
            </div>
            <p className="thought-chip">“อินเทอร์เน็ตมีปัญหาหรือเปล่านะ...?”</p>
          </div>

          <div className="freeze-task">
            <div className="task-icon">
              <Icon name="bolt" />
            </div>
            <h1>ระบบขัดข้อง!</h1>
            <p>เอนเดอร์สันถูกแช่แข็งในเวลา แก้ปริศนาตามบริบทเพื่อกู้คืนการเชื่อมต่อ</p>
            <div className="countdown">
              <strong>{timeLeft}s</strong>
              <div className="meter warning">
                <span style={{ width: `${(timeLeft / 8) * 100}%` }} />
              </div>
            </div>
            <div className="typed-word">{typed || "invoice?"}</div>
            <div className="scramble-keyboard">
              {keyboard.map((letter, index) => (
                <button key={`${letter}-${index}`} type="button" onClick={() => pressKey(letter)}>
                  {letter}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="primary-pill"
              onClick={freezeDone ? () => goTo("void") : retryFreeze}
            >
              {freezeDone ? "ไปยังห้วงความจำ" : "แก้ปริศนาเพื่อดำเนินการต่อ"}
            </button>
          </div>
        </div>

        <div className="mission-strip">
          <div className="mission-title">
            <span>ภารกิจต่อไป</span>
            <button type="button" onClick={() => goTo("void")}>
              ดูทั้งหมด <Icon name="arrow_forward" />
            </button>
          </div>
          <div className="mission-cards">
            <article>
              <span className="bubble purple">
              <Icon name="brush" />
              </span>
              <h3>ตรรกะภาพ 101</h3>
              <p>เชี่ยวชาญศิลปะการจัดองค์ประกอบ 3 มิติและการจัดแสงแบบเคลย์มอร์ฟิก</p>
              <footer>4 บทเรียน</footer>
            </article>
            <article className="is-focused">
              <span className="bubble cyan">
              <Icon name="psychology" />
              </span>
              <h3>บริบททางปัญญา</h3>
              <p>การเรียนรู้ตามสถานการณ์กระตุ้นการจดจำที่รวดเร็วขึ้นได้อย่างไร</p>
              <footer>ขั้นสูง</footer>
            </article>
            <article className="community-card">
              <div className="community-art">
                <button type="button" onClick={() => goTo("void")}>
                  <Icon name="add" />
                </button>
              </div>
              <h3>กิจกรรมชุมชน</h3>
              <p>เข้าร่วมกับอีก 1.2k คนในกิจกรรมความร่วมมือวันนี้</p>
            </article>
          </div>
        </div>
      </section>

      <section
        id="void"
        ref={(node) => {
          refs.current.void = node;
        }}
        className="journey-scene void-scene"
      >
        <div className="void-orbit">
          <Image src={asset.void} alt="The Void" width={280} height={280} />
          <span className="orbit-line" />
          <button className="floating-word word-right" type="button">
            รายได้
          </button>
          <button className="floating-word word-left" type="button">
            หนี้สิน
          </button>
        </div>
        <div className="void-copy">
          <h2>
            หลงทางใน <span>ห้วงความจำที่หายไป</span>
            <br />
            ของความซับซ้อนใช่ไหม?
          </h2>
          <p>
            โคโค่รู้สึกสับสนและหลงลืมบริบทของคำศัพท์ทางการเงิน ไม่ต้องกังวล
            เราจะช่วยคุณหาทางออกและเปลี่ยนแนวคิดที่ล่องลอยเหล่านี้ให้เป็นจุดแข็งทางอาชีพของคุณ
          </p>
          <button type="button" className="primary-pill" onClick={() => goTo("anchor")}>
            หาทางออก
          </button>
        </div>
        <div className="swipe-stack" aria-label="กวาดแฟลชการ์ด">
          {cards.map((term, index) => (
            <button
              key={term}
              type="button"
              className="swipe-card"
              style={{
                transform:
                  index === 0
                    ? `translateX(${dragX}px) rotate(${dragX / 18}deg)`
                    : `translateY(${index * 10}px) rotate(${index % 2 ? 3 : -3}deg)`,
                zIndex: cards.length - index,
                opacity: 1 - index * 0.12,
              }}
              onPointerDown={index === 0 ? () => setIsDragging(true) : undefined}
              onPointerMove={index === 0 ? handlePointerMove : undefined}
              onPointerUp={index === 0 ? releaseCard : undefined}
              onPointerLeave={index === 0 ? releaseCard : undefined}
            >
              {term}
            </button>
          ))}
        </div>
        <div className="hint-chips">
          <button type="button">
            <Icon name="tips_and_updates" />
            ต้องการคำใบ้ไหม?
          </button>
          <button type="button">
            <Icon name="history_edu" />
            ดูกรณีศึกษา
          </button>
        </div>
      </section>

      <section
        id="anchor"
        ref={(node) => {
          refs.current.anchor = node;
        }}
        className="journey-scene anchor-scene"
      >
        <div className="anchor-header">
          <h2>ฉากที่ 3: หมุดหมายแห่งคำศัพท์</h2>
          <p>จดจำคำศัพท์ซับซ้อนด้วยสภาพแวดล้อมการเรียนรู้ 2 มิติที่เรียบง่าย ฝังความรู้ไว้ในความทรงจำของคุณ</p>
        </div>
        <article className={`flashcard ${anchored ? "is-anchored" : ""}`}>
          <div className="flash-image">
            <Image src={asset.invoice} alt="Invoice document" fill />
            {anchored ? <span className="snap-badge">Snap Contextual Capture</span> : null}
          </div>
          <div className="flash-body">
            <div>
              <h3>invoice</h3>
              <p>ใบแจ้งหนี้</p>
              <div className="pronounce">
                <Icon name="volume_up" />
                /ˈɪnvɔɪs/
                <span>|</span>
                <Icon name="warehouse" />
              </div>
            </div>
            <div className="hold-zone">
              <button
                type="button"
                onMouseDown={startHold}
                onMouseUp={stopHold}
                onMouseLeave={stopHold}
                onTouchStart={startHold}
                onTouchEnd={stopHold}
              >
                <span style={{ width: `${holdProgress}%` }} />
                {anchored ? "จับบริบทสำเร็จ" : "คลิกค้างไว้ เพื่อสร้างจุดยึดเหนี่ยว"}
              </button>
              <button type="button" className="secondary-pill" onClick={() => goTo("deploy")}>
                ไปตอบกับ Koko
              </button>
            </div>
          </div>
        </article>
        <div className="info-cards">
          <article>
            <Icon name="history_edu" />
            <h3>รากศัพท์</h3>
            <p>จากภาษาฝรั่งเศสยุคกลาง &apos;envoi&apos; หมายถึงการส่งหรือจัดส่งสินค้า</p>
          </article>
          <article>
            <Icon name="translate" />
            <h3>การใช้งาน</h3>
            <p>มักใช้ในธุรกิจ โลจิสติกส์ และบริการระดับมืออาชีพทั่วโลก</p>
          </article>
          <article>
            <Icon name="hub" />
            <h3>ที่เกี่ยวข้อง</h3>
            <p>ใบเสร็จ, ใบแจ้งยอด, บิล, บัญชีแยกประเภท, ธุรกรรม, การพาณิชย์</p>
          </article>
        </div>
      </section>

      <section
        id="deploy"
        ref={(node) => {
          refs.current.deploy = node;
        }}
        className="journey-scene deploy-scene"
      >
        <div className="deploy-header">
          <h2>ฉากที่ 4: การนำไปใช้จริง</h2>
          <div>
            <span>ภารกิจกำลังทำงาน</span>
            <span>การวิเคราะห์แบบเรียลไทม์</span>
          </div>
        </div>
        <div className="chat-shell">
          <div className="chat-feed">
            <div className="chat-row ai">
              <Icon name="smart_toy" className="bot-icon" />
              <p>สวัสดี! ฉันได้วิเคราะห์กิจกรรมทางการเงินล่าสุดของคุณแล้ว ฉันพบความคลาดเคลื่อนในบันทึกที่รอดำเนินการ เรามาตรวจสอบด้วยกันไหม?</p>
            </div>
            <div className="chat-row user">
              <Icon name="person" className="bot-icon" />
              <p>
                แน่นอน ช่วยดู <strong>ใบแจ้งหนี้</strong> ล่าสุดจากผู้ขายเทคโนโลยีให้หน่อยได้ไหม?
              </p>
            </div>
            <div className="chat-row ai">
              <Icon name="smart_toy" className="bot-icon" />
              <div>
                <p>ได้เลย ฉันดึงข้อมูลบันทึกมาแล้ว ดูเหมือนว่าจะมีการซ้ำซ้อนกันในฟิลด์ภาษี</p>
                <div className="invoice-mini-card">
                  <Image src={asset.doc} alt="Invoice thumbnail" width={56} height={56} />
                  <div>
                    <h3>ใบแจ้งหนี้ #8842-X</h3>
                    <span>TechFlow Solutions • $1,240.00</span>
                  </div>
                  <Icon name="open_in_new" />
                </div>
              </div>
            </div>
            {sentReply ? (
              <div className="chat-row user reply-preview">
                <Icon name="person" className="bot-icon" />
                <p>
                  {sentReply.split(/(invoice)/i).map((part, index) =>
                    /invoice/i.test(part) ? (
                      <strong className="deployed-word" key={`${part}-${index}`}>
                        {part}
                      </strong>
                    ) : (
                      <span key={`${part}-${index}`}>{part}</span>
                    ),
                  )}
                </p>
              </div>
            ) : null}
          </div>
          <div className="chat-input">
            <Icon name="add_circle" />
            <input
              value={reply}
              onChange={(event) => setReply(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") sendReply();
              }}
              placeholder="ตอบผู้ขายโดยใช้คำว่า invoice..."
            />
            <button type="button" aria-label="Mic">
              <Icon name="mic" />
            </button>
            <button type="button" onClick={sendReply} aria-label="Send">
              <Icon name="send" />
            </button>
          </div>
          <div className="mascot-card">
            <Image src={asset.bot} alt="Koko mascot" width={130} height={130} />
            <span>Koko กำลังคิด...</span>
          </div>
        </div>
      </section>

      <section
        id="map"
        ref={(node) => {
          refs.current.map = node;
        }}
        className="journey-scene map-scene"
      >
        <div className="map-panel">
          <div className="simulated-google-map" aria-hidden="true">
            <svg className="mock-map-lines" viewBox="0 0 1200 720">
              <path className="water-path" d="M185 -40 C245 75 210 135 295 205 C390 283 560 235 646 315 C730 393 650 505 760 595 C830 653 918 665 990 760" />
              <path className="road-path road-primary" d="M-40 214 C130 188 245 206 382 246 C510 283 602 313 746 320 C922 329 1045 292 1240 282" />
              <path className="road-path road-primary" d="M-50 525 C132 488 246 459 390 422 C540 384 650 365 792 338 C962 306 1080 254 1245 222" />
              <path className="road-path road-secondary" d="M70 55 C190 145 292 220 420 325 C550 430 660 530 798 675" />
              <path className="road-path road-secondary" d="M1015 -30 C875 98 784 185 672 294 C552 412 438 536 310 755" />
              <path className="road-path road-secondary" d="M140 680 C250 560 345 468 474 380 C612 286 744 202 912 84" />
              <path className="road-path road-local" d="M18 118 C122 128 212 152 300 196 C388 240 460 288 560 342" />
              <path className="road-path road-local" d="M42 345 C155 328 252 330 360 352 C472 374 584 410 718 456" />
              <path className="road-path road-local" d="M160 710 C248 635 338 590 454 550 C574 508 700 492 860 470 C1015 448 1108 418 1210 390" />
              <path className="road-path road-local" d="M560 -25 C600 110 624 220 655 332 C688 452 732 568 810 742" />
              <path className="road-path road-local" d="M345 -35 C390 84 420 202 450 320 C486 464 528 586 580 746" />
              <path className="road-path road-local" d="M895 -28 C806 94 750 195 700 315 C648 438 600 552 526 744" />
              <path className="transit-path transit-blue" d="M10 378 C170 352 318 334 485 325 C650 316 805 310 1000 286 C1095 274 1165 260 1240 246" />
              <path className="transit-path transit-green" d="M216 40 C330 150 420 236 518 318 C630 412 748 500 908 635" />
            </svg>
            <div className="map-blocks" aria-hidden="true">
              {Array.from({ length: 48 }, (_, index) => (
                <span key={index} className={`city-block block-${index + 1}`} />
              ))}
            </div>
            <span className="district district-asok">อโศก</span>
            <span className="district district-silom">สีลม</span>
            <span className="district district-sathorn">สาทร</span>
            <span className="district district-river">แม่น้ำเจ้าพระยา</span>
            <span className="map-park park-a" />
            <span className="map-park park-b" />
            <span className="map-park park-c" />
            <span className="map-park park-d" />
            <span className="map-poi poi-office">Office</span>
            <span className="map-poi poi-cafe">Cafe</span>
            <span className="map-poi poi-bts">BTS</span>
          </div>
          <div className="grid-overlay" />
          <svg className="connection-lines" viewBox="0 0 1000 600" aria-hidden="true">
            <path d="M300 390 C395 300 455 292 510 255 C600 195 675 300 760 350" />
          </svg>
          <div className="map-node vendor">
            <span className="map-pin-icon store-pin" />
            <strong>ร้านค้า</strong>
          </div>
          <div className="map-node statement">
            <span className="map-pin-icon document-pin" />
            <strong>ใบแจ้งยอด</strong>
          </div>
          <article className={`map-invoice-card ${deployed ? "is-pinned" : ""}`}>
            <div>
              <span className="invoice-glyph" aria-hidden="true" />
              <small>โหนดที่ทำงานอยู่</small>
            </div>
            <h2>ใบแจ้งหนี้</h2>
            <p>สำนักงานใหญ่กรุงเทพ</p>
            <footer>
              <span>ยอดรวมทั้งหมด</span>
              <strong>$4,250.00</strong>
            </footer>
          </article>
          <div className="map-mascot">
            <div className="mascot-body">
              <span />
              <span />
            </div>
            <button type="button">
              <span className="chat-glyph" aria-hidden="true" />
            </button>
          </div>
          <div className="map-status">
            <strong>สถานะระบบเรียลไทม์</strong>
            <div className="meter">
              <span style={{ width: "88%" }} />
            </div>
            <small>การซิงโครไนซ์: 88%</small>
          </div>
          <div className="map-location">
            <span className="location-dot" aria-hidden="true" />
            กรุงเทพฯ, ประเทศไทย
          </div>
          <button type="button" className="map-cta" onClick={() => goTo("freeze")}>
            <span className="cta-plus" aria-hidden="true">+</span>
            ปักหมุดคำแรกของคุณ
          </button>
        </div>
        <div className="map-cards">
          <article>
            <Icon name="insights" />
            <strong>+12% vs LY</strong>
            <h3>ประสิทธิภาพตามบริบท</h3>
            <p>ติดตามความก้าวหน้าในการเรียนรู้ของคุณบนแผนที่อัจฉริยะ</p>
          </article>
          <article className="community-summary">
            <div className="avatar-stack">
              <span />
              <span />
              <span />
              <b>+18</b>
            </div>
            <h3>ศูนย์รวมชุมชน</h3>
            <p>โหนดที่เพิ่งเยี่ยมชมโดยกลุ่มการเรียนรู้ของคุณ</p>
          </article>
          <article className="pro-map-card">
            <h3>ปลดล็อกแผนที่เมืองแบบเต็ม</h3>
            <button type="button">เปลี่ยนเป็นพรีเมียม</button>
          </article>
        </div>
      </section>
    </main>
  );
}
