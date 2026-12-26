// Each study shares a grid of material coordinates. Interpolation between grids
// keeps the same thread continuous while the surface changes shape.
const TAU = Math.PI * 2;
const threads = 108;
const samples = 256;
const stride = (samples + 1) * 3;
const { sin, cos } = Math;

function surface(index: number) {
  const points = new Float32Array(threads * stride);
  for (let i = 0; i < threads; i++) {
    const v = i / (threads - 1) * 2 - 1;
    for (let j = 0; j <= samples; j++) {
      const u = j * TAU / samples;
      let x, y, z;
      if (index === 0) {
        const a = u * 1.5 + .56;
        const radius = 161 + 14 * sin(3*u) + 88*v*cos(a) + 16*cos(3*u + .2)*v*v;
        x = radius * cos(u);
        y = radius * sin(u);
        z = 68*sin(2*u - .6) + 98*v*sin(a) + 20*(1-v*v);
      } else if (index === 1) {
        const r = 63 + 21*v;
        x = r*(sin(u) + 2*sin(2*u));
        y = r*(cos(u) - 2*cos(2*u));
        z = -74*sin(3*u) + 30*v*cos(3*u);
      } else {
        const r = 145 + 45*cos(5*u + v) + 42*v;
        x = r*cos(u);
        y = r*sin(u);
        z = 64*sin(5*u + v) + 53*v;
      }
      const p = i*stride + j*3;
      points[p] = x;
      points[p+1] = y;
      points[p+2] = z;
    }
  }
  return points;
}

export function createSculpture(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const grids = [surface(0)];
  let from = grids[0], to = grids[0];
  const shape = new Float32Array(from);
  let morph = 1, clock = 0, last = 0, frame = 0;
  let playing = !reduced.matches, visible = false, light = false;

  function draw() {
    if (!ctx) return;
    const s = canvas.width / 640;
    ctx.setTransform(s, 0, 0, s, canvas.width/2, canvas.height/2);
    ctx.clearRect(-321, -281, 642, 562);
    const tilt = .56 + .18*sin(clock*.52);
    const twist = -.52 + .21*sin(clock*.34);
    const ca = cos(tilt), sa = sin(tilt), cb = cos(twist), sb = sin(twist);
    const blend = morph*morph*(3-2*morph);
    const color = ctx.createLinearGradient(-170,-200,168,212);
    const stops = light
      ? ["#753416","#c2582a","#9c411d","#da7541","#9d3613","#6c2b15"]
      : ["#964329","#f59960","#ffe2bb","#d46132","#ffac70","#81361e"];
    stops.forEach((value,i) => color.addColorStop(i/(stops.length-1),value));
    ctx.strokeStyle = color;
    ctx.lineWidth = light ? .88 : .95;
    ctx.globalCompositeOperation = light ? "source-over" : "lighter";
    for (let i = 0; i < threads; i++) {
      const v = i/(threads-1);
      let depth = 0;
      ctx.beginPath();
      for (let j = 0; j <= samples; j++) {
        const p = i * stride + j*3;
        if (from !== to) {
          for (let k=p; k<p+3; k++) shape[k] = from[k] + blend*(to[k]-from[k]);
        }
        const x = shape[p], y = shape[p+1], z = shape[p+2];
        const h = y*ca - z*sa;
        const d = y*sa + z*ca;
        const w = 1 + d*.00038;
        const px = (x*cb - h*sb)*w, py = (x*sb + h*cb)*w;
        if (j === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
        depth += d;
        if (j % 8 === 0 && j !== 0) {
          ctx.globalAlpha = (.39 + depth / 5000) * (.72+.28*sin(v*3.14));
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(px,py);
          depth = 0;
        }
      }
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = light ? "#983b1c" : "#ffe3bc";
    // Discrete flecks travel along the surface and scatter during a transition.
    const scatter = sin(morph * Math.PI);
    for (let i=0; i<760; i++) {
      const u = (i*0.61803399 + clock*.018) % 1;
      const j = Math.floor(u*samples);
      const p = (i*31 % threads)*stride + 3*j;
      const drift = 1 + .15*sin(34*i) + scatter*.56*sin(51*i);
      const f = u*samples - j;
      const x = shape[p] + f * (shape[p+3] - shape[p]);
      const y = shape[p+1] + f * (shape[p+4] - shape[p+1]);
      const z = shape[p+2] + f * (shape[p+5] - shape[p+2]);
      const h = y*ca - z*sa;
      const w = (1 + (y*sa+z*ca)*.00038) * drift;
      const r = .6 + .45 * sin(i*73);
      ctx.globalAlpha = .45 + .34*cos(i*47 + clock);
      ctx.beginPath();
      ctx.arc((x*cb - h*sb)*w,(x*sb + h*cb)*w,r,0,TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function tick(time: number) {
    frame = 0;
    if (document.hidden || !visible) return;
    const delta = Math.min(50, time - last);
    if (delta >= 1000/30 - 1) {
      last = time;
      if (playing) clock += delta / 1000;
      morph = Math.min(1, morph + delta / 900);
      draw();
      if (morph === 1) from = to;
    }
    if (playing || morph < 1) frame = requestAnimationFrame(tick);
  }
  function schedule() {
    if (visible && !document.hidden && !frame && (playing || morph < 1)) frame = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
  const size = new ResizeObserver(() => {
    const width = Math.round(canvas.clientWidth*Math.min(2, devicePixelRatio));
    if (width > 0 && canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round(width*560/640);
      draw();
    }
  });
  observer.observe(canvas);
  size.observe(canvas);
  document.addEventListener("visibilitychange",schedule);
  return {
    update(index: number, paused: boolean, isLight: boolean) {
      light = isLight;
      playing = !paused && !reduced.matches;
      const next = grids[index] ??= surface(index);
      if (next !== to) {
        from = new Float32Array(shape);
        to = next;
        morph = 0;
      }
      if (!playing) { shape.set(to); from = to; morph = 1; }
      draw();
      schedule();
    },
    destroy() {
      cancelAnimationFrame(frame);
      size.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange",schedule);
    }
  };
}
