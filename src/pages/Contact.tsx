import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    enquiryType: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, email, and message are required.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // EmailJS configuration - you'll need to replace these with your actual values
      const SERVICE_ID = 'your_service_id';
      const TEMPLATE_ID = 'your_template_id';
      const PUBLIC_KEY = 'your_public_key';

      // Determine email destination based on enquiry type
      let toEmail = "info@lumencare.co.uk"; // default
      let departmentName = "General Enquiries Team";
      
      if (formData.enquiryType === "recruitment") {
        toEmail = "staffing@lumencare.co.uk";
        departmentName = "Recruitment Team";
      } else if (formData.enquiryType === "supported-living") {
        toEmail = "info@lumencare.co.uk";
        departmentName = "Supported Living Team";
      } else if (formData.enquiryType === "emergency") {
        toEmail = "emergency@lumencare.co.uk";
        departmentName = "Emergency Support Team";
      }

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'Not provided',
        enquiry_type: formData.enquiryType || 'General Enquiry',
        message: formData.message,
        to_name: departmentName,
        to_email: toEmail,
      };

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

      toast({
        title: "Message sent successfully!",
        description: "Thank you for contacting us. We'll get back to you soon.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        enquiryType: "",
        message: ""
      });

    } catch (error: any) {
      console.error('Contact form error:', error);
      toast({
        title: "Failed to send message",
        description: "Please try again or contact us directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const contactInfo = {
    icon: Phone,
    title: "Contact Information",
    details: ["Office Hotline: 020 3004 4719", "Recruitment email: staffing@lumencare.co.uk", "Supported living: info@lumencare.co.uk"]
  };
  return <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Contact Us</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            We're here to help with all your care and staffing needs. Get in touch with our friendly team today.
          </p>
        </div>
      </section>

      {/* Contact Form and Info Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-border shadow-card">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <MessageCircle className="mr-3 h-6 w-6 text-primary" />
                  Send us a message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" name="name" type="text" value={formData.name} onChange={e => handleInputChange("name", e.target.value)} placeholder="Your full name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={e => handleInputChange("email", e.target.value)} placeholder="your.email@example.com" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        name="phone"
                        type="tel" 
                        value={formData.phone} 
                        onChange={(e) => handleInputChange("phone", e.target.value)} 
                        placeholder="+44 123 456 7890" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="enquiryType">Enquiry Type</Label>
                      <Select name="enquiryType" value={formData.enquiryType} onValueChange={(value) => handleInputChange("enquiryType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select enquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="supported-living">Supported Living</SelectItem>
                          <SelectItem value="recruitment">Recruitment & Staffing</SelectItem>
                          <SelectItem value="general">General Enquiry</SelectItem>
                          <SelectItem value="emergency">Emergency Support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea id="message" name="message" rows={6} value={formData.message} onChange={e => handleInputChange("message", e.target.value)} placeholder="Please tell us about your enquiry or how we can help you..." required />
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    <Send className="mr-2 h-5 w-5" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Get in Touch
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Our team is ready to assist you with any questions about our services. Choose the best way to reach us.
                </p>
              </div>

              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-primary-soft flex items-center justify-center flex-shrink-0">
                      <contactInfo.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {contactInfo.title}
                      </h3>
                      {contactInfo.details.map((detail, detailIndex) => {
                        const [label, value] = detail.split(': ');
                        return (
                          <p key={detailIndex} className="text-muted-foreground mb-2 sm:mb-1">
                            {label}: <span className="text-primary">{value}</span>
                          </p>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact Section */}
      <section className="py-20 bg-gradient-care">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Need Immediate Assistance?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            For urgent staffing needs or emergency support, our dedicated team is available 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="trust" asChild>
              <a href="tel:02030044719">
                <Phone className="mr-2 h-5 w-5" />
                Call Us
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="mailto:info@lumencare.co.uk">
                <Mail className="mr-2 h-5 w-5" />
                Email Us
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Map Section */}
      
    </div>;
}