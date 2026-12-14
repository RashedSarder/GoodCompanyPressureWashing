import type { StaticImageData } from "next/image";
import sidingBefore from "@/assets/photos/ba-siding-before.jpg";
import sidingAfter from "@/assets/photos/ba-siding-after.jpg";
import drivewayBefore from "@/assets/photos/ba-driveway-before.jpg";
import drivewayAfter from "@/assets/photos/ba-driveway-after.jpg";
import paversBefore from "@/assets/photos/ba-pavers-before.jpg";
import paversAfter from "@/assets/photos/ba-pavers-after.jpg";

export type Transformation = {
  id: string;
  title: string;
  surface: string;
  before: StaticImageData;
  after: StaticImageData;
  beforeAlt: string;
  afterAlt: string;
  /**
   * true  = an illustrative example (not a Good Company job). Shown with a visible label.
   * false = a genuine Good Company project photo pair.
   *
   * To add real jobs: drop the before/after photos into src/assets/photos,
   * import them above, and add an entry with illustrative: false.
   */
  illustrative: boolean;
};

export const transformations: Transformation[] = [
  {
    id: "siding",
    title: "House Siding",
    surface: "Siding",
    before: sidingBefore,
    after: sidingAfter,
    beforeAlt: "Board-and-batten siding dulled by dirt and organic staining",
    afterAlt: "The same board-and-batten siding looking clean and bright",
    illustrative: true,
  },
  {
    id: "driveway",
    title: "Concrete Driveway",
    surface: "Driveway",
    before: drivewayBefore,
    after: drivewayAfter,
    beforeAlt: "Concrete driveway darkened with blotchy grime and stains",
    afterAlt: "The same concrete driveway looking clean and even",
    illustrative: true,
  },
  {
    id: "pavers",
    title: "Paver Patio",
    surface: "Patio",
    before: paversBefore,
    after: paversAfter,
    beforeAlt: "Paver patio dulled with dirt and organic buildup",
    afterAlt: "The same paver patio with clean, warm-toned pavers",
    illustrative: true,
  },
];
