'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { CoordinatorsModal } from '@/components/sections/CoordinatorsModal';

export default function OrganizersClient() {
  const router = useRouter();

  return (
    <CoordinatorsModal
      isOpen={true}
      isStandalonePage={true}
      onClose={() => router.push('/')}
    />
  );
}
