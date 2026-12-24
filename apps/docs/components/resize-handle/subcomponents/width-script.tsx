import type { WidthScriptProps } from "../resize-handle.types";
import { widthScript } from "../resize-handle.utils";

/**
 * Puts the saved widths on `<html>` before the first paint, so a panel never
 * opens at one width and jumps to another. The layout renders one in `<head>`,
 * with every width the app saves. A cookie would do the same, but reading one
 * makes every page render on request.
 */
export const WidthScript = ({ widths }: WidthScriptProps) => {
  return <script dangerouslySetInnerHTML={{ __html: widthScript(widths) }} />;
};
WidthScript.displayName = "WidthScript";
