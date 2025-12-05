import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Star } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import CarCollisionAnimation from "@/components/CarCollisionAnimation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Home: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Success!",
      description: "Thank you for your interest. We'll contact you soon.",
    });
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="relative bg-gradient-to-b from-background to-secondary py-20 xl:py-32">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h1 className="text-4xl xl:text-6xl font-bold text-foreground mb-6">
                Connect with High-Quality Motor Accident Leads
              </h1>
              <p className="text-lg xl:text-xl text-muted-foreground mb-8">
                We help law firms across the United States access verified, actionable motor vehicle accident cases. 
                Grow your practice with leads that convert.
              </p>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Get Started Today</h3>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <Input
                      type="text"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-background"
                    />
                    <Input
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-background"
                    />
                    <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      Get Started <ArrowRight className="ml-2" size={18} />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="animate-slide-in-right">
              <CarCollisionAnimation />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl xl:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive lead generation solutions tailored for personal injury law firms
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 animate-slide-up border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <CheckCircle className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Lead Generation</h3>
                <p className="text-muted-foreground">
                  Access a steady stream of qualified motor accident leads from across the United States. 
                  Each lead is pre-screened for quality and relevance to your practice.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 animate-slide-up border-border" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <Star className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Campaign Management</h3>
                <p className="text-muted-foreground">
                  Our expert team manages your lead generation campaigns from start to finish, 
                  optimizing for maximum ROI and case quality.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 animate-slide-up border-border" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <CheckCircle className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Quality Assurance</h3>
                <p className="text-muted-foreground">
                  Every lead undergoes rigorous verification to ensure accuracy and viability. 
                  We guarantee the quality of cases delivered to your firm.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link to="/services">
                View All Services <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl xl:text-5xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Trusted by law firms nationwide
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-accent fill-accent" size={20} />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">
                  "Motor Accident Lead Pro has transformed our practice. The quality of leads is exceptional, 
                  and we've seen a 40% increase in case conversions."
                </p>
                <div>
                  <p className="font-semibold">Sarah Johnson</p>
                  <p className="text-sm text-muted-foreground">Partner, Johnson & Associates</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-accent fill-accent" size={20} />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">
                  "The campaign management service is outstanding. They handle everything professionally, 
                  allowing us to focus on what we do best - representing our clients."
                </p>
                <div>
                  <p className="font-semibold">Michael Chen</p>
                  <p className="text-sm text-muted-foreground">Managing Attorney, Chen Law Group</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-accent fill-accent" size={20} />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">
                  "We've tried other lead generation services, but none compare to Motor Accident Lead Pro. 
                  The ROI speaks for itself."
                </p>
                <div>
                  <p className="font-semibold">David Martinez</p>
                  <p className="text-sm text-muted-foreground">Founder, Martinez Legal Services</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
