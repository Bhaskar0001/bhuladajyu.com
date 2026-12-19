import { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONFIG } from '../config/siteConfig.js';
import { fetchSiteConfig } from '../api/client.js';

const SiteConfigContext = createContext({
  config: DEFAULT_SITE_CONFIG,
  integrations: { email: { configured: false }, mediaStorage: { configured: false } },
});

export function SiteConfigProvider({ children }) {
  const [config, setConfig] = useState(DEFAULT_SITE_CONFIG);
  const [integrations, setIntegrations] = useState({
    email: { configured: false },
    mediaStorage: { configured: false },
  });

  useEffect(() => {
    fetchSiteConfig().then((res) => {
      if (res?.data) {
        setConfig((prev) => ({
          ...prev,
          ...res.data,
          socialLinks: { ...prev.socialLinks, ...(res.data.socialLinks || {}) },
          compliance: { ...prev.compliance, ...(res.data.compliance || {}) },
        }));
      }
      if (res?.integrations) {
        setIntegrations(res.integrations);
      }
    });
  }, []);

  return (
    <SiteConfigContext.Provider value={{ config, integrations }}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}
