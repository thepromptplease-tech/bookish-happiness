import React from 'react';
import { ArrowLeft, Code, Palette, Briefcase, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../shared/ui/Shared';

export const OpenRoles: React.FC = () => {
    const openings = [
        { title: "Senior Frontend Engineer", dept: "Engineering", type: "Full-time", location: "Remote" },
        { title: "AI Research Scientist", dept: "R&D", type: "Full-time", location: "San Francisco / Remote" },
        { title: "Product Designer (UI/UX)", dept: "Design", type: "Full-time", location: "Remote" },
        { title: "Growth Marketing Manager", dept: "Marketing", type: "Full-time", location: "New York / Remote" },
        { title: "Community Manager", dept: "Operations", type: "Contract", location: "Remote" },
        { title: "Mobile Developer (React Native)", dept: "Engineering", type: "Full-time", location: "Remote" },
    ];

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <Link to="/careers" className="inline-flex items-center text-gray-500 hover:text-primary-blue mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Opportunities
            </Link>

            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold dark:text-white mb-6 font-heading">Full-Time Roles</h1>
                <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
                    This is the real deal. You'll be a core member of our team, working with us day-in and day-out to build the future. We're looking for passionate, dedicated people who want to be part of a tight-knit crew on a big mission. You'll get a competitive salary, great benefits, and a front-row seat to the AI revolution. If you're ready to commit, so are we.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
                <div className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-800 text-center">
                    <Code className="w-10 h-10 mx-auto text-blue-500 mb-4" />
                    <h3 className="font-bold text-lg dark:text-white">Engineering</h3>
                    <p className="text-sm text-gray-500 mt-2">Build scalable systems for millions of users.</p>
                </div>
                <div className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-800 text-center">
                    <Palette className="w-10 h-10 mx-auto text-purple-500 mb-4" />
                    <h3 className="font-bold text-lg dark:text-white">Design</h3>
                    <p className="text-sm text-gray-500 mt-2">Craft intuitive and beautiful experiences.</p>
                </div>
                <div className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-800 text-center">
                    <Heart className="w-10 h-10 mx-auto text-red-500 mb-4" />
                    <h3 className="font-bold text-lg dark:text-white">People</h3>
                    <p className="text-sm text-gray-500 mt-2">Create a culture of innovation and kindness.</p>
                </div>
            </div>

            <div className="space-y-6">
                <h2 className="text-2xl font-bold dark:text-white mb-6 font-heading">Open Positions</h2>
                {openings.map((job, i) => (
                    <div key={i} className="flex flex-col md:flex-row items-center justify-between bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary-blue transition-colors group">
                        <div className="mb-4 md:mb-0 text-center md:text-left">
                            <h3 className="font-bold text-lg dark:text-white group-hover:text-primary-blue transition-colors">{job.title}</h3>
                            <div className="flex items-center gap-3 text-sm text-gray-500 justify-center md:justify-start mt-1">
                                <span className="flex items-center"><Briefcase className="w-3 h-3 mr-1" /> {job.dept}</span>
                                <span>•</span>
                                <span>{job.type}</span>
                                <span>•</span>
                                <span>{job.location}</span>
                            </div>
                        </div>
                        <Button variant="outline">Apply Now</Button>
                    </div>
                ))}
            </div>

            <div className="mt-20 text-center bg-gray-50 dark:bg-gray-900 rounded-2xl p-10">
                <h2 className="text-2xl font-bold dark:text-white mb-4">Don't see your role?</h2>
                <p className="text-gray-500 mb-6">
                    We are always looking for talented individuals. Send us your resume and tell us how you can contribute.
                </p>
                <Button>Contact Recruiting</Button>
            </div>
        </div>
    );
};