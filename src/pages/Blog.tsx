import React from "react";
import { Calendar, ArrowRight } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Blog: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: "5 Essential Personal Injury Marketing Strategies for 2025",
      excerpt: "Discover the most effective marketing strategies that personal injury law firms are using to attract high-quality clients in today's competitive landscape.",
      date: "January 15, 2025",
      category: "Marketing",
      image: "blog-marketing-strategies.jpg"
    },
    {
      id: 2,
      title: "How to Qualify Motor Accident Leads Effectively",
      excerpt: "Learn the key criteria and questions to ask when qualifying motor accident leads to ensure you're investing time in cases with the highest potential.",
      date: "January 10, 2025",
      category: "Lead Generation",
      image: "blog-qualify-leads.jpg"
    },
    {
      id: 3,
      title: "The ROI of Professional Lead Generation Services",
      excerpt: "A comprehensive analysis of how professional lead generation services can transform your law firm's growth and profitability.",
      date: "January 5, 2025",
      category: "Business Growth",
      image: "blog-roi-analysis.jpg"
    },
    {
      id: 4,
      title: "Understanding Motor Vehicle Accident Case Values",
      excerpt: "An in-depth guide to evaluating motor vehicle accident cases and determining their potential value for your practice.",
      date: "December 28, 2024",
      category: "Legal Insights",
      image: "blog-case-values.jpg"
    },
    {
      id: 5,
      title: "Building a Successful Personal Injury Practice in 2025",
      excerpt: "Expert tips and strategies for growing your personal injury practice, from lead generation to client retention.",
      date: "December 20, 2024",
      category: "Attorney Growth",
      image: "blog-practice-growth.jpg"
    },
    {
      id: 6,
      title: "The Future of Legal Lead Generation: Trends to Watch",
      excerpt: "Explore emerging trends in legal lead generation and how they will shape the future of personal injury law practice.",
      date: "December 15, 2024",
      category: "Industry Trends",
      image: "blog-future-trends.jpg"
    },
    {
      id: 7,
      title: "Maximizing Conversion Rates from Motor Accident Leads",
      excerpt: "Proven techniques to improve your conversion rates and turn more leads into paying clients.",
      date: "December 10, 2024",
      category: "Lead Generation",
      image: "blog-conversion-rates.jpg"
    },
    {
      id: 8,
      title: "Common Mistakes in Personal Injury Lead Management",
      excerpt: "Avoid these common pitfalls that prevent law firms from maximizing the value of their lead generation investments.",
      date: "December 5, 2024",
      category: "Best Practices",
      image: "blog-common-mistakes.jpg"
    },
    {
      id: 9,
      title: "How to Scale Your Personal Injury Practice",
      excerpt: "Strategic insights on scaling your personal injury practice while maintaining quality service and case outcomes.",
      date: "November 28, 2024",
      category: "Attorney Growth",
      image: "blog-scale-practice.jpg"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="py-20 xl:py-32 bg-gradient-to-b from-background to-secondary">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl xl:text-6xl font-bold text-foreground mb-6">
              Blog & Insights
            </h1>
            <p className="text-lg xl:text-xl text-muted-foreground">
              Expert advice on personal injury marketing, lead generation, and practice growth
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card 
                key={post.id} 
                className="group hover:shadow-xl transition-all duration-300 border-border animate-slide-up overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent/5 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-accent">{post.id}</span>
                      </div>
                      <span className="text-sm font-medium text-accent">{post.category}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Button 
                    variant="ghost" 
                    className="p-0 h-auto text-accent hover:text-accent/80 hover:bg-transparent"
                  >
                    Read More <ArrowRight className="ml-2" size={16} />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 xl:px-8 text-center">
          <h2 className="text-3xl xl:text-4xl font-bold text-foreground mb-6">
            Stay Updated
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Subscribe to our newsletter for the latest insights on personal injury marketing and lead generation
          </p>
          <div className="flex flex-col xl:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
