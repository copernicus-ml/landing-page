import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

const modelInfo = {
  anualizedReturn: "XX.XX%",
  totalReturn: "XX.XX%",
  maxDrawdown: "-XX.XX%",
  anualizedVolatility: "XX.XX%",
};

const segments = {
  train: "201X-01-02 - 202X-12-20",
  validate: "202X-01-02 - 202X-12-22",
  backtest: "202X-01-05 - 202X-12-30",
};

export default function ModelInfo() {
  const { t } = useTranslation("home");
  return (
    <div className="sm:divide-y bg-background animate-drop-in">
      <div className="flex flex-col gap-2 md:gap-0 sm:flex-row min-h-17 px-4 items-center w-full justify-between py-2 md:py-0">
        <div className="flex flex-col gap-2 md:gap-0 sm:flex-row min-h-17 px-4 items-center w-full justify-between py-2 md:py-0">
          <div className="flex flex-col md:items-start items-center">
            <h1 className="text-lg md:text-xl font-semibold">Copernicus Quant Model</h1>
            <p className="text-xs text-accent-500">
              {t("runID")}: 20271XXXXXXXXXXXXXXXXZ
            </p>
          </div>
          <div className="flex">
            {Object.entries(modelInfo).map(([key, value]) => (
              <div
                key={`modelInfo-${key}`}
                className="flex flex-col justify-center items-center w-22 md:w-26 h-full"
              >
                <p className="text-xs text-accent-400 text-nowrap">{t(key)}</p>
                <h2
                  className={cn(
                    "text-lg md:text-xl font-semibold text-price-up",
                    key === "maxDrawdown" && "text-price-down",
                    key === "annualizedVolatility" && "text-accent-500",
                  )}
                >
                  {value}
                </h2>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="sm:flex text-xs px-4 items-center divide-x hidden">
        {Object.entries(segments).map(([key, value]) => (
          <div
            key={`segments-${key}`}
            className="flex-1 flex flex-wrap items-center justify-center gap-x-2 py-1.5"
          >
            <p>{t(key)}</p>
            <p>{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
