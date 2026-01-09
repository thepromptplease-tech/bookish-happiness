
import React from 'react';
import { Layout } from '../shared/ui/Layout';
import { Button } from '../shared/ui/Shared';
import { Zap } from 'lucide-react';

const OtherTools: React.FC = () => {
  const comingSoonTools = [
    { name: 'Tool 1', description: 'This amazing tool is coming soon.' },
    { name: 'Tool 2', description: 'Get ready for another great tool.' },
    { name: 'Tool 3', description: 'Something incredible is on its way.' },
    { name: 'Tool 4', description: 'Stay tuned for this upcoming feature.' },
  ];

  return (
    <Layout>
      <div className="bg-white dark:bg-gray-900 py-12">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">Other Tools</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Discover our suite of powerful tools to supercharge your workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {comingSoonTools.map((tool, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md p-6 text-center opacity-50">
                <div className="flex justify-center items-center mb-4">
                  <Zap className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-700 dark:text-white mb-2">{tool.name}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{tool.description}</p>
                <Button variant="primary" size="sm" className="mt-6" disabled>
                  Coming Soon
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OtherTools;
