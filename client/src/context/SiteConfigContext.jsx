import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONFIG } from '../config/siteConfig.js';
import { fetchSiteConfig } from '../api/client.js';

const SiteConfigContext = createContext({
  config: DEFAULT_SITE_CONFIG,
  integrations: { email: { configured: false }, mediaStorage: { configured: false } },
  refreshConfig: () => Promise.resolve(),
});

function mergeConfig(incoming) {
  if (!incoming) return DEFAULT_SITE_CONFIG;
  const inSocial = incoming.socialLinks || {};
  return {
    ...DEFAULT_SITE_CONFIG,
    ...incoming,
    businessEmail: incoming.businessEmail || DEFAULT_SITE_CONFIG.businessEmail,
    socialLinks: {
      instagram: inSocial.instagram || DEFAULT_SITE_CONFIG.socialLinks.instagram,
      facebook: inSocial.facebook || DEFAULT_SITE_CONFIG.socialLinks.facebook,
      youtube: inSocial.youtube || DEFAULT_SITE_CONFIG.socialLinks.youtube,
    },
    compliance: { ...DEFAULT_SITE_CONFIG.compliance, ...(incoming.compliance || {}) },
    hero: {
      ...DEFAULT_SITE_CONFIG.hero,
      ...(incoming.hero || {}),
      slides: Array.isArray(incoming.hero?.slides) ? incoming.hero.slides : [],
    },
    about: { ...DEFAULT_SITE_CONFIG.about, ...(incoming.about || {}) },
    sections: { ...DEFAULT_SITE_CONFIG.sections, ...(incoming.sections || {}) },
    charDhamCards: Array.isArray(incoming.charDhamCards) ? incoming.charDhamCards : [],
    homeVideos: Array.isArray(incoming.homeVideos) ? incoming.homeVideos : [],
    faqs: Array.isArray(incoming.faqs) ? incoming.faqs : [],
  };
}

export function SiteConfigProvider({ children }) {
  const [config, setConfig] = useState(DEFAULT_SITE_CONFIG);
  const [integrations, setIntegrations] = useState({
    email: { configured: false },
    mediaStorage: { configured: false },
  });

  const refreshConfig = useCallback(async () => {
    const res = await fetchSiteConfig();
    if (res?.data) {
      setConfig(mergeConfig(res.data));
    }
    if (res?.integrations) {
      setIntegrations(res.integrations);
    }
  }, []);

  useEffect(() => {
    refreshConfig();
  }, [refreshConfig]);

  return (
    <SiteConfigContext.Provider value={{ config, integrations, refreshConfig }}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}
