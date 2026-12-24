"use client";

import { SearchIcon } from "@uiid/icons/search";
import { UserIcon } from "@uiid/icons/user";
import { Group, Stack } from "@uiid/layout";
import { PALETTE_HUES } from "@uiid/tokens";
import { Text } from "@uiid/typography";
import { useEffect, useState } from "react";

import { Field } from "../field/field";
import { Form } from "../form/form";
import { Combobox } from "./combobox";
import {
  MOCK_COMBOBOX_COUNTRIES,
  MOCK_COMBOBOX_ITEMS,
  MOCK_COMBOBOX_PEOPLE,
  type MockComboboxPerson,
} from "./combobox.mocks";
import type { ComboboxListProps, ComboboxProps } from "./combobox.types";
import {
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxRoot,
  ComboboxStatus,
  ComboboxValue,
} from "./subcomponents";

type Size = NonNullable<ComboboxProps["size"]>;

const SIZES: Size[] = ["xsmall", "small", "medium", "large"];

const DESCRIPTION = "Start typing to filter the list.";
const ERROR = "Pick a fruit from the list";

export const Default = () => (
  <Combobox items={MOCK_COMBOBOX_ITEMS} placeholder="Search fruit" />
);

/* Typing matches a label or a keyword: "holl" finds the Netherlands. */
export const Keywords = () => (
  <Combobox
    label="Country"
    description="Other names work too, such as Holland or Deutschland."
    placeholder="Search countries"
    items={[
      { value: "at", label: "Austria", keywords: ["Österreich"] },
      { value: "de", label: "Germany", keywords: ["Deutschland"] },
      { value: "nl", label: "Netherlands", keywords: ["Holland"] },
      { value: "ch", label: "Switzerland", keywords: ["Schweiz", "Suisse"] },
      { value: "fr", label: "France" },
    ]}
  />
);

/* The tier reaches the input, so a combobox lines up with a sibling Input. */
export const Sizes = () => (
  <Stack gap={4}>
    {SIZES.map((size) => (
      <Combobox
        key={size}
        size={size}
        label={size}
        items={MOCK_COMBOBOX_ITEMS}
        placeholder="Search fruit"
      />
    ))}
  </Stack>
);

const POPUP_SIZES: NonNullable<ComboboxListProps["size"]>[] = [
  "small",
  "medium",
  "large",
];

/* The parts inside the popup take the input's size, so their text lines up with it. */
export const PopupSizes = () => (
  <Stack gap={4}>
    {POPUP_SIZES.map((size) => (
      <ComboboxRoot key={size} items={MOCK_COMBOBOX_ITEMS}>
        <ComboboxInput size={size} label={size} placeholder="Search fruit" />
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxStatus size={size}>Fruit in season</ComboboxStatus>
              <ComboboxList size={size}>
                {(item: string) => <ComboboxItem key={item} value={item} />}
              </ComboboxList>
              <ComboboxEmpty size={size} />
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </ComboboxRoot>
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
      <Combobox
        key={color}
        color={color}
        label={color}
        items={MOCK_COMBOBOX_ITEMS}
        placeholder="Search fruit"
      />
    ))}
  </Stack>
);

export const WithLabel = () => (
  <Combobox
    label="Fruit"
    description={DESCRIPTION}
    items={MOCK_COMBOBOX_ITEMS}
    placeholder="Search fruit"
  />
);

export const BeforeAfterSlots = () => (
  <Combobox
    label="Fruit"
    before={<SearchIcon />}
    items={MOCK_COMBOBOX_ITEMS}
    placeholder="Search fruit"
  />
);

export const Disabled = () => (
  <Stack gap={4}>
    <Combobox label="Disabled" disabled items={MOCK_COMBOBOX_ITEMS} />
    <Combobox
      label="Read only"
      readOnly
      defaultValue="cherry"
      items={MOCK_COMBOBOX_ITEMS}
    />
  </Stack>
);

export const Required = () => (
  <Combobox label="Fruit" required items={MOCK_COMBOBOX_ITEMS} />
);

export const Invalid = () => (
  <Form errors={{ fruit: ERROR }}>
    <Combobox name="fruit" label="Fruit" items={MOCK_COMBOBOX_ITEMS} />
  </Form>
);

export const Controlled = () => {
  const [value, setValue] = useState("apple");

  return (
    <Stack gap={3}>
      <Combobox
        label="Fruit"
        items={MOCK_COMBOBOX_ITEMS}
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
      />
      <Text size={-1} emphasis="muted">
        Value: {value || "—"}
      </Text>
    </Stack>
  );
};

export const Uncontrolled = () => (
  <Combobox label="Fruit" items={MOCK_COMBOBOX_ITEMS} defaultValue="cherry" />
);

/*
 * Compose the parts for multiple selection: `Chips` replaces the plain input
 * row, and `Value` renders one chip per selected item.
 */
export const Multiple = () => (
  <ComboboxRoot multiple items={MOCK_COMBOBOX_ITEMS}>
    <ComboboxChips>
      <ComboboxValue>
        {(selected: string[]) =>
          selected.map((item) => (
            <ComboboxChip key={item}>
              {item}
              <ComboboxChipRemove />
            </ComboboxChip>
          ))
        }
      </ComboboxValue>
      <ComboboxInput placeholder="Add fruit" />
    </ComboboxChips>

    <ComboboxPortal>
      <ComboboxPositioner>
        <ComboboxPopup>
          <ComboboxList>
            {(item: string) => <ComboboxItem key={item} value={item} />}
          </ComboboxList>
          <ComboboxEmpty />
        </ComboboxPopup>
      </ComboboxPositioner>
    </ComboboxPortal>
  </ComboboxRoot>
);

/*
 * Give a row `children` and it draws them in place of its label. The row lays
 * out as a `Group` with its ends pushed apart, so an indicator placed last sits
 * at the end. `itemToStringLabel` still supplies the input's text and what
 * typing filters by.
 */
export const CustomRows = () => (
  <ComboboxRoot
    items={MOCK_COMBOBOX_PEOPLE}
    itemToStringLabel={(person: MockComboboxPerson) => person.name}
    defaultValue={MOCK_COMBOBOX_PEOPLE[0]}
  >
    <ComboboxInput label="Person" placeholder="Search people" />

    <ComboboxPortal>
      <ComboboxPositioner>
        <ComboboxPopup>
          <ComboboxList>
            {(person: MockComboboxPerson) => (
              <ComboboxItem key={person.id} value={person}>
                <Group gap={3} ay="center">
                  <UserIcon aria-hidden />
                  <Stack>
                    <Text>{person.name}</Text>
                    <Text size={-1} emphasis="muted">
                      {person.role}
                    </Text>
                  </Stack>
                </Group>
                <ComboboxItemIndicator />
              </ComboboxItem>
            )}
          </ComboboxList>
          <ComboboxEmpty />
        </ComboboxPopup>
      </ComboboxPositioner>
    </ComboboxPortal>
  </ComboboxRoot>
);

/* One label over several controls. */
/*
 * The open list dims the page behind it. Paint only: Combobox stays non-modal,
 * so `backdrop={false}` changes how it looks, never how it behaves.
 */
export const Backdrop = () => (
  <Stack gap={4}>
    <Combobox label="Dims the page" items={MOCK_COMBOBOX_ITEMS} />
    <Combobox
      label="Sits quietly"
      backdrop={false}
      items={MOCK_COMBOBOX_ITEMS}
    />
  </Stack>
);

export const Grouped = () => (
  <Field label="Fruit basket" description={DESCRIPTION}>
    <Group gap={2} evenly w="full">
      <Combobox items={MOCK_COMBOBOX_ITEMS} placeholder="First" />
      <Combobox items={MOCK_COMBOBOX_ITEMS} placeholder="Second" />
    </Group>
  </Field>
);

/*
 * Items that load the first time the popup opens. `null` silences the empty
 * message until they arrive, so the list does not also say "No results found."
 */
export const LazyItems = () => {
  const [opened, setOpened] = useState(false);
  const [items, setItems] = useState<string[]>();
  const loading = items === undefined;

  useEffect(() => {
    if (!opened) return;
    // Stands in for a request.
    const timeout = setTimeout(() => setItems(MOCK_COMBOBOX_COUNTRIES), 1500);
    return () => clearTimeout(timeout);
  }, [opened]);

  return (
    <ComboboxRoot
      items={items ?? []}
      onOpenChange={(open) => {
        if (open) setOpened(true);
      }}
    >
      <ComboboxInput label="Country" placeholder="Search countries" />

      <ComboboxPortal>
        <ComboboxPositioner>
          <ComboboxPopup>
            <ComboboxStatus loading={loading}>
              {loading ? "Loading…" : null}
            </ComboboxStatus>
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item} />}
            </ComboboxList>
            <ComboboxEmpty>{loading ? null : undefined}</ComboboxEmpty>
          </ComboboxPopup>
        </ComboboxPositioner>
      </ComboboxPortal>
    </ComboboxRoot>
  );
};
