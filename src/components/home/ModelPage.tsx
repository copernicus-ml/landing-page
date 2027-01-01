import Backtest from "./Backtest";
import ModelInfo from "./ModelInfo";
import ModelOutput from "./ModelOutput";
import TradeHistory from "./TradeHistory";

export default function ModelPage() {
  return (
    <div className="w-full h-full flex flex-col divide-y relative animate-fade-in shadow-2xl">
      <ModelInfo />
      <div className="flex w-full flex-1 divide-x">
        <ModelOutput />
        <div className="h-full flex-1 flex flex-col divide-y">
          <Backtest />
          <TradeHistory />
        </div>
      </div>
    </div>
  );
}
