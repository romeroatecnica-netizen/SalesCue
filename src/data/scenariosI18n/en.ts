import { LocalizedScenario, ScenarioId } from '../../types/salescue';

export const SCENARIOS_EN: Record<ScenarioId, LocalizedScenario> = {
  s01: {
    title: 'Single-Threaded Champion Risk',
    account: 'B2B Logistics Platform · $84k ARR · Ops Manager Sponsor',
    situation:
      'Your Operations Manager champion loves the product and promises internal sign-off by Friday, yet you have never spoken to the VP of Operations or Finance who hold budget authority.',
    cuePrompt: 'What strategic move protects the deal without alienating your champion?',
    hint: 'Enable your champion to look strategic by co-preparing a briefing for economic stakeholders.',
    options: [
      'Email the CFO directly without telling the champion to speed up approval.',
      'Ask the champion to co-host a 20-minute ROI alignment call with Finance before drafting the order form.',
      'Send the final contract immediately so the champion can forward it for signature.',
      'Offer a 15% early-bird discount valid until Friday to force internal urgency.',
    ],
    impact: {
      trust: 'Builds executive credibility while keeping your champion respected as the internal driver.',
      margin: 'Avoids premature discounting used to manufacture artificial urgency.',
      progression: 'Surfaces real budget and procurement blockers early before forecast slip.',
      summary: 'Co-hosting an executive alignment brief multi-threads the account transparently and eliminates blind-spot forecast risk.',
    },
  },
  s02: {
    title: 'Low-Margin Non-ICP Custom Deal',
    account: 'Regional Retail Chain · $32k ARR · Custom ERP Request',
    situation:
      'A prospect outside your core market wants heavy custom ERP integrations plus 24/7 dedicated support at your standard starter-tier price to meet your quarterly target.',
    cuePrompt: 'Which commercial strategy decision best protects long-term business economics?',
    hint: 'Compare customer lifetime gross margin and engineering drag against one-time ARR.',
    options: [
      'Accept the starter price and absorb custom engineering to hit this month’s quota.',
      'Promise custom features verbally now and renegotiate fees at renewal.',
      'Separate standard software licensing from scoped implementation fees, or qualify out if economics fail.',
      'Match their budget by removing SLA protections without documenting the trade-off.',
    ],
    impact: {
      trust: 'Transparent pricing boundaries establish adult-to-adult credibility from day one.',
      margin: 'Prevents negative gross margin and protects engineering capacity for core ICP accounts.',
      progression: 'Forces honest qualification around true willingness to fund bespoke scope.',
      summary: 'Strategic discipline means pricing custom scope transparently or walking away from value-destroying revenue.',
    },
  },
  s03: {
    title: 'Displacing an Entrenched Incumbent',
    account: 'Manufacturing Group · $145k ARR · 4-Year Legacy Vendor',
    situation:
      'The buyer admits their 4-year incumbent is clunky, yet insists "switching isn’t worth the disruption right now" during your competitive evaluation.',
    cuePrompt: 'How do you frame the commercial strategy to beat status-quo inertia?',
    hint: 'Benchmark the measurable cost of staying on the legacy tool over the next 12 months.',
    options: [
      'Quantify the annual Cost of Inaction (manual hours, error rework, delayed reporting) against a phased cutover.',
      'Send a 40-row feature comparison matrix highlighting every UI difference.',
      'Cut your annual price by 30% to underbid the incumbent’s renewal quote.',
      'Warn the buyer that their current vendor is falling behind industry standards.',
    ],
    impact: {
      trust: 'Consultative quantification positions you as a business advisor rather than a loud challenger.',
      margin: 'Keeps the conversation anchored on operational upside instead of price-matching.',
      progression: 'Creates an internal financial mandate to overcome organizational inertia.',
      summary: 'Incumbents rarely lose to feature lists; they lose when the Cost of Inaction clearly exceeds switching effort.',
    },
  },
  s04: {
    title: 'Subsidiary Seeking Isolated Discount',
    account: 'Global Pharma Holding · $210k Parent Account · EU Subsidiary',
    situation:
      'A regional subsidiary asks for a standalone low-volume contract at the parent company’s global enterprise tier rate, bypassing corporate procurement.',
    cuePrompt: 'Which strategic posture protects global account economics?',
    hint: 'Protect rate-card integrity across the parent group while offering a clean path to consolidate.',
    options: [
      'Grant the global enterprise rate for 20 seats to secure a quick regional win.',
      'Refuse to quote the subsidiary until corporate headquarters signs an addendum.',
      'Create an unapproved side-letter discount that expires after six months.',
      'Quote standard regional pricing with a documented credit clause if rolled into the global agreement.',
    ],
    impact: {
      trust: 'Respects parent procurement governance and builds predictable partnership rules.',
      margin: 'Prevents rate-card contamination across future global renewals.',
      progression: 'Gives the subsidiary an immediate path forward while incentivizing enterprise consolidation.',
      summary: 'A documented consolidation credit preserves enterprise pricing integrity without stalling regional adoption.',
    },
  },
  s05: {
    title: 'CFO Hiring & Spend Freeze',
    account: 'FinTech Scale-Up · $190k ARR · Late-Stage Executive Review',
    situation:
      'Two weeks before expected signature, the CFO announces a broad software spend freeze unless projects demonstrate net cash-flow payback inside two quarters.',
    cuePrompt: 'What executive strategy keeps the initiative funded?',
    hint: 'Reframe the deal from net-new software spend to working-capital or vendor consolidation savings.',
    options: [
      'Offer a 6-month free trial to delay billing until next fiscal year.',
      'Co-author a 1-page CFO brief showing tool consolidation savings and 5-month net cash payback.',
      'Ask your champion to push harder with the CEO to override the CFO freeze.',
      'Split the deal into three tiny sub-threshold invoices to bypass CFO approval.',
    ],
    impact: {
      trust: 'Speaking the CFO’s capital-allocation language earns executive sponsorship.',
      margin: 'Preserves full contract value without giving away six months of free service.',
      progression: 'Turns a freeze filter into a fast-track exception backed by hard numbers.',
      summary: 'Spend freezes eliminate "nice-to-have" tools; they accelerate initiatives that self-fund inside the fiscal horizon.',
    },
  },
  s06: {
    title: 'Channel Conflict on Enterprise Bid',
    account: 'Public Sector Utility · $260k Deal · Registered SI Partner',
    situation:
      'A Systems Integrator partner registered this enterprise opportunity three months ago, but the client now contacts your direct team asking for a direct quote to "skip partner markup."',
    cuePrompt: 'What strategic action preserves long-term channel revenue?',
    hint: 'Short-term direct wins that burn partner trust destroy pipeline multipliers.',
    options: [
      'Quote direct immediately to lock in the deal and drop the partner.',
      'Give the client a secret direct discount while telling the partner the deal stalled.',
      'Honor partner registration, align transparently on implementation value, and structure a clean co-sell.',
      'Ask the partner to waive their entire margin to keep the client happy.',
    ],
    impact: {
      trust: 'Demonstrates ironclad channel integrity to both partner ecosystems and enterprise buyers.',
      margin: 'Maintains clear separation between software licensing and SI delivery economics.',
      progression: 'Retains partner delivery expertise required for successful enterprise deployment.',
      summary: 'Protecting registered partners safeguards your repeatable channel pipeline and avoids destructive channel conflict.',
    },
  },
  s07: {
    title: 'Trigger-Led Outbound Opening',
    account: 'E-Commerce Marketplace · Series C Expansion · VP Supply Chain',
    situation:
      'The target company just announced two new European fulfillment hubs. You have one brief cold outreach window with their VP of Supply Chain.',
    cuePrompt: 'Which prospecting opener earns a discovery conversation?',
    hint: 'Tie a specific public business trigger to a concrete operational bottleneck.',
    options: [
      'Link the two new EU hubs to cross-border stockout risk and ask how they currently reconcile regional inventory.',
      'Send a comprehensive 4-paragraph company overview with links to three product brochures.',
      'Ask for 15 minutes "to learn about your supply chain priorities this quarter."',
      'Lead with a limited-time 20% onboarding discount for fast-growing retailers.',
    ],
    impact: {
      trust: 'Relevant business research signals executive preparedness from the first sentence.',
      margin: 'Positions the call around high-value risk mitigation rather than commodity pricing.',
      progression: 'Triggers curiosity and earns a high-intent discovery dialogue.',
      summary: 'Great prospecting connects a verified trigger event to a specific, costly operational question.',
    },
  },
  s08: {
    title: 'Premature Demo Request',
    account: 'SaaS HR Platform · $48k Potential · Inbound Marketing Lead',
    situation:
      'Five minutes into the first discovery call, the buyer says: "We have a tight schedule—can you just share your screen and show us the dashboard?"',
    cuePrompt: 'What tactical response keeps discovery in control without sounding rigid?',
    hint: 'Acknowledge the request, show relevance, and earn 4 minutes to calibrate what to show.',
    options: [
      'Immediately jump into a full 35-minute generic product tour.',
      'Refuse to show the product until they complete a 15-question qualification checklist.',
      'Ask what their maximum budget is before sharing your screen.',
      'Agree to show the live platform in 3 minutes after asking two questions to tailor the exact workflow.',
    ],
    impact: {
      trust: 'Respects the buyer’s time while demonstrating disciplined, consultative focus.',
      margin: 'Prevents generic feature demos that commoditize your platform.',
      progression: 'Uncovers the buyer’s actual workflow pain so the demo lands on target.',
      summary: 'A brief "give-to-get" calibration turns a generic demo request into targeted, high-converting discovery.',
    },
  },
  s09: {
    title: 'Competitor-Seeded RFP Criteria',
    account: 'Insurance Carrier · $110k ARR · Competitive Tender',
    situation:
      'During discovery, you notice a niche requirement in the buyer’s shortlist checklist that mirrors your main competitor’s proprietary phrasing.',
    cuePrompt: 'How do you uncover and re-anchor the true buying criteria?',
    hint: 'Ask about the underlying operational risk behind the requirement rather than attacking the rival.',
    options: [
      'Point out that the competitor clearly wrote that bullet and call it biased.',
      'Ask what operational incident makes that capability critical and explore measurable outcomes.',
      'Promise your roadmap will match that exact checkbox within 60 days.',
      'Ignore the requirement and pivot solely to your own strongest features.',
    ],
    impact: {
      trust: 'Curiosity without defensiveness reveals whether the criterion is real or borrowed.',
      margin: 'Avoids over-promising custom roadmap commitments to win a checkbox.',
      progression: 'Lets you re-frame evaluation criteria around verified business impact.',
      summary: 'Probing the "why" behind wired criteria exposes borrowed checklists and re-opens the competitive field.',
    },
  },
  s10: {
    title: 'Reviving a Ghosted Inbound Lead',
    account: 'HealthTech Clinic Network · $62k ARR · 3 Weeks Silent',
    situation:
      'After an encouraging initial discovery call, the Head of Operations stopped replying to two follow-up emails over three weeks.',
    cuePrompt: 'Which re-engagement tactic gets an honest status reply?',
    hint: 'Deliver one fresh insight tied to their stated goal and make "not now" safe to say.',
    options: [
      'Send a short "Just bumping this to the top of your inbox" message.',
      'Offer a temporary discount valid only until Friday to create pressure.',
      'Share a relevant benchmark on their stated clinic intake bottleneck and ask if priorities shifted.',
      'Escalate immediately to their CEO explaining the team went unresponsive.',
    ],
    impact: {
      trust: 'Zero-pressure relevance preserves dignity and invites candid replies.',
      margin: 'Avoids bribing silent prospects with unprompted price cuts.',
      progression: 'Clarifies whether the deal is active, delayed, or dead so your pipeline stays honest.',
      summary: 'Peer-level value plus permission to close the loop outperforms passive "checking in" follow-ups.',
    },
  },
  s11: {
    title: 'Cross-Departmental Political Friction',
    account: 'Enterprise Telecom · $320k ARR · IT vs. Commercial Ops',
    situation:
      'Commercial Ops wants rapid self-serve analytics deployment, while IT Security prefers a slow internal data-warehouse build and quietly resists your project.',
    cuePrompt: 'How do you diagnose and resolve internal misalignment during discovery?',
    hint: 'Surface each stakeholder’s risk metric privately before uniting them around shared success criteria.',
    options: [
      'Conduct targeted discovery with IT on governance risk, then align both teams on a joint success charter.',
      'Side aggressively with Commercial Ops and ask them to overrule IT.',
      'Send a purely technical architecture PDF to IT without understanding their KPIs.',
      'Cut scope drastically so IT does not need to be involved.',
    ],
    impact: {
      trust: 'Listening to IT’s governance pressures turns a blocker into a co-architect.',
      margin: 'Prevents costly mid-deployment stalls and preserves full enterprise scope.',
      progression: 'Establishes unified internal criteria required for board sign-off.',
      summary: 'Complex deals fail in the gaps between departments; proactive alignment neutralizes silent vetoes.',
    },
  },
  s12: {
    title: 'Earning Economic Buyer Access',
    account: 'Global Freight Operator · $240k ARR · Director of Logistics',
    situation:
      'Your Director-level contact handles all calls and resists introducing the Chief Commercial Officer, saying: "I’ll present your deck internally once pricing is final."',
    cuePrompt: 'What executive discovery tactic earns direct Economic Buyer access?',
    hint: 'Position the executive meeting as co-validating strategic assumptions, not auditing your champion.',
    options: [
      'Demand a meeting with the CCO as a mandatory condition for providing pricing.',
      'Go around the Director via LinkedIn to pitch the CCO directly.',
      'Send a generic PDF pricing sheet and hope the Director pitches it accurately.',
      'Offer a joint 15-minute executive hypothesis session where the Director leads the strategic narrative.',
    ],
    impact: {
      trust: 'Makes your champion look prepared and elevates their visibility with the CCO.',
      margin: 'Ensures value assumptions are validated before commercial terms are anchored.',
      progression: 'Secures executive sponsorship while maintaining champion loyalty.',
      summary: 'Champions open executive doors when the meeting amplifies their internal credibility rather than bypassing them.',
    },
  },
  s13: {
    title: '20% Higher Price Objection',
    account: 'Mid-Market SaaS · $54k ARR · Head of Revenue Ops',
    situation:
      'The buyer likes your solution best, but says: "Your annual quote is 20% higher than Competitor B, and our team needs a reason not to pick the cheaper option."',
    cuePrompt: 'How do you respond while protecting price and margin?',
    hint: 'Isolate what the 20% gap actually buys in risk reduction, onboarding speed, or revenue impact.',
    options: [
      'Immediately split the difference and offer a 10% discount to match closer.',
      'Dismiss Competitor B as an inferior low-budget tool.',
      'Acknowledge the gap, isolate what matters most in total cost of ownership, and quantify the net ROI delta.',
      'Add free consulting hours indefinitely until the gap feels smaller.',
    ],
    impact: {
      trust: 'Calm financial reasoning arms your buyer with a defensible business rationale.',
      margin: 'Defends list pricing and prevents reflexive margin leakage.',
      progression: 'Shifts the buying committee from sticker price to risk-adjusted return.',
      summary: 'Never defend price with adjectives—defend it by quantifying what the cheaper option costs in execution risk.',
    },
  },
  s14: {
    title: 'The "Just Send a Proposal" Brush-Off',
    account: 'Industrial Distributor · $68k ARR · Procurement Lead',
    situation:
      'At the end of a brief call, the prospect says: "Everything sounds great—just email me a formal proposal and we will review it next week."',
    cuePrompt: 'Which response prevents your proposal from entering a black hole?',
    hint: 'Tie proposal delivery to a confirmed 15-minute review slot and clear decision criteria.',
    options: [
      'Say "Sure, sending it tonight!" and follow up by email next week.',
      'Confirm the two evaluation metrics that matter most and schedule a 15-minute review call before sending.',
      'Send a short ballpark range by text instead of a real proposal.',
      'Refuse to send any written document unless the decision-maker signs an NDA first.',
    ],
    impact: {
      trust: 'Shows professionalism and prevents misrepresenting scope in a blind quote.',
      margin: 'Avoids sending uncontextualized numbers that invite pure price shopping.',
      progression: 'Keeps a dated next step on the calendar instead of passive waiting.',
      summary: 'A proposal without a scheduled review call and agreed criteria is rarely read as intended.',
    },
  },
  s15: {
    title: 'The "We Built It In-House" Objection',
    account: 'FinServ Brokerage · $135k ARR · VP Engineering',
    situation:
      'The VP of Engineering pushes back: "Our internal team already built scripts that cover 70% of this workflow—why pay for an external platform?"',
    cuePrompt: 'How do you handle the build-vs-buy objection constructively?',
    hint: 'Validate their engineering work while spotlighting ongoing maintenance drag and opportunity cost.',
    options: [
      'Credit their internal build, then quantify ongoing maintenance hours and roadmap opportunity cost for the remaining 30%.',
      'Point out the architectural flaws and technical debt in homegrown internal tools.',
      'Slash license pricing by 40% to beat perceived internal server costs.',
      'Agree that homegrown scripts are fine and ask them to call back if they break.',
    ],
    impact: {
      trust: 'Respecting engineering pride prevents defensive pushback.',
      margin: 'Reframes price against senior engineering hours tied up in non-core maintenance.',
      progression: 'Opens a practical total-cost evaluation comparing internal upkeep vs. core focus.',
      summary: 'Internal builds look free on license lines but expensive on senior engineering bandwidth.',
    },
  },
  s16: {
    title: 'Migration & Switching Risk Concern',
    account: 'Multi-Site Healthcare · $115k ARR · Director of Operations',
    situation:
      'The buyer agrees your platform fits better, yet hesitates: "Our team is stretched thin this quarter—migration risk could disrupt daily operations."',
    cuePrompt: 'What tactic neutralizes implementation anxiety without discounting?',
    hint: 'De-risk the transition operationally through phased cutover and clear milestones.',
    options: [
      'Offer a steep 25% discount to compensate for their internal workload.',
      'Assure them migration is "effortless and takes one afternoon" without details.',
      'Suggest pausing the entire deal until next year when things calm down.',
      'Propose a phased, zero-downtime pilot on one site with dedicated onboarding milestones and clear exit criteria.',
    ],
    impact: {
      trust: 'Concrete operational de-risking shows accountability beyond signature.',
      margin: 'Solves an execution objection with implementation structure rather than price cuts.',
      progression: 'Shrinks perceived risk so the team can start safely this quarter.',
      summary: 'Operational objections require operational proof—phased milestones beat empty reassurance or discounts.',
    },
  },
  s17: {
    title: 'Procurement Mandates Lowest-Bid TCO',
    account: 'European Automotive Tier-1 · $290k ARR · Strategic Sourcing',
    situation:
      'Procurement enters late and states: "Policy requires three competitive quotes, and the contract goes to the lowest total cost of ownership."',
    cuePrompt: 'How do you engage Procurement without turning into a commodity race?',
    hint: 'Expand the definition of TCO inside their scorecard to include measurable operational outcomes.',
    options: [
      'Drop your rate below the lowest bidder and hope to recover margin via add-ons later.',
      'Provide a transparent TCO model capturing implementation speed, error avoidance, and SLA penalties alongside license fees.',
      'Refuse to participate in competitive procurement processes.',
      'Bypass Procurement entirely and tell the VP to sign without a PO.',
    ],
    impact: {
      trust: 'Speaking Procurement’s TCO framework earns credibility with Sourcing.',
      margin: 'Protects unit economics by shifting comparison from unit price to total value.',
      progression: 'Enables Procurement to justify selecting the higher-value partner cleanly.',
      summary: 'You win Procurement not by fighting their TCO rule, but by helping define what goes into the TCO equation.',
    },
  },
  s18: {
    title: 'Late-Quarter Security & Legal Bottleneck',
    account: 'Regulated Energy Corp · $225k ARR · CISO & Legal Review',
    situation:
      'Your business champion wants to go live next month, but warns: "InfoSec and Legal typically take 8 weeks to review external SaaS vendors."',
    cuePrompt: 'Which executive tactic compresses compliance cycle time?',
    hint: 'Start security and DPA validation in parallel with commercial scoping using ready artifacts.',
    options: [
      'Wait until pricing is 100% signed off before engaging InfoSec or Legal.',
      'Tell the champion to pressure Legal to waive standard security review.',
      'Share your SOC 2/ISO trust packet and standard DPA immediately to run compliance in parallel with final scoping.',
      'Offer a big end-of-month discount if Legal signs within 5 business days.',
    ],
    impact: {
      trust: 'Preparedness with compliance artifacts gives Legal and InfoSec immediate confidence.',
      margin: 'Avoids desperate quarter-end discounting caused by preventable timeline slip.',
      progression: 'Eliminates sequential bottlenecks by running commercial and legal tracks together.',
      summary: 'Parallelizing InfoSec and Legal early prevents predictable 8-week stallouts at the finish line.',
    },
  },
  s19: {
    title: 'Structured Give-Get Concession',
    account: 'Media Agency Network · $78k ARR · Final Commercial Call',
    situation:
      'Minutes before signature, the buyer asks: "Can you knock 12% off the first-year fee so we can fit this inside this quarter’s budget?"',
    cuePrompt: 'Which closing tactic protects margin and establishes reciprocity?',
    hint: 'Never give a unilateral concession—trade a bounded commercial adjustment for real commitment.',
    options: [
      'Exchange a modest 6% adjustment for a 24-month commitment and annual upfront payment.',
      'Approve the 12% discount immediately to lock in the deal today.',
      'Say "No discounts under any circumstances" and end the call.',
      'Reduce the fee by 12% while quietly dropping customer support response SLAs.',
    ],
    impact: {
      trust: 'Fair reciprocity signals disciplined partnership rather than arbitrary pricing.',
      margin: 'Improves cash flow and multi-year LTV while cutting requested discount in half.',
      progression: 'Moves smoothly to execution with clear, mutually beneficial terms.',
      summary: 'Every concession should buy measurable value back—term length, upfront cash, or expansion commitment.',
    },
  },
  s20: {
    title: 'Turning Verbal "Yes" into Mutual Action Plan',
    account: 'Retail Technology Brand · $92k ARR · VP Digital',
    situation:
      'The VP says enthusiastically: "We’ve chosen you! Send everything over and we’ll target going live sometime next month."',
    cuePrompt: 'What closing discipline prevents post-verbal-yes slippage?',
    hint: 'Work backward from their go-live target with named owners and specific dates.',
    options: [
      'Celebrate the win, email the contract, and check back in two weeks.',
      'Offer a signing bonus if they return the PDF within 24 hours.',
      'Tell them your onboarding team is completely booked unless they sign tonight.',
      'Co-build a dated Mutual Action Plan working backward from next month’s launch across Legal, IT, and Finance.',
    ],
    impact: {
      trust: 'Shows operational rigor focused on achieving the customer’s launch outcome.',
      margin: 'Eliminates artificial urgency tactics that cheapen enterprise agreements.',
      progression: 'Exposes hidden sign-off steps immediately while momentum is highest.',
      summary: 'A verbal "yes" is a milestone, not a signature—a dated Mutual Action Plan secures the actual launch.',
    },
  },
  s21: {
    title: 'End-of-Quarter 25% Haircut Demand',
    account: 'Logistics Enterprise · $180k ARR · Procurement Negotiation',
    situation:
      'On the 28th of the quarter, Procurement emails: "Our VP will sign tomorrow only if you cut the annual fee by 25%. Take it or we push to next quarter."',
    cuePrompt: 'How do you defend ACV under artificial deadline pressure?',
    hint: 'Anchor on unit rate integrity and adjust scope or ramp schedule if budget is truly capped.',
    options: [
      'Accept the 25% cut immediately so the deal lands before midnight on the 30th.',
      'Hold unit rates firm and offer a phased seat ramp or trimmed initial scope to fit their current cash cap.',
      'Reply angrily calling the ultimatum bad-faith negotiation.',
      'Cut 25% off year one and silently double year-two renewal uplift.',
    ],
    impact: {
      trust: 'Calm firmness proves your pricing is real and prevents future renegotiation games.',
      margin: 'Preserves per-unit valuation and protects long-term account expansion.',
      progression: 'Gives a genuinely budget-constrained buyer a viable path to sign without margin collapse.',
      summary: 'When budget is capped, flex scope or timing—never destroy your underlying unit rate.',
    },
  },
  s22: {
    title: 'Last-Minute Scope Creep in Redlines',
    account: 'Enterprise SaaS · $150k ARR · Contract Redline Stage',
    situation:
      'During final legal redlines, the buyer inserts two custom analytics modules and extra onboarding workshops into the Statement of Work at zero additional cost.',
    cuePrompt: 'How do you protect scope and margin without stalling signature?',
    hint: 'Keep the core agreement moving on schedule and isolate extras into a clearly priced Phase 2.',
    options: [
      'Sign the redlines as-is so the quarter-end forecast doesn’t slip.',
      'Send the entire agreement back to square one and pause legal review.',
      'Confirm core Go-Live deliverables at the agreed fee and isolate the new modules into an optional Phase 2 addendum.',
      'Leave the wording vague so you can argue about scope later after signature.',
    ],
    impact: {
      trust: 'Clarity before signature prevents bitter post-sale disputes with Delivery.',
      margin: 'Stops silent margin erosion from unpriced professional services.',
      progression: 'Keeps core signature on track while creating a structured expansion path.',
      summary: 'Isolating late scope into Phase 2 keeps signature velocity intact and preserves full deal economics.',
    },
  },
  s23: {
    title: 'Eleventh-Hour Executive Sponsor Change',
    account: 'Financial Group · $310k ARR · New COO Appointed',
    situation:
      'Just as contracts enter final approval, a newly hired COO pauses all pending vendor deals for 30 days to review strategic alignment.',
    cuePrompt: 'What executive closing move wins over the new sponsor rapidly?',
    hint: 'Deliver a tight executive briefing tying validated discovery metrics directly to the new COO’s mandate.',
    options: [
      'Partner with your champion to deliver a 1-page impact memo linking validated KPIs to the new COO’s top 90-day priority.',
      'Remind Procurement that pricing expires Friday regardless of the new COO.',
      'Cut pricing by 20% to look like an easy quick win for the new executive.',
      'Wait passively for 30 days until the new COO finishes their internal audit.',
    ],
    impact: {
      trust: 'Respects the new leader’s mandate while empowering your champion with crisp evidence.',
      margin: 'Defends existing commercial terms by reinforcing strategic value.',
      progression: 'Turns a generic 30-day pause into a high-priority executive validation.',
      summary: 'New executives cancel unexplained legacy projects—they greenlight initiatives framed around their 90-day goals.',
    },
  },
  s24: {
    title: 'Structuring an Enterprise Ramp with Price Protection',
    account: 'Global Consumer Brand · $420k Full-Scale Potential · 3-Year Term',
    situation:
      'The buyer wants enterprise volume pricing from day one, even though they will only deploy 25% of seats in Year 1 and scale to 100% by Year 2.',
    cuePrompt: 'Which commercial structure aligns buyer adoption with protected multi-year economics?',
    hint: 'Tie enterprise volume discounts to contractual step-up milestones rather than giving Year 3 rates on Year 1 volume.',
    options: [
      'Grant the 100%-volume unit price unconditionally in Year 1 with zero expansion commitment.',
      'Refuse any phased rollout and insist on full 100% seat billing from day one.',
      'Accept Year 1 at low volume with an informal handshake promise to expand next year.',
      'Structure a contractual 3-year ramp schedule with milestone-gated expansion seats and locked volume-tier rates.',
    ],
    impact: {
      trust: 'Aligns billing fairness with realistic enterprise rollout pacing.',
      margin: 'Locks guaranteed multi-year ARR growth in exchange for enterprise tier pricing.',
      progression: 'Removes Year 1 over-buying friction while securing executive commitment.',
      summary: 'Contractual ramps trade genuine volume visibility for predictable unit-rate protection across all years.',
    },
  },
};
