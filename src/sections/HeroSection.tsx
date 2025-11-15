import { Button } from '@/components/ui/button';
import { Film } from 'lucide-react';
import { motion } from 'framer-motion';
import { heroData } from '@/lib/constants';

const HeroSection = () => {
  return (
    <section id="hero" className="relative h-screen min-h-[700px] w-full overflow-x-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(125%_125%_at_50%_10%,hsl(var(--background))_40%,hsl(var(--primary))_100%)]" />
      <div className="container relative z-10 mx-auto flex h-full flex-col items-center justify-center px-4 pb-40 text-center md:px-6 lg:pb-56">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <h1 className="text-gradient bg-primary-gradient text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            {heroData.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            {heroData.subheadline}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="font-bold">{heroData.ctaPrimary}</Button>
            <Button size="lg" variant="outline">
              <Film className="mr-2 h-5 w-5" />
              {heroData.ctaSecondary}
            </Button>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 right-0"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
      >
        <img
          src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x400/0A0A0A/FFFFFF/png?text=Product+Mockup"
          alt="Product Mockup"
          className="mx-auto w-full max-w-4xl"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
