"use client";
import { useState } from 'react';

const Services = () => {
  const [activeService, setActiveService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      icon: "🌐",
      title: "Web Development",
      description: "Modern, responsive websites and web applications using cutting-edge technologies.",
      features: ["React/Next.js", "Node.js", "Full Stack", "Progressive Web Apps"],
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      id: 2,
      icon: "📱",
      title: "App Development",
      description: "Native and cross-platform mobile applications for iOS and Android.",
      features: ["React Native", "Flutter", "iOS/Android", "App Store Deployment"],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      icon: "🎨",
      title: "UI/UX Design",
      description: "User-centered design that creates intuitive and engaging digital experiences.",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
      gradient: "from-orange-500 to-red-500"
    },
    {
      id: 4,
      icon: "☁️",
      title: "Cloud Services",
      description: "Scalable cloud solutions and infrastructure for businesses of all sizes.",
      features: ["AWS/Azure/GCP", "Cloud Migration", "Serverless", "DevOps"],
      gradient: "from-green-500 to-emerald-400"
    },
    {
      id: 5,
      icon: "📊",
      title: "Digital Marketing",
      description: "Data-driven marketing strategies to grow your brand and reach your audience.",
      features: ["SEO/SEM", "Social Media", "Content Strategy", "Analytics"],
      gradient: "from-yellow-500 to-orange-400"
    },
    {
      id: 6,
      icon: "🤖",
      title: "Machine Learning",
      description: "AI and ML solutions to automate processes and gain valuable insights.",
      features: ["Predictive Models", "Computer Vision", "NLP", "Deep Learning"],
      gradient: "from-purple-600 to-blue-500"
    },
    {
      id: 7,
      icon: "⛓️",
      title: "Blockchain",
      description: "Decentralized applications and blockchain solutions for modern businesses.",
      features: ["Smart Contracts", "DApps", "Web3", "NFT Marketplaces"],
      gradient: "from-gray-700 to-gray-900"
    },
    {
      id: 8,
      icon: "🔗",
      title: "IoT Solutions",
      description: "Internet of Things solutions connecting devices and creating smart ecosystems.",
      features: ["Sensor Networks", "Real-time Data", "Edge Computing", "IoT Platforms"],
      gradient: "from-cyan-500 to-blue-600"
    }
  ];

  const handleServiceClick = (id: number) => {
    setActiveService(activeService === id ? null : id);
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We provide comprehensive digital solutions to transform your ideas into reality. 
            From cutting-edge technology to stunning design, we've got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className={`group relative bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700 hover:border-cyan-400/50 transition-all duration-500 cursor-pointer transform hover:-translate-y-2 ${
                activeService === service.id ? 'ring-2 ring-cyan-400' : ''
              }`}
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
              onClick={() => handleServiceClick(service.id)}
            >
              {/* Background Gradient Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
              
              {/* Service Icon */}
              <div className={`text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-500`}>
                {service.icon}
              </div>

              {/* Service Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Features List */}
              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-center text-sm text-gray-300 group-hover:text-gray-200 transition-colors duration-300"
                  >
                    <div className={`w-1.5 h-1.5 bg-gradient-to-r ${service.gradient} rounded-full mr-3`}></div>
                    {feature}
                  </div>
                ))}
              </div>

              {/* Hover Border Effect */}
              <div className={`absolute inset-0 rounded-2xl border-2 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}></div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700 max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-gray-300 text-lg mb-6">
              Let's discuss how our services can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105">
                Get Free Consultation
              </button>
              <button className="border border-cyan-400 text-cyan-400 px-8 py-3 rounded-xl font-semibold hover:bg-cyan-400/10 transition-all duration-300 transform hover:scale-105">
                View Our Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;