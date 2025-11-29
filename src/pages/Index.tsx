import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Shield, Key, Award, TrendingUp } from 'lucide-react';
import heroImage from '@/assets/hero-dubai.jpg';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section - Saffire Single Property Landing */}
      <section className="relative min-h-[85vh] bg-[#050509] text-white overflow-hidden">
        {/* Subtle background gradients */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-luxury-gold/10 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-[520px] w-[520px] bg-gradient-to-t from-black via-black/60 to-transparent" />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 py-28 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-12 lg:gap-20 items-center">
            {/* Left Content - Tesla / Saffire Offer */}
            <div className="order-2 lg:order-1 space-y-9 max-w-xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium tracking-[0.18em] uppercase text-white/70 backdrop-blur">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-luxury-gold" />
                Saffire Founders Offer
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.4rem] leading-tight font-serif font-bold">
                Don&apos;t Buy a Tesla.
                <br className="hidden md:block" />
                Buy a <span className="text-luxury-gold">Hotel Suite</span> in the UAE.
              </h1>

              <p className="text-base sm:text-lg md:text-[1.05rem] text-white/75 leading-relaxed max-w-xl">
                Oasis Luxury presents an exclusive Founders Round. Secure a suite near Wynn Al Marjan Island for just{' '}
                <span className="font-semibold text-white">$50,000.</span> 0% Interest. No Banks.
              </p>

              {/* Deal Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/60 mb-1">Down Payment</p>
                  <p className="text-lg font-semibold text-white">$3,000</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/60 mb-1">Monthly (60 Months)</p>
                  <p className="text-lg font-semibold text-white">~$785</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/60 mb-1">Handover</p>
                  <p className="text-lg font-semibold text-white">Q1 2031</p>
                </div>
              </div>

              {/* Primary CTA */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-charcoal font-semibold px-9 py-6 text-base md:text-lg rounded-full shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
                  >
                    View Saffire Offer
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-sm text-white/60">
                <div>
                  <div className="font-semibold text-white">$50,000 entry / 0% interest</div>
                  <div>5-year plan from 2026. Debt-free on Q1 2031 handover.</div>
                </div>
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-3 pt-3">
                <div className="flex -space-x-2">
                  <div className="h-8 w-8 rounded-full border border-white/20 bg-gradient-to-br from-luxury-gold to-white/80" />
                  <div className="h-8 w-8 rounded-full border border-white/20 bg-gradient-to-br from-[#4f46e5] to-[#22d3ee]" />
                  <div className="h-8 w-8 rounded-full border border-white/20 bg-gradient-to-br from-[#f97316] to-[#facc15]" />
                </div>
                <p className="text-xs sm:text-sm text-white/70">
                  Join <span className="font-semibold text-white">50+ founders</span> in the Saffire syndicate.
                </p>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative order-1 lg:order-2 mt-10 lg:mt-0">
              <div className="relative h-[230px] xs:h-[260px] sm:h-[340px] lg:h-[480px] xl:h-[540px] overflow-hidden rounded-3xl border border-white/8 bg-black/40 shadow-[0_40px_120px_rgba(0,0,0,0.9)]">
                <img
                  src={heroImage}
                  alt="Luxury Dubai Property"
                  className="h-full w-full object-cover object-center scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
                  <div className="max-w-[70%] sm:max-w-none">
                    <p className="text-[0.7rem] tracking-[0.16em] uppercase text-white/60 mb-2">
                      Saffire · Ras Al Khaimah
                    </p>
                    <h2 className="text-2xl sm:text-4xl font-serif font-semibold text-white">
                      Hotel Ownership near Wynn Al Marjan Island
                    </h2>
                  </div>
                  <div className="inline-flex items-center justify-center rounded-full border border-luxury-gold bg-black/70 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base text-white/90 backdrop-blur self-start sm:self-auto">
                    <span className="mr-1 text-xs uppercase tracking-[0.16em] text-white/60">Founders Price</span>
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-luxury-gold">$50,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Saffire Details Section */}
      <section className="py-28 bg-luxury-off-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full border border-luxury-gold/40 bg-luxury-gold/5 px-4 py-1 text-xs font-medium tracking-[0.18em] uppercase text-luxury-charcoal">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-luxury-gold" />
                Launch Offer
              </div>

              <h2 className="text-3xl md:text-4xl font-serif font-bold text-luxury-charcoal">
                Featured Investment Opportunity: Saffire RAK
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 bg-card rounded-lg shadow-luxury">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-2">Price</p>
                  <p className="text-2xl md:text-3xl font-serif font-bold text-luxury-gold mb-1">$50,000</p>
                  <p className="text-sm text-muted-foreground">Down Payment: $3,000</p>
                </div>
                <div className="p-6 bg-card rounded-lg shadow-luxury">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-2">Handover</p>
                  <p className="text-xl font-serif font-semibold text-luxury-charcoal mb-1">Q1 2031</p>
                  <p className="text-sm text-muted-foreground">Debt-free at handover</p>
                </div>
                <div className="p-6 bg-card rounded-lg shadow-luxury">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-2">Yield</p>
                  <p className="text-xl font-serif font-semibold text-luxury-charcoal mb-1">12–15% ROI</p>
                  <p className="text-sm text-muted-foreground">Projected annual returns</p>
                </div>
              </div>
            </div>

            <div className="flex-1 max-w-xl space-y-4">
              <h3 className="text-xl font-serif font-semibold text-luxury-charcoal">
                The first community-owned luxury resort
              </h3>
              <p className="text-muted-foreground text-sm md:text-base">
                The first community-owned luxury resort. 100% Freehold Title + 50% Community Stake. Fully managed by Wyndham,
                combining hotel-grade operations with a transparent ownership model built for long-term income.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Portfolio Section */}
      <section className="py-28 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-charcoal mb-4">
              Other Exclusive Collections in Dubai
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A curated snapshot of the ultra-prime homes our clients acquire through Oasis Luxury.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-lg shadow-luxury hover:shadow-xl transition-luxury p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="mb-4 h-40 rounded-lg overflow-hidden">
                  <img
                    src="/lovable-uploads/palace-villas.jpg"
                    alt="Palm Jumeirah Villa"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-2">Palm Jumeirah Villa</h3>
                <p className="text-sm text-muted-foreground mb-4">Private beachfront living on Dubai&apos;s most iconic island.</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Starting from</p>
                <p className="text-2xl font-serif font-bold text-luxury-gold">$4.1M</p>
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-luxury hover:shadow-xl transition-luxury p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="mb-4 h-40 rounded-lg overflow-hidden">
                  <img
                    src="/lovable-uploads/mr-c.jpg"
                    alt="Downtown Penthouse"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-2">Downtown Penthouse</h3>
                <p className="text-sm text-muted-foreground mb-4">Skyline views over Burj Khalifa and Dubai Fountain.</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Starting from</p>
                <p className="text-2xl font-serif font-bold text-luxury-gold">$2.2M</p>
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-luxury hover:shadow-xl transition-luxury p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="mb-4 h-40 rounded-lg overflow-hidden">
                  <img
                    src="/lovable-uploads/karl-lagerfeld.jpg"
                    alt="Dubai Hills Mansion"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-serif font-semibold text-luxury-charcoal mb-2">Dubai Hills Mansion</h3>
                <p className="text-sm text-muted-foreground mb-4">Golf course mansions for UHNW families and investors.</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Starting from</p>
                <p className="text-2xl font-serif font-bold text-luxury-gold">$6.8M</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Oasis Standard */}
      <section className="py-28 bg-background">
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
      <section className="py-28 bg-luxury-charcoal text-white">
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
