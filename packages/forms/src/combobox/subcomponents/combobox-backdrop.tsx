"use client";

import { PopupLayerBackdrop } from "../../shared/popup-layer";
import type { ComboboxBackdropProps } from "../combobox.types";

export const ComboboxBackdrop = (props: ComboboxBackdropProps) => {
  return <PopupLayerBackdrop slot="combobox-backdrop" {...props} />;
};
ComboboxBackdrop.displayName = "ComboboxBackdrop";
