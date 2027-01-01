import ModelPage from "@/components/home/ModelPage";

export default function Home() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="absolute -top-22 -right-10 md:-top-10 md:right-0 h-full w-full max-w-[1740px] scale-85"
        style={{
          transform: "perspective(2200px) rotateY(-10deg) rotateX(4deg) rotateZ(-1deg)",
        }}
      >
        <ModelPage />
      </div>
    </div>
  );
}
