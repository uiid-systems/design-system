import type { Metadata } from "next";

import { ComponentPage } from "@/components/docs";

import * as Examples from "../../../../../../packages/forms/src/slider/slider.examples";

export const metadata: Metadata = {
  title: "Slider",
};

export default function SliderPage() {
  return <ComponentPage of="forms/slider" examples={Examples} />;
}
