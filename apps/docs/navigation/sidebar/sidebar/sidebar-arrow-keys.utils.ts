/**
 * Whether an arrow key on a sidebar row is the sidebar's to handle. Up and down move between rows. Left and right
 * only mean something on a row of a group, so anywhere else they go on to the page, which may have its own use for them.
 */
export const takesArrowKey = (key: string, inGroup: boolean) =>
  key === "ArrowUp" ||
  key === "ArrowDown" ||
  (inGroup && (key === "ArrowLeft" || key === "ArrowRight"));
