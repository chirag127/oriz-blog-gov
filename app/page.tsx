import { HubView } from '@/components/listing/Views';
import { pageMetadata } from '@/lib/meta';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({ title: SITE.name, description: SITE.tagline, path: '/' });

export default function Home() {
  return <HubView page={1} />;
}
