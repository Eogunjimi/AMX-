import { ServicePage, serviceMetadata } from "@/components/ServicePage";
import { servicePages } from "@/lib/services";

const service = servicePages["custom-system-design"];

export const metadata = serviceMetadata(service);

export default function CustomSystemDesignPage() {
  return <ServicePage service={service} />;
}
