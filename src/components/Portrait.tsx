"use client";

import Image from "next/image";
import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import portrait from "../../public/rahul.png";
import { ADAM7_BLOCKS, createDecoder, type Decoder } from "@/lib/adam7";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// The opening ripple belongs to the visit, so coming back to the homepage doesn't replay it.
let introduced = false;

export function Portrait({ className = "w-52 md:w-76" }: { className?: string }) {
  const frameRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captionRef = useRef<HTMLSpanElement>(null);
  const decoderRef = useRef<Decoder | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const caption = captionRef.current;
    if (!frame || !image || !canvas || !caption) return;

    const decoder = createDecoder(image, canvas, (pass) => {
      frame.toggleAttribute("data-decoding", pass !== null);
      if (pass === null) return;
      const { w, h } = ADAM7_BLOCKS[pass - 1];
      caption.textContent = `pass ${pass}/7 · ${w}×${h}`;
    });
    decoderRef.current = decoder;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    if (!introduced && !reducedMotion()) {
      image.decode().then(
        () => {
          if (cancelled) return;
          timer = setTimeout(() => {
            introduced = true;
            decoder.ripple(0.5, 0.35);
          }, 450);
        },
        () => {},
      );
    }

    return () => {
      cancelled = true;
      clearTimeout(timer);
      decoder.destroy();
    };
  }, []);

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (reducedMotion()) return;
    const box = event.currentTarget.getBoundingClientRect();
    decoderRef.current?.wake(
      (event.clientX - box.left) / box.width,
      (event.clientY - box.top) / box.height,
    );
  }

  function onClick(event: MouseEvent<HTMLButtonElement>) {
    if (reducedMotion()) return;
    const box = event.currentTarget.getBoundingClientRect();
    // Keyboard presses have no position, so they start from the middle.
    const fromKeyboard = event.detail === 0;
    decoderRef.current?.ripple(
      fromKeyboard ? 0.5 : (event.clientX - box.left) / box.width,
      fromKeyboard ? 0.5 : (event.clientY - box.top) / box.height,
    );
  }

  return (
    <button
      ref={frameRef}
      type="button"
      data-haptic="decode"
      onPointerMove={onPointerMove}
      onClick={onClick}
      className={`portrait relative mx-auto block ${className}`}
    >
      <Image
        ref={imageRef}
        src={portrait}
        alt="Illustrated portrait of Rahul Dahal"
        sizes="(min-width: 768px) 304px, 208px"
        className="h-auto w-full"
        loading="eager"
        draggable={false}
      />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
      <span
        ref={captionRef}
        aria-hidden
        className="portrait-caption absolute inset-x-0 top-full mt-2 text-center font-mono text-[11px] text-subtle"
      />
    </button>
  );
}
