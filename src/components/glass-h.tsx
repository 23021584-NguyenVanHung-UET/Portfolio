"use client";

import { useEffect, useRef, useState } from "react";
import { FRAGMENT, VERTEX } from "@/lib/glass-shader";
import { readTheme, type Theme } from "@/lib/use-theme";

/* Chữ H chuyển động. Ảnh tĩnh nằm dưới sẽ hiện thay khi máy không có WebGL,
   chạy quá chậm, hoặc người xem tắt chuyển động. */
export function GlassH() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    return drawGlass(canvas, setLive);
  }, []);

  return (
    <>
      <div className={`absolute inset-0 bg-glass-h bg-contain bg-center bg-no-repeat ${live ? "opacity-0" : ""}`} />
      <canvas ref={ref} className={`absolute inset-0 size-full ${live ? "" : "opacity-0"}`} />
    </>
  );
}

type Look = { program: WebGLProgram; size: WebGLUniformLocation | null; time: WebGLUniformLocation | null; tilt: WebGLUniformLocation | null; edge: WebGLUniformLocation | null };

function drawGlass(canvas: HTMLCanvasElement, setLive: (live: boolean) => void) {
  const context = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "high-performance" });
  if (!context) return;
  const gl = context;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const build = (theme: Theme): Look | null => {
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT[theme]));
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    const at = (name: string) => gl.getUniformLocation(program, name);
    return { program, size: at("R"), time: at("T"), tilt: at("P"), edge: at("E") };
  };
  const looks: Partial<Record<Theme, Look | null>> = {};
  const currentLook = () => {
    const theme = readTheme();
    if (looks[theme] === undefined) looks[theme] = build(theme);
    return looks[theme];
  };

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const area = canvas.closest("section") ?? canvas;
  const events = new AbortController();
  let visible = false;
  let stopped = false;
  let raf = 0;
  let last = 0;
  let frames = 0;
  let slow = 0;
  let quality = 1;
  let time = 3;
  const tilt = { x: 0, y: 0, toX: 0, toY: 0 };

  const stop = () => {
    stopped = true;
    setLive(false);
  };

  const frame = (now: number) => {
    raf = 0;
    if (!visible || stopped || calm.matches) return;
    const delta = last ? now - last : 16;
    last = now;

    /* Máy chậm thì giảm độ phân giải dần, chậm quá thì dừng ở ảnh tĩnh */
    if (frames > 5 && delta > 30 && delta < 1500) slow += 1;
    else if (slow > 0) slow -= 0.5;
    if (slow > 8) {
      slow = 0;
      if (quality <= 0.45) return stop();
      quality *= 0.8;
    }

    const look = currentLook();
    if (!look) return stop();

    time += Math.min(delta, 60) / 1000;
    tilt.x += (tilt.toX - tilt.x) * 0.05;
    tilt.y += (tilt.toY - tilt.y) * 0.05;
    const size = Math.round(Math.max(240, Math.min(1000, canvas.clientWidth * Math.min(1.5, devicePixelRatio || 1)) * quality));
    if (canvas.width !== size) {
      canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
    gl.useProgram(look.program);
    gl.uniform2f(look.size, size, size);
    gl.uniform1f(look.time, time);
    gl.uniform2f(look.tilt, tilt.x, tilt.y);
    gl.uniform1f(look.edge, 0.9 / size);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frames += 1;
    if (frames === 2) setLive(true);
    raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    last = 0;
    if (calm.matches) {
      frames = 0;
      setLive(false);
    } else if (visible && !stopped && !raf) {
      raf = requestAnimationFrame(frame);
    }
  };

  const observer = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    wake();
  });
  observer.observe(canvas);

  const options = { signal: events.signal };
  area.addEventListener(
    "pointermove",
    (event) => {
      const box = area.getBoundingClientRect();
      const { clientX, clientY } = event as PointerEvent;
      tilt.toX = ((clientX - box.left) / box.width) * 2 - 1;
      tilt.toY = ((clientY - box.top) / box.height) * 2 - 1;
    },
    options,
  );
  area.addEventListener("pointerleave", () => (tilt.toX = tilt.toY = 0), options);
  calm.addEventListener("change", wake, options);
  canvas.addEventListener("webglcontextlost", stop, options);

  return () => {
    visible = false;
    cancelAnimationFrame(raf);
    observer.disconnect();
    events.abort();
  };
}
