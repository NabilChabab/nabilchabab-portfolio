/**
 * public/splash/turn.mp4 has the avatar on its left half and, on the right,
 * what is transparent in white and black: no video format with transparency
 * works in every browser. This puts both together on a canvas.
 */
const VERTEX = `
attribute vec2 place;
varying vec2 at;
void main() {
  at = place;
  gl_Position = vec4(place * 2.0 - 1.0, 0.0, 1.0);
}`;
const FRAGMENT = `
precision mediump float;
uniform sampler2D video;
varying vec2 at;
void main() {
  float alpha = texture2D(video, vec2(0.5 + at.x * 0.5, at.y)).r;
  alpha = smoothstep(0.04, 0.96, alpha);
  vec3 color = texture2D(video, vec2(at.x * 0.5, at.y)).rgb;
  gl_FragColor = vec4(min(color, vec3(alpha)), alpha);
}`;

const createPainter = (canvas) => {
  const gl = canvas.getContext("webgl");
  if (!gl) throw new Error("No WebGL");

  const program = gl.createProgram();
  [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error("Shader not supported");
  }
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const place = gl.getAttribLocation(program, "place");
  gl.enableVertexAttribArray(place);
  gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  return (video) => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
};

/** Plays the turn once. onStart comes with the first image on the canvas. */
export const playTurn = async ({ file, video, canvas, onStart, isActive }) => {
  const paint = createPainter(canvas);
  const url = URL.createObjectURL(await file);
  video.muted = true;
  video.src = url;
  try {
    // Refused by some phones, for example to save the battery
    await video.play();
  } finally {
    URL.revokeObjectURL(url);
  }

  let started = false;
  const draw = () => {
    if (!isActive()) {
      video.pause();
      return;
    }
    if (video.readyState >= 2) {
      paint(video);
      if (!started) onStart();
      started = true;
    }
    if (!video.ended) requestAnimationFrame(draw);
  };
  draw();
};
