"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Navbar from './Navbar';

const AboutPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const teamMembers = [
    {
      name: "Mr. CHAITANAYA RANA",
      role: "CEO & Founder",
      bio: "12+ years in software development",
      image: (
        <Image 
          src="/Chaitanaya-rana.jpeg" 
          alt="Mr. CHAITANAYA RANA - CEO & Founder"
          width={80}
          height={80}
          className="w-full h-full object-cover"
        />
      )
    },
    {
      name: "N Joshita",
      role: "CTO",
      bio: "AIML DEVELOPER",
      image: (
        <Image 
          src="/N-Joshita.jpeg" 
          alt="N Joshita - CTO"
          width={80}
          height={80}
          className="w-full h-full object-cover"
        />
      )
    },
    {
      name: "",
      role: "",
      bio: "",
      image: (
        <Image 
          src=""
          alt=""
          width={80}
          height={80}
          className="w-full h-full object-cover"
        />
      )
    },
    {
      name: "Ruchika Pradhan",
      role: "MANAGER",
      bio: "HR",
      image: (
        <Image 
          src="/Manya.jpg" 
          alt="Ruchika Pradhan - MANAGER"
          width={80}
          height={80}
          className="w-full h-full object-cover"
        />
      )
    },
    {
      name: "Vaibhav Gaikwad",
      role: "Full Stack Blockchian Developer",
      bio: "",
      image: (
        <Image
        src="/vaibhav.png"
        alt="Vaibhav Gaikwad - Full stack blockchain developer"
        width={80}
        height={80}
        className="w-full h-full object-cover"
        />
      
      
      )
    },
    {
      name: "Sarah Chen",
      role: "Data Scientist",
      bio: "Expert in Neural Networks",
      image: (
        <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-400 flex items-center justify-center text-white text-2xl font-bold">
          SC
        </div>
      )
    },
    {
      name: "Mike Rodriguez",
      role: "DevOps Engineer",
      bio: "Cloud Infrastructure Specialist",
      image: (
        <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center text-white text-2xl font-bold">
          MR
        </div>
      )
    },
    {
      name: "Emily Watson",
      role: "UX Designer",
      bio: "Human-Centered Design Expert",
      image: (
        <div className="w-full h-full bg-gradient-to-br from-teal-400 to-cyan-400 flex items-center justify-center text-white text-2xl font-bold">
          EW
        </div>
      )
    },
    {
      name: "David Kim",
      role: "Frontend Developer",
      bio: "React & Next.js Specialist",
      image: (
        <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center text-white text-2xl font-bold">
          DK
        </div>
      )
    }
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "25+", label: "Happy Clients" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support" }
  ];

  const slidesToShow = 4;
  const totalSlides = Math.ceil(teamMembers.length / slidesToShow);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Get current slide members
  const getCurrentSlideMembers = () => {
    const start = currentSlide * slidesToShow;
    return teamMembers.slice(start, start + slidesToShow);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Navbar />
      
      {/* About Us Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-blue-400">ABOUT ZETA AI LABS</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
                About <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Us</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Pioneering the future of artificial intelligence with cutting-edge research and innovative solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Vision */}
            <div className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">👁️</span>
                </div>
                <h2 className="text-4xl font-bold text-white">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                To be a leading Web Solution company in the IT area and progress in our present situation in market. 
                We realize that Client's development is our development, so we submit our clients to help in accomplishing 
                their business objectives.
              </p>
            </div>

            {/* Mission */}
            <div className={`transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <h2 className="text-4xl font-bold text-white">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                We trust in work with the exactness and best quality. We need to be known as the solid, 
                inventive and easy to understand programming specialist provider in IT industry and to 
                accomplish this, we have set up a group of profoundly skilled experts.
              </p>
            </div>
          </div>

          {/* Additional Content */}
          <div className={`mt-16 p-8 bg-gray-800/30 rounded-3xl border border-gray-700 backdrop-blur-sm transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <p className="text-lg text-gray-300 text-center leading-relaxed">
              Our team is dedicated to remaining on the ball and adjusting to the always changing technology 
              landscape, guaranteeing that we can offer the best answers for our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-800/20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index: number) => (
              <div 
                key={index}
                className={`text-center p-6 bg-gray-800/30 rounded-2xl border border-gray-700 backdrop-blur-sm transition-all duration-1000 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${800 + index * 100}ms` }}
              >
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section with Carousel */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 delay-900 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Meet Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Dedicated professionals committed to delivering exceptional AI solutions
            </p>
          </div>

          {/* Carousel Container */}
          <div className="relative">
            {/* Navigation Buttons */}
            {totalSlides > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 w-12 h-12 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/30 rounded-full flex items-center justify-center text-cyan-400 hover:text-white transition-all duration-300 hover:scale-110 backdrop-blur-sm shadow-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 w-12 h-12 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/30 rounded-full flex items-center justify-center text-cyan-400 hover:text-white transition-all duration-300 hover:scale-110 backdrop-blur-sm shadow-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}

            {/* Team Members Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-8">
              {getCurrentSlideMembers().map((member, index: number) => (
                <div 
                  key={index}
                  className={`group text-center p-6 bg-gray-800/30 rounded-2xl border border-gray-700 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-400/10 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${1000 + index * 100}ms` }}
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 overflow-hidden">
                    {member.image}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-cyan-400 font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-400 text-sm">{member.bio}</p>
                </div>
              ))}
            </div>

            {/* Carousel Indicators */}
            {totalSlides > 1 && (
              <div className="flex justify-center mt-12 space-x-3">
                {Array.from({ length: totalSlides }).map((_, index: number) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentSlide === index
                        ? 'bg-cyan-400 scale-125'
                        : 'bg-gray-600 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Team Counter */}
          <div className="text-center mt-8">
            <p className="text-gray-400">
              Showing {currentSlide * slidesToShow + 1}-{Math.min((currentSlide + 1) * slidesToShow, teamMembers.length)} of {teamMembers.length} team members
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;