import ModelInfo from "./ModelInfo";
import ModelOutput from "./ModelOutput";

export default function ModelPage() {
  return (
    <div className="w-full h-full flex flex-col divide-y relative overflow-hidden">
      <ModelInfo />
      <div className="flex w-full flex-1 divide-x overflow-hidden">
        <ModelOutput />
      </div>
    </div>
  );
}
