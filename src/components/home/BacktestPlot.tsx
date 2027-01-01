import XAxis from "../ui/XAxis";
import YAxis from "../ui/YAxis";
import { backtestData } from "./backtest-data";
import {
  colorPalette,
  digitToPercent,
  getArea,
  getPath,
  getXScaleAndLabel,
  getXTickNumber,
  getYScale,
  plotSizeConfig,
  priceColors,
  svgConfig,
} from "@/lib/d3-utils";

const plotsRatio = 2 / 3;
const plotsGap = 5;
const navColor = colorPalette[2];
const drawdownColor = priceColors.down;
const navGradientID = "model-nav-gradient";
const drawdownGradientID = "model-drawdown-gradient";

export default function BacktestPlot({
  width,
  height,
}: {
  width: number;
  height: number;
}) {
  // calculate plots' dimensions
  const { marginLeft, marginRight, marginBottom, marginTop } = plotSizeConfig;

  const {
    tagWidth,
    tagHeight,
    tagRightOffset,
    rectCorner,
    strokeWidthThick,
    markStrokeDasharray,
    dotDasharray,
    markStrokeWidth,
    strokeWidthThin,
  } = svgConfig;
  const plotSplitY = (height - marginBottom) * plotsRatio;
  const navDomain = [marginTop, plotSplitY];
  const drawdownDomain = [plotSplitY + plotsGap, height - marginBottom];

  const dates: string[] = [];
  const navValues: number[] = [];
  const drawdownValues: number[] = [];
  backtestData.forEach((d) => {
    dates.push(d[0]);
    navValues.push(d[1]);
    drawdownValues.push(d[2]);
  });

  const numXTicks = getXTickNumber(width);
  const [x, xLabels] = getXScaleAndLabel(
    dates,
    marginLeft,
    width - marginRight,
    numXTicks,
  );
  const navY = getYScale(navValues, navDomain[1], navDomain[0]);
  const drawdownY = getYScale(drawdownValues, drawdownDomain[1], drawdownDomain[0]);
  const navPath = getPath(dates, navValues, x, navY);
  const navArea = getArea(dates, navValues, x, navY, 1.0);
  const drawdownPath = getPath(dates, drawdownValues, x, drawdownY);
  const drawdownArea = getArea(dates, drawdownValues, x, drawdownY, 0.0);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="cursor-crosshair flex-1 overflow-visible"
    >
      <defs>
        <linearGradient
          id={navGradientID}
          x1="0"
          x2="0"
          y1={navDomain[0]}
          y2={navDomain[1]}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={navColor} stopOpacity={0.7} />
          <stop offset="100%" stopColor={navColor} stopOpacity={0.0} />
        </linearGradient>
        <linearGradient
          id={drawdownGradientID}
          x1="0"
          x2="0"
          y1={drawdownDomain[0]}
          y2={drawdownDomain[1]}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={drawdownColor} stopOpacity={0.2} />
          <stop offset="100%" stopColor={drawdownColor} stopOpacity={0.0} />
        </linearGradient>
      </defs>
      <XAxis labels={xLabels} x={x} xPos={0} yPos={height - marginBottom} />
      <YAxis width={width} y={navY} />
      <YAxis
        width={width}
        y={drawdownY}
        labelFormatter={(val) => digitToPercent(val, 1)}
      />
      <path d={navArea!} fill={`url(#${navGradientID})`} />
      <path d={drawdownArea!} fill={`url(#${drawdownGradientID})`} />
      <path d={navPath!} fill="none" stroke={navColor} strokeWidth={strokeWidthThick} />
      <path
        d={drawdownPath!}
        fill="none"
        stroke={drawdownColor}
        strokeWidth={strokeWidthThick}
      />
      <line
        x1={marginLeft + x.bandwidth() / 2}
        x2={width - marginRight - x.bandwidth() / 2}
        y1={navY(1.0)}
        y2={navY(1.0)}
        strokeWidth={markStrokeWidth}
        strokeDasharray={markStrokeDasharray}
        className="stroke-mark"
      />
      {/* last value lines */}
      {navValues.length > 0 && (
        <g transform={`translate(0, ${navY(navValues.at(-1)!)})`}>
          <line
            x1={tagWidth}
            x2={width}
            strokeDasharray={dotDasharray}
            strokeWidth={strokeWidthThin}
            className="stroke-blue"
          />
          <g
            transform={`translate(${plotSizeConfig.yLabelAnchor - tagWidth + tagRightOffset}, 0)`}
          >
            <rect
              x={0}
              y={-tagHeight / 2}
              width={tagWidth}
              height={tagHeight}
              rx={rectCorner}
              className="fill-blue"
              opacity={0.9}
            />
            <text
              x={tagWidth / 2}
              y={0}
              dy={"0.33em"}
              textAnchor="middle"
              className="fill-background text-xs"
            >
              {navValues.at(-1)?.toFixed(2)}
            </text>
          </g>
        </g>
      )}
      {drawdownValues.length > 0 && (
        <g transform={`translate(0, ${drawdownY(drawdownValues.at(-1)!)})`}>
          <line
            x1={tagWidth}
            x2={width}
            strokeDasharray={dotDasharray}
            strokeWidth={strokeWidthThin}
            className="stroke-price-down"
          />
          <g
            transform={`translate(${plotSizeConfig.yLabelAnchor - tagWidth + tagRightOffset}, 0)`}
          >
            <rect
              x={0}
              y={-tagHeight / 2}
              width={tagWidth}
              height={tagHeight}
              rx={rectCorner}
              className="fill-price-down"
              opacity={0.9}
            />
            <text
              x={tagWidth / 2}
              y={0}
              dy={"0.33em"}
              textAnchor="middle"
              className="fill-background text-xs"
            >
              {digitToPercent(drawdownValues.at(-1)!, 1)}
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}
