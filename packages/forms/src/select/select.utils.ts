import { isRenderable, type DomAttributes } from "@uiid/utils";

import type { SelectListProps, SelectTriggerProps } from "./select.types";

/**
 * The listbox's accessible name. Base UI names the trigger after its Field's
 * label but leaves the listbox unnamed, which fails axe's
 * `aria-input-field-name`.
 *
 * A rendered `label` names it through `labelId`, the id Select hands the
 * label. With no label it takes the trigger's own `aria-label` or
 * `aria-labelledby`, top-level attributes ahead of `TriggerProps`, the order
 * the trigger itself spreads them in. A name the caller passes in `ListProps`
 * replaces all of it, so a copied `aria-labelledby` cannot outrank their
 * `aria-label`.
 */
export function getSelectListName(
  label: React.ReactNode,
  labelId: string,
  ListProps:
    | Pick<SelectListProps, "aria-label" | "aria-labelledby">
    | undefined,
  TriggerProps:
    | Pick<SelectTriggerProps, "aria-label" | "aria-labelledby">
    | undefined,
  domAttributes: DomAttributes,
): Pick<DomAttributes, "aria-label" | "aria-labelledby"> {
  if (ListProps?.["aria-label"] || ListProps?.["aria-labelledby"]) return {};
  if (isRenderable(label)) return { "aria-labelledby": labelId };

  const name: Pick<DomAttributes, "aria-label" | "aria-labelledby"> = {};
  const ariaLabel = domAttributes["aria-label"] ?? TriggerProps?.["aria-label"];
  const ariaLabelledBy =
    domAttributes["aria-labelledby"] ?? TriggerProps?.["aria-labelledby"];
  if (ariaLabel) name["aria-label"] = ariaLabel;
  if (ariaLabelledBy) name["aria-labelledby"] = ariaLabelledBy;
  return name;
}
