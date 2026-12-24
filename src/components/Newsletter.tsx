import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-20 bg-stone-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-light mb-4">
          Stay Connected
        </h2>
        <p className="text-lg text-stone-300 mb-8 max-w-2xl mx-auto">
          Be the first to discover our latest collections, exclusive pieces, 
          and stories from our artisans.
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              aria-describedby="newsletter-note"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-sm text-white placeholder-stone-400 focus:outline-none focus:border-white transition-colors duration-300"
              required
            />
            <button
              type="submit"
              className="group bg-white text-stone-900 px-6 py-3 rounded-sm font-medium tracking-wide uppercase text-sm hover:bg-stone-100 transition-colors duration-300 flex items-center justify-center space-x-2"
              disabled={isSubscribed}
            >
              {isSubscribed ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Demo complete</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </button>
          </div>
        </form>

        <p id="newsletter-note" className="text-sm text-stone-300 mt-4">
          Demo only. Try reader@example.org. No address is sent to a mailing list.
        </p>
        <p role="status" className="sr-only">
          {isSubscribed ? 'Demo complete. No subscription was created.' : ''}
        </p>
      </div>
    </section>
  );
};

export default Newsletter;