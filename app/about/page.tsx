import PageHeader from '@/components/PageHeader';
import AboutSection from '@/components/AboutSection';
import { ASSOCIATION } from '@/lib/data';

export const metadata = { title: 'About CGTTA' };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Who we are"
        italicWord="we"
        description={ASSOCIATION.description}
      />
      <AboutSection />
    </>
  );
}
