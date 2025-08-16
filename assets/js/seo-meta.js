/**
 * SEO Meta Tags Manager for ZerosumagAi Website
 * Dynamically manages meta tags, structured data, and SEO optimization
 */

class SEOManager {
    constructor() {
        this.siteConfig = {
            siteName: 'ZerosumagAi',
            siteUrl: 'https://zerosumai.au',
            defaultTitle: 'ZerosumagAi - Smart Farming & Agricultural Technology Solutions',
            defaultDescription: 'Leading Australian agricultural technology company specializing in smart farming, IoT solutions, carbon abatement, biodiversity management, and sustainable agriculture practices.',
            author: 'ZerosumagAi',
            language: 'en-AU'
        };
    }

    /**
     * Initialize SEO optimizations
     */
    init() {
        this.addStructuredData();
        this.optimizeImages();
        this.addBreadcrumbs();
        this.trackPageViews();
        this.addLocalBusiness();
    }

    /**
     * Add Organization structured data
     */
    addStructuredData() {
        const organizationData = {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "ZerosumagAi",
            "alternateName": "Zerosum Agriculture",
            "url": "https://zerosumai.au",
            "logo": "https://zerosumai.au/assets/images/logo.png",
            "description": "Leading Australian agricultural technology company specializing in smart farming, IoT solutions, carbon abatement, and sustainable agriculture practices.",
            "foundingDate": "2023",
            "industry": "Agricultural Technology",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "Queensland",
                "addressRegion": "QLD",
                "addressCountry": "AU"
            },
            "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+61-XXX-XXX-XXX",
                "contactType": "customer service",
                "email": "info@zerosumai.au",
                "availableLanguage": "English"
            },
            "sameAs": [
                "https://twitter.com/ZerosumagAi",
                "https://www.linkedin.com/company/zerosumagAi",
                "https://www.facebook.com/ZerosumagAi"
            ]
        };

        this.insertStructuredData(organizationData, 'organization-data');
    }

    /**
     * Add Local Business structured data
     */
    addLocalBusiness() {
        const localBusinessData = {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://zerosumai.au/#business",
            "name": "ZerosumagAi",
            "image": "https://zerosumai.au/assets/images/logo.png",
            "description": "Smart farming and agricultural technology solutions",
            "url": "https://zerosumai.au",
            "telephone": "+61-XXX-XXX-XXX",
            "email": "info@zerosumai.au",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "Queensland",
                "addressRegion": "QLD",
                "addressCountry": "AU"
            },
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": "-27.4698",
                "longitude": "153.0251"
            },
            "openingHours": "Mo-Fr 09:00-17:00",
            "priceRange": "$$",
            "servesCuisine": "Agricultural Technology Services"
        };

        this.insertStructuredData(localBusinessData, 'local-business-data');
    }

    /**
     * Insert structured data into page
     */
    insertStructuredData(data, id) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = id;
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
    }

    /**
     * Optimize images for SEO
     */
    optimizeImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            // Add loading="lazy" for non-critical images
            if (!img.hasAttribute('loading') && !img.closest('.hero')) {
                img.setAttribute('loading', 'lazy');
            }

            // Ensure alt text exists
            if (!img.hasAttribute('alt') || img.alt === '') {
                console.warn('Image missing alt text:', img.src);
            }

            // Add width and height if missing (prevents layout shift)
            if (!img.hasAttribute('width') || !img.hasAttribute('height')) {
                img.onload = function() {
                    if (!this.hasAttribute('width')) this.setAttribute('width', this.naturalWidth);
                    if (!this.hasAttribute('height')) this.setAttribute('height', this.naturalHeight);
                };
            }
        });
    }

    /**
     * Add breadcrumb navigation
     */
    addBreadcrumbs() {
        const path = window.location.pathname;
        const breadcrumbs = this.generateBreadcrumbs(path);
        
        if (breadcrumbs.length > 1) {
            const breadcrumbData = {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": breadcrumbs.map((crumb, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "name": crumb.name,
                    "item": crumb.url
                }))
            };

            this.insertStructuredData(breadcrumbData, 'breadcrumb-data');
        }
    }

    /**
     * Generate breadcrumb structure
     */
    generateBreadcrumbs(path) {
        const breadcrumbs = [
            { name: 'Home', url: 'https://zerosumai.au/' }
        ];

        const pathMap = {
            '/energy-iot-carbon.html': 'Energy IoT & Carbon',
            '/ecosystem-management.html': 'Ecosystem Management',
            '/farmg8.html': 'FarmG8 Platform',
            '/soil.html': 'Soil Management',
            '/climate-water.html': 'Climate & Water',
            '/plants-ecology.html': 'Plants & Ecology',
            '/over-the-fence.html': 'Over the Fence'
        };

        if (pathMap[path]) {
            breadcrumbs.push({
                name: pathMap[path],
                url: `https://zerosumai.au${path}`
            });
        }

        return breadcrumbs;
    }

    /**
     * Track page views for analytics
     */
    trackPageViews() {
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('config', 'G-XXXXXXXXXX', {
                page_title: document.title,
                page_location: window.location.href,
                content_group1: this.getContentGroup()
            });
        }

        // Track scroll depth
        this.trackScrollDepth();
    }

    /**
     * Get content group for analytics
     */
    getContentGroup() {
        const path = window.location.pathname;
        if (path === '/' || path === '/index.html') return 'Homepage';
        if (path.includes('energy')) return 'Energy Solutions';
        if (path.includes('ecosystem')) return 'Ecosystem Management';
        if (path.includes('farmg8')) return 'FarmG8 Platform';
        if (path.includes('soil')) return 'Soil Management';
        if (path.includes('climate')) return 'Climate Solutions';
        if (path.includes('plants')) return 'Plant Management';
        if (path.includes('fence')) return 'Community';
        return 'Other';
    }

    /**
     * Track scroll depth for engagement metrics
     */
    trackScrollDepth() {
        let maxScroll = 0;
        const milestones = [25, 50, 75, 90];
        const tracked = new Set();

        window.addEventListener('scroll', () => {
            const scrollPercent = Math.round(
                (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
            );
            
            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
                
                milestones.forEach(milestone => {
                    if (scrollPercent >= milestone && !tracked.has(milestone)) {
                        tracked.add(milestone);
                        
                        if (typeof gtag !== 'undefined') {
                            gtag('event', 'scroll_depth', {
                                event_category: 'engagement',
                                event_label: `${milestone}%`,
                                value: milestone
                            });
                        }
                    }
                });
            }
        });
    }

    /**
     * Update meta tags dynamically
     */
    updateMetaTags(pageConfig) {
        // Update title
        document.title = pageConfig.title || this.siteConfig.defaultTitle;

        // Update meta description
        this.updateMetaTag('description', pageConfig.description);

        // Update keywords
        if (pageConfig.keywords) {
            this.updateMetaTag('keywords', pageConfig.keywords);
        }

        // Update Open Graph tags
        this.updateMetaProperty('og:title', pageConfig.title);
        this.updateMetaProperty('og:description', pageConfig.description);
        this.updateMetaProperty('og:url', pageConfig.canonicalUrl);
        this.updateMetaProperty('og:image', pageConfig.ogImage);

        // Update Twitter tags
        this.updateMetaProperty('twitter:title', pageConfig.title);
        this.updateMetaProperty('twitter:description', pageConfig.description);
        this.updateMetaProperty('twitter:image', pageConfig.ogImage);

        // Update canonical URL
        this.updateCanonicalUrl(pageConfig.canonicalUrl);
    }

    /**
     * Update meta tag content
     */
    updateMetaTag(name, content) {
        let meta = document.querySelector(`meta[name="${name}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = name;
            document.head.appendChild(meta);
        }
        meta.content = content;
    }

    /**
     * Update meta property content
     */
    updateMetaProperty(property, content) {
        let meta = document.querySelector(`meta[property="${property}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('property', property);
            document.head.appendChild(meta);
        }
        meta.content = content;
    }

    /**
     * Update canonical URL
     */
    updateCanonicalUrl(url) {
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = url;
    }
}

// Initialize SEO Manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const seoManager = new SEOManager();
    seoManager.init();
});

// Export for use in other scripts
window.SEOManager = SEOManager;
