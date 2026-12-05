import dynamic from "next/dynamic";
import { Section } from "@/components/ui";

const Estimator = dynamic(() => import("./Estimator").then((m) => m.Estimator));

/** Section wrapper with id `estimator`. Place it before the enquiry on the home page or /process. */
export function EstimatorSection() {
  return (
    <Section variant="canvas" id="estimator" labelledBy="estimator-title">
      <Estimator />
    </Section>
  );
}
