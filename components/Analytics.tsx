import { siteConfig } from "@/lib/config";

export function Analytics() {
  if (!siteConfig.analyticsSrc) {
    return (
      <p className="sr-only" data-analytics="placeholder">
        Analytics is not connected.
      </p>
    );
  }
  return <script src={siteConfig.analyticsSrc} defer />;
}
