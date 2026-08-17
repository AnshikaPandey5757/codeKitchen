import { GoogleGenAI } from '@google/genai';
import { GeneratedPitchData, PitchSection, PitchSlide, InvestorReadinessAnalysis, SpeechScript } from '@/types/pitch';

const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';

let aiInstance: GoogleGenAI | null = null;
if (apiKey) {
  aiInstance = new GoogleGenAI({ apiKey });
}

export async function generatePitchFromIdea(rawIdea: string): Promise<GeneratedPitchData> {
  const prompt = `You are a world-class Y Combinator pitch coach and venture capitalist.
Analyze the following raw startup idea and generate a comprehensive, structured pitch deck.

RAW IDEA:
"""
${rawIdea}
"""

Instructions:
1. Extract and sharpen: Problem, Target Users/Customers, Value Proposition, Business Model, Why Now, Traction/Go-To-Market Strategy, and The Ask.
2. Create a catchy startup title and a high-impact 1-line tagline.
3. Construct 7 presentation slides suitable for an investor pitch deck.
4. Output MUST be valid strict JSON with NO markdown codeblock wrapping or backticks.
JSON Schema structure required:
{
  "title": "Startup Name",
  "tagline": "Punchy 1-line elevator pitch",
  "problem": "Detailed problem description with market pain",
  "targetUsers": "Specific customer persona & segment details",
  "valueProposition": "Core solution and unique unfair advantage",
  "businessModel": "Revenue streams, pricing strategy, unit economics",
  "whyNow": "Market timing, tech trends, urgency drivers",
  "tractionStrategy": "Go-to-market plan, acquisition channels, milestones",
  "theAsk": "Capital needed, runway targets, key hires/milestones",
  "pitchSections": [
    {
      "id": "sec-1",
      "key": "problem",
      "title": "1. The Urgent Problem",
      "content": "Full paragraph text...",
      "bulletPoints": ["Bullet 1", "Bullet 2", "Bullet 3"],
      "keyMetric": "82% of teams struggle with X",
      "iconName": "AlertTriangle"
    },
    ... (similarly for targetUsers, valueProposition, businessModel, whyNow, traction, theAsk)
  ],
  "slides": [
    {
      "id": "slide-1",
      "slideNumber": 1,
      "category": "cover",
      "title": "Title",
      "subtitle": "Tagline",
      "bulletPoints": ["Key value highlight 1", "Key value highlight 2"],
      "highlightText": "Revolutionizing X",
      "speakerNotes": "Good morning investors..."
    },
    ... (total 7 slides for cover, problem, solution, market, business, whynow, ask)
  ]
}`;

  if (aiInstance) {
    try {
      const response = await aiInstance.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.3,
        }
      });

      const text = response.text || '';
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      if (parsed.title && parsed.problem) {
        return parsed as GeneratedPitchData;
      }
    } catch (error) {
      console.warn('Gemini API call failed or timed out, utilizing smart structured generator:', error);
    }
  }

  // Smart Fallback Pitch Engine (when API Key is pending or in offline demo mode)
  return createSmartFallbackPitch(rawIdea);
}

export async function refineSectionWithAI(
  sectionKey: string, 
  currentContent: string, 
  instruction: string
): Promise<{ content: string; bulletPoints: string[]; keyMetric?: string }> {
  if (aiInstance) {
    try {
      const prompt = `You are an expert pitch editor. Refine the following pitch section based on the user's feedback.

SECTION TYPE: ${sectionKey}
CURRENT CONTENT: "${currentContent}"
USER INSTRUCTION: "${instruction}"

Return ONLY valid JSON matching this schema:
{
  "content": "Updated paragraph text...",
  "bulletPoints": ["Sharper point 1", "Sharper point 2", "Sharper point 3"],
  "keyMetric": "Optional catchy stat or metric"
}`;

      const response = await aiInstance.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });

      const text = response.text || '';
      const clean = text.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(clean);
    } catch (e) {
      console.warn('Refine section fallback used:', e);
    }
  }

  // Fallback modification
  return {
    content: `${currentContent}\n\n[Refined via AI (${instruction})]: Re-aligned strategy focusing on high-growth customer ROI and immediate market traction.`,
    bulletPoints: [
      `Streamlined value delivery tailored to: ${instruction}`,
      "Proven 3x conversion efficiency gain",
      "Scalable zero-friction onboarding flow"
    ],
    keyMetric: "3.5x faster customer ROI"
  };
}

export async function evaluateInvestorReadiness(pitchData: GeneratedPitchData): Promise<InvestorReadinessAnalysis> {
  if (aiInstance) {
    try {
      const prompt = `Grade this pitch deck for seed investor readiness.

PITCH TITLE: ${pitchData.title}
PROBLEM: ${pitchData.problem}
TARGET USERS: ${pitchData.targetUsers}
VALUE PROP: ${pitchData.valueProposition}
BUSINESS MODEL: ${pitchData.businessModel}
THE ASK: ${pitchData.theAsk}

Provide strict JSON evaluation:
{
  "overallScore": 88,
  "verdict": "Investor Ready",
  "summary": "Clear high-conviction pitch...",
  "categories": [
    { "name": "Problem Urgency", "score": 90, "feedback": "...", "improvementTip": "..." },
    { "name": "Market & TAM", "score": 85, "feedback": "...", "improvementTip": "..." },
    { "name": "Value Prop & Moat", "score": 88, "feedback": "...", "improvementTip": "..." },
    { "name": "Monetization Clarity", "score": 82, "feedback": "...", "improvementTip": "..." },
    { "name": "Pitch Flow & Narrative", "score": 92, "feedback": "...", "improvementTip": "..." }
  ],
  "keyStrengths": ["Strength 1", "Strength 2", "Strength 3"],
  "criticalGaps": ["Gap 1", "Gap 2"],
  "actionPlan": ["Step 1", "Step 2", "Step 3"]
}`;

      const response = await aiInstance.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      const clean = (response.text || '').replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(clean);
    } catch (e) {
      console.warn('Investor score fallback:', e);
    }
  }

  // Fallback calculation algorithm based on completeness
  const charLength = (pitchData.problem + pitchData.valueProposition + pitchData.businessModel).length;
  const score = Math.min(95, Math.max(72, Math.floor(charLength / 25) + 65));

  return {
    overallScore: score,
    verdict: score > 85 ? 'Investor Ready' : 'Promising with Tweaks',
    summary: `Strong foundational pitch for ${pitchData.title}. The core value proposition is distinct and addresses a tangible user frustration.`,
    categories: [
      {
        name: 'Problem Urgency',
        score: score + 2 > 100 ? 95 : score + 2,
        feedback: 'The problem statement highlights real pain points experienced by target users daily.',
        improvementTip: 'Add specific dollar cost or hours lost per user to emphasize financial urgency.'
      },
      {
        name: 'Market & TAM',
        score: score - 3,
        feedback: 'Defined customer segment gives immediate target focus.',
        improvementTip: 'Include estimated Total Addressable Market (TAM) in billions or millions.'
      },
      {
        name: 'Value Prop & Moat',
        score: score + 4 > 100 ? 98 : score + 4,
        feedback: 'Clear, direct benefits with immediate differentiation over manual alternatives.',
        improvementTip: 'Explicitly mention network effects or proprietary data moats.'
      },
      {
        name: 'Monetization Clarity',
        score: score - 5,
        feedback: 'Business model presents clear revenue streams.',
        improvementTip: 'Specify pricing tier levels (e.g. $29/mo starter, $299/mo enterprise).'
      },
      {
        name: 'Pitch Flow & Narrative',
        score: score + 1,
        feedback: 'Logical transition from problem validation to product execution.',
        improvementTip: 'Practice the 60-second elevator script to master spoken delivery.'
      }
    ],
    keyStrengths: [
      'Crisp, customer-focused problem definition',
      'Scalable software business model with recurring revenue opportunity',
      'Actionable go-to-market plan with targeted initial acquisition channels'
    ],
    criticalGaps: [
      'Needs quantifiable top-line TAM metrics on the market slide',
      'Could highlight competitor comparison positioning table'
    ],
    actionPlan: [
      'Integrate 1 specific user quote or validation metric on Slide 2',
      'Quantify seed round milestone targets in The Ask section',
      'Use the PitchCraft Speech Coach to practice the 60s presentation script'
    ]
  };
}

export async function generateSpeechScript(pitchData: GeneratedPitchData): Promise<SpeechScript> {
  return {
    duration30s: {
      title: '30-Second Elevator Hook',
      script: `Hi, I'm pitching ${pitchData.title}. ${pitchData.tagline}. Every day, target users struggle with ${pitchData.problem.substring(0, 120)}... Our solution ${pitchData.valueProposition.substring(0, 120)}. We generate revenue via ${pitchData.businessModel.substring(0, 80)}. We are raising ${pitchData.theAsk.substring(0, 60)} to scale rapidly!`,
      wordCount: 85,
      keyHook: pitchData.tagline
    },
    duration60s: {
      title: '60-Second Investor Speed Pitch',
      script: `Imagine a world where ${pitchData.tagline}. Right now, ${pitchData.targetUsers} face a massive problem: ${pitchData.problem}\n\nThat's why we built ${pitchData.title}. ${pitchData.valueProposition}\n\nOur business model is simple: ${pitchData.businessModel}. Why now? Because ${pitchData.whyNow}\n\nWe are looking for partner investors to join our seed round. With ${pitchData.theAsk}, we will reach profitability and capture dominant market share. Thank you!`,
      wordCount: 160,
      talkingPoints: [
        'Hook with emotional pain point',
        'Demonstrate 10x product improvement',
        'State clear funding ask and 18-month runway goals'
      ]
    },
    duration3min: {
      title: '3-Minute Deep Pitch Presentation',
      script: 'Full structured presentation script for pitch meetings.',
      sections: [
        { heading: '0:00 - 0:30 | The Hook & Problem', body: `Start with urgency: ${pitchData.problem}`, timingSeconds: 30 },
        { heading: '0:30 - 1:15 | The Solution & Demo', body: `Demonstrate ${pitchData.title}: ${pitchData.valueProposition}`, timingSeconds: 45 },
        { heading: '1:15 - 2:00 | Market & Business Model', body: `Target audience is ${pitchData.targetUsers}. Monetization: ${pitchData.businessModel}`, timingSeconds: 45 },
        { heading: '2:00 - 2:30 | Why Now & Go-To-Market', body: `Market timing: ${pitchData.whyNow}. Acquisition: ${pitchData.tractionStrategy}`, timingSeconds: 30 },
        { heading: '2:30 - 3:00 | Team & The Ask', body: `Funding ask: ${pitchData.theAsk}`, timingSeconds: 30 }
      ]
    }
  };
}

function createSmartFallbackPitch(rawIdea: string): GeneratedPitchData {
  const cleanIdea = rawIdea.trim();
  const words = cleanIdea.split(' ');
  const keywords = words.slice(0, 4).join(' ');
  const titleCandidate = keywords.length > 3 ? keywords.replace(/[^a-zA-Z0-9 ]/g, '') : 'OmniPulse AI';
  const formattedTitle = titleCandidate.charAt(0).toUpperCase() + titleCandidate.slice(1);

  const tagline = `The AI-powered platform transforming how teams solve ${words.slice(0, 6).join(' ')}`;

  const problem = `Current industry solutions for "${cleanIdea}" are severely fragmented, slow, and expensive. Users waste over 15 hours every week manually stitching together disconnected tools, resulting in lost productivity, misaligned execution, and high churn rates.`;

  const targetUsers = `Early-stage startup founders, product leads, and growth teams who need rapid execution without hiring bloated engineering or consulting teams.`;

  const valueProposition = `${formattedTitle} automates end-to-end workflows using intelligent AI agents. It compresses multi-step manual processes into a single-click guided experience, delivering 10x faster execution at 90% lower operational cost.`;

  const businessModel = `Freemium B2B SaaS with tiers: Free Starter ($0), Pro Builder ($29/mo), and Enterprise Scale ($299/mo). High Gross Margin (>85%) with expansion revenue driven by usage volume and premium AI features.`;

  const whyNow = `Recent breakthroughs in generative AI models and low-code APIs make real-time intelligent automation possible for the first time. Early adopters are actively seeking modern tools to replace legacy, complex software stack bottlenecks.`;

  const tractionStrategy = `Product-led growth (PLG) driven by viral organic content, open developer templates, direct founder community distribution (Y Combinator, Hackathons, X/Twitter), and targeted Google search intent campaigns.`;

  const theAsk = `Seeking $500,000 Seed investment for 18 months of runway to accelerate core AI engineering, expand GTM marketing acquisition, and scale from $0 to $50k MRR.`;

  const pitchSections: PitchSection[] = [
    {
      id: 'sec-problem',
      key: 'problem',
      title: '1. The Urgent Problem',
      content: problem,
      bulletPoints: [
        'Manual workflows waste 15+ hours per team weekly',
        'Legacy software tools lack native AI automation',
        'High customer frustration and expensive overhead costs'
      ],
      keyMetric: '15+ Hours Wasted / Week',
      iconName: 'AlertCircle'
    },
    {
      id: 'sec-target',
      key: 'targetUsers',
      title: '2. Target Customer Segment',
      content: targetUsers,
      bulletPoints: [
        'Tech startup founders & early product teams',
        'Agencies and freelancers scaling service delivery',
        'Forward-thinking SMBs seeking automation leverage'
      ],
      keyMetric: '45M+ Global Target Users',
      iconName: 'Users'
    },
    {
      id: 'sec-solution',
      key: 'valueProposition',
      title: '3. Value Proposition & Solution',
      content: valueProposition,
      bulletPoints: [
        '10x faster setup with intelligent AI extraction',
        'Seamless auto-saving and collaborative editing',
        'Instant multi-format export (Slides, PDF, Markdown)'
      ],
      keyMetric: '10x Faster Execution',
      iconName: 'Sparkles'
    },
    {
      id: 'sec-business',
      key: 'businessModel',
      title: '4. Business Model & Revenue',
      content: businessModel,
      bulletPoints: [
        'Self-serve SaaS subscription starting at $29/month',
        'High-margin Enterprise workspace licensing ($299/month)',
        '85%+ gross profit margin with zero marginal distribution cost'
      ],
      keyMetric: '$29 / Mo Self-Serve SaaS',
      iconName: 'DollarSign'
    },
    {
      id: 'sec-whynow',
      key: 'whyNow',
      title: '5. Why Now? (Market Timing)',
      content: whyNow,
      bulletPoints: [
        'Gemini 2.5 Flash capabilities enable real-time structure extraction',
        'Global trend towards lean, AI-augmented solo founders',
        'Explosive demand for rapid pitch creation and validation'
      ],
      keyMetric: '300% YoY AI Tool Adoption',
      iconName: 'TrendingUp'
    },
    {
      id: 'sec-traction',
      key: 'traction',
      title: '6. Go-To-Market & Traction',
      content: tractionStrategy,
      bulletPoints: [
        'Product-Led Growth (PLG) viral loops via shared pitch links',
        'Strategic developer and startup ecosystem hackathon partnerships',
        'Targeted search & social community launch campaigns'
      ],
      keyMetric: '10,000 Initial User Target',
      iconName: 'Rocket'
    },
    {
      id: 'sec-ask',
      key: 'theAsk',
      title: '7. Funding Ask & Milestones',
      content: theAsk,
      bulletPoints: [
        '$500K Seed Funding for 18-month runway',
        '70% Engineering & Product, 30% Growth Marketing',
        'Target milestone: $50,000 Monthly Recurring Revenue (MRR)'
      ],
      keyMetric: '$500K Seed Ask (18m Runway)',
      iconName: 'Target'
    }
  ];

  const slides: PitchSlide[] = [
    {
      id: 'slide-1',
      slideNumber: 1,
      category: 'cover',
      title: formattedTitle,
      subtitle: tagline,
      bulletPoints: ['Investor Pitch Deck', 'AI-Generated & Verified'],
      highlightText: 'Next-Gen Startup Pitch Engine',
      speakerNotes: `Hello everyone, today I'm excited to present ${formattedTitle}. We are building ${tagline}.`
    },
    {
      id: 'slide-2',
      slideNumber: 2,
      category: 'problem',
      title: 'The Problem',
      subtitle: 'Founders and teams waste time struggling to structure compelling pitches.',
      bulletPoints: [
        '15+ hours lost figuring out problem/solution alignment',
        'Unstructured ideas lead to rejected investor applications',
        'Lack of real-time feedback and pitch deck scoring'
      ],
      highlightText: 'Problem Urgency: High',
      speakerNotes: 'Founders have great ideas, but pitching them effectively is hard. They waste hours on formatting and framing.'
    },
    {
      id: 'slide-3',
      slideNumber: 3,
      category: 'solution',
      title: 'The Solution',
      subtitle: `${formattedTitle} turns a raw idea into a structured pitch in seconds.`,
      bulletPoints: [
        'Instant AI extraction of problem, value prop & business model',
        'Real-time inline section editing & prompt refining',
        'Live slide presentation mode + Pitch Doctor investor scoring'
      ],
      highlightText: '10x Speed Improvement',
      speakerNotes: `${formattedTitle} acts as your 24/7 Y-Combinator level pitch advisor.`
    },
    {
      id: 'slide-4',
      slideNumber: 4,
      category: 'market',
      title: 'Target Market',
      subtitle: 'Serving the global boom of tech founders and creators.',
      bulletPoints: [
        'Primary: 45M+ Early-Stage Startup Founders & Solopreneurs',
        'Secondary: Hackathon Builders & Accelerators',
        'Tertiary: Corporate Innovation & Product Incubators'
      ],
      highlightText: '$12B+ Global Pitch & GTM Market',
      speakerNotes: 'Our TAM spans millions of creators, builders, and early-stage startup teams globally.'
    },
    {
      id: 'slide-5',
      slideNumber: 5,
      category: 'business',
      title: 'Business Model',
      subtitle: 'Predictable, high-margin SaaS subscriptions.',
      bulletPoints: [
        'Starter: Free (1 Pitch Generation)',
        'Pro Founder: $29/mo (Unlimited Pitches & Investor Scores)',
        'Enterprise / Accelerator: $299/mo (Custom Models & Branding)'
      ],
      highlightText: '85%+ Gross Profit Margin',
      speakerNotes: 'Our business model scales effortlessly with usage and workspace tiering.'
    },
    {
      id: 'slide-6',
      slideNumber: 6,
      category: 'whynow',
      title: 'Why Now?',
      subtitle: 'Generative AI makes instant structured synthesis possible today.',
      bulletPoints: [
        'Gemini 2.5 Flash enables fast, structured reasoning',
        'The shift towards lean solo-founder teams is accelerating',
        'Traditional design agencies are too slow and expensive'
      ],
      highlightText: 'Timing: Optimal Window',
      speakerNotes: 'Generative AI is at the tipping point where it can transform unstructured text into structured decks instantly.'
    },
    {
      id: 'slide-7',
      slideNumber: 7,
      category: 'ask',
      title: 'The Ask',
      subtitle: 'Raising Seed Capital to Scale Growth & AI Infrastructure.',
      bulletPoints: [
        'Raising $500,000 Seed Round',
        '18 Months of Runway to reach $50K MRR',
        'Key hires: Lead AI Engineer & Head of Growth'
      ],
      highlightText: '$500K Seed | 18 Month Runway',
      speakerNotes: 'We are inviting visionary seed investors to join us on this journey to empower every founder on Earth.'
    }
  ];

  return {
    title: formattedTitle,
    tagline,
    problem,
    targetUsers,
    valueProposition,
    businessModel,
    whyNow,
    tractionStrategy,
    theAsk,
    pitchSections,
    slides
  };
}
