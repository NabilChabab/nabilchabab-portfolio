import { Mesh, Program, Renderer, Triangle } from "ogl";
import { useEffect, useRef } from "react";

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

const FRAGMENT = `
precision highp float;
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 mousePos;

float ray(vec2 source, vec2 dir, vec2 coord, float seedA, float seedB, float speed) {
  vec2 toCoord = coord - source;
  float dist = length(toCoord);
  float angle = dot(toCoord / dist, dir);
  float reach = iResolution.x * 2.0;
  float falloff = clamp((reach - dist) / reach, 0.0, 1.0);
  float fade = clamp((iResolution.x - dist) / iResolution.x, 0.5, 1.0);
  float strength = clamp(
    0.75 + 0.15 * sin(angle * seedA + iTime * speed) + 0.2 * cos(-angle * seedB + iTime * speed),
    0.0, 1.0);
  return strength * falloff * fade * max(angle, 0.0);
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, iResolution.y - gl_FragCoord.y);
  vec2 source = vec2(0.5 * iResolution.x, -0.2 * iResolution.y);
  vec2 toMouse = normalize(mousePos * iResolution - source);
  vec2 dir = normalize(mix(vec2(0.0, 1.0), toMouse, 0.1));
  float light = 0.5 * ray(source, dir, coord, 36.2214, 21.11349, 1.5)
              + 0.4 * ray(source, dir, coord, 22.3991, 18.0234, 1.1);
  float b = 1.0 - coord.y / iResolution.y;
  gl_FragColor = vec4(light * vec3(0.1 + b * 0.8, 0.3 + b * 0.6, 0.5 + b * 0.5), light);
}`;

// The rays are soft, so half resolution looks the same and costs far less.
const RESOLUTION = 0.5;
const FRAME_MS = 1000 / 30;
const RESUME_AFTER_SCROLL_MS = 200;

/**
 * Light rays behind the page. They only move while the visitor is at the top
 * of the page and not scrolling; otherwise the last frame stays on screen.
 * Without WebGL, the CSS glow of .light-rays-container is shown instead.
 */
const Background3D = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    let renderer;
    try {
      renderer = new Renderer({
        dpr: RESOLUTION,
        alpha: true,
        antialias: false,
        depth: false,
        powerPreference: "low-power",
      });
    } catch {
      return undefined;
    }

    const { gl } = renderer;
    const { canvas } = gl;
    const uniforms = {
      iTime: { value: 0 },
      iResolution: { value: [1, 1] },
      mousePos: { value: [0.5, 0.5] },
    };
    const scene = new Mesh(gl, {
      geometry: new Triangle(gl),
      program: new Program(gl, {
        vertex: VERTEX,
        fragment: FRAGMENT,
        uniforms,
        depthTest: false,
      }),
    });

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = [0.5, 0.5];
    let frame = 0;
    let last = 0;
    let resumeTimer = 0;

    const draw = () => renderer.render({ scene });

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      const elapsed = now - last;
      if (elapsed < FRAME_MS - 2) return;
      last = now;
      // Capped, so the rays continue smoothly after a pause
      uniforms.iTime.value += Math.min(elapsed, 50) / 1000;
      const pos = uniforms.mousePos.value;
      pos[0] += (mouse[0] - pos[0]) * 0.15;
      pos[1] += (mouse[1] - pos[1]) * 0.15;
      draw();
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      clearTimeout(resumeTimer);
      frame = 0;
    };
    const start = () => {
      const atTop = window.scrollY < window.innerHeight;
      if (!frame && !still && !document.hidden && atTop) {
        frame = requestAnimationFrame(loop);
      }
    };

    const onScroll = () => {
      stop();
      resumeTimer = setTimeout(start, RESUME_AFTER_SCROLL_MS);
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMouseMove = (e) => {
      mouse[0] = e.clientX / window.innerWidth;
      mouse[1] = e.clientY / window.innerHeight;
    };
    const onResize = () => {
      const { clientWidth, clientHeight } = container;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight);
      uniforms.iResolution.value = [
        gl.drawingBufferWidth,
        gl.drawingBufferHeight,
      ];
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      draw();
    };
    // The browser took the graphics memory back: keep the CSS glow, never crash
    const onContextLost = () => {
      stop();
      removeListeners();
      canvas.remove();
    };

    const resizeObserver = new ResizeObserver(onResize);
    const removeListeners = () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
    };

    container.appendChild(canvas);
    onResize();
    resizeObserver.observe(container);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onContextLost);
    start();

    return () => {
      stop();
      removeListeners();
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="light-rays-container"
      aria-hidden="true"
    />
  );
};

export default Background3D;
