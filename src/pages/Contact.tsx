import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    lawFirm: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.lawFirm || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    if (!formData.email.includes("@")) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    
    setFormData({
      name: "",
      email: "",
      lawFirm: "",
      message: ""
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="py-20 xl:py-32 bg-gradient-to-b from-background to-secondary">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl xl:text-6xl font-bold text-foreground mb-6">
              Contact Us
            </h1>
            <p className="text-lg xl:text-xl text-muted-foreground">
              Ready to grow your practice? Get in touch with our team today
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Get in Touch
              </h2>
              <p className="text-muted-foreground mb-8">
                Have questions about our services? Want to learn how we can help your law firm grow? 
                Fill out the form and our team will reach out to you within 24 hours.
              </p>

              <div className="space-y-6">
                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="text-accent" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Email Us</h3>
                        <p className="text-muted-foreground text-sm">info@motoraccidentleadpro.com</p>
                        <p className="text-muted-foreground text-sm">support@motoraccidentleadpro.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="text-accent" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Call Us</h3>
                        <p className="text-muted-foreground text-sm">1-800-LEAD-PRO (1-800-532-3776)</p>
                        <p className="text-muted-foreground text-sm">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-accent" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Location</h3>
                        <p className="text-muted-foreground text-sm">Serving law firms nationwide</p>
                        <p className="text-muted-foreground text-sm">30 N Gould St Ste R, Sheridan, WY 82801 </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-8 p-6 bg-accent/5 rounded-lg border border-accent/20">
                <h3 className="font-semibold mb-2 text-accent">Why Partner With Us?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ High-quality, pre-screened leads</li>
                  <li>✓ Nationwide coverage</li>
                  <li>✓ Transparent pricing</li>
                  <li>✓ Dedicated account management</li>
                  <li>✓ Real-time lead delivery</li>
                </ul>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <Card className="border-border">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Your Name *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-background"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@lawfirm.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-background"
                      />
                    </div>

                    <div>
                      <label htmlFor="lawFirm" className="block text-sm font-medium mb-2">
                        Law Firm Name *
                      </label>
                      <Input
                        id="lawFirm"
                        type="text"
                        placeholder="Doe & Associates"
                        value={formData.lawFirm}
                        onChange={(e) => setFormData({ ...formData, lawFirm: e.target.value })}
                        className="bg-background"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your lead generation needs..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="bg-background min-h-32"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                      size="lg"
                    >
                      Send Message <Send className="ml-2" size={18} />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="bg-accent/5 rounded-2xl p-8 xl:p-12 border border-accent/20">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl xl:text-4xl font-bold text-foreground mb-4">
                Ready to Transform Your Practice?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join hundreds of law firms that have grown their practice with Publisher X. 
                Our team is ready to help you succeed.
              </p>
              <div className="flex flex-col xl:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Phone className="mr-2" size={18} />
                  Call 1-800-LEAD-PRO
                </Button>
                <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10">
                  <Mail className="mr-2" size={18} />
                  Email Us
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
