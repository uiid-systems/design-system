import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { useCallback } from "react";

import type { ComboboxRootProps } from "./combobox.types";
import { getItemKeywords } from "./combobox.utils";

/**
 * The filter a root uses when it is given none: Base UI's default match on the
 * label, then the same match on each of the option's keywords.
 *
 * `multiple: true` picks the plain form of Base UI's `contains`, the one its
 * root defaults to in both modes. The single-select form also compares the
 * query to the selected value, which the root has already done by this point.
 */
export const useKeywordFilter = <Value>(
  locale: ComboboxRootProps<Value>["locale"],
) => {
  const { contains } = BaseCombobox.useFilter({ locale, multiple: true });

  return useCallback(
    (item: Value, query: string, itemToString?: (item: Value) => string) =>
      contains(item, query, itemToString) ||
      getItemKeywords(item).some((keyword) => contains(keyword, query)),
    [contains],
  );
};
