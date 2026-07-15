import Layout from '@/components/layout/Layout';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Our forge master will review your inquiry and respond shortly.",
    });
  };

  return (
    <Layout>
      <div className="bg-[hsl(var(--bg-deep))] py-16 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white uppercase tracking-widest mb-4">
            Contact The Forge
          </h1>
          <p className="text-gray-400 font-sans max-w-2xl mx-auto">
            Inquiries regarding custom orders, shipping, or catalog items.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="font-serif font-bold text-2xl tracking-widest uppercase mb-8 border-b border-border pb-4">Workshop Details</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold uppercase tracking-widest text-sm mb-2">Location</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Zafex Enterprises<br/>
                    2710, F-Block, Gali No. 6<br/>
                    Zakir Hussain Colony<br/>
                    Meerut – 250002 (UP), India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold uppercase tracking-widest text-sm mb-2">Phone</h3>
                  <p className="text-muted-foreground">+91-8273506540</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold uppercase tracking-widest text-sm mb-2">Email</h3>
                  <p className="text-muted-foreground">
                    zafexenterprises@gmail.com<br/>
                    zafexcollectibles@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold uppercase tracking-widest text-sm mb-2">Hours</h3>
                  <p className="text-muted-foreground">Monday - Saturday: 9:00 AM - 6:00 PM IST</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 bg-muted h-64 border border-border flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/old-map.png')] opacity-20"></div>
              <div className="relative z-10 flex flex-col items-center text-muted-foreground">
                <MapPin size={32} className="mb-2" />
                <span className="font-serif uppercase tracking-widest text-sm">Meerut Workshop Map</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card p-8 md:p-12 border border-border shadow-sm">
            <h2 className="font-serif font-bold text-2xl tracking-widest uppercase mb-8 border-b border-border pb-4">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-serif text-xs font-bold tracking-widest uppercase text-muted-foreground">First Name</label>
                  <Input required className="bg-background rounded-none border-border" />
                </div>
                <div className="space-y-2">
                  <label className="font-serif text-xs font-bold tracking-widest uppercase text-muted-foreground">Last Name</label>
                  <Input required className="bg-background rounded-none border-border" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-serif text-xs font-bold tracking-widest uppercase text-muted-foreground">Email Address</label>
                <Input type="email" required className="bg-background rounded-none border-border" />
              </div>
              <div className="space-y-2">
                <label className="font-serif text-xs font-bold tracking-widest uppercase text-muted-foreground">Inquiry Type</label>
                <select className="flex h-10 w-full bg-background border border-border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-none">
                  <option>General Question</option>
                  <option>Custom Order</option>
                  <option>Shipping/Tracking</option>
                  <option>Wholesale/B2B</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="font-serif text-xs font-bold tracking-widest uppercase text-muted-foreground">Message</label>
                <Textarea required className="min-h-[150px] bg-background rounded-none border-border resize-none" />
              </div>
              <Button type="submit" className="w-full rounded-none font-serif font-bold tracking-widest uppercase py-6 text-white hover:bg-primary/90 transition-colors">
                Send Dispatch
              </Button>
            </form>
          </div>
          
        </div>
      </div>
    </Layout>
  );
}