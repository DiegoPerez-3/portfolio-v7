// The low-resolution field stores where the pointer has been. Only the glass
// needs sharp edges, so we compute the refraction at display resolution.
export function createReflections(layer) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false });
  if (!gl) return null;

  const program = gl.createProgram();
  function attach(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(
    gl.VERTEX_SHADER,
    `#version 300 es
    out vec2 uv;
    void main() {
      vec2 corner = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
      uv = vec2(corner.x, 1. - corner.y);
      gl_Position = vec4(corner * 2. - 1., 0., 1.);
    }`,
  );
  attach(
    gl.FRAGMENT_SHADER,
    `#version 300 es
    precision highp float;
    in vec2 uv;
    out vec4 color;
    uniform sampler2D trail;
    uniform vec2 size;
    uniform float time;
    const vec2 axis = vec2(.781, .625);
    const vec2 normal = vec2(-.625, .781);

    void main() {
      vec2 p = uv * size;
      float band = dot(p, normal) / 32.;
      float along = dot(p, axis);
      float f = fract(band) - .5;
      float phase = floor(band) * 2.37 + along * .037;
      float bend = sin(phase + time * 3.);
      // Each facet samples a different part of the trail. Its curved
      // bevel stretches the reflection into a fine point at the seam.
      float slope = tan(f * 2.83);
      vec2 q = p - axis * (slope * 13. + bend * 19. + f * 39.)
                 + normal * (f * 22. + 17. * sin(phase - time * 2.));
      float light = texture(trail, q / size).r;
      float edge = abs(f) * 2.;
      float rim = pow(edge, 6.);
      float ripple = sin(along * .065 - floor(band) * .84 + time * 4.);
      float focus = f * 3. + .65 * ripple + bend * .4;
      float shine = .25 + .53 * exp(-focus * focus) + .29 * f + .47 * rim;
      float hue = .5 + .5 * sin(phase * 1.16 + f * 6. + time * 2.);
      vec3 tint = mix(vec3(.45, .60, .83), vec3(.96, .81, .57), hue);
      float power = light * (.27 + .13 * light) * shine * (1. - smoothstep(.84, 1., edge));
      float shade = texture(trail, uv).r * smoothstep(.30, .50, -f) * .34;
      color = vec4(tint * power, power + shade);
    }`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const size = gl.getUniformLocation(program, 'size');
  const time = gl.getUniformLocation(program, 'time');
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  layer.append(canvas);

  let width, height, columns, rows, field, pixels;
  let previous;
  let frame = 0;
  let last = 0;

  function resize(w, h) {
    const scale = Math.min(devicePixelRatio, Math.sqrt(1600000 / (w * h)));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, w, h);
    width = w;
    height = h;
    columns = Math.ceil(w / 5);
    rows = Math.ceil(h / 5);
    // Keep fractional brightness between frames, even on high refresh displays.
    field = new Float32Array(columns * rows);
    pixels = new Uint8Array(field.length);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, columns, rows, 0, gl.RED, gl.UNSIGNED_BYTE, null);
    previous = null;
  }

  function stamp(x, y, strength) {
    const cx = (x * columns) / width - 0.5;
    const cy = (y * rows) / height - 0.5;
    for (let j = Math.max(0, Math.floor(cy - 20)); j <= Math.min(rows - 1, cy + 20); j++) {
      for (let i = Math.max(0, Math.floor(cx - 20)); i <= Math.min(columns - 1, cx + 20); i++) {
        const radius = ((i - cx) ** 2 + (j - cy) ** 2) / 400;
        if (radius >= 1) continue;
        const index = j * columns + i;
        field[index] = Math.min(255, field[index] + strength * (1 - radius) ** 4);
      }
    }
  }

  function draw(now) {
    const decay = Math.exp(-Math.max(0, now - last) / 390);
    last = now;
    let active = 0;
    for (let i = 0; i < field.length; i++) {
      field[i] *= decay;
      pixels[i] = field[i];
      active |= pixels[i];
    }
    if (active < 4) {
      clear();
      return;
    }
    gl.uniform1f(time, (now * 0.001) % (2 * Math.PI));
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, columns, rows, gl.RED, gl.UNSIGNED_BYTE, pixels);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = requestAnimationFrame(draw);
  }

  function move(x, y, box) {
    const now = performance.now();
    if (width !== box.width || height !== box.height) resize(box.width, box.height);
    // Deposit by distance rather than event count, including fast swipes.
    if (previous && now - previous.t < 120) {
      const dx = x - previous.x;
      const dy = y - previous.y;
      const distance = Math.hypot(dx, dy);
      const steps = Math.ceil(distance / 12);
      for (let i = 1; i <= steps; i++) {
        stamp(previous.x + (dx * i) / steps, previous.y + (dy * i) / steps, (1.18 * distance) / steps);
      }
    } else {
      stamp(x, y, 48);
    }
    previous = { x, y, t: now };
    if (!frame) {
      last = now;
      frame = requestAnimationFrame(draw);
    }
  }

  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = null;
    field?.fill(0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  }

  function dispose() {
    clear();
    gl.deleteTexture(texture);
    gl.useProgram(null);
    gl.deleteProgram(program);
    canvas.remove();
  }
  return { move, clear, dispose };
}
