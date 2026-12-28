module.exports = {
    name: "Redeemed Arrow Behavior Consulting",
    shortName: "Redeemed Arrow",
    legalName: "Redeemed Arrow Behavior Consulting LLC",
    // One-sentence, fact-dense summary reused in structured data, llms.txt and the default meta description.
    // Search engines and AI assistants quote this verbatim, so keep it literal and specific.
    description: "Redeemed Arrow Behavior Consulting is a BCBA-led, trauma-informed parent coaching and training membership for foster, adoptive, and kinship families, founded by Rachael Elmore, MA, BCBA, and based in Swansea, Illinois.",
    slogan: "Strategy. Compassion. Change.",
    email: "info@redeemedarrow.com",
    phoneForTel: "3096347749",
    phoneFormatted: "(309) 634-7749",
    logo: "/assets/favicons/web-app-manifest-512x512.png",
    address: {
        // Street lines intentionally blank: services are delivered online, and placeholder text here gets published in structured data
        lineOne: "",
        lineTwo: "",
        // Display label (footer/contact). Structured data uses `locality` below, which must be a real city.
        city: "Greater St. Louis Metro Area",
        locality: "Swansea",
        state: "IL",
        zip: "62226",
        country: "US",
        mapLink: "https://maps.app.goo.gl/vcgb2R8kAMidpzQu9",
    },
    founder: {
        name: "Rachael Elmore",
        honorificSuffix: "MA, BCBA",
        jobTitle: "Founder and Board Certified Behavior Analyst",
        image: "/assets/images/founder1.png",
    },
    // Topics the business is an authority on. Feeds schema.org `knowsAbout` for search and AI entity understanding.
    knowsAbout: [
        "Trauma-informed care",
        "Applied Behavior Analysis (ABA)",
        "Trauma-Informed Applied Behavior Analysis (TIABA)",
        "Foster parenting",
        "Adoptive parenting",
        "Kinship care",
        "Parent coaching",
        "Child behavior management",
        "Co-regulation",
    ],
    socials: {
        facebook: "https://www.facebook.com/profile.php?id=61591234964206",
        circle: "https://redeemed-arrow-behavior-consulting.circle.so/",
    },
    //! Make sure you include the file protocol (e.g. https://) and that NO TRAILING SLASH is included
    domain: "https://www.redeemedarrow.com",
    // Passing the isProduction variable for use in HTML templates
    isProduction: process.env.ELEVENTY_ENV === "PROD",
};
