import AnimatedSection from '@/components/shared/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const ContactSection = () => {
  return (
    <AnimatedSection id="contact" className="bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="mx-auto max-w-4xl">
          <CardContent className="p-8 text-center md:p-12">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Ready to Build Your Future?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Let's start a conversation. We're here to help you bring your ideas to life.
            </p>
            <Button size="lg" className="mt-8">
              Get In Touch
            </Button>
          </CardContent>
        </Card>
      </div>
    </AnimatedSection>
  );
};

export default ContactSection;
