import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Shield, Clock, Star, Phone, ArrowRight, Award, CheckCircle, Building, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import recruitmentImage from "@/assets/recruitment.jpg";

export default function Recruitment() {
  const staffingServices = [
    {
      icon: Users,
      title: "Care Assistants",
      description: "Compassionate and trained care assistants for residential care homes, nursing homes, and domiciliary care services."
    },
    {
      icon: Heart,
      title: "Support Workers",
      description: "Qualified support workers specialising in learning disabilities, mental health, and supported living services."
    },
    {
      icon: Award,
      title: "Registered Nurses",
      description: "Experienced registered nurses for hospitals, care homes, and community healthcare settings across the UK."
    },
    {
      icon: Building,
      title: "Healthcare Professionals",
      description: "Specialist healthcare professionals including occupational therapists, physiotherapists, and healthcare assistants."
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Fully Vetted Staff",
      description: "All our staff undergo comprehensive DBS checks, reference verification, and skills assessments."
    },
    {
      icon: Star,
      title: "Quality Assured",
      description: "Rigorous training programmes and ongoing professional development ensure exceptional standards."
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock recruitment support with emergency cover and shift-fill services available."
    },
    {
      icon: CheckCircle,
      title: "Compliant & Regulated",
      description: "Full CQC compliance with comprehensive insurance and adherence to all healthcare regulations."
    }
  ];

  const sectors = [
    "Residential Care Homes",
    "Nursing Homes", 
    "NHS Trusts & Hospitals",
    "Domiciliary Care Agencies",
    "Supported Living Services",
    "Learning Disability Services",
    "Mental Health Services",
    "Private Healthcare Providers"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Healthcare Recruitment & Staffing Solutions
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Connecting healthcare organisations with exceptional, fully-vetted care professionals. We provide reliable staffing solutions that prioritise quality, compliance, and continuity of care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Find Staff Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: 0800 123 457
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={recruitmentImage} 
                alt="Healthcare professionals in medical facility" 
                className="rounded-2xl shadow-hero w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Staffing Services Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Professional Healthcare Staffing
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We specialise in providing qualified, experienced healthcare professionals across all sectors of the UK healthcare system.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {staffingServices.map((service, index) => (
              <Card key={index} className="border-border hover:shadow-card transition-all duration-300 text-center">
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 rounded-xl bg-trust-soft flex items-center justify-center mx-auto mb-4">
                    <service.icon className="h-8 w-8 text-trust" />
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

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-care">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Healthcare Providers Choose Lumen Care
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our commitment to excellence and rigorous vetting process ensures you receive only the highest quality healthcare professionals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center bg-card/60 backdrop-blur-sm border-border">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary-soft flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors We Serve */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Healthcare Sectors We Serve
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                We work with healthcare organisations across all sectors, providing flexible staffing solutions tailored to your specific requirements and regulatory standards.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sectors.map((sector, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-trust"></div>
                    <span className="text-foreground font-medium">{sector}</span>
                  </div>
                ))}
              </div>
            </div>
            <Card className="bg-gradient-primary border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Recruitment Process
                </h3>
                <div className="space-y-4">
                  {[
                    "Initial consultation and needs assessment",
                    "Comprehensive candidate screening and vetting",
                    "Skills assessment and qualification verification", 
                    "Reference checks and DBS clearance",
                    "Placement and ongoing support"
                  ].map((step, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-sm font-bold">{index + 1}</span>
                      </div>
                      <p className="text-white/90">{step}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="mt-8 bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary w-full">
                  <Link to="/contact">
                    Start Your Recruitment Process
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Cover Section */}
      <section className="py-20 bg-primary-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Emergency Cover & Shift Fill
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Last-minute staff shortage? Our emergency cover service provides rapid response staffing solutions to ensure continuity of care when you need it most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="trust">
                <Clock className="mr-2 h-5 w-5" />
                24/7 Emergency Line
              </Button>
              <Button size="lg" variant="outline">
                <Phone className="mr-2 h-5 w-5" />
                0800 123 458 (Emergency)
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Find Quality Healthcare Staff?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Contact our recruitment team today to discuss your staffing requirements and discover how we can support your organisation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/contact">
                <Users className="mr-2 h-5 w-5" />
                Get Staffing Solutions
              </Link>
            </Button>
            <Button variant="outline" size="lg">
              <Phone className="mr-2 h-5 w-5" />
              Speak to Our Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}