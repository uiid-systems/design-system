"use client";

import { PopupLayerBackdrop } from "../../shared/popup-layer";
import type { AutocompleteBackdropProps } from "../autocomplete.types";

export const AutocompleteBackdrop = (props: AutocompleteBackdropProps) => {
  return <PopupLayerBackdrop slot="autocomplete-backdrop" {...props} />;
};
AutocompleteBackdrop.displayName = "AutocompleteBackdrop";
