import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Star, Target, Shield, TrendingUp, Users, ArrowRight } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Services: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="py-20 xl:py-32 bg-gradient-to-b from-background to-secondary">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl xl:text-6xl font-bold text-foreground mb-6">
              Our Services
            </h1>
            <p className="text-lg xl:text-xl text-muted-foreground">
              Comprehensive lead generation solutions designed to grow your personal injury practice
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 border-border animate-slide-up">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors group-hover:scale-110 duration-300">
                  <Target className="text-accent" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Lead Generation for Motor Accident Cases</h3>
                <p className="text-muted-foreground mb-6">
                  Access a continuous stream of pre-qualified motor vehicle accident leads from across 
                  the United States. Our advanced targeting ensures you receive cases that match your 
                  firm's specific criteria and geographic focus.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Real-time lead delivery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Geographic targeting options</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Detailed case information</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Exclusive and shared lead options</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-border animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors group-hover:scale-110 duration-300">
                  <TrendingUp className="text-accent" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Campaign Management</h3>
                <p className="text-muted-foreground mb-6">
                  Let our experienced team handle your lead generation campaigns from start to finish. 
                  We optimize every aspect to maximize your ROI and ensure consistent lead flow.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Strategic campaign planning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Continuous optimization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Performance tracking and reporting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Budget management</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-border animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors group-hover:scale-110 duration-300">
                  <Shield className="text-accent" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Quality Assurance for Leads</h3>
                <p className="text-muted-foreground mb-6">
                  Every lead undergoes rigorous verification to ensure accuracy, viability, and compliance. 
                  We guarantee the quality of cases delivered to your firm.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Multi-point verification process</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Compliance screening</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Contact information validation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-muted-foreground">Quality guarantee</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl xl:text-4xl font-bold text-foreground mb-4">
              Additional Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive support for your lead generation needs
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <Card className="border-border">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Case Screening & Qualification</h3>
                    <p className="text-muted-foreground">
                      Our team pre-screens potential cases to ensure they meet your firm's acceptance 
                      criteria, saving you valuable time and resources.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Star className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Dedicated Account Management</h3>
                    <p className="text-muted-foreground">
                      Work with a dedicated account manager who understands your firm's needs and 
                      ensures you receive the best possible service.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Analytics & Reporting</h3>
                    <p className="text-muted-foreground">
                      Access detailed analytics and reports to track your lead performance, conversion 
                      rates, and ROI in real-time.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Compliance Support</h3>
                    <p className="text-muted-foreground">
                      Stay compliant with all relevant regulations and industry standards. We ensure 
                      all leads meet legal and ethical requirements.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 xl:px-8 text-center">
          <h2 className="text-3xl xl:text-4xl font-bold text-foreground mb-6">
            Ready to Grow Your Practice?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join hundreds of law firms that trust Motor Accident Lead Pro for their lead generation needs
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link to="/contact">
              Get Started Today <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
