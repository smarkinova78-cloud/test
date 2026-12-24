import { siteConfig } from "@/lib/config";

export function Analytics() {
  if (!siteConfig.analyticsSrc) {
    return null;
  }
  return <script src={siteConfig.analyticsSrc} defer />;
}
