import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, BookOpen, Heart, Users, Phone, ArrowRight, GraduationCap, MessageSquare, Calendar, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import supportedLivingImage from "@/assets/supported-living.jpg";

export default function SupportedLiving() {
  const supportServices = [
    {
      icon: Home,
      title: "Housing Support",
      description: "Secure, comfortable accommodation with ongoing support to help you maintain your tenancy and develop independent living skills."
    },
    {
      icon: GraduationCap,
      title: "Life Skills Training",
      description: "Practical training in cooking, budgeting, household management, and other essential skills for independent living."
    },
    {
      icon: MessageSquare,
      title: "Mentorship Programme",
      description: "One-to-one mentoring with experienced support workers who understand the challenges of transitioning from care."
    },
    {
      icon: Heart,
      title: "Emotional Support",
      description: "Compassionate emotional support and counselling services to help you navigate the challenges of independent living."
    },
    {
      icon: BookOpen,
      title: "Education & Employment",
      description: "Support with accessing education, training opportunities, and finding meaningful employment to build your future."
    },
    {
      icon: Users,
      title: "Community Integration",
      description: "Help building social connections and integrating into your local community with confidence and independence."
    }
  ];

  const outcomes = [
    "95% of our supported living residents successfully maintain their tenancies",
    "80% progress to fully independent living within 18 months",
    "90% report improved confidence and life satisfaction",
    "75% secure stable employment or educational placements"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Semi-Independent Living Services
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Empowering care leavers to develop essential life skills, build independence, and successfully transition into adulthood with comprehensive support and guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Get Support Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Us: 0800 123 456
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={supportedLivingImage} 
                alt="Young adults in supported living accommodation" 
                className="rounded-2xl shadow-hero w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Support Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our semi-independent living programme provides holistic support to help care leavers thrive in their journey to independence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportServices.map((service, index) => (
              <Card key={index} className="border-border hover:shadow-card transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-care-soft flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-care" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-care">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your Journey to Independence
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We provide a structured pathway that gradually builds your confidence and skills whilst ensuring you have the support you need.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Initial Assessment",
                description: "We work with you to understand your needs, goals, and develop a personalised support plan."
              },
              {
                step: "2", 
                title: "Accommodation",
                description: "Move into quality supported accommodation with 24/7 support available when needed."
              },
              {
                step: "3",
                title: "Skill Development",
                description: "Participate in life skills training, education, and employment support programmes."
              },
              {
                step: "4",
                title: "Independence",
                description: "Transition to full independence with ongoing support and guidance as needed."
              }
            ].map((phase, index) => (
              <Card key={index} className="text-center bg-card/60 backdrop-blur-sm border-border">
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {phase.step}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {phase.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {phase.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Proven Results & Outcomes
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Our commitment to excellence shows in the success of the young people we support. Here are some of our key achievements:
              </p>
              <div className="space-y-4">
                {outcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-care flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                    <p className="text-foreground font-medium">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>
            <Card className="bg-gradient-secondary border-border">
              <CardContent className="p-8 text-center">
                <Heart className="w-16 h-16 text-white mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">
                  Ready to Start Your Journey?
                </h3>
                <p className="text-white/90 mb-6">
                  Contact us today to learn more about our supported living services and how we can help you build an independent future.
                </p>
                <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-secondary">
                  <Link to="/contact" className="flex items-center">
                    <Calendar className="mr-2 h-5 w-5" />
                    Arrange a Visit
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-primary-soft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Need Support? We're Here to Help
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            If you're a care leaver looking for support, or a local authority seeking quality supported living services, get in touch with our team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/contact">
                <Phone className="mr-2 h-5 w-5" />
                Contact Our Team
              </Link>
            </Button>
            <Button variant="outline" size="lg">
              <MapPin className="mr-2 h-5 w-5" />
              Find Us: Birmingham, UK
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}