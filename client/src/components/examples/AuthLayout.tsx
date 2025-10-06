import AuthLayout from '../AuthLayout';
import { Card } from '@/components/ui/card';

export default function AuthLayoutExample() {
  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to continue">
      <Card className="p-6">
        <p className="text-center text-muted-foreground">Auth form goes here</p>
      </Card>
    </AuthLayout>
  );
}
