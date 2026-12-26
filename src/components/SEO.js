import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_NAME = "NexaGrowth Africa";
const SITE_URL = "https://nexagrowthafrica.com";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

const pageMetadata = {
  "/": {
    title: "NexaGrowth Africa | Growing African Businesses",
    description:
      "NexaGrowth Africa helps African businesses, startups, and organizations turn potential into sustainable growth through strategy, innovation, and execution.",
    type: "website",
  },
  "/about": {
    title: "About NexaGrowth Africa | Shaping Africa’s Future",
    description:
      "Learn how NexaGrowth Africa helps African enterprises bridge the gap between potential and performance through practical, data-driven growth support.",
    type: "website",
  },
  "/partners": {
    title: "Nexa Partners | Business Advisory in Africa",
    description:
      "Strategic planning, market entry, business model innovation, and operational support for startups, SMEs, NGOs, and corporates across Africa.",
    type: "website",
  },
  "/accelerator": {
    title: "Nexa Accelerate | Startup Growth in Africa",
    description:
      "Nexa Accelerate supports African startups with incubation, mentorship, investor readiness, market access, and practical business growth resources.",
    type: "website",
  },
  "/elevate": {
    title: "Nexa Elevate | Brand and Digital Growth",
    description:
      "Build a stronger brand and digital presence with Nexa Elevate’s brand strategy, content marketing, growth campaigns, and customer experience services.",
    type: "website",
  },
  "/team": {
    title: "Our Team | NexaGrowth Africa",
    description:
      "Meet the team working to help African businesses and entrepreneurs grow with clarity, confidence, and measurable impact.",
    type: "website",
  },
  "/blog": {
    title: "Insights and Publications | NexaGrowth Africa",
    description:
      "Explore NexaGrowth Africa’s insights on entrepreneurship, investment, fintech, agriculture, and inclusive business growth in Africa.",
    type: "website",
  },
  "/careers": {
    title: "Careers | NexaGrowth Africa",
    description:
      "Explore opportunities to join NexaGrowth Africa and help shape the future of African enterprise.",
    type: "website",
  },
  "/contact": {
    title: "Contact NexaGrowth Africa",
    description:
      "Get in touch with NexaGrowth Africa in Accra, Ghana, to discuss business advisory, startup growth, and digital growth support.",
    type: "website",
  },
};

const setMeta = (attribute, key, content) => {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const SEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] || {
      title: "NexaGrowth Africa | African Business Growth",
      description:
        "NexaGrowth Africa helps businesses and entrepreneurs across Africa grow sustainably.",
      type: "article",
    };
    const canonicalPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    document.title = metadata.title;
    setMeta("name", "description", metadata.description);
    setMeta("name", "robots", "index, follow, max-image-preview:large");
    setMeta("property", "og:title", metadata.title);
    setMeta("property", "og:description", metadata.description);
    setMeta("property", "og:type", metadata.type);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:image", DEFAULT_IMAGE);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", metadata.title);
    setMeta("name", "twitter:description", metadata.description);
    setMeta("name", "twitter:image", DEFAULT_IMAGE);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    let structuredData = document.head.querySelector('script[data-seo="organization"]');
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.type = "application/ld+json";
      structuredData.dataset.seo = "organization";
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: DEFAULT_IMAGE,
      email: "info@nexagrowthafrica.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Accra",
        addressCountry: "Ghana",
      },
      sameAs: [
        "https://www.linkedin.com/company/nexagrowth-africa/",
        "https://www.instagram.com/nexagrowthafrica",
      ],
    });
  }, [pathname]);

  return null;
};

export default SEO;
