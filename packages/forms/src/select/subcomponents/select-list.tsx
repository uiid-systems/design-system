"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { List } from "@uiid/lists";

import { popupLayerListClassName } from "../../shared/popup-layer";
import type { SelectListProps } from "../select.types";

export const SelectList = ({ children, ...props }: SelectListProps) => {
  return (
    <BaseSelect.List
      data-slot="select-list"
      render={
        <List w="full" marker="none" className={popupLayerListClassName} />
      }
      {...props}
    >
      {children}
    </BaseSelect.List>
  );
};
SelectList.displayName = "SelectList";
