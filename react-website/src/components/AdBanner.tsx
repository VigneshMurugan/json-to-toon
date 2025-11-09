import React, { useEffect } from 'react';

interface AdBannerProps {
  id: string;
  className?: string;
  publisherId?: string;
  adSlot?: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ 
  id, 
  className = '', 
  publisherId = 'ca-pub-XXXXXXXXXXXXXXXXX',
  adSlot = 'XXXXXXXXXX'
}) => {
  useEffect(() => {
    try {
      // Initialize AdSense ads
      if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      }
    } catch (error) {
      console.log('AdSense not loaded or configured');
    }
  }, []);

  return (
    <div className={`ad-container ${className}`} id={id}>
      <ins 
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={publisherId}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
};

export default AdBanner;
