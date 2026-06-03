'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../../context/AuthContext';
import PendingRequestsList from '../../../../components/admin/PendingRequestsList';

export default function AdminPendingPage() {
  const { currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (currentUser && currentUser.role !== 'admin') {
      router.replace('/dashboard/calendar');
    }
  }, [currentUser, router]);

  if (!currentUser || currentUser.role !== 'admin') return null;
  return <PendingRequestsList />;
}
