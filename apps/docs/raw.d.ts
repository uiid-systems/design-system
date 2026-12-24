// Package source that the examples compile imports SVGs as text, the way Vite's `?raw` does.
declare module "*.svg?raw" {
  const text: string;
  export default text;
}
