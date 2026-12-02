import { ServicePage, serviceMetadata } from "@/components/ServicePage";
import { servicePages } from "@/lib/services";

const service = servicePages["repairs-and-troubleshooting"];

export const metadata = serviceMetadata(service);

export default function RepairsAndTroubleshootingPage() {
  return <ServicePage service={service} />;
}
