import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { describe, expect, it } from "vitest";

import popupLayerCss from "./popup-layer.module.css?raw";
import popupLayerTokensCss from "@uiid/tokens/component/popup-layer.tokens.css?raw";

/**
 * The shared popup layer renders Base UI's combobox parts for both Combobox and
 * Autocomplete. That is only sound because upstream ships one implementation
 * for both namespaces. If a future Base UI release forks them, these assertions
 * fail and the shared layer has to grow a real abstraction.
 */
describe("popup layer upstream identity", () => {
  const shared = [
    "Portal",
    "Backdrop",
    "Positioner",
    "Popup",
    "List",
    "Item",
    "Empty",
  ] as const;

  for (const part of shared) {
    it(`Autocomplete.${part} is the same component as Combobox.${part}`, () => {
      expect(BaseAutocomplete[part]).toBe(BaseCombobox[part]);
    });
  }

  it("Root and Value are the parts that genuinely differ", () => {
    expect(BaseAutocomplete.Root).not.toBe(BaseCombobox.Root);
    expect(BaseAutocomplete.Value).not.toBe(BaseCombobox.Value);
  });
});

/* happy-dom has no layout, so these read the stylesheet. The PopupMaxWidth story measures the cap in a browser. */
describe("popup layer tokens", () => {
  const popup = /\.popup-layer-popup \{[^}]*\}/.exec(popupLayerCss)?.[0] ?? "";
  const CAP =
    /var\(--popup-layer-popup-max-width,\s*var\(--available-width\)\s*\)/;

  it("are unset at :root, so each falls back where it is read", () => {
    expect(popupLayerTokensCss).toMatch(
      /--popup-layer-popup-max-width: initial;/,
    );
    expect(popupLayerTokensCss).toMatch(
      /--popup-layer-item-muted-color: initial;/,
    );
  });

  it("caps the popup's width and its minimum width, within the screen", () => {
    for (const property of ["min-width", "max-width"]) {
      const value = new RegExp(`\\b${property}:([^;]*);`).exec(popup)?.[1];
      expect(value).toMatch(CAP);
      expect(value?.replace(CAP, "")).toContain("var(--available-width)");
    }
  });

  /* Combobox and Autocomplete are not modal, so their dim must not take the
     presses meant for the page or for the input it covers. */
  it("keeps the backdrop out of the way of pointers", () => {
    const backdrop =
      /\.popup-layer-backdrop \{[^}]*\}/.exec(popupLayerCss)?.[0] ?? "";
    expect(backdrop).toMatch(/pointer-events:\s*none;/);
  });

  it("keeps an uncapped popup at least as wide as its trigger", () => {
    expect(popup).toMatch(/min-width:\s*min\(\s*var\(--anchor-width\),/);
  });

  it("pads a sized status line only while it has content", () => {
    expect(popupLayerCss).toMatch(
      /\.popup-layer-status-sized:not\(:empty\) \{[^}]*padding:/,
    );
    expect(popupLayerCss).not.toMatch(/\.popup-layer-status-sized\s*\{/);
  });

  it("colours a description from the muted token, then the popup's hue", () => {
    expect(popup).toContain(
      "--list-description-color: var(--popup-layer-item-muted-color, var(--palette-on-tint));",
    );
  });
});
