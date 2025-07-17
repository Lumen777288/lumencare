import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Building, Phone, ArrowRight, Shield, Star, Clock } from "lucide-react";
import heroImage from "@/assets/hero-main.jpg";

export default function Home() {
  const services = [
    {
      icon: Heart,
      title: "Supported Living",
      description: "Semi-independent living services supporting care leavers in developing life skills and building independence.",
      link: "/supported-living",
      color: "care"
    },
    {
      icon: Users,
      title: "Recruitment & Staffing",
      description: "Professional staffing solutions for healthcare organisations, providing trained and vetted carers, support workers, and nurses.",
      link: "/recruitment",
      color: "trust"
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Reliability",
      description: "We build lasting relationships based on trust, ensuring consistent and reliable support for all our clients."
    },
    {
      icon: Star,
      title: "Quality Excellence",
      description: "Our commitment to excellence means we provide the highest standards of care and professional service."
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock support available when you need it most, providing peace of mind for all our service users."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src={heroImage} 
            alt="Caring support environment" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Supporting Care Leavers & Healthcare Providers with
              <span className="text-primary block mt-2">High-Quality Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              At Lumen Care Ltd, we're dedicated to empowering care leavers to build independent lives whilst providing healthcare organisations with exceptional staffing solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/supported-living">
                  Learn About Supported Living
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/recruitment">
                  Staffing Solutions
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We specialise in two key areas: supporting care leavers through their transition to independence and providing quality healthcare staffing solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-card transition-all duration-300 border-border">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 rounded-xl bg-${service.color}-soft flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className={`h-8 w-8 text-${service.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <Button variant="outline" asChild className="group-hover:bg-primary-soft group-hover:text-primary group-hover:border-primary/30">
                    <Link to={service.link}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-care">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything we do is guided by our commitment to care, excellence, and the wellbeing of those we support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-border bg-card/60 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary-soft flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Whether you're seeking support for care leavers or looking for quality healthcare staffing, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/contact">
                <Phone className="mr-2 h-5 w-5" />
                Contact Us Today
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/supported-living">
                Learn More About Our Services
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}