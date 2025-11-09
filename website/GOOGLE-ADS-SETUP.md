# Google AdSense Setup Guide

This guide will help you configure Google AdSense for the JSON to TOON Converter website.

## 🚀 Quick Setup

### 1. **Create Google AdSense Account**
1. Go to [Google AdSense](https://www.google.com/adsense/)
2. Sign up with your Google account
3. Add your website URL
4. Wait for approval (can take 1-14 days)

### 2. **Get Your Publisher ID**
1. Once approved, go to your AdSense dashboard
2. Navigate to **Account** → **Account Information**
3. Copy your **Publisher ID** (format: `ca-pub-XXXXXXXXXXXXXXXXX`)

### 3. **Create Ad Units**
1. In AdSense dashboard, go to **Ads** → **By ad unit**
2. Click **Create new ad unit**
3. Create these 4 ad units:
   - **Banner Top**: Display ad, responsive
   - **Banner Middle**: Display ad, responsive  
   - **Banner Bottom**: Display ad, responsive
   - **Sidebar**: Display ad, 300x600 or responsive

4. Copy each **Ad unit ID** (format: `XXXXXXXXXX`)

### 4. **Configure the Website**

#### Option A: Edit `ads-config.js` (Recommended)
```javascript
const ADS_CONFIG = {
  publisherId: 'ca-pub-YOUR_ACTUAL_PUBLISHER_ID',
  
  adSlots: {
    bannerTop: 'YOUR_TOP_AD_SLOT_ID',
    bannerMiddle: 'YOUR_MIDDLE_AD_SLOT_ID', 
    bannerBottom: 'YOUR_BOTTOM_AD_SLOT_ID',
    sidebar: 'YOUR_SIDEBAR_AD_SLOT_ID'
  },
  
  settings: {
    enabled: true,
    responsive: true,
    testMode: false  // Set to true for testing
  }
};
```

#### Option B: Edit HTML directly
Replace all instances of:
- `ca-pub-XXXXXXXXXXXXXXXXX` with your Publisher ID
- `XXXXXXXXXX` with your respective Ad Slot IDs

## 📍 Ad Placements

The website includes 4 strategic ad placements:

### 1. **Top Banner** (`#ad-banner-top`)
- **Location**: Below header, above converter
- **Format**: Responsive banner
- **Recommended Size**: 728x90 (desktop), 320x50 (mobile)

### 2. **Middle Banner** (`#ad-banner-middle`)  
- **Location**: Between converter and info section
- **Format**: Responsive banner
- **Recommended Size**: 728x90 (desktop), 320x50 (mobile)

### 3. **Bottom Banner** (`#ad-banner-bottom`)
- **Location**: Above footer
- **Format**: Responsive banner  
- **Recommended Size**: 728x90 (desktop), 320x50 (mobile)

### 4. **Sidebar** (`#ad-sidebar`)
- **Location**: Right side of info section
- **Format**: Rectangle/Skyscraper
- **Recommended Size**: 300x250, 300x600, or responsive

## 🎛 Configuration Options

### Enable/Disable Ads
```javascript
ADS_CONFIG.settings.enabled = false; // Disable all ads
```

### Test Mode
```javascript
ADS_CONFIG.settings.testMode = true; // Show test ads
```

### Auto Ads (Alternative)
```javascript
ADS_CONFIG.settings.autoAds = true; // Let Google place ads automatically
```

## 🔧 Advanced Configuration

### Custom Ad Sizes
Edit the `data-ad-format` and `data-ad-slot` attributes in HTML:

```html
<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-YOUR_PUBLISHER_ID"
     data-ad-slot="YOUR_AD_SLOT_ID"
     data-ad-format="rectangle"
     data-full-width-responsive="false"></ins>
```

### Lazy Loading
Add lazy loading for better performance:

```html
<ins class="adsbygoogle"
     data-ad-client="ca-pub-YOUR_PUBLISHER_ID"
     data-ad-slot="YOUR_AD_SLOT_ID"
     data-adtest="on"
     data-loading-strategy="lazy"></ins>
```

## 📊 Performance Tips

1. **Responsive Ads**: Use responsive ad units for better mobile experience
2. **Strategic Placement**: Ads are placed at natural break points
3. **Non-Intrusive**: Ads don't interfere with the converter functionality
4. **Loading Optimization**: Ads load after main content

## 🚨 Important Notes

### AdSense Policies
- Ensure your content complies with [AdSense policies](https://support.google.com/adsense/answer/48182)
- Don't click your own ads
- Don't encourage others to click ads
- Maintain good user experience

### Testing
- Use `data-adtest="on"` for testing
- Test on different devices and screen sizes
- Monitor Core Web Vitals impact

### Approval Process
- AdSense approval can take 1-14 days
- Ensure sufficient content and traffic
- Follow all AdSense guidelines

## 🔍 Troubleshooting

### Ads Not Showing
1. Check if Publisher ID is correct
2. Verify Ad Slot IDs match your AdSense account
3. Ensure website is approved by AdSense
4. Check browser ad blockers
5. Verify ads-config.js is loaded properly

### Console Errors
```javascript
// Check if AdSense is loaded
console.log(typeof adsbygoogle !== 'undefined' ? 'AdSense loaded' : 'AdSense not loaded');
```

### Revenue Optimization
1. Monitor performance in AdSense dashboard
2. Experiment with ad placements
3. Use AdSense experiments feature
4. Consider Auto Ads for optimization

## 📞 Support

- **AdSense Help**: [Google AdSense Help Center](https://support.google.com/adsense/)
- **Website Issues**: Check browser console for errors
- **Performance**: Use Google PageSpeed Insights

---

**Note**: Replace all placeholder IDs with your actual AdSense account details before deploying to production.
