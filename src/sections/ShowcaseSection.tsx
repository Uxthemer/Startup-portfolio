import { useState } from 'react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { showcaseTabs } from '@/lib/constants';
import { AnimatePresence, motion } from 'framer-motion';

const ShowcaseSection = () => {
  const [activeTab, setActiveTab] = useState(showcaseTabs[0].id);

  return (
    <AnimatedSection id="showcase" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            See It In Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore our intuitive and powerful interface. Switch between features to see how Stellar can transform your workflow.
          </p>
        </div>
        <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="mt-12">
          <TabsList className="grid w-full grid-cols-3">
            {showcaseTabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.title}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="relative mt-8">
            <AnimatePresence mode="wait">
              {showcaseTabs.map(
                (tab) =>
                  activeTab === tab.id && (
                    <motion.div
                      key={tab.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className="w-full"
                    >
                      <TabsContent value={tab.id} className="mt-0">
                        <p className="mb-6 text-center text-muted-foreground">{tab.description}</p>
                        <img
                          src={tab.image}
                          alt={tab.title}
                          className="mx-auto rounded-lg shadow-2xl"
                        />
                      </TabsContent>
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </div>
        </Tabs>
      </div>
    </AnimatedSection>
  );
};

export default ShowcaseSection;
