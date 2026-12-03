// Static content for the portfolio. Edit text here, not in the components.

// Logos are plain .svg files in src/assets/logos and are rendered with <img>,
// so they can never run scripts (safer than injecting raw SVG markup).
const logoFiles = import.meta.glob('./assets/logos/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});
export const logo = (key) => logoFiles[`./assets/logos/${key}.svg`];

// Split so the address isn't sitting in the page source as one plain string.
export const EMAIL = ['kjcmartinez.misc', 'gmail.com'].join('@');
export const GITHUB_URL = 'https://github.com/kjcmartinezmisc-dev';
export const LINKEDIN_URL = 'https://linkedin.com/in/karlo-joseph-martinez';

// [name, logoKey, isLearning?]
export const STACK = [
  {
    t: "Main Stacks", d: "The core of my work for the past 10+ years.", c: "#5B4BD6",
    items: [
    ["WPF C#", "csharp"],
    [".NET", "dotnet"],
    ["Microsoft SQL Server", "sql"],
    ["Crystal Reports", "crystal"],
    ["Swift", "swift"],
    ["SwiftUI", "swiftui", 1],
    ["Objective-C", "objc"],
    ],
  },
  {
    t: "Integrations & APIs", d: "Connecting stores, couriers, and payment providers.", c: "#0B7285",
    items: [
    ["Shopify", "shopify"],
    ["ShippIT", "shippit"],
    ["StarShipIT", "starshipit"],
    ["Linkly", "linkly"],
    ["Tyro", "tyro"],
    ["Windcave", "windcave"],
    ["Klaviyo", "klaviyo"],
    ["Loyalty Lion", "loyaltylion"],
    ["Yotpo", "yotpo"],
    ["Omneo", "omneo"],
    ],
  },
  {
    t: "Tools & delivery", d: "How I ship and maintain code.", c: "#2B8A3E",
    items: [
    ["Git & GitHub", "git"],
    ["Azure DevOps Server", "azuredevops"],
    ["Postman", "postman"],
    ["Xcode", "xcode"],
    ["VS Code", "vscode"],
    ["Visual Studio", "vs"],
    ],
  },
  {
    t: "AI automation", d: "Workflow automation for small businesses and agencies.", c: "#C2255C",
    items: [
    ["n8n", "n8n", 1],
    ["Make", "make", 1],
    ["GoHighLevel", "ghl", 1],
    ["Claude", "claude"],
    ["GitHub Copilot", "copilot"],
    ["Codex", "codex"],
    ["Devin", "devin"],
    ],
  },
];

// Project groups, rendered in this order. Reorder entries here to swap sections.
export const PROJECT_GROUPS = [
  {
    id: 'ai-automation',
    title: 'AI automation',
    sub: 'Workflow prototypes built with Make, n8n and LLMs, tested on mock data.',
  },
  {
    id: 'production',
    title: 'Production work',
    sub: 'Systems used by real businesses across local and international markets.',
  },
];

// To add a project, append one object here with a `group` matching a
// PROJECT_GROUPS id above. First link renders as the primary button.
export const PROJECTS = [
  {
    id: 'travel-inquiry-intake',
    group: 'ai-automation',
    title: 'AI Inquiry Intake for Travel Agency',
    status: 'Prototype',
    pitch:
      'Travel agencies spend hours reading inquiry emails, retyping details into spreadsheets, and writing near-identical replies. I built an end-to-end automation in Make.com that handles the repetitive work while keeping the agent in control.',
    details: [
      'The workflow reads each new inquiry and uses Gemini to extract the destination, dates, travelers, budget, trip type, and urgency. It filters out spam and saves each lead to a Google Sheets CRM, recognizing returning customers so there are no duplicates. It matches the destination to the agency\'s packages and writes a reply that lists options, never invents prices, and asks only for what\'s missing. The reply is saved as a Gmail draft for the agent to review, and the agent gets a Discord alert with a summary and an urgency flag. It also replies in Taglish when the customer writes in Taglish. If the AI step ever fails, the email is saved for manual review and the agent is warned, so no lead is lost.',
      'Built with Make.com, Gemini, Gmail, Google Sheets, and Discord.',
    ],
    tags: ['Make.com', 'Gemini', 'Gmail', 'Google Sheets', 'Discord'],
    links: [
      { label: 'Watch demo', href: 'https://www.loom.com/share/450a24b632704218ac8f1467e9e7cfeb' },
      { label: 'View on GitHub', href: 'https://github.com/kjcmartinezmisc-dev/travel-agency-inquiry' },
    ],
  },
  {
    id: 'order-exception-triage',
    group: 'ai-automation',
    title: 'AI Order Exception Triage',
    status: 'Prototype',
    pitch:
      'An AI first pass on courier shipping exceptions. It classifies each event, drafts the customer message, and alerts the ops team only when a human needs to act.',
    details: [
      'Unclear, missing-data, or suspicious cases are escalated to a person instead of being dropped.',
      'Ignores instructions hidden in courier messages (prompt-injection handling).',
      'Every case is written to an audit trail.',
      'Built and tested on mock courier payloads, not connected to live courier accounts.',
    ],
    tags: ['n8n', 'Gemini', 'Webhooks', 'Discord', 'Prompt-injection handling'],
    links: [
      { label: 'Watch demo', href: 'https://www.loom.com/share/389cbf8599284334b7d6d7430ac2e7c2' },
      { label: 'View on GitHub', href: 'https://github.com/kjcmartinezmisc-dev/n8n-order-exception-triage' },
    ],
  },
  {
    id: 'support-inbox-agent',
    group: 'ai-automation',
    title: 'AI Support Inbox Agent',
    status: 'Prototype',
    pitch:
      'An AI first pass on customer support emails. It classifies each message, looks up the order, and drafts a reply for a person to approve before anything is sent.',
    details: [
      'Unclear or suspicious emails are escalated to a person instead of being drafted by the AI.',
      'Ignores instructions hidden in customer emails (prompt-injection handling), and checks in code that the sender matches the order before any order details are shared.',
      'Every approval decision is written to an audit trail.',
      'Built and tested on mock emails and mock order data, not connected to a live store or customer inbox.',
    ],
    tags: ['n8n', 'Gemini', 'Gmail', 'Discord', 'Human approval', 'Prompt-injection handling'],
    links: [
      { label: 'Watch demo', href: 'https://www.loom.com/share/1f6c95af72ba402499467e234c2560b5' },
      { label: 'View on GitHub', href: 'https://github.com/kjcmartinezmisc-dev/support-inbox-agent' },
    ],
  },
  {
    id: 'pos-platform',
    group: 'production',
    title: 'Enterprise Point-of-Sale platform',
    pitch:
      'A cross-platform POS for Windows and iOS used by retail stores. It takes secure card payments through Australian banking APIs and keeps stock in sync with Shopify.',
    details: [
      'Built with MVVM and MVC, with unit tests covering the payment and inventory modules.',
    ],
    tags: ['C#', 'WPF', 'ASP.NET', 'SQL Server', 'iOS', 'Shopify API'],
    links: [],
  },
  {
    id: 'pick-pack-app',
    group: 'production',
    title: 'Pick & Pack warehouse mobile app',
    pitch:
      'A native iOS app for warehouse staff to pick, pack, and dispatch orders. It talks to several courier APIs for live dispatch and tracking.',
    details: [
      'Reusable components make it quick to add features and cheap to maintain.',
    ],
    tags: ['Swift', 'iOS SDK', 'REST APIs', 'MVVM'],
    links: [],
  },
  {
    id: 'shipping-integration',
    group: 'production',
    title: 'Multi-carrier shipping integration',
    pitch:
      'Automated order fulfillment for fashion retail clients by connecting their systems to ShippIT and StarShipIT.',
    details: [
      'Scheduled background jobs and event triggers cut out manual logistics work.',
    ],
    tags: ['ShippIT', 'StarShipIT', 'REST', 'CRON jobs'],
    links: [],
  },
];
