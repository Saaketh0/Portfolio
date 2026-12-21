import { StrictMode } from "react";
import { act, render } from "@testing-library/react";
import CanyonBackground from "./CanyonBackground";

test("pauses the canyon when offscreen and resumes when visible", () => {
  let visibility;
  let image;
  let nextFrame = 0;
  let motionChanged;
  const motion = { matches: false, addEventListener: (_event, callback) => { motionChanged = callback; }, removeEventListener() {} };
  const frames = new Map();
  const gl = {
    createProgram: jest.fn(() => ({})), createShader: jest.fn(() => ({})),
    shaderSource: jest.fn(), compileShader: jest.fn(), attachShader: jest.fn(),
    linkProgram: jest.fn(), useProgram: jest.fn(), bindBuffer: jest.fn(),
    createBuffer: jest.fn(() => ({})), bufferData: jest.fn(),
    getAttribLocation: jest.fn(() => 0), enableVertexAttribArray: jest.fn(),
    vertexAttribPointer: jest.fn(), getUniformLocation: jest.fn((_, name) => name),
    uniform2f: jest.fn(), uniform1f: jest.fn(), viewport: jest.fn(),
    bindTexture: jest.fn(), createTexture: jest.fn(() => ({})), texParameteri: jest.fn(),
    texImage2D: jest.fn(), drawArrays: jest.fn(), deleteTexture: jest.fn(),
    deleteBuffer: jest.fn(), deleteProgram: jest.fn(), deleteShader: jest.fn(),
  };
  const originalImage = window.Image;
  const originalObserver = window.IntersectionObserver;
  const originalMatchMedia = window.matchMedia;
  const originalRaf = window.requestAnimationFrame;
  const originalCancel = window.cancelAnimationFrame;
  const context = jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(gl);
  Object.defineProperty(document, "hidden", { configurable: true, value: false });
  window.Image = class { constructor() { image = this; this.width = 1280; this.height = 726; } };
  window.IntersectionObserver = class { constructor(callback) { visibility = callback; } observe() {} disconnect() {} };
  window.matchMedia = () => motion;
  window.requestAnimationFrame = jest.fn((callback) => { const id = ++nextFrame; frames.set(id, callback); return id; });
  window.cancelAnimationFrame = jest.fn((id) => frames.delete(id));
  try {
    const { unmount } = render(<StrictMode><CanyonBackground /></StrictMode>);
    expect(context).toHaveBeenCalledWith("webgl", expect.objectContaining({ alpha: false, depth: false }));
    expect(gl.uniform1f.mock.calls.filter(([name]) => name === "uPitch")).toHaveLength(2);
    act(() => image.onload());
    expect(frames.size).toBe(1);
    const [id, callback] = [...frames][0];
    frames.delete(id);
    act(() => callback(100));
    expect(gl.drawArrays).toHaveBeenCalledTimes(1);
    expect(frames.size).toBe(1);
    act(() => visibility([{ isIntersecting: false }]));
    expect(frames.size).toBe(0);
    act(() => visibility([{ isIntersecting: true }]));
    expect(frames.size).toBe(1);
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(frames.size).toBe(0);
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(frames.size).toBe(1);
    motion.matches = true;
    act(() => motionChanged());
    const [reducedId, reducedCallback] = [...frames][0];
    frames.delete(reducedId);
    act(() => reducedCallback(200));
    expect(frames.size).toBe(0);
    motion.matches = false;
    act(() => motionChanged());
    expect(frames.size).toBe(1);
    unmount();
    expect(frames.size).toBe(0);
    expect(gl.deleteTexture).toHaveBeenCalledTimes(1);
    expect(gl.deleteBuffer).toHaveBeenCalledTimes(2);
  } finally {
    context.mockRestore();
    window.Image = originalImage;
    window.IntersectionObserver = originalObserver;
    window.matchMedia = originalMatchMedia;
    window.requestAnimationFrame = originalRaf;
    window.cancelAnimationFrame = originalCancel;
    delete document.hidden;
  }
});
