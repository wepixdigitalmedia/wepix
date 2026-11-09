/**
 * Kickstart Course curriculum (version 2.0, July 2026), cleaned from src/data/kickstartCourseContent.ts
 * on 9 Nov 2026: production notes and the accountability-manager lines are removed (the course is
 * self-paced: videos, worksheets, templates and the Skool community, Abdul 9 Nov 2026).
 * Counts on the page are computed from this file, so they always match.
 */
export type Lesson = { num: string; title: string; worksheet: string | null; live: boolean };
export type Module = { id: string; title: string; outcome: string; lessons: Lesson[] };
export type Phase = { id: string; title: string; description: string; modules: Module[] };

export const CURRICULUM: Phase[] = [
  {
    "id": "PHASE 1",
    "title": "Starting Your Fashion Brand",
    "description": "Modules 1 to 4: from picking your niche to a live store.",
    "modules": [
      {
        "id": "M1",
        "title": "Niche Selection and Market Validation",
        "outcome": "You lock your niche with data-backed validation, not gut feel.",
        "lessons": [
          {
            "num": "1.1",
            "title": "Why Most Fashion Brands Fail Before Launch",
            "worksheet": null,
            "live": false
          },
          {
            "num": "1.2",
            "title": "Choosing Your Niche Category - Fashion, Jewelry and D2C",
            "worksheet": null,
            "live": false
          },
          {
            "num": "1.3",
            "title": "How to Validate Demand Before Spending a Rupee",
            "worksheet": "Demand Validation Scorecard",
            "live": false
          },
          {
            "num": "1.3A",
            "title": "AI-Powered Demand Validation - Claude Cowork and ChatGPT Deep Research",
            "worksheet": null,
            "live": false
          },
          {
            "num": "1.4",
            "title": "Defining Your Customer Avatar",
            "worksheet": "Customer Avatar Worksheet",
            "live": false
          },
          {
            "num": "1.5",
            "title": "Positioning - How to Stand Out Without Discounting",
            "worksheet": null,
            "live": false
          },
          {
            "num": "1.6",
            "title": "Complete Your Brand Brief",
            "worksheet": "Brand Brief Template",
            "live": false
          }
        ]
      },
      {
        "id": "M2",
        "title": "Brand Identity and Brand Story",
        "outcome": "You have a brand name with all four availability checks passed, a visual identity direction, and a brand story that connects emotionally with your target customer.",
        "lessons": [
          {
            "num": "2.1",
            "title": "Naming Your Brand - Rules, Mistakes, and Availability Checks",
            "worksheet": null,
            "live": false
          },
          {
            "num": "2.2",
            "title": "Writing Your Brand Story - The Founder's Why",
            "worksheet": "Brand Story Worksheet",
            "live": false
          },
          {
            "num": "2.3",
            "title": "Visual Identity Basics - Colors, Fonts, and Mood",
            "worksheet": null,
            "live": true
          },
          {
            "num": "2.4",
            "title": "Logo Creation Without Overspending",
            "worksheet": null,
            "live": false
          },
          {
            "num": "2.5",
            "title": "Brand Voice - How Your Brand Speaks and Writes",
            "worksheet": "Brand Voice Worksheet",
            "live": false
          }
        ]
      },
      {
        "id": "M3",
        "title": "Product Selection, Sourcing and Pricing",
        "outcome": "You know your hero product, have sourced samples, calculated landed cost, and set a defensible retail price with healthy margin.",
        "lessons": [
          {
            "num": "3.1",
            "title": "How to Choose Your First Hero Product",
            "worksheet": null,
            "live": false
          },
          {
            "num": "3.2",
            "title": "Sourcing for Your Category - Fashion, Jewelry and D2C",
            "worksheet": "Sourcing Hub Reference Sheet",
            "live": false
          },
          {
            "num": "3.3",
            "title": "MOQ Negotiation and How to Start Small",
            "worksheet": null,
            "live": false
          },
          {
            "num": "3.4",
            "title": "How to Evaluate and Approve Samples",
            "worksheet": "Sample Evaluation Checklist",
            "live": false
          },
          {
            "num": "3.5",
            "title": "Calculating Your Real Landed Cost",
            "worksheet": "Landed Cost Calculator",
            "live": false
          },
          {
            "num": "3.6",
            "title": "Pricing Strategy - Cost-Plus vs Value-Based",
            "worksheet": null,
            "live": false
          },
          {
            "num": "3.7",
            "title": "Packaging, Labels, and First Impression Design",
            "worksheet": null,
            "live": false
          }
        ]
      },
      {
        "id": "M4",
        "title": "Store Setup and Tech Infrastructure",
        "outcome": "You have a live storefront with payment gateway and core pages. You start lean with Lovable or Shopify Dawn and grow the store as revenue grows.",
        "lessons": [
          {
            "num": "4.1",
            "title": "Why You Need a Proper Storefront - Not Just Instagram DMs",
            "worksheet": null,
            "live": false
          },
          {
            "num": "4.2",
            "title": "Basic Store Setup - Shopify with Dawn Theme",
            "worksheet": null,
            "live": true
          },
          {
            "num": "4.3",
            "title": "Advanced Store - Lovable AI Connected to Shopify and Razorpay",
            "worksheet": null,
            "live": true
          },
          {
            "num": "4.4",
            "title": "Store Structure - Pages, Collections, and Navigation",
            "worksheet": null,
            "live": true
          },
          {
            "num": "4.5",
            "title": "Product Photography - Phone-Only Guide",
            "worksheet": null,
            "live": false
          },
          {
            "num": "4.6",
            "title": "Writing Product Descriptions That Actually Sell",
            "worksheet": "Copy Templates",
            "live": false
          },
          {
            "num": "4.7",
            "title": "Payment, Shipping, and GST Setup Basics",
            "worksheet": "Policy Checklist",
            "live": false
          }
        ]
      }
    ]
  },
  {
    "id": "PHASE 2",
    "title": "Growing Your Fashion Brand",
    "description": "Modules 5 to 7: content, influencers and handling your first orders.",
    "modules": [
      {
        "id": "M5",
        "title": "Content Creation and Social Media Strategy",
        "outcome": "You have a 30-day content calendar, know your 4 content pillars, can shoot and edit a reel on your phone, and post consistently before spending on ads.",
        "lessons": [
          {
            "num": "5.1",
            "title": "Why Content Before Ads - The Trust Sequence",
            "worksheet": null,
            "live": false
          },
          {
            "num": "5.2",
            "title": "The 4 Content Pillars for Fashion Brands",
            "worksheet": null,
            "live": false
          },
          {
            "num": "5.3",
            "title": "Shooting and Editing Reels on a Phone - Live Start to Finish",
            "worksheet": null,
            "live": true
          },
          {
            "num": "5.4",
            "title": "Writing Hooks and Captions That Drive Action",
            "worksheet": "Hook Templates",
            "live": false
          },
          {
            "num": "5.5",
            "title": "Instagram Algorithm - What Actually Matters Right Now",
            "worksheet": null,
            "live": false
          },
          {
            "num": "5.6",
            "title": "Build Your 30-Day Content Calendar",
            "worksheet": "Content Calendar",
            "live": false
          }
        ]
      },
      {
        "id": "M6",
        "title": "Influencer Marketing and Organic Growth",
        "outcome": "You have run your first influencer gifting campaign, know how to evaluate influencers by ROI not follower count, and have generated your first UGC content.",
        "lessons": [
          {
            "num": "6.1",
            "title": "Why Nano and Micro Influencers Beat Big Accounts for D2C",
            "worksheet": null,
            "live": false
          },
          {
            "num": "6.2",
            "title": "How to Find and Evaluate the Right Influencers",
            "worksheet": "Influencer Evaluation Template",
            "live": false
          },
          {
            "num": "6.3",
            "title": "The Gifting DM Script That Actually Gets a Yes",
            "worksheet": "DM Scripts",
            "live": false
          },
          {
            "num": "6.4",
            "title": "Briefing Influencers - What to Ask and What Not to Control",
            "worksheet": "Briefing Template",
            "live": false
          },
          {
            "num": "6.5",
            "title": "Repurposing UGC Into Ads and Store Content",
            "worksheet": null,
            "live": false
          }
        ]
      },
      {
        "id": "M7",
        "title": "Sales, Order Management and Customer Experience",
        "outcome": "You handle your first orders professionally, have a return policy that protects you, and deliver an unboxing experience that drives repeat purchases and UGC.",
        "lessons": [
          {
            "num": "7.1",
            "title": "Processing Your First Orders - Live in Shopify",
            "worksheet": "Order SOP Template",
            "live": true
          },
          {
            "num": "7.2",
            "title": "Creating an Unboxing Experience That Sells for You",
            "worksheet": null,
            "live": false
          },
          {
            "num": "7.3",
            "title": "Handling Returns, Exchanges, and Angry Customers",
            "worksheet": "Response Scripts",
            "live": false
          },
          {
            "num": "7.4",
            "title": "Post-Purchase Follow-Up - Turning Buyers Into Repeat Customers",
            "worksheet": null,
            "live": false
          },
          {
            "num": "7.5",
            "title": "Your First 10 Orders - Checklist and Lessons",
            "worksheet": "First 10 Orders Checklist",
            "live": false
          }
        ]
      }
    ]
  },
  {
    "id": "PHASE 3",
    "title": "Scaling With Paid Ads",
    "description": "Modules 8 to 10: Meta ads, scaling and the numbers that matter.",
    "modules": [
      {
        "id": "M8",
        "title": "Meta Ads Fundamentals for Fashion Brands",
        "outcome": "You have your Instagram and ad account set up correctly, pixel and catalog live, and have launched your first campaign with a structured creative testing framework.",
        "lessons": [
          {
            "num": "8.1",
            "title": "How Meta Ads Work - The Auction, Algorithm, and Andromeda",
            "worksheet": null,
            "live": false
          },
          {
            "num": "8.2",
            "title": "Setting Up Your Instagram Page Properly",
            "worksheet": null,
            "live": true
          },
          {
            "num": "8.3",
            "title": "Setting Up Your Meta Ad Account Properly",
            "worksheet": null,
            "live": true
          },
          {
            "num": "8.4",
            "title": "Pixel Setup, Catalog, and Conversion Events",
            "worksheet": null,
            "live": true
          },
          {
            "num": "8.5",
            "title": "Campaign Structure - Awareness, Traffic, and Conversions",
            "worksheet": null,
            "live": false
          },
          {
            "num": "8.6",
            "title": "Ad Creative Formats That Work for Fashion",
            "worksheet": "Creative Brief Template",
            "live": false
          },
          {
            "num": "8.7",
            "title": "Audience Targeting vs Broad Targeting - What Works Now",
            "worksheet": null,
            "live": false
          },
          {
            "num": "8.8",
            "title": "Budget Setting and Bidding Strategy for Beginners",
            "worksheet": null,
            "live": false
          },
          {
            "num": "8.9",
            "title": "Reading Your Ad Metrics - What to Watch, What to Ignore",
            "worksheet": "Metrics Cheat Sheet",
            "live": false
          },
          {
            "num": "8.10",
            "title": "Launch Your First Campaign - Live in Ads Manager",
            "worksheet": null,
            "live": true
          }
        ]
      },
      {
        "id": "M9",
        "title": "Scaling Ads and Creative Systems",
        "outcome": "You have a repeatable creative testing system, a retargeting funnel, know when and how to scale a winning ad, and can produce ad creatives using AI tools.",
        "lessons": [
          {
            "num": "9.1",
            "title": "When and How to Scale - The Decision Framework",
            "worksheet": null,
            "live": false
          },
          {
            "num": "9.2",
            "title": "Building a Retargeting Funnel for Fashion",
            "worksheet": "Funnel Map Template",
            "live": false
          },
          {
            "num": "9.3",
            "title": "Creative Fatigue - How to Spot It and Fix It Fast",
            "worksheet": null,
            "live": false
          },
          {
            "num": "9.4",
            "title": "The Ad Angle System - 5 Angles Every Fashion Brand Needs",
            "worksheet": "Ad Angle Planning Sheet",
            "live": false
          },
          {
            "num": "9.5",
            "title": "AI Creative Tools - ChatGPT Image, Higgsfield, and Gemini",
            "worksheet": null,
            "live": true
          },
          {
            "num": "9.6",
            "title": "21-Day Nurture Ad Plan - From Cold to Conversion",
            "worksheet": "21-Day Nurture Plan",
            "live": false
          }
        ]
      },
      {
        "id": "M10",
        "title": "Analytics, Email Flows and Scaling Beyond Ads",
        "outcome": "You read your business numbers weekly, have automated email flows bringing in repeat sales, and have a clear plan for your next product and first hire.",
        "lessons": [
          {
            "num": "10.1",
            "title": "The 5 Numbers Every Fashion Founder Must Track Weekly",
            "worksheet": "Weekly KPI Dashboard",
            "live": false
          },
          {
            "num": "10.2",
            "title": "Email and WhatsApp Automation - Live in Klaviyo or AiSensy",
            "worksheet": "Email Copy Templates",
            "live": true
          },
          {
            "num": "10.3",
            "title": "Repeat Customers - The Most Underrated Growth Lever",
            "worksheet": null,
            "live": false
          },
          {
            "num": "10.4",
            "title": "Launching Your Second Product the Right Way",
            "worksheet": null,
            "live": false
          },
          {
            "num": "10.5",
            "title": "When and How to Make Your First Hire",
            "worksheet": "Job Description Templates",
            "live": false
          },
          {
            "num": "10.6",
            "title": "What Comes Next - The WePix Done-for-You Pathway",
            "worksheet": null,
            "live": false
          }
        ]
      }
    ]
  }
];

export const COURSE_STATS = {
  phases: CURRICULUM.length,
  modules: CURRICULUM.reduce((n, p) => n + p.modules.length, 0),
  lessons: CURRICULUM.reduce((n, p) => n + p.modules.reduce((m, mod) => m + mod.lessons.length, 0), 0),
  worksheets: CURRICULUM.reduce((n, p) => n + p.modules.reduce((m, mod) => m + mod.lessons.filter((l) => l.worksheet).length, 0), 0),
};
