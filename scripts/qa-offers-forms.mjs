import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';

const advisoryHtml = fs.readFileSync(new URL('../private-advisory/index.html', import.meta.url), 'utf8');
const advisoryModuleUrl = new URL('../assets/js/advisory-constraint-map.js', import.meta.url);
const advisorySource = fs.existsSync(advisoryModuleUrl) ? fs.readFileSync(advisoryModuleUrl, 'utf8') : '';
const fractionalHtml = fs.readFileSync(new URL('../fractional-executive/index.html', import.meta.url), 'utf8');
const fractionalModuleUrl = new URL('../assets/js/fractional-mandate-map.js', import.meta.url);
const fractionalSource = fs.existsSync(fractionalModuleUrl) ? fs.readFileSync(fractionalModuleUrl, 'utf8') : '';
const emergencyHtml = fs.readFileSync(new URL('../emergency-room/index.html', import.meta.url), 'utf8');
const emergencyModuleUrl = new URL('../assets/js/emergency-triage.js', import.meta.url);
const emergencySource = fs.existsSync(emergencyModuleUrl) ? fs.readFileSync(emergencyModuleUrl, 'utf8') : '';
const shoulderHtml = fs.readFileSync(new URL('../shoulder-to-shoulder/index.html', import.meta.url), 'utf8');
const shoulderModuleUrl = new URL('../assets/js/shoulder-interest.js', import.meta.url);
const shoulderSource = fs.existsSync(shoulderModuleUrl) ? fs.readFileSync(shoulderModuleUrl, 'utf8') : '';
const instrumentCss = fs.readFileSync(new URL('../assets/css/instruments.css', import.meta.url), 'utf8');
const dockSource = fs.readFileSync(new URL('../assets/js/conversion-dock.js', import.meta.url), 'utf8');
const routeContextSource = fs.readFileSync(new URL('../assets/js/route-context.js', import.meta.url), 'utf8');
const globalShellQaSource = fs.readFileSync(new URL('../scripts/qa-global-shell.mjs', import.meta.url), 'utf8');
const conversionDockQaSource = fs.readFileSync(new URL('../scripts/qa-conversion-dock.mjs', import.meta.url), 'utf8');
const routeGateSource = fs.readFileSync(new URL('../scripts/qa-routes.sh', import.meta.url), 'utf8');
const privateApplicationHtml = fs.readFileSync(new URL('../private-advisory-application/index.html', import.meta.url), 'utf8');
const fractionalInquiryHtml = fs.readFileSync(new URL('../fractional-executive-inquiry/index.html', import.meta.url), 'utf8');
const speakingInquiryHtml = fs.readFileSync(new URL('../speaking-inquiry/index.html', import.meta.url), 'utf8');
const formStepperSource = fs.readFileSync(new URL('../assets/js/form-stepper.js', import.meta.url), 'utf8');
const formsCssUrl = new URL('../assets/css/forms.css', import.meta.url);
const formsCss = fs.existsSync(formsCssUrl) ? fs.readFileSync(formsCssUrl, 'utf8') : '';

const formModes = {
  private: {
    name: 'private-advisory-application',
    route: '/private-advisory-application/',
    mode: 'advisory-application',
    submitLabel: 'Submit application',
    progressLabel: 'Application progress',
    successHeading: 'Application received.',
    successBody: 'Nick’s team reads every application personally. You hear back either way, whether the answer is a conversation, a better-fitting path, or an honest no.',
    successHref: '/private-advisory/',
    successLink: 'Back to Private 1:1 Advisory',
    steps: [
      ['you-business', 'You and the business'],
      ['current-state', 'Current state'],
      ['primary-constraint', 'The primary constraint'],
      ['readiness', 'Readiness'],
      ['review-submit', 'Review and submit']
    ]
  },
  fractional: {
    name: 'fractional-executive-inquiry',
    route: '/fractional-executive-inquiry/',
    mode: 'fractional-inquiry',
    submitLabel: 'Submit inquiry',
    progressLabel: 'Inquiry progress',
    successHeading: 'Inquiry received.',
    successBody: 'Nick’s team reviews every inquiry personally. You hear back either way. If the fit is real, the next step is a direct executive conversation about scope and shape.',
    successHref: '/fractional-executive/',
    successLink: 'Back to Fractional Executive',
    steps: [
      ['company-sponsor', 'Company and executive sponsor'],
      ['outcome-obstacle', 'The outcome and the obstacle'],
      ['scope-authority-timing', 'Scope, authority, and timing'],
      ['review-submit', 'Review and submit']
    ]
  },
  speaking: {
    name: 'speaking-inquiry',
    route: '/speaking-inquiry/',
    mode: 'speaking-compat',
    submitLabel: 'Submit speaking inquiry',
    steps: [
      ['', 'Organizer and event'],
      ['', 'Audience, format, and outcome'],
      ['', 'Budget, production, and travel'],
      ['', 'Review your answers']
    ]
  }
};

const privateManifest = [
  [0, 'input', 'paa-name', 'name', 'text', true, 'name', null, null, null, 'Full name (required)'],
  [0, 'input', 'paa-email', 'email', 'email', true, 'email', null, null, null, 'Email (required)'],
  [0, 'input', 'paa-phone', 'phone', 'tel', false, 'tel', null, null, null, 'Mobile number (optional)'],
  [0, 'input', 'paa-business', 'business', 'text', true, 'organization', null, null, null, 'Business name (required)'],
  [0, 'input', 'paa-website', 'website', 'url', false, 'url', null, null, null, 'Website (optional)'],
  [0, 'input', 'paa-location', 'location', 'text', false, null, null, null, null, 'Location (optional)'],
  [0, 'textarea', 'paa-what_you_sell', 'what_you_sell', 'textarea', true, null, 4, null, null, 'What does the company sell, and to whom? (required)'],
  [0, 'select', 'paa-revenue', 'revenue', 'select-one', false, null, null, null, null, 'Approximate revenue, last 12 months (optional)', [['', 'Select…'], ['Below $250,000', 'Below $250,000'], ['$250,000–$999,999', '$250,000–$999,999'], ['$1M–$2.49M', '$1M–$2.49M'], ['$2.5M–$4.99M', '$2.5M–$4.99M'], ['$5M–$9.99M', '$5M–$9.99M'], ['$10M+', '$10M+']]],
  [0, 'input', 'paa-team_size', 'team_size', 'text', false, null, null, null, null, 'Team size (optional)'],
  [0, 'input', 'paa-years', 'years', 'text', false, null, null, null, null, 'Years in operation (optional)'],
  [1, 'textarea', 'paa-working_well', 'working_well', 'textarea', false, null, 5, null, null, 'What is working well right now? (optional)'],
  [1, 'textarea', 'paa-should_be_better', 'should_be_better', 'textarea', false, null, 5, null, null, 'What should be working better than it is? (optional)'],
  [1, 'textarea', 'paa-depends_on_you', 'depends_on_you', 'textarea', false, null, 5, null, null, 'What still depends too heavily on you? (optional)'],
  [2, 'textarea', 'paa-top_problems', 'top_problems', 'textarea', true, null, 5, null, null, 'The three most important problems or opportunities in the business (required)'],
  [2, 'textarea', 'paa-core_constraint', 'core_constraint', 'textarea', false, null, 5, null, null, 'Which one do you believe is affecting everything else? (optional)'],
  [2, 'textarea', 'paa-already_tried', 'already_tried', 'textarea', false, null, 5, null, null, 'What have you already tried? (optional)'],
  [2, 'textarea', 'paa-12mo_result', '12mo_result', 'textarea', false, null, 5, null, null, 'What result do you want in the next 12 months? (optional)'],
  [2, 'textarea', 'paa-personal_meaning', 'personal_meaning', 'textarea', false, null, 5, null, null, 'What would that make possible personally? (optional)'],
  [2, 'textarea', 'paa-delayed_decision', 'delayed_decision', 'textarea', false, null, 5, null, null, 'What decision have you delayed? (optional)'],
  [3, 'input', 'paa-other_decision_makers', 'other_decision_makers', 'text', false, null, null, null, null, 'Who else is involved in major business decisions? (optional)'],
  [3, 'input', 'paa-share_financials-0', 'share_financials', 'radio', false, null, null, null, null, 'Are you willing to share the financial and operational information required to make good decisions? (optional)', [['yes', 'Yes']]],
  [3, 'input', 'paa-share_financials-1', 'share_financials', 'radio', false, null, null, null, null, 'Are you willing to share the financial and operational information required to make good decisions? (optional)', [['boundaries', 'I need to understand the boundaries first']]],
  [3, 'input', 'paa-share_financials-2', 'share_financials', 'radio', false, null, null, null, null, 'Are you willing to share the financial and operational information required to make good decisions? (optional)', [['no', 'No']]],
  [3, 'select', 'paa-pace', 'pace', 'select-one', false, null, null, null, null, 'How quickly do you act once a decision becomes clear? (optional)', [['', 'Select…'], ['Immediately', 'Immediately'], ['Within a few days', 'Within a few days'], ['I usually need accountability', 'I usually need accountability'], ['I often delay even when I know what to do', 'I often delay even when I know what to do']]],
  [3, 'input', 'paa-openness', 'openness', 'range', false, null, null, 1, 10, 'How open are you to changing your own role, behavior, or priorities if they are affecting the company? (1–10) (optional)', null, '7'],
  [3, 'input', 'paa-support-0', 'support_strategy', 'checkbox', false, null, null, null, null, 'What kind of support are you looking for? (optional)', [['yes', 'Strategic advice']]],
  [3, 'input', 'paa-support-1', 'support_revenue', 'checkbox', false, null, null, null, null, 'What kind of support are you looking for? (optional)', [['yes', 'Revenue & profit growth']]],
  [3, 'input', 'paa-support-2', 'support_marketing', 'checkbox', false, null, null, null, null, 'What kind of support are you looking for? (optional)', [['yes', 'Marketing & sales']]],
  [3, 'input', 'paa-support-3', 'support_team', 'checkbox', false, null, null, null, null, 'What kind of support are you looking for? (optional)', [['yes', 'Team & leadership']]],
  [3, 'input', 'paa-support-4', 'support_systems', 'checkbox', false, null, null, null, null, 'What kind of support are you looking for? (optional)', [['yes', 'Systems & owner dependence']]],
  [3, 'input', 'paa-support-5', 'support_ai', 'checkbox', false, null, null, null, null, 'What kind of support are you looking for? (optional)', [['yes', 'AI & operational leverage']]],
  [3, 'textarea', 'paa-prior_experience', 'prior_experience', 'textarea', false, null, 5, null, null, 'Have you worked with a coach, advisor, consultant, or agency before? What worked, what disappointed you? (optional)'],
  [3, 'input', 'paa-ready_to_invest-0', 'ready_to_invest', 'radio', false, null, null, null, null, 'Are you prepared to invest in an ongoing advisory relationship if the fit and value are clear? (optional)', [['yes', 'Yes']]],
  [3, 'input', 'paa-ready_to_invest-1', 'ready_to_invest', 'radio', false, null, null, null, null, 'Are you prepared to invest in an ongoing advisory relationship if the fit and value are clear? (optional)', [['details', 'Possibly, I need details']]],
  [3, 'input', 'paa-ready_to_invest-2', 'ready_to_invest', 'radio', false, null, null, null, null, 'Are you prepared to invest in an ongoing advisory relationship if the fit and value are clear? (optional)', [['no', 'No']]],
  [3, 'textarea', 'paa-why_nick', 'why_nick', 'textarea', false, null, 5, null, null, 'Why do you believe Nick is the right advisor for this season? (optional)'],
  [3, 'input', 'paa-how_heard', 'how_heard', 'text', false, null, null, null, null, 'How did you hear about Nick? (optional)'],
  [3, 'textarea', 'paa-anything_else', 'anything_else', 'textarea', false, null, 5, null, null, 'Anything else Nick should know? (optional)']
];

const fractionalManifest = [
  [0, 'input', 'fei-name', 'name', 'text', true, 'name', null, null, null, 'Name (required)'],
  [0, 'input', 'fei-title', 'title', 'text', false, null, null, null, null, 'Title (optional)'],
  [0, 'input', 'fei-company', 'company', 'text', true, 'organization', null, null, null, 'Company (required)'],
  [0, 'input', 'fei-email', 'email', 'email', true, 'email', null, null, null, 'Email (required)'],
  [0, 'input', 'fei-phone', 'phone', 'tel', false, 'tel', null, null, null, 'Phone (optional)'],
  [0, 'input', 'fei-website', 'website', 'url', false, 'url', null, null, null, 'Website (optional)'],
  [0, 'input', 'fei-location', 'location', 'text', false, null, null, null, null, 'Company location (optional)'],
  [0, 'select', 'fei-revenue', 'revenue', 'select-one', false, null, null, null, null, 'Approximate annual revenue (optional)', [['', 'Select…'], ['Under $1M', 'Under $1M'], ['$1M–$3M', '$1M–$3M'], ['$3M–$10M', '$3M–$10M'], ['$10M–$25M', '$10M–$25M'], ['$25M+', '$25M+']]],
  [0, 'input', 'fei-employees', 'employees', 'text', false, null, null, null, null, 'Approximate number of employees (optional)'],
  [0, 'select', 'fei-ownership', 'ownership', 'select-one', false, null, null, null, null, 'Ownership structure (optional)', [['', 'Select…'], ['Privately held', 'Privately held'], ['Owner-led', 'Owner-led'], ['Private-equity backed', 'Private-equity backed'], ['Family-owned', 'Family-owned'], ['Public company', 'Public company'], ['Other', 'Other']]],
  [0, 'input', 'fei-sponsor', 'sponsor', 'text', false, null, null, null, null, 'Who is the executive sponsor? (optional)'],
  [1, 'textarea', 'fei-outcome_needed', 'outcome_needed', 'textarea', true, null, 5, null, null, 'What outcome does the company need? (required)'],
  [1, 'textarea', 'fei-why_not_now', 'why_not_now', 'textarea', false, null, 5, null, null, 'Why is that outcome not happening now? (optional)'],
  [1, 'input', 'fei-functions-0', 'fn_revenue', 'checkbox', false, null, null, null, null, 'Which functions are involved? (optional)', [['yes', 'Revenue']]],
  [1, 'input', 'fei-functions-1', 'fn_marketing', 'checkbox', false, null, null, null, null, 'Which functions are involved? (optional)', [['yes', 'Marketing']]],
  [1, 'input', 'fei-functions-2', 'fn_sales', 'checkbox', false, null, null, null, null, 'Which functions are involved? (optional)', [['yes', 'Sales']]],
  [1, 'input', 'fei-functions-3', 'fn_ai', 'checkbox', false, null, null, null, null, 'Which functions are involved? (optional)', [['yes', 'AI / technology']]],
  [1, 'input', 'fei-functions-4', 'fn_ops', 'checkbox', false, null, null, null, null, 'Which functions are involved? (optional)', [['yes', 'Operations']]],
  [1, 'input', 'fei-functions-5', 'fn_leadership', 'checkbox', false, null, null, null, null, 'Which functions are involved? (optional)', [['yes', 'Leadership']]],
  [1, 'select', 'fei-role_type', 'role_type', 'select-one', false, null, null, null, null, 'What kind of role are you considering? (optional)', [['', 'Select…'], ['Fractional CMO', 'Fractional CMO'], ['Fractional revenue executive', 'Fractional revenue executive'], ['AI implementation lead', 'AI implementation lead'], ['Strategic initiative owner', 'Strategic initiative owner'], ['Executive bridge during a search', 'Executive bridge during a search'], ['Unsure', 'Unsure']]],
  [2, 'textarea', 'fei-authority', 'authority', 'textarea', false, null, 3, null, null, 'What authority would the role hold? (optional)'],
  [2, 'textarea', 'fei-internal_resources', 'internal_resources', 'textarea', false, null, 3, null, null, 'What internal team and resources are available? (optional)'],
  [2, 'input', 'fei-start_date', 'start_date', 'date', false, null, null, null, null, 'Desired start date (optional)'],
  [2, 'input', 'fei-length', 'length', 'text', false, null, null, null, null, 'Expected engagement length (optional)'],
  [2, 'input', 'fei-budget', 'budget', 'text', false, null, null, null, null, 'Budget range (optional)'],
  [2, 'textarea', 'fei-success_definition', 'success_definition', 'textarea', false, null, 3, null, null, 'What would success look like in measurable terms? (optional)'],
  [2, 'textarea', 'fei-cost_of_delay', 'cost_of_delay', 'textarea', false, null, 3, null, null, 'What happens if the initiative remains unresolved? (optional)'],
  [2, 'input', 'fei-how_heard', 'how_heard', 'text', false, null, null, null, null, 'How did you hear about Nick? (optional)'],
  [2, 'textarea', 'fei-additional_context', 'additional_context', 'textarea', false, null, 3, null, null, 'Additional context (optional)']
];

const speakingManifest = [
  [0, 'input', 'spk-name', 'name', 'text', true, 'name', null, null, null, 'Name (required)'],
  [0, 'input', 'spk-organization', 'organization', 'text', true, 'organization', null, null, null, 'Organization (required)'],
  [0, 'input', 'spk-role', 'role', 'text', false, null, null, null, null, 'Role (optional)'],
  [0, 'input', 'spk-email', 'email', 'email', true, 'email', null, null, null, 'Email (required)'],
  [0, 'input', 'spk-phone', 'phone', 'tel', false, 'tel', null, null, null, 'Phone (optional)'],
  [0, 'input', 'spk-event_name', 'event_name', 'text', false, null, null, null, null, 'Event name (optional)'],
  [0, 'input', 'spk-event_date', 'event_date', 'date', false, null, null, null, null, 'Event date (optional)'],
  [0, 'input', 'spk-event_location', 'event_location', 'text', false, null, null, null, null, 'Location / virtual (optional)'],
  [1, 'input', 'spk-audience_size', 'audience_size', 'text', false, null, null, null, null, 'Estimated audience size (optional)'],
  [1, 'textarea', 'spk-audience_description', 'audience_description', 'textarea', false, null, 3, null, null, 'Describe the audience (optional)'],
  [1, 'select', 'spk-talk', 'talk', 'select-one', false, null, null, null, null, 'Talk of interest (optional)', [['', 'No specific talk selected'], ['clarity-is-contagious', 'Clarity Is Contagious'], ['when-everything-runs-through-you', 'When Everything Runs Through You'], ['human-judgment-in-the-age-of-ai', 'Human Judgment in the Age of AI'], ['the-business-should-give-something-back', 'The Business Should Give Something Back']]],
  [1, 'select', 'spk-format', 'format', 'select-one', false, null, null, null, null, 'Desired format (optional)', [['', 'Select…'], ['keynote', 'Keynote'], ['workshop', 'Workshop'], ['executive-session', 'Executive session'], ['fireside-conversation', 'Fireside conversation'], ['panel', 'Panel'], ['event-host-emcee', 'Event host / emcee'], ['live-podcast-recording', 'Live podcast recording'], ['other', 'Other']]],
  [1, 'input', 'spk-topic', 'topic', 'text', false, null, null, null, null, 'Topic of interest (optional)'],
  [1, 'textarea', 'spk-desired_outcome', 'desired_outcome', 'textarea', false, null, 3, null, null, 'What should the audience think, feel, or do afterward? (optional)'],
  [1, 'input', 'spk-length', 'length', 'text', false, null, null, null, null, 'Desired length (optional)'],
  [2, 'input', 'spk-budget', 'budget', 'text', false, null, null, null, null, 'Budget range (optional)'],
  [2, 'textarea', 'spk-travel_production', 'travel_production', 'textarea', false, null, 3, null, null, 'Travel and production details (optional)'],
  [2, 'input', 'spk-links', 'links', 'url', false, 'url', null, null, null, 'Links to the event or prior programs (optional)'],
  [2, 'input', 'spk-how_heard', 'how_heard', 'text', false, null, null, null, null, 'How did you hear about Nick? (optional)'],
  [2, 'textarea', 'spk-additional_context', 'additional_context', 'textarea', false, null, 3, null, null, 'Additional context (optional)']
];

const approvedPressures = [
  {
    id: 'revenue',
    number: '01',
    name: 'Revenue',
    description: 'Strategy, new and recurring revenue, sales process, pipeline, conversion, partnerships.',
    adjacent: ['profit', 'marketing']
  },
  {
    id: 'profit',
    number: '02',
    name: 'Profit',
    description: 'Pricing, offer economics, margin, cost structure, capacity, resource allocation.',
    adjacent: ['revenue', 'operations']
  },
  {
    id: 'marketing',
    number: '03',
    name: 'Marketing',
    description: 'Positioning, messaging, demand generation, paid media, marketing-to-sales alignment.',
    adjacent: ['revenue', 'ai']
  },
  {
    id: 'people',
    number: '04',
    name: 'People',
    description: 'Hiring, role clarity, team structure, leadership, accountability, delegation.',
    adjacent: ['operations', 'ai']
  },
  {
    id: 'operations',
    number: '05',
    name: 'Operations',
    description: 'Workflow, SOP extraction, project ownership, operating rhythm, removing owner intervention.',
    adjacent: ['profit', 'people']
  },
  {
    id: 'ai',
    number: '06',
    name: 'AI & leverage',
    description: 'Practical AI adoption, automation, workflow redesign, knowledge capture, decision support.',
    adjacent: ['marketing', 'people']
  }
];

const ownerLoadSentences = [
  'You have customers.',
  'Revenue comes in.',
  'You have built something most people never will.',
  'But the company still feels heavier than it should.',
  'Too many decisions run through you.',
  'The team can complete tasks but struggles to own outcomes.',
  'Revenue grows, but profit does not always follow.',
  'Nothing is catastrophically broken.',
  'That is what makes the problem difficult to explain.',
  'The company is successful enough to keep going.',
  'It is not yet strong enough to give you what you thought success would create.'
];

const partnershipSentences = [
  'No generic curriculum.',
  'No module you complete because it worked for someone else.',
  'No advisor standing at a safe distance while you carry the consequences.',
  'This is a private strategic partnership.',
  'We look at the numbers, the offer, sales, marketing, people, leadership, systems, capacity, AI, and execution, and the decisions you keep avoiding.',
  'Then we identify what matters now.',
  'Make the move.',
  'Measure the result.',
  'Adjust.',
  'And solve the next thing affecting everything else.'
];

const methodStatements = [
  'See the whole business.',
  'The real current state, not the polished version.',
  'Find the leverage point.',
  'Choose the priority.',
  'The issue affecting multiple outcomes at once.',
  'Everything cannot matter equally.',
  'Make the move.',
  'Create momentum.',
  'Actions, owners, conversations, numbers, deadlines.',
  'Relief creates space.',
  'Space creates execution.',
  'Transfer capability.',
  'Solve the next constraint.',
  'Strengthen the owner and team so progress continues.',
  'As the business changes, the limiting issue changes.'
];

const approvedTimeline = [
  {
    id: 'days-1-30',
    period: 'Days 1–30',
    focus: 'The truth',
    output: 'Establish the current state, review the numbers, identify the primary constraint, and create immediate priorities.'
  },
  {
    id: 'days-31-60',
    period: 'Days 31–60',
    focus: 'The move',
    output: 'Implement the highest-leverage decision, clarify roles, build the operating rhythm, remove work trapping the owner.'
  },
  {
    id: 'days-61-90',
    period: 'Days 61–90',
    focus: 'The evidence',
    output: 'Measure the result, identify where execution is breaking, adjust the strategy, establish the next constraint.'
  }
];

const approvedOutcomes = {
  commercial: ['More profitable revenue', 'Stronger pricing and offers', 'Margin that survives growth'],
  organizational: ['Faster decisions', 'More capable team members', 'Work leaving the owner’s head', 'A company that keeps moving when the owner steps away'],
  human: ['More time and stability', 'Confidence in the next decision', 'Options for the owner and family']
};

const mandateFields = ['initiative', 'authority', 'functions', 'cadence', 'measures', 'horizon', 'transfer'];

const approvedMandates = [
  {
    id: 'revenue',
    initiative: 'Revenue strategy',
    authority: 'Holds delegated executive authority within an agreed mandate',
    functions: 'Commercial diagnosis, growth priorities, pipeline, sales process, retention and expansion',
    cadence: 'Shared scorecard & operating cadence',
    measures: 'One commercial system with a measurable revenue cadence',
    horizon: '12–18 months',
    transfer: 'The cadence and scorecard transfer to internal leadership'
  },
  {
    id: 'marketing',
    initiative: 'Marketing leadership',
    authority: 'Holds delegated executive authority within an agreed mandate',
    functions: 'Positioning, demand generation, paid media, marketing operations, agency leadership',
    cadence: 'Shared scorecard & operating cadence',
    measures: 'Demand the sales process can actually convert',
    horizon: '12–18 months',
    transfer: 'A working demand system a team or permanent hire can run'
  },
  {
    id: 'ai',
    initiative: 'AI & strategic implementation',
    authority: 'Holds delegated executive authority within an agreed mandate',
    functions: 'Use-case prioritization, workflow redesign, automation, governance, measuring impact',
    cadence: 'Shared scorecard & operating cadence',
    measures: 'AI organized around outcomes instead of scattered tools',
    horizon: 'Scoped to the implementation',
    transfer: 'Documented workflows and owners inside the team'
  },
  {
    id: 'leadership',
    initiative: 'Leadership & operating rhythm',
    authority: 'Holds delegated executive authority within an agreed mandate',
    functions: 'Executive alignment, KPI design, meeting cadence, decision rights, role clarity',
    cadence: 'Shared scorecard & operating cadence',
    measures: 'Faster decisions with clear owners',
    horizon: 'Typically 12–18 months',
    transfer: 'The trigger that transfers ownership back to the company'
  },
  {
    id: 'initiative',
    initiative: 'Special initiatives',
    authority: 'Holds delegated executive authority within an agreed mandate',
    functions: 'New offer or market launch, commercial turnaround, post-acquisition integration, go-to-market redesign, executive transition',
    cadence: 'Shared scorecard & operating cadence',
    measures: 'The initiative ships with one person answerable for it',
    horizon: 'Fixed, agreed up front',
    transfer: 'The initiative ships; ownership returns to the company'
  }
];

const fractionalFaqAnswers = [
  ['What titles can Nick hold?', 'Fractional CMO, Fractional CRO/revenue leader, growth executive, AI implementation lead, or executive owner of a defined strategic initiative. The function follows the business need.'],
  ['How long are engagements?', 'Typically twelve to eighteen months for fractional leadership, with shorter terms reserved for tightly scoped initiatives.'],
  ['Does Nick work with the existing leadership team?', 'Yes. Fractional leadership succeeds through integration, not parallel decision-making.'],
  ['What does it cost?', 'Engagements are scoped based on outcome, role, access, complexity, and time commitment. Pricing is presented after the executive conversation.'],
  ['Where can I see results from this kind of work?', 'The Results page holds the case records, including the Abundant Mines demand engagement and the BMI Imaging commercial-system work, with baselines, timeframes, and source notes.']
];

const triageFields = ['id', 'label', 'result', 'heading', 'guidance', 'action', 'href'];

const approvedTriageRecords = [
  {
    id: 'decision',
    label: 'One defined business problem or decision',
    result: 'session',
    heading: 'One focused session',
    guidance: 'It fits whenever there is a defined problem that can be meaningfully advanced in one focused session.',
    action: 'Book The Emergency Room',
    href: 'https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session'
  },
  {
    id: 'ownership',
    label: 'A larger cross-functional challenge',
    result: 'mandate',
    heading: 'Fractional Executive',
    guidance: 'Larger cross-functional challenges may be better suited to Fractional Executive work.',
    action: 'Explore Fractional Executive',
    href: '/fractional-executive/'
  },
  {
    id: 'legal',
    label: 'Legal, tax, medical, or licensed financial advice',
    result: 'licensed',
    heading: 'Use the appropriate licensed professional',
    guidance: 'The Emergency Room is not a substitute for legal, tax, medical, or licensed financial advice. Engage the appropriate licensed professional for those questions.',
    action: 'Read the disclaimer',
    href: '/disclaimer/'
  }
];

const decisionPressureStatements = [
  'You are inside the situation.',
  'You know the history.',
  'You understand the personalities.',
  'You are carrying the consequences before the decision has even been made, running the same variables through your head.',
  'Should I hire them?',
  'Should I raise the price?',
  'Should I take the opportunity?',
  'Should I finally stop?',
  'You do not need another casual opinion.',
  'You need someone who can enter the whole situation, see the pattern you are too close to see, and tell you what they believe should happen next.'
];

const approvedDecisionBrief = [
  { id: 'read', number: '01', heading: 'The Read', description: 'What I believe is actually happening.' },
  { id: 'recommendation', number: '02', heading: 'The Recommendation', description: 'What I believe you should do.' },
  { id: 'reason', number: '03', heading: 'The Reason', description: 'Why this move matters more than the other options.' },
  { id: 'first-action', number: '04', heading: 'The First Action', description: 'What needs to happen now, not eventually.' }
];

const approvedSymptomGroups = [
  {
    id: 'people-authority',
    label: 'People & authority',
    symptoms: ['A hiring or firing decision', 'A team that keeps returning problems to you']
  },
  {
    id: 'commercial-pressure',
    label: 'Commercial pressure',
    symptoms: ['A revenue decline or cash-flow concern', 'An offer that is not selling', 'Marketing generating activity but not customers', 'A pricing decision']
  },
  {
    id: 'strategic-move',
    label: 'Strategic move',
    symptoms: ['A major partnership or opportunity', 'An AI or automation opportunity to evaluate']
  }
];

const approvedSessionPhases = [
  {
    id: 'context',
    label: 'Context',
    heading: 'You put the whole situation on the table.',
    description: 'Bring the numbers, history, people, context, attempts, fears, and unfinished decisions.'
  },
  {
    id: 'constraint',
    label: 'Constraint',
    heading: 'We separate the symptom from the constraint.',
    description: 'We determine which facts matter and what issue is affecting the rest of the system.'
  },
  {
    id: 'read',
    label: 'Read',
    heading: 'I give you the read.',
    description: 'What I believe is happening, and what I would do if I were responsible for the outcome.'
  },
  {
    id: 'move',
    label: 'Move',
    heading: 'We build the move.',
    description: 'The recommendation becomes first actions, owners, conversations, and the sequence required to move.'
  }
];

const emergencyFaqAnswers = [
  ['How should I prepare?', 'Complete the booking question honestly. Bring any numbers, documents, or screenshots you have. You do not need a polished presentation.'],
  ['Is this only for small businesses?', 'No. It fits whenever there is a defined problem that can be meaningfully advanced in one focused session. Larger cross-functional challenges may be better suited to Fractional Executive work.'],
  ['Do you guarantee the result?', 'No advisor can guarantee what happens after a decision. Nick provides his clearest read and practical next steps; you remain responsible for the decision and implementation.'],
  ['What if I am not sure this is the right offer?', 'Explore The Owner’s Bottleneck framework or contact the team with a brief description of the situation.']
];

const shoulderOwnerBeats = [
  {
    id: 'people-need',
    label: 'What people need',
    text: 'Your employees need direction from you. Your customers need confidence from you. Your friends may care deeply and still have no idea what it feels like to carry payroll, make a high-stakes hire, or wonder whether the business can keep supporting everyone who depends on it.'
  },
  {
    id: 'stays-inside',
    label: 'What stays inside',
    text: 'So you edit the story. You keep the full weight inside your own head. That is heroic isolation. It looks like strength from the outside and often feels like loneliness from the inside.'
  },
  {
    id: 'room-exists',
    label: 'Why the room exists',
    text: 'Shoulder to Shoulder exists because the person responsible for everyone else should have somewhere to receive support too.'
  }
];

const shoulderAgenda = [
  ['Decision', 'The decision before it becomes a crisis'],
  ['People', 'The employee situation you cannot discuss publicly'],
  ['Revenue', 'The revenue problem you are tired of carrying alone'],
  ['Win', 'The win you cannot fully celebrate elsewhere'],
  ['Personal pressure', 'The personal pressure affecting how you are leading'],
  ['Honest question', 'The question you are embarrassed you still cannot answer']
];

const shoulderExperiences = [
  ['Clarity', 'A cleaner view of what is actually happening.'],
  ['Perspective', 'Input from people who understand ownership without being trapped in your specific problem.'],
  ['Accountability', 'A reason to stop postponing the move you already know needs to happen.'],
  ['Connection', 'Relationships with owners who care about profit, people, family, and becoming more capable.'],
  ['Momentum', 'The energy of one useful action instead of ten unresolved thoughts.'],
  ['Truth', 'A room where honesty matters more than image.']
];

const shoulderComparison = [
  ['Environment', 'Community-based', 'Private'],
  ['Access', 'Shared advisory environment', 'Deeper access to Nick'],
  ['Depth', 'Ongoing perspective and accountability', 'Customized around the entire business'],
  ['Responsibility', 'Member brings questions into a group setting', 'Greater involvement in decisions, implementation, and team issues'],
  ['Best-fit situation', 'Owners who need a strong room around them', 'Private and customized around the entire business']
];

const shoulderConfirmed = [
  'A high-trust owner community and advisory room, not a traditional short-term cohort',
  'Direct access to Nick inside the defined community format',
  'Founding members hear final details first, with no obligation to join'
];

const shoulderOpen = [
  'Format and call cadence',
  'Capacity and boundaries',
  'Launch timing',
  'Founding pricing: pricing has not been finalized'
];

const shoulderFaqAnswers = [
  ['Is this a mastermind?', 'Not in the traditional sense. It’s designed as an ongoing owner community and advisory room rather than a short-term cohort.'],
  ['Will I get direct access to Nick?', 'Yes, inside the defined community format. The exact call schedule and boundaries will be published before launch.'],
  ['What will it cost?', 'Pricing has not been finalized. Join the founding member list to receive details first.']
];

const faqAnswers = [
  ['Is this business coaching?', 'It includes coaching when useful. It also includes direct advice, commercial strategy, operating decisions, and accountability. “Strategic partnership” is the more accurate description.'],
  ['Does Nick do the implementation?', 'Nick provides direct leadership, resources, and selected hands-on support. The owner and team remain responsible for execution unless a separate scope is agreed.'],
  ['Is the Emergency Room required first?', 'Not always. Strong referrals and clearly qualified applicants may apply directly.'],
  ['What does it cost?', 'Terms are presented after qualification, since scope and baseline differ by business.']
];

const failures = [];
function check(name, operation) {
  try {
    operation();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.error(`FAIL ${name}: ${error.message}`);
  }
}

async function checkAsync(name, operation) {
  try {
    await operation();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.error(`FAIL ${name}: ${error.message}`);
  }
}

function plain(value) {
  return value == null ? value : JSON.parse(JSON.stringify(value));
}

function decodeHtml(value) {
  return value
    .replace(/&rsquo;|&#8217;/g, '\u2019')
    .replace(/&ldquo;|&#8220;/g, '\u201c')
    .replace(/&rdquo;|&#8221;/g, '\u201d')
    .replace(/&ndash;|&#8211;/g, '\u2013')
    .replace(/&hellip;|&#8230;/g, '\u2026')
    .replace(/&middot;|&#183;/g, '\u00b7')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function textOf(fragment) {
  return decodeHtml(fragment.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function countText(haystack, needle) {
  return haystack.split(needle).length - 1;
}

function paragraphSentenceMultiset(fragment) {
  return [...fragment.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)]
    .flatMap((paragraph) => textOf(paragraph[1]).match(/[^.!?…]+(?:[.!?…]+|$)/g) || [])
    .map((sentence) => sentence.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .sort();
}

function extractSectionByAttribute(html, attribute) {
  const pattern = new RegExp(`<section\\b[^>]*\\b${attribute}(?:=(?:"[^"]*"|'[^']*'))?[^>]*>[\\s\\S]*?<\\/section>`);
  return html.match(pattern)?.[0] || '';
}

function extractDataIsland(html) {
  const match = html.match(/<script\b(?=[^>]*\btype="application\/json")(?=[^>]*\bid="advisory-constraint-data")[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match, 'Private Advisory must publish the constraint data island');
  return JSON.parse(match[1]);
}

function extractFractionalDataIsland(html) {
  const match = html.match(/<script\b(?=[^>]*\btype="application\/json")(?=[^>]*\bid="fractional-mandate-data")[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match, 'Fractional Executive must publish the mandate data island');
  return JSON.parse(match[1]);
}

function extractEmergencyDataIsland(html) {
  const match = html.match(/<script\b(?=[^>]*\btype="application\/json")(?=[^>]*\bid="emergency-triage-data")[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match, 'Emergency Room must publish the triage data island');
  return JSON.parse(match[1]);
}

function extractScriptSources(html) {
  return [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map((match) => match[1]);
}

function extractStylesheetHrefs(html) {
  return [...html.matchAll(/<link\b(?=[^>]*\brel="stylesheet")(?=[^>]*\bhref="([^"]+)")[^>]*>/g)].map((match) => match[1]);
}

function extractFormByName(html, name) {
  return html.match(new RegExp(`<form\\b(?=[^>]*\\bname="${escapeRegex(name)}")[^>]*>[\\s\\S]*?<\\/form>`))?.[0] || '';
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasMinimumPixelHeight(source, selector, minimum = 44) {
  const declarations = source.match(new RegExp(`${escapeRegex(selector)}\\s*\\{([^}]*)\\}`, 's'))?.[1] || '';
  const value = declarations.match(/(?:^|;)\s*min-height\s*:\s*(\d+(?:\.\d+)?)px\s*(?:;|$)/i)?.[1];
  if (value === undefined) return false;
  const pixels = Number(value);
  return Number.isFinite(pixels) && pixels >= minimum;
}

function idsIn(html) {
  return [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
}

function attributeValue(opening, name) {
  return opening.match(new RegExp(`\\b${escapeRegex(name)}="([^"]*)"`))?.[1] ?? null;
}

function hasBooleanAttribute(opening, name) {
  return new RegExp(`(?:^|\\s)${escapeRegex(name)}(?:\\s|=|>|$)`).test(opening);
}

function stepSlices(form) {
  const starts = [...form.matchAll(/<(?:fieldset|section)\b(?=[^>]*\bdata-step(?:\s|>|=""))[^>]*>/g)];
  return starts.map((match, index) => form.slice(match.index, starts[index + 1]?.index ?? form.indexOf('</form>')));
}

function manifestFromAuthoredForm(html, formName) {
  const form = extractFormByName(html, formName);
  const slices = stepSlices(form);
  const records = [];
  for (const [stepIndex, slice] of slices.entries()) {
    const controls = [...slice.matchAll(/<input\b([^>]*)>|<(select|textarea)\b([^>]*)>([\s\S]*?)<\/\2>/g)];
    for (const match of controls) {
      const tag = match[1] !== undefined ? 'input' : match[2];
      const attributes = match[1] ?? match[3] ?? '';
      const id = attributeValue(attributes, 'id');
      const name = attributeValue(attributes, 'name');
      const type = tag === 'input' ? (attributeValue(attributes, 'type') || 'text') : tag === 'select' ? 'select-one' : 'textarea';
      if (type === 'hidden' || name === 'bot-field' || !id || !name) continue;
      const labelMatch = form.match(new RegExp(`<label\\b(?=[^>]*\\bfor="${escapeRegex(id)}")[^>]*>([\\s\\S]*?)<\\/label>`));
      const options = tag === 'select'
        ? [...(match[4] || '').matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/g)].map((option) => [attributeValue(option[1], 'value') ?? textOf(option[2]), textOf(option[2])])
        : null;
      const selectedOption = tag === 'select'
        ? [...(match[4] || '').matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/g)].find((option) => hasBooleanAttribute(option[1], 'selected'))
        : null;
      records.push({
        step: stepIndex,
        tag,
        id,
        name,
        type,
        required: hasBooleanAttribute(attributes, 'required'),
        autocomplete: attributeValue(attributes, 'autocomplete'),
        rows: attributeValue(attributes, 'rows') === null ? null : Number(attributeValue(attributes, 'rows')),
        min: attributeValue(attributes, 'min') === null ? null : Number(attributeValue(attributes, 'min')),
        max: attributeValue(attributes, 'max') === null ? null : Number(attributeValue(attributes, 'max')),
        value: attributeValue(attributes, 'value'),
        label: textOf(labelMatch?.[1] || ''),
        options,
        selectedValue: selectedOption ? (attributeValue(selectedOption[1], 'value') ?? textOf(selectedOption[2])) : null
      });
    }
  }
  return records;
}

function expectedManifest(records) {
  return records.map((record) => ({
    step: record[0],
    tag: record[1],
    id: record[2],
    name: record[3],
    type: record[4],
    required: record[5],
    autocomplete: record[6],
    rows: record[7],
    min: record[8],
    max: record[9],
    value: ['radio', 'checkbox'].includes(record[4]) ? record[11][0][0] : (record[12] ?? null),
    label: ['radio', 'checkbox'].includes(record[4]) ? record[11][0][1] : record[10],
    options: record[4] === 'select-one' ? record[11] : null,
    selectedValue: record[4] === 'select-one' ? record[11][0][0] : null
  }));
}

const advisoryEngineSource = advisorySource.match(/\/\* ADVISORY_CONSTRAINT_ENGINE_START \*\/([\s\S]*?)\/\* ADVISORY_CONSTRAINT_ENGINE_END \*\//)?.[1] || '';
let advisoryEngineContext = null;
if (advisoryEngineSource) {
  advisoryEngineContext = vm.createContext({});
  vm.runInContext(advisoryEngineSource, advisoryEngineContext);
}

check('Private Advisory exposes a defensive non-mutating pressure selector', () => {
  assert.ok(advisorySource, 'assets/js/advisory-constraint-map.js is missing');
  assert.ok(advisoryEngineSource, 'ADVISORY_CONSTRAINT_ENGINE markers are missing');
  assert.equal(typeof advisoryEngineContext?.selectAdvisoryPressure, 'function');
  const records = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  const before = JSON.stringify(records);
  assert.deepEqual(plain(advisoryEngineContext.selectAdvisoryPressure(records, 'revenue')), records[0]);
  assert.equal(JSON.stringify(records), before, 'selection must not mutate its records');

  for (const invalid of ['unknown', '<script>', '', null, undefined, 3, 'constructor']) {
    assert.equal(advisoryEngineContext.selectAdvisoryPressure(records, invalid), null);
  }
  assert.equal(advisoryEngineContext.selectAdvisoryPressure(null, 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([{ ...records[0], description: '' }], 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([{ ...records[0], adjacent: [] }], 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([{ ...records[0], adjacent: ['revenue'] }], 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([{ ...records[0], adjacent: ['profit', 'profit'] }], 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([records[0], { ...records[0] }], 'revenue'), null);
});

check('Private Advisory publishes the exact canonical symmetric graph', () => {
  const records = extractDataIsland(advisoryHtml);
  assert.deepEqual(records, approvedPressures);
  assert.deepEqual(records.map((record) => record.id), ['revenue', 'profit', 'marketing', 'people', 'operations', 'ai']);
  for (const record of records) {
    assert.equal(record.adjacent.length, 2, `${record.id} needs exactly two Inspect next paths`);
    assert.equal(new Set(record.adjacent).size, 2, `${record.id} may not repeat an Inspect next path`);
    assert.ok(!record.adjacent.includes(record.id), `${record.id} may not link to itself`);
    for (const neighborId of record.adjacent) {
      const neighbor = records.find((candidate) => candidate.id === neighborId);
      assert.ok(neighbor, `${record.id} names missing pressure ${neighborId}`);
      assert.ok(neighbor.adjacent.includes(record.id), `${record.id} and ${neighborId} must be symmetric`);
    }
  }
});

check('Private Advisory has six author-hidden native controls and one neutral live stage', () => {
  const map = extractSectionByAttribute(advisoryHtml, 'data-advisory-map');
  assert.ok(map, 'data-advisory-map section is missing');
  assert.match(map, /<div\b(?=[^>]*\bdata-advisory-interactive)(?=[^>]*\bhidden(?:\s|>|=""))[^>]*>/, 'enhancement controls and stage must be author-hidden');
  assert.match(map, /<div\b(?=[^>]*\brole="group")(?=[^>]*\baria-labelledby="advisory-map-title")[^>]*>/, 'pressure controls need one named group');

  const buttons = [...map.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].filter((match) => /\bdata-advisory-pressure=/.test(match[1]));
  assert.equal(buttons.length, approvedPressures.length);
  assert.deepEqual(buttons.map((button) => button[1].match(/\bdata-advisory-pressure="([^"]+)"/)?.[1]), approvedPressures.map((pressure) => pressure.id));
  for (const [index, button] of buttons.entries()) {
    const pressure = approvedPressures[index];
    assert.match(button[1], /\btype="button"/);
    assert.match(button[1], /\baria-pressed="false"/);
    assert.match(button[1], /\baria-controls="advisory-detail"/);
    assert.match(button[1], new RegExp(`\\bid="advisory-control-${pressure.id}"`));
    assert.ok(button[1].includes('nc-instrument__option'));
    assert.ok(textOf(button[2]).includes(pressure.number));
    assert.ok(textOf(button[2]).includes(pressure.name));
    assert.match(button[2], /\bdata-advisory-cue\b[^>]*\bhidden\b|\bhidden\b[^>]*\bdata-advisory-cue\b/);
  }
  assert.equal(buttons.filter((button) => /\baria-pressed="true"/.test(button[1])).length, 0, 'no pressure is selected initially');
  assert.match(instrumentCss, /\.nc-instrument__option\s*\{[^}]*min-height:\s*44px/s);
  assert.ok(hasMinimumPixelHeight(advisoryHtml, '.advisory-control', 44), 'route control target must be at least 44px');

  const stage = map.match(/<div\b(?=[^>]*\bdata-advisory-detail)(?=[^>]*\bid="advisory-detail")(?=[^>]*\brole="status")(?=[^>]*\baria-live="polite")(?=[^>]*\baria-atomic="true")(?=[^>]*\bdata-dock-protect)[^>]*>/)?.[0];
  assert.ok(stage, 'map needs one polite atomic, dock-protected detail stage');
  assert.match(map, /data-advisory-detail-title[^>]*>\s*No pressure selected\s*</);
  assert.match(map, /data-advisory-detail-description/);
  assert.equal((map.match(/\bdata-advisory-detail-neighbor=/g) || []).length, 2);
  assert.match(map, /Inspect next/);
});

check('Private Advisory fallback is complete, visible, canonical, and explicit', () => {
  const map = extractSectionByAttribute(advisoryHtml, 'data-advisory-map');
  const fallback = map.match(/<ol\b([^>]*\bdata-advisory-fallback[^>]*)>([\s\S]*?)<\/ol>/);
  assert.ok(fallback, 'complete authored fallback is missing');
  assert.doesNotMatch(fallback[1], /\bhidden\b/);
  const records = [...fallback[2].matchAll(/<li\b[^>]*\bdata-advisory-fallback-record="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(records.length, approvedPressures.length);
  assert.deepEqual(records.map((record) => record[1]), approvedPressures.map((pressure) => pressure.id));
  for (const [index, record] of records.entries()) {
    const pressure = approvedPressures[index];
    assert.equal(textOf(record[2].match(/<[^>]+\bdata-advisory-fallback-name[^>]*>([\s\S]*?)<\//)?.[1] || ''), pressure.name);
    assert.equal(textOf(record[2].match(/<[^>]+\bdata-advisory-fallback-description[^>]*>([\s\S]*?)<\//)?.[1] || ''), pressure.description);
    const neighbors = [...record[2].matchAll(/<[^>]+\bdata-advisory-fallback-neighbor="([^"]+)"[^>]*>([\s\S]*?)<\//g)];
    assert.deepEqual(neighbors.map((neighbor) => neighbor[1]), pressure.adjacent);
    assert.deepEqual(neighbors.map((neighbor) => textOf(neighbor[2])), pressure.adjacent.map((id) => approvedPressures.find((candidate) => candidate.id === id).name));
    assert.equal((record[2].match(/Inspect next/g) || []).length, 1);
  }
  assert.match(advisoryHtml, /\.advisory-interactive\[hidden\]\s*\{[^}]*display:\s*none/s);
  assert.match(advisoryHtml, /\.advisory-fallback\[hidden\]\s*\{[^}]*display:\s*none/s);
});

check('Private Advisory preserves the complete hero, metadata, shell, footer, and exact script order', () => {
  assert.match(advisoryHtml, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/private-advisory\/">/);
  assert.match(advisoryHtml, /"@type":"Service"/);
  assert.match(advisoryHtml, /src="\/assets\/img\/hero\/private-advisory-1440\.jpg"/);
  assert.match(advisoryHtml, /<h1 class="cine-h1 in-2">You do not need another person <span class="lift">giving you more to do\.<\/span><\/h1>/);
  assert.match(advisoryHtml, /You need someone who can see the whole business, tell you what matters now, and stay close enough to help the decision become real\. Private 1:1 Advisory is Nick&rsquo;s advisory relationship for owners who want clearer priorities, stronger leadership, and profitable momentum, without carrying every important decision alone\./);
  assert.match(advisoryHtml, /href="\/private-advisory-application\/">Apply for Private 1:1 Advisory<\/a>/);
  assert.match(advisoryHtml, /Application first &middot; Terms discussed after qualification &middot; Every application is read personally\. You hear back either way\./);
  assert.match(advisoryHtml, /alt="Nick Cavuoto teaching at a whiteboard during a working session\."/);
  assert.match(advisoryHtml, /<footer class="site-footer" id="contact">/);
  assert.match(advisoryHtml, /See what others miss\. Move what matters\./);

  const scripts = extractScriptSources(advisoryHtml);
  assert.deepEqual(scripts, [
    '/assets/js/menu.js?v=20260812',
    '/assets/js/advisory-constraint-map.js?v=20260812',
    '/assets/js/route-context.js?v=20260812',
    '/assets/js/enhance.js?v=20260812',
    '/assets/js/conversion-dock.js?v=20260812'
  ]);
  assert.equal(new Set(idsIn(advisoryHtml)).size, idsIn(advisoryHtml).length, 'Private Advisory contains duplicate IDs');
});

check('Owner-load ledger preserves every situation sentence exactly once across four approved lenses', () => {
  const section = extractSectionByAttribute(advisoryHtml, 'data-owner-load');
  assert.ok(section, 'owner-load section is missing');
  assert.deepEqual([...section.matchAll(/\bdata-owner-load-lens="([^"]+)"/g)].map((match) => match[1]), ['performance', 'team-ownership', 'profit', 'owner-cost']);
  const text = textOf(section);
  for (const sentence of ownerLoadSentences) assert.equal(countText(text, sentence), 1, `owner-load sentence must appear once: ${sentence}`);
  const narrativeStart = section.search(/<div\b[^>]*\bclass="[^"]*\bowner-load\b[^"]*"[^>]*>/);
  assert.notEqual(narrativeStart, -1, 'owner-load narrative block is missing');
  const narrative = section.slice(narrativeStart);
  assert.deepEqual(
    paragraphSentenceMultiset(narrative),
    [...ownerLoadSentences].sort(),
    'owner-load narrative may contain only the approved source sentences; section and lens labels are structural'
  );
  assert.match(section, /\bnc-ledger\b/);
});

check('Program-versus-partnership contrast is fair, complete, and concluded by the existing quote', () => {
  const section = extractSectionByAttribute(advisoryHtml, 'data-partnership-comparison');
  assert.ok(section, 'partnership comparison is missing');
  assert.deepEqual([...section.matchAll(/\bdata-comparison-dimension="([^"]+)"/g)].map((match) => match[1]), ['curriculum', 'proximity', 'breadth', 'decision-loop', 'responsibility']);
  assert.equal((section.match(/\bdata-comparison-program\b/g) || []).length, 5);
  assert.equal((section.match(/\bdata-comparison-partnership\b/g) || []).length, 5);
  const text = textOf(section);
  for (const sentence of partnershipSentences) assert.equal(countText(text, sentence), 1, `partnership sentence must appear once: ${sentence}`);
  assert.match(text, /The goal is not to give the owner more information\. The goal is to help the business move\./);
  assert.match(section, /<cite>Nick Cavuoto<\/cite>/);
  assert.doesNotMatch(text, /all coaching|coaching never|guarantee|permanent operator/i);
  assert.doesNotMatch(section, /class="[^"]*\bnc-comparison\b/, 'the three-column contrast sheet must not inherit the shared two-column comparison grid');
});

check('Method, timeline, and outcome ledgers preserve every approved statement and distinct composition', () => {
  const method = extractSectionByAttribute(advisoryHtml, 'data-advisory-method');
  assert.deepEqual([...method.matchAll(/\bdata-method-chapter="([^"]+)"/g)].map((match) => match[1]), ['diagnose', 'decide', 'move', 'transfer']);
  const methodText = textOf(method);
  for (const statement of methodStatements) assert.equal(countText(methodText, statement), 1, `method statement must appear once: ${statement}`);

  const timeline = extractSectionByAttribute(advisoryHtml, 'data-advisory-timeline');
  assert.deepEqual([...timeline.matchAll(/\bdata-timeline-period="([^"]+)"/g)].map((match) => match[1]), approvedTimeline.map((period) => period.id));
  for (const period of approvedTimeline) {
    const record = timeline.match(new RegExp(`<[^>]+\\bdata-timeline-period="${period.id}"[^>]*>[\\s\\S]*?<\\/article>`))?.[0] || '';
    assert.match(textOf(record), new RegExp(escapeRegex(period.period)));
    assert.equal(textOf(record.match(/<[^>]+\bdata-timeline-focus[^>]*>([\s\S]*?)<\//)?.[1] || ''), period.focus);
    assert.equal(textOf(record.match(/<[^>]+\bdata-timeline-output[^>]*>([\s\S]*?)<\//)?.[1] || ''), period.output);
  }
  assert.match(textOf(timeline), /A typical sequence, not a guaranteed schedule\. Every business starts from a different baseline\./);

  const outcomes = extractSectionByAttribute(advisoryHtml, 'data-advisory-outcomes');
  assert.deepEqual([...outcomes.matchAll(/\bdata-outcome-layer="([^"]+)"/g)].map((match) => match[1]), ['commercial', 'organizational', 'human']);
  for (const [layer, statements] of Object.entries(approvedOutcomes)) {
    const record = outcomes.match(new RegExp(`<[^>]+\\bdata-outcome-layer="${layer}"[^>]*>[\\s\\S]*?<\\/div>`))?.[0] || '';
    for (const statement of statements) assert.equal(countText(textOf(record), statement), 1);
  }
  assert.match(textOf(outcomes), /The goal is not growth at any cost\. The goal is a stronger business: one that makes more money, keeps more of what it creates, develops better people, and gives something back to the person who built it\./);
  assert.doesNotMatch(advisoryHtml, /data-owner-load[^>]*class="[^"]*area\b|data-advisory-method[^>]*class="[^"]*area\b|data-advisory-timeline[^>]*class="[^"]*area\b/);
});

check('Dense advisory copy surfaces are dock-protected without suppressing section transitions', () => {
  const protectedHeadings = [
    ['data-owner-load', 'Owner load', 'The business is working. It should be working better.', true],
    ['data-partnership-comparison', 'Program versus partnership', 'This is not a coaching program.', false],
    ['data-advisory-method', 'The method', 'Diagnose. Decide. Move. Transfer.', true],
    ['data-advisory-timeline', 'A typical working sequence', 'What the early months tend to look like.', true],
    ['data-advisory-outcomes', 'What success looks like', 'A stronger business, and a stronger position for the person who built it.', true]
  ];
  for (const [attribute, eyebrowText, headingText, hasDimOverhang] of protectedHeadings) {
    const section = extractSectionByAttribute(advisoryHtml, attribute);
    assert.ok(section, 'protected editorial section is missing');
    assert.doesNotMatch(section.match(/^<section\b[^>]*>/)?.[0] || '', /\bdata-dock-protect\b/, 'whole editorial sections must remain dock-eligible at their transitions');
    const sectionHead = section.match(/<div\b[^>]*\bclass="[^"]*\bsection-head\b[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    assert.ok(sectionHead, `${attribute} section head is missing`);
    assert.doesNotMatch(sectionHead[0].match(/^<div\b[^>]*>/)?.[0] || '', /\bdata-dock-protect\b/, 'section-head wrappers must remain unprotected');
    const protectedTextNodes = [...sectionHead[1].matchAll(/<(p|h2)\b(?=[^>]*\bdata-dock-protect\b)[^>]*>([\s\S]*?)<\/\1>/g)];
    assert.equal(protectedTextNodes.length, 2, `${attribute} must protect exactly its visible eyebrow and H2 text nodes`);
    assert.deepEqual(protectedTextNodes.map((node) => node[1]), ['p', 'h2'], `${attribute} must protect the eyebrow and H2 in reading order`);
    assert.deepEqual(protectedTextNodes.map((node) => textOf(node[2])), [eyebrowText, headingText], `${attribute} must protect the exact visible heading text`);
    const protectedDimOverhangs = [...sectionHead[1].matchAll(/<span\b(?=[^>]*\bclass="[^"]*\bdim\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/g)];
    assert.equal(protectedDimOverhangs.length, hasDimOverhang ? 1 : 0, `${attribute} must protect each inline dim span whose glyph box can overhang the H2 box`);
    assert.equal((sectionHead[1].match(/\bdata-dock-protect\b/g) || []).length, hasDimOverhang ? 3 : 2, `${attribute} section head must contain only its two primary heading protections and any required dim overhang protection`);
  }

  const requiredSurfaces = [
    ['owner-load content', /<div\b(?=[^>]*\bclass="[^"]*\bowner-load\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['partnership sheet', /<div\b(?=[^>]*\bclass="[^"]*\bpartnership-sheet\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['partnership quote', /<blockquote\b(?=[^>]*\bclass="[^"]*\bpartnership-quote\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['method movement', /<div\b(?=[^>]*\bclass="[^"]*\bmethod-movement\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['timeline grid', /<div\b(?=[^>]*\bclass="[^"]*\btimeline-grid\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['timeline uncertainty note', /<p\b(?=[^>]*\bclass="[^"]*\btimeline-note\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['outcome ledger', /<div\b(?=[^>]*\bclass="[^"]*\boutcome-ledger\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['outcome conclusion', /<p\b(?=[^>]*\bclass="[^"]*\boutcome-conclusion\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/]
  ];
  for (const [label, pattern] of requiredSurfaces) assert.match(advisoryHtml, pattern, `${label} must be protected from dock overlap`);
});

check('Fit and Glass Therapy evidence remain complete, source-aware, and non-causal', () => {
  const section = extractSectionByAttribute(advisoryHtml, 'data-advisory-fit-evidence');
  assert.ok(section, 'fit/evidence section is missing');
  const text = textOf(section);
  assert.match(text, /You are an owner with a real business and revenue, willing to share financial and operational reality, who wants an advisor who will be direct, can act on recommendations, and wants ongoing support rather than another isolated conversation\./);
  assert.match(text, /An owner still searching for a first viable idea, unwilling to share the numbers, wanting Nick to become the permanent operator of every function, or who collects advice without implementation\./);
  assert.match(section, /\bdata-evidence-receipt\b/);
  for (const label of ['Metric', 'Baseline', 'Period', 'Engagement context', 'Contribution context', 'Source']) assert.match(text, new RegExp(escapeRegex(label)));
  for (const value of ['+21% year over year', 'Prior year', 'January–May 2026', 'record April', 'advisory engagement', 'Team and market context contributed', 'Results page']) assert.match(text, new RegExp(escapeRegex(value), 'i'));
  assert.match(section, /href="\/results\/"/);
  assert.match(section, /\bdata-dock-protect\b/);
  assert.doesNotMatch(section, /<(?:svg|canvas)\b|data-chart|axis|scale|sole cause|caused by Nick/i);
});

check('FAQ and quiet close preserve native answers, routes, and dock protection', () => {
  const faq = extractSectionByAttribute(advisoryHtml, 'data-advisory-faq');
  const details = [...faq.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)];
  assert.equal(details.length, faqAnswers.length);
  assert.deepEqual(details.map((detail) => textOf(detail[1].match(/<summary[^>]*>([\s\S]*?)<\/summary>/)?.[1] || '')), faqAnswers.map(([question]) => question));
  assert.deepEqual(details.map((detail) => textOf(detail[1].match(/<div\b[^>]*\bclass="[^"]*\ba\b[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '')), faqAnswers.map(([, answer]) => answer));

  const final = extractSectionByAttribute(advisoryHtml, 'data-advisory-close');
  assert.match(final, /\bdata-dock-protect\b/);
  assert.match(textOf(final), /You have already proven you can build a business\. Now build one stronger than your ability to rescue it\./);
  assert.match(final, /href="\/private-advisory-application\/"/);
  assert.match(final, /href="\/contact\/"/);
  assert.match(textOf(final), /Every application is read personally\. You hear back either way\./);
});

check('Private Advisory CSS preserves canonical order, state geometry, focus, and reduced motion', () => {
  const groupRule = advisoryHtml.match(/\.advisory-controls\s*\{([^}]*)\}/s)?.[1] || '';
  assert.match(groupRule, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.doesNotMatch(groupRule, /grid-template-areas|grid-auto-flow:\s*column|\border\s*:/);
  assert.match(advisoryHtml, /@media \(max-width:\s*700px\)[\s\S]*?\.advisory-controls\s*\{[^}]*grid-template-columns:\s*1fr/s);
  assert.doesNotMatch(advisoryHtml, /\.advisory-control[^}]*\border\s*:/s);
  assert.match(advisoryHtml, /\.advisory-control__cue\[hidden\]\s*\{[^}]*display:\s*none/s);
  assert.match(advisoryHtml, /\.advisory-control__cue\s*\{[^}]*position:\s*absolute/s, 'state cue may not alter control height');
  assert.match(advisoryHtml, /\.advisory-control\.is-selected/);
  assert.match(advisoryHtml, /\.advisory-control\.is-related/);
  assert.match(advisoryHtml, /@media \(max-width:\s*400px\)[\s\S]*?\.advisory-detail\s*\{[^}]*(?:height|min-height):\s*(?:3[8-9]\d|[4-9]\d{2,})px/s, 'narrow detail stage needs a stable footprint');
  assert.match(advisoryHtml, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.advisory-control[\s\S]*?transition:\s*none/s);

  const bad43 = advisoryHtml.replace(/(\.advisory-control\s*\{[^}]*min-height:\s*)\d+(?:\.\d+)?px/s, '$1' + '43px');
  const good44 = advisoryHtml.replace(/(\.advisory-control\s*\{[^}]*min-height:\s*)\d+(?:\.\d+)?px/s, '$1' + '44px');
  assert.equal(hasMinimumPixelHeight(bad43, '.advisory-control', 44), false, '43px must fail');
  assert.equal(hasMinimumPixelHeight(good44, '.advisory-control', 44), true, '44px must pass');
});

check('Private Advisory module adds no storage, network, scoring, diagnosis, or unsafe authored DOM', () => {
  assert.doesNotMatch(advisorySource, /\.innerHTML\s*=|insertAdjacentHTML|localStorage|sessionStorage|document\.cookie|fetch\s*\(|XMLHttpRequest|FormData|URLSearchParams|navigator\.sendBeacon/);
  assert.doesNotMatch(advisorySource, /history\.(?:pushState|replaceState)|location\.(?:assign|replace)|scrollIntoView|\.focus\s*\(/);
  assert.doesNotMatch(advisorySource, /Math\.|parseFloat|parseInt|\+\+|--|\+=|-=|\*=|\/=|%=/);
  assert.doesNotMatch(advisorySource, /\b(?:score|scoring|weighted|percentage|personalized diagnosis|engagement scope|result screen|progress state|fake live data)\b|\d+\s*%|\/100/i);
  assert.match(advisorySource, /\.textContent\s*=/);
  assert.match(advisorySource, /new CustomEvent\('nc:experience'/);
  assert.match(dockSource, /'\/private-advisory\/'/);
});

const fractionalEngineSource = fractionalSource.match(/\/\* FRACTIONAL_MANDATE_ENGINE_START \*\/([\s\S]*?)\/\* FRACTIONAL_MANDATE_ENGINE_END \*\//)?.[1] || '';
let fractionalEngineContext = null;
if (fractionalEngineSource) {
  fractionalEngineContext = vm.createContext({});
  vm.runInContext(fractionalEngineSource, fractionalEngineContext);
}

check('Fractional Executive exposes a strict defensive non-mutating mandate selector', () => {
  assert.ok(fractionalSource, 'assets/js/fractional-mandate-map.js is missing');
  assert.ok(fractionalEngineSource, 'FRACTIONAL_MANDATE_ENGINE markers are missing');
  assert.equal(typeof fractionalEngineContext?.selectMandate, 'function');
  const records = approvedMandates.map((mandate) => ({ ...mandate }));
  const before = JSON.stringify(records);
  assert.deepEqual(plain(fractionalEngineContext.selectMandate(records, 'revenue')), records[0]);
  assert.equal(JSON.stringify(records), before, 'selection must not mutate its records');

  for (const invalid of ['unknown', '<script>', '', null, undefined, 3, 'constructor']) {
    assert.equal(fractionalEngineContext.selectMandate(records, invalid), null);
  }
  assert.equal(fractionalEngineContext.selectMandate(null, 'revenue'), null);
  assert.equal(fractionalEngineContext.selectMandate(records.slice(0, 4), 'revenue'), null, 'partial schemas are invalid');
  assert.equal(fractionalEngineContext.selectMandate([...records, records[0]], 'revenue'), null, 'duplicate records are invalid');
  assert.equal(fractionalEngineContext.selectMandate(records.map((record, index) => index === 0 ? { ...record, id: 'unknown' } : record), 'revenue'), null);
  assert.equal(fractionalEngineContext.selectMandate(records.map((record, index) => index === 0 ? { ...record, authority: '' } : record), 'revenue'), null);
  assert.equal(fractionalEngineContext.selectMandate(records.map((record, index) => index === 0 ? { ...record, authority: 4 } : record), 'revenue'), null);
  assert.equal(fractionalEngineContext.selectMandate(records.map((record, index) => index === 0 ? { ...record, extra: 'not public' } : record), 'revenue'), null);
  const reordered = [records[1], records[0], ...records.slice(2)];
  assert.equal(fractionalEngineContext.selectMandate(reordered, 'revenue'), null, 'canonical source order is required');
  for (const field of mandateFields) {
    const malformed = records.map((record, index) => index === 0 ? Object.fromEntries(Object.entries(record).filter(([key]) => key !== field)) : record);
    assert.equal(fractionalEngineContext.selectMandate(malformed, 'revenue'), null, `missing ${field} must fail closed`);
  }
});

check('Fractional Executive publishes the exact five mandate records and complete visible fallback', () => {
  const records = extractFractionalDataIsland(fractionalHtml);
  assert.deepEqual(records, approvedMandates);
  const map = extractSectionByAttribute(fractionalHtml, 'data-mandate-map');
  assert.ok(map, 'data-mandate-map section is missing');
  const fallback = map.match(/<ol\b([^>]*\bdata-mandate-fallback[^>]*)>([\s\S]*?)<\/ol>/);
  assert.ok(fallback, 'complete authored mandate fallback is missing');
  assert.doesNotMatch(fallback[1], /\bhidden\b/);
  assert.match(fallback[1], /\bdata-dock-protect\b/);
  const fallbackRecords = [...fallback[2].matchAll(/<li\b[^>]*\bdata-mandate-fallback-record="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(fallbackRecords.length, approvedMandates.length);
  assert.deepEqual(fallbackRecords.map((record) => record[1]), approvedMandates.map((record) => record.id));
  for (const [index, record] of fallbackRecords.entries()) {
    const mandate = approvedMandates[index];
    const fields = [...record[2].matchAll(/<dd\b[^>]*\bdata-mandate-fallback-field="([^"]+)"[^>]*>([\s\S]*?)<\/dd>/g)];
    assert.deepEqual(fields.map((field) => field[1]), mandateFields);
    assert.deepEqual(fields.map((field) => textOf(field[2])), mandateFields.map((field) => mandate[field]));
  }
  assert.match(fractionalHtml, /\.mandate-interactive\[hidden\]\s*\{[^}]*display:\s*none/s);
  assert.match(fractionalHtml, /\.mandate-fallback\[hidden\]\s*\{[^}]*display:\s*none/s);
});

check('Fractional mandate controls and stage are author-hidden, accessible, neutral, and canonical', () => {
  const map = extractSectionByAttribute(fractionalHtml, 'data-mandate-map');
  assert.match(map, /<div\b(?=[^>]*\bdata-mandate-interactive)(?=[^>]*\bhidden(?:\s|>|=""))[^>]*>/, 'controls and stage must be author-hidden');
  assert.match(map, /<div\b(?=[^>]*\brole="group")(?=[^>]*\baria-labelledby="mandate-map-title")[^>]*>/, 'mandate controls need one named group');
  const buttons = [...map.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].filter((match) => /\bdata-mandate-option=/.test(match[1]));
  assert.equal(buttons.length, approvedMandates.length);
  assert.deepEqual(buttons.map((button) => button[1].match(/\bdata-mandate-option="([^"]+)"/)?.[1]), approvedMandates.map((mandate) => mandate.id));
  for (const [index, button] of buttons.entries()) {
    const mandate = approvedMandates[index];
    assert.match(button[1], /\btype="button"/);
    assert.match(button[1], /\baria-pressed="false"/);
    assert.match(button[1], /\baria-controls="mandate-stage"/);
    assert.match(button[1], new RegExp(`\\bid="mandate-option-${mandate.id}"`));
    assert.ok(button[1].includes('nc-instrument__option'));
    assert.ok(textOf(button[2]).includes(mandate.initiative));
    assert.match(button[2], /\bdata-mandate-cue\b[^>]*\bhidden\b|\bhidden\b[^>]*\bdata-mandate-cue\b/);
  }
  assert.equal(buttons.filter((button) => /\baria-pressed="true"/.test(button[1])).length, 0);
  assert.ok(hasMinimumPixelHeight(fractionalHtml, '.mandate-option', 44), 'route control target must be at least 44px');

  const stage = map.match(/<div\b(?=[^>]*\bdata-mandate-stage)(?=[^>]*\bid="mandate-stage")(?=[^>]*\brole="region")(?=[^>]*\baria-labelledby="mandate-stage-title")(?=[^>]*\bdata-dock-protect)[^>]*>([\s\S]*?)<\/div>\s*<p\b/s);
  assert.ok(stage, 'map needs one normally named, dock-protected detail region');
  assert.doesNotMatch(stage[0].match(/^<div\b[^>]*>/)?.[0] || '', /aria-live|aria-atomic/);
  assert.match(stage[1], /id="mandate-stage-title"[^>]*>\s*No mandate selected\s*</);
  const stageFields = [...stage[1].matchAll(/<dd\b[^>]*\bdata-mandate-(initiative|authority|functions|cadence|measures|horizon|transfer)[^>]*>/g)].map((match) => match[1]);
  assert.deepEqual(stageFields, mandateFields);
  const announcer = map.match(/<p\b(?=[^>]*\bdata-mandate-announcer)(?=[^>]*\brole="status")(?=[^>]*\baria-live="polite")(?=[^>]*\baria-atomic="true")[^>]*>\s*<\/p>/)?.[0];
  assert.ok(announcer, 'map needs a separate empty concise live announcer');
});

check('Fractional proof is an exact source-aware proportional delta with semantic parity', () => {
  const proof = extractSectionByAttribute(fractionalHtml, 'data-fractional-proof');
  assert.ok(proof, 'fractional proof section is missing');
  assert.match(proof, /\bdata-fractional-delta\b/);
  assert.match(proof, /\bdata-proof-ledger\b/);
  const proofText = textOf(proof);
  for (const value of [
    'Start', '$282K/mo', 'End', '$1.29M/mo', 'Unit', 'Company-reported monthly revenue',
    'Period', 'Four months during the engagement', 'Record context', 'Four consecutive company-record months',
    'Spend context', '$3.18M in revenue associated with $144K in ad spend',
    'Contribution', 'Team, market, and product contributed.', 'Source', 'Monthly revenue reported by the company'
  ]) assert.match(proofText, new RegExp(escapeRegex(value), 'i'));
  assert.match(proof, /href="\/results\/"/);
  const startScale = Number(proof.match(/data-proof-bar="start"[^>]*style="[^"]*--proof-scale:\s*([\d.]+)/)?.[1]);
  const endScale = Number(proof.match(/data-proof-bar="end"[^>]*style="[^"]*--proof-scale:\s*([\d.]+)/)?.[1]);
  assert.ok(Number.isFinite(startScale));
  assert.equal(endScale, 1);
  assert.ok(Math.abs(startScale - (282 / 1290)) < 0.000001, 'start bar must encode 282/1290 on the end-bar scale');
  assert.match(fractionalHtml, /\.delta-bar__track\s*\{[^}]*display:\s*block/s, 'the semantic chart track must establish a measurable block width');
  assert.match(fractionalHtml, /\.delta-bar__fill\s*\{[^}]*transform:\s*scaleX\(var\(--proof-scale\)\)/s);
  assert.doesNotMatch(proofText, /\b\d+(?:\.\d+)?%\b|forecast|projection|attribution ratio|caused by Nick/i);
  assert.doesNotMatch(proof, /data-count|<canvas\b|<svg\b/);
});

check('Fractional Executive preserves the complete hero, metadata, shell, footer, and exact script order', () => {
  assert.match(fractionalHtml, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/fractional-executive\/">/);
  assert.match(fractionalHtml, /"@type":"Service"/);
  assert.match(fractionalHtml, /src="\/assets\/img\/hero\/fractional-executive-1440\.jpg"/);
  assert.match(fractionalHtml, /<h1\b(?=[^>]*\bclass="[^"]*\bcine-h1\b[^"]*")[^>]*>When the strategy is clear but the company is not moving, <span class="lift">someone has to own the gap\.<\/span><\/h1>/);
  assert.match(fractionalHtml, /Nick Cavuoto provides fractional executive leadership for established companies that need commercial clarity, cross-functional alignment, and direct ownership of the initiatives too important to remain another discussion\./);
  assert.match(fractionalHtml, /href="\/fractional-executive-inquiry\/">Start an executive conversation<\/a>/);
  assert.match(fractionalHtml, /Revenue &middot; Marketing &middot; Sales &middot; AI &middot; Leadership &middot; Execution/);
  assert.match(fractionalHtml, /alt="Nick Cavuoto in a white shirt and jacket, executive portrait\."/);
  assert.match(fractionalHtml, /<footer class="site-footer" id="contact">/);
  assert.match(fractionalHtml, /See what others miss\. Move what matters\./);
  assert.deepEqual(extractScriptSources(fractionalHtml), [
    '/assets/js/menu.js?v=20260812',
    '/assets/js/fractional-mandate-map.js?v=20260812',
    '/assets/js/route-context.js?v=20260812',
    '/assets/js/enhance.js?v=20260812',
    '/assets/js/conversion-dock.js?v=20260812'
  ]);
  assert.equal(new Set(idsIn(fractionalHtml)).size, idsIn(fractionalHtml).length, 'Fractional Executive contains duplicate IDs');
});

check('Fractional boundary, definition, and mandate receipts preserve every approved source statement', () => {
  const boundary = extractSectionByAttribute(fractionalHtml, 'data-fractional-boundary');
  const boundaryText = textOf(boundary);
  for (const statement of [
    'The leadership team has discussed the problem. The presentation exists. The opportunity is real. The departments are active. But the result still lacks one accountable owner. Marketing is producing activity. Sales is working its own process. The CEO is carrying the integration personally.',
    'Everyone is responsible for a piece. Nobody owns the outcome across the pieces. That is the gap Nick is built to enter.',
    'Advises on the problem', 'Recommends; you decide', 'Sessions and reviews', 'Clarity and direction', 'Ends when the advice lands',
    'Owns the outcome across functions', 'Holds delegated executive authority within an agreed mandate', 'Inside the operating rhythm: priorities, scorecards, meetings', 'Commercial movement you can measure', 'Ends when the outcome is delivered or transferred to a permanent owner'
  ]) assert.equal(countText(boundaryText, statement), 1, `boundary statement must appear once: ${statement}`);
  assert.match(boundary, /\bboundary-matrix\b/);

  const definition = extractSectionByAttribute(fractionalHtml, 'data-fractional-definition');
  const definitionText = textOf(definition);
  assert.match(definitionText, /A fractional executive is a senior leader, a CMO, CRO, or initiative owner, who joins a company part-time, with real authority and accountability, to lead a defined commercial outcome\./);
  assert.match(definitionText, /typically twelve to eighteen months/);
  assert.match(definitionText, /Companies bring in a fractional executive when the strategy is clear but ownership is missing/);

  const receipts = extractSectionByAttribute(fractionalHtml, 'data-mandate-receipts');
  assert.match(receipts, /\bmandate-receipts\b/);
  const receiptRecords = [...receipts.matchAll(/<article\b[^>]*\bdata-mandate-receipt="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.deepEqual(receiptRecords.map((record) => record[1]), approvedMandates.map((record) => record.id));
  for (const [index, record] of receiptRecords.entries()) {
    const mandate = approvedMandates[index];
    assert.equal(countText(textOf(record[2]), mandate.functions), 1);
    assert.equal(countText(textOf(record[2]), mandate.measures), 1);
  }
});

check('Fractional capability, trigger, method, comparison, fit, and portfolio keep distinct complete structures', () => {
  const capabilities = extractSectionByAttribute(fractionalHtml, 'data-fractional-capabilities');
  assert.deepEqual([...capabilities.matchAll(/\bdata-capability-group="([^"]+)"/g)].map((match) => match[1]), ['see', 'judge', 'lead']);
  for (const statement of ['Executive perspective', 'Commercial judgment', 'Direct ownership', 'Translation', 'Activation', 'Human read']) assert.equal(countText(textOf(capabilities), statement), 1);
  assert.match(capabilities, /\bcapability-dossier\b/);

  const triggers = extractSectionByAttribute(fractionalHtml, 'data-fractional-triggers');
  assert.deepEqual([...triggers.matchAll(/\bdata-trigger-group="([^"]+)"/g)].map((match) => match[1]), ['initiative-risk', 'integration-gaps', 'sponsor-capacity', 'empty-ownership']);
  for (const statement of [
    'Revenue has plateaued despite continued activity',
    'Sales and marketing are not operating as one commercial system',
    'A major strategic initiative lacks one accountable executive owner',
    'The CEO is personally integrating too many functions',
    'AI implementation is fragmented across tools rather than organized around outcomes',
    'A transition, acquisition, launch, or growth initiative requires temporary executive leadership'
  ]) assert.equal(countText(textOf(triggers), statement), 1);
  assert.match(triggers, /\btrigger-ledger\b/);

  const method = extractSectionByAttribute(fractionalHtml, 'data-fractional-method');
  assert.deepEqual([...method.matchAll(/\bdata-operating-state="([^"]+)"/g)].map((match) => match[1]), ['diagnose', 'define', 'build', 'lead']);
  for (const statement of [
    'Identify the constraint or decision most capable of changing the result.',
    'Agree on the commercial objective, metric, time horizon, and owner.',
    'Priorities, owners, scorecards, meetings, dependencies, execution standards.',
    'Challenge drift, resolve friction, review performance, adjust as reality changes.',
    'A strategy without an owner becomes another presentation.'
  ]) assert.equal(countText(textOf(method), statement), 1);
  assert.match(method, /\boperating-movement\b/);

  const comparison = extractSectionByAttribute(fractionalHtml, 'data-fractional-comparison');
  assert.deepEqual([...comparison.matchAll(/\bdata-decision-model="([^"]+)"/g)].map((match) => match[1]), ['consultant', 'fractional', 'full-time']);
  for (const dimension of ['Authority', 'Horizon', 'Embeddedness', 'Commitment / cost shape', 'Transfer']) assert.match(textOf(comparison), new RegExp(escapeRegex(dimension)));
  assert.match(textOf(comparison), /Every engagement runs on a defined mandate: the outcome, the metric, decision rights, reporting cadence, and the trigger that transfers ownership back to the company, agreed before the work begins\./);
  assert.match(comparison, /\bdecision-table\b/);

  const fit = extractSectionByAttribute(fractionalHtml, 'data-fractional-fit');
  assert.match(textOf(fit), /roughly \$3 million to \$25 million in annual revenue/);
  assert.match(textOf(fit), /Leadership wanting validation but not change/);
  assert.match(fit, /\bsponsor-readiness\b/);

  const portfolio = extractSectionByAttribute(fractionalHtml, 'data-fractional-portfolio');
  assert.deepEqual([...portfolio.matchAll(/\bdata-role-pattern="([^"]+)"/g)].map((match) => match[1]), ['cmo', 'revenue', 'ai', 'initiative', 'bridge']);
  for (const title of ['Fractional CMO / Growth Executive', 'Fractional Revenue Executive', 'AI Implementation Executive', 'Strategic Initiative Lead', 'Executive Bridge']) assert.equal(countText(textOf(portfolio), title), 1);
  for (const label of ['Owns', 'Best when', 'Horizon', 'Transition']) assert.equal((textOf(portfolio).match(new RegExp(escapeRegex(label), 'g')) || []).length, 5);
  assert.match(portfolio, /\brole-portfolio\b/);
});

check('Fractional decision table exposes six semantic rows with four correctly scoped cells', () => {
  const comparison = extractSectionByAttribute(fractionalHtml, 'data-fractional-comparison');
  const tableStart = comparison.indexOf('<div class="decision-table__grid"');
  const tableEnd = comparison.indexOf('<p class="decision-table__mandate"', tableStart);
  assert.ok(tableStart >= 0 && tableEnd > tableStart, 'decision table semantic surface is missing');
  const table = comparison.slice(tableStart, tableEnd);
  assert.match(table, /^<div\b(?=[^>]*\bclass="[^"]*\bdecision-table__grid\b[^"]*")(?=[^>]*\brole="table")(?=[^>]*\baria-label="Consultant, fractional executive, and full-time hire comparison")[^>]*>/);

  const expectedRows = [
    [
      ['columnheader', 'Decision boundary'],
      ['columnheader', 'Consultant'],
      ['columnheader', 'Fractional executive'],
      ['columnheader', 'Full-time hire']
    ],
    [
      ['rowheader', 'Authority'],
      ['cell', 'Recommends from outside the work'],
      ['cell', 'Executive authority within an agreed mandate'],
      ['cell', 'Owns the function permanently']
    ],
    [
      ['rowheader', 'Horizon'],
      ['cell', 'Scoped to a project or report'],
      ['cell', 'Scoped to an initiative, typically 12–18 months'],
      ['cell', 'Right answer when the function needs a permanent chair']
    ],
    [
      ['rowheader', 'Embeddedness'],
      ['cell', 'You keep integration and execution'],
      ['cell', 'Owns the outcome from inside the operating rhythm'],
      ['cell', 'A permanent chair inside the company']
    ],
    [
      ['rowheader', 'Commitment / cost shape'],
      ['cell', 'A defined project or report commitment'],
      ['cell', 'Part-time leadership without adding a permanent payroll seat'],
      ['cell', 'A payroll seat, benefits, ramp time, and long-term fit risk']
    ],
    [
      ['rowheader', 'Transfer'],
      ['cell', 'Ends with the deliverable'],
      ['cell', 'Ends with the result delivered or transferred to a permanent owner'],
      ['cell', 'Fractional work can bridge and define that role first']
    ]
  ];

  const rows = [...table.matchAll(/<div\b(?=[^>]*\bclass="[^"]*\bdecision-table__row\b[^"]*")(?=[^>]*\brole="row")[^>]*>([\s\S]*?)<\/div>/g)];
  assert.equal(rows.length, 6, 'decision table must expose one header row and five body rows');
  const actualRows = rows.map((row, rowIndex) => {
    const cells = [...row[1].matchAll(/<span\b[^>]*\brole="(columnheader|rowheader|cell)"[^>]*>([\s\S]*?)<\/span>/g)]
      .map((cell) => [cell[1], textOf(cell[2])]);
    assert.equal(cells.length, 4, `decision table row ${rowIndex + 1} must contain exactly four semantic cells`);
    return cells;
  });
  assert.deepEqual(actualRows, expectedRows, 'decision table row roles, source order, or approved copy changed');
  assert.equal([...table.matchAll(/<span\b[^>]*\brole="columnheader"/g)].length, 4);
  assert.equal([...table.matchAll(/<span\b[^>]*\brole="rowheader"/g)].length, 5);
  assert.equal([...table.matchAll(/<span\b[^>]*\brole="cell"/g)].length, 15);
});

check('Fractional FAQ and close preserve native answers, routes, and quiet conversion', () => {
  const faq = extractSectionByAttribute(fractionalHtml, 'data-fractional-faq');
  const details = [...faq.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)];
  assert.equal(details.length, fractionalFaqAnswers.length);
  assert.deepEqual(details.map((detail) => textOf(detail[1].match(/<summary[^>]*>([\s\S]*?)<\/summary>/)?.[1] || '')), fractionalFaqAnswers.map(([question]) => question));
  assert.deepEqual(details.map((detail) => textOf(detail[1].match(/<div\b[^>]*\bclass="[^"]*\ba\b[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '')), fractionalFaqAnswers.map(([, answer]) => answer));
  assert.match(faq, /\bdata-dock-protect\b/);

  const final = extractSectionByAttribute(fractionalHtml, 'data-fractional-close');
  assert.match(final, /\bdata-dock-protect\b/);
  assert.match(textOf(final), /The initiative does not need another owner in theory\. It needs one in practice\./);
  assert.match(final, /href="\/fractional-executive-inquiry\/"/);
  assert.match(final, /href="\/results\/"/);
  assert.match(textOf(final), /Tell us the initiative, the sponsor, and the obstacle\. The conversation determines fit, scope, and shape\./);
});

check('Fractional hero protects compact-view copy and action without suppressing its layout wrappers', () => {
  const hero = fractionalHtml.match(/<section\b[^>]*\bclass="[^"]*\bcine-hero\b[^"]*"[^>]*>([\s\S]*?)<\/section>/)?.[0] || '';
  assert.ok(hero, 'Fractional Executive hero is missing');
  for (const className of ['cine-h1', 'cine-lede', 'cine-ctas', 'meta-line', 'cine-mobile-media']) {
    assert.match(hero, new RegExp(`<[^>]+(?=[^>]*\\bclass="[^"]*\\b${className}\\b[^"]*")(?=[^>]*\\bdata-dock-protect\\b)[^>]*>`), `${className} must suppress the dock when its meaningful surface overlaps`);
  }
  assert.doesNotMatch(hero.match(/^<section\b[^>]*>/)?.[0] || '', /\bdata-dock-protect\b/);
  for (const wrapper of [...hero.matchAll(/<div\b[^>]*\bclass="[^"]*\b(?:shell|cine-inner)\b[^"]*"[^>]*>/g)]) {
    assert.doesNotMatch(wrapper[0], /\bdata-dock-protect\b/, 'hero layout wrappers must remain dock-eligible');
  }
});

check('Fractional route protects meaningful surfaces without suppressing section transition space', () => {
  const sections = [
    ['data-fractional-proof', 'delta-chart'],
    ['data-fractional-boundary', 'boundary-matrix'],
    ['data-fractional-definition', 'definition-bridge'],
    ['data-mandate-map', 'mandate-field'],
    ['data-fractional-capabilities', 'capability-dossier'],
    ['data-fractional-triggers', 'trigger-ledger'],
    ['data-mandate-receipts', 'mandate-receipts'],
    ['data-fractional-method', 'operating-movement'],
    ['data-fractional-comparison', 'decision-table'],
    ['data-fractional-fit', 'sponsor-readiness'],
    ['data-fractional-portfolio', 'role-portfolio'],
    ['data-fractional-faq', 'faq'],
    ['data-fractional-close', 'final-close']
  ];
  for (const [attribute, surfaceClass] of sections) {
    const section = extractSectionByAttribute(fractionalHtml, attribute);
    assert.ok(section, `${attribute} section is missing`);
    assert.doesNotMatch(section.match(/^<section\b[^>]*>/)?.[0] || '', /\bdata-dock-protect\b/, `${attribute} root must remain dock-eligible`);
    assert.match(section, new RegExp(`<[^>]+(?=[^>]*\\bclass="[^"]*\\b${escapeRegex(surfaceClass)}\\b[^"]*")(?=[^>]*\\bdata-dock-protect\\b)[^>]*>`), `${surfaceClass} meaningful surface must be protected`);
    const sectionHead = section.match(/<div\b[^>]*\bclass="[^"]*\bsection-head\b[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    if (!sectionHead) continue;
    assert.doesNotMatch(sectionHead[0].match(/^<div\b[^>]*>/)?.[0] || '', /\bdata-dock-protect\b/);
    assert.match(sectionHead[1], /<(?:p|h2)\b[^>]*\bdata-dock-protect\b/);
  }
  const map = extractSectionByAttribute(fractionalHtml, 'data-mandate-map');
  assert.match(map, /<div\b(?=[^>]*\bdata-mandate-interactive)(?=[^>]*\bdata-dock-protect)[^>]*>/);
  assert.match(map, /<div\b(?=[^>]*\bdata-mandate-stage)(?=[^>]*\bdata-dock-protect)[^>]*>/);
  assert.match(map, /<ol\b(?=[^>]*\bdata-mandate-fallback)(?=[^>]*\bdata-dock-protect)[^>]*>/);
});

check('Fractional CSS preserves canonical order, focus, stable geometry, type, and reduced motion', () => {
  const groupRule = fractionalHtml.match(/\.mandate-options\s*\{([^}]*)\}/s)?.[1] || '';
  assert.match(groupRule, /grid-template-columns:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\)/);
  assert.doesNotMatch(groupRule, /grid-template-areas|grid-auto-flow:\s*column/);
  assert.match(fractionalHtml, /@media \(max-width:\s*860px\)[\s\S]*?\.mandate-options\s*\{[^}]*grid-template-columns:\s*1fr/s);
  assert.match(fractionalHtml, /\.mandate-option__cue\[hidden\]\s*\{[^}]*display:\s*none/s);
  assert.match(fractionalHtml, /\.mandate-option__cue\s*\{[^}]*position:\s*absolute/s);
  assert.match(fractionalHtml, /\.mandate-option\.is-selected/);
  assert.match(fractionalHtml, /\.mandate-option:focus-visible/);
  assert.match(fractionalHtml, /\.mandate-stage__field\s*\{[^}]*min-height:\s*(?:13[6-9]|1[4-9]\d|[2-9]\d{2,})px/s, 'field rows must reserve the measured 136px tablet and landscape boundary');
  assert.match(fractionalHtml, /@media \(max-width:\s*640px\)[\s\S]*?\.mandate-stage__field\s*\{[^}]*min-height:\s*(?:16[8-9]|1[7-9]\d|[2-9]\d{2,})px/s, 'stacked fields must reserve the measured 168px narrow-content boundary');
  assert.match(fractionalHtml, /@media \(max-width:\s*640px\)[\s\S]*?\.mandate-stage__title\s*\{[^}]*min-height:\s*2\.4em/s, 'stacked stage titles must reserve two lines so every mandate keeps one footprint');
  assert.match(fractionalHtml, /@media \(max-width:\s*400px\)[\s\S]*?\.mandate-stage\s*\{[^}]*(?:height|min-height):\s*(?:5\d{2}|[6-9]\d{2,})px/s, 'narrow detail stage needs a stable footprint');
  assert.match(fractionalHtml, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.mandate-option[\s\S]*?transition:\s*none/s);
  assert.doesNotMatch(fractionalHtml, /font-style:\s*italic|<em\b/i);
  const fontFamilies = [...fractionalHtml.matchAll(/font-family:\s*([^;}]+)/gi)].map((match) => match[1].trim());
  for (const family of fontFamilies) assert.match(family, /^var\(--font-(?:sans|display)\)$/);

  const bad43 = fractionalHtml.replace(/(\.mandate-option\s*\{[^}]*min-height:\s*)\d+(?:\.\d+)?px/s, '$1' + '43px');
  const good44 = fractionalHtml.replace(/(\.mandate-option\s*\{[^}]*min-height:\s*)\d+(?:\.\d+)?px/s, '$1' + '44px');
  assert.equal(hasMinimumPixelHeight(bad43, '.mandate-option', 44), false);
  assert.equal(hasMinimumPixelHeight(good44, '.mandate-option', 44), true);
});

check('Fractional module adds no storage, network, estimator, scoring, personalization, or unsafe DOM', () => {
  assert.doesNotMatch(fractionalSource, /\.innerHTML\s*=|insertAdjacentHTML|localStorage|sessionStorage|document\.cookie|fetch\s*\(|XMLHttpRequest|FormData|URLSearchParams|navigator\.sendBeacon/);
  assert.doesNotMatch(fractionalSource, /history\.(?:pushState|replaceState)|location\.(?:assign|replace)|scrollIntoView|\.focus\s*\(/);
  assert.doesNotMatch(fractionalSource, /\b(?:estimator|recommend(?:ed|ation)?|diagnos(?:is|tic)|score|scoring|weighted|personalized|budget selector|result screen|lead form)\b/i);
  assert.match(fractionalSource, /\.textContent\s*=/);
  assert.match(fractionalSource, /new CustomEvent\('nc:experience'/);
  assert.match(dockSource, /'\/fractional-executive\/'/);
});

const emergencyEngineSource = emergencySource.match(/\/\* EMERGENCY_TRIAGE_ENGINE_START \*\/([\s\S]*?)\/\* EMERGENCY_TRIAGE_ENGINE_END \*\//)?.[1] || '';
let emergencyEngineContext = null;
if (emergencyEngineSource) {
  emergencyEngineContext = vm.createContext({});
  vm.runInContext(emergencyEngineSource, emergencyEngineContext);
}

check('Emergency Room exposes a strict defensive non-mutating triage lookup', () => {
  assert.ok(emergencySource, 'assets/js/emergency-triage.js is missing');
  assert.ok(emergencyEngineSource, 'EMERGENCY_TRIAGE_ENGINE markers are missing');
  assert.equal(typeof emergencyEngineContext?.triageDecision, 'function');
  const records = approvedTriageRecords.map((record) => ({ ...record }));
  const before = JSON.stringify(records);
  assert.deepEqual(plain(emergencyEngineContext.triageDecision(records, 'decision')), records[0]);
  assert.deepEqual(plain(emergencyEngineContext.triageDecision(records, 'ownership')), records[1]);
  assert.deepEqual(plain(emergencyEngineContext.triageDecision(records, 'legal')), records[2]);
  assert.equal(JSON.stringify(records), before, 'triage lookup must not mutate its records');

  for (const invalid of ['unknown', '<script>', '', null, undefined, 3, 'constructor']) {
    assert.equal(emergencyEngineContext.triageDecision(records, invalid), null);
  }
  assert.equal(emergencyEngineContext.triageDecision(null, 'decision'), null);
  assert.equal(emergencyEngineContext.triageDecision(records.slice(0, 2), 'decision'), null, 'partial schemas are invalid');
  assert.equal(emergencyEngineContext.triageDecision([...records, records[0]], 'decision'), null, 'duplicate records are invalid');
  assert.equal(emergencyEngineContext.triageDecision([records[1], records[0], records[2]], 'decision'), null, 'canonical record order is required');
  assert.equal(emergencyEngineContext.triageDecision(records.map((record, index) => index === 0 ? { ...record, extra: 'bad' } : record), 'decision'), null);
  for (const field of triageFields) {
    const missing = records.map((record, index) => index === 0 ? Object.fromEntries(Object.entries(record).filter(([key]) => key !== field)) : record);
    assert.equal(emergencyEngineContext.triageDecision(missing, 'decision'), null, `missing ${field} must fail closed`);
  }
  for (const field of ['label', 'result', 'heading', 'guidance', 'action', 'href']) {
    const changed = records.map((record, index) => index === 0 ? { ...record, [field]: field === 'result' ? 'mandate' : 'Changed' } : record);
    assert.equal(emergencyEngineContext.triageDecision(changed, 'decision'), null, `changed canonical ${field} must fail closed`);
  }
  assert.equal(emergencyEngineContext.triageDecision(records.map((record, index) => index === 0 ? { ...record, label: 4 } : record), 'decision'), null);
});

check('Emergency Room publishes exact triage records, authored panels, and complete visible fallback', () => {
  const records = extractEmergencyDataIsland(emergencyHtml);
  assert.deepEqual(records, approvedTriageRecords);
  const triage = extractSectionByAttribute(emergencyHtml, 'data-emergency-triage');
  assert.ok(triage, 'Emergency triage section is missing');

  const panels = [...triage.matchAll(/<article\b([^>]*\bdata-triage-result="([^"]+)"[^>]*)>([\s\S]*?)<\/article>/g)];
  assert.equal(panels.length, approvedTriageRecords.length);
  assert.deepEqual(panels.map((panel) => panel[2]), approvedTriageRecords.map((record) => record.id));
  for (const [index, panel] of panels.entries()) {
    const record = approvedTriageRecords[index];
    assert.match(panel[1], new RegExp(`\\bdata-triage-result-kind="${record.result}"`));
    assert.match(panel[1], /\baria-hidden="true"/);
    assert.match(panel[1], /\binert(?:\s|$|="")/);
    assert.equal(textOf(panel[3].match(/<[^>]+\bdata-triage-panel-label[^>]*>([\s\S]*?)<\//)?.[1] || ''), record.label);
    assert.equal(textOf(panel[3].match(/<[^>]+\bdata-triage-panel-heading[^>]*>([\s\S]*?)<\//)?.[1] || ''), record.heading);
    assert.equal(textOf(panel[3].match(/<[^>]+\bdata-triage-panel-guidance[^>]*>([\s\S]*?)<\//)?.[1] || ''), record.guidance);
    const link = panel[3].match(/<a\b([^>]*\bdata-triage-panel-action[^>]*)>([\s\S]*?)<\/a>/);
    assert.ok(link, `${record.id} authored panel action is missing`);
    assert.equal(textOf(link[2]), record.action);
    assert.match(link[1], new RegExp(`\\bhref="${escapeRegex(record.href)}"`));
    if (record.id === 'decision') {
      assert.match(link[1], /\btarget="_blank"/);
      assert.match(link[1], /\brel="noopener"/);
    } else {
      assert.doesNotMatch(link[1], /\btarget=|\brel=/);
    }
  }

  const fallback = triage.match(/<ol\b([^>]*\bdata-triage-fallback[^>]*)>([\s\S]*?)<\/ol>/);
  assert.ok(fallback, 'complete authored triage fallback is missing');
  assert.doesNotMatch(fallback[1], /\bhidden\b/);
  assert.match(fallback[1], /\bdata-dock-protect\b/);
  const fallbackRecords = [...fallback[2].matchAll(/<li\b[^>]*\bdata-triage-fallback-record="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(fallbackRecords.length, approvedTriageRecords.length);
  assert.deepEqual(fallbackRecords.map((record) => record[1]), approvedTriageRecords.map((record) => record.id));
  for (const [index, fallbackRecord] of fallbackRecords.entries()) {
    const record = approvedTriageRecords[index];
    assert.equal(textOf(fallbackRecord[2].match(/<[^>]+\bdata-triage-fallback-label[^>]*>([\s\S]*?)<\//)?.[1] || ''), record.label);
    assert.equal(textOf(fallbackRecord[2].match(/<[^>]+\bdata-triage-fallback-result[^>]*>([\s\S]*?)<\//)?.[1] || ''), record.heading);
    assert.equal(textOf(fallbackRecord[2].match(/<[^>]+\bdata-triage-fallback-guidance[^>]*>([\s\S]*?)<\//)?.[1] || ''), record.guidance);
    const action = fallbackRecord[2].match(/<a\b([^>]*\bdata-triage-fallback-action[^>]*)>([\s\S]*?)<\/a>/);
    assert.ok(action, `${record.id} fallback action is missing`);
    assert.equal(textOf(action[2]), record.action);
    assert.match(action[1], new RegExp(`\\bhref="${escapeRegex(record.href)}"`));
    if (record.id === 'decision') {
      assert.match(action[1], /\btarget="_blank"/);
      assert.match(action[1], /\brel="noopener"/);
    } else {
      assert.doesNotMatch(action[1], /\btarget=|\brel=/);
    }
  }
});

check('Emergency triage controls and shared stage are author-hidden, accessible, neutral, and canonical', () => {
  const triage = extractSectionByAttribute(emergencyHtml, 'data-emergency-triage');
  assert.match(triage, /<div\b(?=[^>]*\bdata-triage-interactive)(?=[^>]*\bhidden(?:\s|>|=""))(?=[^>]*\bdata-dock-protect)[^>]*>/);
  assert.match(triage, /<div\b(?=[^>]*\brole="group")(?=[^>]*\baria-labelledby="emergency-triage-title")[^>]*>/);
  const buttons = [...triage.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].filter((match) => /\bdata-triage-option=/.test(match[1]));
  assert.equal(buttons.length, approvedTriageRecords.length);
  assert.deepEqual(buttons.map((button) => button[1].match(/\bdata-triage-option="([^"]+)"/)?.[1]), approvedTriageRecords.map((record) => record.id));
  for (const [index, button] of buttons.entries()) {
    const record = approvedTriageRecords[index];
    assert.match(button[1], /\btype="button"/);
    assert.match(button[1], /\baria-pressed="false"/);
    assert.match(button[1], /\baria-controls="emergency-triage-stage"/);
    assert.match(button[1], new RegExp(`\\bid="triage-option-${record.id}"`));
    assert.ok(button[1].includes('nc-instrument__option'));
    assert.ok(textOf(button[2]).includes(record.label));
    assert.match(button[2], /\bdata-triage-cue\b[^>]*\bhidden\b|\bhidden\b[^>]*\bdata-triage-cue\b/);
    assert.match(button[2], /<span\b(?=[^>]*\bdata-triage-cue\b)(?=[^>]*\baria-hidden="true")[^>]*>/, 'selected text-and-shape cue must not mutate the native button name');
  }
  assert.equal(buttons.filter((button) => /\baria-pressed="true"/.test(button[1])).length, 0);
  assert.ok(hasMinimumPixelHeight(emergencyHtml, '.triage-option', 44), 'route control target must be at least 44px');

  const stageOpen = triage.match(/<div\b(?=[^>]*\bdata-triage-stage)(?=[^>]*\bid="emergency-triage-stage")(?=[^>]*\brole="region")(?=[^>]*\baria-labelledby="emergency-triage-stage-title")(?=[^>]*\bdata-dock-protect)[^>]*>/)?.[0];
  assert.ok(stageOpen, 'triage needs one normally named, dock-protected shared region');
  assert.doesNotMatch(stageOpen, /aria-live|aria-atomic/);
  assert.match(triage, /id="emergency-triage-stage-title"[^>]*>\s*Choose the boundary that matches your own question\.\s*</);
  assert.match(triage, /<div\b(?=[^>]*\bdata-triage-neutral)(?=[^>]*\baria-hidden="false")[^>]*>/);
  assert.match(triage, /<p\b(?=[^>]*\bdata-triage-announcer)(?=[^>]*\brole="status")(?=[^>]*\baria-live="polite")(?=[^>]*\baria-atomic="true")[^>]*>\s*<\/p>/);
});

check('Emergency Room preserves its complete cinematic hero, metadata, shell, footer, and script order', () => {
  assert.match(emergencyHtml, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/emergency-room\/">/);
  assert.match(emergencyHtml, /"@type":"Service"/);
  assert.match(emergencyHtml, /src="\/assets\/img\/hero\/emergency-room-1440\.jpg"/);
  assert.match(emergencyHtml, /<h1\b(?=[^>]*\bclass="[^"]*\bcine-h1\b[^"]*")[^>]*>Bring me the business problem <span class="lift">you cannot stop thinking about\.<\/span><\/h1>/);
  assert.match(emergencyHtml, /The employee\. The revenue dip\. The opportunity\. The offer that is not working\. The decision you keep circling because you cannot afford to get it wrong\. A focused 60-minute strategy session designed to identify what is actually happening, determine the move, and create a practical path forward\./);
  assert.match(emergencyHtml, /href="https:\/\/calendly\.com\/nickcavuoto\/the-emergency-room-60-minute-session" target="_blank" rel="noopener">Book The Emergency Room<\/a>/);
  assert.match(emergencyHtml, /60 minutes &middot; One focused session &middot; Direct with Nick &middot; Booking confirms by email with one prep question\./);
  assert.match(emergencyHtml, /alt="Nick Cavuoto seated in low light, focused\."/);
  assert.match(emergencyHtml, /<footer class="site-footer" id="contact">/);
  assert.match(emergencyHtml, /See what others miss\. Move what matters\./);
  assert.deepEqual(extractScriptSources(emergencyHtml), [
    '/assets/js/menu.js?v=20260812',
    '/assets/js/emergency-triage.js?v=20260812',
    '/assets/js/route-context.js?v=20260812',
    '/assets/js/enhance.js?v=20260812',
    '/assets/js/conversion-dock.js?v=20260812'
  ]);
  assert.equal(new Set(idsIn(emergencyHtml)).size, idsIn(emergencyHtml).length, 'Emergency Room contains duplicate IDs');
});

check('Decision loop, four-part brief, and grouped symptom ledger preserve every approved sentence once', () => {
  const loop = extractSectionByAttribute(emergencyHtml, 'data-emergency-loop');
  assert.ok(loop, 'decision-pressure loop is missing');
  assert.match(loop, /\bdecision-loop\b/);
  const questionIds = ['hire', 'price', 'opportunity', 'stop'];
  const questions = [...loop.matchAll(/<[^>]+\bdata-decision-question="([^"]+)"[^>]*>([\s\S]*?)<\//g)];
  assert.deepEqual(questions.map((question) => question[1]), questionIds);
  assert.deepEqual(questions.map((question) => textOf(question[2])), decisionPressureStatements.slice(4, 8));
  const loopText = textOf(loop);
  for (const statement of decisionPressureStatements) assert.equal(countText(loopText, statement), 1, `decision-pressure sentence must appear once: ${statement}`);

  const brief = extractSectionByAttribute(emergencyHtml, 'data-emergency-brief');
  assert.ok(brief, 'decision brief is missing');
  assert.match(brief, /\bdecision-brief\b/);
  const fields = [...brief.matchAll(/<article\b[^>]*\bdata-brief-field="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.deepEqual(fields.map((field) => field[1]), approvedDecisionBrief.map((field) => field.id));
  for (const [index, field] of fields.entries()) {
    const approved = approvedDecisionBrief[index];
    assert.equal(textOf(field[2].match(/<[^>]+\bdata-brief-number[^>]*>([\s\S]*?)<\//)?.[1] || ''), approved.number);
    assert.equal(textOf(field[2].match(/<[^>]+\bdata-brief-heading[^>]*>([\s\S]*?)<\//)?.[1] || ''), approved.heading);
    assert.equal(textOf(field[2].match(/<[^>]+\bdata-brief-description[^>]*>([\s\S]*?)<\//)?.[1] || ''), approved.description);
  }
  assert.equal(countText(textOf(brief), 'The business remains yours. The decision remains yours. But you will not leave wondering what I think.'), 1);

  const ledger = extractSectionByAttribute(emergencyHtml, 'data-emergency-symptoms');
  assert.ok(ledger, 'symptom ledger is missing');
  assert.match(ledger, /\bsymptom-ledger\b/);
  const groups = [...ledger.matchAll(/<article\b[^>]*\bdata-symptom-group="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.deepEqual(groups.map((group) => group[1]), approvedSymptomGroups.map((group) => group.id));
  for (const [index, group] of groups.entries()) {
    const approved = approvedSymptomGroups[index];
    assert.equal(textOf(group[2].match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1] || ''), approved.label);
    assert.deepEqual([...group[2].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((item) => textOf(item[1])), approved.symptoms);
  }
  const allSymptoms = approvedSymptomGroups.flatMap((group) => group.symptoms);
  for (const symptom of allSymptoms) assert.equal(countText(textOf(ledger), symptom), 1, `symptom must appear once: ${symptom}`);
  assert.equal(countText(textOf(ledger), 'You do not need to know how to describe the problem perfectly. Bring the mess. The mess contains the pattern.'), 1);
});

check('The 60-minute movement and authority boundary preserve complete source copy without invented timing', () => {
  const sequence = extractSectionByAttribute(emergencyHtml, 'data-emergency-sequence');
  assert.ok(sequence, '60-minute sequence is missing');
  assert.match(sequence, /\bsession-movement\b/);
  const phases = [...sequence.matchAll(/<article\b[^>]*\bdata-session-phase="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.deepEqual(phases.map((phase) => phase[1]), approvedSessionPhases.map((phase) => phase.id));
  for (const [index, phase] of phases.entries()) {
    const approved = approvedSessionPhases[index];
    assert.equal(textOf(phase[2].match(/<[^>]+\bdata-phase-label[^>]*>([\s\S]*?)<\//)?.[1] || ''), approved.label);
    assert.equal(textOf(phase[2].match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1] || ''), approved.heading);
    assert.equal(textOf(phase[2].match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] || ''), approved.description);
  }
  assert.equal(countText(textOf(sequence), 'You leave with clarity you can use. Not a larger list. A decision. A direction. A move.'), 1);
  assert.doesNotMatch(textOf(sequence), /\b(?:5|10|15|20|25|30|45|50|55)\s*minutes?\b|\b\d+%\b/i);

  const fit = extractSectionByAttribute(emergencyHtml, 'data-emergency-fit');
  assert.ok(fit, 'authority and readiness boundary is missing');
  assert.match(fit, /\bfit-boundary\b/);
  assert.equal(countText(textOf(fit), 'You are a business owner or leader with a real business and a real decision, prepared to share full context, who wants an honest read rather than reassurance, and is willing to act when the move becomes clear.'), 1);
  assert.equal(countText(textOf(fit), 'Someone looking for general motivation, free consulting disguised as a fit call, who has no authority to act, or who collects advice without implementing it. Not a substitute for legal, tax, medical, or licensed financial advice.'), 1);
});

check('Emergency FAQ and direct close preserve native answers, policy, and every approved destination', () => {
  const faq = extractSectionByAttribute(emergencyHtml, 'data-emergency-faq');
  const details = [...faq.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)];
  assert.equal(details.length, emergencyFaqAnswers.length);
  assert.deepEqual(details.map((detail) => textOf(detail[1].match(/<summary[^>]*>([\s\S]*?)<\/summary>/)?.[1] || '')), emergencyFaqAnswers.map(([question]) => question));
  assert.deepEqual(details.map((detail) => textOf(detail[1].match(/<div\b[^>]*\bclass="[^"]*\ba\b[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '')), emergencyFaqAnswers.map(([, answer]) => answer));
  assert.match(faq, /href="\/fractional-executive\/"/);
  assert.match(faq, /href="\/owners-bottleneck-score\/"/);
  assert.match(faq, /href="\/contact\/"/);

  const close = extractSectionByAttribute(emergencyHtml, 'data-emergency-close');
  assert.ok(close, 'direct close is missing');
  assert.match(close, /\bfinal-close\b/);
  assert.equal(countText(textOf(close), 'Stop carrying the decision in circles.'), 1);
  assert.equal(countText(textOf(close), 'Bring the problem. Leave with the move.'), 1);
  assert.match(close, /href="https:\/\/calendly\.com\/nickcavuoto\/the-emergency-room-60-minute-session" target="_blank" rel="noopener">Book The Emergency Room<\/a>/);
  assert.match(close, /href="\/contact\/">Ask a question first<\/a>/);
  assert.match(textOf(close), /60 minutes · One focused session · Booking confirms by email; reschedule or cancel anytime from your confirmation\./);

  const main = emergencyHtml.match(/<main\b[\s\S]*?<\/main>/)?.[0] || '';
  const mainText = textOf(main);
  assert.match(mainText, /60 minutes/i);
  assert.doesNotMatch(mainText, /90 minutes/i);
  assert.doesNotMatch(main, /\$\s*\d|€\s*\d|£\s*\d|"price"\s*:|priceCurrency|itemprop="price"/i);
  assert.equal((mainText.match(/guarantee/gi) || []).length, 2, 'only the preserved FAQ question and non-guarantee answer may use guarantee language');
  assert.doesNotMatch(main, /data-sx-lens-open/);
  for (const destination of ['/fractional-executive/', '/disclaimer/', '/owners-bottleneck-score/', '/contact/']) assert.match(main, new RegExp(`href="${escapeRegex(destination)}"`));
});

check('Emergency Room protects meaningful surfaces without suppressing section transition space', () => {
  const hero = emergencyHtml.match(/<section\b[^>]*\bclass="[^"]*\bcine-hero\b[^"]*"[^>]*>([\s\S]*?)<\/section>/)?.[0] || '';
  assert.ok(hero, 'Emergency Room hero is missing');
  for (const className of ['cine-h1', 'cine-lede', 'cine-ctas', 'meta-line', 'cine-mobile-media']) {
    assert.match(hero, new RegExp(`<[^>]+(?=[^>]*\\bclass="[^"]*\\b${className}\\b[^"]*")(?=[^>]*\\bdata-dock-protect\\b)[^>]*>`), `${className} must suppress the dock when its meaningful surface overlaps`);
  }
  assert.doesNotMatch(hero.match(/^<section\b[^>]*>/)?.[0] || '', /\bdata-dock-protect\b/);
  for (const wrapper of [...hero.matchAll(/<div\b[^>]*\bclass="[^"]*\b(?:shell|cine-inner)\b[^"]*"[^>]*>/g)]) {
    assert.doesNotMatch(wrapper[0], /\bdata-dock-protect\b/, 'hero layout wrappers must remain dock-eligible');
  }

  const sections = [
    ['data-emergency-loop', 'decision-loop'],
    ['data-emergency-brief', 'decision-brief'],
    ['data-emergency-symptoms', 'symptom-ledger'],
    ['data-emergency-triage', 'triage-interactive'],
    ['data-emergency-sequence', 'session-movement'],
    ['data-emergency-fit', 'fit-boundary'],
    ['data-emergency-faq', 'faq'],
    ['data-emergency-close', 'final-close']
  ];
  for (const [attribute, surfaceClass] of sections) {
    const section = extractSectionByAttribute(emergencyHtml, attribute);
    assert.ok(section, `${attribute} section is missing`);
    assert.doesNotMatch(section.match(/^<section\b[^>]*>/)?.[0] || '', /\bdata-dock-protect\b/, `${attribute} root must remain dock-eligible`);
    assert.match(section, new RegExp(`<[^>]+(?=[^>]*\\bclass="[^"]*\\b${escapeRegex(surfaceClass)}\\b[^"]*")(?=[^>]*\\bdata-dock-protect\\b)[^>]*>`), `${surfaceClass} meaningful surface must be protected`);
    for (const shell of [...section.matchAll(/<div\b[^>]*\bclass="[^"]*\bshell\b[^"]*"[^>]*>/g)]) assert.doesNotMatch(shell[0], /\bdata-dock-protect\b/);
  }
  const triage = extractSectionByAttribute(emergencyHtml, 'data-emergency-triage');
  assert.match(triage, /<div\b(?=[^>]*\bdata-triage-interactive)(?=[^>]*\bdata-dock-protect)[^>]*>/);
  assert.match(triage, /<div\b(?=[^>]*\bdata-triage-stage)(?=[^>]*\bdata-dock-protect)[^>]*>/);
  assert.match(triage, /<ol\b(?=[^>]*\bdata-triage-fallback)(?=[^>]*\bdata-dock-protect)[^>]*>/);
});

check('Emergency CSS preserves source order, stable geometry, focus, type, and reduced motion without medical theater', () => {
  const groupRule = emergencyHtml.match(/\.triage-options\s*\{([^}]*)\}/s)?.[1] || '';
  assert.match(groupRule, /grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/);
  assert.doesNotMatch(groupRule, /grid-template-areas|grid-auto-flow:\s*column|\border\s*:/);
  assert.match(emergencyHtml, /@media \(max-width:\s*760px\)[\s\S]*?\.triage-options\s*\{[^}]*grid-template-columns:\s*1fr/s);
  assert.match(emergencyHtml, /\.triage-option__cue\[hidden\]\s*\{[^}]*display:\s*none/s);
  assert.match(emergencyHtml, /\.triage-option__cue\s*\{[^}]*position:\s*absolute/s);
  assert.match(emergencyHtml, /\.triage-option\.is-selected/);
  assert.match(emergencyHtml, /\.triage-option:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--signal-hover\)/s, 'Emergency triage focus must resolve to the established visible signal token');
  assert.doesNotMatch(emergencyHtml, /\.triage-option:focus-visible\s*\{[^}]*var\(--focus-ring\)/s, 'Emergency triage may not reference an undefined focus token');
  assert.match(emergencyHtml, /\.triage-option\[aria-pressed="true"\]::before\s*\{[^}]*content:\s*none/s, 'Emergency triage must keep its authored button label stable when the shared instrument state changes');
  assert.match(emergencyHtml, /\.triage-stage__stack\s*\{[^}]*display:\s*grid/s);
  assert.match(emergencyHtml, /\.triage-neutral,\s*\.triage-result\s*\{[^}]*grid-area:\s*1\s*\/\s*1/s);
  assert.match(emergencyHtml, /\.triage-result\[aria-hidden="true"\]\s*\{[^}]*visibility:\s*hidden/s);
  assert.match(emergencyHtml, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.triage-option[\s\S]*?transition:\s*none/s);
  assert.doesNotMatch(emergencyHtml, /font-style:\s*italic|<em\b/i);
  const fontFamilies = [...emergencyHtml.matchAll(/font-family:\s*([^;}]+)/gi)].map((match) => match[1].trim());
  for (const family of fontFamilies) assert.match(family, /^var\(--font-(?:sans|display)\)$/);
  const bad43 = emergencyHtml.replace(/(\.triage-option\s*\{[^}]*min-height:\s*)\d+(?:\.\d+)?px/s, '$1' + '43px');
  const good44 = emergencyHtml.replace(/(\.triage-option\s*\{[^}]*min-height:\s*)\d+(?:\.\d+)?px/s, '$1' + '44px');
  assert.equal(hasMinimumPixelHeight(bad43, '.triage-option', 44), false);
  assert.equal(hasMinimumPixelHeight(good44, '.triage-option', 44), true);
  assert.doesNotMatch(emergencyHtml, /patient monitor|heart monitor|countdown|availability inventory|live queue|triage score|progress percentage|medical treatment|dashboard/i);
});

check('Emergency module adds no storage, network, scoring, diagnosis, personalization, or unsafe DOM', () => {
  assert.doesNotMatch(emergencySource, /\.innerHTML\s*=|insertAdjacentHTML|localStorage|sessionStorage|document\.cookie|fetch\s*\(|XMLHttpRequest|FormData|URLSearchParams|navigator\.sendBeacon/);
  assert.doesNotMatch(emergencySource, /history\.(?:pushState|replaceState)|location\.(?:assign|replace)|scrollIntoView|\.focus\s*\(/);
  assert.doesNotMatch(emergencySource, /\b(?:score|scoring|weighted|diagnos(?:is|tic)|personalized|assessment|recommendation engine|intake form|lead form|commercial value)\b/i);
  assert.match(emergencySource, /\.textContent\s*=/);
  assert.match(emergencySource, /new CustomEvent\('nc:experience'/);
  assert.match(dockSource, /'\/emergency-room\/'/);
});

check('Shoulder preserves its cinematic hero, metadata, schema, current menu state, and exact script order', () => {
  assert.match(shoulderHtml, /<title>Shoulder to Shoulder \| A Private Community for Business Owners<\/title>/);
  assert.match(shoulderHtml, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/shoulder-to-shoulder\/">/);
  assert.match(shoulderHtml, /"@type":"WebPage"[\s\S]*?"name":"Shoulder to Shoulder"/);
  assert.match(shoulderHtml, /shoulder-960\.avif 960w, \/assets\/img\/hero\/shoulder-1440\.avif 1440w/);
  assert.match(shoulderHtml, /shoulder-card-480\.avif 480w, \/assets\/img\/hero\/shoulder-card-768\.avif 768w/);
  assert.match(shoulderHtml, /<h1\b[^>]*>You may own the business\. <span class="lift">You do not have to carry it alone\.<\/span><\/h1>/);
  assert.match(shoulderHtml, /A private community for business owners who want honest perspective, strategic support, accountability, and a room where they do not have to explain why the weight is heavy\./);
  assert.match(shoulderHtml, /Founding member list &middot; prelaunch/);
  assert.match(shoulderHtml, /<div\b(?=[^>]*\bclass="[^"]*\bmotif--duo\b[^"]*")[^>]*>/);
  assert.equal((shoulderHtml.match(/aria-current="page"/g) || []).length, 1);
  assert.match(shoulderHtml, /<a href="\/shoulder-to-shoulder\/" class="menu-sub" aria-current="page">Shoulder to Shoulder<\/a>/);
  assert.doesNotMatch(shoulderHtml, /<a href="\/insights\/"[^>]*aria-current="page"/);
  assert.deepEqual(extractScriptSources(shoulderHtml), [
    '/assets/js/menu.js?v=20260812',
    '/assets/js/shoulder-interest.js?v=20260812',
    '/assets/js/route-context.js?v=20260812',
    '/assets/js/enhance.js?v=20260812',
    '/assets/js/conversion-dock.js?v=20260812'
  ]);
  assert.doesNotMatch(shoulderHtml, /data-reveal|\/assets\/js\/reveal\.js/);
  assert.equal(new Set(idsIn(shoulderHtml)).size, idsIn(shoulderHtml).length, 'Shoulder contains duplicate IDs');
});

check('Shoulder owner-isolation chapter preserves the exact narrative in three editorial beats', () => {
  const section = extractSectionByAttribute(shoulderHtml, 'data-owner-isolation');
  assert.ok(section, 'Owner-isolation section is missing');
  assert.match(section, /<article\b[^>]*\bclass="[^"]*\bnc-chapter\b[^"]*"[^>]*>/);
  assert.equal(textOf(section.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] || ''), 'Most owners have people around them. Very few have people they can tell the whole truth to.');
  const records = [...section.matchAll(/<div\b[^>]*\bdata-owner-beat="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g)];
  assert.deepEqual(records.map((record) => record[1]), shoulderOwnerBeats.map((beat) => beat.id));
  for (const [index, record] of records.entries()) {
    assert.equal(textOf(record[2].match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1] || ''), shoulderOwnerBeats[index].label);
    assert.equal(textOf(record[2].match(/<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1] || ''), shoulderOwnerBeats[index].text);
  }
  for (const beat of shoulderOwnerBeats) assert.equal(countText(textOf(section), beat.text), 1);
  assert.doesNotMatch(section, /<img\b|<picture\b|data-reveal/);
});

check('Shoulder private-room agenda is one exact six-row semantic ledger', () => {
  const section = extractSectionByAttribute(shoulderHtml, 'data-room-agenda');
  assert.ok(section, 'Private-room agenda section is missing');
  assert.equal(textOf(section.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] || ''), 'This is not another online business group.');
  assert.equal(countText(textOf(section), 'You do not need more notifications, more content you will never finish, or more people performing success while privately falling apart. Shoulder to Shoulder is designed to be a high-trust room, a place to bring:'), 1);
  const list = section.match(/<ol\b[^>]*\bdata-agenda-list\b[^>]*>([\s\S]*?)<\/ol>/)?.[1] || '';
  const rows = [...list.matchAll(/<li\b[^>]*\bdata-agenda-record="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(rows.length, 6);
  assert.deepEqual(rows.map((row) => textOf(row[2].match(/data-agenda-label[^>]*>([\s\S]*?)<\//)?.[1] || '')), shoulderAgenda.map(([label]) => label));
  assert.deepEqual(rows.map((row) => textOf(row[2].match(/<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1] || '')), shoulderAgenda.map(([, statement]) => statement));
  assert.doesNotMatch(section, /message counts?|thread controls?|notification dots?|online indicators?|unread badges?|message composer|live discussion state/i);
});

check('Shoulder designed-experience spine is visibly prelaunch-qualified and canonically ordered', () => {
  const section = extractSectionByAttribute(shoulderHtml, 'data-designed-experience');
  assert.ok(section, 'Designed-experience section is missing');
  assert.equal(textOf(section.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] || ''), 'What members should experience');
  assert.equal(countText(textOf(section), 'Prelaunch experience intent'), 1);
  const rows = [...section.matchAll(/<li\b[^>]*\bdata-experience="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.deepEqual(rows.map((row) => row[1]), shoulderExperiences.map(([term]) => term.toLowerCase()));
  assert.deepEqual(rows.map((row) => textOf(row[2].match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1] || '')), shoulderExperiences.map(([term]) => term));
  assert.deepEqual(rows.map((row) => textOf(row[2].match(/<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1] || '')), shoulderExperiences.map(([, description]) => description));
  assert.doesNotMatch(section, /progress|percent|gauge|meter|score|completed|member-reported/i);
});

check('Shoulder comparison exposes one fair accessible six-row table with exact aligned source content', () => {
  const section = extractSectionByAttribute(shoulderHtml, 'data-shoulder-comparison');
  assert.ok(section, 'Shoulder comparison section is missing');
  assert.match(section, /class="[^"]*\bnc-comparison\b/);
  assert.match(shoulderHtml, /\.comparison-wrap\s*\{[^}]*display:\s*block/s, 'Shoulder must neutralize the shared two-column comparison wrapper around its one semantic table');
  const tables = [...section.matchAll(/<table\b[^>]*\baria-label="Community versus Private 1:1 Advisory"[^>]*>([\s\S]*?)<\/table>/g)];
  assert.equal(tables.length, 1);
  const rows = [...tables[0][1].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)];
  assert.equal(rows.length, 6);
  assert.equal((rows[0][1].match(/<th\b[^>]*\bscope="col"[^>]*>/g) || []).length, 3);
  assert.deepEqual([...rows[0][1].matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map((cell) => textOf(cell[1])), ['Dimension', 'Shoulder to Shoulder', 'Private 1:1 Advisory']);
  for (const [index, expected] of shoulderComparison.entries()) {
    const row = rows[index + 1][1];
    assert.equal((row.match(/<th\b[^>]*\bscope="row"[^>]*>/g) || []).length, 1);
    assert.equal((row.match(/<td\b[^>]*>/g) || []).length, 2);
    assert.deepEqual([
      textOf(row.match(/<th\b[^>]*>([\s\S]*?)<\/th>/)?.[1] || ''),
      ...[...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((cell) => textOf(cell[1]))
    ], expected);
  }
  assert.match(section, /Shoulder to Shoulder does not replace <a href="\/private-advisory\/"[^>]*>private advisory<\/a>\. It creates a place for owners who need a strong room around them\./);
  assert.doesNotMatch(section, /recommended|best value|check versus|pricing|price|\u2713|\u2715/i);
});

check('Shoulder fit boundary and semantic quote pause preserve exact truth without competing motion', () => {
  const fit = extractSectionByAttribute(shoulderHtml, 'data-shoulder-fit');
  assert.ok(fit, 'Shoulder fit section is missing');
  assert.equal(textOf(fit.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] || ''), 'Fit');
  assert.deepEqual([...fit.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)].map((heading) => textOf(heading[1])), ['Who this is for', 'Who it is not for']);
  assert.deepEqual([...fit.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((paragraph) => textOf(paragraph[1])), [
    'Owners with customers, revenue, and real responsibility who are willing to tell the truth, value accountability, and want a high-trust community rather than a large audience.',
    'Someone looking for quick leads from other members, who performs success and avoids honesty, or wants unlimited private access to Nick at a community price.'
  ]);
  const pause = extractSectionByAttribute(shoulderHtml, 'data-quote-pause');
  assert.ok(pause, 'Quote-pause section is missing');
  assert.match(pause, /<figure\b(?=[^>]*\bclass="[^"]*\bnc-pause\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/);
  assert.match(shoulderHtml, /\[data-quote-pause\]\s*\{[^}]*padding-block:\s*0/s, 'Quote section padding must move inside the protected semantic frame');
  assert.match(shoulderHtml, /\.pause \.shell\s*\{[^}]*width:\s*100%/s, 'Quote shell must not shrink-wrap the protected frame');
  assert.match(shoulderHtml, /\.quote-frame\s*\{[^}]*width:\s*100%[^}]*min-height:\s*100vh/s, 'Protected quote frame must span the quiet viewport');
  assert.equal(countText(textOf(pause), '“The strongest person in the business should not have to be the most isolated person in the business.”'), 1);
  assert.match(pause, /<figcaption\b[^>]*>Nick Cavuoto<\/figcaption>/);
  assert.doesNotMatch(pause, /data-reveal|animation:|<button\b|<a\b/);
});

check('Shoulder founding board separates exact Confirmed and Open truths without pricing theater', () => {
  const section = shoulderHtml.match(/<section\b[^>]*\bid="founding-interest"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  assert.ok(section, 'Canonical founding-interest section is missing');
  const confirmed = section.match(/<div\b[^>]*\bdata-status="confirmed"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '';
  const open = section.match(/<div\b[^>]*\bdata-status="open"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '';
  assert.equal(countText(textOf(confirmed), 'Confirmed'), 1);
  assert.equal(countText(textOf(open), 'Open'), 1);
  assert.equal(countText(textOf(confirmed), 'What we can tell you now'), 1);
  assert.equal(countText(textOf(open), 'Still being decided'), 1);
  assert.deepEqual([...confirmed.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((item) => textOf(item[1])), shoulderConfirmed);
  assert.deepEqual([...open.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((item) => textOf(item[1])), shoulderOpen);
  assert.doesNotMatch(shoulderHtml, /[$£€]\s*\d|\bUSD\b|founding rate|discount|service fee|price range|schema\.org\/Price|"price"\s*:/i);
  assert.doesNotMatch(shoulderHtml, /coming soon|in progress|launch quarter|wait-?list capacity|progress bar|member dashboard|active members|recent activity|attendance|retention/i);
});

check('Shoulder authored form preserves Netlify discovery, durable identity, exact fields, receipts, and native fallback', () => {
  const form = extractFormByName(shoulderHtml, 'shoulder-to-shoulder');
  assert.ok(form, 'Shoulder authored form is missing');
  const open = form.match(/^<form\b[^>]*>/)?.[0] || '';
  for (const token of ['method="POST"', 'data-netlify="true"', 'netlify-honeypot="bot-field"', 'data-shoulder-interest', 'aria-busy="false"']) assert.ok(open.includes(token), `Shoulder form missing ${token}`);
  assert.doesNotMatch(open, /\saction=/i);
  assert.match(form, /<input type="hidden" name="form-name" value="shoulder-to-shoulder">/);
  assert.match(form, /<input name="bot-field" tabindex="-1" autocomplete="off">/);
  assert.match(form, /<label for="sts-name">Name <span class="opt">\(required\)<\/span><\/label><input id="sts-name" name="name" type="text" autocomplete="name" required>/);
  assert.match(form, /<label for="sts-email">Email address <span class="opt">\(required\)<\/span><\/label><input id="sts-email" name="email" type="email" autocomplete="email" required>/);
  assert.match(form, /<label for="sts-business">Business name <span class="opt">\(optional\)<\/span><\/label><input id="sts-business" name="business" type="text" autocomplete="organization">/);
  assert.match(form, /<div\b(?=[^>]*\brole="alert")(?=[^>]*\bdata-error)(?=[^>]*\bhidden)(?=[^>]*\btabindex="-1")[^>]*>Your request did not send\. Your entries are still here\. Please try again\.<\/div>/);
  assert.match(form, /<button\b(?=[^>]*\btype="submit")(?=[^>]*\bdata-submit)[^>]*><span data-submit-label>Join the Founding Member List<\/span>\s*<span(?=[^>]*\bdata-submit-arrow)(?=[^>]*\baria-hidden="true")[^>]*>&#8594;<\/span><\/button>/);
  const section = shoulderHtml.match(/<section\b[^>]*\bid="founding-interest"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  assert.match(section, /<div\b(?=[^>]*\brole="status")(?=[^>]*\bdata-success)(?=[^>]*\bdata-shoulder-success)(?=[^>]*\bhidden)(?=[^>]*\btabindex="-1")[^>]*>You&rsquo;re on the list\. We&rsquo;ll be in touch\.<\/div>/);
  assert.equal(countText(textOf(form), 'You’ll be among the first to hear final membership details, launch timing, and founding pricing. No obligation to join. We’ll only email you about Shoulder to Shoulder, and you can unsubscribe anytime.'), 1);
  assert.doesNotMatch(open, /\shidden(?:\s|>)/);
});

check('Shoulder canonical founding-interest anchor aligns across page, RouteContext, and shared fixtures', () => {
  assert.equal((shoulderHtml.match(/\bid="founding-interest"/g) || []).length, 1);
  assert.match(shoulderHtml, /href="#founding-interest" class="button button--primary"/);
  assert.match(routeContextSource, /'\/shoulder-to-shoulder\/':[\s\S]*?'#founding-interest',[\s\S]*?'anchor'/);
  assert.match(globalShellQaSource, /'\/shoulder-to-shoulder\/':[\s\S]*?'#founding-interest',[\s\S]*?'anchor'/);
  assert.match(conversionDockQaSource, /\['\/shoulder-to-shoulder\/', 'anchor', '#founding-interest'\]/);
  assert.match(shoulderHtml, /#founding-interest\s*\{[^}]*scroll-margin-top:\s*calc\(var\(--header-h\) \+ var\(--space-32\)\)/s, 'Founding target must clear the rendered fixed header');
  for (const source of [shoulderHtml, routeContextSource, globalShellQaSource, conversionDockQaSource]) assert.doesNotMatch(source, /#founding(?!-interest)/);
});

check('Shoulder protects only meaningful inner surfaces while section and layout transition space stays eligible', () => {
  for (const opening of shoulderHtml.matchAll(/<section\b[^>]*>/g)) assert.doesNotMatch(opening[0], /\bdata-dock-protect\b/);
  for (const shell of shoulderHtml.matchAll(/<div\b[^>]*\bclass="[^"]*\bshell\b[^"]*"[^>]*>/g)) assert.doesNotMatch(shell[0], /\bdata-dock-protect\b/);
  for (const wrapper of shoulderHtml.matchAll(/<(?:div|article)\b[^>]*\bclass="[^"]*\b(?:nc-chapter|nc-ledger|nc-comparison|section-head|owner-room|agenda-layout|experience-layout|fit-grid|founding-board)\b[^"]*"[^>]*>/g)) assert.doesNotMatch(wrapper[0], /\bdata-dock-protect\b/);
  const hero = shoulderHtml.match(/<section class="cine-hero"[\s\S]*?<\/section>/)?.[0] || '';
  for (const className of ['cine-mast', 'cine-h1', 'cine-lede', 'cine-ctas', 'status', 'cine-mobile-media']) {
    assert.match(hero, new RegExp(`<[^>]+(?=[^>]*\\bclass="[^"]*\\b${className}\\b[^"]*")(?=[^>]*\\bdata-dock-protect\\b)[^>]*>`));
  }
  const owner = extractSectionByAttribute(shoulderHtml, 'data-owner-isolation');
  assert.equal((owner.match(/data-owner-beat="[^"]+"[^>]*\bdata-dock-protect\b/g) || []).length, 3);
  const agenda = extractSectionByAttribute(shoulderHtml, 'data-room-agenda');
  assert.match(agenda, /<ol\b(?=[^>]*\bdata-agenda-list)(?=[^>]*\bdata-dock-protect)[^>]*>/);
  const experience = extractSectionByAttribute(shoulderHtml, 'data-designed-experience');
  assert.match(experience, /<ol\b(?=[^>]*\bdata-experience-spine)(?=[^>]*\bdata-dock-protect)[^>]*>/);
  const comparison = extractSectionByAttribute(shoulderHtml, 'data-shoulder-comparison');
  assert.match(comparison, /<table\b(?=[^>]*\bdata-dock-protect)[^>]*>/);
  const fit = extractSectionByAttribute(shoulderHtml, 'data-shoulder-fit');
  assert.equal((fit.match(/data-fit-column[^>]*\bdata-dock-protect\b/g) || []).length, 2);
  const founding = shoulderHtml.match(/<section\b[^>]*\bid="founding-interest"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  assert.match(founding, /<div\b(?=[^>]*\bclass="[^"]*\bfounding-head\b[^"]*")(?=[^>]*\bdata-dock-protect)[^>]*>/);
  assert.match(founding, /<div\b(?=[^>]*\bdata-status-board)(?=[^>]*\bdata-dock-protect)[^>]*>/);
  assert.match(founding, /<form\b(?=[^>]*\bdata-shoulder-interest)(?=[^>]*\bdata-dock-protect)[^>]*>/);
  const faq = extractSectionByAttribute(shoulderHtml, 'data-shoulder-faq');
  assert.match(faq, /<div\b(?=[^>]*\bdata-faq-ledger)(?=[^>]*\bdata-dock-protect)[^>]*>/);
  const protectedDims = shoulderHtml.match(/<span class="dim" data-dock-protect>/g) || [];
  assert.ok(protectedDims.length >= 3, 'Overhanging muted heading spans must protect their own boxes');
});

check('Shoulder route CSS preserves heading, target, focus, responsive, type, and reduced-motion contracts', () => {
  assert.equal((shoulderHtml.match(/<h1\b/g) || []).length, 1);
  const headings = [...shoulderHtml.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((heading) => textOf(heading[1]));
  for (const heading of [
    'Most owners have people around them. Very few have people they can tell the whole truth to.',
    'This is not another online business group.',
    'What members should experience',
    'How this differs from Private 1:1 Advisory.',
    'Fit',
    'Ownership may be personal. It does not have to be solitary.',
    'FAQ'
  ]) assert.ok(headings.includes(heading), `Missing real H2: ${heading}`);
  assert.match(shoulderHtml, /#founding-interest\s*\{[^}]*scroll-margin-top:/s);
  assert.match(shoulderHtml, /\.sform input,\s*\.sform \[data-submit\]\s*\{[^}]*min-height:\s*44px/s);
  assert.match(shoulderHtml, /\.sform input:focus-visible,[\s\S]*?\.faq summary:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--signal-hover\)/s);
  assert.match(shoulderHtml, /@media \(max-width:\s*699px\)[\s\S]*?\.comparison-table[\s\S]*?display:\s*block/s);
  assert.match(shoulderHtml, /@media \(max-width:\s*699px\)[\s\S]*?\.owner-room[\s\S]*?grid-template-columns:\s*1fr/s);
  assert.match(shoulderHtml, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.faq \.plus[\s\S]*?transition:\s*none/s);
  assert.doesNotMatch(shoulderHtml, /font-style:\s*italic|<em\b|<i\b/i);
  const weights = [...shoulderHtml.matchAll(/font:\s*(\d{3})\s/g)].map((match) => Number(match[1]));
  for (const weight of weights) assert.ok([300, 400, 500].includes(weight), `Unapproved Shoulder weight ${weight}`);
  const fontFamilies = [...shoulderHtml.matchAll(/font-family:\s*([^;}]+)/gi)].map((match) => match[1].trim());
  for (const family of fontFamilies) assert.match(family, /^(?:inherit|var\(--font-(?:sans|display)\))$/);
  assert.doesNotMatch(shoulderHtml, /min-width:\s*(?:[4-9]\d{2}|\d{4,})px/);
});

class FakeClassList {
  constructor() { this.values = new Set(); }
  add(...names) { names.forEach((name) => this.values.add(name)); }
  remove(...names) { names.forEach((name) => this.values.delete(name)); }
  toggle(name, force) {
    if (force === undefined) force = !this.values.has(name);
    if (force) this.values.add(name); else this.values.delete(name);
    return force;
  }
  contains(name) { return this.values.has(name); }
}

class FakeElement {
  constructor(attributes = {}, text = '') {
    this.attributes = new Map(Object.entries(attributes).map(([name, value]) => [name, String(value)]));
    this.classList = new FakeClassList();
    this.hidden = false;
    this.textContent = text;
    this.focusCalls = 0;
    this.scrollCalls = 0;
  }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  removeAttribute(name) { this.attributes.delete(name); }
  set innerHTML(_value) { throw new Error('advisory module may not construct authored content with innerHTML'); }
  focus() { this.focusCalls += 1; }
  scrollIntoView() { this.scrollCalls += 1; }
}

class FakeAdvisoryButton extends FakeElement {
  constructor(pressure, pressed = false) {
    super({
      id: `advisory-control-${pressure.id}`,
      'data-advisory-pressure': pressure.id,
      'aria-pressed': String(pressed),
      'aria-controls': 'advisory-detail',
      type: 'button'
    }, pressure.name);
    this.cue = new FakeElement({ 'data-advisory-cue': '' });
    this.cue.hidden = true;
  }
  querySelector(selector) { return selector === '[data-advisory-cue]' ? this.cue : null; }
  closest(selector) { return selector === '[data-advisory-pressure]' ? this : null; }
}

class FakeFallbackRecord extends FakeElement {
  constructor(pressure) {
    super({ 'data-advisory-fallback-record': pressure.id });
    this.name = new FakeElement({ 'data-advisory-fallback-name': '' }, pressure.name);
    this.description = new FakeElement({ 'data-advisory-fallback-description': '' }, pressure.description);
    this.neighbors = pressure.adjacent.map((neighborId) => {
      const neighbor = approvedPressures.find((candidate) => candidate.id === neighborId);
      return new FakeElement({ 'data-advisory-fallback-neighbor': neighborId }, neighbor.name);
    });
  }
  querySelector(selector) {
    if (selector === '[data-advisory-fallback-name]') return this.name;
    if (selector === '[data-advisory-fallback-description]') return this.description;
    return null;
  }
  querySelectorAll(selector) { return selector === '[data-advisory-fallback-neighbor]' ? this.neighbors : []; }
}

class FakeAdvisoryStage extends FakeElement {
  constructor() {
    super({ id: 'advisory-detail', 'data-advisory-detail': '', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
    this.title = new FakeElement({ 'data-advisory-detail-title': '' }, 'No pressure selected');
    this.description = new FakeElement({ 'data-advisory-detail-description': '' }, 'Choose any area to inspect the authored connections. This does not diagnose your business or define an engagement.');
    this.neighbors = [
      new FakeElement({ 'data-advisory-detail-neighbor': 'first' }, 'Every area remains available.'),
      new FakeElement({ 'data-advisory-detail-neighbor': 'second' }, 'Any of the other areas may matter.')
    ];
  }
  querySelector(selector) {
    if (selector === '[data-advisory-detail-title]') return this.title;
    if (selector === '[data-advisory-detail-description]') return this.description;
    return null;
  }
  querySelectorAll(selector) { return selector === '[data-advisory-detail-neighbor]' ? this.neighbors : []; }
}

class FakeAdvisoryRoot extends FakeElement {
  constructor(options = {}) {
    super({ 'data-advisory-map': '' });
    this.interactive = new FakeElement({ 'data-advisory-interactive': '' });
    this.interactive.hidden = options.interactiveHidden !== false;
    this.fallback = new FakeElement({ 'data-advisory-fallback': '' });
    this.stage = new FakeAdvisoryStage();
    this.buttons = approvedPressures.map((pressure, index) => new FakeAdvisoryButton(pressure, options.selectedIndex === index));
    this.fallbackRecords = approvedPressures.map((pressure) => new FakeFallbackRecord(pressure));
    if (Number.isInteger(options.omitButton)) this.buttons.splice(options.omitButton, 1);
    if (Number.isInteger(options.omitFallback)) this.fallbackRecords.splice(options.omitFallback, 1);
    if (Number.isInteger(options.missingCue)) this.buttons[options.missingCue].cue = null;
    if (options.badFallbackName) this.fallbackRecords[0].name.textContent = 'Changed';
    if (options.badFallbackDescription) this.fallbackRecords[0].description.textContent = 'Changed';
    if (options.badFallbackNeighbor) this.fallbackRecords[0].neighbors[0].textContent = 'Changed';
    if (options.missingStageField === 'description') this.stage.description = null;
    if (options.missingStageField === 'neighbors') this.stage.neighbors.pop();
    this.listeners = new Map();
  }
  querySelector(selector) {
    if (selector === '[data-advisory-interactive]') return this.interactive;
    if (selector === '[data-advisory-fallback]') return this.fallback;
    if (selector === '[data-advisory-detail]') return this.stage;
    return null;
  }
  querySelectorAll(selector) {
    if (selector === '[data-advisory-pressure]') return this.buttons;
    if (selector === '[data-advisory-fallback-record]') return this.fallbackRecords;
    return [];
  }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  click(target) {
    for (const listener of this.listeners.get('click') || []) listener({ target });
  }
}

class FakeCustomEvent {
  constructor(type, options = {}) { this.type = type; this.detail = options.detail; }
}

const shoulderAuthoredFormFixture = extractFormByName(shoulderHtml, 'shoulder-to-shoulder');
const shoulderTransformedFormFixture = shoulderAuthoredFormFixture
  .replace(/\sdata-netlify="true"/, '')
  .replace(/\snetlify-honeypot="bot-field"/, '');

class FakeShoulderControl extends FakeElement {
  constructor(attributes, value = '') {
    super(attributes);
    this.value = value;
    this.defaultValue = value;
    this.required = Object.prototype.hasOwnProperty.call(attributes, 'required');
    this.disabled = false;
  }
  checkValidity() {
    if (this.required && !String(this.value).trim()) return false;
    if (this.getAttribute('type') === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(this.value))) return false;
    return true;
  }
}

class FakeShoulderSubmit extends FakeElement {
  constructor(options = {}) {
    super({ type: 'submit', 'data-submit': '' });
    this.disabled = false;
    this.label = options.missingLabel ? null : new FakeElement({ 'data-submit-label': '' }, 'Join the Founding Member List');
    this.arrow = options.missingArrow ? null : new FakeElement({ 'data-submit-arrow': '', 'aria-hidden': 'true' }, '→');
  }
  querySelector(selector) {
    if (selector === '[data-submit-label]') return this.label;
    if (selector === '[data-submit-arrow]') return this.arrow;
    return null;
  }
}

class FakeShoulderReceipt extends FakeElement {
  constructor(attributes, text, documentRef) {
    super(attributes, text);
    this.documentRef = documentRef;
    this.hidden = true;
  }
  focus() {
    super.focus();
    this.documentRef.activeElement = this;
  }
}

class FakeShoulderForm extends FakeElement {
  constructor(fixture, options, documentRef) {
    const opening = fixture.match(/^<form\b[^>]*>/)?.[0] || '';
    super({
      name: options.badName ? 'changed' : opening.match(/\bname="([^"]+)"/)?.[1] || '',
      method: options.badMethod ? 'GET' : opening.match(/\bmethod="([^"]+)"/)?.[1] || '',
      ...(opening.includes('data-shoulder-interest') && !options.missingDataHook ? { 'data-shoulder-interest': '' } : {}),
      'aria-busy': options.badBusyAuthor ? 'true' : opening.match(/\baria-busy="([^"]+)"/)?.[1] || ''
    });
    if (opening.includes('data-netlify="true"')) this.setAttribute('data-netlify', 'true');
    if (opening.includes('netlify-honeypot="bot-field"')) this.setAttribute('netlify-honeypot', 'bot-field');
    this.hidden = false;
    this.listeners = new Map();
    this.resetCalls = 0;
    this.throwSerialization = Boolean(options.throwSerialization);
    this.formName = new FakeShoulderControl({ type: 'hidden', name: 'form-name' }, options.badHidden ? 'changed' : 'shoulder-to-shoulder');
    this.honeypot = new FakeShoulderControl({ name: 'bot-field', tabindex: '-1', autocomplete: 'off' }, '');
    this.nameControl = new FakeShoulderControl({ id: 'sts-name', name: 'name', type: 'text', autocomplete: 'name', required: '' }, '');
    this.emailControl = new FakeShoulderControl({ id: 'sts-email', name: 'email', type: 'email', autocomplete: 'email', required: '' }, '');
    this.businessControl = new FakeShoulderControl({ id: 'sts-business', name: 'business', type: 'text', autocomplete: 'organization' }, '');
    this.controls = [this.formName, this.honeypot, this.nameControl, this.emailControl, this.businessControl];
    if (options.missingControl === 'name') this.nameControl = null;
    if (options.missingControl === 'email') this.emailControl = null;
    if (options.missingControl === 'business') this.businessControl = null;
    this.submitControl = options.missingSubmit ? null : new FakeShoulderSubmit(options);
    this.errorReceipt = options.missingError ? null : new FakeShoulderReceipt({ 'data-error': '', role: 'alert', tabindex: '-1' }, 'Your request did not send. Your entries are still here. Please try again.', documentRef);
  }
  querySelector(selector) {
    if (selector === '[data-submit]') return this.submitControl;
    if (selector === '[data-error]') return this.errorReceipt;
    if (selector === 'input[name="form-name"]') return this.formName;
    if (selector === '[name="name"]') return this.nameControl;
    if (selector === '[name="email"]') return this.emailControl;
    if (selector === '[name="business"]') return this.businessControl;
    return null;
  }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  checkValidity() {
    return [this.nameControl, this.emailControl, this.businessControl].filter(Boolean).every((control) => control.checkValidity());
  }
  reset() {
    this.resetCalls += 1;
    for (const control of this.controls) control.value = control.defaultValue;
  }
  submit() {
    const event = {
      defaultPrevented: false,
      preventDefault() { this.defaultPrevented = true; }
    };
    for (const listener of this.listeners.get('submit') || []) listener(event);
    return event;
  }
}

class FakeShoulderFormData {
  constructor(form) {
    if (form.throwSerialization) throw new Error('serialization failed');
    this.values = form.controls
      .filter((control) => control && !control.disabled && control.getAttribute('name'))
      .map((control) => [control.getAttribute('name'), control.value]);
  }
  [Symbol.iterator]() { return this.values[Symbol.iterator](); }
}

function shoulderRuntimeSnapshot(runtime) {
  const form = runtime.form;
  return {
    formHidden: form?.hidden ?? null,
    busy: form?.getAttribute('aria-busy') ?? null,
    submitDisabled: form?.submitControl?.disabled ?? null,
    label: form?.submitControl?.label?.textContent ?? null,
    arrowText: form?.submitControl?.arrow?.textContent ?? null,
    arrowHidden: form?.submitControl?.arrow?.getAttribute('aria-hidden') ?? null,
    errorHidden: form?.errorReceipt?.hidden ?? null,
    successHidden: runtime.success?.hidden ?? null,
    active: runtime.document.activeElement === form?.errorReceipt ? 'error' : runtime.document.activeElement === runtime.success ? 'success' : 'other',
    name: form?.nameControl?.value ?? null,
    email: form?.emailControl?.value ?? null,
    business: form?.businessControl?.value ?? null,
    hiddenName: form?.formName?.value ?? null,
    resetCalls: form?.resetCalls ?? null,
    requests: runtime.requests.length
  };
}

function runShoulderModule(options = {}) {
  const fixture = options.fixture || shoulderAuthoredFormFixture;
  const document = { activeElement: new FakeElement({ id: 'shoulder-focus-anchor' }) };
  const form = options.missingForm ? null : new FakeShoulderForm(fixture, options, document);
  const success = options.missingSuccess ? null : new FakeShoulderReceipt({ 'data-success': '', 'data-shoulder-success': '', role: 'status', tabindex: '-1' }, 'You’re on the list. We’ll be in touch.', document);
  document.querySelector = function (selector) {
    if (selector === '[data-shoulder-interest]') return form?.getAttribute('data-shoulder-interest') !== null ? form : null;
    if (selector === '[data-shoulder-success]') return success;
    return null;
  };
  const requests = [];
  const pending = [];
  const plan = [...(options.fetchPlan || [])];
  function fetch(url, requestOptions) {
    requests.push({ url, options: requestOptions });
    const response = plan.length ? plan.shift() : { ok: true, status: 200 };
    if (response === 'throw') throw new Error('fetch construction failed');
    if (response === 'missing') return undefined;
    if (response === 'reject') return Promise.reject(new Error('request rejected'));
    if (response === 'pending') {
      let resolve;
      let reject;
      const promise = new Promise((resolvePromise, rejectPromise) => { resolve = resolvePromise; reject = rejectPromise; });
      pending.push({ resolve, reject });
      return promise;
    }
    return Promise.resolve(response);
  }
  const events = [];
  const eventSnapshots = [];
  const runtime = { form, success, document, requests, pending, events, eventSnapshots };
  const window = {
    location: { pathname: '/shoulder-to-shoulder/', href: 'https://nickcavuoto.com/shoulder-to-shoulder/' },
    dispatchEvent(event) {
      events.push(event);
      eventSnapshots.push({ detail: plain(event.detail), state: shoulderRuntimeSnapshot(runtime) });
      return true;
    }
  };
  const context = vm.createContext({ window, document, CustomEvent: FakeCustomEvent, FormData: FakeShoulderFormData, URLSearchParams, fetch });
  vm.runInContext(shoulderSource, context);
  return { ...runtime, window, context };
}

async function settleShoulderRuntime() {
  for (let index = 0; index < 8; index += 1) await Promise.resolve();
}

function runAdvisoryModule(options = {}) {
  const root = options.missingRoot ? null : new FakeAdvisoryRoot(options);
  const events = [];
  const focusAnchor = new FakeElement({ id: 'focus-anchor' });
  const history = {
    length: 5,
    state: { route: 'advisory' },
    calls: 0,
    pushState() { this.calls += 1; },
    replaceState() { this.calls += 1; }
  };
  const window = {
    location: { pathname: '/private-advisory/', href: 'https://nickcavuoto.com/private-advisory/' },
    history,
    scrollX: 9,
    scrollY: 1834,
    dispatchEvent(event) { events.push(event); return true; }
  };
  const raw = options.raw === undefined ? JSON.stringify(approvedPressures) : options.raw;
  const document = {
    activeElement: focusAnchor,
    querySelector(selector) { return selector === '[data-advisory-map]' ? root : null; },
    getElementById(id) { return !options.missingData && id === 'advisory-constraint-data' ? { textContent: raw } : null; }
  };
  const context = vm.createContext({ window, document, CustomEvent: FakeCustomEvent });
  vm.runInContext(advisorySource, context);
  return { context, root, window, document, history, events, focusAnchor };
}

function advisoryState(runtime) {
  return {
    selection: runtime.root.getAttribute('data-advisory-selection'),
    pressed: runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')),
    selected: runtime.root.buttons.filter((button) => button.classList.contains('is-selected')).map((button) => button.getAttribute('data-advisory-pressure')),
    related: runtime.root.buttons.filter((button) => button.classList.contains('is-related')).map((button) => button.getAttribute('data-advisory-pressure')),
    cues: runtime.root.buttons.map((button) => button.cue ? { hidden: button.cue.hidden, text: button.cue.textContent } : null),
    title: runtime.root.stage.title?.textContent,
    description: runtime.root.stage.description?.textContent,
    neighbors: runtime.root.stage.neighbors.map((neighbor) => neighbor.textContent)
  };
}

check('Advisory enhancement swaps atomically and initializes once in a neutral silent state', () => {
  assert.ok(advisorySource, 'Private Advisory module is unavailable');
  const runtime = runAdvisoryModule();
  assert.equal(runtime.root.interactive.hidden, false);
  assert.equal(runtime.root.fallback.hidden, true);
  assert.equal(runtime.root.classList.contains('is-enhanced'), true);
  assert.equal(runtime.root.listeners.get('click')?.length, 1);
  assert.deepEqual(advisoryState(runtime), {
    selection: null,
    pressed: ['false', 'false', 'false', 'false', 'false', 'false'],
    selected: [],
    related: [],
    cues: approvedPressures.map(() => ({ hidden: true, text: '' })),
    title: 'No pressure selected',
    description: 'Choose any area to inspect the authored connections. This does not diagnose your business or define an engagement.',
    neighbors: ['Every area remains available.', 'Any of the other areas may matter.']
  });
  assert.equal(runtime.events.length, 0);

  vm.runInContext(advisorySource, runtime.context);
  assert.equal(runtime.root.listeners.get('click')?.length, 1, 'double load must not duplicate listeners');
});

check('Every explicit advisory selection renders one pressure and exactly two truthful related cues', () => {
  assert.ok(advisorySource, 'Private Advisory module is unavailable');
  const runtime = runAdvisoryModule();
  const before = {
    active: runtime.document.activeElement,
    scrollX: runtime.window.scrollX,
    scrollY: runtime.window.scrollY,
    href: runtime.window.location.href,
    historyLength: runtime.history.length,
    historyState: runtime.history.state
  };

  for (const [index, pressure] of approvedPressures.entries()) {
    runtime.root.click(runtime.root.buttons[index]);
    const state = advisoryState(runtime);
    assert.equal(state.selection, pressure.id);
    assert.deepEqual(state.pressed, approvedPressures.map((_, candidateIndex) => String(index === candidateIndex)));
    assert.deepEqual(state.selected, [pressure.id]);
    assert.deepEqual(state.related, pressure.adjacent);
    assert.equal(state.cues.filter((cue) => cue?.text === 'Selected' && cue.hidden === false).length, 1);
    assert.equal(state.cues.filter((cue) => cue?.text === 'Related' && cue.hidden === false).length, 2);
    assert.equal(state.title, pressure.name);
    assert.equal(state.description, pressure.description);
    assert.deepEqual(state.neighbors, pressure.adjacent.map((id) => approvedPressures.find((candidate) => candidate.id === id).name));
  }

  assert.deepEqual(plain(runtime.events), approvedPressures.map((pressure) => ({
    type: 'nc:experience',
    detail: { event: 'advisory_pressure_select', route: '/private-advisory/', mode: 'advisory', state: 'selected', action: pressure.id }
  })));
  runtime.root.click(runtime.root.buttons[5]);
  runtime.root.click(new FakeAdvisoryButton({ id: 'unknown', name: 'Unknown', adjacent: ['revenue'], description: 'Unknown' }));
  assert.equal(runtime.events.length, approvedPressures.length, 'repeat and invalid selections must remain silent');
  assert.equal(runtime.document.activeElement, before.active);
  assert.equal(runtime.focusAnchor.focusCalls, 0);
  assert.equal(runtime.window.scrollX, before.scrollX);
  assert.equal(runtime.window.scrollY, before.scrollY);
  assert.equal(runtime.window.location.href, before.href);
  assert.equal(runtime.history.length, before.historyLength);
  assert.equal(runtime.history.state, before.historyState);
  assert.equal(runtime.history.calls, 0);
  assert.equal(runtime.root.buttons.reduce((total, button) => total + button.focusCalls + button.scrollCalls, 0), 0);
});

check('Malformed, duplicate, incomplete, and asymmetric advisory maps preserve the complete fallback', () => {
  assert.ok(advisorySource, 'Private Advisory module is unavailable');
  const asymmetric = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  asymmetric[0].adjacent = ['profit', 'operations'];
  const duplicate = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  duplicate[5] = { ...duplicate[4], adjacent: [...duplicate[4].adjacent] };
  const unknown = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  unknown[0].adjacent = ['profit', 'unknown'];
  const selfLinked = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  selfLinked[0].adjacent = ['revenue', 'profit'];
  const cases = [
    { missingRoot: true },
    { missingData: true },
    { raw: '{bad-json' },
    { raw: '[]' },
    { raw: JSON.stringify(asymmetric) },
    { raw: JSON.stringify(duplicate) },
    { raw: JSON.stringify(unknown) },
    { raw: JSON.stringify(selfLinked) },
    { raw: JSON.stringify(approvedPressures.map((pressure, index) => index === 0 ? { ...pressure, description: '' } : pressure)) },
    { raw: JSON.stringify(approvedPressures.map((pressure, index) => index === 0 ? { ...pressure, adjacent: [] } : pressure)) },
    { omitButton: 5 },
    { omitFallback: 4 },
    { selectedIndex: 0 },
    { interactiveHidden: false },
    { missingCue: 2 },
    { badFallbackName: true },
    { badFallbackDescription: true },
    { badFallbackNeighbor: true },
    { missingStageField: 'description' },
    { missingStageField: 'neighbors' }
  ];

  for (const options of cases) {
    const runtime = runAdvisoryModule(options);
    if (!runtime.root) {
      assert.equal(runtime.events.length, 0);
      continue;
    }
    assert.equal(runtime.root.interactive.hidden, true, 'failed initialization must leave dead controls hidden');
    assert.equal(runtime.root.fallback.hidden, false, 'failed initialization must preserve authored fallback');
    assert.equal(runtime.root.classList.contains('is-enhanced'), false);
    assert.equal(runtime.root.listeners.size, 0);
    assert.equal(runtime.events.length, 0);
    assert.equal(runtime.root.getAttribute('data-advisory-selection'), null);
  }
});

class FakeMandateButton extends FakeElement {
  constructor(mandate, pressed = false) {
    super({
      id: `mandate-option-${mandate.id}`,
      'data-mandate-option': mandate.id,
      'aria-pressed': String(pressed),
      'aria-controls': 'mandate-stage',
      type: 'button'
    }, mandate.initiative);
    this.cue = new FakeElement({ 'data-mandate-cue': '' });
    this.cue.hidden = true;
  }
  querySelector(selector) { return selector === '[data-mandate-cue]' ? this.cue : null; }
  closest(selector) { return selector === '[data-mandate-option]' ? this : null; }
}

class FakeMandateFallbackRecord extends FakeElement {
  constructor(mandate) {
    super({ 'data-mandate-fallback-record': mandate.id });
    this.fields = Object.fromEntries(mandateFields.map((field) => [field, new FakeElement({ 'data-mandate-fallback-field': field }, mandate[field])]));
  }
  querySelector(selector) {
    const field = selector.match(/^\[data-mandate-fallback-field="([^"]+)"\]$/)?.[1];
    return field ? this.fields[field] || null : null;
  }
}

class FakeMandateStage extends FakeElement {
  constructor() {
    super({ id: 'mandate-stage', 'data-mandate-stage': '', role: 'region', 'aria-labelledby': 'mandate-stage-title' });
    this.title = new FakeElement({ id: 'mandate-stage-title', 'data-mandate-stage-title': '' }, 'No mandate selected');
    this.labels = Object.fromEntries(mandateFields.map((field) => [field, new FakeElement({ 'data-mandate-label': field }, field[0].toUpperCase() + field.slice(1))]));
    this.fields = Object.fromEntries(mandateFields.map((field) => [field, new FakeElement({ [`data-mandate-${field}`]: '' }, field === 'initiative' ? 'No mandate selected' : 'Choose an area to inspect this field.')]));
  }
  querySelector(selector) {
    if (selector === '[data-mandate-stage-title]') return this.title;
    const label = selector.match(/^\[data-mandate-label="([^"]+)"\]$/)?.[1];
    if (label) return this.labels[label] || null;
    const field = selector.match(/^\[data-mandate-([a-z-]+)\]$/)?.[1];
    return field ? this.fields[field] || null : null;
  }
}

class FakeMandateRoot extends FakeElement {
  constructor(options = {}) {
    super({ 'data-mandate-map': '' });
    this.interactive = new FakeElement({ 'data-mandate-interactive': '' });
    this.interactive.hidden = options.interactiveHidden !== false;
    this.fallback = new FakeElement({ 'data-mandate-fallback': '' });
    this.stage = new FakeMandateStage();
    this.announcer = new FakeElement({ 'data-mandate-announcer': '', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
    this.buttons = approvedMandates.map((mandate, index) => new FakeMandateButton(mandate, options.selectedIndex === index));
    this.fallbackRecords = approvedMandates.map((mandate) => new FakeMandateFallbackRecord(mandate));
    if (Number.isInteger(options.omitButton)) this.buttons.splice(options.omitButton, 1);
    if (Number.isInteger(options.omitFallback)) this.fallbackRecords.splice(options.omitFallback, 1);
    if (Number.isInteger(options.missingCue)) this.buttons[options.missingCue].cue = null;
    if (options.badButtonId) this.buttons[0].setAttribute('id', 'changed');
    if (options.badButtonControls) this.buttons[0].setAttribute('aria-controls', 'changed');
    if (options.badFallbackField) this.fallbackRecords[0].fields.authority.textContent = 'Changed';
    if (options.missingStageField) this.stage.fields[options.missingStageField] = null;
    if (options.missingStageLabel) this.stage.labels[options.missingStageLabel] = null;
    if (options.missingAnnouncer) this.announcer = null;
    this.listeners = new Map();
  }
  querySelector(selector) {
    if (selector === '[data-mandate-interactive]') return this.interactive;
    if (selector === '[data-mandate-fallback]') return this.fallback;
    if (selector === '[data-mandate-stage]') return this.stage;
    if (selector === '[data-mandate-announcer]') return this.announcer;
    return null;
  }
  querySelectorAll(selector) {
    if (selector === '[data-mandate-option]') return this.buttons;
    if (selector === '[data-mandate-fallback-record]') return this.fallbackRecords;
    return [];
  }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  click(target) {
    for (const listener of this.listeners.get('click') || []) listener({ target });
  }
}

function runFractionalModule(options = {}) {
  const root = options.missingRoot ? null : new FakeMandateRoot(options);
  const events = [];
  const focusAnchor = new FakeElement({ id: 'fractional-focus-anchor' });
  const history = {
    length: 7,
    state: { route: 'fractional' },
    calls: 0,
    pushState() { this.calls += 1; },
    replaceState() { this.calls += 1; }
  };
  const window = {
    location: { pathname: '/fractional-executive/', href: 'https://nickcavuoto.com/fractional-executive/' },
    history,
    scrollX: 13,
    scrollY: 2440,
    dispatchEvent(event) { events.push(event); return true; }
  };
  const raw = options.raw === undefined ? JSON.stringify(approvedMandates) : options.raw;
  const document = {
    activeElement: focusAnchor,
    querySelector(selector) { return selector === '[data-mandate-map]' ? root : null; },
    getElementById(id) { return !options.missingData && id === 'fractional-mandate-data' ? { textContent: raw } : null; }
  };
  const context = vm.createContext({ window, document, CustomEvent: FakeCustomEvent });
  vm.runInContext(fractionalSource, context);
  return { context, root, window, document, history, events, focusAnchor };
}

function fractionalState(runtime) {
  return {
    selection: runtime.root.getAttribute('data-mandate-selection'),
    pressed: runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')),
    selected: runtime.root.buttons.filter((button) => button.classList.contains('is-selected')).map((button) => button.getAttribute('data-mandate-option')),
    cues: runtime.root.buttons.map((button) => button.cue ? { hidden: button.cue.hidden, text: button.cue.textContent } : null),
    title: runtime.root.stage.title?.textContent,
    fields: Object.fromEntries(mandateFields.map((field) => [field, runtime.root.stage.fields[field]?.textContent])),
    announcement: runtime.root.announcer?.textContent
  };
}

check('Fractional enhancement swaps atomically and initializes once in a neutral silent state', () => {
  assert.ok(fractionalSource, 'Fractional mandate module is unavailable');
  const runtime = runFractionalModule();
  assert.equal(runtime.root.interactive.hidden, false);
  assert.equal(runtime.root.fallback.hidden, true);
  assert.equal(runtime.root.classList.contains('is-enhanced'), true);
  assert.equal(runtime.root.listeners.get('click')?.length, 1);
  assert.deepEqual(fractionalState(runtime), {
    selection: null,
    pressed: ['false', 'false', 'false', 'false', 'false'],
    selected: [],
    cues: approvedMandates.map(() => ({ hidden: true, text: '' })),
    title: 'No mandate selected',
    fields: Object.fromEntries(mandateFields.map((field) => [field, field === 'initiative' ? 'No mandate selected' : 'Choose an area to inspect this field.'])),
    announcement: ''
  });
  assert.equal(runtime.events.length, 0);

  vm.runInContext(fractionalSource, runtime.context);
  assert.equal(runtime.root.listeners.get('click')?.length, 1, 'double load must not duplicate listeners');
});

check('Every explicit mandate selection renders all seven fields and emits one changed-only event', () => {
  assert.ok(fractionalSource, 'Fractional mandate module is unavailable');
  const runtime = runFractionalModule();
  const before = {
    active: runtime.document.activeElement,
    scrollX: runtime.window.scrollX,
    scrollY: runtime.window.scrollY,
    href: runtime.window.location.href,
    historyLength: runtime.history.length,
    historyState: runtime.history.state
  };

  for (const [index, mandate] of approvedMandates.entries()) {
    runtime.root.click(runtime.root.buttons[index]);
    const state = fractionalState(runtime);
    assert.equal(state.selection, mandate.id);
    assert.deepEqual(state.pressed, approvedMandates.map((_, candidateIndex) => String(index === candidateIndex)));
    assert.deepEqual(state.selected, [mandate.id]);
    assert.equal(state.cues.filter((cue) => cue?.text === 'Selected' && cue.hidden === false).length, 1);
    assert.equal(state.title, `${mandate.initiative} mandate`);
    assert.deepEqual(state.fields, Object.fromEntries(mandateFields.map((field) => [field, mandate[field]])));
    assert.equal(state.announcement, `${mandate.initiative} mandate details shown.`);
  }

  assert.deepEqual(plain(runtime.events), approvedMandates.map((mandate) => ({
    type: 'nc:experience',
    detail: { event: 'fractional_mandate_select', route: '/fractional-executive/', mode: 'fractional', state: 'selected', action: mandate.id }
  })));
  runtime.root.click(runtime.root.buttons[4]);
  runtime.root.click(new FakeMandateButton({ ...approvedMandates[0], id: 'unknown', initiative: 'Unknown' }));
  assert.equal(runtime.events.length, approvedMandates.length, 'repeat and invalid selections must remain silent');
  assert.equal(runtime.document.activeElement, before.active);
  assert.equal(runtime.focusAnchor.focusCalls, 0);
  assert.equal(runtime.window.scrollX, before.scrollX);
  assert.equal(runtime.window.scrollY, before.scrollY);
  assert.equal(runtime.window.location.href, before.href);
  assert.equal(runtime.history.length, before.historyLength);
  assert.equal(runtime.history.state, before.historyState);
  assert.equal(runtime.history.calls, 0);
  assert.equal(runtime.root.buttons.reduce((total, button) => total + button.focusCalls + button.scrollCalls, 0), 0);
});

check('Malformed, incomplete, duplicated, or invalid mandate setup actively restores the full fallback', () => {
  assert.ok(fractionalSource, 'Fractional mandate module is unavailable');
  const duplicate = approvedMandates.map((mandate) => ({ ...mandate }));
  duplicate[4] = { ...duplicate[3] };
  const unknown = approvedMandates.map((mandate, index) => index === 0 ? { ...mandate, id: 'unknown' } : { ...mandate });
  const extra = approvedMandates.map((mandate, index) => index === 0 ? { ...mandate, extra: 'bad' } : { ...mandate });
  const cases = [
    { missingRoot: true },
    { missingData: true },
    { raw: '{bad-json' },
    { raw: '[]' },
    { raw: JSON.stringify(approvedMandates.slice(0, 4)) },
    { raw: JSON.stringify(duplicate) },
    { raw: JSON.stringify(unknown) },
    { raw: JSON.stringify(extra) },
    { raw: JSON.stringify(approvedMandates.map((mandate, index) => index === 0 ? { ...mandate, functions: '' } : mandate)) },
    { raw: JSON.stringify(approvedMandates.map((mandate, index) => index === 0 ? { ...mandate, cadence: 4 } : mandate)) },
    { omitButton: 4 },
    { omitFallback: 3 },
    { selectedIndex: 0 },
    { interactiveHidden: false },
    { missingCue: 2 },
    { badButtonId: true },
    { badButtonControls: true },
    { badFallbackField: true },
    { missingStageField: 'measures' },
    { missingStageLabel: 'transfer' },
    { missingAnnouncer: true }
  ];

  for (const options of cases) {
    const runtime = runFractionalModule(options);
    if (!runtime.root) {
      assert.equal(runtime.events.length, 0);
      continue;
    }
    assert.equal(runtime.root.interactive.hidden, true, 'failed initialization must hide dead controls');
    assert.equal(runtime.root.fallback.hidden, false, 'failed initialization must restore authored fallback');
    assert.equal(runtime.root.classList.contains('is-enhanced'), false);
    assert.equal(runtime.root.listeners.size, 0);
    assert.equal(runtime.events.length, 0);
    assert.equal(runtime.root.getAttribute('data-mandate-selection'), null);
  }
});

class FakeTriageButton extends FakeElement {
  constructor(record, pressed = false) {
    super({
      id: `triage-option-${record.id}`,
      'data-triage-option': record.id,
      'aria-pressed': String(pressed),
      'aria-controls': 'emergency-triage-stage',
      type: 'button'
    }, record.label);
    this.cue = new FakeElement({ 'data-triage-cue': '' });
    this.cue.hidden = true;
  }
  querySelector(selector) { return selector === '[data-triage-cue]' ? this.cue : null; }
  closest(selector) { return selector === '[data-triage-option]' ? this : null; }
}

class FakeTriagePanel extends FakeElement {
  constructor(record) {
    super({
      'data-triage-result': record.id,
      'data-triage-result-kind': record.result,
      'aria-hidden': 'true',
      inert: ''
    });
    this.label = new FakeElement({ 'data-triage-panel-label': '' }, record.label);
    this.heading = new FakeElement({ 'data-triage-panel-heading': '' }, record.heading);
    this.guidance = new FakeElement({ 'data-triage-panel-guidance': '' }, record.guidance);
    this.action = new FakeElement({
      'data-triage-panel-action': '',
      href: record.href,
      ...(record.id === 'decision' ? { target: '_blank', rel: 'noopener' } : {})
    }, record.action);
  }
  querySelector(selector) {
    if (selector === '[data-triage-panel-label]') return this.label;
    if (selector === '[data-triage-panel-heading]') return this.heading;
    if (selector === '[data-triage-panel-guidance]') return this.guidance;
    if (selector === '[data-triage-panel-action]') return this.action;
    return null;
  }
}

class FakeTriageFallbackRecord extends FakeElement {
  constructor(record) {
    super({ 'data-triage-fallback-record': record.id });
    this.label = new FakeElement({ 'data-triage-fallback-label': '' }, record.label);
    this.result = new FakeElement({ 'data-triage-fallback-result': '' }, record.heading);
    this.guidance = new FakeElement({ 'data-triage-fallback-guidance': '' }, record.guidance);
    this.action = new FakeElement({
      'data-triage-fallback-action': '',
      href: record.href,
      ...(record.id === 'decision' ? { target: '_blank', rel: 'noopener' } : {})
    }, record.action);
  }
  querySelector(selector) {
    if (selector === '[data-triage-fallback-label]') return this.label;
    if (selector === '[data-triage-fallback-result]') return this.result;
    if (selector === '[data-triage-fallback-guidance]') return this.guidance;
    if (selector === '[data-triage-fallback-action]') return this.action;
    return null;
  }
}

class FakeTriageStage extends FakeElement {
  constructor() {
    super({
      id: 'emergency-triage-stage',
      'data-triage-stage': '',
      role: 'region',
      'aria-labelledby': 'emergency-triage-stage-title'
    });
    this.title = new FakeElement({ id: 'emergency-triage-stage-title' }, 'Choose the boundary that matches your own question.');
    this.neutral = new FakeElement({ 'data-triage-neutral': '', 'aria-hidden': 'false' }, 'Nothing is selected. Choose the boundary that matches your own question.');
  }
  querySelector(selector) {
    if (selector === '#emergency-triage-stage-title') return this.title;
    if (selector === '[data-triage-neutral]') return this.neutral;
    return null;
  }
}

class FakeTriageRoot extends FakeElement {
  constructor(options = {}) {
    super({ 'data-emergency-triage': '', 'data-nc-instrument': '' });
    this.interactive = new FakeElement({ 'data-triage-interactive': '' });
    this.interactive.hidden = options.interactiveHidden !== false;
    this.fallback = new FakeElement({ 'data-triage-fallback': '' });
    this.fallback.hidden = false;
    this.stage = new FakeTriageStage();
    this.announcer = new FakeElement({ 'data-triage-announcer': '', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
    this.buttons = approvedTriageRecords.map((record, index) => new FakeTriageButton(record, options.selectedIndex === index));
    this.panels = approvedTriageRecords.map((record) => new FakeTriagePanel(record));
    this.fallbackRecords = approvedTriageRecords.map((record) => new FakeTriageFallbackRecord(record));
    if (Number.isInteger(options.omitButton)) this.buttons.splice(options.omitButton, 1);
    if (Number.isInteger(options.omitPanel)) this.panels.splice(options.omitPanel, 1);
    if (Number.isInteger(options.omitFallback)) this.fallbackRecords.splice(options.omitFallback, 1);
    if (Number.isInteger(options.missingCue)) this.buttons[options.missingCue].cue = null;
    if (options.badButtonId) this.buttons[0].setAttribute('id', 'changed');
    if (options.badButtonControls) this.buttons[0].setAttribute('aria-controls', 'changed');
    if (options.badPanelKind) this.panels[0].setAttribute('data-triage-result-kind', 'mandate');
    if (options.badPanelGuidance) this.panels[0].guidance.textContent = 'Changed';
    if (options.badPanelHref) this.panels[0].action.setAttribute('href', '/changed/');
    if (options.badPanelExternal) this.panels[0].action.removeAttribute('rel');
    if (options.badFallbackGuidance) this.fallbackRecords[0].guidance.textContent = 'Changed';
    if (options.badFallbackHref) this.fallbackRecords[1].action.setAttribute('href', '/changed/');
    if (options.badFallbackInternalAttrs) this.fallbackRecords[1].action.setAttribute('target', '_blank');
    if (options.missingAnnouncer) this.announcer = null;
    if (options.badStageRole) this.stage.setAttribute('role', 'status');
    if (options.badStageTitle) this.stage.title.textContent = 'Changed';
    if (options.badNeutral) this.stage.neutral = null;
    this.listeners = new Map();
  }
  querySelector(selector) {
    if (selector === '[data-triage-interactive]') return this.interactive;
    if (selector === '[data-triage-fallback]') return this.fallback;
    if (selector === '[data-triage-stage]') return this.stage;
    if (selector === '[data-triage-announcer]') return this.announcer;
    if (selector === '[data-triage-neutral]') return this.stage.neutral;
    return null;
  }
  querySelectorAll(selector) {
    if (selector === '[data-triage-option]') return this.buttons;
    if (selector === '[data-triage-result]') return this.panels;
    if (selector === '[data-triage-fallback-record]') return this.fallbackRecords;
    return [];
  }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  click(target) {
    for (const listener of this.listeners.get('click') || []) listener({ target });
  }
}

function runEmergencyModule(options = {}) {
  const root = options.missingRoot ? null : new FakeTriageRoot(options);
  const events = [];
  const focusAnchor = new FakeElement({ id: 'emergency-focus-anchor' });
  const history = {
    length: 9,
    state: { route: 'emergency' },
    calls: 0,
    pushState() { this.calls += 1; },
    replaceState() { this.calls += 1; }
  };
  const window = {
    location: { pathname: '/emergency-room/', href: 'https://nickcavuoto.com/emergency-room/' },
    history,
    scrollX: 7,
    scrollY: 2190,
    dispatchEvent(event) { events.push(event); return true; }
  };
  const raw = options.raw === undefined ? JSON.stringify(approvedTriageRecords) : options.raw;
  const document = {
    activeElement: focusAnchor,
    querySelector(selector) { return selector === '[data-emergency-triage]' ? root : null; },
    getElementById(id) { return !options.missingData && id === 'emergency-triage-data' ? { textContent: raw } : null; }
  };
  const context = vm.createContext({ window, document, CustomEvent: FakeCustomEvent });
  vm.runInContext(emergencySource, context);
  return { context, root, window, document, history, events, focusAnchor };
}

function emergencyState(runtime) {
  return {
    selection: runtime.root.getAttribute('data-triage-selection'),
    pressed: runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')),
    selected: runtime.root.buttons.filter((button) => button.classList.contains('is-selected')).map((button) => button.getAttribute('data-triage-option')),
    cues: runtime.root.buttons.map((button) => button.cue ? { hidden: button.cue.hidden, text: button.cue.textContent } : null),
    neutralHidden: runtime.root.stage.neutral?.getAttribute('aria-hidden'),
    panels: runtime.root.panels.map((panel) => ({
      id: panel.getAttribute('data-triage-result'),
      hidden: panel.getAttribute('aria-hidden'),
      inert: panel.getAttribute('inert') !== null,
      active: panel.classList.contains('is-active')
    })),
    announcement: runtime.root.announcer?.textContent
  };
}

check('Emergency enhancement swaps atomically and initializes once in a neutral silent state', () => {
  assert.ok(emergencySource, 'Emergency triage module is unavailable');
  const runtime = runEmergencyModule();
  assert.equal(runtime.root.interactive.hidden, false);
  assert.equal(runtime.root.fallback.hidden, true);
  assert.equal(runtime.root.classList.contains('is-enhanced'), true);
  assert.equal(runtime.root.listeners.get('click')?.length, 1);
  assert.deepEqual(emergencyState(runtime), {
    selection: null,
    pressed: ['false', 'false', 'false'],
    selected: [],
    cues: approvedTriageRecords.map(() => ({ hidden: true, text: '' })),
    neutralHidden: 'false',
    panels: approvedTriageRecords.map((record) => ({ id: record.id, hidden: 'true', inert: true, active: false })),
    announcement: ''
  });
  assert.equal(runtime.events.length, 0);

  vm.runInContext(emergencySource, runtime.context);
  assert.equal(runtime.root.listeners.get('click')?.length, 1, 'double load must not duplicate listeners');
});

check('Every explicit triage choice exposes one operable authored boundary and emits one changed-only event', () => {
  assert.ok(emergencySource, 'Emergency triage module is unavailable');
  const runtime = runEmergencyModule();
  const before = {
    active: runtime.document.activeElement,
    scrollX: runtime.window.scrollX,
    scrollY: runtime.window.scrollY,
    href: runtime.window.location.href,
    historyLength: runtime.history.length,
    historyState: runtime.history.state
  };

  for (const [index, record] of approvedTriageRecords.entries()) {
    runtime.root.click(runtime.root.buttons[index]);
    const state = emergencyState(runtime);
    assert.equal(state.selection, record.id);
    assert.deepEqual(state.pressed, approvedTriageRecords.map((_, candidateIndex) => String(index === candidateIndex)));
    assert.deepEqual(state.selected, [record.id]);
    assert.equal(state.cues.filter((cue) => cue?.text === 'Selected' && cue.hidden === false).length, 1);
    assert.equal(state.neutralHidden, 'true');
    assert.deepEqual(state.panels, approvedTriageRecords.map((candidate, candidateIndex) => ({
      id: candidate.id,
      hidden: String(index !== candidateIndex),
      inert: index !== candidateIndex,
      active: index === candidateIndex
    })));
    assert.equal(state.announcement, `${record.label} boundary shown.`);
    assert.equal(runtime.root.panels[index].action.getAttribute('href'), record.href);
    if (record.id === 'decision') {
      assert.equal(runtime.root.panels[index].action.getAttribute('target'), '_blank');
      assert.equal(runtime.root.panels[index].action.getAttribute('rel'), 'noopener');
    } else {
      assert.equal(runtime.root.panels[index].action.getAttribute('target'), null);
      assert.equal(runtime.root.panels[index].action.getAttribute('rel'), null);
    }
  }

  assert.deepEqual(plain(runtime.events), approvedTriageRecords.map((record) => ({
    type: 'nc:experience',
    detail: { event: 'emergency_triage_select', route: '/emergency-room/', mode: 'emergency', state: 'selected', action: record.id }
  })));
  runtime.root.click(runtime.root.buttons[2]);
  runtime.root.click(new FakeTriageButton({ ...approvedTriageRecords[0], id: 'unknown' }));
  assert.equal(runtime.events.length, approvedTriageRecords.length, 'repeat and invalid selections must remain silent');
  assert.equal(runtime.document.activeElement, before.active);
  assert.equal(runtime.focusAnchor.focusCalls, 0);
  assert.equal(runtime.window.scrollX, before.scrollX);
  assert.equal(runtime.window.scrollY, before.scrollY);
  assert.equal(runtime.window.location.href, before.href);
  assert.equal(runtime.history.length, before.historyLength);
  assert.equal(runtime.history.state, before.historyState);
  assert.equal(runtime.history.calls, 0);
  assert.equal(runtime.root.buttons.reduce((total, button) => total + button.focusCalls + button.scrollCalls, 0), 0);
});

check('Malformed, incomplete, duplicate, or unsafe Emergency setup actively restores the full fallback', () => {
  assert.ok(emergencySource, 'Emergency triage module is unavailable');
  const duplicate = approvedTriageRecords.map((record) => ({ ...record }));
  duplicate[2] = { ...duplicate[1] };
  const extra = approvedTriageRecords.map((record, index) => index === 0 ? { ...record, extra: 'bad' } : { ...record });
  const reordered = [approvedTriageRecords[1], approvedTriageRecords[0], approvedTriageRecords[2]].map((record) => ({ ...record }));
  const cases = [
    { missingRoot: true },
    { missingData: true },
    { raw: '{bad-json' },
    { raw: '[]' },
    { raw: JSON.stringify(approvedTriageRecords.slice(0, 2)) },
    { raw: JSON.stringify(duplicate) },
    { raw: JSON.stringify(extra) },
    { raw: JSON.stringify(reordered) },
    { raw: JSON.stringify(approvedTriageRecords.map((record, index) => index === 0 ? { ...record, guidance: '' } : record)) },
    { raw: JSON.stringify(approvedTriageRecords.map((record, index) => index === 0 ? { ...record, href: '/changed/' } : record)) },
    { omitButton: 2 },
    { omitPanel: 1 },
    { omitFallback: 0 },
    { selectedIndex: 0 },
    { interactiveHidden: false },
    { missingCue: 1 },
    { badButtonId: true },
    { badButtonControls: true },
    { badPanelKind: true },
    { badPanelGuidance: true },
    { badPanelHref: true },
    { badPanelExternal: true },
    { badFallbackGuidance: true },
    { badFallbackHref: true },
    { badFallbackInternalAttrs: true },
    { missingAnnouncer: true },
    { badStageRole: true },
    { badStageTitle: true },
    { badNeutral: true }
  ];

  for (const options of cases) {
    const runtime = runEmergencyModule(options);
    if (!runtime.root) {
      assert.equal(runtime.events.length, 0);
      continue;
    }
    assert.equal(runtime.root.interactive.hidden, true, 'failed initialization must hide dead controls');
    assert.equal(runtime.root.fallback.hidden, false, 'failed initialization must restore authored fallback');
    assert.equal(runtime.root.classList.contains('is-enhanced'), false);
    assert.equal(runtime.root.listeners.size, 0);
    assert.equal(runtime.events.length, 0);
    assert.equal(runtime.root.getAttribute('data-triage-selection'), null);
  }
});

check('Shoulder module initializes idempotently from durable authored and transformed contracts and fails open', () => {
  assert.ok(shoulderSource, 'assets/js/shoulder-interest.js is missing');
  assert.ok(shoulderAuthoredFormFixture.includes('data-netlify="true"'));
  assert.ok(shoulderAuthoredFormFixture.includes('netlify-honeypot="bot-field"'));
  assert.doesNotMatch(shoulderTransformedFormFixture, /data-netlify|netlify-honeypot/);
  assert.equal(
    shoulderTransformedFormFixture,
    shoulderAuthoredFormFixture.replace(/\sdata-netlify="true"/, '').replace(/\snetlify-honeypot="bot-field"/, ''),
    'Transformed fixture may remove only the two Netlify source-discovery attributes'
  );
  assert.doesNotMatch(shoulderSource, /data-netlify|netlify-honeypot/);
  assert.doesNotMatch(shoulderSource, /\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|localStorage|sessionStorage|document\.cookie|XMLHttpRequest|navigator\.sendBeacon|serviceWorker|history\.(?:pushState|replaceState)|location\.(?:assign|replace)/);
  assert.doesNotMatch(shoulderSource, /getAttribute\(['"]action|form\.action|fetch\s*\(\s*(?:form\.|[a-zA-Z_$][\w$]*\s*,)/);
  assert.match(shoulderSource, /new CustomEvent\('nc:experience'/);

  for (const fixture of [shoulderAuthoredFormFixture, shoulderTransformedFormFixture]) {
    const runtime = runShoulderModule({ fixture });
    assert.equal(runtime.form.listeners.get('submit')?.length, 1);
    assert.equal(runtime.form.hidden, false);
    assert.equal(runtime.form.getAttribute('aria-busy'), 'false');
    assert.equal(runtime.requests.length, 0);
    assert.equal(runtime.events.length, 0);
    vm.runInContext(shoulderSource, runtime.context);
    assert.equal(runtime.form.listeners.get('submit')?.length, 1, 'double load must not duplicate the submit listener');
  }

  const incomplete = [
    { missingForm: true },
    { missingSuccess: true },
    { missingDataHook: true },
    { badName: true },
    { badMethod: true },
    { badBusyAuthor: true },
    { badHidden: true },
    { missingControl: 'name' },
    { missingControl: 'email' },
    { missingControl: 'business' },
    { missingSubmit: true },
    { missingLabel: true },
    { missingArrow: true },
    { missingError: true }
  ];
  for (const options of incomplete) {
    const runtime = runShoulderModule(options);
    assert.equal(runtime.form?.listeners.get('submit')?.length || 0, 0, `Malformed setup installed a listener: ${JSON.stringify(options)}`);
    assert.equal(runtime.form?.hidden ?? false, false);
    assert.equal(runtime.requests.length, 0);
    assert.equal(runtime.events.length, 0);
  }
});

await checkAsync('Shoulder native-invalid and busy duplicate states preserve fallback, label-only transitions, and arrow identity', async () => {
  assert.ok(shoulderSource, 'Shoulder interest module is unavailable');
  for (const fixture of [shoulderAuthoredFormFixture, shoulderTransformedFormFixture]) {
    const runtime = runShoulderModule({ fixture, fetchPlan: ['pending'] });
    const arrow = runtime.form.submitControl.arrow;
    const invalidEvent = runtime.form.submit();
    assert.equal(invalidEvent.defaultPrevented, false, 'Invalid native form must not be intercepted');
    assert.equal(runtime.requests.length, 0);
    assert.equal(runtime.events.length, 0);
    assert.equal(runtime.form.getAttribute('aria-busy'), 'false');
    assert.equal(runtime.form.submitControl.disabled, false);
    assert.equal(runtime.form.submitControl.label.textContent, 'Join the Founding Member List');
    assert.equal(runtime.form.submitControl.arrow, arrow);

    runtime.form.nameControl.value = 'Test Owner';
    runtime.form.emailControl.value = 'owner@example.invalid';
    runtime.form.businessControl.value = 'Example Company';
    const validEvent = runtime.form.submit();
    assert.equal(validEvent.defaultPrevented, true);
    assert.equal(runtime.requests.length, 1);
    assert.equal(runtime.events.length, 1);
    assert.deepEqual(shoulderRuntimeSnapshot(runtime), {
      formHidden: false,
      busy: 'true',
      submitDisabled: true,
      label: 'Sending…',
      arrowText: '→',
      arrowHidden: 'true',
      errorHidden: true,
      successHidden: true,
      active: 'other',
      name: 'Test Owner',
      email: 'owner@example.invalid',
      business: 'Example Company',
      hiddenName: 'shoulder-to-shoulder',
      resetCalls: 0,
      requests: 1
    });
    assert.equal(runtime.form.submitControl.arrow, arrow, 'Busy state must preserve the decorative arrow node');
    const duplicateEvent = runtime.form.submit();
    assert.equal(duplicateEvent.defaultPrevented, true);
    assert.equal(runtime.requests.length, 1);
    assert.equal(runtime.events.length, 1);
    assert.equal(runtime.form.submitControl.arrow, arrow);
    runtime.pending[0].resolve({ ok: true, status: 200 });
    await settleShoulderRuntime();
  }
});

await checkAsync('Shoulder submits one exact POST and commits failure, retry, reset, focus, and PII-free events in order', async () => {
  assert.ok(shoulderSource, 'Shoulder interest module is unavailable');
  const setSyntheticValues = (runtime) => {
    runtime.form.nameControl.value = 'Test Owner';
    runtime.form.emailControl.value = 'owner@example.invalid';
    runtime.form.businessControl.value = 'Example Company';
  };
  const assertFailed = (runtime, expectedRequests = 1) => {
    assert.equal(runtime.form.getAttribute('aria-busy'), 'false');
    assert.equal(runtime.form.submitControl.disabled, false);
    assert.equal(runtime.form.submitControl.label.textContent, 'Join the Founding Member List');
    assert.equal(runtime.form.errorReceipt.hidden, false);
    assert.equal(runtime.document.activeElement, runtime.form.errorReceipt);
    assert.equal(runtime.form.hidden, false);
    assert.equal(runtime.success.hidden, true);
    assert.equal(runtime.form.nameControl.value, 'Test Owner');
    assert.equal(runtime.form.emailControl.value, 'owner@example.invalid');
    assert.equal(runtime.form.businessControl.value, 'Example Company');
    assert.equal(runtime.form.formName.value, 'shoulder-to-shoulder');
    assert.equal(runtime.form.resetCalls, 0);
    assert.equal(runtime.requests.length, expectedRequests);
    assert.deepEqual(runtime.events.map((event) => event.detail.state), ['submitting', 'failed']);
  };

  for (const fixture of [shoulderAuthoredFormFixture, shoulderTransformedFormFixture]) {
    const synchronousSerialization = runShoulderModule({ fixture, throwSerialization: true });
    setSyntheticValues(synchronousSerialization);
    synchronousSerialization.form.submit();
    assertFailed(synchronousSerialization, 0);

    const synchronousFetch = runShoulderModule({ fixture, fetchPlan: ['throw'] });
    setSyntheticValues(synchronousFetch);
    synchronousFetch.form.submit();
    assertFailed(synchronousFetch, 1);

    for (const response of ['reject', 'missing', { ok: false, status: 503 }]) {
      const failedRuntime = runShoulderModule({ fixture, fetchPlan: [response] });
      setSyntheticValues(failedRuntime);
      failedRuntime.form.submit();
      await settleShoulderRuntime();
      assertFailed(failedRuntime, 1);
    }

    const runtime = runShoulderModule({ fixture, fetchPlan: [{ ok: false, status: 503 }, { ok: true, status: 204 }] });
    setSyntheticValues(runtime);
    const arrow = runtime.form.submitControl.arrow;
    runtime.form.submit();
    await settleShoulderRuntime();
    assertFailed(runtime, 1);
    runtime.form.businessControl.value = 'Updated Company';
    runtime.form.submit();
    await settleShoulderRuntime();

    assert.equal(runtime.requests.length, 2, 'Failure plus retry must issue exactly two requests');
    assert.deepEqual(runtime.requests.map((request) => request.url), ['/', '/']);
    assert.deepEqual(runtime.requests.map((request) => plain({
      method: request.options.method,
      headers: request.options.headers,
      body: request.options.body
    })), [
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'form-name=shoulder-to-shoulder&bot-field=&name=Test+Owner&email=owner%40example.invalid&business=Example+Company'
      },
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'form-name=shoulder-to-shoulder&bot-field=&name=Test+Owner&email=owner%40example.invalid&business=Updated+Company'
      }
    ]);
    assert.equal(runtime.form.getAttribute('aria-busy'), 'false');
    assert.equal(runtime.form.submitControl.disabled, false);
    assert.equal(runtime.form.submitControl.label.textContent, 'Join the Founding Member List');
    assert.equal(runtime.form.submitControl.arrow, arrow);
    assert.equal(runtime.form.submitControl.arrow.getAttribute('aria-hidden'), 'true');
    assert.equal(runtime.form.submitControl.arrow.textContent, '→');
    assert.equal(runtime.form.resetCalls, 1);
    assert.equal(runtime.form.nameControl.value, '');
    assert.equal(runtime.form.emailControl.value, '');
    assert.equal(runtime.form.businessControl.value, '');
    assert.equal(runtime.form.formName.value, 'shoulder-to-shoulder');
    assert.equal(runtime.form.hidden, true);
    assert.equal(runtime.success.hidden, false);
    assert.equal(runtime.document.activeElement, runtime.success);
    assert.deepEqual(runtime.events.map((event) => plain(event.detail)), [
      { event: 'shoulder_interest_form', route: '/shoulder-to-shoulder/', mode: 'shoulder', state: 'submitting', action: 'founding-interest' },
      { event: 'shoulder_interest_form', route: '/shoulder-to-shoulder/', mode: 'shoulder', state: 'failed', action: 'founding-interest' },
      { event: 'shoulder_interest_form', route: '/shoulder-to-shoulder/', mode: 'shoulder', state: 'submitting', action: 'founding-interest' },
      { event: 'shoulder_interest_form', route: '/shoulder-to-shoulder/', mode: 'shoulder', state: 'succeeded', action: 'founding-interest' }
    ]);
    for (const event of runtime.events) {
      assert.deepEqual(Object.keys(event.detail).sort(), ['action', 'event', 'mode', 'route', 'state']);
      const serialized = JSON.stringify(event.detail);
      assert.doesNotMatch(serialized, /Test Owner|owner@example\.invalid|Example Company|Updated Company|form-name|bot-field|status|attempt/i);
    }
    assert.deepEqual(runtime.eventSnapshots.map((snapshot) => snapshot.state), [
      {
        formHidden: false, busy: 'true', submitDisabled: true, label: 'Sending…', arrowText: '→', arrowHidden: 'true', errorHidden: true, successHidden: true, active: 'other',
        name: 'Test Owner', email: 'owner@example.invalid', business: 'Example Company', hiddenName: 'shoulder-to-shoulder', resetCalls: 0, requests: 0
      },
      {
        formHidden: false, busy: 'false', submitDisabled: false, label: 'Join the Founding Member List', arrowText: '→', arrowHidden: 'true', errorHidden: false, successHidden: true, active: 'error',
        name: 'Test Owner', email: 'owner@example.invalid', business: 'Example Company', hiddenName: 'shoulder-to-shoulder', resetCalls: 0, requests: 1
      },
      {
        formHidden: false, busy: 'true', submitDisabled: true, label: 'Sending…', arrowText: '→', arrowHidden: 'true', errorHidden: true, successHidden: true, active: 'error',
        name: 'Test Owner', email: 'owner@example.invalid', business: 'Updated Company', hiddenName: 'shoulder-to-shoulder', resetCalls: 0, requests: 1
      },
      {
        formHidden: true, busy: 'false', submitDisabled: false, label: 'Join the Founding Member List', arrowText: '→', arrowHidden: 'true', errorHidden: true, successHidden: false, active: 'success',
        name: '', email: '', business: '', hiddenName: 'shoulder-to-shoulder', resetCalls: 1, requests: 2
      }
    ]);
  }
});

class Task5ClassList {
  constructor(owner) { this.owner = owner; this.values = new Set(); }
  add(...names) { names.forEach((name) => this.values.add(name)); this.sync(); }
  remove(...names) { names.forEach((name) => this.values.delete(name)); this.sync(); }
  contains(name) { return this.values.has(name); }
  sync() {
    if (this.values.size) this.owner.attributes.set('class', [...this.values].join(' '));
    else this.owner.attributes.delete('class');
  }
}

function task5SelectorMatch(node, selector) {
  selector = selector.trim();
  if (!selector) return false;
  if (selector.includes(',')) return selector.split(',').some((part) => task5SelectorMatch(node, part));
  if (selector.includes(' ')) {
    const parts = selector.split(/\s+/);
    const last = parts.pop();
    if (!task5SelectorMatch(node, last)) return false;
    let ancestor = node.parentNode;
    while (ancestor) {
      if (task5SelectorMatch(ancestor, parts.join(' '))) return true;
      ancestor = ancestor.parentNode;
    }
    return false;
  }
  const checked = selector.endsWith(':checked');
  if (checked) selector = selector.slice(0, -8);
  if (checked && !node.checked) return false;
  const id = selector.match(/#([A-Za-z0-9_-]+)/)?.[1];
  if (id && node.getAttribute('id') !== id) return false;
  const className = selector.match(/\.([A-Za-z0-9_-]+)/)?.[1];
  if (className && !node.classList.contains(className)) return false;
  const tag = selector.match(/^[A-Za-z][A-Za-z0-9-]*/)?.[0];
  if (tag && node.tagName !== tag.toUpperCase()) return false;
  for (const attribute of selector.matchAll(/\[([^\]=]+)(?:="([^"]*)")?\]/g)) {
    if (node.getAttribute(attribute[1]) === null) return false;
    if (attribute[2] !== undefined && node.getAttribute(attribute[1]) !== attribute[2]) return false;
  }
  return true;
}

class Task5Node {
  constructor(tagName = 'div', attributes = {}, text = '', documentRef = null) {
    this.tagName = String(tagName).toUpperCase();
    this.nodeName = this.tagName;
    this.attributes = new Map();
    this.children = [];
    this.parentNode = null;
    this.ownerDocument = documentRef;
    this.hidden = false;
    this.disabled = false;
    this._textContent = String(text);
    this.listeners = new Map();
    this.focusCalls = 0;
    this.rectCalls = 0;
    this.classList = new Task5ClassList(this);
    for (const [name, value] of Object.entries(attributes)) this.setAttribute(name, value);
  }
  get textContent() {
    return this._textContent + this.children.map((child) => child.textContent).join('');
  }
  set textContent(value) {
    this._textContent = String(value);
    this.children = [];
  }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) {
    const stringValue = String(value);
    this.attributes.set(name, stringValue);
    if (name === 'class') this.classList.values = new Set(stringValue.split(/\s+/).filter(Boolean));
  }
  removeAttribute(name) { this.attributes.delete(name); }
  hasAttribute(name) { return this.attributes.has(name); }
  appendChild(child) {
    if (!child) throw new Error('appendChild requires a node');
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    child.ownerDocument = this.ownerDocument;
    this.children.push(child);
    return child;
  }
  removeChild(child) {
    const index = this.children.indexOf(child);
    if (index < 0) throw new Error('node is not a child');
    this.children.splice(index, 1);
    child.parentNode = null;
    return child;
  }
  replaceChildren(...children) {
    for (const child of this.children) child.parentNode = null;
    this.children = [];
    this._textContent = '';
    children.forEach((child) => this.appendChild(child));
  }
  descendants() { return this.children.flatMap((child) => [child, ...child.descendants()]); }
  querySelectorAll(selector) { return this.descendants().filter((node) => task5SelectorMatch(node, selector)); }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  closest(selector) {
    let node = this;
    while (node) {
      if (task5SelectorMatch(node, selector)) return node;
      node = node.parentNode;
    }
    return null;
  }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  removeEventListener(type, listener) {
    const listeners = this.listeners.get(type) || [];
    const index = listeners.indexOf(listener);
    if (index >= 0) listeners.splice(index, 1);
  }
  fire(type, target = this) {
    const event = {
      type,
      target,
      currentTarget: this,
      defaultPrevented: false,
      preventDefault() { this.defaultPrevented = true; }
    };
    for (const listener of [...(this.listeners.get(type) || [])]) listener(event);
    return event;
  }
  click() { return this.fire('click', this); }
  focus() {
    this.focusCalls += 1;
    const naturallyFocusable = ['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'SUMMARY'].includes(this.tagName);
    if (this.ownerDocument && (naturallyFocusable || this.getAttribute('tabindex') !== null)) this.ownerDocument.activeElement = this;
  }
  getBoundingClientRect() {
    this.rectCalls += 1;
    return { top: this._top ?? 320, left: 20, right: 360, bottom: (this._top ?? 320) + 44, width: 340, height: 44 };
  }
}

class Task5Control extends Task5Node {
  constructor(record, documentRef) {
    const [step, tag, id, name, type, required, autocomplete, rows, min, max, questionLabel, options, authoredValue] = record;
    super(tag, { id, name, ...(required ? { required: '' } : {}), ...(autocomplete ? { autocomplete } : {}), ...(rows ? { rows } : {}), ...(min !== null ? { min } : {}), ...(max !== null ? { max } : {}) }, '', documentRef);
    this.stepIndex = step;
    this._type = type;
    this.value = authoredValue ?? (['radio', 'checkbox'].includes(type) ? options[0][0] : '');
    this.defaultValue = this.value;
    this.checked = false;
    this.defaultChecked = false;
    this.name = name;
    this.required = required;
    this.disabled = false;
    this.questionLabel = questionLabel;
    this.optionLabel = ['radio', 'checkbox'].includes(type) ? options[0][1] : null;
    this.options = type === 'select-one' ? options.map(([value, text], index) => ({ value, text, textContent: text, selected: index === 0, defaultSelected: index === 0 })) : [];
    this.reportValidityCalls = 0;
    this.setAttribute('type', type === 'textarea' || type === 'select-one' ? type : type);
  }
  get type() { return this._type; }
  set type(value) { this._type = String(value); this.setAttribute('type', this._type); }
  get validity() {
    const value = String(this.value ?? '');
    const valueMissing = this.required && !value.trim();
    const typeMismatch = !valueMissing && value !== '' && ((this.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) || (this.type === 'url' && !/^https:\/\/.+/.test(value)));
    const rangeUnderflow = this.type === 'range' && Number(value) < Number(this.getAttribute('min'));
    const rangeOverflow = this.type === 'range' && Number(value) > Number(this.getAttribute('max'));
    return { valueMissing, typeMismatch, badInput: false, rangeUnderflow, rangeOverflow, valid: !(valueMissing || typeMismatch || rangeUnderflow || rangeOverflow) };
  }
  checkValidity() { return this.validity.valid; }
  reportValidity() { this.reportValidityCalls += 1; return this.checkValidity(); }
}

function task5ManifestFor(modeKey) {
  if (modeKey === 'private') return privateManifest;
  if (modeKey === 'fractional') return fractionalManifest;
  return speakingManifest;
}

class Task5Step extends Task5Node {
  constructor(modeKey, index, config, documentRef) {
    const task5 = modeKey !== 'speaking';
    const review = index === config.steps.length - 1;
    super(review ? 'section' : 'fieldset', {
      'data-step': '',
      ...(task5 ? { 'data-step-id': config.steps[index][0], 'data-step-title': config.steps[index][1] } : {}),
      ...(review ? { 'data-review': '', 'aria-label': 'Review your answers' } : {})
    }, '', documentRef);
    this.index = index;
    this.review = review;
    this.heading = new Task5Node(review ? 'h2' : 'legend', {}, review ? 'Review your answers' : config.steps[index][1], documentRef);
    this.heading._top = 360 + (index * 200);
    this.appendChild(this.heading);
    if (review) {
      this.reviewList = new Task5Node('div', { 'data-review-list': '' }, '', documentRef);
      this.appendChild(this.reviewList);
      this.privacy = new Task5Node('p', { class: 'privacy-note' }, 'By submitting, you confirm the information is accurate. It goes directly to Nick’s team, is used only to evaluate fit, and is handled per the privacy policy.', documentRef);
      this.appendChild(this.privacy);
    }
  }
}

class Task5Form extends Task5Node {
  constructor(modeKey, fixture, options, documentRef) {
    const config = formModes[modeKey];
    const opening = fixture.match(/^<form\b[^>]*>/)?.[0] || '';
    const task5 = modeKey !== 'speaking';
    super('form', {
      name: options.badName ? 'changed' : config.name,
      method: options.badMethod ? 'GET' : 'POST',
      'data-stepper': '',
      ...(task5 ? { 'data-persist': options.badPersist ? 'session' : 'none', class: 'nc-form', 'aria-busy': 'false' } : {})
    }, '', documentRef);
    this.modeKey = modeKey;
    this.fixture = fixture;
    this.config = config;
    this.hidden = false;
    this.resetCalls = 0;
    this.requestSubmitCalls = 0;
    this.formName = new Task5Control([0, 'input', `${config.name}-identity`, 'form-name', 'hidden', false, null, null, null, null, ''], documentRef);
    this.formName.value = options.badHiddenName ? 'changed' : config.name;
    this.formName.defaultValue = this.formName.value;
    this.honeypot = new Task5Control([0, 'input', `${config.name}-bot`, 'bot-field', 'text', false, 'off', null, null, null, ''], documentRef);
    this.honeypot.setAttribute('tabindex', '-1');
    this.appendChild(this.formName);
    this.appendChild(this.honeypot);
    this.progress = task5 ? new Task5Node('nav', { 'data-stepper-progress': '', 'aria-label': config.progressLabel }, '', documentRef) : null;
    if (this.progress) {
      this.progress.hidden = true;
      this.currentName = new Task5Node('span', { 'data-stepper-current': '' }, '', documentRef);
      this.progressList = new Task5Node('ol', { 'data-stepper-list': '' }, '', documentRef);
      config.steps.forEach((step) => this.progressList.appendChild(new Task5Node('li', { 'data-stepper-progress-item': step[0] }, step[1], documentRef)));
      this.progress.appendChild(this.currentName);
      this.progress.appendChild(this.progressList);
      this.appendChild(this.progress);
    }
    this.errorSummary = task5 ? new Task5Node('div', { 'data-error-summary': '', tabindex: '-1', role: 'alert', 'aria-labelledby': `${config.name}-error-title` }, '', documentRef) : null;
    if (this.errorSummary) { this.errorSummary.hidden = true; this.appendChild(this.errorSummary); }
    this.steps = config.steps.map((_, index) => new Task5Step(modeKey, index, config, documentRef));
    this.visibleControls = task5ManifestFor(modeKey).map((record) => new Task5Control(record, documentRef));
    for (const control of this.visibleControls) {
      const step = this.steps[control.stepIndex];
      const wrapper = new Task5Node('div', { class: 'frow' }, '', documentRef);
      const label = new Task5Node('label', { for: control.getAttribute('id') }, control.optionLabel || control.questionLabel, documentRef);
      wrapper.appendChild(label);
      wrapper.appendChild(control);
      step.appendChild(wrapper);
    }
    this.steps.forEach((step) => this.appendChild(step));
    this.reviewList = this.steps.at(-1).reviewList;
    this.errorReceipt = new Task5Node('div', { 'data-error': '', tabindex: '-1', role: 'alert' }, 'Your submission did not send. Everything you entered is still here. Please try again.', documentRef);
    this.errorReceipt.hidden = true;
    this.appendChild(this.errorReceipt);
    this.nav = new Task5Node('div', { 'data-fnav': '', class: 'fnav' }, '', documentRef);
    this.nav.hidden = !task5;
    this.counter = new Task5Node('span', { 'data-counter': '' }, '', documentRef);
    this.counter.hidden = task5;
    this.back = new Task5Node('button', { 'data-back': '', type: 'button' }, 'Back', documentRef);
    this.back.type = 'button';
    this.back.hidden = true;
    this.next = new Task5Node('button', { 'data-next': '', type: task5 ? 'submit' : 'button', 'data-submit-label': config.submitLabel }, task5 ? '' : 'Continue', documentRef);
    this.next.type = task5 ? 'submit' : 'button';
    this.nextLabel = task5 ? new Task5Node('span', { 'data-next-label': '' }, config.submitLabel, documentRef) : null;
    if (this.nextLabel) this.next.appendChild(this.nextLabel);
    this.nav.appendChild(this.counter);
    this.nav.appendChild(this.back);
    this.nav.appendChild(this.next);
    this.appendChild(this.nav);
    this.elements = [this.formName, this.honeypot, ...this.visibleControls];
    if (opening.includes('data-netlify="true"')) this.setAttribute('data-netlify', 'true');
    if (opening.includes('netlify-honeypot="bot-field"')) this.setAttribute('netlify-honeypot', 'bot-field');
  }
  requestSubmit() {
    this.requestSubmitCalls += 1;
    this.fire('submit', this);
  }
  reset() {
    this.resetCalls += 1;
    for (const control of this.elements) {
      control.value = control.defaultValue;
      control.checked = control.defaultChecked;
      if (control.options?.length) control.options.forEach((option) => { option.selected = option.defaultSelected; });
    }
  }
}

function makeTask5DomRealistic(form, documentRef) {
  form.fixtureGroups = [];
  form.fixtureLegends = [];
  form.fixtureLabels = [];
  form.fixtureOutputs = [];
  const groups = new Map();
  for (const step of form.steps.slice(0, -1)) step.replaceChildren(step.heading);
  for (const control of form.visibleControls) {
    const step = form.steps[control.stepIndex];
    const id = control.getAttribute('id');
    const question = control.questionLabel;
    const option = control.optionLabel;
    if (control.type === 'radio' || control.type === 'checkbox') {
      const key = `${control.stepIndex}:${question}`;
      let group = groups.get(key);
      if (!group) {
        group = new Task5Node('fieldset', { class: 'group nc-form-group' }, '', documentRef);
        const legend = new Task5Node('legend', {}, question, documentRef);
        group.appendChild(legend);
        step.appendChild(group);
        groups.set(key, group);
        form.fixtureGroups.push(group);
        form.fixtureLegends.push(legend);
      }
      const row = new Task5Node('div', { class: 'choice' }, '', documentRef);
      const label = new Task5Node('label', { for: id }, option, documentRef);
      row.appendChild(control);
      row.appendChild(label);
      group.appendChild(row);
      form.fixtureLabels.push(label);
      continue;
    }
    const wrapper = new Task5Node('div', { class: control.type === 'range' ? 'frow rangerow' : 'frow' }, '', documentRef);
    const label = new Task5Node('label', { for: id }, question, documentRef);
    wrapper.appendChild(label);
    wrapper.appendChild(control);
    form.fixtureLabels.push(label);
    if (control.type === 'range') {
      const output = new Task5Node('output', { for: id, 'aria-live': 'polite' }, control.value, documentRef);
      wrapper.appendChild(output);
      form.fixtureOutputs.push(output);
    }
    step.appendChild(wrapper);
  }
}

class Task5FormData {
  constructor(form) {
    if (form.throwFormData) throw new Error('FormData construction failed');
    this.values = [];
    for (const control of form.elements) {
      if (!control.name || control.disabled) continue;
      if (['checkbox', 'radio'].includes(control.type) && !control.checked) continue;
      this.values.push([control.name, String(control.value ?? '')]);
    }
  }
  [Symbol.iterator]() { return this.values[Symbol.iterator](); }
}

function task5NativeSnapshot(runtime) {
  const form = runtime.form;
  const attribute = (node, name) => node?.attributes?.get(name) ?? null;
  return {
    stepHidden: form.steps.map((step) => step.hidden),
    progressHidden: form.progress?.hidden ?? null,
    progressCurrent: form.currentName?.textContent ?? null,
    progressStates: form.progressList?.children?.map((item) => attribute(item, 'data-state')) ?? null,
    counterHidden: form.counter.hidden,
    counterText: form.counter.textContent,
    navHidden: form.nav.hidden,
    backHidden: form.back.hidden,
    backDisabled: form.back.disabled,
    nextType: form.next.type,
    nextDisabled: form.next.disabled,
    nextLabel: form.nextLabel?.textContent ?? form.next.textContent,
    ariaBusy: attribute(form, 'aria-busy'),
    busyClass: form.classList?.contains?.('nc-form-busy') ?? false,
    ready: attribute(form, 'data-stepper-ready'),
    formHidden: form.hidden,
    errorHidden: form.errorReceipt.hidden,
    summaryHidden: form.errorSummary?.hidden ?? null,
    reviewText: Array.isArray(form.reviewList.children) ? form.reviewList.textContent : null,
    successHidden: runtime.success.hidden,
    formListeners: [...form.listeners.values()].reduce((sum, list) => sum + list.length, 0),
    nextListeners: [...form.next.listeners.values()].reduce((sum, list) => sum + list.length, 0),
    storageCalls: { ...runtime.storageCalls },
    events: runtime.events.length,
    focus: attribute(runtime.document.activeElement, 'id'),
    scrolls: runtime.scrolls.length,
    resets: form.resetCalls,
    requests: runtime.requests.length
  };
}

function task5StateSnapshot(runtime) {
  const form = runtime.form;
  const current = form.steps.findIndex((step) => !step.hidden);
  return {
    current,
    stepHidden: form.steps.map((step) => step.hidden),
    formHidden: form.hidden,
    busy: form.getAttribute('aria-busy'),
    busyClass: form.classList.contains('nc-form-busy'),
    currentName: form.currentName?.textContent ?? null,
    counterText: form.counter.textContent,
    progressStates: form.progressList?.children.map((item) => item.getAttribute('data-state')) ?? null,
    backHidden: form.back.hidden,
    nextDisabled: form.next.disabled,
    backDisabled: form.back.disabled,
    nextLabel: form.nextLabel?.textContent ?? form.next.textContent,
    errorHidden: form.errorReceipt.hidden,
    summaryHidden: form.errorSummary?.hidden ?? null,
    successHidden: runtime.success.hidden,
    active: runtime.document.activeElement?.getAttribute?.('id') || runtime.document.activeElement?.getAttribute?.('data-step-id') || runtime.document.activeElement?.tagName || null,
    resetCalls: form.resetCalls,
    requests: runtime.requests.length,
    values: Object.fromEntries(form.visibleControls.map((control) => [control.getAttribute('id'), control.value])),
    hiddenName: form.formName.value,
    reviewText: form.reviewList.textContent
  };
}

function applyTask5MissingCapability(runtime, capability) {
  const form = runtime.form;
  const control = form.visibleControls[0];
  const node = form.steps[0];
  const targets = {
    'form.requestSubmit': [form, 'requestSubmit'], 'form.reset': [form, 'reset'], 'form.addEventListener': [form, 'addEventListener'], 'form.removeEventListener': [form, 'removeEventListener'],
    'node.querySelector': [node, 'querySelector'], 'node.querySelectorAll': [node, 'querySelectorAll'], 'node.closest': [control, 'closest'], 'node.getAttribute': [control, 'getAttribute'],
    'node.setAttribute': [control, 'setAttribute'], 'node.removeAttribute': [control, 'removeAttribute'], 'node.hasAttribute': [control, 'hasAttribute'],
    'classList.add': [form.classList, 'add'], 'classList.remove': [form.classList, 'remove'], 'control.checkValidity': [control, 'checkValidity'],
    'target.focus': [form.steps[0].heading, 'focus'], 'target.getBoundingClientRect': [form.steps[0].heading, 'getBoundingClientRect'], 'window.scrollTo': [runtime.window, 'scrollTo'],
    'document.createElement': [runtime.document, 'createElement'], 'node.appendChild': [form.reviewList, 'appendChild'], 'node.removeChild': [form.reviewList, 'removeChild'], 'node.replaceChildren': [form.reviewList, 'replaceChildren'],
    fetch: [runtime.contextGlobals, 'fetch'], FormData: [runtime.contextGlobals, 'FormData'], URLSearchParams: [runtime.contextGlobals, 'URLSearchParams'], CustomEvent: [runtime.contextGlobals, 'CustomEvent'],
    'window.dispatchEvent': [runtime.window, 'dispatchEvent']
  };
  if (targets[capability]) targets[capability][0][targets[capability][1]] = undefined;
  else if (capability === 'window.location.pathname') runtime.window.location.pathname = null;
  else if (capability === 'state.hidden') delete form.steps[0].hidden;
  else if (capability === 'state.type') delete form.next.type;
  else if (capability === 'state.disabled') delete form.back.disabled;
  else if (capability === 'state.value') delete control.value;
  else if (capability === 'state.checked') delete form.visibleControls.find((candidate) => ['radio', 'checkbox'].includes(candidate.type)).checked;
  else if (capability === 'state.name') delete control.name;
  else if (capability === 'state.elements') delete form.elements;
  else if (capability === 'state.textContent') delete form.nextLabel._textContent;
}

function task5ReviewTarget(runtime, target) {
  const [kind, first, second] = String(target).split(':');
  const form = runtime.form;
  if (kind === 'form') return form;
  if (kind === 'form-class-list') return form.classList;
  if (kind === 'step') return form.steps[Number(first)];
  if (kind === 'heading') return form.steps[Number(first)]?.heading;
  if (kind === 'control') return form.visibleControls[Number(first)];
  if (kind === 'control-parent') return form.visibleControls[Number(first)]?.parentNode;
  if (kind === 'group') return (form.fixtureGroups || [])[Number(first)];
  if (kind === 'legend') return (form.fixtureLegends || form.querySelectorAll('legend'))[Number(first)];
  if (kind === 'label') return (form.fixtureLabels || form.querySelectorAll('label'))[Number(first)];
  if (kind === 'output') return (form.fixtureOutputs || form.querySelectorAll('output'))[Number(first)];
  if (kind === 'select-option') return form.visibleControls[Number(first)]?.options?.[Number(second)];
  if (kind === 'progress') return form.progress;
  if (kind === 'current-name') return form.currentName;
  if (kind === 'progress-list') return form.progressList;
  if (kind === 'progress-item') return form.progressList?.children?.[Number(first)];
  if (kind === 'error-summary') return form.errorSummary;
  if (kind === 'review-list') return form.reviewList;
  if (kind === 'error-receipt') return form.errorReceipt;
  if (kind === 'success') return runtime.success;
  if (kind === 'identity') return form.formName;
  if (kind === 'honeypot') return form.honeypot;
  if (kind === 'nav') return form.nav;
  if (kind === 'counter') return form.counter;
  if (kind === 'back') return form.back;
  if (kind === 'next') return form.next;
  if (kind === 'next-label') return form.nextLabel;
  return null;
}

function applyTask5ReviewCapability(runtime, spec) {
  const target = task5ReviewTarget(runtime, spec.target);
  assert.ok(target, `missing review capability target ${spec.target}`);
  if (spec.mode === 'volatile') {
    const original = target[spec.member];
    let reads = 0;
    Object.defineProperty(target, spec.member, {
      configurable: true,
      get() {
        reads += 1;
        return reads === 1 && typeof original === 'function' ? original.bind(target) : undefined;
      }
    });
    return;
  }
  if (spec.mode === 'throw') {
    const original = target[spec.member];
    assert.equal(typeof original, 'function', `throw capability ${spec.target}.${spec.member} is not callable`);
    Object.defineProperty(target, spec.member, {
      configurable: true,
      writable: true,
      value() { throw new Error(`review fixture failure: ${spec.target}.${spec.member}`); }
    });
    return;
  }
  Object.defineProperty(target, spec.member, { configurable: true, writable: true, value: undefined });
}

function task5ReviewCapabilityCases(modeKey) {
  const formMode = formModes[modeKey];
  const manifest = task5ManifestFor(modeKey);
  const task5 = modeKey !== 'speaking';
  const cases = [];
  const add = (target, members) => members.forEach((member) => cases.push({ target, member }));
  add('form', task5
    ? ['requestSubmit', 'reset', 'addEventListener', 'removeEventListener', 'querySelectorAll', 'getAttribute', 'setAttribute', 'removeAttribute', 'elements', 'hidden']
    : ['requestSubmit', 'addEventListener', 'removeEventListener', 'querySelectorAll', 'getAttribute', 'setAttribute', 'removeAttribute', 'elements', 'hidden']);
  if (task5) add('form', ['classList']);
  if (task5) add('form-class-list', ['add', 'remove']);
  for (let index = 0; index < formMode.steps.length; index += 1) {
    add(`step:${index}`, task5 ? ['querySelector', 'getAttribute', 'hasAttribute', 'hidden'] : ['querySelector', 'hasAttribute', 'hidden']);
    add(`heading:${index}`, ['setAttribute', 'focus', 'getBoundingClientRect', 'textContent']);
  }
  for (let index = 0; index < manifest.length; index += 1) {
    const type = manifest[index][4];
    const members = task5
      ? ['closest', 'getAttribute', 'setAttribute', 'removeAttribute', 'checkValidity', 'focus', 'getBoundingClientRect', 'value', 'name', 'type', 'required', 'disabled', 'parentNode', 'validity']
      : ['closest', 'getAttribute', 'checkValidity', 'reportValidity', 'value', 'name', 'type', 'required', 'disabled'];
    if (type === 'radio' || type === 'checkbox') members.push('checked');
    if (type === 'select-one') members.push('options');
    add(`control:${index}`, members);
    if (task5) add(`control-parent:${index}`, ['appendChild', 'removeChild']);
    if (type === 'select-one') {
        for (let option = 0; option < manifest[index][11].length; option += 1) add(`select-option:${index}:${option}`, task5 ? ['value', 'text', 'textContent', 'selected'] : ['value', 'text', 'textContent']);
      }
  }
  const probe = {
    groups: task5 ? new Set(manifest.filter((record) => ['radio', 'checkbox'].includes(record[4])).map((record) => `${record[0]}:${record[10]}`)).size : 0,
    legends: task5 ? new Set(manifest.filter((record) => ['radio', 'checkbox'].includes(record[4])).map((record) => `${record[0]}:${record[10]}`)).size : 0,
    labels: manifest.length,
    outputs: manifest.filter((record) => record[4] === 'range').length
  };
  for (let index = 0; index < probe.groups; index += 1) add(`group:${index}`, ['querySelector']);
  for (let index = 0; index < probe.legends; index += 1) add(`legend:${index}`, ['textContent']);
  for (let index = 0; index < probe.labels; index += 1) add(`label:${index}`, ['textContent']);
  for (let index = 0; index < probe.outputs; index += 1) add(`output:${index}`, ['textContent']);
  add('review-list', task5 ? ['replaceChildren', 'children'] : ['replaceChildren']);
  add('error-receipt', ['focus', 'hidden']);
  add('success', task5 ? ['focus', 'hidden'] : ['setAttribute', 'focus', 'hidden']);
  add('identity', ['getAttribute', 'value', 'name', 'disabled']);
  add('honeypot', ['getAttribute', 'value', 'name', 'disabled']);
  add('nav', ['hidden']);
  add('counter', ['hidden', 'textContent']);
  add('back', ['addEventListener', 'removeEventListener', 'hidden', 'disabled']);
  add('next', ['addEventListener', 'removeEventListener', 'type', 'disabled', 'textContent']);
  if (task5) {
    add('progress', ['getAttribute', 'hidden']);
    add('current-name', ['textContent']);
    add('progress-list', ['children']);
    for (let index = 0; index < formMode.steps.length; index += 1) add(`progress-item:${index}`, ['getAttribute', 'setAttribute', 'removeAttribute', 'textContent']);
    add('error-summary', ['replaceChildren', 'focus', 'getBoundingClientRect', 'hidden', 'children']);
    add('next-label', ['textContent']);
  }
  return cases;
}

function runTask5Module(modeKey, options = {}) {
  const config = formModes[modeKey];
  const sourceHtml = modeKey === 'private' ? privateApplicationHtml : modeKey === 'fractional' ? fractionalInquiryHtml : speakingInquiryHtml;
  const authored = extractFormByName(sourceHtml, config.name);
  const fixture = options.fixture || authored;
  const storageCalls = { get: 0, set: 0, remove: 0 };
  const sessionStorage = {
    getItem() { storageCalls.get += 1; return null; },
    setItem() { storageCalls.set += 1; },
    removeItem() { storageCalls.remove += 1; }
  };
  const localStorage = {
    getItem() { throw new Error('localStorage is forbidden'); },
    setItem() { throw new Error('localStorage is forbidden'); },
    removeItem() { throw new Error('localStorage is forbidden'); }
  };
  const createdNodes = [];
  const generatedCounts = new Map();
  const document = {
    readyState: 'complete',
    activeElement: new Task5Node('div', { id: 'initial-focus' }),
    createElement(tag) {
      const node = new Task5Node(tag, {}, '', document);
      const normalized = String(tag).toLowerCase();
      const occurrence = (generatedCounts.get(normalized) || 0) + 1;
      generatedCounts.set(normalized, occurrence);
      const applies = (spec) => spec?.tag === normalized
        && (!Number.isInteger(spec.occurrence) || spec.occurrence === occurrence)
        && (!Number.isInteger(spec.afterOccurrence) || occurrence > spec.afterOccurrence);
      if (applies(options.generatedCapability)) {
        const path = String(options.generatedCapability.member).split('.');
        const target = path.length === 1 ? node : node[path[0]];
        const member = path.at(-1);
        Object.defineProperty(target, member, { configurable: true, writable: true, value: undefined });
      }
      if (applies(options.generatedThrows)) {
        const member = options.generatedThrows.member;
        if (options.generatedThrows.kind === 'getter') {
          let stored = node[member];
          Object.defineProperty(node, member, {
            configurable: true,
            get() { throw new Error(`generated ${normalized}.${member} read failed`); },
            set(value) { stored = value; }
          });
        } else {
          Object.defineProperty(node, member, {
            configurable: true,
            writable: true,
            value() { throw new Error(`generated ${normalized}.${member} failed`); }
          });
        }
      }
      createdNodes.push(node);
      return node;
    },
    querySelectorAll(selector) { return selector === 'form[data-stepper]' ? [form] : []; },
    querySelector(selector) { return selector === '[data-success]' ? success : null; },
    getElementById(id) { return [form, success, ...form.descendants()].find((node) => node.getAttribute?.('id') === id) || null; },
    addEventListener() {}
  };
  const form = new Task5Form(modeKey, fixture, options, document);
  if (options.realisticDom || modeKey !== 'speaking') makeTask5DomRealistic(form, document);
  const success = new Task5Node('div', { 'data-success': '', ...(modeKey === 'speaking' ? {} : { tabindex: '-1' }), role: 'status', id: `${config.name}-success` }, '', document);
  success.hidden = true;
  const successHeading = new Task5Node('h2', {}, modeKey === 'speaking' ? 'Inquiry received.' : config.successHeading, document);
  const successBody = new Task5Node('p', {}, modeKey === 'speaking' ? 'Nick’s team reviews every speaking inquiry personally and replies either way, with availability, fit, and next steps when the room is right.' : config.successBody, document);
  success.appendChild(successHeading); success.appendChild(successBody);
  const events = [];
  const eventSnapshots = [];
  const scrolls = [];
  const history = { length: 4, state: { route: config.route }, calls: 0, pushState() { this.calls += 1; }, replaceState() { this.calls += 1; }, back() { this.calls += 1; } };
  const requests = [];
  const pending = [];
  const fetchPlan = [...(options.fetchPlan || [])];
  function fetch(url, requestOptions) {
    requests.push({ url, options: requestOptions });
    const result = fetchPlan.length ? fetchPlan.shift() : { ok: true, status: 200 };
    if (result === 'throw') throw new Error('fetch failed synchronously');
    if (result === 'missing') return undefined;
    if (result === 'reject') return Promise.reject(new Error('request rejected'));
    if (result === 'pending') {
      let resolve;
      let reject;
      const promise = new Promise((resolvePromise, rejectPromise) => { resolve = resolvePromise; reject = rejectPromise; });
      pending.push({ resolve, reject });
      return promise;
    }
    return Promise.resolve(result);
  }
  const runtime = { form, success, document, storageCalls, events, eventSnapshots, scrolls, history, requests, pending, createdNodes, customEventCalls: 0 };
  const window = {
    location: { pathname: config.route, href: `http://127.0.0.1${config.route}`, hash: options.hash || '', search: '' },
    history,
    scrollY: 120,
    scrollTo(optionsValue) { scrolls.push(plain(optionsValue)); },
    dispatchEvent(event) {
      if (options.dispatchThrows) throw new Error('dispatch failed');
      events.push(event); eventSnapshots.push({ detail: plain(event.detail), state: task5StateSnapshot(runtime) }); return true;
    }
  };
  runtime.window = window;
  function Task5CustomEvent(type, eventOptions) {
    runtime.customEventCalls += 1;
    if (Number.isInteger(options.customEventThrowAfter) && runtime.customEventCalls > options.customEventThrowAfter) throw new Error('CustomEvent construction failed');
    return new FakeCustomEvent(type, eventOptions);
  }
  const contextGlobals = { window, document, CustomEvent: Task5CustomEvent, FormData: Task5FormData, URLSearchParams, fetch, sessionStorage, localStorage, location: window.location, console: { log() { throw new Error('console output forbidden'); }, warn() { throw new Error('console output forbidden'); }, error() { throw new Error('console output forbidden'); } } };
  runtime.contextGlobals = contextGlobals;
  if (options.throwFormData) form.throwFormData = true;
  if (options.missingCapability) applyTask5MissingCapability(runtime, options.missingCapability);
  if (options.reviewCapability) applyTask5ReviewCapability(runtime, options.reviewCapability);
  runtime.preSnapshot = task5NativeSnapshot(runtime);
  const context = vm.createContext(contextGlobals);
  runtime.context = context;
  try { vm.runInContext(formStepperSource, context); } catch (error) { runtime.bootError = error; }
  return runtime;
}

async function settleTask5Runtime() {
  for (let index = 0; index < 10; index += 1) await Promise.resolve();
}

function setTask5Value(runtime, id, value, eventType = 'input') {
  const control = runtime.form.visibleControls.find((candidate) => candidate.getAttribute('id') === id);
  assert.ok(control, `missing controlled field ${id}`);
  if (['checkbox', 'radio'].includes(control.type)) control.checked = Boolean(value);
  else control.value = String(value);
  runtime.form.fire(eventType, control);
  return control;
}

function fillTask5Required(runtime) {
  const values = runtime.form.modeKey === 'private'
    ? { 'paa-name': 'Test Owner', 'paa-email': 'owner@example.invalid', 'paa-business': 'Example Company', 'paa-what_you_sell': 'Synthetic product context.', 'paa-top_problems': 'Synthetic constraint context.' }
    : runtime.form.modeKey === 'fractional'
      ? { 'fei-name': 'Test Sponsor', 'fei-company': 'Example Company', 'fei-email': 'sponsor@example.invalid', 'fei-outcome_needed': 'Synthetic mandate context.' }
      : { 'spk-name': 'Test Organizer', 'spk-organization': 'Example Event', 'spk-email': 'organizer@example.invalid' };
  for (const [id, value] of Object.entries(values)) setTask5Value(runtime, id, value);
}

function advanceToReview(runtime) {
  fillTask5Required(runtime);
  while (runtime.form.steps.findIndex((step) => !step.hidden) < runtime.form.steps.length - 1) runtime.form.next.click();
}

check('Task 5 Private source preserves the focused shell and exposes the exact five-step native-first contract', () => {
  assert.match(privateApplicationHtml, /<title>Apply for Private 1:1 Advisory \| Nick Cavuoto<\/title>/);
  assert.match(privateApplicationHtml, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/private-advisory-application\/">/);
  assert.match(privateApplicationHtml, /<h1 class="cine-h1 in-2">Tell the truth\. <span class="lift">Do not try to impress\.<\/span><\/h1>/);
  assert.match(privateApplicationHtml, /href="#form" class="button button--primary">Start the application/);
  assert.match(privateApplicationHtml, /<footer class="site-footer" id="contact">/);
  assert.equal((privateApplicationHtml.match(/<h1\b/g) || []).length, 1);
  assert.equal((privateApplicationHtml.match(/<footer\b/g) || []).length, 1);
  assert.deepEqual(extractStylesheetHrefs(privateApplicationHtml), [
    '/assets/css/fonts.css?v=20260812', '/assets/css/foundations.css?v=20260812', '/assets/css/section-patterns.css?v=20260812', '/assets/css/instruments.css?v=20260812', '/assets/css/enhance.css?v=20260812', '/assets/css/cine-hero.css?v=20260812', '/assets/css/forms.css?v=20260812'
  ]);
  assert.deepEqual(extractScriptSources(privateApplicationHtml), ['/assets/js/form-stepper.js?v=20260812', '/assets/js/route-context.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812']);
  const form = extractFormByName(privateApplicationHtml, formModes.private.name);
  const opening = form.match(/^<form\b[^>]*>/)?.[0] || '';
  for (const token of ['method="POST"', 'data-netlify="true"', 'netlify-honeypot="bot-field"', 'data-stepper', 'data-persist="none"', 'class="nc-form"', 'aria-busy="false"']) assert.ok(opening.includes(token), `Private form missing ${token}`);
  assert.doesNotMatch(opening, /\s(?:action|enctype|target|novalidate|autocomplete)\s*=/i);
  const steps = stepSlices(form);
  assert.equal(steps.length, 5);
  assert.deepEqual(steps.map((step) => [attributeValue(step.match(/^<[^>]+>/)?.[0] || '', 'data-step-id'), attributeValue(step.match(/^<[^>]+>/)?.[0] || '', 'data-step-title')]), formModes.private.steps);
  assert.match(form, /<[^>]+(?=[^>]*\bdata-stepper-progress)(?=[^>]*\bhidden)[^>]*>/);
  assert.match(form, /<[^>]+(?=[^>]*\bdata-error-summary)(?=[^>]*\bhidden)(?=[^>]*\btabindex="-1")(?=[^>]*\brole="alert")[^>]*>/);
  assert.match(form, /<div\b(?=[^>]*\bdata-fnav)[^>]*>/);
  assert.match(form, /<span\b(?=[^>]*\bdata-counter)(?=[^>]*\bhidden)[^>]*>/);
  assert.match(form, /<button\b(?=[^>]*\bdata-back)(?=[^>]*\bhidden)(?=[^>]*\btype="button")[^>]*>Back<\/button>/);
  assert.match(form, /<button\b(?=[^>]*\bdata-next)(?=[^>]*\btype="submit")(?=[^>]*\bdata-submit-label="Submit application")[^>]*>\s*<span data-next-label>Submit application<\/span>\s*<\/button>/);
  assert.doesNotMatch(form, /<noscript>[\s\S]*?<button\b[^>]*type="submit"/);
  assert.doesNotMatch(privateApplicationHtml, /data-sx-dock|class="[^"]*sx-progress|data-dock-protect|\/assets\/js\/menu\.js/);
});

check('Task 5 Fractional source preserves the focused shell and exposes the exact four-step native-first contract', () => {
  assert.match(fractionalInquiryHtml, /<title>Start an Executive Conversation \| Nick Cavuoto<\/title>/);
  assert.match(fractionalInquiryHtml, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/fractional-executive-inquiry\/">/);
  assert.match(fractionalInquiryHtml, /<h1 class="cine-h1 in-2">Is there a meaningful initiative, <span class="lift">a sponsor, and a mandate\?<\/span><\/h1>/);
  assert.match(fractionalInquiryHtml, /href="#form" class="button button--primary">Start the inquiry/);
  assert.match(fractionalInquiryHtml, /<footer class="site-footer" id="contact">/);
  assert.equal((fractionalInquiryHtml.match(/<h1\b/g) || []).length, 1);
  assert.equal((fractionalInquiryHtml.match(/<footer\b/g) || []).length, 1);
  assert.deepEqual(extractStylesheetHrefs(fractionalInquiryHtml), [
    '/assets/css/fonts.css?v=20260812', '/assets/css/foundations.css?v=20260812', '/assets/css/section-patterns.css?v=20260812', '/assets/css/instruments.css?v=20260812', '/assets/css/enhance.css?v=20260812', '/assets/css/cine-hero.css?v=20260812', '/assets/css/forms.css?v=20260812'
  ]);
  assert.deepEqual(extractScriptSources(fractionalInquiryHtml), ['/assets/js/form-stepper.js?v=20260812', '/assets/js/route-context.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812']);
  const form = extractFormByName(fractionalInquiryHtml, formModes.fractional.name);
  const opening = form.match(/^<form\b[^>]*>/)?.[0] || '';
  for (const token of ['method="POST"', 'data-netlify="true"', 'netlify-honeypot="bot-field"', 'data-stepper', 'data-persist="none"', 'class="nc-form"', 'aria-busy="false"']) assert.ok(opening.includes(token), `Fractional form missing ${token}`);
  assert.doesNotMatch(opening, /\s(?:action|enctype|target|novalidate|autocomplete)\s*=/i);
  const steps = stepSlices(form);
  assert.equal(steps.length, 4);
  assert.deepEqual(steps.map((step) => [attributeValue(step.match(/^<[^>]+>/)?.[0] || '', 'data-step-id'), attributeValue(step.match(/^<[^>]+>/)?.[0] || '', 'data-step-title')]), formModes.fractional.steps);
  assert.match(form, /<[^>]+(?=[^>]*\bdata-stepper-progress)(?=[^>]*\bhidden)[^>]*>/);
  assert.match(form, /<[^>]+(?=[^>]*\bdata-error-summary)(?=[^>]*\bhidden)(?=[^>]*\btabindex="-1")(?=[^>]*\brole="alert")[^>]*>/);
  assert.match(form, /<div\b(?=[^>]*\bdata-fnav)[^>]*>/);
  assert.match(form, /<span\b(?=[^>]*\bdata-counter)(?=[^>]*\bhidden)[^>]*>/);
  assert.match(form, /<button\b(?=[^>]*\bdata-back)(?=[^>]*\bhidden)(?=[^>]*\btype="button")[^>]*>Back<\/button>/);
  assert.match(form, /<button\b(?=[^>]*\bdata-next)(?=[^>]*\btype="submit")(?=[^>]*\bdata-submit-label="Submit inquiry")[^>]*>\s*<span data-next-label>Submit inquiry<\/span>\s*<\/button>/);
  assert.doesNotMatch(form, /<noscript>[\s\S]*?<button\b[^>]*type="submit"/);
  assert.doesNotMatch(fractionalInquiryHtml, /data-sx-dock|class="[^"]*sx-progress|data-dock-protect|\/assets\/js\/menu\.js/);
});

check('Task 5 preserves the exact 38-control Private and 29-control Fractional manifests byte for byte', () => {
  const privateActual = manifestFromAuthoredForm(privateApplicationHtml, formModes.private.name);
  const fractionalActual = manifestFromAuthoredForm(fractionalInquiryHtml, formModes.fractional.name);
  assert.equal(privateActual.length, 38);
  assert.equal(fractionalActual.length, 29);
  assert.deepEqual(privateActual, expectedManifest(privateManifest));
  assert.deepEqual(fractionalActual, expectedManifest(fractionalManifest));
  for (const [html, mode, manifest] of [[privateApplicationHtml, formModes.private, privateManifest], [fractionalInquiryHtml, formModes.fractional, fractionalManifest]]) {
    const slices = stepSlices(extractFormByName(html, mode.name));
    for (const record of manifest) {
      const opening = slices[record[0]].match(/^<[^>]+>/)?.[0] || '';
      assert.equal(attributeValue(opening, 'data-step-id'), mode.steps[record[0]][0], `${record[2]} lost durable step membership`);
      assert.equal(attributeValue(opening, 'data-step-title'), mode.steps[record[0]][1], `${record[2]} lost durable step title`);
    }
  }
  for (const [html, mode] of [[privateApplicationHtml, formModes.private], [fractionalInquiryHtml, formModes.fractional]]) {
    const form = extractFormByName(html, mode.name);
    assert.match(form, new RegExp(`<input type="hidden" name="form-name" value="${escapeRegex(mode.name)}">`));
    assert.match(form, /<input name="bot-field" tabindex="-1" autocomplete="off">/);
    assert.equal(new Set(idsIn(form)).size, idsIn(form).length, `${mode.name} has duplicate IDs`);
  }
});

check('Task 5 preserves exact privacy failure success back-link and submit copy on both forms', () => {
  const privacy = 'By submitting, you confirm the information is accurate. It goes directly to Nick’s team, is used only to evaluate fit, and is handled per the privacy policy.';
  for (const [html, mode] of [[privateApplicationHtml, formModes.private], [fractionalInquiryHtml, formModes.fractional]]) {
    const form = extractFormByName(html, mode.name);
    assert.equal(countText(textOf(form).replace(/\s+([.!?,])/g, '$1'), privacy), 1);
    assert.match(form, /href="\/privacy-policy\/">privacy policy<\/a>/);
    assert.equal(countText(textOf(form), 'Your submission did not send. Everything you entered is still here. Please try again.'), 1);
    const receipt = html.match(/<div\b(?=[^>]*\bdata-success)[^>]*>[\s\S]*?<\/div>/)?.[0] || '';
    assert.equal(countText(textOf(receipt), mode.successHeading), 1);
    assert.equal(countText(textOf(receipt), mode.successBody), 1);
    assert.match(receipt, new RegExp(`href="${escapeRegex(mode.successHref)}"[^>]*>${escapeRegex(mode.successLink)}<\/a>`));
    assert.match(form, new RegExp(`data-submit-label="${escapeRegex(mode.submitLabel)}"`));
    assert.match(form, new RegExp(`<span data-next-label>${escapeRegex(mode.submitLabel)}<\/span>`));
    assert.match(form, /<button\b[^>]*data-back[^>]*>Back<\/button>/);
    assert.match(form, /<h2>Review your answers<\/h2>/);
  }
});

check('Task 5 adds only approved editorial subgroups and Why this question disclosures with exact copy', () => {
  const expected = [
    [privateApplicationHtml, ['Your details', 'Business profile', 'Business context', 'Constraint', 'Desired result', 'Decision delayed', 'Decision environment', 'Working readiness', 'Support sought', 'Fit context'], [
      ['paa-revenue', 'Used to understand the business context behind your answers.'],
      ['paa-personal_meaning', 'Used to understand why the result named above matters to you.'],
      ['share_financials', 'Used to understand whether the working relationship can include the information named in this question.']
    ]],
    [fractionalInquiryHtml, ['Your details', 'Company profile', 'Executive sponsor', 'Outcome', 'Functions and role', 'Mandate', 'Timing and resources', 'Success and context'], [
      ['fei-revenue', 'Used to understand the company context behind your answers.'],
      ['fei-authority', 'Used to understand the decision rights available inside the proposed mandate.'],
      ['fei-budget', 'Used to understand the resources available for the proposed scope.']
    ]]
  ];
  for (const [html, subgroupLabels, disclosures] of expected) {
    const subgroupActual = [...html.matchAll(/<h3\b[^>]*\bdata-form-subgroup[^>]*>([\s\S]*?)<\/h3>/g)].map((match) => textOf(match[1]));
    assert.deepEqual(subgroupActual, subgroupLabels);
    const help = [...html.matchAll(/<details\b[^>]*\bclass="nc-form-help"[^>]*\bdata-help-for="([^"]+)"[^>]*>([\s\S]*?)<\/details>/g)];
    assert.deepEqual(help.map((item) => [item[1], textOf(item[2].match(/<p>([\s\S]*?)<\/p>/)?.[1] || '')]), disclosures);
    for (const item of help) assert.equal(textOf(item[2].match(/<summary>([\s\S]*?)<\/summary>/)?.[1] || ''), 'Why this question');
    assert.equal((html.match(/<details\b[^>]*\bclass="nc-form-help"/g) || []).length, 3);
  }
});

check('Task 5 shared forms CSS owns the complete tokenized responsive form system', () => {
  assert.ok(formsCss, 'assets/css/forms.css is missing');
  for (const selector of ['.nc-form', '.nc-form-progress', '.nc-form-step', '.nc-form-help', '.nc-form-error-summary', '.nc-form-field-error', '.nc-form-group', '.nc-form-grid', '.rev-group', '.rev-edit', '.nc-form-busy', '.nc-form-success']) assert.match(formsCss, new RegExp(escapeRegex(selector)));
  assert.doesNotMatch(formsCss, /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|font-style:\s*italic|font-weight:\s*(?:[126-9]00|[67]00)|position:\s*(?:fixed|sticky)/i);
  assert.match(formsCss, /textarea[^}]*resize:\s*vertical[^}]*min-height:\s*120px/s);
  assert.match(formsCss, /\[aria-invalid="true"\][^}]*border/s);
  assert.match(formsCss, /\.nc-form-field-error[^}]*color:/s);
  assert.match(formsCss, /\.rev-group[\s\S]*?dd[^}]*white-space:\s*pre-wrap[^}]*overflow-wrap:\s*anywhere/s);
  assert.doesNotMatch(formsCss, /text-overflow:\s*ellipsis|-webkit-line-clamp|line-clamp|overflow:\s*hidden/);
  assert.match(formsCss, /\[hidden\]\s*\{[^}]*display:\s*none\s*!important/s);
  assert.match(formsCss, /\[data-stepper-progress\][^}]*display:\s*none/s);
  assert.match(formsCss, /\[data-stepper-ready="true"\][\s\S]*?\[data-stepper-progress\]/s);
  assert.match(formsCss, /@media\s*\(min-width:\s*48rem\)[\s\S]*?grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(formsCss, /@media\s*\(max-width:\s*47\.999rem\)[\s\S]*?grid-template-columns:\s*1fr/s);
  assert.match(formsCss, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?transition:\s*none[\s\S]*?scroll-behavior:\s*auto/s);
  for (const selector of ['.field', '.optrow', '.rangerow input', '.nc-form-help summary', '.nc-form-error-summary a', '.privacy-note a', '.rev-edit', '[data-back]', '[data-next]']) assert.ok(hasMinimumPixelHeight(formsCss, selector, 44), `${selector} needs a 44px target`);
  for (const html of [privateApplicationHtml, fractionalInquiryHtml]) assert.doesNotMatch(html.match(/<style>[\s\S]*?<\/style>/)?.[0] || '', /\.(?:fstep|frow|field|group|optrow|fnav|ferror|fsuccess|rev-group|rev-edit)\b/);
});

check('Task 5 author state and initialization are atomic idempotent and fail open', () => {
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey);
    assert.equal(runtime.bootError, undefined);
    assert.equal(runtime.form.getAttribute('data-stepper-ready'), 'true');
    assert.deepEqual(runtime.form.steps.map((step) => step.hidden), runtime.form.steps.map((_, index) => index !== 0));
    assert.equal(runtime.form.progress.hidden, false);
    assert.equal(runtime.form.counter.hidden, false);
    assert.equal(runtime.form.nav.hidden, false);
    assert.equal(runtime.form.back.hidden, true);
    assert.equal(runtime.form.next.type, 'button');
    assert.equal(runtime.form.nextLabel.textContent, 'Continue');
    assert.equal(runtime.document.activeElement.getAttribute('id'), 'initial-focus');
    assert.equal(runtime.scrolls.length, 0);
    const listeners = task5NativeSnapshot(runtime);
    vm.runInContext(formStepperSource, runtime.context);
    assert.deepEqual(task5NativeSnapshot(runtime), listeners, 'double load must not duplicate listeners or mutate state');

    for (const malformed of [{ badName: true }, { badMethod: true }, { badPersist: true }, { badHiddenName: true }]) {
      const failed = runTask5Module(modeKey, malformed);
      assert.deepEqual(task5NativeSnapshot(failed), failed.preSnapshot, `Malformed ${modeKey} setup mutated the native form: ${JSON.stringify(malformed)}`);
    }
  }
  assert.doesNotMatch(formStepperSource, /\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|document\.write|DOMParser|createContextualFragment/);
});

check('Task 5 complete Private and Fractional capability matrices leave native authored forms untouched', () => {
  const capabilities = [
    'form.requestSubmit', 'form.reset', 'form.addEventListener', 'form.removeEventListener', 'node.querySelector', 'node.closest', 'node.getAttribute', 'node.setAttribute', 'node.removeAttribute',
    'classList.add', 'classList.remove', 'control.checkValidity', 'target.focus', 'target.getBoundingClientRect', 'window.scrollTo', 'document.createElement', 'node.replaceChildren',
    'fetch', 'FormData', 'URLSearchParams', 'CustomEvent', 'window.dispatchEvent', 'window.location.pathname', 'state.hidden', 'state.type', 'state.disabled', 'state.value', 'state.checked', 'state.name', 'state.elements', 'state.textContent'
  ];
  for (const modeKey of ['private', 'fractional']) {
    for (const capability of capabilities) {
      const runtime = runTask5Module(modeKey, { missingCapability: capability });
      assert.deepEqual(task5NativeSnapshot(runtime), runtime.preSnapshot, `${modeKey} mutated before proving ${capability}`);
      assert.equal(runtime.requests.length, 0);
      assert.equal(runtime.events.length, 0);
      assert.equal(runtime.scrolls.length, 0);
      assert.equal(runtime.form.resetCalls, 0);
    }
  }
});

check('Task 5 defaults all three production modes to zero storage with one dormant explicit session gate', () => {
  assert.match(formStepperSource, /var persistInSession = form\.getAttribute\('data-persist'\) === 'session';/);
  assert.doesNotMatch(formStepperSource, /localStorage|document\.cookie|indexedDB|caches\.|serviceWorker|history\.(?:pushState|replaceState)|window\.name|clipboard|console\./);
  for (const modeKey of ['private', 'fractional', 'speaking']) {
    const runtime = runTask5Module(modeKey, { fetchPlan: [{ ok: false, status: 503 }, { ok: true, status: 204 }] });
    fillTask5Required(runtime);
    if (modeKey !== 'speaking') advanceToReview(runtime);
    else {
      while (runtime.form.steps.findIndex((step) => !step.hidden) < runtime.form.steps.length - 1) runtime.form.next.click();
    }
    runtime.form.next.click();
    runtime.form.fire('pagehide', runtime.form);
    runtime.form.fire('pageshow', runtime.form);
    assert.deepEqual(runtime.storageCalls, { get: 0, set: 0, remove: 0 }, `${modeKey} touched sessionStorage`);
  }
});

check('Task 5 Private authored and transformed runtimes preserve exact navigation focus range and live DOM values', () => {
  const authored = extractFormByName(privateApplicationHtml, formModes.private.name);
  const transformed = authored.replace(/\sdata-netlify="true"/, '').replace(/\snetlify-honeypot="bot-field"/, '');
  assert.equal(transformed, authored.replace(/\sdata-netlify="true"/, '').replace(/\snetlify-honeypot="bot-field"/, ''));
  for (const fixture of [authored, transformed]) {
    const runtime = runTask5Module('private', { fixture, hash: '#form' });
    fillTask5Required(runtime);
    setTask5Value(runtime, 'paa-openness', '9');
    assert.equal(runtime.form.querySelector('output[for="paa-openness"]')?.textContent || '9', '9');
    runtime.form.next.click();
    assert.equal(runtime.form.steps[1].hidden, false);
    assert.equal(runtime.form.counter.textContent, 'Step 2 of 5');
    assert.equal(runtime.form.currentName.textContent, 'Current state');
    assert.equal(runtime.document.activeElement, runtime.form.steps[1].heading);
    runtime.form.back.click();
    assert.equal(runtime.form.steps[0].hidden, false);
    assert.equal(runtime.form.visibleControls.find((control) => control.getAttribute('id') === 'paa-name').value, 'Test Owner');
    assert.equal(runtime.window.location.hash, '#form');
    assert.equal(runtime.history.calls, 0);
    assert.equal(runtime.storageCalls.get + runtime.storageCalls.set + runtime.storageCalls.remove, 0);
  }
});

check('Task 5 Fractional authored and transformed runtimes preserve exact navigation focus and live DOM values', () => {
  const authored = extractFormByName(fractionalInquiryHtml, formModes.fractional.name);
  const transformed = authored.replace(/\sdata-netlify="true"/, '').replace(/\snetlify-honeypot="bot-field"/, '');
  for (const fixture of [authored, transformed]) {
    const runtime = runTask5Module('fractional', { fixture });
    fillTask5Required(runtime);
    runtime.form.next.click();
    assert.equal(runtime.form.steps[1].hidden, false);
    assert.equal(runtime.form.counter.textContent, 'Step 2 of 4');
    assert.equal(runtime.form.currentName.textContent, 'The outcome and the obstacle');
    assert.equal(runtime.document.activeElement, runtime.form.steps[1].heading);
    runtime.form.back.click();
    assert.equal(runtime.form.steps[0].hidden, false);
    assert.equal(runtime.form.visibleControls.find((control) => control.getAttribute('id') === 'fei-company').value, 'Example Company');
    assert.equal(runtime.history.calls, 0);
    assert.deepEqual(runtime.storageCalls, { get: 0, set: 0, remove: 0 });
  }
});

check('Task 5 full and per-step validation create linked value-free summaries and reveal the owning step', () => {
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey);
    const required = runtime.form.visibleControls.filter((control) => control.required);
    runtime.form.next.click();
    const firstStepRequired = required.filter((control) => control.stepIndex === 0);
    assert.equal(runtime.form.errorSummary.hidden, false);
    assert.equal(runtime.document.activeElement, runtime.form.errorSummary);
    assert.equal(runtime.form.errorSummary.querySelectorAll('a').length, firstStepRequired.length);
    for (const control of firstStepRequired) {
      assert.equal(control.getAttribute('aria-invalid'), 'true');
      const error = runtime.form.querySelector(`[data-stepper-error-for="${control.getAttribute('id')}"]`);
      const summary = runtime.form.querySelector(`[data-stepper-summary-for="${control.getAttribute('id')}"]`);
      assert.ok(error && summary);
      assert.doesNotMatch(error.textContent + summary.textContent, /Test Owner|Example Company|example\.invalid/);
      assert.match(control.getAttribute('aria-describedby'), new RegExp(error.getAttribute('id')));
    }
    const link = runtime.form.errorSummary.querySelector('a');
    link.click();
    assert.equal(runtime.document.activeElement.getAttribute('id'), firstStepRequired[0].getAttribute('id'));
    assert.equal(runtime.form.steps[0].hidden, false);
    assert.equal(runtime.form.requestSubmitCalls, 0);
    assert.equal(runtime.requests.length, 0);
  }
});

check('Task 5 incremental correction removes only controller-owned errors and preserves authored ARIA tokens', () => {
  const runtime = runTask5Module('private');
  const name = runtime.form.visibleControls.find((control) => control.getAttribute('id') === 'paa-name');
  name.setAttribute('aria-describedby', 'authored-help');
  runtime.form.next.click();
  const generated = runtime.form.querySelector('[data-stepper-error-for="paa-name"]');
  assert.ok(generated);
  assert.equal(name.getAttribute('aria-describedby'), `authored-help ${generated.getAttribute('id')}`);
  setTask5Value(runtime, 'paa-name', 'Test Owner');
  assert.equal(runtime.form.querySelector('[data-stepper-error-for="paa-name"]'), null);
  assert.equal(runtime.form.querySelector('[data-stepper-summary-for="paa-name"]'), null);
  assert.equal(name.getAttribute('aria-describedby'), 'authored-help');
  assert.equal(name.getAttribute('aria-invalid'), null);
  for (const control of runtime.form.visibleControls.filter((candidate) => candidate.required && candidate.stepIndex === 0 && candidate !== name)) setTask5Value(runtime, control.getAttribute('id'), control.type === 'email' ? 'owner@example.invalid' : 'Synthetic answer');
  assert.equal(runtime.form.errorSummary.hidden, true);
  assert.equal(runtime.form.errorSummary.children.length, 0);
});

check('Task 5 review is safely built in exact step order with labels selected text multiline values and Edit focus', () => {
  assert.doesNotMatch(formStepperSource, /\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|document\.write/);
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey);
    fillTask5Required(runtime);
    const longValue = `Line one\n${'LongUnbrokenValue'.repeat(24)}`;
    const optional = runtime.form.visibleControls.find((control) => control.type === 'textarea' && !control.required);
    setTask5Value(runtime, optional.getAttribute('id'), longValue);
    const checkbox = runtime.form.visibleControls.find((control) => control.type === 'checkbox');
    setTask5Value(runtime, checkbox.getAttribute('id'), true, 'change');
    advanceToReview(runtime);
    const groups = runtime.form.reviewList.querySelectorAll('.rev-group');
    assert.equal(groups.length, runtime.form.steps.length - 1);
    assert.deepEqual(groups.map((group) => group.querySelector('.rev-head')?.textContent.replace(/^Edit\s*/, '').trim() || group.querySelector('h3')?.textContent), runtime.form.config.steps.slice(0, -1).map((step) => step[1]));
    assert.match(runtime.form.reviewList.textContent, /Test (?:Owner|Sponsor)/);
    assert.match(runtime.form.reviewList.textContent, /Line one\nLongUnbrokenValue/);
    assert.match(runtime.form.reviewList.textContent, new RegExp(escapeRegex(checkbox.optionLabel)));
    assert.doesNotMatch(runtime.form.reviewList.textContent, /form-name|bot-field|paa-|fei-|\(required\)|\(optional\)/);
    const edit = groups[0].querySelector('.rev-edit');
    assert.equal(edit.textContent, `Edit ${runtime.form.config.steps[0][1]}`);
    edit.click();
    assert.equal(runtime.form.steps[0].hidden, false);
    assert.equal(runtime.document.activeElement, runtime.form.steps[0].heading);
  }
});

await checkAsync('Task 5 enhanced transport is one exact same-origin URL-encoded POST with no alternate network path', async () => {
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey, { fetchPlan: [{ ok: true, status: 204 }] });
    advanceToReview(runtime);
    assert.equal(runtime.form.next.type, 'button');
    assert.equal(runtime.form.nextLabel.parentNode, runtime.form.next);
    runtime.form.next.click();
    await settleTask5Runtime();
    assert.equal(runtime.form.requestSubmitCalls, 1);
    assert.equal(runtime.requests.length, 1);
    const request = runtime.requests[0];
    assert.equal(request.url, '/');
    assert.deepEqual(plain({ method: request.options.method, headers: request.options.headers }), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
    assert.match(request.options.body, new RegExp(`^form-name=${escapeRegex(formModes[modeKey].name)}&bot-field=`));
    assert.doesNotMatch(formStepperSource, /XMLHttpRequest|sendBeacon|new Image|location\.(?:assign|replace)|getAttribute\(['"]action|form\.action/);
  }
});

check('Task 5 Private and Fractional busy states are committed before events and duplicate submits are inert', () => {
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey, { fetchPlan: ['pending'] });
    advanceToReview(runtime);
    runtime.form.next.click();
    assert.equal(runtime.requests.length, 1);
    assert.equal(runtime.form.getAttribute('aria-busy'), 'true');
    assert.equal(runtime.form.classList.contains('nc-form-busy'), true);
    assert.equal(runtime.form.next.disabled, true);
    assert.equal(runtime.form.back.disabled, true);
    assert.equal(runtime.form.nextLabel.textContent, 'Sending…');
    assert.ok(runtime.form.reviewList.querySelectorAll('.rev-edit').every((edit) => edit.disabled));
    assert.equal(runtime.events.at(-1).detail.state, 'submitting');
    assert.equal(runtime.eventSnapshots.at(-1).state.busy, 'true');
    runtime.form.next.click();
    runtime.form.requestSubmit();
    assert.equal(runtime.requests.length, 1);
    assert.equal(runtime.events.filter((event) => event.detail.state === 'submitting').length, 1);
  }
});

await checkAsync('Task 5 failure paths retain values support post-failure edits and retry current data', async () => {
  for (const modeKey of ['private', 'fractional']) {
    for (const outcome of ['throw', 'reject', 'missing', { ok: false, status: 503 }]) {
      const runtime = runTask5Module(modeKey, { fetchPlan: [outcome] });
      advanceToReview(runtime);
      const before = Object.fromEntries(runtime.form.visibleControls.map((control) => [control.getAttribute('id'), control.value]));
      runtime.form.next.click();
      await settleTask5Runtime();
      assert.equal(runtime.form.getAttribute('aria-busy'), 'false');
      assert.equal(runtime.form.errorReceipt.hidden, false);
      assert.equal(runtime.document.activeElement, runtime.form.errorReceipt);
      assert.deepEqual(Object.fromEntries(runtime.form.visibleControls.map((control) => [control.getAttribute('id'), control.value])), before);
      assert.equal(runtime.form.resetCalls, 0);
    }
    const runtime = runTask5Module(modeKey, { fetchPlan: [{ ok: false, status: 503 }, { ok: true, status: 204 }] });
    advanceToReview(runtime);
    runtime.form.next.click(); await settleTask5Runtime();
    const editable = runtime.form.visibleControls.find((control) => control.type === 'text' && !control.required);
    setTask5Value(runtime, editable.getAttribute('id'), 'Updated synthetic value');
    runtime.form.next.click(); await settleTask5Runtime();
    assert.equal(runtime.requests.length, 2);
    assert.doesNotMatch(runtime.requests[0].options.body, /Updated\+synthetic\+value/);
    assert.match(runtime.requests[1].options.body, /Updated\+synthetic\+value/);
  }
});

await checkAsync('Task 5 2xx success resets once clears editable PII restores defaults and focuses exact receipt', async () => {
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey, { fetchPlan: [{ ok: true, status: 204 }] });
    advanceToReview(runtime);
    if (modeKey === 'private') setTask5Value(runtime, 'paa-openness', '9');
    runtime.form.next.click(); await settleTask5Runtime();
    assert.equal(runtime.form.resetCalls, 1);
    assert.equal(runtime.form.hidden, true);
    assert.equal(runtime.success.hidden, false);
    assert.equal(runtime.document.activeElement, runtime.success);
    assert.equal(runtime.form.formName.value, formModes[modeKey].name);
    assert.equal(runtime.form.honeypot.value, '');
    for (const control of runtime.form.visibleControls) {
      const expected = ['radio', 'checkbox', 'range'].includes(control.type) ? control.defaultValue : '';
      assert.equal(control.value, expected, `${control.getAttribute('id')} retained PII/default drift`);
      assert.equal(control.checked, false);
    }
    assert.equal(runtime.form.reviewList.children.length, 0);
    assert.equal(runtime.form.errorSummary.children.length, 0);
    assert.equal(runtime.form.errorReceipt.hidden, true);
    assert.match(runtime.success.textContent, new RegExp(escapeRegex(formModes[modeKey].successHeading)));
    assert.equal(runtime.events.at(-1).detail.state, 'succeeded');
    assert.equal(runtime.eventSnapshots.at(-1).state.formHidden, true);
    assert.doesNotMatch(runtime.eventSnapshots.at(-1).state.reviewText, /Test Owner|Test Sponsor|Example Company|example\.invalid/);
  }
});

check('Task 5 emits exact post-state PII-free Private and Fractional experience events only', () => {
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey, { fetchPlan: [{ ok: false, status: 503 }] });
    runtime.form.next.click();
    fillTask5Required(runtime);
    runtime.form.next.click();
    runtime.form.back.click();
    runtime.form.next.click();
    while (runtime.form.steps.findIndex((step) => !step.hidden) < runtime.form.steps.length - 1) runtime.form.next.click();
    runtime.form.next.click();
    const allowedStates = new Set(['step_completed', 'validation_failed', 'submitting', 'failed', 'succeeded']);
    const allowedActions = new Set([...runtime.form.config.steps.slice(0, -1).map((step) => step[0]), 'full-form', 'submit']);
    for (const event of runtime.events) {
      assert.deepEqual(Object.keys(event.detail).sort(), ['action', 'event', 'mode', 'route', 'state']);
      assert.equal(event.detail.event, 'private_form_flow');
      assert.equal(event.detail.route, runtime.form.config.route);
      assert.equal(event.detail.mode, runtime.form.config.mode);
      assert.ok(allowedStates.has(event.detail.state));
      assert.ok(allowedActions.has(event.detail.action));
      assert.doesNotMatch(JSON.stringify(event.detail), /Test Owner|Test Sponsor|Example Company|example\.invalid|paa-|fei-|status|attempt/i);
    }
    assert.equal(runtime.events[0].detail.state, 'validation_failed');
    assert.equal(runtime.events.filter((event) => event.detail.state === 'step_completed').length, runtime.form.steps.length - 1);
    assert.equal(runtime.events.filter((event) => event.detail.state === 'submitting').length, 1);
  }
});

check('Task 5 Review Fix 1 dispatches vendor-neutral nc:experience events with exact detail', () => {
  const expected = {
    private: { event: 'private_form_flow', route: '/private-advisory-application/', mode: 'advisory-application', state: 'validation_failed', action: 'you-business' },
    fractional: { event: 'private_form_flow', route: '/fractional-executive-inquiry/', mode: 'fractional-inquiry', state: 'validation_failed', action: 'company-sponsor' }
  };
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey);
    runtime.form.next.click();
    assert.equal(runtime.events.length, 1);
    assert.equal(runtime.events[0].type, 'nc:experience');
    assert.deepEqual(plain(runtime.events[0].detail), expected[modeKey]);
  }
});

check('Task 5 Review Fix 1 uses the exact linked validation summary and message rules', () => {
  const requiredRuntime = runTask5Module('private');
  requiredRuntime.form.next.click();
  assert.equal(requiredRuntime.form.errorSummary.querySelector('h2')?.textContent, 'Check the following answers');
  assert.equal(requiredRuntime.form.errorSummary.querySelector('p')?.textContent, 'Some answers need your attention before you continue.');
  assert.equal(requiredRuntime.form.querySelector('[data-stepper-error-for="paa-name"]')?.textContent, 'Full name is required.');

  setTask5Value(requiredRuntime, 'paa-name', 'Test Owner');
  setTask5Value(requiredRuntime, 'paa-email', 'not-an-email');
  setTask5Value(requiredRuntime, 'paa-business', 'Example Company');
  setTask5Value(requiredRuntime, 'paa-what_you_sell', 'Synthetic product context.');
  setTask5Value(requiredRuntime, 'paa-website', 'example');
  requiredRuntime.form.next.click();
  assert.equal(requiredRuntime.form.querySelector('[data-stepper-error-for="paa-email"]')?.textContent, 'Enter an email address in the expected format.');
  assert.equal(requiredRuntime.form.querySelector('[data-stepper-error-for="paa-website"]')?.textContent, 'Enter a complete website address, including https://.');

  const genericRuntime = runTask5Module('private');
  fillTask5Required(genericRuntime);
  while (genericRuntime.form.steps.findIndex((step) => !step.hidden) < 3) genericRuntime.form.next.click();
  setTask5Value(genericRuntime, 'paa-openness', '11');
  genericRuntime.form.next.click();
  assert.equal(genericRuntime.form.querySelector('[data-stepper-error-for="paa-openness"]')?.textContent, 'Correct How open are you to changing your own role, behavior, or priorities if they are affecting the company? (1–10).');
});

check('Task 5 Review Fix 1 exposes exactly one aria-current progress step in every state', () => {
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey);
    const assertCurrent = (expected) => {
      const values = runtime.form.progressList.children.map((item) => item.getAttribute('aria-current'));
      assert.deepEqual(values, values.map((_, index) => index === expected ? 'step' : null));
    };
    assertCurrent(0);
    fillTask5Required(runtime);
    runtime.form.next.click();
    assertCurrent(1);
    runtime.form.back.click();
    assertCurrent(0);
    while (runtime.form.steps.findIndex((step) => !step.hidden) < runtime.form.steps.length - 1) runtime.form.next.click();
    assertCurrent(runtime.form.steps.length - 1);
  }
});

check('Task 5 Review Fix 1 validates every reachable node capability and rolls back commit failures', () => {
  for (const modeKey of ['private', 'fractional', 'speaking']) {
    for (const spec of task5ReviewCapabilityCases(modeKey)) {
      let runtime;
      try {
        runtime = runTask5Module(modeKey, { reviewCapability: spec });
      } catch (error) {
        throw new Error(`${modeKey} fixture failed for ${spec.target}.${spec.member}: ${error.message}`);
      }
      assert.equal(runtime.bootError, undefined, `${modeKey} exposed an exception for ${spec.target}.${spec.member}`);
      assert.deepEqual(task5NativeSnapshot(runtime), runtime.preSnapshot, `${modeKey} mutated before proving ${spec.target}.${spec.member}`);
      assert.equal(runtime.requests.length, 0);
      assert.equal(runtime.events.length, 0);
      assert.equal(runtime.scrolls.length, 0);
      assert.equal(runtime.form.resetCalls, 0);
    }
  }

  for (const spec of [
    { target: 'form', member: 'setAttribute', mode: 'volatile' },
    { target: 'progress-item:1', member: 'removeAttribute', mode: 'throw' }
  ]) {
    const runtime = runTask5Module('private', { reviewCapability: spec });
    assert.equal(runtime.bootError, undefined, `commit failure escaped for ${spec.target}.${spec.member}`);
    assert.deepEqual(task5NativeSnapshot(runtime), runtime.preSnapshot, `commit failure did not roll back ${spec.target}.${spec.member}`);
  }
});

await checkAsync('Task 5 Review Fix 1 makes the unchanged Speaking success receipt programmatically focusable', async () => {
  assert.equal(crypto.createHash('sha256').update(speakingInquiryHtml).digest('hex'), 'dbd59509e64b0f1fcefa32f8d230b0b5ba9449bc1401ebd43b5af72f3ecabef4');
  const runtime = runTask5Module('speaking', { fetchPlan: [{ ok: true, status: 204 }] });
  assert.equal(runtime.success.getAttribute('tabindex'), null);
  fillTask5Required(runtime);
  while (runtime.form.steps.findIndex((step) => !step.hidden) < runtime.form.steps.length - 1) runtime.form.next.click();
  runtime.form.next.click();
  await settleTask5Runtime();
  assert.equal(runtime.success.getAttribute('tabindex'), '-1');
  assert.equal(runtime.document.activeElement, runtime.success);
  assert.equal(runtime.form.hidden, true);
  assert.equal(runtime.success.hidden, false);
});

check('Task 5 Review Fix 1 gives only Task 5 success links a 44px minimum target', () => {
  assert.ok(hasMinimumPixelHeight(formsCss, '.nc-form-success a', 44), '.nc-form-success a needs a 44px target');
  assert.doesNotMatch(formsCss, /\.fsuccess\s+a\s*\{[^}]*min-height\s*:\s*44px/s);
});

await checkAsync('Task 5 Review Fix 1 resets hidden success state to Step 1 before the succeeded event', async () => {
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey, { fetchPlan: [{ ok: true, status: 204 }] });
    advanceToReview(runtime);
    runtime.form.next.click();
    await settleTask5Runtime();
    const snapshot = runtime.eventSnapshots.at(-1);
    assert.equal(runtime.events.at(-1).type, 'nc:experience');
    assert.equal(runtime.events.at(-1).detail.state, 'succeeded');
    assert.equal(snapshot.state.current, 0);
    assert.deepEqual(snapshot.state.stepHidden, runtime.form.steps.map((_, index) => index !== 0));
    assert.equal(snapshot.state.currentName, runtime.form.config.steps[0][1]);
    assert.equal(snapshot.state.counterText, `Step 1 of ${runtime.form.steps.length}`);
    assert.deepEqual(snapshot.state.progressStates, runtime.form.steps.map((_, index) => index === 0 ? 'current' : null));
    assert.equal(snapshot.state.backHidden, true);
    assert.equal(snapshot.state.nextLabel, 'Continue');
    assert.equal(snapshot.state.summaryHidden, true);
    assert.equal(snapshot.state.errorHidden, true);
    assert.equal(snapshot.state.reviewText, '');
    assert.equal(snapshot.state.formHidden, true);
    assert.equal(snapshot.state.successHidden, false);
    assert.equal(snapshot.state.active, `${runtime.form.config.name}-success`);
  }
});

await checkAsync('Task 5 Review Fix 2 proves exhaustive concrete and generated capabilities without overvalidating Speaking', async () => {
  const concreteCases = [
    { target: 'group:0', member: 'querySelector' },
    { target: 'legend:0', member: 'textContent' },
    { target: 'label:0', member: 'textContent' },
    { target: 'output:0', member: 'textContent' }
  ];
  for (const spec of concreteCases) {
    const runtime = runTask5Module('private', { realisticDom: true, reviewCapability: spec });
    assert.equal(runtime.bootError, undefined, `concrete capability escaped for ${spec.target}.${spec.member}`);
    assert.deepEqual(task5NativeSnapshot(runtime), runtime.preSnapshot, `concrete capability was under-validated for ${spec.target}.${spec.member}`);
  }

  const generatedCases = [
    { tag: 'p', member: 'classList' },
    { tag: 'h2', member: 'setAttribute' },
    { tag: 'ul', member: 'appendChild' },
    { tag: 'li', member: 'appendChild' },
    { tag: 'a', member: 'addEventListener' },
    { tag: 'section', member: 'appendChild' },
    { tag: 'h3', member: 'textContent' },
    { tag: 'button', member: 'setAttribute' },
    { tag: 'div', member: 'appendChild' },
    { tag: 'dl', member: 'appendChild' },
    { tag: 'dt', member: 'textContent' },
    { tag: 'dd', member: 'textContent' }
  ];
  for (const generatedCapability of generatedCases) {
    const runtime = runTask5Module('private', { generatedCapability });
    assert.equal(runtime.bootError, undefined, `generated capability escaped for ${generatedCapability.tag}.${generatedCapability.member}`);
    assert.deepEqual(task5NativeSnapshot(runtime), runtime.preSnapshot, `generated capability was under-validated for ${generatedCapability.tag}.${generatedCapability.member}`);
  }

  const actionFailure = runTask5Module('private', { generatedThrows: { tag: 'a', member: 'setAttribute' } });
  assert.doesNotThrow(() => actionFailure.form.next.click(), 'late generated summary construction must be recoverable');
  assert.equal(actionFailure.form.errorSummary.children.length, 0, 'late construction must not expose a partial summary');
  assert.equal(actionFailure.form.errorSummary.hidden, true);
  assert.equal(actionFailure.form.next.disabled, false);
  assert.equal(actionFailure.form.requestSubmitCalls, 0);

  const reviewActionFailure = runTask5Module('private', { generatedThrows: { tag: 'button', member: 'addEventListener' } });
  fillTask5Required(reviewActionFailure);
  while (reviewActionFailure.form.steps.findIndex((step) => !step.hidden) < reviewActionFailure.form.steps.length - 2) reviewActionFailure.form.next.click();
  const beforeReviewIndex = reviewActionFailure.form.steps.findIndex((step) => !step.hidden);
  assert.doesNotThrow(() => reviewActionFailure.form.next.click(), 'late generated review construction must be recoverable');
  assert.equal(reviewActionFailure.form.steps.findIndex((step) => !step.hidden), beforeReviewIndex);
  assert.equal(reviewActionFailure.form.reviewList.children.length, 0);

  const speakingUnusedCases = [
    ...['setAttribute', 'focus', 'getBoundingClientRect'].map((member) => ({ label: `control.${member}`, options: { reviewCapability: { target: 'control:0', member } } })),
    { label: 'reviewList.textContent', options: { reviewCapability: { target: 'review-list', member: 'textContent' } } },
    { label: 'selectOption.selected', options: { reviewCapability: { target: 'select-option:10:0', member: 'selected' } } },
    { label: 'generatedButton.disabled', options: { generatedCapability: { tag: 'button', member: 'disabled' } } }
  ];
  for (const spec of speakingUnusedCases) {
    const runtime = runTask5Module('speaking', { fetchPlan: [{ ok: true, status: 204 }], ...spec.options });
    assert.equal(runtime.form.getAttribute('data-stepper-ready'), 'true', `Speaking over-validates unused ${spec.label}`);
    fillTask5Required(runtime);
    while (runtime.form.steps.findIndex((step) => !step.hidden) < runtime.form.steps.length - 1) runtime.form.next.click();
    runtime.form.next.click();
    await settleTask5Runtime();
    assert.equal(runtime.requests.length, 1, `Speaking submission failed without unused ${spec.label}`);
    assert.equal(runtime.form.hidden, true);
    assert.equal(runtime.success.hidden, false);
  }
});

check('Task 5 Review Fix 3 preflights every generated field-error member and rolls back failed insertion', () => {
  const generatedCases = [
    { tag: 'p', member: 'setAttribute' },
    { tag: 'p', member: 'getAttribute' },
    { tag: 'p', member: 'textContent' },
    { tag: 'p', member: 'parentNode' },
    { tag: 'p', member: 'classList' },
    { tag: 'p', member: 'classList.add' },
    { tag: 'section', member: 'appendChild' },
    { tag: 'section', member: 'classList' },
    { tag: 'section', member: 'classList.add' },
    { tag: 'h3', member: 'textContent' },
    { tag: 'button', member: 'setAttribute' },
    { tag: 'button', member: 'addEventListener' },
    { tag: 'button', member: 'textContent' },
    { tag: 'button', member: 'disabled' },
    { tag: 'button', member: 'classList' },
    { tag: 'button', member: 'classList.add' },
    { tag: 'div', member: 'appendChild' },
    { tag: 'div', member: 'classList' },
    { tag: 'div', member: 'classList.add' },
    { tag: 'dl', member: 'appendChild' },
    { tag: 'dt', member: 'textContent' },
    { tag: 'dd', member: 'textContent' },
    { tag: 'h2', member: 'setAttribute' },
    { tag: 'h2', member: 'textContent' },
    { tag: 'ul', member: 'appendChild' },
    { tag: 'li', member: 'appendChild' },
    { tag: 'a', member: 'setAttribute' },
    { tag: 'a', member: 'addEventListener' },
    { tag: 'a', member: 'textContent' }
  ];
  const problems = [];
  const verify = (label, operation) => {
    try { operation(); } catch (error) { problems.push(`${label}: ${error.message}`); }
  };

  for (const modeKey of ['private', 'fractional']) {
    for (const generatedCapability of generatedCases) {
      verify(`${modeKey} ${generatedCapability.tag}.${generatedCapability.member}`, () => {
        const runtime = runTask5Module(modeKey, { generatedCapability });
        assert.equal(runtime.bootError, undefined);
        assert.deepEqual(task5NativeSnapshot(runtime), runtime.preSnapshot, 'enhancement mutated before proving the generated member');
        assert.equal(runtime.requests.length, 0);
        assert.equal(runtime.events.length, 0);
      });
    }

    verify(`${modeKey} p.parentNode throwing read`, () => {
      const runtime = runTask5Module(modeKey, { generatedThrows: { tag: 'p', member: 'parentNode', kind: 'getter', occurrence: 1 } });
      assert.equal(runtime.bootError, undefined);
      assert.deepEqual(task5NativeSnapshot(runtime), runtime.preSnapshot, 'enhancement mutated after a throwing generated parentNode read');
      assert.equal(runtime.requests.length, 0);
      assert.equal(runtime.events.length, 0);
    });

    const runtime = runTask5Module(modeKey, { generatedThrows: { tag: 'p', member: 'getAttribute', afterOccurrence: 1 } });
    const control = runtime.form.visibleControls.find((candidate) => candidate.required && candidate.stepIndex === 0);
    const before = {
      active: runtime.document.activeElement,
      invalid: control.getAttribute('aria-invalid'),
      describedBy: control.getAttribute('aria-describedby')
    };
    assert.equal(runtime.form.getAttribute('data-stepper-ready'), 'true', `${modeKey} action fixture did not enhance`);
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      verify(`${modeKey} failed insertion attempt ${attempt}`, () => {
        assert.doesNotThrow(() => runtime.form.next.click());
        assert.equal(runtime.form.querySelectorAll('.nc-form-field-error').length, 0, 'failed insertion leaked a live field error');
        assert.equal(runtime.createdNodes.filter((node) => node.classList?.contains('nc-form-field-error') && node.parentNode).length, 0, 'failed insertion retained an untracked field error');
        assert.equal(control.getAttribute('aria-invalid'), before.invalid);
        assert.equal(control.getAttribute('aria-describedby'), before.describedBy);
        assert.equal(runtime.form.errorSummary.hidden, true);
        assert.equal(runtime.form.errorSummary.children.length, 0);
        assert.equal(runtime.document.activeElement, before.active);
        assert.equal(runtime.form.steps[0].hidden, false);
        assert.equal(runtime.form.next.disabled, false);
        assert.equal(runtime.form.requestSubmitCalls, 0);
        assert.equal(runtime.requests.length, 0);
      });
    }
  }

  assert.deepEqual(problems, [], problems.join('\n'));
});

check('Task 5 Review Fix 2 validates the complete hidden form before requestSubmit', () => {
  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey);
    advanceToReview(runtime);
    const email = runtime.form.visibleControls.find((control) => control.type === 'email');
    email.value = 'late-invalid-email';
    const requestsBefore = runtime.form.requestSubmitCalls;
    runtime.form.next.click();
    assert.equal(runtime.form.requestSubmitCalls, requestsBefore, `${modeKey} delegated an invalid hidden form to requestSubmit`);
    assert.equal(runtime.requests.length, 0);
    assert.equal(runtime.form.steps[email.stepIndex].hidden, false);
    assert.equal(email.getAttribute('aria-invalid'), 'true');
    assert.equal(runtime.form.errorSummary.hidden, false);
    assert.ok(runtime.form.errorSummary.querySelector(`[data-stepper-summary-for="${email.getAttribute('id')}"]`));
    assert.equal(runtime.document.activeElement, runtime.form.errorSummary);
    assert.deepEqual(plain(runtime.events.at(-1).detail), {
      event: 'private_form_flow', route: runtime.form.config.route, mode: runtime.form.config.mode, state: 'validation_failed', action: 'full-form'
    });
  }
});

await checkAsync('Task 5 Review Fix 2 contains late observability failures and rolls back every incomplete success commit', async () => {
  const constructorRuntime = runTask5Module('private', { customEventThrowAfter: 1 });
  assert.equal(constructorRuntime.customEventCalls, 1, 'CustomEvent constructibility must be proven once without dispatch');
  assert.equal(constructorRuntime.events.length, 0, 'CustomEvent preflight must not leak an experience event');
  fillTask5Required(constructorRuntime);
  while (constructorRuntime.form.steps.findIndex((step) => !step.hidden) < constructorRuntime.form.steps.length - 1) {
    assert.doesNotThrow(() => constructorRuntime.form.next.click(), 'late CustomEvent construction broke navigation');
  }
  assert.equal(constructorRuntime.form.steps.at(-1).hidden, false);

  const dispatchRuntime = runTask5Module('fractional', { dispatchThrows: true, fetchPlan: [{ ok: false, status: 503 }, { ok: true, status: 204 }] });
  fillTask5Required(dispatchRuntime);
  while (dispatchRuntime.form.steps.findIndex((step) => !step.hidden) < dispatchRuntime.form.steps.length - 1) {
    assert.doesNotThrow(() => dispatchRuntime.form.next.click(), 'throwing dispatch broke navigation');
  }
  assert.doesNotThrow(() => dispatchRuntime.form.next.click(), 'throwing dispatch broke submit');
  await settleTask5Runtime();
  assert.equal(dispatchRuntime.form.errorReceipt.hidden, false);
  assert.equal(dispatchRuntime.form.next.disabled, false);
  assert.doesNotThrow(() => dispatchRuntime.form.next.click(), 'throwing dispatch broke retry');
  await settleTask5Runtime();
  assert.equal(dispatchRuntime.form.hidden, true);
  assert.equal(dispatchRuntime.success.hidden, false);
  assert.equal(dispatchRuntime.requests.length, 2);

  const faultCases = ['reset', 'focus', 'receipt'];
  for (const fault of faultCases) {
    const runtime = runTask5Module('private', { fetchPlan: [{ ok: true, status: 204 }] });
    advanceToReview(runtime);
    setTask5Value(runtime, 'paa-phone', '555-0100');
    const before = runtime.form.visibleControls.map((control) => ({
      id: control.getAttribute('id'),
      value: control.value,
      checked: control.checked,
      selected: control.options?.map((option) => option.selected) || []
    }));
    if (fault === 'reset') {
      const reset = runtime.form.reset.bind(runtime.form);
      runtime.form.reset = function () { reset(); throw new Error('late reset failure'); };
    } else if (fault === 'focus') {
      runtime.success.focus = function () { throw new Error('late success focus failure'); };
    } else {
      let hidden = runtime.success.hidden;
      Object.defineProperty(runtime.success, 'hidden', {
        configurable: true,
        get() { return hidden; },
        set(value) { if (value === false) throw new Error('late receipt reveal failure'); hidden = value; }
      });
    }
    runtime.form.next.click();
    await settleTask5Runtime();
    const after = runtime.form.visibleControls.map((control) => ({
      id: control.getAttribute('id'),
      value: control.value,
      checked: control.checked,
      selected: control.options?.map((option) => option.selected) || []
    }));
    assert.deepEqual(after, before, `${fault} failure lost or changed entered data`);
    assert.equal(runtime.form.hidden, false, `${fault} failure left the form hidden`);
    assert.equal(runtime.success.hidden, true, `${fault} failure exposed ambiguous success`);
    assert.equal(runtime.form.steps.at(-1).hidden, false, `${fault} failure did not restore review`);
    assert.equal(runtime.form.getAttribute('aria-busy'), 'false');
    assert.equal(runtime.form.next.disabled, false);
    assert.equal(runtime.form.back.disabled, false);
    assert.equal(runtime.form.nextLabel.textContent, runtime.form.config.submitLabel);
    assert.equal(runtime.form.errorReceipt.hidden, false);
    assert.equal(runtime.document.activeElement, runtime.form.errorReceipt);
    assert.deepEqual(runtime.events.slice(-2).map((event) => event.detail.state), ['submitting', 'failed']);
    assert.equal(runtime.events.some((event) => event.detail.state === 'succeeded'), false);
  }
});

await checkAsync('Task 5 preserves byte-identical Speaking source and its complete authored and transformed compatibility flow', async () => {
  assert.equal(crypto.createHash('sha256').update(speakingInquiryHtml).digest('hex'), 'dbd59509e64b0f1fcefa32f8d230b0b5ba9449bc1401ebd43b5af72f3ecabef4');
  assert.deepEqual(manifestFromAuthoredForm(speakingInquiryHtml, formModes.speaking.name), expectedManifest(speakingManifest));
  assert.match(formStepperSource, /'speaking-inquiry'\s*:\s*'speaking-compat'/);
  const authored = extractFormByName(speakingInquiryHtml, formModes.speaking.name);
  const transformed = authored.replace(/\sdata-netlify="true"/, '').replace(/\snetlify-honeypot="bot-field"/, '');
  for (const fixture of [authored, transformed]) {
    const runtime = runTask5Module('speaking', { fixture, fetchPlan: [{ ok: false, status: 503 }, { ok: true, status: 204 }] });
    assert.equal(runtime.form.nav.hidden, false);
    assert.equal(runtime.form.steps[0].hidden, false);
    assert.equal(runtime.form.counter.textContent, 'Step 1 of 4');
    assert.equal(runtime.form.next.textContent, 'Continue');
    fillTask5Required(runtime);
    while (runtime.form.steps.findIndex((step) => !step.hidden) < runtime.form.steps.length - 1) runtime.form.next.click();
    assert.match(runtime.form.reviewList.textContent, /Test Organizer/);
    runtime.form.next.click(); await settleTask5Runtime();
    assert.equal(runtime.form.errorReceipt.hidden, false);
    assert.equal(runtime.document.activeElement, runtime.form.errorReceipt);
    runtime.form.next.click(); await settleTask5Runtime();
    assert.equal(runtime.form.hidden, true);
    assert.equal(runtime.success.hidden, false);
    assert.equal(runtime.form.resetCalls, 0);
    assert.deepEqual(runtime.storageCalls, { get: 0, set: 0, remove: 0 });
    assert.equal(runtime.events.length, 0);
    assert.deepEqual(runtime.requests.map((request) => request.url), ['/', '/']);
  }
  for (const capability of ['form.requestSubmit', 'form.addEventListener', 'form.removeEventListener', 'node.querySelector', 'node.closest', 'node.getAttribute', 'control.checkValidity', 'target.focus', 'target.getBoundingClientRect', 'window.scrollTo', 'document.createElement', 'node.replaceChildren', 'fetch', 'FormData', 'URLSearchParams']) {
    const failed = runTask5Module('speaking', { missingCapability: capability });
    assert.deepEqual(task5NativeSnapshot(failed), failed.preSnapshot, `Speaking mutated before proving ${capability}`);
  }
  for (const capability of ['form.reset', 'CustomEvent', 'window.dispatchEvent']) {
    const compatible = runTask5Module('speaking', { missingCapability: capability });
    assert.equal(compatible.form.nav.hidden, false, `Speaking incorrectly requires Task 5-only ${capability}`);
  }
});

check('Task 5 preserves task-route no-dock global shell accessibility and exact source-only Netlify boundaries', () => {
  for (const [html, mode] of [[privateApplicationHtml, formModes.private], [fractionalInquiryHtml, formModes.fractional]]) {
    assert.equal((html.match(/data-netlify="true"/g) || []).length, 1);
    assert.equal((html.match(/netlify-honeypot="bot-field"/g) || []).length, 1);
    assert.doesNotMatch(formStepperSource, /data-netlify|netlify-honeypot/);
    assert.doesNotMatch(html, /data-sx-dock|class="[^"]*sx-progress|data-dock-protect|position:\s*(?:fixed|sticky)[^}]*\b(?:fnav|nc-form)/i);
    assert.match(routeContextSource, new RegExp(`'${escapeRegex(mode.route)}':[\\s\\S]*?family:\\s*'task'[\\s\\S]*?progress:\\s*false[\\s\\S]*?dock:\\s*null`));
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    const form = extractFormByName(html, mode.name);
    assert.match(form, /<fieldset\b[^>]*data-step[^>]*><legend>/);
    assert.match(form, /<div\b(?=[^>]*\bdata-error-summary)(?=[^>]*\baria-labelledby=)[^>]*>/);
    assert.match(form, /<section\b(?=[^>]*\bdata-review)(?=[^>]*\baria-label="Review your answers")[^>]*>/);
    assert.match(html, /<div\b(?=[^>]*\bdata-success)(?=[^>]*\btabindex="-1")(?=[^>]*\brole="status")[^>]*>/);
  }
  assert.equal((routeGateSource.match(/node scripts\/qa-offers-forms\.mjs \|\| fail=1/g) || []).length, 1);
});

check('Offer-family gate is invoked exactly once by the full route harness', () => {
  assert.equal((routeGateSource.match(/node scripts\/qa-offers-forms\.mjs \|\| fail=1/g) || []).length, 1);
});
// TASK6_OFFER_FAMILY_APPEND_START
const task6GateSource = fs.readFileSync(new URL('../scripts/qa-offers-forms.mjs', import.meta.url), 'utf8');
const task6DesignSystemHtml = fs.readFileSync(new URL('../design-system/index.html', import.meta.url), 'utf8');
const task6PinnedHashes = Object.freeze({
  'private-advisory/index.html': '5a59645701eb7bc72b6ae4521c3a11aeffb8d722a99a96b7fab8bd012215bb43',
  'fractional-executive/index.html': 'fe56a3e01e6617b83a45124ae1048726943e082d284ffbcaca4c973f198a3d21',
  'emergency-room/index.html': '6918d7b783d7571aebe301f6d119fce95484f8892ce97efd8653ce1b366d3652',
  'shoulder-to-shoulder/index.html': '43bc0fd08fd6cfff7e14dc972f53c18c908e8ada7b5b750b86241a668978e32a',
  'private-advisory-application/index.html': 'd7ba91f8c11a8c323d1cf2ee81930146a28d756fc0d267a7ad65d5f1afdd7c9d',
  'fractional-executive-inquiry/index.html': 'cd308382b4fd3921959e6373dcc283f430c011eb73cc5ef991bf520fbdd42f21',
  'speaking-inquiry/index.html': 'dbd59509e64b0f1fcefa32f8d230b0b5ba9449bc1401ebd43b5af72f3ecabef4',
  'assets/js/advisory-constraint-map.js': 'be8f0c436e0f1ca1cbf6b8cb1c5e818944268272ed3b386bacc035cdf8b53732',
  'assets/js/fractional-mandate-map.js': '4d2f79bc4bbe23b85557eb91408af52330a7403c986c02a5d648ddf4a050b59f',
  'assets/js/emergency-triage.js': '7b3fa1b6b5a672613306ce7724266a4812b18135588241d429fe8541591a9479',
  'assets/js/shoulder-interest.js': '45a1d73687e2f1e58401d19dc938f5bf13ed18852f02a0056cbf4f59bd361a3c',
  'assets/js/form-stepper.js': 'ac0cae6b81b2db5e94f7f6b25b71c122259c0d43b2e2832aa8bcb54fa595f716',
  'assets/js/route-context.js': 'f156a482352832263ee76cf820f362ee86fecca835186d45ec2b6d11b27cef8f',
  'assets/js/conversion-dock.js': 'aab2d92ac930951a9d5f8c51ac9db3d9f46b83513001f120b8eb01f1c9200996',
  'assets/js/menu.js': '3c9fed3ff806c09408d52204ef6e29afe0d6e52a2e44b922fd1e7b182f065b9e',
  'assets/js/enhance.js': 'bd11a58d399dd96a78cc5e2b599f315777bee212880dfe4352a72663cee513c1',
  'assets/css/forms.css': '3ac09f0c4406a8c94e1211205b60dcf43b0dc6236c002378dcbecddd9e8ceee9',
  'assets/css/fonts.css': 'b47433a1c515849f0c4befa2875b4c3a208367c33c8115111651480bb37cca3f',
  'assets/css/foundations.css': '20ccbbbd8c82af1cdc7306769554a20a1fbacab8e0f881321bbc9611aa61b4cd',
  'assets/css/section-patterns.css': 'd026f1d97e315c7a31a78a9ee37f265c3a7852848636ed9a7c7a23b293d7e051',
  'assets/css/instruments.css': '39d0fa54c874137e38b0a61b9d67af38af027900c4b9a33b60ea314c69ca21e6',
  'assets/css/enhance.css': 'e34931fb27d8bac03cb0606ac3f31cad8264f44b44593153d331fb20924b123b',
  'assets/css/cine-hero.css': '14a56136c67f7fe9c18fb9f5ff5a90460df0fdad19a85401d79ce98ec3f9ec80',
  'scripts/qa-routes.sh': 'fc85daad42f2dcf117845cfc35778f4e0cd251782da5014d9e9aed991521fd6a'
});

const task6ExistingFixtureHashes = Object.freeze({
  'Color tokens': '0ade93967482a72011c5bf6ff294b10a4e796190dbf7955d42e25dc4e480234e',
  'Type roles': '1f3e542d2d48d7733170d47574280e6124e3ae960e159c31c2e8d9c1c50476a7',
  'Buttons and links': '50ed7fac92eef73ca3d13e7d313001a47a8ea7236607105f2dd11d9a3757524a',
  'Form fields': 'e784cf2572027af9a5a90fe62eb2cd2faff3073ef3a3c15da41587c9c9074bc0',
  'Surfaces and spacing': '12dcbab7d72e664fc812d3bc69af4577cca3e9e5aa3b225a79fe5c3b6a16e400',
  'Editorial section patterns': 'cbc6409751b60e7b31e6e79714dff0bc97a753f7544cb5741d6ee987a5e57949',
  'Instrument states': '0d0dbcb9ca5edefe2237c7b49127ac64cd7ff5c18a6cc2140edc6ec16e26194d',
  'Core decision journey instruments': '068b6d637d762e16e292b4810e2731149aa889e4019de0812c349975d1f56634',
  'Global shell documentation': '085ea4c4c9fcdd054fc3d70895fea08ac9906306156adb35a84030684266b1d6'
});

function task6Sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function task6Normalize(value) {
  return value.replace(/\r\n?/g, '\n').replace(/[\t ]+/g, ' ').replace(/\n+/g, '\n').trim();
}

function task6NormalizedSha256(value) {
  return task6Sha256(task6Normalize(value));
}

function task6Read(path) {
  return fs.readFileSync(new URL(`../${path}`, import.meta.url));
}

function task6AssertPinnedHashes() {
  assert.equal(Object.keys(task6PinnedHashes).length, 24, 'Task 6 must pin all 24 production and route-harness files');
  for (const [path, expected] of Object.entries(task6PinnedHashes)) {
    assert.equal(task6Sha256(task6Read(path)), expected, `${path} changed outside Task 6 ownership`);
  }
}

function task6BalancedSection(html, label) {
  const opening = `<section class="ds-section" aria-label="${label}">`;
  const start = html.indexOf(opening);
  assert.notEqual(start, -1, `Existing fixture section missing: ${label}`);
  const tokens = /<section\b|<\/section>/g;
  tokens.lastIndex = start;
  let depth = 0;
  for (let match = tokens.exec(html); match; match = tokens.exec(html)) {
    depth += match[0] === '<section' ? 1 : -1;
    if (depth === 0) return html.slice(start, tokens.lastIndex);
  }
  assert.fail(`Existing fixture section is unclosed: ${label}`);
}

function task6Between(source, startMarker, endMarker, label) {
  const starts = source.split(startMarker).length - 1;
  const ends = source.split(endMarker).length - 1;
  assert.equal(starts, 1, `${label} start marker must occur exactly once`);
  assert.equal(ends, 1, `${label} end marker must occur exactly once`);
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start + startMarker.length);
  assert.ok(start >= 0 && end > start, `${label} marker order is invalid`);
  return source.slice(start + startMarker.length, end);
}

function task6FixtureMarkup() {
  return task6Between(
    task6DesignSystemHtml,
    '<!-- OFFERS_' + 'PRIVATE_FORMS_DOCS_START -->',
    '<!-- OFFERS_' + 'PRIVATE_FORMS_DOCS_END -->',
    'Task 6 fixture markup'
  );
}

function task6FixtureCss() {
  return task6Between(
    task6DesignSystemHtml,
    '/* OFFERS_' + 'PRIVATE_FORMS_DOCS_START */',
    '/* OFFERS_' + 'PRIVATE_FORMS_DOCS_END */',
    'Task 6 fixture CSS'
  );
}

function task6OfferArticles(markup) {
  return [...markup.matchAll(/<article\b([^>]*\bdata-ds-offer-example="([^"]+)"[^>]*)>([\s\S]*?)<\/article>/g)];
}

function task6Article(markup, id) {
  return task6OfferArticles(markup).find((article) => article[2] === id)?.[0] || '';
}

function task6InternalDocument(href) {
  const parsed = new URL(href, 'https://nickcavuoto.com/');
  if (parsed.origin !== 'https://nickcavuoto.com') return null;
  const relative = parsed.pathname === '/404.html'
    ? '404.html'
    : `${parsed.pathname.replace(/^\//, '').replace(/\/$/, '')}/index.html`;
  const url = new URL(`../${relative}`, import.meta.url);
  assert.ok(fs.existsSync(url), `Internal route does not resolve: ${href}`);
  if (parsed.hash) {
    const destination = fs.readFileSync(url, 'utf8');
    const id = decodeURIComponent(parsed.hash.slice(1));
    assert.equal((destination.match(new RegExp(`\\bid="${escapeRegex(id)}"`, 'g')) || []).length, 1, `Internal fragment must resolve once: ${href}`);
  }
  return url;
}

check('Task 6 joins the exact six-route offer family and canonical CTA fragments', () => {
  task6AssertPinnedHashes();
  const calendly = 'https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session';
  const routes = [
    ['/private-advisory/', advisoryHtml, 'offer', true, '/assets/js/advisory-constraint-map.js?v=20260812', '/private-advisory-application/', 'advisory', 'link'],
    ['/fractional-executive/', fractionalHtml, 'offer', true, '/assets/js/fractional-mandate-map.js?v=20260812', '/fractional-executive-inquiry/', 'fractional', 'link'],
    ['/emergency-room/', emergencyHtml, 'offer', true, '/assets/js/emergency-triage.js?v=20260812', calendly, 'emergency', 'link'],
    ['/shoulder-to-shoulder/', shoulderHtml, 'offer', true, '/assets/js/shoulder-interest.js?v=20260812', '#founding-interest', 'shoulder', 'anchor'],
    ['/private-advisory-application/', privateApplicationHtml, 'task', false, '/assets/js/form-stepper.js?v=20260812', null, null, null],
    ['/fractional-executive-inquiry/', fractionalInquiryHtml, 'task', false, '/assets/js/form-stepper.js?v=20260812', null, null, null]
  ];
  for (const [route, html, family, progress, ownedModule, action, mode, kind] of routes) {
    const routePattern = new RegExp(`'${escapeRegex(route)}':\\s*\\{\\s*family:\\s*'${family}',\\s*progress:\\s*${progress}`);
    assert.match(routeContextSource, routePattern, `${route} RouteContext family or progress drifted`);
    const expectedScripts = family === 'offer'
      ? ['/assets/js/menu.js?v=20260812', ownedModule, '/assets/js/route-context.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812']
      : ['/assets/js/form-stepper.js?v=20260812', '/assets/js/route-context.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812'];
    assert.deepEqual(extractScriptSources(html), expectedScripts, `${route} script family drifted`);
    if (family === 'offer') {
      assert.match(routeContextSource, new RegExp(`'${escapeRegex(route)}':[\\s\\S]*?dock\\('${mode}'[\\s\\S]*?'${escapeRegex(action)}',\\s*'${kind}'\\)`));
      assert.match(html, new RegExp(`href="${escapeRegex(action)}"`), `${route} canonical action is missing`);
      if (action.startsWith('/')) task6InternalDocument(action);
    } else {
      assert.match(routeContextSource, new RegExp(`'${escapeRegex(route)}':\\s*\\{\\s*family:\\s*'task',\\s*progress:\\s*false,\\s*dock:\\s*null\\s*\\}`));
      assert.doesNotMatch(html, /data-sx-dock/);
    }
  }
  assert.equal((shoulderHtml.match(/\bid="founding-interest"/g) || []).length, 1);
  assert.match(shoulderHtml, /<section\b(?=[^>]*\bid="founding-interest")[^>]*>[\s\S]*?<form\b(?=[^>]*\bdata-shoulder-interest)/);
  assert.match(emergencyHtml, /href="\/fractional-executive\/"/);
  assert.match(emergencyHtml, /href="\/disclaimer\/"/);
  task6InternalDocument('/fractional-executive/');
  task6InternalDocument('/disclaimer/');
  task6InternalDocument('/shoulder-to-shoulder/#founding-interest');
});

await checkAsync('Task 6 preserves route-specific modules events storage and transport boundaries', async () => {
  task6AssertPinnedHashes();
  const advisory = runAdvisoryModule();
  advisory.root.click(advisory.root.buttons[0]);
  assert.deepEqual(plain(advisory.events.map((event) => event.detail)), [{ event: 'advisory_pressure_select', route: '/private-advisory/', mode: 'advisory', state: 'selected', action: 'revenue' }]);
  const fractional = runFractionalModule();
  fractional.root.click(fractional.root.buttons[0]);
  assert.deepEqual(plain(fractional.events.map((event) => event.detail)), [{ event: 'fractional_mandate_select', route: '/fractional-executive/', mode: 'fractional', state: 'selected', action: 'revenue' }]);
  const emergency = runEmergencyModule();
  emergency.root.click(emergency.root.buttons[2]);
  assert.deepEqual(plain(emergency.events.map((event) => event.detail)), [{ event: 'emergency_triage_select', route: '/emergency-room/', mode: 'emergency', state: 'selected', action: 'legal' }]);

  const shoulder = runShoulderModule({ fetchPlan: [{ ok: false, status: 503 }, { ok: true, status: 204 }] });
  shoulder.form.nameControl.value = 'Synthetic Owner';
  shoulder.form.emailControl.value = 'synthetic@example.invalid';
  shoulder.form.businessControl.value = 'Synthetic Business';
  shoulder.form.submit();
  await settleShoulderRuntime();
  shoulder.form.submit();
  await settleShoulderRuntime();
  assert.deepEqual(shoulder.events.map((event) => plain(event.detail)), [
    { event: 'shoulder_interest_form', route: '/shoulder-to-shoulder/', mode: 'shoulder', state: 'submitting', action: 'founding-interest' },
    { event: 'shoulder_interest_form', route: '/shoulder-to-shoulder/', mode: 'shoulder', state: 'failed', action: 'founding-interest' },
    { event: 'shoulder_interest_form', route: '/shoulder-to-shoulder/', mode: 'shoulder', state: 'submitting', action: 'founding-interest' },
    { event: 'shoulder_interest_form', route: '/shoulder-to-shoulder/', mode: 'shoulder', state: 'succeeded', action: 'founding-interest' }
  ]);
  assert.deepEqual(shoulder.requests.map((request) => [request.url, request.options.method, request.options.headers['Content-Type']]), [
    ['/', 'POST', 'application/x-www-form-urlencoded'],
    ['/', 'POST', 'application/x-www-form-urlencoded']
  ]);

  for (const modeKey of ['private', 'fractional']) {
    const runtime = runTask5Module(modeKey, { fetchPlan: [{ ok: false, status: 503 }, { ok: true, status: 204 }] });
    advanceToReview(runtime);
    runtime.form.next.click();
    await settleTask5Runtime();
    runtime.form.next.click();
    await settleTask5Runtime();
    assert.deepEqual(runtime.storageCalls, { get: 0, set: 0, remove: 0 });
    assert.deepEqual(runtime.requests.map((request) => [request.url, request.options.method, request.options.headers['Content-Type']]), [
      ['/', 'POST', 'application/x-www-form-urlencoded'],
      ['/', 'POST', 'application/x-www-form-urlencoded']
    ]);
    const allowedStates = new Set(['step_completed', 'submitting', 'failed', 'succeeded']);
    for (const event of runtime.events) {
      assert.equal(event.type, 'nc:experience');
      assert.deepEqual(Object.keys(event.detail).sort(), ['action', 'event', 'mode', 'route', 'state']);
      assert.equal(event.detail.event, 'private_form_flow');
      assert.ok(allowedStates.has(event.detail.state));
      assert.doesNotMatch(JSON.stringify(event.detail), /Synthetic|example\.invalid|form-name|bot-field|status code|error object/i);
    }
  }

  for (const source of [advisorySource, fractionalSource, emergencySource]) {
    assert.doesNotMatch(source, /fetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|indexedDB|serviceWorker|history\.(?:pushState|replaceState)|window\.name|clipboard/i);
  }
  assert.doesNotMatch(shoulderSource + formStepperSource, /localStorage|document\.cookie|indexedDB|caches\.|serviceWorker|history\.(?:pushState|replaceState)|window\.name|clipboard|sendBeacon/i);
  assert.match(formStepperSource, /var persistInSession = form\.getAttribute\('data-persist'\) === 'session';/);
  assert.match(dockSource, /sessionStorage[\s\S]*?ncDockDismissed/);
});

check('Task 6 preserves exact Private Fractional and Speaking manifests and compatibility', () => {
  task6AssertPinnedHashes();
  assert.deepEqual(manifestFromAuthoredForm(privateApplicationHtml, formModes.private.name), expectedManifest(privateManifest));
  assert.deepEqual(manifestFromAuthoredForm(fractionalInquiryHtml, formModes.fractional.name), expectedManifest(fractionalManifest));
  assert.deepEqual(manifestFromAuthoredForm(speakingInquiryHtml, formModes.speaking.name), expectedManifest(speakingManifest));
  assert.equal(privateManifest.length, 38);
  assert.equal(fractionalManifest.length, 29);
  assert.equal(speakingManifest.length, 20);
  assert.equal(task6Sha256(Buffer.from(speakingInquiryHtml)), task6PinnedHashes['speaking-inquiry/index.html']);
  for (const [modeKey, html] of [['private', privateApplicationHtml], ['fractional', fractionalInquiryHtml], ['speaking', speakingInquiryHtml]]) {
    const name = formModes[modeKey].name;
    const authored = extractFormByName(html, name);
    const transformed = authored.replace(/\sdata-netlify="true"/, '').replace(/\snetlify-honeypot="bot-field"/, '');
    assert.equal(transformed, authored.replace(/\sdata-netlify="true"/, '').replace(/\snetlify-honeypot="bot-field"/, ''));
    for (const fixture of [authored, transformed]) {
      const runtime = runTask5Module(modeKey, { fixture });
      assert.equal(runtime.bootError, undefined, `${modeKey} compatibility boot failed`);
      assert.equal(runtime.form.nav.hidden, false, `${modeKey} navigation did not initialize`);
      assert.equal(runtime.form.steps[0].hidden, false, `${modeKey} first step is unavailable`);
      assert.deepEqual(runtime.storageCalls, { get: 0, set: 0, remove: 0 });
    }
  }
});

check('Task 6 preserves every existing isolated design-system fixture contract', () => {
  task6AssertPinnedHashes();
  const startMarker = '// TASK6_' + 'OFFER_FAMILY_APPEND_START';
  const endMarker = '// TASK6_' + 'OFFER_FAMILY_APPEND_END';
  assert.equal(task6GateSource.split('\n').filter((line) => line === startMarker).length, 1);
  assert.equal(task6GateSource.split('\n').filter((line) => line === endMarker).length, 1);
  const startNeedle = `${startMarker}\n`;
  const endNeedle = `${endMarker}\n`;
  const start = task6GateSource.indexOf(startNeedle);
  const end = task6GateSource.indexOf(endNeedle, start + startNeedle.length);
  assert.ok(start >= 0 && end > start);
  assert.equal(task6Sha256(task6GateSource.slice(0, start)), '2607934b83de60ffce32fe4d90187ab1533527a1149ec6e238a18e800fee1d03');
  const stripped = task6GateSource.slice(0, start) + task6GateSource.slice(end + endNeedle.length);
  assert.equal(task6Sha256(stripped), 'b72c4cbdfa5e471b3141265ce6515d470d19367cde44a638a30c1902763a7bd9');
  assert.equal(stripped.includes(startMarker) || stripped.includes(endMarker), false);
  const names = [...task6GateSource.matchAll(/^(?:await\s+)?(?:check|checkAsync)\('([^']+)'/gm)].map((match) => match[1]);
  assert.equal(names.slice(0, 92).length, 92);
  assert.equal(task6Sha256(JSON.stringify(names.slice(0, 92))), 'c798f8ef7ca6b33181277618a6a9cd539a5a87e2945b47930d28529b8dbead62');
  assert.equal(names.length, 104);
  assert.equal(task6Sha256(JSON.stringify(names)), '72463243432eb64d7083b39b03ade5c0fc7032cb75f1abcbf0d3f7542c53f70d');

  assert.equal((task6DesignSystemHtml.match(/<meta name="robots" content="noindex, nofollow">/g) || []).length, 1);
  assert.equal((task6DesignSystemHtml.match(/<script\b/g) || []).length, 0);
  assert.deepEqual(extractStylesheetHrefs(task6DesignSystemHtml), [
    '/assets/css/fonts.css?v=20260812', '/assets/css/foundations.css?v=20260812', '/assets/css/section-patterns.css?v=20260812', '/assets/css/instruments.css?v=20260812', '/assets/css/utility.css?v=20260812'
  ]);
  assert.equal((task6DesignSystemHtml.match(/<link rel="preload"/g) || []).length, 2);
  assert.equal((task6DesignSystemHtml.match(/<h1\b/g) || []).length, 1);
  assert.match(task6DesignSystemHtml, /<a class="skip-link" href="#main-content">Skip to main content<\/a>/);
  for (const [label, expected] of Object.entries(task6ExistingFixtureHashes)) {
    assert.equal(task6NormalizedSha256(task6BalancedSection(task6DesignSystemHtml, label)), expected, `Existing fixture section drifted: ${label}`);
  }
  const coreOpening = '<section class="ds-section" aria-label="Core decision journey instruments">';
  const coreStart = task6DesignSystemHtml.indexOf(coreOpening);
  const nextFixtureSection = task6DesignSystemHtml.indexOf('\n  <section class="ds-section"', coreStart + coreOpening.length);
  assert.ok(coreStart >= 0 && nextFixtureSection > coreStart, 'Core fixture needs an intact next-section boundary');
  assert.equal((task6DesignSystemHtml.slice(coreStart, nextFixtureSection).match(/<article\b/g) || []).length, 4, 'Task 6 must not widen the existing Core fixture extraction boundary');
  const coreCss = task6Between(task6DesignSystemHtml, '/* CORE_' + 'DECISION_JOURNEY_DOCS_START */', '/* CORE_' + 'DECISION_JOURNEY_DOCS_END */', 'Core fixture CSS');
  assert.equal(task6NormalizedSha256(`/* CORE_DECISION_JOURNEY_DOCS_START */${coreCss}/* CORE_DECISION_JOURNEY_DOCS_END */`), '209d458250d1baef04527f0a2784aa9ccbd58ab2c6aa183d2c563d196be1cf86');
  const globalCssStart = task6DesignSystemHtml.indexOf('  .global-shell-doc {');
  const globalCssEnd = task6DesignSystemHtml.indexOf('\n</style>', globalCssStart);
  assert.ok(globalCssStart >= 0 && globalCssEnd > globalCssStart);
  assert.equal(task6NormalizedSha256(task6DesignSystemHtml.slice(globalCssStart, globalCssEnd)), 'cec443f3f424b14997923dbd36fc94ec981da2f48e5292b8f915e1323a6025be');
});

check('Task 6 adds exactly one static Offers and private forms reference', () => {
  const markup = task6FixtureMarkup();
  assert.equal((task6DesignSystemHtml.match(/<section\b(?=[^>]*\baria-label="Offers and private forms")/g) || []).length, 1);
  assert.match(markup, /<section\b(?=[^>]*\bclass="[^"]*\bds-section\b[^"]*")(?=[^>]*\bdata-ds-offer-reference)(?=[^>]*\baria-label="Offers and private forms")[^>]*>/);
  assert.match(markup, /<h2\b(?=[^>]*\bid="ds-offer-title")(?=[^>]*\bclass="[^"]*\bt-eyebrow\b[^"]*")[^>]*>Offers &amp; private forms<\/h2>/);
  const visible = textOf(markup);
  assert.match(visible, /All examples are static references and do not change\./);
  assert.match(visible, /The two form examples contain no visitor-entered values\./);
  const articles = task6OfferArticles(markup);
  assert.deepEqual(articles.map((article) => article[2]), ['advisory', 'fractional', 'emergency', 'shoulder', 'private-form', 'fractional-form']);
  for (const article of articles) {
    assert.equal(countText(textOf(article[0]), 'Static reference'), 1, `${article[2]} needs one visible Static reference label`);
    const heading = article[3].match(/<h3\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h3>/);
    assert.ok(heading, `${article[2]} needs one unique H3`);
    assert.match(article[1], new RegExp(`\\baria-labelledby="${escapeRegex(heading[1])}"`));
  }
  assert.equal(new Set(idsIn(markup)).size, idsIn(markup).length);
  assert.ok(idsIn(markup).every((id) => id.startsWith('ds-offer-')));
  assert.doesNotMatch(markup, /<(?:script|form|input|select|textarea|button|details|dialog|img|svg|canvas|meter|progress|iframe|video|audio|template)\b|contenteditable=/i);
  assert.doesNotMatch(markup, /\b(?:role="(?:status|alert)"|aria-live|aria-busy|aria-current|aria-pressed|disabled|inert)(?:\s|=|>)|(?:^|\s)hidden(?:\s|=|>)/i);
});

check('Task 6 documents Advisory selected related fallback and live-status semantics', () => {
  const article = task6Article(task6FixtureMarkup(), 'advisory');
  assert.ok(article, 'Task 6 Advisory static example is missing');
  const text = textOf(article);
  for (const value of [
    'Selected example', 'Revenue', approvedPressures[0].description, 'Inspect next', 'Profit', 'Marketing',
    'Authored fallback', 'All six areas remain available.',
    'The relationships are navigation prompts, not causation, frequency, scope, diagnosis, or importance claims.',
    'Live status behavior', 'This static reference does not announce or change state.'
  ]) assert.match(text, new RegExp(escapeRegex(value)));
  assert.equal(countText(text, approvedPressures[0].description), 2, 'Revenue description must appear in selected and fallback records');
  assert.equal((article.match(/Related example/g) || []).length, 4, 'Selected and fallback records each need two Related example labels');
  assert.match(text, /On the live route, an explicit changed selection announces Revenue, the exact description, and Inspect next: Profit and Marketing without moving focus\./);
  assert.match(article, /<a\b(?=[^>]*\bdata-ds-offer-route)(?=[^>]*\bhref="\/private-advisory\/")[^>]*>View Private 1:1 Advisory<\/a>/);
  assert.doesNotMatch(article, /aria-live|role="status"|causes|most important|recommended scope/i);
});

check('Task 6 documents Fractional proportional proof mandate and table semantics', () => {
  const article = task6Article(task6FixtureMarkup(), 'fractional');
  assert.ok(article, 'Task 6 Fractional static example is missing');
  const text = textOf(article);
  const proof = [
    ['Engagement context', 'Abundant Mines, a hosted bitcoin-mining company, brought Nick in to own demand.'],
    ['Start', '$282K/mo'], ['End', '$1.29M/mo'], ['Unit', 'Company-reported monthly revenue'],
    ['Period', 'Four months during the engagement'], ['Record context', 'Four consecutive company-record months'],
    ['Spend context', '$3.18M in revenue associated with $144K in ad spend'],
    ['Contribution', 'Team, market, and product contributed.'], ['Source', 'Monthly revenue reported by the company']
  ];
  for (const [term, value] of proof) {
    assert.match(article, new RegExp(`<dt[^>]*>${escapeRegex(term)}<\\/dt>\\s*<dd[^>]*>${escapeRegex(value)}<\\/dd>`));
  }
  assert.match(article, /href="\/results\/"[^>]*>View the Results page<\/a>/);
  assert.equal((article.match(/\bdata-ds-offer-proof="(?:start|end)"/g) || []).length, 2);
  const css = task6FixtureCss();
  const startPercent = Number(css.match(/\.ds-offer-proof-bar--start\s*\{[^}]*inline-size:\s*([\d.]+)%/s)?.[1]);
  const endPercent = Number(css.match(/\.ds-offer-proof-bar--end\s*\{[^}]*inline-size:\s*([\d.]+)%/s)?.[1]);
  assert.ok(Math.abs((startPercent / endPercent) - (282 / 1290)) < 0.000001);
  assert.equal(endPercent, 100);
  for (const [term, value] of [
    ['Initiative', 'Revenue strategy'], ['Authority', 'Holds delegated executive authority within an agreed mandate'],
    ['Measures', 'One commercial system with a measurable revenue cadence'], ['Transfer', 'The cadence and scorecard transfer to internal leadership']
  ]) assert.match(article, new RegExp(`<dt[^>]*>${escapeRegex(term)}<\\/dt>\\s*<dd[^>]*>${escapeRegex(value)}<\\/dd>`));
  assert.match(article, /<table\b[^>]*>[\s\S]*?<caption>Fractional decision boundary<\/caption>[\s\S]*?<thead>[\s\S]*?<th scope="col">Decision boundary<\/th>[\s\S]*?<th scope="col">Fractional executive<\/th>[\s\S]*?<tbody>/);
  assert.match(article, /<th scope="row">Authority<\/th>\s*<td>Executive authority within an agreed mandate<\/td>/);
  assert.match(article, /<th scope="row">Transfer<\/th>\s*<td>Ends with the result delivered or transferred to a permanent owner<\/td>/);
  assert.doesNotMatch(text, /\b\d+(?:\.\d+)?%\b|forecast|projection|attribution ratio|caused by Nick|intermediate month/i);
  assert.doesNotMatch(article, /dashboard|sparkline|kpi|metric tile|stat card/i);
});

check('Task 6 documents Emergency neutral selected and licensed boundaries', () => {
  const article = task6Article(task6FixtureMarkup(), 'emergency');
  assert.ok(article, 'Task 6 Emergency static example is missing');
  const records = [...article.matchAll(/<div\b([^>]*\bdata-ds-offer-state="([^"]+)"[^>]*)>([\s\S]*?)<\/div>/g)];
  assert.deepEqual(records.map((record) => record[2]), ['neutral', 'selected', 'licensed']);
  const expected = [
    ['Neutral', 'Nothing is selected. Choose the boundary that matches your own question.'],
    ['Selected example', 'One defined business problem or decision', 'One focused session', 'It fits whenever there is a defined problem that can be meaningfully advanced in one focused session.'],
    ['Licensed boundary', 'Legal, tax, medical, or licensed financial advice', 'Use the appropriate licensed professional', 'The Emergency Room is not a substitute for legal, tax, medical, or licensed financial advice. Engage the appropriate licensed professional for those questions.']
  ];
  for (const [index, values] of expected.entries()) for (const value of values) assert.match(textOf(records[index][3]), new RegExp(escapeRegex(value)));
  assert.match(article, /href="\/emergency-room\/"/);
  assert.match(article, /href="\/disclaimer\/"/);
  assert.doesNotMatch(article, /patient monitor|severity|countdown|triage score|urgency|red warning|promise of resolution|personalized recommendation/i);
});

check('Task 6 documents Shoulder Confirmed Open and prelaunch truth', () => {
  const article = task6Article(task6FixtureMarkup(), 'shoulder');
  assert.ok(article, 'Task 6 Shoulder static example is missing');
  const text = textOf(article);
  for (const label of ['Prelaunch truth', 'Confirmed', 'Open', 'Open items are not settled.']) assert.match(text, new RegExp(escapeRegex(label)));
  for (const statement of shoulderConfirmed) assert.equal(countText(text, statement), 1);
  for (const statement of shoulderOpen) assert.equal(countText(text, statement), 1);
  assert.match(article, /href="\/shoulder-to-shoulder\/#founding-interest"[^>]*>View founding interest<\/a>/);
  assert.doesNotMatch(article, /member profile|avatar|active members|recent activity|online|timestamp|attendance|social feed|chat|message|founding rate|launch date|capacity:\s*\d/i);
});

check('Task 6 documents static Private and Fractional form states without visitor-entered values', () => {
  const markup = task6FixtureMarkup();
  const expected = {
    'private-form': {
      progress: formModes.private.steps.map((step) => step[1]),
      success: 'Application received.',
      link: ['/private-advisory-application/', 'Open the Private Advisory application']
    },
    'fractional-form': {
      progress: formModes.fractional.steps.map((step) => step[1]),
      success: 'Inquiry received.',
      link: ['/fractional-executive-inquiry/', 'Open the Fractional Executive inquiry']
    }
  };
  const live = 'The live form exposes exactly one current step. Validation reveals and focuses a linked alert. Submission commits the busy state before its event. An enhanced send failure reveals and focuses the failure alert, preserves every answer, and leaves retry available. Only a 2xx response reveals and focuses the success status. This static reference has no live ARIA.';
  for (const [id, contract] of Object.entries(expected)) {
    const article = task6Article(markup, id);
    assert.ok(article, `Task 6 ${id} static example is missing`);
    const states = [...article.matchAll(/<section\b[^>]*\bdata-ds-offer-state="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
    assert.deepEqual(states.map((state) => state[1]), ['progress', 'error', 'review', 'busy', 'success', 'native-fallback']);
    assert.deepEqual(states.map((state) => textOf(state[2]).match(/^(Progress|Error|Review|Busy|Success|Native fallback)/)?.[1]), ['Progress', 'Error', 'Review', 'Busy', 'Success', 'Native fallback']);
    assert.deepEqual([...states[0][2].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((item) => textOf(item[1])), contract.progress);
    for (const value of [
      'Validation', 'Check the following answers', 'Some answers need your attention before you continue.',
      'Send failure', 'Your submission did not send. Everything you entered is still here. Please try again.',
      'Answers appear in step order. Edit returns to the original step and focuses its heading. Visitor-entered values are intentionally omitted from this reference.',
      'Sending…', contract.success, 'All questions are visible and the native submit remains available when enhancement is unavailable.',
      'Live production behavior', live
    ]) assert.match(textOf(article), new RegExp(escapeRegex(value)));
    assert.match(article, new RegExp(`href="${escapeRegex(contract.link[0])}"[^>]*>${escapeRegex(contract.link[1])}<\\/a>`));
    assert.doesNotMatch(article, /<(?:form|input|select|textarea|button)\b|aria-live|role="(?:status|alert)"|aria-busy|aria-current|disabled/i);
    assert.doesNotMatch(article, /@[A-Za-z0-9.-]+|\b(?:phone|mobile|email address|business name|company name|annual revenue|budget range|form-name|bot-field|serialized body)\b/i);
  }
});

check('Task 6 fixture uses only isolated tokenized static hooks and styles', () => {
  const markup = task6FixtureMarkup();
  const css = task6FixtureCss();
  const hooks = [...markup.matchAll(/\b(data-[a-z0-9-]+)(?:="[^"]*")?/g)].map((match) => match[1]);
  assert.ok(hooks.length > 0);
  assert.ok(hooks.every((hook) => hook.startsWith('data-ds-offer-')));
  const allowedHooks = new Set(['data-ds-offer-reference', 'data-ds-offer-example', 'data-ds-offer-state', 'data-ds-offer-proof', 'data-ds-offer-route']);
  assert.ok(hooks.every((hook) => allowedHooks.has(hook)));
  const allowedExistingClasses = new Set(['ds-section', 't-eyebrow', 't-body-sm', 't-h3', 't-card', 't-caption', 't-body']);
  const classes = [...markup.matchAll(/\bclass="([^"]+)"/g)].flatMap((match) => match[1].split(/\s+/));
  assert.ok(classes.every((name) => name.startsWith('ds-offer-') || allowedExistingClasses.has(name)), `Unowned Task 6 class: ${classes.find((name) => !name.startsWith('ds-offer-') && !allowedExistingClasses.has(name))}`);
  const cssWithoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const match of cssWithoutComments.matchAll(/([^{}]+)\{/g)) {
    const header = match[1].trim();
    if (!header || header.startsWith('@')) continue;
    for (const selector of header.split(',')) assert.match(selector.trim(), /^\.ds-offer-/, `Task 6 selector must be local: ${selector.trim()}`);
  }
  assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|\b(?:red|green|blue|black|white|transparent)\b|gradient|url\(|filter\s*:|--(?:color|ink|surface|text|signal|border|error|warning|info)[a-z0-9-]*\s*:/i);
  assert.doesNotMatch(css, /\b(?:font|font-family|font-face|font-size|font-weight|font-style|letter-spacing|text-transform)\s*:|@(font-face|keyframes)|animation|transition|transform\s*:|scroll-behavior|position\s*:\s*(?:fixed|sticky)|z-index|box-shadow|text-shadow|backdrop|opacity\s*:/i);
  assert.doesNotMatch(markup, /<(?:em|i)\b|\b(?:role="(?:status|alert)"|aria-live|aria-busy|aria-current|aria-pressed|disabled|inert)(?:\s|=|>)|(?:^|\s)hidden(?:\s|=|>)/i);
  assert.doesNotMatch(markup + css, /dashboard(?:-grid)?|\bkpi\b|metric tiles?|stat cards?|executive-summary panels?|sparklines?|gauges?|dials?|score widgets?|rankings?|leaderboards?|trend arrows?|traffic-light indicators?|live tickers?|progress rings?|member profiles?|social feeds?/i);
  assert.match(markup, /The cadence and scorecard transfer to internal leadership/);
});

check('Task 6 fixture is semantic linked responsive and intrinsically ordered', () => {
  const markup = task6FixtureMarkup();
  const css = task6FixtureCss();
  const articles = task6OfferArticles(markup);
  assert.deepEqual(articles.map((article) => article[2]), ['advisory', 'fractional', 'emergency', 'shoulder', 'private-form', 'fractional-form']);
  const allIds = idsIn(task6DesignSystemHtml);
  assert.equal(new Set(allIds).size, allIds.length, 'Design-system fixture contains duplicate IDs');
  for (const labelled of markup.matchAll(/\baria-labelledby="([^"]+)"/g)) assert.ok(allIds.includes(labelled[1]), `Broken aria-labelledby target: ${labelled[1]}`);
  const links = [...markup.matchAll(/<a\b([^>]*\bdata-ds-offer-route[^>]*)>([\s\S]*?)<\/a>/g)];
  assert.equal(links.length, 8);
  for (const link of links) {
    const href = attributeValue(link[1], 'href');
    assert.ok(href, 'Task 6 route link is missing href');
    task6InternalDocument(href);
  }
  assert.match(css, /\.ds-offer-grid\s*\{[^}]*grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(min\(100%,\s*30rem\),\s*1fr\)\)/s);
  assert.match(css, /\.ds-offer-example\s*\{[^}]*min-width:\s*0/s);
  assert.match(css, /\.ds-offer-route\s*\{[^}]*min-height:\s*44px/s);
  assert.match(css, /\.ds-offer-table\s*\{[^}]*inline-size:\s*100%[^}]*table-layout:\s*fixed/s);
  assert.match(css, /@media\s*\(max-width:\s*48rem\)[\s\S]*?\.ds-offer-state-grid--three\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/s);
  assert.doesNotMatch(css, /(?:min-|max-)?width:\s*\d+(?:\.\d+)?px|overflow-x:\s*(?:auto|scroll)|white-space:\s*nowrap/i);
  const fractional = task6Article(markup, 'fractional');
  assert.match(fractional, /<table\b[^>]*>[\s\S]*?<caption>[\s\S]*?<thead>[\s\S]*?<tbody>/);
  assert.equal((markup.match(/<section\b[^>]*\baria-label="Offers and private forms"/g) || []).length, 1);
});
// TASK6_OFFER_FAMILY_APPEND_END

if (failures.length) {
  console.error(`\nOffer and form QA failed (${failures.length}):`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log('Offer and form QA passed.');
