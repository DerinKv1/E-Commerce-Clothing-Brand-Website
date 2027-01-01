"use client";

import { useEffect, useRef, useState } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Domain-warped draped fabric & warm limestone studio light shader.
// Designed specifically for KORA's palette: #F6F4F0 canvas, #E8E2D7 surface,
// #D4CABE deep fold, subtle #7C5C47 earth warmth, and #1F2A3C cool shadow hint.
const FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_pointer;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    // Subtle additive pointer bend
    vec2 ptr = vec2((u_pointer.x - 0.5) * aspect, u_pointer.y - 0.5);
    float dist = length(p - ptr);
    float ripple = exp(-dist * 2.6) * 0.08;
    vec2 warpDir = normalize(p - ptr + vec2(0.0001));
    p += warpDir * ripple * sin(u_time * 0.9 - dist * 5.0);

    float t = u_time * 0.22;

    // Layered domain warp mimicking heavy draped French Terry / linen folds
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.55, -t * 0.35)),
      fbm(p * 1.45 + vec2(5.2 - t * 0.4, 1.3 + t * 0.45))
    );

    float folds = fbm(p * 1.6 + q * 2.1 + vec2(t * 0.25, t * 0.18));

    // Flowing diagonal studio light bands (inspired by sunlit limestone walls)
    float diag = (p.x * 0.85 + p.y * 0.55);
    float lightShaft = 0.5 + 0.5 * sin(diag * 4.4 - t * 1.35 + q.x * 2.2);
    lightShaft = smoothstep(0.28, 0.95, lightShaft);

    float crest = smoothstep(0.45, 0.86, folds);
    float shadow = smoothstep(0.16, 0.62, folds);

    vec3 colCanvas = vec3(0.965, 0.957, 0.941);   // #F6F4F0
    vec3 colWarm   = vec3(0.902, 0.878, 0.835);   // #E6E0D5
    vec3 colFold   = vec3(0.796, 0.757, 0.706);   // #CBC1B4
    vec3 colEarth  = vec3(0.682, 0.616, 0.557);   // muted warm taupe
    vec3 colSlate  = vec3(0.745, 0.768, 0.792);   // whisper of navy-stone

    vec3 color = mix(colFold, colWarm, shadow);
    color = mix(color, colCanvas, crest * 0.82);

    // Warm sun-shaft sweep across the right side and gentle diagonal depth
    float rightFocus = smoothstep(-0.35, 0.75, p.x / max(aspect * 0.5, 0.5));
    color = mix(color, colEarth, (1.0 - lightShaft) * 0.16 * (0.45 + 0.55 * rightFocus));
    color = mix(color, colSlate, (1.0 - crest) * 0.08 * rightFocus);
    color += vec3(0.032, 0.028, 0.022) * lightShaft;

    // Fine woven fabric micro-grain
    float weaveX = sin(gl_FragCoord.x * 1.15);
    float weaveY = sin(gl_FragCoord.y * 1.15);
    float grain = (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.022;
    color += (weaveX * weaveY) * 0.0045 + grain;

    // Subtle left edge lift so hero typography always keeps crisp AAA contrast
    float leftScrim = smoothstep(0.55, 0.0, uv.x);
    color = mix(color, colCanvas, leftScrim * 0.52);

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function HeroAnimatedBackdrop() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      return;
    }

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const ptrLoc = gl.getUniformLocation(program, "u_pointer");

    let rafId = 0;
    let isVisible = true;
    let isDocHidden = document.hidden;
    let contextLost = false;
    let elapsed = 0;
    let lastTs = performance.now();

    const targetPtr = { x: 0.68, y: 0.52 };
    const currentPtr = { x: 0.68, y: 0.52 };

    const resize = () => {
      if (contextLost) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(container.clientWidth * dpr));
      const h = Math.max(1, Math.floor(container.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(resLoc, w, h);
    };

    const renderFrame = (ts: number) => {
      if (contextLost || !isVisible || isDocHidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      elapsed += dt;

      currentPtr.x += (targetPtr.x - currentPtr.x) * 0.06;
      currentPtr.y += (targetPtr.y - currentPtr.y) * 0.06;

      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(ptrLoc, currentPtr.x, currentPtr.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId && !contextLost && isVisible && !isDocHidden && !motionQuery.matches) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPtr.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetPtr.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    };

    const handleVisibility = () => {
      isDocHidden = document.hidden;
      if (isDocHidden) stopLoop();
      else startLoop();
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setWebglReady(false);
      stopLoop();
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stopLoop();
        setWebglReady(false);
      } else {
        setWebglReady(true);
        startLoop();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0 }
    );

    const ro = new ResizeObserver(resize);

    resize();
    setWebglReady(true);
    startLoop();

    io.observe(container);
    ro.observe(container);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      motionQuery.removeEventListener("change", handleMotionChange);
      if (!contextLost) {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_78%_32%,#dfd6c9_0%,#ece7de_42%,#f6f4f0_100%)]"
    >
      <canvas
        ref={canvasRef}
        className={`h-full w-full transition-opacity duration-700 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />
      {/* Subtle animated CSS light band as immediate visual fallback before WebGL hydrates */}
      {!webglReady ? (
        <div
          className="absolute inset-0 bg-[linear-gradient(125deg,transparent_22%,rgba(124,92,71,0.09)_46%,rgba(255,255,255,0.28)_55%,transparent_76%)] opacity-80"
        />
      ) : null}
    </div>
  );
}
