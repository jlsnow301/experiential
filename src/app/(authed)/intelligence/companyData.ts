type SWOT = {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
};

export type Company = {
  name: string;
  symbol: string;
  summary: string;
  industry: string;
  businessInsights: string[];
  keyPeople: string[];
  swot: SWOT;
  keyRisks: string[];
  financialInsights: string[];
  brandColors: string[];
};

type TabSectionMetaDataItem = {
  name: string;
  description: string;
  tabKey: string;
};

// =================================
// Metadata for Company Tab Sections
// =================================
export const tabSectionMetadata: TabSectionMetaDataItem[] = [
  {
    name: "Business Insights",
    tabKey: "businessInsights",
    description:
      "An overview of strategic initiatives, market positions, and operational highlights that define the company's current trajectory and competitive standing.",
  },
  {
    name: "Key People",
    tabKey: "keyPeople",
    description:
      "An overview of the key executives and leadership team driving the company's strategy and operations. This section highlights influential figures such as the CEO, CFO, and other top executives responsible for decision-making and growth.",
  },
  {
    name: "SWOT",
    tabKey: "swot",
    description:
      "A strategic analysis of the company's Strengths, Weaknesses, Opportunities, and Threats. This section evaluates internal capabilities and external challenges that impact business performance and competitive positioning.",
  },
  {
    name: "Key Risks",
    tabKey: "keyRisks",
    description:
      "A breakdown of the most significant risks the company faces, including regulatory, financial, operational, and market-related risks. Understanding these risks helps assess the company's resilience and potential vulnerabilities.",
  },
  {
    name: "Financial Insights",
    tabKey: "financialInsights",
    description:
      "An analysis of the company's financial performance, including revenue trends, profitability, cash flow, and investment strategies. This section provides key takeaways from financial reports and market trends.",
  },
];

// ============
// Company Data
// ============
export const companyData: Company[] = [
  {
    name: "Microsoft Corporation",
    symbol: "MSFT",
    summary:
      "A leading technology company known for its software products like Windows and Office, as well as hardware products such as the Surface lineup.",
    industry: "Information Technology",
    businessInsights: [
      "Leading provider of cloud services through Azure, contributing significantly to revenue growth.",
      "Continuous investment in artificial intelligence to enhance product offerings and maintain competitiveness.",
      "Expansion into gaming with Xbox and acquisitions like ZeniMax Media to strengthen entertainment portfolio.",
      "Strong enterprise software solutions, including Office 365 and Dynamics 365, driving business productivity.",
    ],
    keyPeople: ["Satya Nadella (CEO)", "Amy Hood (CFO)"],
    swot: {
      strengths: [
        "Dominant position in software markets with products like Windows and Office.",
        "Strong cloud computing presence through Azure.",
      ],
      weaknesses: [
        "Dependence on PC market fluctuations.",
        "Challenges in mobile market penetration.",
      ],
      opportunities: [
        "Expansion in cloud services and artificial intelligence.",
        "Growth in gaming industry with Xbox and acquisitions.",
      ],
      threats: [
        "Intense competition from other tech giants.",
        "Regulatory scrutiny in various markets.",
      ],
    },
    keyRisks: [
      "Regulatory challenges in global markets.",
      "Rapid technological changes requiring continuous innovation.",
    ],
    financialInsights: [
      "Consistent revenue growth driven by cloud services.",
      "Strong profitability with significant cash reserves.",
    ],
    brandColors: ["#F25022", "#7FBA00", "#00A4EF", "#FFB900"], // Red, Green, Blue, Yellow
  },
  {
    name: "Amazon.com, Inc.",
    symbol: "AMZN",
    summary:
      "A global e-commerce giant offering a vast array of products and services, including cloud computing through Amazon Web Services (AWS).",
    industry: "Consumer Discretionary",
    keyPeople: ["Andy Jassy (CEO)", "Brian Olsavsky (CFO)"],
    businessInsights: [
      "Dominant position in e-commerce with a vast logistics network ensuring rapid delivery services.",
      "Amazon Web Services (AWS) leads the cloud computing market, significantly contributing to profitability.",
      "Expansion into healthcare through acquisitions and initiatives like Amazon Pharmacy.",
      "Investment in artificial intelligence and automation to optimize operations and customer experience.",
    ],
    swot: {
      strengths: [
        "Leading e-commerce platform with vast product selection.",
        "Robust cloud computing division through AWS.",
      ],
      weaknesses: [
        "Thin profit margins in retail operations.",
        "Labor-related challenges and controversies.",
      ],
      opportunities: [
        "Expansion into international markets.",
        "Growth in subscription services and devices.",
      ],
      threats: [
        "Intensifying competition in e-commerce and cloud services.",
        "Regulatory scrutiny over business practices.",
      ],
    },
    keyRisks: [
      "Regulatory challenges related to antitrust concerns.",
      "Supply chain disruptions affecting operations.",
    ],
    financialInsights: [
      "Significant revenue growth, particularly in AWS.",
      "Reinvestment strategy leading to variable profitability.",
    ],
    brandColors: ["#FF9900", "#146EB4"], // Orange, Blue
  },
  {
    name: "Apple Inc.",
    symbol: "AAPL",
    summary:
      "Renowned for its innovative consumer electronics, including the iPhone, iPad, and Mac computers, as well as services like the App Store and Apple Music.",
    industry: "Information Technology",
    businessInsights: [
      "Robust ecosystem of products and services, fostering strong customer loyalty and recurring revenue.",
      "Expansion into services like Apple Music, Apple TV+, and iCloud to diversify income streams.",
      "Commitment to privacy and security as key differentiators in the technology market.",
      "Investment in custom silicon, such as the M1 chip, enhancing performance and control over hardware.",
    ],
    keyPeople: ["Tim Cook (CEO)", "Luca Maestri (CFO)"],
    swot: {
      strengths: [
        "Strong brand loyalty with a diverse product ecosystem.",
        "High-profit margins on premium products.",
      ],
      weaknesses: [
        "High dependence on iPhone sales.",
        "Premium pricing limits market share in emerging markets.",
      ],
      opportunities: [
        "Expansion into services like streaming and financial products.",
        "Growth in wearable technology and health services.",
      ],
      threats: [
        "Intense competition in technology and consumer electronics.",
        "Supply chain vulnerabilities and geopolitical tensions.",
      ],
    },
    keyRisks: [
      "Supply chain disruptions affecting product availability.",
      "Regulatory challenges in various markets.",
    ],
    financialInsights: [
      "Robust revenue growth with significant cash reserves.",
      "Diversification into services contributing to profitability.",
    ],
    brandColors: ["#A2AAAD", "#000000"], // Silver, Black
  },
  {
    name: "Meta Platforms, Inc.",
    symbol: "META",
    summary:
      "Formerly Facebook, Meta operates social media platforms like Facebook, Instagram, and WhatsApp, focusing on connecting people worldwide.",
    industry: "Communication Services",
    businessInsights: [
      "Dominance in online search and advertising through Google, generating substantial revenue.",
      "Diverse portfolio including ventures in autonomous vehicles (Waymo) and life sciences (Verily).",
      "Expansion of cloud services with Google Cloud, aiming to increase market share in enterprise solutions.",
      "Commitment to innovation with significant investments in artificial intelligence and machine learning.",
    ],
    keyPeople: ["Mark Zuckerberg (CEO)", "David Wehner (CFO)"],
    swot: {
      strengths: [
        "Dominant position in social media with platforms like Facebook and Instagram.",
        "Strong advertising revenue model.",
      ],
      weaknesses: [
        "Dependence on advertising for the majority of revenue.",
        "Privacy concerns affecting user trust.",
      ],
      opportunities: [
        "Expansion into virtual reality and the metaverse.",
        "Growth in e-commerce integrations within platforms.",
      ],
      threats: [
        "Regulatory scrutiny over data privacy and antitrust issues.",
        "Competition from emerging social media platforms.",
      ],
    },
    keyRisks: [
      "Regulatory challenges related to data privacy.",
      "Public perception issues affecting user engagement.",
    ],
    financialInsights: [
      "Strong revenue growth driven by advertising.",
      "Investments in new technologies impacting short-term profitability.",
    ],
    brandColors: ["#4267B2"], // Blue
  },
  {
    name: "Alphabet Inc.",
    symbol: "GOOGL",
    summary:
      "The parent company of Google, specializing in internet-related services and products, including search, advertising, and various technology ventures.",
    industry: "Communication Services",
    businessInsights: [
      "Dominance in online search and advertising through Google, generating substantial revenue.",
      "Diverse portfolio including ventures in autonomous vehicles (Waymo) and life sciences (Verily).",
      "Expansion of cloud services with Google Cloud, aiming to increase market share in enterprise solutions.",
      "Commitment to innovation with significant investments in artificial intelligence and machine learning.",
    ],
    keyPeople: ["Sundar Pichai (CEO)", "Ruth Porat (CFO)"],
    swot: {
      strengths: [
        "Dominant position in search with Google.",
        "Diverse portfolio including YouTube and Android.",
      ],
      weaknesses: [
        "Dependence on advertising revenue.",
        "Challenges in social media market penetration.",
      ],
      opportunities: [
        "Expansion in cloud computing with Google Cloud.",
        "Growth in hardware products and artificial intelligence.",
      ],
      threats: [
        "Regulatory scrutiny over data privacy and antitrust issues.",
        "Competition from other tech giants in various sectors.",
      ],
    },
    keyRisks: [
      "Regulatory challenges in multiple jurisdictions.",
      "Dependence on advertising revenue amid changing market dynamics.",
    ],
    financialInsights: [
      "Consistent revenue growth with strong profitability.",
      "Significant investments in research and development.",
    ],
    brandColors: ["#4285F4", "#EA4335", "#FBBC05", "#34A853"], // Blue, Red, Yellow, Green
  },
  {
    name: "Netflix, Inc.",
    symbol: "NFLX",
    summary:
      "A streaming service offering a vast library of movies, TV shows, and original content to subscribers globally.",
    industry: "Communication Services",
    businessInsights: [
      "Pioneering streaming service with a vast library of original content attracting a global audience.",
      "Data-driven approach to content creation and recommendation algorithms enhancing user engagement.",
      "Expansion into gaming to diversify offerings and increase subscriber retention.",
      "Strategic partnerships and licensing agreements to broaden content availability.",
    ],
    keyPeople: ["Ted Sarandos (Co-CEO)", "Greg Peters (Co-CEO)"],
    swot: {
      strengths: [
        "Leading position in streaming entertainment.",
        "Strong brand recognition with a global subscriber base.",
      ],
      weaknesses: [
        "High content production costs.",
        "Dependence on subscription revenue.",
      ],
      opportunities: [
        "Expansion into new international markets.",
        "Development of original content to attract subscribers.",
      ],
      threats: [
        "Intensifying competition from other streaming services.",
        "Content licensing challenges and costs.",
      ],
    },
    keyRisks: [
      "Content production delays affecting release schedules.",
      "Subscriber growth challenges in saturated markets.",
    ],
    financialInsights: [
      "Revenue growth driven by subscriber additions.",
      "Significant investment in original content impacting cash flow.",
    ],
    brandColors: ["#E50914", "#221F1F"], // Red, Black
  },
];
