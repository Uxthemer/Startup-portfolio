import { socialLinks, navLinks } from '@/lib/constants';
import { Separator } from '@/components/ui/separator';
import { Zap } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <a href="#hero" className="flex cursor-pointer items-center gap-2">
              <Zap className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Stellar</span>
            </a>
            <p className="text-muted-foreground">
              Build your next-gen app with our premium SaaS template.
            </p>
          </div>
          <div className="md:col-start-3">
            <h4 className="mb-4 font-semibold">Sitemap</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <a
                    href={`#${link.to}`}
                    className="cursor-pointer text-muted-foreground hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Social</h4>
            <div className="flex gap-4">
              {socialLinks.map((link, i) => (
                <a key={i} href={link.href} className="text-muted-foreground hover:text-primary">
                  <link.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {currentYear} Stellar, Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
