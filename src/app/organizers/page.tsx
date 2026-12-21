import type { Metadata } from 'next';
import OrganizersClient from './OrganizersClient';

export const metadata: Metadata = {
  title: 'Organizers | Chakravyuh 2.0',
  description:
    'Meet the organizing collective behind Chakravyuh 2.0, the 36-Hour National Level Hackathon at GITA Autonomous College, Bhubaneswar.',
};

export default function OrganizersPage() {
  return <OrganizersClient />;
}
