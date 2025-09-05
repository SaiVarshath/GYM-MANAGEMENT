'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dumbbell } from 'lucide-react';

type User = {
  username: string;
  role: 'customer' | 'admin' | 'developer';
};

const AuthWrapper = ({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles: string[];
}) => {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    try {
      const userString = localStorage.getItem('user');
      if (!userString) {
        router.replace('/login');
        return;
      }
      const user: User = JSON.parse(userString);
      if (allowedRoles.includes(user.role)) {
        setIsAuthorized(true);
      } else {
        router.replace('/login');
      }
    } catch (error) {
      localStorage.removeItem('user');
      router.replace('/login');
    }
  }, [router, allowedRoles]);

  if (!isAuthorized) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Dumbbell className="h-12 w-12 animate-spin text-primary" />
          <p className="text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default AuthWrapper;
