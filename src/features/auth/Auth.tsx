import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '../../shared/ui/Shared';
import { useAuth } from '../../shared/services/authContext';
import { Chrome, Mail, ArrowRight, CheckCircle, AlertCircle, User as UserIcon } from 'lucide-react';

interface AuthPageProps {
    initialMode?: 'login' | 'signup';
}

export const AuthPage: React.FC<AuthPageProps> = ({ initialMode = 'login' }) => {
    const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
    // Role selection is for SignUp flow to creating profile metadata? 
    // Current backend trigger just creates a default profile.
    // We can't easily pass role to signUp unless we use metadata.
    // For now, valid Supabase flow is standard signUp.
    // We will keep role state but it might not be used in initial signUp unless we update profile after.
    const [role, setRole] = useState<'user' | 'creator'>('user');
    const [authMethod, setAuthMethod] = useState<'password' | 'magic'>('password');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [generalError, setGeneralError] = useState('');
    const [isMagicLinkSent, setIsMagicLinkSent] = useState(false);

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { loginWithGoogle, loginWithPassword, signUpWithPassword, loginWithEmail, isAuthenticated } = useAuth();

    useEffect(() => {
        if (isAuthenticated) navigate('/home');
        const roleParam = searchParams.get('role');
        if (roleParam === 'creator') setRole('creator');
    }, [isAuthenticated, searchParams, navigate]);

    const validateEmail = (e: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!e) return "Email is required";
        if (!regex.test(e)) return "Please enter a valid email address";
        return "";
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setEmail(val);
        if (val) setEmailError(validateEmail(val));
        else setEmailError('');
    };

    const [isGoogleLoading, setIsGoogleLoading] = useState(false);

    const handleGoogleAuth = async () => {
        if (isGoogleLoading) return; // Prevent spam clicks
        setGeneralError('');
        setIsGoogleLoading(true);
        try {
            const { error } = await loginWithGoogle();
            if (error) {
                // Security: Generic error message
                setGeneralError("Authentication failed. Please try again.");
                setIsGoogleLoading(false);
            }
            // If success, Supabase will redirect, so we keep loading state true
        } catch (err: any) {
            setGeneralError("Authentication failed. Please try again.");
            console.error(err);
            setIsGoogleLoading(false);
        }
    };

    const handleMagicLink = async () => {
        const err = validateEmail(email);
        if (err) {
            setEmailError(err);
            return;
        }
        try {
            await loginWithEmail(email);
            setIsMagicLinkSent(true);
        } catch (error: any) {
            setGeneralError(error.message || "Failed to send magic link");
        }
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleStandardAuth = async () => {
        setGeneralError('');
        const eErr = validateEmail(email);
        if (eErr) {
            setEmailError(eErr);
            return;
        }
        if (!password) {
            setPasswordError("Password is required");
            return;
        }

        setIsSubmitting(true);
        try {
            if (mode === 'signup') {
                const { error } = await signUpWithPassword(email, password, role);
                if (error) {
                    setGeneralError(error.message);
                } else {
                    // Check email confirmation? Supabase might require it.
                    // Assuming auto-confirm off or user checks email.
                    setGeneralError("Account created! Please check your email to confirm.");
                }
            } else {
                const { error } = await loginWithPassword(email, password);
                if (error) {
                    setGeneralError(error.message); // e.g. Invalid login credentials
                } else {
                    navigate(role === 'creator' ? '/creator/studio' : '/explore');
                }
            }
        } catch (err: any) {
            setGeneralError("An unexpected error occurred.");
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleForgotPassword = async () => {
        // TODO: Implement password reset via Supabase
        alert("Reset link sent to " + (email || "your email"));
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-[#0B0F12]">
            <div className="bg-white dark:bg-[#1F2937] w-full max-w-md rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">

                <div className="text-center mb-8">
                    <Link to="/" className="text-3xl font-bold tracking-tight inline-flex items-center gap-0.5 mb-2">
                        <span className="text-neutral-dark dark:text-white">Prompt</span><span className="text-primary-blue">Please</span>
                    </Link>
                    <h2 className="text-xl font-bold dark:text-white">
                        {mode === 'login' ? 'Welcome Back' : 'Create an Account'}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        {mode === 'login' ? 'Enter your details to sign in.' : 'Join the community today.'}
                    </p>
                </div>

                <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg mb-8">
                    <button
                        onClick={() => { setMode('login'); setIsMagicLinkSent(false); setAuthMethod('password'); setGeneralError(''); }}
                        className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${mode === 'login' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary-blue' : 'text-gray-500'}`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => { setMode('signup'); setIsMagicLinkSent(false); setAuthMethod('password'); setGeneralError(''); }}
                        className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${mode === 'signup' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary-blue' : 'text-gray-500'}`}
                    >
                        Sign Up
                    </button>
                </div>

                {mode === 'signup' && (
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div
                            onClick={() => setRole('user')}
                            className={`border-2 rounded-xl p-4 cursor-pointer transition-all text-center ${role === 'user' ? 'border-primary-blue bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}
                        >
                            <div className="font-bold text-sm dark:text-white">User</div>
                            <div className="text-xs text-gray-500">I want to find prompts</div>
                        </div>
                        <div
                            onClick={() => setRole('creator')}
                            className={`border-2 rounded-xl p-4 cursor-pointer transition-all text-center ${role === 'creator' ? 'border-primary-yellow bg-orange-50 dark:bg-orange-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}
                        >
                            <div className="font-bold text-sm dark:text-white">Creator</div>
                            <div className="text-xs text-gray-500">I want to earn money</div>
                        </div>
                    </div>
                )}

                <div className="space-y-4">
                    <Button
                        size="lg"
                        onClick={handleGoogleAuth}
                        disabled={isGoogleLoading}
                        className="w-full bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 shadow-sm"
                    >
                        <Chrome className="w-5 h-5 mr-2 text-gray-700 dark:text-white" />
                        {isGoogleLoading ? "Redirecting to Google..." : "Continue with Google"}
                    </Button>

                    {/* Email/Password & Magic Link Disabled for now
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200 dark:border-gray-700"></div></div>
                        <div className="relative flex justify-center text-sm"><span className="px-2 bg-white dark:bg-[#1F2937] text-gray-500">Or continue with email</span></div>
                    </div>

                    {isMagicLinkSent ? (
                        <div className="text-center py-6 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-100 dark:border-green-800">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Mail className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-lg dark:text-white mb-2">Check your inbox</h3>
                            <p className="text-sm text-gray-500 mb-4 px-4">We sent a magic login link to <strong>{email}</strong>.</p>
                            <button onClick={() => setIsMagicLinkSent(false)} className="text-sm text-primary-blue hover:underline">Try another email</button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    value={email}
                                    onChange={handleEmailChange}
                                    className={`w-full p-3 rounded-lg border bg-gray-50 dark:bg-gray-900 outline-none focus:ring-2 dark:text-white transition-all ${emailError ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-blue'}`}
                                />
                                {emailError && <p className="text-red-500 text-xs mt-1 ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {emailError}</p>}
                            </div>

                            {authMethod === 'password' ? (
                                <>
                                    <div>
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            value={password}
                                            onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
                                            className={`w-full p-3 rounded-lg border bg-gray-50 dark:bg-gray-900 outline-none focus:ring-2 dark:text-white transition-all ${passwordError ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 dark:border-gray-700 focus:ring-primary-blue'}`}
                                        />
                                        {passwordError && <p className="text-red-500 text-xs mt-1 ml-1">{passwordError}</p>}
                                        <div className="flex justify-between items-center mt-2">
                                            {/* <button onClick={handleForgotPassword} className="text-xs text-gray-500 hover:text-primary-blue">Forgot Password?</button> * /}
                                        </div>
                                    </div>

                                    {generalError && (
                                        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm flex items-center">
                                            <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                                            {generalError}
                                        </div>
                                    )}

                                    <Button size="lg" onClick={handleStandardAuth} className="w-full" disabled={isSubmitting}>
                                        <Mail className="w-4 h-4 mr-2" />
                                        {isSubmitting ? 'Processing...' : (mode === 'login' ? 'Log In' : 'Create Account')}
                                    </Button>

                                    {mode === 'login' && (
                                        <div className="text-center pt-2">
                                            <button onClick={() => setAuthMethod('magic')} className="text-sm text-primary-blue hover:underline">
                                                Log in without a password
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div>
                                    <Button size="lg" variant="accent" onClick={handleMagicLink} className="w-full">
                                        Send Magic Link <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                    <div className="text-center pt-4">
                                        <button onClick={() => setAuthMethod('password')} className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                                            Use password instead
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                    */}
                </div>

                {/* Guest Auth Removed for Supabase Production Readiness
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <Button size="lg" variant="ghost" onClick={handleGuestAuth} className="w-full text-gray-600 dark:text-gray-400">
                    <UserIcon className="w-4 h-4 mr-2" /> Continue as Guest
                </Button>
            </div>
            */}

                <p className="text-xs text-center text-gray-500 mt-6">
                    By continuing, you agree to our <Link to="/terms" className="underline hover:text-gray-800">Terms of Service</Link> and <Link to="/privacy" className="underline hover:text-gray-800">Privacy Policy</Link>.
                </p>
            </div>
        </div>
    );
};