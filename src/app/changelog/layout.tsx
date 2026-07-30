import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Changelog & Milestones',
  description: 'Chronological timeline detailing updates, SaaS project launches, freelance milestones, and agency developments from the desk of Amos Anand.',
  alternates: {
    canonical: '/changelog/',
  },
};

export default function ChangelogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
