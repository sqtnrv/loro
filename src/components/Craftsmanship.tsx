import React from 'react';
import { Scissors, Eye, Palette, Sparkles } from 'lucide-react';

const Craftsmanship = () => {
  const craftingSteps = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Material Selection",
      description: "We source only the finest cashmere from Inner Mongolia and vicuña from Peru, ensuring unparalleled quality."
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      title: "Artisanal Techniques",
      description: "Time-honored methods passed down through generations of skilled craftspeople create each piece with precision."
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Quality Control",
      description: "Every item undergoes rigorous inspection to meet our exacting standards before reaching your wardrobe."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Finishing Touches",
      description: "Final details are meticulously applied by hand, ensuring each piece is a testament to luxury."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-stone-50 to-stone-100" id="craftsmanship">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-stone-900 mb-4">
            The Art of Craftsmanship
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Behind every Loro Piana piece lies centuries of expertise and an 
            unwavering commitment to excellence.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/5698467/pexels-photo-5698467.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Skilled artisan working with luxury textiles"
              className="w-full h-96 object-cover rounded-sm shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-stone-900/90 rounded-sm flex items-center justify-center backdrop-blur-sm">
              <div className="text-center text-white">
                <div className="text-2xl font-serif font-light">100+</div>
                <div className="text-xs uppercase tracking-wide">Years</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-serif font-light text-stone-900 mb-4">
                Mastery in Every Thread
              </h3>
              <p className="text-stone-600 leading-relaxed mb-6">
                Our artisans possess skills refined over decades, transforming the world's 
                finest raw materials into exceptional garments. Each piece represents 
                countless hours of meticulous work and unwavering attention to detail.
              </p>
            </div>

            {/* Process Steps */}
            <div className="space-y-6">
              {craftingSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-stone-200 rounded-full flex items-center justify-center text-stone-700 group-hover:bg-stone-900 group-hover:text-white transition-colors duration-300">
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-medium text-stone-900 mb-2">
                      {step.title}
                    </h4>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white p-8 rounded-sm shadow-sm">
          <div className="text-center">
            <div className="text-3xl font-serif font-light text-stone-900 mb-2">200+</div>
            <div className="text-sm uppercase tracking-wide text-stone-500">Skilled Artisans</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-serif font-light text-stone-900 mb-2">15</div>
            <div className="text-sm uppercase tracking-wide text-stone-500">Processing Steps</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-serif font-light text-stone-900 mb-2">72h</div>
            <div className="text-sm uppercase tracking-wide text-stone-500">Minimum Craft Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-serif font-light text-stone-900 mb-2">100%</div>
            <div className="text-sm uppercase tracking-wide text-stone-500">Hand-Finished</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Craftsmanship;