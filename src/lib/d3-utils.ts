import * as d3 from "d3";

export const priceColors = {
  up: "var(--color-price-up)",
  down: "var(--color-price-down)",
};

export const colorPalette = [
  "var(--color-purple)",
  "var(--color-yellow)",
  "var(--color-blue)",
  "var(--color-red)",
];

export const animationConfig = {
  duration: 30,
};

export const plotSizeConfig = {
  marginTop: 10,
  marginRight: 15,
  marginBottom: 43,
  marginLeft: 45,
  yLabelAnchor: 40,
};

export const svgConfig = {
  strokeWidthThin: 1.0,
  strokeWidth: 1.3,
  strokeWidthThick: 1.7,
  opacity: 0.7,
  strokeDasharray: "10 4",
  dotDasharray: "2 3",
  markStrokeWidth: 1.3,
  markStrokeDasharray: "6 4",
  shadeOpacity: 0.15,
  circleR: 4,
  circleStroke: 2,
  rectCorner: 0,

  // the x hover value tag
  tagWidth: 48,
  tagRightOffset: 10,
  tagHeight: 20,
};

export const getYScale = (
  values: number[],
  low: number,
  high: number,
  centralize?: boolean,
): d3.ScaleLinear<number, number> => {
  let [yMax, yMin] = [-Infinity, Infinity];
  values.forEach((value) => {
    yMax = Math.max(yMax, value);
    yMin = Math.min(yMin, value);
  });
  const yPadding = (yMax - yMin) * 0.05 || 1;
  // this line avoids wrong y scale before the plot got a proper height
  const range = low >= high ? [low, high] : [0, 0];
  if (centralize) {
    yMax = yMax / 2;
    const y = d3.scaleLinear([-yMax - yPadding, yMax + yPadding], range);
    return y;
  } else {
    const y = d3.scaleLinear([yMin - yPadding, yMax + yPadding], range);
    return y;
  }
};

export const getPath = (
  xs: string[],
  ys: number[],
  x: d3.ScaleBand<string>,
  y: d3.ScaleLinear<number, number>,
) => {
  const pairs: [string, number][] = xs.map((val, i) => [val, ys[i]]);
  return d3
    .line<[string, number]>()
    .x((val) => (x(val[0]) || 0) + x.bandwidth() / 2)
    .y((val) => y(val[1]))(pairs);
};

export const getArea = (
  xs: string[],
  ys: number[],
  x: d3.ScaleBand<string>,
  y: d3.ScaleLinear<number, number>,
  y0?: number,
) => {
  const pairs: [string, number][] = xs.map((val, i) => [val, ys[i]]);
  return d3
    .area<[string, number]>()
    .x((val) => (x(val[0]) || 0) + x.bandwidth() / 2)
    .y0(y0 === undefined ? y.range()[0] : y(y0))
    .y1((val) => y(val[1]))(pairs);
};

export const getXTickNumber = (width: number) => {
  if (width <= 512) return 14;
  if (width <= 640) return 16;
  if (width <= 896) return 22;
  if (width <= 1024) return 30;
  return 34;
};

export const getXScaleAndLabel = (
  vals: string[],
  startPos: number,
  endPos: number,
  numTicks: number = 30,
  padding: number = 0.2,
): [d3.ScaleBand<string>, string[]] => {
  const x = d3.scaleBand(vals, [startPos, endPos]).paddingInner(padding);
  const xSteps = Math.floor(vals.length / numTicks);
  const labels: string[] = vals.filter((_, i) => (vals.length - 1 - i) % xSteps === 0);
  return [x, labels];
};

export const digitToPercent = (value: number, digits?: number, sign: boolean = false) => {
  let signStr = "";
  let fixedDigits = 2;
  if (digits !== undefined) {
    fixedDigits = Math.min(2, Math.max(Math.round(digits), 0));
  }
  if (sign && value > 0) signStr = "+";
  return `${signStr}${(value * 100).toFixed(fixedDigits)}%`;
};
