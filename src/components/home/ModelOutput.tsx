import { useTranslation } from "react-i18next";

const strategyContents = [
  ["selections", "topK"],
  ["buy", "tM"],
  ["sell", "tN"],
  ["hold", "tX"],
];

const modelSignals = [
  [
    ["202X-12-31", "202X-01-08", "COH#", 1.606],
    ["202X-12-31", "202X-01-08", "SMC#", 1.484],
    ["2026-12-31", "202X-01-08", "B#", 1.467],
  ],
  [
    ["202X-12-30", "202X-01-07", "B#", 1.53],
    ["202X-12-30", "202X-01-07", "SMC#", 1.451],
    ["202X-12-30", "202X-01-07", "DEL#", 1.423],
  ],
  [
    ["202X-12-29", "202X-01-06", "SMC#", 1.474],
    ["202X-12-29", "202X-01-06", "RDD#", 1.324],
    ["202X-12-29", "202X-01-06", "SND#", 1.232],
  ],
  [
    ["202X-12-28", "202X-01-05", "ST#", 1.454],
    ["202X-12-28", "202X-01-05", "SND#", 1.37],
    ["202X-12-28", "202X-01-05", "FLE#", 1.335],
  ],
  [
    ["202X-12-24", "202X-01-04", "SND#", 1.478],
    ["202X-12-24", "202X-01-04", "FLE#", 1.423],
    ["202X-12-24", "202X-01-04", "MRV#", 1.24],
  ],
];

export default function ModelOutput() {
  const { t } = useTranslation("home");
  return (
    <div
      id="model_output"
      className="max-w-64 peer divide-y flex flex-col absolute top-0 left-0 bg-background z-20 -translate-x-full transition-transform duration-100 h-full data-[visible=true]:translate-x-0 data-[visible=true]:shadow-2xl md:data-[visible=true]:shadow-none md:static md:translate-0"
    >
      <h2 className="py-1 text-sm text-center bg-accent-100">{t("strategy")}</h2>
      <div className="px-3 py-2 flex flex-col gap-1">
        {strategyContents.map(([title, value]) => (
          <div key={`model-output-${title}`} className="flex text-sm justify-between">
            <p>{t(title)}</p>
            <p>{t(value)}</p>
          </div>
        ))}
        <div className="text-xs text-accent-400 mt-2">
          <p>{t("tFootNote")}</p>
        </div>
      </div>
      <h2 className="py-1 text-sm text-center bg-accent-100">Model Signal</h2>
      <div className="flex flex-col flex-1 overflow-auto divide-y">
        {modelSignals.map((strategy) => (
          <div
            key={`modelSignal-${strategy[0][0]}`}
            className="px-4 py-2 flex flex-col gap-1 min-h-fit"
          >
            <div className="text-xs font-semibold flex gap-3">
              <p className="text-price-down">{`${t("buy")} ${strategy[0][0]}`}</p>
              <p className="text-blue">{`${t("sell")} ${strategy[0][1]}`}</p>
            </div>
            <div>
              <div className="flex justify-between items-center text-sm text-accent-400 pb-1">
                <p>{t("symbol")}</p>
                <p>{t("score")}</p>
              </div>
              {strategy.map((signal) => (
                <div
                  key={`modelSignal-${strategy[0][0]}-${signal[2]}`}
                  className="flex justify-between items-center text-sm"
                >
                  <p className="font-semibold">{signal[2]}</p>
                  <p>{signal[3]}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
