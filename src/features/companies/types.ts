export type Company = {
  symbol: string;
  title: string;
} & Partial<{
  businessImperative: string;
  keyRisksIssues: string;
  financialInsights: string;
  keyPeople: string;
  swotAnalysis: string;
}>;
