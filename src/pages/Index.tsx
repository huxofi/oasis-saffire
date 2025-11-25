import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import WhatsAppButton from '@/components/WhatsAppButton';
import { properties } from '@/data/properties';
import { Button } from '@/components/ui/button';
import { Shield, Key, Award, TrendingUp } from 'lucide-react';
import heroImage from '@/assets/hero-dubai.jpg';

const Index = () => {
  const featuredProperties = properties.filter(p => p.featured);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] bg-[#050509] text-white overflow-hidden">
        {/* Subtle background gradients */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-luxury-gold/10 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-[520px] w-[520px] bg-gradient-to-t from-black via-black/60 to-transparent" />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 py-28 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-14 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="space-y-9 max-w-xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium tracking-[0.18em] uppercase text-white/70 backdrop-blur">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-luxury-gold" />
                Passive Income Specialists
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] leading-tight font-serif font-bold">
                Own a luxury
                <br className="hidden md:block" />
                <span className="text-luxury-gold">hotel room</span> in Dubai.
                <br className="hidden md:block" />
                Earn passive income for life.
              </h1>

              <p className="text-base sm:text-lg md:text-[1.05rem] text-white/75 leading-relaxed">
                Become a fractional owner in Dubai&apos;s top 5-star hotels. Enjoy fully managed
                assets, high rental yields, and zero maintenance hassles. Your hotel room works
                for you while you focus on what matters.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-charcoal font-semibold px-9 py-6 text-base md:text-lg rounded-full shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
                  >
                    Calculate Your ROI
                  </Button>
                </Link>
                <Link to="/projects" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto rounded-full border border-white/25 bg-transparent text-white hover:bg-white/5 hover:border-white/60 px-9 py-6 text-base md:text-lg"
                  >
                    View Investment Options
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-white/60">
                <div>
                  <div className="font-semibold text-white">Zero buyer commission</div>
                  <div>Direct from Dubai&apos;s leading developers</div>
                </div>
                <div className="h-10 w-px bg-white/10 hidden sm:block" />
                <div>
                  <div className="font-semibold text-white">Dedicated investment team</div>
                  <div>From first viewing to handover</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden lg:block">
              <div className="relative h-[480px] xl:h-[540px] overflow-hidden rounded-3xl border border-white/8 bg-black/40 shadow-[0_40px_120px_rgba(0,0,0,0.9)]">
                <img
                  src={heroImage}
                  alt="Luxury Dubai Property"
                  className="h-full w-full object-cover object-center scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[0.7rem] tracking-[0.16em] uppercase text-white/60 mb-2">
                      Launch Offer
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white">
                      Saffire: Premium Hotel Investments
                    </h2>
                  </div>
                  <div className="rounded-full border border-white/20 bg-black/40 px-5 py-2.5 text-sm sm:text-base text-white/80 backdrop-blur">
                    From <span className="text-luxury-gold font-semibold">AED 180,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 bg-luxury-off-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-charcoal mb-4">
              Latest Launches
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Handpicked collection of exclusive off-plan properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.slice(0, 3).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/projects">
              <Button variant="outline" size="lg" className="border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-white">
                View All Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* The Oasis Standard */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-charcoal mb-4">
              The Oasis Standard
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Why discerning investors choose Oasis Luxury
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 bg-card rounded-lg shadow-luxury hover:shadow-xl transition-luxury">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-6">
                <Key className="text-luxury-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-3">
                VIP Access
              </h3>
              <p className="text-muted-foreground">
                First access to Dubai's most exclusive off-plan developments
              </p>
            </div>

            <div className="text-center p-8 bg-card rounded-lg shadow-luxury hover:shadow-xl transition-luxury">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-6">
                <Shield className="text-luxury-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-3">
                No Commission
              </h3>
              <p className="text-muted-foreground">
                Direct developer partnerships mean zero buyer fees
              </p>
            </div>

            <div className="text-center p-8 bg-card rounded-lg shadow-luxury hover:shadow-xl transition-luxury">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-6">
                <Award className="text-luxury-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-3">
                Handpicked Portfolio
              </h3>
              <p className="text-muted-foreground">
                Every property vetted for location, quality, and investment potential
              </p>
            </div>

            <div className="text-center p-8 bg-card rounded-lg shadow-luxury hover:shadow-xl transition-luxury">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-6">
                <TrendingUp className="text-luxury-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-3">
                Investment Guidance
              </h3>
              <p className="text-muted-foreground">
                Expert insights on market trends and growth areas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-luxury-charcoal text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Ready to Find Your <span className="text-luxury-gold">Dream Property?</span>
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our property specialists today
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-luxury-gold hover:bg-luxury-gold/90 text-white px-8 py-6 text-lg">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
