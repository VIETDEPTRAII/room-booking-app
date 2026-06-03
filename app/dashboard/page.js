'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (currentUser) {
      router.replace(currentUser.role === 'admin' ? '/dashboard/admin/pending' : '/dashboard/calendar');
    }
  }, [currentUser, router]);

  return null;
}
