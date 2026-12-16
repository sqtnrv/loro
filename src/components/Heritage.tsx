import React from 'react';
import { Calendar, MapPin, Award, Users } from 'lucide-react';

const Heritage = () => {
  const milestones = [
    {
      year: "1924",
      title: "Foundation",
      description: "Pietro Loro Piana establishes the company in Trivero, Italy",
      icon: <Calendar className="w-6 h-6" />
    },
    {
      year: "1980s",
      title: "Global Expansion",
      description: "International recognition for exceptional cashmere quality",
      icon: <MapPin className="w-6 h-6" />
    },
    {
      year: "2000s",
      title: "Innovation",
      description: "Revolutionary fiber processing techniques developed",
      icon: <Award className="w-6 h-6" />
    },
    {
      year: "2024",
      title: "Century of Excellence",
      description: "Continuing the legacy of uncompromising quality",
      icon: <Users className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-20 bg-stone-900 text-white" id="heritage">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-4">
            A Century of Excellence
          </h2>
          <p className="text-lg text-stone-300 max-w-2xl mx-auto">
            From a small textile mill in the Italian Alps to a global symbol of luxury, 
            our heritage is woven into every thread.
          </p>
        </div>

        {/* Heritage Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <img
              src="https://images.pexels.com/photos/3965548/pexels-photo-3965548.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Traditional textile craftsmanship"
              className="w-full h-96 object-cover rounded-sm"
            />
          </div>
          
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-serif font-light">
              Rooted in Tradition
            </h3>
            <p className="text-stone-300 leading-relaxed">
              For generations, our family has been dedicated to the pursuit of perfection 
              in textile craftsmanship. What began as a small mill in the Italian Alps 
              has evolved into a globally recognized symbol of luxury and quality.
            </p>
            <p className="text-stone-300 leading-relaxed">
              Our commitment to excellence is unwavering—from sourcing the finest raw 
              materials to employing time-honored techniques passed down through generations 
              of skilled artisans.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-stone-700"></div>
          
          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`w-1/2 ${
                  index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'
                }`}>
                  <div className="bg-stone-800/50 p-6 rounded-sm backdrop-blur-sm">
                    <div className="flex items-center space-x-3 mb-3">
                      {index % 2 === 0 ? (
                        <>
                          <div className="text-stone-400">{milestone.icon}</div>
                          <h4 className="text-xl font-medium">{milestone.year}</h4>
                        </>
                      ) : (
                        <>
                          <h4 className="text-xl font-medium">{milestone.year}</h4>
                          <div className="text-stone-400">{milestone.icon}</div>
                        </>
                      )}
                    </div>
                    <h5 className="text-lg font-serif mb-2">{milestone.title}</h5>
                    <p className="text-stone-300 text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className="w-4 h-4 bg-stone-300 rounded-full border-4 border-stone-900 z-10"></div>
                
                {/* Spacer */}
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heritage;