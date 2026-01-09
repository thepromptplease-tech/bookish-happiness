import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout, MousePointer2, DollarSign, Calendar, Instagram, Layers, TrendingUp, ChevronDown, CheckCircle, Globe, Heart, Award, Star, Quote } from 'lucide-react';
import { Button } from '../../shared/ui/Shared';

export const BecomeCreator: React.FC = () => {
    const navigate = useNavigate();
    const [calculatorCopies, setCalculatorCopies] = useState(500);
    const [lang, setLang] = useState<'en' | 'hi' | 'bn' | 'ta' | 'te' | 'mr'>('en');

    const content = {
        en: {
            heroTitle: <>Stop Posting for Free.<br /> Start Printing Cash! 💸</>,
            heroSub: "Why do all the hard work for just 'likes'? Put your prompts here, let people copy them, and get paid commission every single time. Smart work, not just hard work.",
            cta: "Let's Make Money!",
            earningsTitle: "Check Your Potential Earnings",
            earningsSub: "Move the slider to see how much you could earn if your prompt goes viral.",
            earningsDisclaimer: "These are avg numbers, actual earnings can go up or down depending on ads.",
            missionTag: "Our Mission",
            missionTitle: "Why We Built This?",
            missionBody1: "Look, AI is the future. But figuring out the right prompts is hard work. If you've mastered it, you deserve to get paid for it.",
            missionBody2: "We created a platform where you don't just get 'clout', you get cash. Simple as that."
        },
        hi: { // Hinglish
            heroTitle: <>Free mein kyu post karna?<br /> Note chaapo boss! 💸</>,
            heroSub: "Sirf 'likes' ke liye itni mehnat kyu? Yaha prompts daalo, log copy karenge, aur har copy pe commission milega. Hard work nahi, Smart work karo.",
            cta: "Chalo Paisa Kamayein!",
            earningsTitle: "Dekho Kitna Kama Sakte Ho",
            earningsSub: "Slider ghuma ke dekho agar prompt viral ho gaya toh kitna milega.",
            earningsDisclaimer: "Ye average numbers hain, asli kamai ads ke hisaab se kam ya zyada ho sakti hai.",
            missionTag: "Hamara Mission",
            missionTitle: "Ye Kyu Banaya?",
            missionBody1: "Dekho, AI hi future hai. Par sahi prompt dhundna sar dard hai. Agar tumne wo seekh liya hai, toh paise bhi milne chahiye na?",
            missionBody2: "Humne ye platform banaya taaki tumhe sirf 'waah waah' nahi, rokda mile. Seedhi baat."
        },
        bn: { // Benglish
            heroTitle: <>Free-te kyu post korchen?<br /> Taka chhapann dada! 💸</>,
            heroSub: "Sudhu 'likes'-er jonno eto khatni keno? Ekhane prompt din, loke copy korbe, ar apni commission paben. Hard work na, ektu Smart work korun.",
            cta: "Chulun Taka Kamai!",
            earningsTitle: "Dekhun Koto Kamate Paren",
            earningsSub: "Slider ghuriye dekhun jodi prompt viral hoy tobe koto paben.",
            earningsDisclaimer: "Eishob average number, asol income ads onujayi kom-beshi hote pare.",
            missionTag: "Amader Mission",
            missionTitle: "Keno Eta Banalam?",
            missionBody1: "Dekhun, AI-i bhobishwot. Kintu thik prompt khuje paoa kothin kaj. Apni jodi setay ostad hon, tobe taka paoa apnar haq.",
            missionBody2: "Amra emon platform ber korechi jekhane sudhu 'naam' noy, takao paben. Soja hiseb."
        },
        ta: { // Tanglish
            heroTitle: <>Summa yen post panreenga?<br /> Cash pannunga bro! 💸</>,
            heroSub: "Verum 'likes' kaga yen ivlo kastapadreenga? Prompts inga podunga, copy panna commission confirm. Hard work venam, Smart work pannunga.",
            cta: "Kaasu Parkalam Vanga!",
            earningsTitle: "Evlo Earn Pannalam nu Parunga",
            earningsSub: "Slider ah nagathi parunga, unga prompt viral aana evlo kedaikum nu theriyum.",
            earningsDisclaimer: "Idhu average dhaan, ads poruthu earnings maaralam.",
            missionTag: "Namma Mission",
            missionTitle: "Idhu Yedhuku?",
            missionBody1: "AI dhaan future, aana correct prompt kandupudikuradhu romba kashtam. Neenga adhu master panniteenga na, kandippa earn pannanum.",
            missionBody2: "Verum 'perumai' kaga illa, 'panam' kaga oru platform create pannirukom. Avlo dhaan.",
        },
        te: { // Tenglish
            heroTitle: <>Free ga enduku post cheyadam?<br /> Dabbu sampadinchandi! 💸</>,
            heroSub: "Utthi 'likes' kosam enduku antha kastam? Ikkada prompts pettandi, copy chesinappudalla commission pondandi. Hard work kaadu, Smart work cheyandi.",
            cta: "Padandi Dabbu Sampadiddam!",
            earningsTitle: "Meru Entha Sampadinchacho Chudandi",
            earningsSub: "Slider ni jaripi chudandi, mee prompt viral ayite entha vastundo.",
            earningsDisclaimer: "Idi average matrame, ads batti earnings marachu.",
            missionTag: "Ma Mission",
            missionTitle: "Enduku Idi Techam?",
            missionBody1: "AI ye future. Kani saraina prompt rayadam kastam. Meru adi nerchukunte, daniki tagga value undali kada?",
            missionBody2: "Meeku kevalam 'name' matrame kadu, 'money' kuda vachela chesam. Simple.",
        },
        mr: { // Maranglish (Marathi + English)
            heroTitle: <>Fokat madhe ka post karta?<br /> Note Chhapa Bhau! 💸</>,
            heroSub: "Fakta 'likes' sathi evdhi mehnat kashala? Ithe prompts taka, lok copy kartil, aani pratyek copy var commission milva. Hard work nako, Smart work kara.",
            cta: "Chala Paise Kamaau!",
            earningsTitle: "Tumchi Kamai Tapsa",
            earningsSub: "Slider halva aani paha jar prompt viral zala tar kiti milnar.",
            earningsDisclaimer: "He average ahet, khari kamai ads nusar kami jast hou shakte.",
            missionTag: "Aamcha Mission",
            missionTitle: "He Ka Banavla?",
            missionBody1: "Bagha, AI ch future aahe. Pan perfect prompt shodhana kathin aahe. Jar tumhi te jamle, tar tyache paise milalech pahije.",
            missionBody2: "Aamhi as platform aanlay jithe fakta 'hava' nahi, 'rokda' milel. Saral aahe."
        }
    };

    const t = content[lang];

    return (
        <div
            className="min-h-screen bg-cover bg-center bg-fixed text-white"
            style={{ backgroundImage: `url('https://img.freepik.com/free-vector/colorful-modern-gradient-background-vector-orange-green_53876-128316.jpg')` }}
        >
            <div className="bg-black/50 min-h-screen backdrop-blur-[2px]">

                {/* Hero */}
                <div className="py-24 text-center px-4 max-w-5xl mx-auto relative">
                    {/* Language Toggle */}
                    <div className="absolute top-4 right-4 md:top-10 md:right-10 flex flex-wrap justify-end gap-2 z-20 max-w-[90vw]">
                        <div className="bg-black/40 backdrop-blur-md rounded-full p-1 border border-white/10 flex flex-wrap justify-center gap-1">
                            {(['en', 'hi', 'bn', 'ta', 'te', 'mr'] as const).map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l)}
                                    className={`px-3 py-1 md:px-4 md:py-2 rounded-full text-[10px] md:text-xs font-bold transition-all ${lang === l ? 'bg-orange-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                                >
                                    {l === 'en' && 'English'}
                                    {l === 'hi' && 'Hindi'}
                                    {l === 'bn' && 'Bengali'}
                                    {l === 'ta' && 'Tamil'}
                                    {l === 'te' && 'Telugu'}
                                    {l === 'mr' && 'Marathi'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 font-heading drop-shadow-lg">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed mb-8 drop-shadow-md font-medium">
                        {t.heroSub}
                    </p>
                    <Button size="lg" onClick={() => navigate('/auth/signup?role=creator')} variant="accent" className="h-14 px-10 text-lg rounded-full shadow-lg shadow-orange-500/40 font-bold hover:scale-105 transition-transform border-0 ring-2 ring-white/20">
                        {t.cta}
                    </Button>
                </div>

                <div className="max-w-7xl mx-auto px-4 pb-20 space-y-24">

                    {/* 1. Earnings Estimator (Moved Up) */}
                    <section className="max-w-4xl mx-auto">
                        <div className="bg-black/60 p-8 md:p-12 rounded-3xl border border-white/20 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-500/30 rounded-full blur-3xl pointer-events-none"></div>
                            <div className="relative z-10">
                                <h3 className="font-bold mb-2 text-center text-xl uppercase tracking-widest text-orange-400">
                                    {t.earningsTitle}
                                </h3>
                                <p className="text-center text-gray-300 mb-8 max-w-md mx-auto">
                                    {t.earningsSub}
                                </p>

                                <div className="mb-10 max-w-2xl mx-auto">
                                    <label className="block text-sm font-bold uppercase tracking-wider mb-4 text-gray-400 text-center">Daily Copies on your Prompts</label>
                                    <div className="flex items-center gap-6">
                                        <span className="text-sm text-gray-400 font-bold min-w-[3rem] text-right">100</span>
                                        <input
                                            type="range"
                                            min="100"
                                            max="10000"
                                            step="100"
                                            value={calculatorCopies}
                                            onChange={(e) => setCalculatorCopies(parseInt(e.target.value))}
                                            className="w-full h-3 bg-gray-700 rounded-full appearance-none cursor-pointer accent-orange-500 hover:accent-orange-400 transition-all"
                                        />
                                        <span className="text-sm text-gray-400 font-bold min-w-[3rem]">10k+</span>
                                    </div>

                                    <div className="mt-6 text-center text-5xl font-bold text-orange-400 font-heading tracking-tight">{calculatorCopies.toLocaleString()} <span className="text-lg text-gray-400 font-sans font-normal align-middle">copies/day</span></div>
                                </div>

                                <div className="pt-8 border-t border-white/10 text-center">
                                    <div className="text-sm text-gray-400 mb-2 uppercase tracking-wide font-bold">Estimated Monthly Income</div>
                                    <div className="text-7xl font-extrabold text-white font-heading tracking-tight drop-shadow-lg">
                                        ₹{Math.round(calculatorCopies * 2.55).toLocaleString()}
                                    </div>
                                    <p className="text-xs text-orange-500/80 mt-4 font-medium italic px-6 opacity-80">
                                        * {t.earningsDisclaimer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Mission */}
                    <section className="grid md:grid-cols-2 gap-12 items-center bg-black/40 p-8 md:p-12 rounded-3xl backdrop-blur-md border border-white/10">
                        <div>
                            <div className="inline-block px-3 py-1 bg-orange-500/20 text-orange-200 rounded-full text-xs font-bold uppercase tracking-widest mb-4 border border-orange-500/30">{t.missionTag}</div>
                            <h2 className="text-3xl font-bold mb-6 font-heading">
                                {t.missionTitle}
                            </h2>
                            <p className="text-gray-200 leading-relaxed mb-6 text-lg">
                                {t.missionBody1}
                            </p>
                            <p className="text-gray-200 leading-relaxed text-lg">
                                {t.missionBody2}
                            </p>
                        </div>
                        <div className="bg-gray-800 rounded-3xl h-80 w-full overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border border-white/10">
                            <img src="https://picsum.photos/seed/office/800/800" className="w-full h-full object-cover opacity-80" alt="Team" />
                        </div>
                    </section>

                    {/* Social Proof / Testimonials */}
                    <section>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold font-heading mb-4">Trusted by Top Engineers</h2>
                            <p className="text-gray-300">See what early adopters are achieving.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 relative">
                                <Quote className="absolute top-6 right-6 w-8 h-8 text-white/10" />
                                <div className="flex items-center gap-4 mb-6">
                                    <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" className="w-12 h-12 rounded-full border-2 border-orange-500" alt="User" />
                                    <div>
                                        <div className="font-bold">Alex Rivera</div>
                                        <div className="text-xs text-orange-400 font-bold uppercase">Earned $350 this month</div>
                                    </div>
                                </div>
                                <p className="text-gray-300 italic">"I've earned $350 in my first month just by reposting my Midjourney backlog. It's truly passive income."</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 relative">
                                <Quote className="absolute top-6 right-6 w-8 h-8 text-white/10" />
                                <div className="flex items-center gap-4 mb-6">
                                    <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" className="w-12 h-12 rounded-full border-2 border-orange-500" alt="User" />
                                    <div>
                                        <div className="font-bold">Sarah Jenkins</div>
                                        <div className="text-xs text-orange-400 font-bold uppercase">2.5k Copies</div>
                                    </div>
                                </div>
                                <p className="text-gray-300 italic">"The analytics are insane. I finally know WHICH prompts people actually want to use for their projects."</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 relative">
                                <Quote className="absolute top-6 right-6 w-8 h-8 text-white/10" />
                                <div className="flex items-center gap-4 mb-6">
                                    <img src="https://i.pravatar.cc/150?u=a04258114e29026702d" className="w-12 h-12 rounded-full border-2 border-orange-500" alt="User" />
                                    <div>
                                        <div className="font-bold">Davide M.</div>
                                        <div className="text-xs text-orange-400 font-bold uppercase">Top 5% Creator</div>
                                    </div>
                                </div>
                                <p className="text-gray-300 italic">"Finally, a platform that doesn't just want my work for free. The ad-revenue model is fair and transparent."</p>
                            </div>
                        </div>
                    </section>

                    {/* Creator Studio Preview */}
                    <section className="bg-gray-900/80 rounded-3xl p-8 md:p-12 border border-white/10 overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-purple-500 to-blue-500"></div>
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="order-2 lg:order-1">
                                <h2 className="text-3xl font-bold mb-6 font-heading">Powerful Insights in Your Studio</h2>
                                <ul className="space-y-6">
                                    <li className="flex gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                                            <TrendingUp className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">Real-time Performance</h3>
                                            <p className="text-gray-400 text-sm">Track views and copies as they happen. See what's trending.</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 flex-shrink-0">
                                            <DollarSign className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">Transparent Earnings</h3>
                                            <p className="text-gray-400 text-sm">Daily breakdowns of ad revenue and pending payouts.</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0">
                                            <Globe className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">Audience Geography</h3>
                                            <p className="text-gray-400 text-sm">Know where your fans are creating from to optimize release times.</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            {/* Mockup */}
                            <div className="order-1 lg:order-2 relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                                <div className="relative bg-gray-900 rounded-lg border border-gray-700 shadow-2xl overflow-hidden">
                                    {/* Fake Dashboard UI */}
                                    <div className="bg-gray-800 p-3 border-b border-gray-700 flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="p-6 space-y-4">
                                        <div className="flex justify-between items-end mb-4">
                                            <div>
                                                <div className="text-xs text-gray-500 uppercase font-bold">Total Earnings</div>
                                                <div className="text-3xl font-bold text-white">$420.50</div>
                                            </div>
                                            <div className="text-green-400 text-sm font-bold">+12% vs last week</div>
                                        </div>
                                        <div className="h-32 flex items-end justify-between gap-2">
                                            {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                                                <div key={i} className="w-full bg-blue-600/30 hover:bg-blue-500 transition-colors rounded-t-sm" style={{ height: `${h}%` }}></div>
                                            ))}
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 pt-2">
                                            <div className="bg-gray-800 p-3 rounded border border-gray-700">
                                                <div className="text-xs text-gray-500">Views</div>
                                                <div className="font-bold">45.2K</div>
                                            </div>
                                            <div className="bg-gray-800 p-3 rounded border border-gray-700">
                                                <div className="text-xs text-gray-500">Copies</div>
                                                <div className="font-bold">8,902</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Monetization Section (Merged from About) */}
                    <section className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 relative overflow-hidden border border-white/20">
                        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-orange-500/30">
                                    <DollarSign className="w-8 h-8" />
                                </div>
                                <h2 className="text-3xl font-bold mb-4 font-heading">Real Monetization</h2>
                                <p className="text-gray-200 mb-8 leading-relaxed text-lg">
                                    Let's be honest: <strong>most people won't buy a $20 prompt bundle.</strong> But they will copy a free prompt.
                                    <br /><br />
                                    Giving away your prompts on social media for free gets you likes, but it's a waste of your valuable time.
                                    Here, you monetize the <i>volume</i>. We display non-intrusive ads when users copy your prompts, and split the revenue with you.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link to="/terms">
                                        <Button variant="outline" className="text-white border-white/40 hover:bg-white/10">Read Payout Terms</Button>
                                    </Link>
                                </div>
                            </div>


                        </div>
                    </section>

                    {/* Features Grid */}
                    <section>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Built for Creators</h2>
                            <p className="text-gray-300 text-lg">Everything you need to grow your brand.</p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { title: 'Creator Studio', desc: 'Detailed analytics on views, copies, and earnings.', icon: Layout },
                                { title: 'Scheduled Posts', desc: 'Plan your content calendar in advance.', icon: Calendar },
                                { title: 'IG Integration', desc: 'Link your Instagram to verify your profile.', icon: Instagram },
                                { title: 'Drafts', desc: 'Save your prompts and finish them later.', icon: Layers },
                                { title: 'Ad Revenue', desc: 'Passive income from ad placements on your copies.', icon: DollarSign },
                                { title: 'Global Reach', desc: 'Your prompts seen by millions of users.', icon: TrendingUp },
                            ].map((feat, i) => (
                                <div key={i} className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 group">
                                    <feat.icon className="w-10 h-10 text-gray-400 group-hover:text-orange-400 mb-6 transition-colors" />
                                    <h3 className="font-bold text-xl mb-2 font-heading">{feat.title}</h3>
                                    <p className="text-gray-400 leading-relaxed">{feat.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Values */}
                    <section>
                        <h2 className="text-3xl font-bold text-center mb-12 font-heading">Our Core Values</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 text-center">
                                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-400">
                                    <Globe className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Accessibility</h3>
                                <p className="text-gray-400">AI tools should be usable by everyone, regardless of technical skill.</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 text-center">
                                <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-400">
                                    <Award className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Fairness</h3>
                                <p className="text-gray-400">We believe in paying creators for the value they provide to the ecosystem.</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 text-center">
                                <div className="w-16 h-16 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-pink-400">
                                    <Heart className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Community</h3>
                                <p className="text-gray-400">We foster a supportive ecosystem where creators learn and grow together.</p>
                            </div>
                        </div>
                    </section>

                    {/* Creator FAQ */}
                    <section className="max-w-3xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 font-heading">Creator FAQs</h2>
                        <div className="space-y-4">
                            {[
                                { q: "How much do I earn per copy?", a: "Earnings vary based on ad rates, but typically range from $0.05 to $0.15 per valid unique copy interaction." },
                                { q: "When do I get paid?", a: "Payouts are processed monthly once you reach the $50 minimum threshold via PayPal or Bank Transfer." },
                                { q: "Can I sell bundles?", a: "Not in Phase 1. We focus on ad-revenue monetization because it lowers the barrier for users to use your prompts." },
                                { q: "Do I lose ownership?", a: "No. You retain ownership. You are simply granting us a license to display the prompt and run ads against it." },
                                { q: "What prompts are allowed?", a: "We accept prompts for all major models (Gemini, ChatGPT, etc.). Offensive or illegal content is prohibited." }
                            ].map((faq, i) => (
                                <div key={i} className="border border-white/10 rounded-xl p-6 hover:bg-white/5 transition-all cursor-pointer group bg-black/20">
                                    <div className="flex justify-between items-center font-bold text-lg">
                                        {faq.q}
                                        <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-orange-400 transition-colors" />
                                    </div>
                                    <p className="mt-3 text-gray-400 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
};