import { Home } from "@/components/clinic/home/Home";
import { LiveHome } from "@/components/clinic/home/LiveHome";
import { DEMO_MODE } from "@/toggle";

/** Client view rendered inside the clinic shell; opted out of instant-navigation validation like its layout. */
export const instant = false;

export default function ClinicHomePage() {
  return DEMO_MODE ? <Home /> : <LiveHome />;
}
