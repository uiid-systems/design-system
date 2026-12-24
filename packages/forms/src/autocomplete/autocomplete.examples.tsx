"use client";

import { SearchIcon } from "@uiid/icons/search";
import { Group, Stack } from "@uiid/layout";
import { PALETTE_HUES } from "@uiid/tokens";
import { Text } from "@uiid/typography";
import { useState } from "react";

import { Field } from "../field/field";
import { Form } from "../form/form";
import { Autocomplete } from "./autocomplete";
import { MOCK_AUTOCOMPLETE_ITEMS } from "./autocomplete.mocks";
import type { AutocompleteProps } from "./autocomplete.types";

type Size = NonNullable<AutocompleteProps["size"]>;

const SIZES: Size[] = ["xsmall", "small", "medium", "large"];

const DESCRIPTION = "Suggestions narrow as you type; any value is accepted.";
const ERROR = "We don't stock that fruit";

/*
 * Autocomplete suggests without constraining — the typed value stands on its
 * own. Reach for Combobox when the value has to come from the list.
 */
export const Default = () => (
  <Autocomplete items={MOCK_AUTOCOMPLETE_ITEMS} placeholder="Search fruit" />
);

/* The tier reaches the input, so an autocomplete lines up with a sibling Input. */
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Autocomplete
        key={size}
        size={size}
        label={size}
        items={MOCK_AUTOCOMPLETE_ITEMS}
        placeholder="Search fruit"
      />
    ))}
  </Stack>
);

/*
 * A hue tints the whole field surface — background, border, and foreground all
 * resolve from the one prop, so the control reads as a tinted surface rather
 * than a neutral one with an accent. The same hue rides into the dropdown
 * popup, which is a `Card`, so it is visible on open.
 */
export const Colors = () => (
  <Stack gap={4}>
    {PALETTE_HUES.map((color) => (
      <Autocomplete
        key={color}
        color={color}
        label={color}
        items={MOCK_AUTOCOMPLETE_ITEMS}
        placeholder="Search fruit"
      />
    ))}
  </Stack>
);

export const WithLabel = () => (
  <Autocomplete
    label="Fruit"
    description={DESCRIPTION}
    items={MOCK_AUTOCOMPLETE_ITEMS}
    placeholder="Search fruit"
  />
);

export const BeforeAfterSlots = () => (
  <Autocomplete
    label="Fruit"
    before={<SearchIcon />}
    items={MOCK_AUTOCOMPLETE_ITEMS}
    placeholder="Search fruit"
  />
);

export const Disabled = () => (
  <Stack gap={4}>
    <Autocomplete label="Disabled" disabled items={MOCK_AUTOCOMPLETE_ITEMS} />
    <Autocomplete
      label="Read only"
      readOnly
      defaultValue="cherry"
      items={MOCK_AUTOCOMPLETE_ITEMS}
    />
  </Stack>
);

export const Required = () => (
  <Autocomplete label="Fruit" required items={MOCK_AUTOCOMPLETE_ITEMS} />
);

export const Invalid = () => (
  <Form errors={{ fruit: ERROR }}>
    <Autocomplete name="fruit" label="Fruit" items={MOCK_AUTOCOMPLETE_ITEMS} />
  </Form>
);

export const Controlled = () => {
  const [value, setValue] = useState("apple");

  return (
    <Stack gap={3}>
      <Autocomplete
        label="Fruit"
        items={MOCK_AUTOCOMPLETE_ITEMS}
        value={value}
        onValueChange={setValue}
      />
      <Text size={-1} emphasis="muted">
        Value: {value || "—"}
      </Text>
    </Stack>
  );
};

export const Uncontrolled = () => (
  <Autocomplete
    label="Fruit"
    items={MOCK_AUTOCOMPLETE_ITEMS}
    defaultValue="cherry"
  />
);

/* One label over several controls. */
/*
 * The open list dims the page behind it. Paint only: Autocomplete stays non-modal,
 * so `backdrop={false}` changes how it looks, never how it behaves.
 */
export const Backdrop = () => (
  <Stack gap={4}>
    <Autocomplete label="Dims the page" items={MOCK_AUTOCOMPLETE_ITEMS} />
    <Autocomplete
      label="Sits quietly"
      backdrop={false}
      items={MOCK_AUTOCOMPLETE_ITEMS}
    />
  </Stack>
);

export const Grouped = () => (
  <Field label="Fruit basket" description={DESCRIPTION}>
    <Group gap={2} evenly w="full">
      <Autocomplete items={MOCK_AUTOCOMPLETE_ITEMS} placeholder="First" />
      <Autocomplete items={MOCK_AUTOCOMPLETE_ITEMS} placeholder="Second" />
    </Group>
  </Field>
);
