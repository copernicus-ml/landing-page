import * as d3 from "d3";

// types
const toneMaps = [
  "copernicus",
  "heliocentric",
  "housing",
  "railway",
  "south-sea",
  "wall-street",
] as const;
type ToneMap = (typeof toneMaps)[number];

type CompressedAsset = {
  width: number;
  height: number;
  predictor: "left" | "up";
  deflate: string;
};

// ========== variables ==========
// the animation chapters
type Chapter = {
  name: string;
  black: number;
  white: number;
  exponent: number;
  peak: number;
};
const chapters: Chapter[] = [
  { name: "heliocentric", black: 28, white: 232, exponent: 1.32, peak: 226 },
  { name: "south-sea", black: 48, white: 245, exponent: 1.78, peak: 224 },
  { name: "railway", black: 13, white: 190, exponent: 0.84, peak: 224 },
  { name: "wall-street", black: 9, white: 172, exponent: 0.74, peak: 224 },
  { name: "housing", black: 30, white: 234, exponent: 1.4, peak: 224 },
  { name: "copernicus", black: 16, white: 226, exponent: 0.85, peak: 234 },
];

const plates = new Map();

// functions

async function requestAsset(mapName: ToneMap): Promise<CompressedAsset> {
  const { default: asset } = await import(`/src/assets/tones/${mapName}.ts`);
  return asset as CompressedAsset;
}

async function unpackToken(plate: CompressedAsset): Promise<Uint8Array> {
  const compressed = Uint8Array.from(atob(plate.deflate), (byte) => byte.charCodeAt(0));
  const stream = new Blob([compressed])
    .stream()
    .pipeThrough(new DecompressionStream("deflate"));
  const luminance = new Uint8Array(await new Response(stream).arrayBuffer());
  if (luminance.length !== plate.width * plate.height)
    throw new Error("Invalid grayscale dimensions");
  // Reverse the lossless horizontal or vertical prediction before grading.
  if (plate.predictor === "left") {
    for (let y = 0; y < plate.height; y++) {
      const row = y * plate.width;
      for (let x = 1; x < plate.width; x++) luminance[row + x] += luminance[row + x - 1];
    }
  } else if (plate.predictor === "up") {
    for (let i = plate.width; i < luminance.length; i++)
      luminance[i] += luminance[i - plate.width];
  }
  return luminance;
}

// the helper function to lit up copernicus's face.
// in the future, try to get ride of this
function portraitSkinMask(width: number, height: number): Float32Array {
  // Skin boundaries in the original 768 × 512 portrait, before the left crop.
  const contours = [
    [
      [82, 553, 573],
      [94, 532, 588],
      [105, 522, 599],
      [119, 521, 600],
      [132, 526, 602],
      [148, 529, 610],
      [166, 531, 609],
      [183, 535, 604],
      [196, 539, 603],
      [209, 546, 604],
      [220, 543, 613],
      [233, 550, 629],
      [246, 558, 634],
      [258, 583, 626],
      [268, 601, 618],
    ],
    [
      [411, 657, 677],
      [416, 634, 683],
      [421, 627, 690],
      [428, 621, 697],
      [435, 615, 701],
      [442, 609, 699],
      [448, 604, 702],
      [455, 598, 699],
      [461, 596, 695],
      [468, 595, 690],
      [475, 595, 678],
      [481, 596, 647],
      [488, 597, 630],
      [495, 600, 618],
      [499, 601, 609],
    ],
  ];
  const mask = new Float32Array(width * height);
  const feather = 8;

  for (const contour of contours) {
    const first = contour[0][0];
    const last = contour.at(-1)![0];
    let segment = 0;

    for (
      let y = Math.ceil((first * height) / 512);
      y < Math.ceil((last * height) / 512);
      y++
    ) {
      const sourceY = (y * 512) / height;
      while (sourceY > contour[segment + 1][0]) segment++;
      const [top, startLeft, startRight] = contour[segment];
      const [bottom, endLeft, endRight] = contour[segment + 1];
      const mix = (sourceY - top) / (bottom - top);
      const left = startLeft + (endLeft - startLeft) * mix;
      const right = startRight + (endRight - startRight) * mix;
      const from = Math.max(0, Math.ceil(((left - 256) * width) / 512));
      const to = Math.min(width, Math.ceil(((right - 256) * width) / 512));

      for (let x = from; x < to; x++) {
        const sourceX = 256 + (x * 512) / width;
        const edge = Math.min(
          sourceX - left,
          right - sourceX,
          sourceY - first,
          last - sourceY,
        );
        const t = Math.min(1, Math.max(0, edge / feather));
        mask[y * width + x] = t * t * (3 - 2 * t);
      }
    }
  }
  return mask;
}

function makePlate(
  plate: CompressedAsset,
  luminance: Uint8Array,
  chapter: Chapter,
  skinMask?: Float32Array,
) {
  const image = document.createElement("canvas");
  image.width = plate.width;
  image.height = plate.height;
  const context = image.getContext("2d");
  const pixels = context!.createImageData(image.width, image.height);
  const { exponent, black, white, peak } = chapter;
  const contrast = d3
    .scalePow()
    .exponent(exponent)
    .domain([black, white])
    .range([0, peak])
    .clamp(true);
  // setup individual pixels
}

async function preparePlate(index: number) {
  const chapter = chapters[index];
  // if (!chapter || plates)
}
