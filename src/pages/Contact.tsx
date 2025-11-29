import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Phone, Mail, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';

const Contact = () => {
  const { toast } = useToast();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-luxury-off-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-luxury-charcoal mb-6">
            Get in <span className="text-luxury-gold">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Ready to explore Dubai's finest off-plan properties? Let's start the conversation.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-luxury-charcoal mb-8">
                Send Us a Message
              </h2>
              <p className="mb-4 text-sm text-muted-foreground">
                Prefer to chat? WhatsApp our VIP desk at: <span className="font-medium text-luxury-charcoal">+44 7353 771 750</span>
              </p>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-luxury-charcoal mb-8">
                Contact Information
              </h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-luxury-gold/10 rounded-full flex items-center justify-center">
                    <Phone className="text-luxury-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-luxury-charcoal mb-2">Phone</h3>
                    <p className="text-muted-foreground">+971 XX XXX XXXX</p>
                    <p className="text-sm text-muted-foreground mt-1">Mon-Sat 9:00 AM - 7:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-luxury-gold/10 rounded-full flex items-center justify-center">
                    <Mail className="text-luxury-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-luxury-charcoal mb-2">Email</h3>
                    <p className="text-muted-foreground">info@oasisluxury.ae</p>
                    <p className="text-sm text-muted-foreground mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-luxury-gold/10 rounded-full flex items-center justify-center">
                    <MapPin className="text-luxury-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-luxury-charcoal mb-2">Office</h3>
                    <p className="text-muted-foreground">
                      Business Bay<br />
                      Dubai, UAE
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-luxury-off-white rounded-lg">
                <h3 className="font-serif font-semibold text-luxury-charcoal mb-4">
                  Schedule a Viewing
                </h3>
                <p className="text-muted-foreground mb-6">
                  Interested in visiting any of our properties? Our team will arrange a private viewing at your convenience.
                </p>
                <Button variant="outline" className="border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-white">
                  Book Appointment
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
