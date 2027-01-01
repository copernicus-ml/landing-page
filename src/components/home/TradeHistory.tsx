import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { tradeHistoryData } from "./model-data";

const days = ["30days", "60days", "120days", "all"];
const tHeads = ["date", "instrument", "signalDate", "side", "price", "quantity"];

export default function TradeHistory() {
  const { t } = useTranslation("home");
  return (
    <div className="bg-background animate-drop-in w-full border-dashed divide-y flex-1 flex flex-col h-full overflow-hidden">
      <div className="w-full flex items-center justify-end min-h-7 flex-wrap-reverse md:justify-between">
        <div className="flex pl-3 items-center gap-2 border-t md:border-r md:border-t-0 border-frame border-dashed h-7 w-full md:w-fit">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-accent-400 w-4 h-4"
          >
            <path d="m21 21-4.34-4.34"></path>
            <circle cx="11" cy="11" r="8"></circle>
          </svg>
          <input
            placeholder={t("searchPlaceholder")}
            className="text-[16px] placeholder:text-sm md:text-sm focus-visible:outline-none"
          />
        </div>
        <div className="flex items-center text-sm divide-x overflow-hidden border-l border-frame border-dashed">
          {days.map((day, i) => (
            <button
              key={`trade-history-day-${day}`}
              className={cn(
                "flex justify-center items-center cursor-pointer border-frame text-xs min-w-18 h-7 hover:bg-accent-200",
                i === 0 && "text-background bg-primary",
              )}
            >
              {t(day)}
            </button>
          ))}
        </div>
      </div>
      <div className="w-full flex-1 h-full overflow-y-auto overflow-x-auto">
        <div className="w-full h-full">
          <table className="w-full min-w-110">
            <thead className="sticky top-0 w-full bg-accent-100 z-1 h-fit">
              <tr className="flex items-center text-center py-1.5">
                {tHeads.map((head) => (
                  <td key={`trade-history-table-head-${head}`} className="flex-1 text-xs">
                    {t(head)}
                  </td>
                ))}
              </tr>
            </thead>
            <tbody className="bg-background w-full overflow-auto text-sm divide-y divide-frame/70">
              {tradeHistoryData.map((record, i) => (
                <tr
                  key={`trade-history-table-row-${i}`}
                  className="flex items-center text-center"
                >
                  <td className="flex-1 text-sm py-1">{record[0]}</td>
                  <td className="flex-1 text-sm py-1 hover:cursor-pointer hover:underline font-semibold">
                    {record[1]}
                  </td>
                  <td className="flex-1 text-sm py-1">{record[2]}</td>
                  <td
                    className={cn(
                      "flex-1 text-sm py-1 font-semibold text-blue",
                      record[3] === "sell" && "text-price-down",
                    )}
                  >
                    {record[3]}
                  </td>
                  <td className="flex-1 text-sm py-1">{record[4]}</td>
                  <td className="flex-1 text-sm py-1">{record[5]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
