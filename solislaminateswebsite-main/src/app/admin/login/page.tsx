'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function AdminLoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                router.push('/admin/dashboard');
            } else {
                setError(data.message || 'Login failed');
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen w-full flex-col lg:flex-row">
            {/* Left Side - Branding */}
            <div
                className="relative flex w-full flex-col justify-between overflow-hidden bg-[#4A3B32] p-12 text-white lg:w-1/2 lg:p-20"
                style={{
                    background: `
            linear-gradient(90deg, 
              rgba(255,255,255,0.03) 0%, 
              transparent 1%, 
              transparent 100%
            ),
            linear-gradient(to right, #4A3C31, #2D241E)
          `,
                    backgroundSize: '4px 100%, 100% 100%'
                }}
            >
                {/* Subtle texture overlay */}
                <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.2) 2px, rgba(0,0,0,0.2) 4px)'
                }}></div>

                <div className="relative z-10">
                    <Image
                        src="/images/logo_white.webp"
                        alt="Solis Laminates"
                        width={120}
                        height={40}
                        className="h-auto w-32"
                    />
                </div>

                <div className="relative z-10 mt-20 lg:mt-0">
                    <h1 className="font-serif text-5xl leading-tight lg:text-7xl">
                        The <br />
                        Luxury <br />
                        Language <br />
                        <span className="italic">of Interiors</span>
                    </h1>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex w-full items-center justify-center bg-[#F9F9F9] p-8 lg:w-1/2">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <div className="mb-6 flex justify-center">
                            <Image
                                src="/images/logo.webp"
                                alt="Solis Laminates"
                                width={120}
                                height={40}
                                className="h-auto w-32"
                            />
                        </div>
                        <h2 className="text-3xl font-bold text-[#4A3B32]">
                            Log in to Dashboard
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Welcome back! Please enter your details.
                        </p>
                    </div>

                    {error && (
                        <div className="rounded bg-red-100 p-3 text-center text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-[#4A3B32] focus:outline-none focus:ring-1 focus:ring-[#4A3B32]"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative flex w-full justify-center rounded-md border border-transparent bg-[#4A3B32] px-4 py-2 text-sm font-medium text-white hover:bg-[#3E3129] focus:outline-none focus:ring-2 focus:ring-[#4A3B32] focus:ring-offset-2 disabled:opacity-75"
                        >
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
