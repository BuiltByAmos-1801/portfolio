import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Workspace & Tool Stack',
  description: 'Explore the physical hardware, IDE extensions, applications, and cloud services used daily by Amos Anand, Founder of Built By Amos.',
  alternates: {
    canonical: '/uses/',
  },
};

export default function UsesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
