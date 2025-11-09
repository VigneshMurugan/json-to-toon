// Google AdSense Configuration
// Replace these values with your actual AdSense account details

const ADS_CONFIG = {
  // Your Google AdSense Publisher ID
  // Get this from your AdSense account dashboard
  publisherId: 'ca-pub-XXXXXXXXXXXXXXXXX',
  
  // Ad unit slots - create these in your AdSense account
  adSlots: {
    bannerTop: 'XXXXXXXXXX',      // Top banner ad slot ID
    bannerMiddle: 'XXXXXXXXXX',   // Middle banner ad slot ID
    bannerBottom: 'XXXXXXXXXX',   // Bottom banner ad slot ID
    sidebar: 'XXXXXXXXXX'         // Sidebar ad slot ID
  },
  
  // Ad settings
  settings: {
    // Enable/disable ads globally
    enabled: true,
    
    // Ad formats
    responsive: true,
    autoAds: false,
    
    // Test mode (shows test ads)
    testMode: false
  }
};

// Function to update ad configuration in HTML
function updateAdConfiguration() {
  if (!ADS_CONFIG.settings.enabled) {
    return;
  }

  // Update publisher ID in meta tag
  const metaTag = document.querySelector('meta[name="google-adsense-account"]');
  if (metaTag) {
    metaTag.setAttribute('content', ADS_CONFIG.publisherId);
  }

  // Update AdSense script src
  const scriptTag = document.querySelector('script[src*="pagead2.googlesyndication.com"]');
  if (scriptTag) {
    scriptTag.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CONFIG.publisherId}`;
  }

  // Update ad slots
  const adElements = {
    'ad-banner-top': ADS_CONFIG.adSlots.bannerTop,
    'ad-banner-middle': ADS_CONFIG.adSlots.bannerMiddle,
    'ad-banner-bottom': ADS_CONFIG.adSlots.bannerBottom,
    'ad-sidebar': ADS_CONFIG.adSlots.sidebar
  };

  Object.entries(adElements).forEach(([containerId, slotId]) => {
    const container = document.getElementById(containerId);
    if (container) {
      const adElement = container.querySelector('.adsbygoogle');
      if (adElement) {
        adElement.setAttribute('data-ad-client', ADS_CONFIG.publisherId);
        adElement.setAttribute('data-ad-slot', slotId);
      }
    }
  });
}

// Initialize ads when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  updateAdConfiguration();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ADS_CONFIG;
}
