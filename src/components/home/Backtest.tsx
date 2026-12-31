import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

const headerSelections = ["growth", "ic"];

export default function Backtest() {
  const { t } = useTranslation("home");
  return (
    <div className="border-dashed divide-y w-full flex-1">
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
    </div>
  );
}
