import React from "react";
import { Target, Users, Award, TrendingUp } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Card, CardContent } from "@/components/ui/card";

const About: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="py-20 xl:py-32 bg-gradient-to-b from-background to-secondary">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl xl:text-6xl font-bold text-foreground mb-6">
              About Motor Accident Lead Pro
            </h1>
            <p className="text-lg xl:text-xl text-muted-foreground">
              Your trusted partner in connecting law firms with high-quality motor vehicle accident cases
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl xl:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Motor Accident Lead Pro was founded with a clear mission: to bridge the gap between 
                  personal injury law firms and individuals who need legal representation after motor 
                  vehicle accidents.
                </p>
                <p>
                  We recognized that many accident victims struggle to find qualified legal help, while 
                  law firms face challenges in reaching potential clients who truly need their services. 
                  Our platform solves both problems by creating meaningful connections that benefit everyone involved.
                </p>
                <p>
                  With years of experience in legal marketing and lead generation, our team has developed 
                  a sophisticated system that identifies, verifies, and delivers high-quality leads to 
                  law firms across the United States.
                </p>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <Card className="border-border">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Target className="text-accent" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                        <p className="text-muted-foreground">
                          To provide law firms with the highest quality motor accident leads while 
                          ensuring accident victims connect with experienced legal representation.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Award className="text-accent" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Our Values</h3>
                        <p className="text-muted-foreground">
                          Integrity, quality, and transparency guide everything we do. We believe in 
                          building long-term partnerships based on trust and results.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="text-accent" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
                        <p className="text-muted-foreground">
                          To become the most trusted lead generation partner for personal injury 
                          law firms nationwide, setting the standard for quality and service.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl xl:text-4xl font-bold text-foreground mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to delivering exceptional value to our law firm partners
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            <Card className="text-center border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">500+</h3>
                <p className="text-muted-foreground">Law Firms Served</p>
              </CardContent>
            </Card>

            <Card className="text-center border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">10,000+</h3>
                <p className="text-muted-foreground">Quality Leads Delivered</p>
              </CardContent>
            </Card>

            <Card className="text-center border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">95%</h3>
                <p className="text-muted-foreground">Client Satisfaction Rate</p>
              </CardContent>
            </Card>

            <Card className="text-center border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">40%</h3>
                <p className="text-muted-foreground">Average Conversion Increase</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 xl:px-8 text-center">
          <h2 className="text-3xl xl:text-4xl font-bold text-foreground mb-6">
            How We Connect Law Firms with Cases
          </h2>
          <div className="space-y-4 text-muted-foreground text-left xl:text-center">
            <p>
              Our proprietary lead generation system combines advanced technology with human expertise 
              to identify and verify motor vehicle accident cases that match your firm's criteria.
            </p>
            <p>
              We work with a network of trusted sources to gather information about recent accidents, 
              then our team carefully screens each potential lead to ensure it meets our strict quality standards.
            </p>
            <p>
              Once verified, leads are matched with appropriate law firms based on location, practice area, 
              and case type. This targeted approach ensures you receive leads that are relevant and actionable, 
              maximizing your chances of successful case acquisition.
            </p>
            <p>
              Throughout the process, we maintain complete transparency and provide detailed information 
              about each lead, empowering you to make informed decisions about which cases to pursue.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
