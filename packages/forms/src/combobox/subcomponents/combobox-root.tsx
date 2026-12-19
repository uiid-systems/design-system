"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";

import type { SelectMultipleMode } from "../../select/select.types";
import { useKeywordFilter } from "../combobox.hooks";
import type { ComboboxRootProps } from "../combobox.types";

export const ComboboxRoot = <
  Value,
  Multiple extends SelectMultipleMode = false,
>({
  children,
  filter,
  locale,
  ...props
}: ComboboxRootProps<Value, Multiple>) => {
  const keywordFilter = useKeywordFilter<Value>(locale);

  return (
    <BaseCombobox.Root
      data-slot="combobox-root"
      locale={locale}
      // Only an unset filter falls back: `null` turns filtering off.
      filter={filter === undefined ? keywordFilter : filter}
      {...props}
    >
      {children}
    </BaseCombobox.Root>
  );
};
ComboboxRoot.displayName = "ComboboxRoot";
