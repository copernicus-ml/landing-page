import ModelPage from "@/components/home/ModelPage";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="relative h-full w-full overflow-y-clip border-0 md:border-x border-frame border-dashed">
      <div
        className="absolute -top-22 -right-10 md:-top-10 md:right-0 h-full w-full max-w-[1740px] min-h-230 scale-95"
        style={{
          transform: "perspective(2200px) rotateY(-10deg) rotateX(19deg) rotateZ(-2deg)",
        }}
      >
        <ModelPage />
      </div>
      <div className="absolute top-0 left-0 h-full w-full bg-linear-to-t md:bg-linear-to-r from-background via-background/80 via-30% to-background/0 to-90% pointer-events-none"></div>
      <div className="absolute bottom-[10%] md:bottom-[30%] left-[5%] flex flex-col gap-3 md:gap-5">
        <div className="flex flex-col gap-0.5 md:gap-1.5">
          <h1 className="text-4xl md:text-6xl font-bold serif">Copernicus ML</h1>
          <p className="text-xl md:text-2xl font-medium text-accent-500">
            A Quantitative Trading Research Platform
          </p>
        </div>
        <button className="flex justify-center items-center gap-2 hover:gap-4 hover:bg-primary hover:shadow-lg bg-accent-500 p-2 text-xl font-semibold text-background transition-[colors, shadow] duration-200">
          <a
            href="https://app.copernicus-ml.com"
            target="_blank"
            className="text-shadow-none"
          >
            Visit Platform
          </a>
          <ArrowRight strokeLinecap="square" />
        </button>
      </div>
    </div>
  );
}
