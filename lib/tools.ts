// Maps <ToolLink app tool> from posts to oriz.in tool pages. Links are absolute so they also work on the
// workers.dev preview. Documents paths are checked against oriz-documents/app; the other apps are still
// being built, so their paths follow the /<app>/<tool>/ pattern and must be re-checked when they ship.

export interface ToolTarget {
  readonly href: string;
  readonly appTitle: string;
}

const APP_TITLES: Record<string, string> = {
  documents: 'Document tools',
  images: 'Image tools',
  money: 'Money calculators',
  'dev-tools': 'Developer tools',
  text: 'Text tools',
};

// Known exceptions to the /<app>/<tool>/ pattern.
const EXPLICIT: Record<string, string> = {
  'documents:merge-pdf': '/pdf/merge/',
  'documents:compress-pdf': '/pdf/compress/',
  'documents:split-pdf': '/pdf/split/',
  'documents:images-to-pdf': '/pdf/images-to-pdf/',
};

export function resolveTool(app: string, tool: string): ToolTarget {
  if (!/^[a-z0-9-]+$/.test(app) || !/^[a-z0-9-]+$/.test(tool)) {
    throw new Error(`ToolLink: invalid app or tool "${app}" / "${tool}"`);
  }
  const path = EXPLICIT[`${app}:${tool}`] ?? `/${app}/${tool}/`;
  return { href: `https://oriz.in${path}`, appTitle: APP_TITLES[app] ?? 'Oriz tools' };
}
