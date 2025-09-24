export const home = {
    "greeting": "Hello there",
    "name": "Swapnil",
    "browse": "Browse Projects",
    "inTouch": "Get in Touch",
    "homelink": [
        {
          "to": "/about",
          "item": "About",
          "details": "Who I am, how I work, and what I value when building software."
        },
        {
          "to": "/services",
          "item": "Services",
          "details": "Web/mobile delivery, migrations, content systems, and project leadership."
        },
        {
          "to": "/projects",
          "item": "Projects",
          "details": "Snapshots of shipped features and the outcomes they achieved."
        }
    ],
    "missionName": "My Mission",
    "missionDetails": `Build software that’s easy to use and easy to maintain. I focus on accessibility,
        performance, and clear engineering practices so people get a smooth experience and teams
        can evolve the product confidently.`
}
  
  export const about = {
    name: "Swapnil Patel",
    details: `I build fast, maintainable web apps with React and modern JavaScript, pairing clear component
            architecture with great UX. My toolkit includes TypeScript, Angular, Node/Express, and a11y/performance
            best practices, supported by automated testing and pipelines. I thrive at turning product ideas into
            scalable features, from design-system components to data-rich dashboards, delivering measurable
            improvements in speed, reliability, and usability.`
  };
  
  export const projects = {
    title: "Projects",
    subHeading: "A selection of recent work—focused on outcomes and tech choices, without naming specific companies.",
    items: [
        {
            name: "Retail E-commerce Platform",
            about: `Rebuilt a high-traffic storefront and admin portal for scalability and speed.
            Introduced design system components, improved Core Web Vitals, and streamlined checkout.`,
            imageName: "ecommerce",
            role: "Frontend Engineer",
            roleStack: "React, TypeScript, Node",
            timeline: "2024",
            features: [
                "+25% faster page loads; Lighthouse 95+ on key flows",
                "Reusable component library & accessible patterns",
                "Payment & tax integrations with automated tests"
            ]
        },
        {
            name: "Healthcare Appointment App",
            about: `Built a secure booking experience with virtual-visit support, reminders, and role-based access.`,
            imageName: "scheduler",
            role: "Full-stack Dev",
            roleStack: "React, Node, PostgreSQL",
            timeline: "2023",
            features: [
              "Provider/patient views with availability & triage",
              "Audit trails and configurable retention policies",
              "CI/CD with automated integration tests"
            ]
        },
        {
            name: "Logistics Tracking Portal",
            about: `Implemented a real-time shipment tracker with maps, alerts, and operational dashboards.`,
            imageName: "transport",
            role: "Frontend Dev",
            roleStack: "Angular, RxJS, Map SDK",
            timeline: "2022",
            features: [
                "Streaming updates with back-pressure friendly observables",
                "Granular permissions for vendors/ops/admins",
                "Exportable reports & SLA monitoring"
            ]
        }
    ]
  };
  
  export const services = {
    "title": "Services",
    "subHeading": "I help teams plan, build, and modernize software—focusing on performance, reliability, and outcomes that move the business forward.",
    "items": [
        {
          "id": 1,
          "slug": "web-development",
          "title": "Web Development",
          "blurb": "Build fast, accessible, and maintainable web apps with modern tooling and best practices.",
          "points": [
            "React / Angular / TypeScript",
            "Design systems & components",
            "Performance & accessibility",
            "Testing (Jest/Cypress)",
            "SEO & analytics ready"
          ]
        },
        {
          "id": 2,
          "slug": "mobile-app-development",
          "title": "Mobile App Development",
          "blurb": "Ship mobile experiences that feel native and stay easy to evolve across platforms.",
          "points": [
            "React Native (iOS/Android)",
            "PWA & offline-first",
            "Secure auth & APIs",
            "App store readiness",
            "Crash/usage monitoring"
          ]
        },
        {
          "id": 3,
          "slug": "migration-service",
          "title": "Migration Service",
          "blurb": "Move from legacy stacks to modern platforms without surprises—planned, tested, and documented.",
          "points": [
            "Framework upgrades",
            "Monolith → modular",
            "Cloud re-platforming",
            "Data & schema moves",
            "Cutover & rollback plans"
          ]
        },
        {
          "id": 4,
          "slug": "content-management",
          "title": "Content Management",
          "blurb": "Set up a content flow that’s simple for authors and powerful for products.",
          "points": [
            "Headless CMS (Contentful/Strapi)",
            "Structured content models",
            "Author workflows & roles",
            "Preview & publishing",
            "Localization & SEO"
          ]
        },
        {
          "id": 5,
          "slug": "it-project-management",
          "title": "IT Project Management",
          "blurb": "Keep delivery predictable with clear scope, cadence, and communication.",
          "points": [
            "Agile/Scrum ceremonies",
            "Roadmaps & milestones",
            "Risk & dependency tracking",
            "Jira / Azure DevOps",
            "Stakeholder reporting"
          ]
        }
      ]
  };
  
  export const contact = {
    title: "Contact Me",
    email: "spat1342@my.centennialcollege.ca",
    phone: "+1 (416) 416-****",
    city: "Toronto, ON"
  };
  