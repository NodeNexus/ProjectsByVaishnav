// hls.js ships its light build without its own typings; the API it exposes
// is the same as the full build's, minus subtitles, alternate audio and DRM,
// none of which a muted background video uses.
declare module 'hls.js/light' {
  export * from 'hls.js';
  export { default } from 'hls.js';
}
