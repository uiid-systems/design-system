"use client";

import { createContext, useContext } from "react";

/*
 * The id of the message a `FieldRow` shows: its error while one shows,
 * otherwise its description.
 *
 * `Checkbox.Root` and `Radio.Root` read the message ids `Field.Item` scopes to
 * the row, so Base UI describes them already. `Switch.Root` (Base UI 1.9.0)
 * reads only the nearest `Field.Root`'s, which the row's messages never
 * register with, so the switch is described by this id explicitly.
 */
const FieldRowDescribedByContext = createContext<string | undefined>(undefined);

export const FieldRowDescribedByProvider = FieldRowDescribedByContext.Provider;

/** The id of the message the surrounding `FieldRow` shows, if any. */
export const useFieldRowDescribedBy = () =>
  useContext(FieldRowDescribedByContext);
