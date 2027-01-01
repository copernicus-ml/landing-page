import { usePlotSize } from "@/hooks/usePlotSize";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import BacktestPlot from "./BacktestPlot";

const headerSelections = ["growth", "ic"];
const legendItems = [
  ["growth", "1.XX"],
  ["drawdown", "-X.58%"],
];

export default function Backtest() {
  const { t } = useTranslation("home");
  const { plotSize, plotContainerRef } = usePlotSize();

  const plotHeight = Math.max(plotSize.height - 24 * 2 - 4, 0);
  const plotWidth = plotSize.width;

  return (
    <div
      className="animate-drop-in-mid border-dashed divide-y w-full flex-1 bg-background"
      ref={plotContainerRef}
    >
      <div className="w-full flex justify-end items-center">
        <div className="flex items-center text-sm divide-x overflow-hidden border-l border-frame border-dashed">
          {headerSelections.map((opt, i) => (
            <button
              key={`mode-header-button-${opt}`}
              className={cn(
                "flex justify-center items-center cursor-pointer border-frame text-xs h-6 transition-colors duration-100 md:min-w-20 min-w-16",
                i === 0
                  ? "bg-primary text-background"
                  : "bg-background text-primary hover:bg-accent-200",
              )}
            >
              {t(opt)}
            </button>
          ))}
        </div>
      </div>
      <div className="w-full overflow-hidden h-full flex flex-col">
        <div className="w-full h-full">
          <BacktestPlot width={plotWidth} height={plotHeight} />
          <div className="h-6 flex w-full items-center justify-center mb-1">
            {legendItems.map(([name, value], index) => (
              <div
                key={`backtest-legend-${name}`}
                className="hover:bg-accent-100 hover:cursor-pointer hover:transition-colors hover:duration-100"
              >
                <div className="select-none flex gap-1 items-center text-xs md:text-[calc(var(--text-xs)+1px)] px-1 md:px-4">
                  <div
                    className={cn(
                      "w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-blue opacity-100",
                      index === 1 && "bg-price-down",
                    )}
                  ></div>
                  <div className="flex gap-1 md:gap-2 items-center">
                    <p className={cn("text-blue", index === 1 && "text-price-down")}>
                      {t(name)}
                    </p>
                    <p id="backtest-nav-legend-text" className="text-primary">
                      {value}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
