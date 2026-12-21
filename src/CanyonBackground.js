import { useEffect, useRef } from 'react';

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';

const FRAGMENT = `
precision highp float;
uniform sampler2D uImg;
uniform vec2 uRes, uImgSize, uMouse, uTrail;
uniform float uPitch, uTime;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
}

float lumAt(vec2 iuv) { return dot(texture2D(uImg, iuv).rgb, vec3(.299, .587, .114)); }

// Crops the image to cover the screen, like object-fit: cover.
vec2 cover(vec2 uv) {
  float sa = uRes.x / uRes.y, ia = uImgSize.x / uImgSize.y;
  vec2 s = sa > ia ? vec2(1., ia / sa) : vec2(sa / ia, 1.);
  return (uv - .5) * s + .5;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  // Hex grid: the nearer centre of two offset square grids.
  float p = uPitch, q = uPitch * 1.7320508;
  vec2 a = vec2(floor(px.x / p + .5) * p, floor(px.y / q + .5) * q);
  vec2 b = vec2(floor((px.x - .5 * p) / p + .5) * p + .5 * p, floor((px.y - .5 * q) / q + .5) * q + .5 * q);
  vec2 c = distance(px, a) < distance(px, b) ? a : b;
  vec2 uv = vec2(c.x / uRes.x, 1. - c.y / uRes.y);
  vec2 iuv = cover(uv);
  float lum = lumAt(iuv);

  // Groove direction: the photo's brightness gradient turned 90 degrees, pointed downward.
  float e = .012;
  vec2 g = vec2((lumAt(iuv + vec2(e, 0.)) - lumAt(iuv - vec2(e, 0.))) / uImgSize.x,
                (lumAt(iuv + vec2(0., e)) - lumAt(iuv - vec2(0., e))) / uImgSize.y);
  vec2 dir = length(g) > 1e-7 ? normalize(vec2(-g.y, g.x)) : vec2(0., 1.);
  if (dot(dir, vec2(.3, 1.)) < 0.) dir = -dir;

  // Two drifting noise layers crossfade so the drift never jumps back; rescaled to keep contrast steady.
  vec2 np = vec2(c.x, uRes.y - c.y) / (p * 16.);
  float ph0 = fract(uTime * .15), ph1 = fract(uTime * .15 + .5);
  float w0 = 1. - abs(2. * ph0 - 1.), w1 = 1. - w0;
  float n = .5 + (w0 * (noise(np - dir * ph0 * 1.25) - .5) + w1 * (noise(np + vec2(17.3, 9.1) - dir * ph1 * 1.25) - .5)) / length(vec2(w0, w1));
  lum *= .55 + .9 * smoothstep(.25, .75, n);

  float r = lum < .05 ? 0. : .5 * p * sqrt(min(lum, 1.));
  float dotA = r > 0. ? 1. - smoothstep(r - .75, r + .75, distance(px, c)) : 0.;

  // Streak cores turn red and orange: dark at the edges, light in the middle.
  float tint = .6 * smoothstep(.73, .79, n);
  float shade = smoothstep(.77, 1.03, n);
  vec3 warm = shade < .5 ? mix(vec3(.35, .025, .015), vec3(.9, .12, .025), shade * 2.) : mix(vec3(.9, .12, .025), vec3(1., .65, .18), shade * 2. - 1.);
  vec3 color = mix(vec3(.97, .973, .96) * .4, warm * .85, tint);
  float cursorDistance = length((px - uMouse * uRes) / min(uRes.x, uRes.y));
  float trailDistance = length((px - uTrail * uRes) / min(uRes.x, uRes.y));
  float cursorGlow = (1. - smoothstep(.008, .104, cursorDistance)) * mix(1., smoothstep(.3, .8, n), smoothstep(.016, .104, cursorDistance));
  float trailGlow = (1. - smoothstep(.008, .104, trailDistance)) * smoothstep(.3, .8, n) * .55;
  vec3 cursorColor = mix(vec3(.95, .04, .02), vec3(1., .36, .035), smoothstep(.016, .104, cursorDistance));
  color = mix(color, cursorColor, max(cursorGlow, trailGlow) * .85);
  gl_FragColor = vec4(color * dotA, 1.);
}`;

/** The login background: the canyon photo as halftone dots, with red-orange streaks drifting down its grooves. */
export default function CanyonBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { alpha: false, depth: false, antialias: false });
    // No WebGL (hardware acceleration off, some VMs): leave the background plain.
    if (!gl) return;
    const program = gl.createProgram();
    const shaders = [];
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ]) {
      const shader = gl.createShader(type);
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    // One triangle that covers the whole screen.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniforms = Object.fromEntries(['uMouse', 'uTrail', 'uRes', 'uPitch', 'uTime', 'uImgSize'].map((name) => [name, gl.getUniformLocation(program, name)]));
    const uniform = (name) => uniforms[name];

    let mouse = null;
    let trail = null;
    let lastFrame = 0;
    let frame = 0;
    let imageReady = false;
    let visible = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const schedule = () => {
      if (imageReady && visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    };
    const pause = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const resize = () => {
      // ponytail: cap Retina rendering at 1.5x; raise if sharper dots are needed.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.round(canvas.clientWidth * dpr);
      const height = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uniform('uRes'), width, height);
      gl.uniform1f(uniform('uPitch'), 6 * dpr);
      schedule();
    };
    const moveCursor = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse = [(event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height];
      if (!trail) trail = [...mouse];
      gl.uniform2f(uniform('uMouse'), ...mouse);
      if (reducedMotion.matches) schedule();
    };
    const clearCursor = () => {
      mouse = null;
      trail = null;
      gl.uniform2f(uniform('uMouse'), -1, -1);
      gl.uniform2f(uniform('uTrail'), -1, -1);
      if (reducedMotion.matches) schedule();
    };
    clearCursor();
    canvas.addEventListener('pointermove', moveCursor);
    canvas.addEventListener('pointerleave', clearCursor);

    const draw = (now) => {
      frame = 0;
      if (!visible || document.hidden || !imageReady) return;
      if (mouse && trail) {
        const amount = 1 - Math.exp(-Math.min(now - lastFrame, 100) / 195);
        trail = trail.map((value, i) => value + (mouse[i] - value) * amount);
        gl.uniform2f(uniform('uTrail'), ...trail);
      }
      lastFrame = now;
      gl.uniform1f(uniform('uTime'), now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reducedMotion.matches) schedule();
    };

    const visibilityChanged = () => document.hidden ? pause() : schedule();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else pause();
    });
    observer.observe(canvas);
    document.addEventListener('visibilitychange', visibilityChanged);
    window.addEventListener('resize', resize);
    reducedMotion.addEventListener('change', schedule);
    resize();

    let texture;
    const image = new Image();
    image.onload = () => {
      texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.uniform2f(uniform('uImgSize'), image.width, image.height);
      imageReady = true;
      schedule();
    };
    image.src = `${process.env.PUBLIC_URL}/canyon.jpg`;

    return () => {
      image.onload = null;
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibilityChanged);
      window.removeEventListener('resize', resize);
      reducedMotion.removeEventListener('change', schedule);
      canvas.removeEventListener('pointermove', moveCursor);
      canvas.removeEventListener('pointerleave', clearCursor);
      pause();
      if (texture) gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      shaders.forEach((shader) => gl.deleteShader(shader));
    };
  }, []);

  return <canvas ref={ref} className="canyon-background" />;
}
