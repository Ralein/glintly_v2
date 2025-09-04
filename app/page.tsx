"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Play, Sparkles, Users, Zap, Star } from "lucide-react"
import { motion } from "framer-motion"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 gradient-bg-dark opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>

        <motion.div
          className="relative max-w-6xl mx-auto px-6 py-20 lg:py-32 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="text-center">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="animate-float"
            >
              <h1 className="text-4xl lg:text-7xl font-bold text-balance mb-6 gradient-text animate-gradient">
                Learn Smarter with Glintly
              </h1>
            </motion.div>

            <motion.p
              className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover productive micro-learning through swipe-based videos and AI-powered news summaries. Transform
              your daily learning routine with personalized content.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button size="lg" className="animate-glow hover-lift group" asChild>
                <Link href="/learning-flow">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="glass-effect hover-lift group bg-transparent" asChild>
                <Link href="/ai-news">
                  <Play className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Explore Features
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </section>

      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 to-transparent"></div>
        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 gradient-text">Why Choose Glintly?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Experience learning like never before with our innovative approach to content consumption
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Swipe-Based Learning",
                description:
                  "Engage with bite-sized video content through intuitive swipe gestures. Like to personalize your learning journey and discover content tailored to your interests.",
                link: "/learning-flow",
                linkText: "Try Learning Flow",
                delay: 0.2,
              },
              {
                icon: Sparkles,
                title: "AI-Powered Insights",
                description:
                  "Get summarized articles with a motivational spin, powered by advanced AI. Stay informed while maintaining a positive, growth-oriented mindset.",
                link: "/ai-news",
                linkText: "Explore AI News",
                delay: 0.4,
              },
              {
                icon: Users,
                title: "Personalized Experience",
                description:
                  "Your preferences shape your content. The more you engage, the smarter our recommendations become, creating a truly personalized learning ecosystem.",
                link: "#",
                linkText: "Learn More",
                delay: 0.6,
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: feature.delay }}
                viewport={{ once: true }}
              >
                <Card className="group hover-lift glass-effect border-primary/20 h-full">
                  <CardContent className="p-8 text-center h-full flex flex-col">
                    <motion.div
                      className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <feature.icon className="h-8 w-8 text-primary" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed flex-grow">{feature.description}</p>
                    <Link
                      href={feature.link}
                      className="inline-flex items-center text-primary hover:text-primary/80 mt-4 font-medium group-hover:translate-x-1 transition-transform"
                    >
                      {feature.linkText} <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            className="text-3xl lg:text-5xl font-bold mb-16 gradient-text"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            What Our Users Say
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote:
                  "Glintly has transformed how I consume educational content. The swipe interface makes learning feel effortless, and I love how the AI curates content that actually interests me.",
                name: "Sarah Johnson",
                role: "Product Designer",
                initials: "SJ",
                delay: 0.2,
              },
              {
                quote:
                  "The AI news summaries are incredible. I stay informed without getting overwhelmed by negative headlines. It's like having a personal learning assistant.",
                name: "Michael Chen",
                role: "Software Engineer",
                initials: "MC",
                delay: 0.4,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: testimonial.delay }}
                viewport={{ once: true }}
              >
                <Card className="p-8 hover-lift glass-effect border-primary/20 h-full">
                  <CardContent className="p-0 h-full flex flex-col">
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-primary fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 italic leading-relaxed flex-grow">"{testimonial.quote}"</p>
                    <div className="flex items-center justify-center">
                      <motion.div
                        className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4"
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <span className="text-primary font-semibold">{testimonial.initials}</span>
                      </motion.div>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <motion.section
        className="py-20 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 gradient-bg-primary animate-gradient"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-accent/80"></div>

        <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
          <motion.h2
            className="text-3xl lg:text-5xl font-bold mb-6"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Ready to Transform Your Learning?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Join thousands of learners who are already experiencing the future of personalized education.
          </motion.p>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Button size="lg" variant="secondary" className="animate-glow hover-lift group bg-white text-primary">
              Start Learning Today
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </motion.section>

      <footer className="bg-muted/50 py-12 border-t">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-primary">Glintly</h3>
              <p className="text-sm text-muted-foreground">
                Transform your learning with AI-powered content and swipe-based interactions.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-medium">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/learning-flow" className="hover:text-foreground transition-colors">
                    Learning Flow
                  </Link>
                </li>
                <li>
                  <Link href="/ai-news" className="hover:text-foreground transition-colors">
                    AI News
                  </Link>
                </li>
                <li>
                  <Link href="/explore" className="hover:text-foreground transition-colors">
                    Explore
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-medium">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-medium">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Glintly. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
