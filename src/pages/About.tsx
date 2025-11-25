import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Award, Users, Globe, TrendingUp } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-luxury-off-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-luxury-charcoal mb-6">
            About <span className="text-luxury-gold">Oasis Luxury</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Your trusted partner in Dubai's luxury off-plan real estate
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-luxury-charcoal mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded with a vision to redefine luxury property acquisition in Dubai, Oasis Luxury has become synonymous with excellence in off-plan real estate.
                </p>
                <p>
                  We specialize in curating exclusive opportunities from Dubai's most prestigious developers, ensuring our clients access to properties that represent the pinnacle of luxury living and investment potential.
                </p>
                <p>
                  Our commitment to transparency, personalized service, and deep market knowledge has established us as the preferred partner for discerning investors and homebuyers worldwide.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-luxury-gold/10 p-8 rounded-lg text-center">
                <div className="text-4xl font-serif font-bold text-luxury-gold mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Properties Sold</div>
              </div>
              <div className="bg-luxury-gold/10 p-8 rounded-lg text-center">
                <div className="text-4xl font-serif font-bold text-luxury-gold mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Developer Partners</div>
              </div>
              <div className="bg-luxury-gold/10 p-8 rounded-lg text-center">
                <div className="text-4xl font-serif font-bold text-luxury-gold mb-2">98%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="bg-luxury-gold/10 p-8 rounded-lg text-center">
                <div className="text-4xl font-serif font-bold text-luxury-gold mb-2">25+</div>
                <div className="text-sm text-muted-foreground">Countries Served</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-luxury-off-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-luxury-charcoal text-center mb-16">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-6">
                <Award className="text-luxury-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-3">
                Excellence
              </h3>
              <p className="text-muted-foreground">
                We uphold the highest standards in every property and interaction
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-6">
                <Users className="text-luxury-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-3">
                Client-First
              </h3>
              <p className="text-muted-foreground">
                Your goals and satisfaction drive everything we do
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-6">
                <Globe className="text-luxury-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-3">
                Global Reach
              </h3>
              <p className="text-muted-foreground">
                Serving investors from around the world with local expertise
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-6">
                <TrendingUp className="text-luxury-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-3">
                Innovation
              </h3>
              <p className="text-muted-foreground">
                Leveraging technology and insights to deliver superior results
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
