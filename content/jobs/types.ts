export type Recommendation = {
  /** The class of model, e.g. "Sonnet-class". */
  model: string;
  /** The current models in that class, by name and number. */
  models: string[];
  bestWhen: string;
  avoidWhen: string;
  costVibe: string;
};

export type Job = {
  slug: string;
  title: string;
  oneLiner: string;
  recommendations: Recommendation[];
  why: string[];
  relatedSlugs: string[];
  lastUpdated: string;
};
