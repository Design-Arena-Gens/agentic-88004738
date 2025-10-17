import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Gift, Star, Clock, Users, CheckCircle2, TrendingUp } from 'lucide-react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')

  const handleGetStarted = () => {
    if (email) {
      window.location.href = '#survey'
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-pink-500">Crumbl</div>
          <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-6">
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-pink-50 to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-pink-100 text-pink-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            ✨ Limited Time Offer
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Get a <span className="text-pink-500">$100 Crumbl Gift Card</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Complete our quick survey and a few exclusive offers to receive your gift card. 
            It's that simple! 🍪
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:w-96 px-6 py-4 rounded-full border-2 border-gray-200 focus:border-pink-500 focus:outline-none text-lg"
            />
            <Button 
              onClick={handleGetStarted}
              className="bg-pink-500 text-white hover:bg-pink-600 rounded-full px-8 py-4 text-lg font-semibold w-full sm:w-auto"
            >
              Claim Your Gift Card
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>Takes 10-15 minutes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 px-4 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">50,000+</div>
              <div className="text-sm text-gray-500">Gift Cards Claimed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">4.8/5</div>
              <div className="text-sm text-gray-500 flex items-center gap-1">
                Rating <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">15 min</div>
              <div className="text-sm text-gray-500">Average Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Three simple steps to your free Crumbl gift card
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-gray-200 hover:border-pink-300 transition-colors">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-pink-500">1</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Sign Up</h3>
                <p className="text-gray-600">
                  Enter your email to get started. Quick and easy registration.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 hover:border-pink-300 transition-colors">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-pink-500">2</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Complete Survey & Offers</h3>
                <p className="text-gray-600">
                  Answer a few questions and complete our partner offers.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 hover:border-pink-300 transition-colors">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-pink-500">3</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Get Your Gift Card</h3>
                <p className="text-gray-600">
                  Receive your $100 Crumbl gift card via email within 24 hours!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Why Choose Us?
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Thousands have already claimed their gift cards
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-6 h-6 text-pink-500" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">100% Free</h3>
              <p className="text-sm text-gray-600">
                No hidden fees or charges. Completely free gift card.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-pink-500" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Quick Process</h3>
              <p className="text-sm text-gray-600">
                Takes only 10-15 minutes to complete everything.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-pink-500" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Trusted by Many</h3>
              <p className="text-sm text-gray-600">
                Over 50,000 people have claimed their gift cards.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-pink-500" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Instant Delivery</h3>
              <p className="text-sm text-gray-600">
                Get your gift card delivered within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-pink-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            What People Are Saying
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Real reviews from real cookie lovers
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "I was skeptical at first, but I actually received my gift card! Used it to get 
                  cookies for my office party. Everyone loved it!"
                </p>
                <div className="font-semibold text-gray-900">Sarah M.</div>
                <div className="text-sm text-gray-500">@sarahcookielover</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "Super easy process! Took me like 12 minutes and got my gift card the next day. 
                  Already planning my cookie haul!"
                </p>
                <div className="font-semibold text-gray-900">Mike T.</div>
                <div className="text-sm text-gray-500">@mikethecrumblking</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "My friends told me about this and I thought it was too good to be true. But it's 
                  legit! Thanks for the free cookies! 🍪"
                </p>
                <div className="font-semibold text-gray-900">Jessica R.</div>
                <div className="text-sm text-gray-500">@jessicabakes</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-500 to-pink-400">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Claim Your Gift Card?
          </h2>
          <p className="text-xl text-pink-50 mb-8">
            Join 50,000+ people who've already claimed their free Crumbl cookies!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full sm:w-96 px-6 py-4 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-white text-lg"
            />
            <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-8 py-4 text-lg font-semibold w-full sm:w-auto">
              Get Started Now
            </Button>
          </div>
          
          <p className="text-sm text-pink-50">
            No credit card required • Takes 10-15 minutes • Instant email delivery
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            <Card className="border-2 border-gray-200">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Is this really free?
                </h3>
                <p className="text-gray-600">
                  Yes! This offer is completely free. You just need to complete a short survey and 
                  participate in a few partner offers to qualify for your gift card.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  How long does it take?
                </h3>
                <p className="text-gray-600">
                  The entire process typically takes 10-15 minutes. You'll receive your gift card 
                  via email within 24 hours of completing all requirements.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  What are the partner offers?
                </h3>
                <p className="text-gray-600">
                  You'll be presented with several offers from our trusted partners. These might 
                  include free trials, newsletter signups, or special promotions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Can I use the gift card at any Crumbl location?
                </h3>
                <p className="text-gray-600">
                  Yes! Your digital gift card can be used at any Crumbl Cookies location nationwide 
                  or for online orders.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold text-pink-400 mb-4">Crumbl</div>
              <p className="text-gray-400 text-sm">
                Get your free $100 Crumbl gift card today and enjoy delicious cookies!
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-pink-400">How It Works</a></li>
                <li><a href="#" className="hover:text-pink-400">FAQ</a></li>
                <li><a href="#" className="hover:text-pink-400">Testimonials</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-pink-400">Terms of Service</a></li>
                <li><a href="#" className="hover:text-pink-400">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-pink-400">Cookie Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-pink-400">Support</a></li>
                <li><a href="#" className="hover:text-pink-400">About Us</a></li>
                <li><a href="#" className="hover:text-pink-400">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 Crumbl Gift Card Rewards. All rights reserved.</p>
            <p className="mt-2 text-xs">
              This is a promotional offer. Terms and conditions apply. Not affiliated with Crumbl Cookies LLC.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
