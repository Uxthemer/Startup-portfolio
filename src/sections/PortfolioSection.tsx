import { useState } from 'react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { portfolioCategories, portfolioItems } from '@/lib/constants';
import { AnimatePresence, motion } from 'framer-motion';

const PortfolioSection = () => {
  const [filter, setFilter] = useState('All');

  const filteredItems =
    filter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  return (
    <AnimatedSection id="portfolio" className="bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">All My Work</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A curated selection of our finest projects, showcasing our expertise and craftsmanship.
          </p>
        </div>

        <div className="my-10 flex flex-wrap justify-center gap-2">
          {portfolioCategories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? 'default' : 'secondary'}
              onClick={() => setFilter(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.category}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default PortfolioSection;
