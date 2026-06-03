'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';

export default function RootPage() {
  const { currentUser, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (currentUser) {
      router.replace(currentUser.role === 'admin' ? '/dashboard/admin/pending' : '/dashboard/calendar');
    } else {
      router.replace('/login');
    }
  }, [currentUser, isLoading, router]);

  return null;
}
