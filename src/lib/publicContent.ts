type ProjectLike = {
  title?: string | null;
  description?: string | null;
  [key: string]: unknown;
};

type PlanLike = {
  name?: string | null;
  price?: string | null;
  features?: unknown;
  [key: string]: unknown;
};

const PROJECT_COPY: Record<string, { title?: string; description: string }> = {
  'Open Energy Solutions': {
    title: 'Open Energy Services',
    description:
      "Open Energy Services is Openlead's lead-facing renewable energy brand, helping UK customers explore solar and related energy services at openenergyservices.co.uk.",
  },
  'Open Energy Services': {
    description:
      "Open Energy Services is Openlead's lead-facing renewable energy brand, helping UK customers explore solar and related energy services at openenergyservices.co.uk.",
  },
  'Openlead CRM': {
    description:
      'Openlead CRM is a custom CRM built on Supabase and Next.js for a UK solar lead-generation business, bringing leads, follow-up and reporting into one place.',
  },
};

const PLACEHOLDER_DESCRIPTIONS = new Set(['test', 'Test']);

export function normalizeProject<T extends ProjectLike>(project: T): T {
  const title = (project.title || '').trim();
  const override = PROJECT_COPY[title];
  if (!override) return project;

  const currentDescription = (project.description || '').trim();
  const shouldReplaceDescription =
    !currentDescription || PLACEHOLDER_DESCRIPTIONS.has(currentDescription);

  return {
    ...project,
    title: override.title || project.title,
    description: shouldReplaceDescription ? override.description : project.description,
  };
}

export function normalizeProjects<T extends ProjectLike>(projects: T[] | null | undefined): T[] {
  return (projects || []).map((project) => normalizeProject(project));
}

function featureList(features: unknown): string[] {
  if (Array.isArray(features)) {
    return features.map((feature) => String(feature));
  }
  if (typeof features === 'string') {
    try {
      const parsed = JSON.parse(features);
      if (Array.isArray(parsed)) return parsed.map((feature) => String(feature));
    } catch {
      return features
        .split('\n')
        .map((feature) => feature.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function isLeftoverFeature(feature: string): boolean {
  const value = feature.trim().toLowerCase();
  return (
    value === 'everything in starter plus' ||
    value === 'everything in starter plus:' ||
    value.startsWith('hook plan features')
  );
}

export function isWelcomePlan(plan: PlanLike): boolean {
  const name = (plan.name || '').trim().toLowerCase();
  const price = String(plan.price || '');
  const numeric = price.match(/[\d.]+/);
  return name === 'welcome' || (numeric !== null && Number(numeric[0]) === 79);
}

export function normalizePlan<T extends PlanLike>(plan: T): T {
  return {
    ...plan,
    features: featureList(plan.features).filter((feature) => !isLeftoverFeature(feature)),
  };
}

export function normalizePlans<T extends PlanLike>(plans: T[] | null | undefined): T[] {
  return (plans || []).filter((plan) => !isWelcomePlan(plan)).map((plan) => normalizePlan(plan));
}

export function sanitizeMarketingCopy(value: string | null | undefined): string {
  if (!value) return '';
  return value
    .replace(/£79\s*\/\s*month/gi, '£299/month')
    .replace(/£79\s*\/\s*mo\b/gi, '£299/mo')
    .replace(/£79/g, '£299');
}

export function sanitizeBlogPost<T extends { title?: string | null; excerpt?: string | null; content?: string | null }>(
  post: T
): T {
  return {
    ...post,
    title: sanitizeMarketingCopy(post.title),
    excerpt: sanitizeMarketingCopy(post.excerpt),
    content: sanitizeMarketingCopy(post.content),
  };
}
