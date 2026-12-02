import { ServicePage, serviceMetadata } from "@/components/ServicePage";
import { servicePages } from "@/lib/services";

const service = servicePages["maintenance"];

export const metadata = serviceMetadata(service);

export default function MaintenancePage() {
  return <ServicePage service={service} />;
}
