/**
 * Page-Specific SEO Optimizer for ZerosumagAi Website
 * Automatically applies SEO optimizations based on page content and configuration
 */

class PageSEOOptimizer {
    constructor() {
        this.pageConfigs = {
            'index.html': {
                title: 'ZerosumagAi - Smart Farming & Agricultural Technology Solutions Australia',
                description: 'Transform your farm with ZerosumagAi\'s cutting-edge smart farming technology. IoT sensors, carbon credits, biodiversity management, and sustainable agriculture solutions across Australia.',
                keywords: 'smart farming Australia, agricultural IoT, carbon farming, biodiversity credits, sustainable agriculture, precision farming, farm technology Queensland',
                canonicalUrl: 'https://zerosumai.au/',
                ogImage: 'https://zerosumai.au/assets/images/og-home.jpg',
                contentGroup: 'Homepage'
            },
            'energy-iot-carbon.html': {
                title: 'Energy IoT & Carbon Solutions - Smart Farm Technology | ZerosumagAi',
                description: 'Advanced energy management, IoT monitoring, and carbon abatement solutions for modern farms. Reduce costs, increase efficiency, and earn carbon credits with ZerosumagAi technology.',
                keywords: 'farm energy management, agricultural IoT sensors, carbon credits farming, renewable energy agriculture, smart farm monitoring, energy efficiency farming',
                canonicalUrl: 'https://zerosumai.au/energy-iot-carbon.html',
                ogImage: 'https://zerosumai.au/assets/images/og-energy.jpg',
                contentGroup: 'Energy Solutions'
            },
            'ecosystem-management.html': {
                title: 'Ecosystem & Biodiversity Management Solutions | ZerosumagAi',
                description: 'Comprehensive ecosystem management and biodiversity conservation solutions for sustainable farming. Monitor, protect, and enhance your farm\'s natural environment with advanced technology.',
                keywords: 'biodiversity farming, ecosystem management, sustainable agriculture, environmental monitoring, conservation farming, biodiversity credits Australia',
                canonicalUrl: 'https://zerosumai.au/ecosystem-management.html',
                ogImage: 'https://zerosumai.au/assets/images/og-ecosystem.jpg',
                contentGroup: 'Ecosystem Management'
            },
            'farmg8.html': {
                title: 'FarmG8 Platform - Integrated Farm Management System | ZerosumagAi',
                description: 'The complete farm management platform combining telemetry, analytics, and automation. Streamline operations, optimize resources, and maximize productivity with FarmG8.',
                keywords: 'farm management software, agricultural platform, farm automation, telemetry systems, precision agriculture, farm analytics Australia',
                canonicalUrl: 'https://zerosumai.au/farmg8.html',
                ogImage: 'https://zerosumai.au/assets/images/og-farmg8.jpg',
                contentGroup: 'FarmG8 Platform'
            },
            'soil.html': {
                title: 'Smart Soil Management & Monitoring Solutions | ZerosumagAi',
                description: 'Advanced soil health monitoring, nutrient management, and precision agriculture solutions. Optimize soil conditions and crop yields with intelligent soil management technology.',
                keywords: 'soil monitoring, precision agriculture, soil health, nutrient management, smart farming sensors, agricultural soil testing',
                canonicalUrl: 'https://zerosumai.au/soil.html',
                ogImage: 'https://zerosumai.au/assets/images/og-soil.jpg',
                contentGroup: 'Soil Management'
            },
            'climate-water.html': {
                title: 'Climate & Water Management Solutions | ZerosumagAi',
                description: 'Intelligent climate monitoring and water management systems for sustainable farming. Optimize irrigation, track weather patterns, and adapt to climate change with smart technology.',
                keywords: 'climate monitoring agriculture, smart irrigation, water management farming, weather tracking, sustainable water use, climate adaptation farming',
                canonicalUrl: 'https://zerosumai.au/climate-water.html',
                ogImage: 'https://zerosumai.au/assets/images/og-climate.jpg',
                contentGroup: 'Climate Solutions'
            },
            'plants-ecology.html': {
                title: 'Plant Health & Ecological Monitoring | ZerosumagAi',
                description: 'Comprehensive plant health monitoring and ecological assessment solutions. Track crop health, monitor biodiversity, and optimize growing conditions with advanced sensors.',
                keywords: 'plant health monitoring, crop monitoring, ecological assessment, biodiversity tracking, precision horticulture, smart crop management',
                canonicalUrl: 'https://zerosumai.au/plants-ecology.html',
                ogImage: 'https://zerosumai.au/assets/images/og-plants.jpg',
                contentGroup: 'Plant Management'
            },
            'over-the-fence.html': {
                title: 'Over the Fence - Agricultural Insights & Community | ZerosumagAi',
                description: 'Connect with the agricultural community, share insights, and learn from fellow farmers. Join our \'Over the Fence\' platform for agricultural knowledge sharing and networking.',
                keywords: 'agricultural community, farming insights, agricultural networking, farm knowledge sharing, farming best practices, agricultural collaboration',
                canonicalUrl: 'https://zerosumai.au/over-the-fence.html',
                ogImage: 'https://zerosumai.au/assets/images/og-community.jpg',
                contentGroup: 'Community'
            }
        };
    }

    /**
     * Initialize SEO optimization for current page
     */
    init() {
        const currentPage = this.getCurrentPageName();
        const pageConfig = this.pageConfigs[currentPage];
        
        if (pageConfig) {
            this.optimizePage(pageConfig);
            this.addPageSpecificStructuredData(currentPage, pageConfig);
            this.optimizeImages();
            this.addInternalLinking();
            this.trackPageAnalytics(pageConfig);
        }
    }

    /**
     * Get current page filename
     */
    getCurrentPageName() {
        const path = window.location.pathname;
        const filename = path.split('/').pop() || 'index.html';
        return filename === '' ? 'index.html' : filename;
    }

    /**
     * Apply SEO optimizations to current page
     */
    optimizePage(config) {
        // Update title if not already optimized
        if (!document.title.includes('ZerosumagAi')) {
            document.title = config.title;
        }

        // Update or add meta tags
        this.updateMetaTag('description', config.description);
        this.updateMetaTag('keywords', config.keywords);
        
        // Update Open Graph tags
        this.updateMetaProperty('og:title', config.title);
        this.updateMetaProperty('og:description', config.description);
        this.updateMetaProperty('og:url', config.canonicalUrl);
        this.updateMetaProperty('og:image', config.ogImage);
        
        // Update Twitter tags
        this.updateMetaProperty('twitter:title', config.title);
        this.updateMetaProperty('twitter:description', config.description);
        this.updateMetaProperty('twitter:image', config.ogImage);
        
        // Update canonical URL
        this.updateCanonicalUrl(config.canonicalUrl);
    }

    /**
     * Add page-specific structured data
     */
    addPageSpecificStructuredData(pageName, config) {
        // Add WebPage structured data
        const webPageData = {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": config.canonicalUrl + "#webpage",
            "url": config.canonicalUrl,
            "name": config.title,
            "description": config.description,
            "inLanguage": "en-AU",
            "isPartOf": {
                "@id": "https://zerosumai.au/#website"
            },
            "about": {
                "@id": "https://zerosumai.au/#organization"
            },
            "datePublished": "2024-01-01",
            "dateModified": new Date().toISOString().split('T')[0]
        };

        this.insertStructuredData(webPageData, `webpage-${pageName}`);

        // Add page-specific service data
        if (pageName !== 'index.html' && pageName !== 'over-the-fence.html') {
            this.addServiceStructuredData(pageName, config);
        }
    }

    /**
     * Add service-specific structured data
     */
    addServiceStructuredData(pageName, config) {
        const serviceMap = {
            'energy-iot-carbon.html': {
                name: 'Energy IoT & Carbon Management',
                serviceType: 'Agricultural Energy Solutions',
                description: 'Energy management, IoT monitoring, and carbon abatement solutions for farms'
            },
            'ecosystem-management.html': {
                name: 'Ecosystem & Biodiversity Management',
                serviceType: 'Environmental Conservation',
                description: 'Biodiversity conservation and ecosystem management solutions'
            },
            'farmg8.html': {
                name: 'FarmG8 Platform',
                serviceType: 'Farm Management Software',
                description: 'Integrated farm management platform with telemetry and analytics'
            },
            'soil.html': {
                name: 'Soil Management Solutions',
                serviceType: 'Precision Agriculture',
                description: 'Soil health monitoring and nutrient management solutions'
            },
            'climate-water.html': {
                name: 'Climate & Water Management',
                serviceType: 'Agricultural Monitoring',
                description: 'Climate monitoring and water management systems'
            },
            'plants-ecology.html': {
                name: 'Plant Health & Ecological Monitoring',
                serviceType: 'Crop Management',
                description: 'Plant health monitoring and ecological assessment solutions'
            }
        };

        const service = serviceMap[pageName];
        if (service) {
            const serviceData = {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": config.canonicalUrl + "#service",
                "name": service.name,
                "serviceType": service.serviceType,
                "description": service.description,
                "provider": {
                    "@id": "https://zerosumai.au/#organization"
                },
                "areaServed": {
                    "@type": "Country",
                    "name": "Australia"
                },
                "audience": {
                    "@type": "Audience",
                    "audienceType": "Farmers and Agricultural Professionals"
                }
            };

            this.insertStructuredData(serviceData, `service-${pageName}`);
        }
    }

    /**
     * Optimize images on the page
     */
    optimizeImages() {
        const images = document.querySelectorAll('img');
        images.forEach((img, index) => {
            // Add loading attribute if not present
            if (!img.hasAttribute('loading')) {
                img.setAttribute('loading', index < 2 ? 'eager' : 'lazy');
            }

            // Ensure alt text exists
            if (!img.alt || img.alt.trim() === '') {
                console.warn('Image missing alt text:', img.src);
                // Add generic alt text based on src
                const filename = img.src.split('/').pop().split('.')[0];
                img.alt = `ZerosumagAi ${filename.replace(/-/g, ' ')}`;
            }

            // Add dimensions if missing
            if (!img.hasAttribute('width') || !img.hasAttribute('height')) {
                img.onload = function() {
                    if (!this.hasAttribute('width')) this.setAttribute('width', this.naturalWidth);
                    if (!this.hasAttribute('height')) this.setAttribute('height', this.naturalHeight);
                };
            }
        });
    }

    /**
     * Add internal linking suggestions
     */
    addInternalLinking() {
        const currentPage = this.getCurrentPageName();
        const linkSuggestions = {
            'index.html': ['energy-iot-carbon.html', 'farmg8.html', 'ecosystem-management.html'],
            'energy-iot-carbon.html': ['index.html', 'farmg8.html', 'climate-water.html'],
            'ecosystem-management.html': ['index.html', 'plants-ecology.html', 'soil.html'],
            'farmg8.html': ['index.html', 'energy-iot-carbon.html', 'soil.html'],
            'soil.html': ['index.html', 'plants-ecology.html', 'farmg8.html'],
            'climate-water.html': ['index.html', 'energy-iot-carbon.html', 'plants-ecology.html'],
            'plants-ecology.html': ['index.html', 'ecosystem-management.html', 'soil.html']
        };

        // This would be implemented to suggest internal links in content
        // For now, we'll just log the suggestions
        if (linkSuggestions[currentPage]) {
            console.log('Internal linking suggestions for', currentPage, ':', linkSuggestions[currentPage]);
        }
    }

    /**
     * Track page analytics
     */
    trackPageAnalytics(config) {
        if (typeof gtag !== 'undefined') {
            gtag('config', 'G-XXXXXXXXXX', {
                page_title: config.title,
                page_location: config.canonicalUrl,
                content_group1: config.contentGroup
            });

            gtag('event', 'page_view', {
                page_title: config.title,
                page_location: window.location.href,
                content_group1: config.contentGroup
            });
        }
    }

    /**
     * Utility methods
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

    updateMetaProperty(property, content) {
        let meta = document.querySelector(`meta[property="${property}"], meta[name="${property}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('property', property);
            document.head.appendChild(meta);
        }
        meta.content = content;
    }

    updateCanonicalUrl(url) {
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = url;
    }

    insertStructuredData(data, id) {
        // Remove existing script with same ID
        const existing = document.getElementById(id);
        if (existing) {
            existing.remove();
        }

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = id;
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
    }
}

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const optimizer = new PageSEOOptimizer();
    optimizer.init();
});

// Export for manual use
window.PageSEOOptimizer = PageSEOOptimizer;
