'use client';

import { useState } from 'react';
import { useLogin } from '@/hooks/use-auth';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

import { loginSchema } from '@/lib/validations';

export default function LoginPage() {
    const [email, setEmail] = useState('superadmin@admin.com');
    const [password, setPassword] = useState('123456');
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const login = useLogin();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Zod validation
        const result = loginSchema.safeParse({ email, password });
        if (!result.success) {
            const fieldErrors: Record<string, string> = {};
            result.error.issues.forEach((issue) => {
                if (issue.path[0]) fieldErrors[issue.path[0] as string] = issue.message;
            });
            setErrors(fieldErrors);
            return;
        }

        setErrors({});
        login.mutate({ email, password });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
            <Card className="w-full max-w-md shadow-lg border-slate-200">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold text-center">Event Management</CardTitle>
                    <CardDescription className="text-center">
                        Enter your credentials to access your client panel
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email" className={errors.email ? 'text-red-500' : ''}>
                                Email address
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="email@example.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}
                            />
                            {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password" className={errors.password ? 'text-red-500' : ''}>
                                Password
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={errors.password ? 'border-red-500 focus-visible:ring-red-500' : ''}
                            />
                            {errors.password && <p className="text-xs text-red-500 font-medium">{errors.password}</p>}
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={login.isPending}
                        >
                            {login.isPending ? 'Signing in...' : 'Sign in'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
