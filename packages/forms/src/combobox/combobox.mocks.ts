import type { ComboboxProps } from "./combobox.types";

export const MOCK_COMBOBOX_ITEMS: ComboboxProps["items"] = [
  "apple",
  "banana",
  "cherry",
  "date",
  "elderberry",
  "grape",
  "honeydew",
  "lemon",
  "mango",
  "nectarine",
  "raspberry",
  "strawberry",
  "watermelon",
];

export const MOCK_COMBOBOX_COUNTRIES = [
  "Brazil",
  "Canada",
  "France",
  "Japan",
  "Kenya",
  "New Zealand",
];

export type MockComboboxPerson = { id: string; name: string; role: string };

export const MOCK_COMBOBOX_PEOPLE: MockComboboxPerson[] = [
  { id: "ada", name: "Ada Lovelace", role: "Mathematician" },
  { id: "grace", name: "Grace Hopper", role: "Computer scientist" },
  { id: "katherine", name: "Katherine Johnson", role: "Physicist" },
];
