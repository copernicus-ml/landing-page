import ModelPage from "@/components/home/ModelPage";

export default function Home() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="absolute -top-22 -right-10 md:-top-10 md:right-0 h-full w-full max-w-[1740px] min-h-230 scale-85"
        style={{
          transform: "perspective(2200px) rotateY(-10deg) rotateX(4deg) rotateZ(-1deg)",
        }}
      >
        <ModelPage />
      </div>
      <div className="absolute top-0 left-0 h-full w-full bg-linear-to-r from-background via-background/0 via-80%"></div>
      <div className="absolute bottom-[30%] left-[5%] flex flex-col gap-2">
        <h1 className="text-5xl font-bold serif">Copernicus ML</h1>
        <p className="text-xl font-medium">A Quantitative Trading Research Platform</p>
      </div>
    </div>
  );
}
