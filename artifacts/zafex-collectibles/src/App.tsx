import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import NotFound from '@/pages/not-found';
import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Faqs from '@/pages/Faqs';
import Blog from '@/pages/Blog';
import CustomForging from '@/pages/CustomForging';

// Stubs for simple text pages
import Layout from '@/components/layout/Layout';

function SimplePage({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <Layout>
      <div className="bg-[hsl(var(--bg-deep))] py-16 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-white uppercase tracking-widest">{title}</h1>
        </div>
      </div>
      <div className="container mx-auto px-4 py-20 max-w-4xl prose prose-stone dark:prose-invert">
        {children}
      </div>
    </Layout>
  );
}

const SizeGuide = () => <SimplePage title="Size Guide"><p>Detailed sizing charts coming soon. For custom armor, we will provide a specific measurement template upon commission.</p></SimplePage>;
const Maintenance = () => <SimplePage title="Care & Maintenance"><p>Always oil your carbon steel armor after use. Store in a dry place. Do not leave leather goods in direct sunlight.</p></SimplePage>;
const Safety = () => <SimplePage title="Product Safety"><p>Our weapons are historically accurate and can be dangerous. They are sold for display, theatrical, or supervised sporting use only. LARP weapons should be checked for core damage before every event.</p></SimplePage>;
const Privacy = () => <SimplePage title="Privacy Policy"><p>Zafex Enterprises respects your privacy. We do not sell your data. Secure payment information is handled directly by PayPal or our banking partners.</p></SimplePage>;
const Shipping = () => <SimplePage title="Shipping Policy"><p>Worldwide shipping available. Customs duties and import taxes are the responsibility of the buyer. We are not responsible for delays caused by customs.</p></SimplePage>;
const Refund = () => <SimplePage title="Refund Policy"><p>14-day return window for standard catalog items. Custom commissions are non-refundable once work has commenced.</p></SimplePage>;
const Terms = () => <SimplePage title="Terms & Conditions"><p>By purchasing from Zafex Collectibles & Zafs, you agree that you are of legal age to purchase bladed replicas in your jurisdiction.</p></SimplePage>;


const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/shop" component={Shop} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/faqs" component={Faqs} />
      <Route path="/blog" component={Blog} />
      <Route path="/custom-forging" component={CustomForging} />
      
      <Route path="/size-guide" component={SizeGuide} />
      <Route path="/product-maintenance" component={Maintenance} />
      <Route path="/product-safety" component={Safety} />
      <Route path="/privacy-policy" component={Privacy} />
      <Route path="/shipping-policy" component={Shipping} />
      <Route path="/refund-policy" component={Refund} />
      <Route path="/terms-and-conditions" component={Terms} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, '') || ''}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;