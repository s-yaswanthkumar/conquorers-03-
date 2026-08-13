import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ArrowRight, Shield, Award, Compass, Plane, ChevronRight, Check, 
  Clock, DollarSign, Sparkles, Heart, Globe, Lock, ChevronDown, PhoneCall, Calendar, Users, MapPin, Sliders
} from 'lucide-react';

export default function SkyEliteHero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Start');
  const [activeModal, setActiveModal] = useState<string | null>(null);
  
  // Interactive Rate Estimator state
  const [selectedAircraft, setSelectedAircraft] = useState('midsize');
  const [flightHours, setFlightHours] = useState(3);
  const [passengers, setPassengers] = useState(4);

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const menuItems = ['Start', 'Story', 'Rates', 'Benefits', 'FAQ'];
  const videoUrl = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4';

  const handleNavClick = (item: string) => {
    setActiveTab(item);
    setMobileMenuOpen(false);
    
    // Smooth scroll to section if present
    const element = document.getElementById(item.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Aircraft fleet options for Rates section
  const aircraftCategories = [
    {
      id: 'light',
      name: 'Light Jet',
      models: 'Phenom 300E / Citation CJ4',
      hourlyRate: 4800,
      passengers: '6 - 7 Guests',
      range: '2,000 nm',
      speed: '450 knots',
      desc: 'Ideal for regional trips and short-range efficiency without sacrificing cabin elegance.'
    },
    {
      id: 'midsize',
      name: 'Midsize Jet',
      models: 'Praetor 500 / Hawker 900XP',
      hourlyRate: 6500,
      passengers: '8 - 9 Guests',
      range: '3,200 nm',
      speed: '470 knots',
      desc: 'Stand-up cabin comfort with transcontinental range and generous baggage space.'
    },
    {
      id: 'super-mid',
      name: 'Super Midsize',
      models: 'Challenger 350 / Citation Longitude',
      hourlyRate: 8200,
      passengers: '9 - 10 Guests',
      range: '3,600 nm',
      speed: '490 knots',
      desc: 'Non-stop coast-to-coast performance with premium galley and quiet flight technology.'
    },
    {
      id: 'heavy',
      name: 'Heavy Jet',
      models: 'Gulfstream G650ER / Global 7500',
      hourlyRate: 12500,
      passengers: '14 - 16 Guests',
      range: '7,500 nm',
      speed: '516 knots',
      desc: 'Ultra long-range flagship with private staterooms, full dining suite, and global endurance.'
    }
  ];

  // Benefits list
  const benefitsList = [
    {
      icon: Clock,
      title: 'Guaranteed 3-Hour Departure',
      description: 'Wheels up in as little as 180 minutes from booking confirmation anywhere in our primary service zones.'
    },
    {
      icon: Shield,
      title: 'ARG/US Platinum Safety',
      description: 'Rigorous dual-pilot safety protocols exceeding FAA Industry standards with dual-captain flight decks.'
    },
    {
      icon: Sparkles,
      title: 'Tailored In-Flight Dining',
      description: 'Michelin-partnered custom culinary menus prepared to your exact dietary and personal preferences.'
    },
    {
      icon: Heart,
      title: 'Pet-Friendly Cabins',
      description: 'Your pets travel comfortably right by your side in the main cabin with specialized comfort amenities.'
    },
    {
      icon: Globe,
      title: '100% Carbon Neutral',
      description: 'Every nautical mile flown is automatically offset through verified global reforestation projects.'
    },
    {
      icon: Lock,
      title: 'Private FBO Terminals',
      description: 'Bypass commercial airport lines entirely. Arrive at private FBO gates just 15 minutes before departure.'
    }
  ];

  // FAQ list
  const faqs = [
    {
      q: 'How quickly can an aircraft be dispatched after booking?',
      a: 'With SkyElite’s guaranteed fleet availability, your jet can be prepped, crewed, and ready on the FBO tarmac in as little as 3 hours from booking confirmation.'
    },
    {
      q: 'Are there any hidden fees or peak-day surcharges?',
      a: 'Never. SkyElite operates with 100% transparent pricing. Your quoted rate is all-inclusive, covering fuel, landing fees, crew expenses, and premium catering without surprise positioning charges.'
    },
    {
      q: 'Can my pets fly with me in the main cabin?',
      a: 'Yes, absolutely. We consider pets family members. All SkyElite flights permit pets directly in the cabin without cages or restraints.'
    },
    {
      q: 'What is the policy for flight changes or schedule adjustments?',
      a: 'We understand business priorities change. SkyElite offers flexible penalty-free departure time adjustments up to 6 hours before scheduled flight time.'
    },
    {
      q: 'What catering and beverage service is included on board?',
      a: 'All flights feature artisanal charcuterie, premium snacks, high-speed Starlink Wi-Fi, fine wines, and custom hot gourmet meals upon request.'
    }
  ];

  const currentAircraftData = aircraftCategories.find(a => a.id === selectedAircraft) || aircraftCategories[1];
  const calculatedEstimate = currentAircraftData.hourlyRate * flightHours;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans antialiased selection:bg-[#202A36] selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section id="start" className="relative h-screen overflow-hidden">
        
        {/* VIDEO BACKGROUND LAYER */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full h-screen object-cover scale-105 filter brightness-[0.92] contrast-[1.05]"
          />
          
          {/* ANIMATED BACKGROUND OVERLAYS */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/60 via-transparent to-slate-900/10 pointer-events-none" />
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none animate-bg-pulse" />
          <div className="absolute bottom-1/3 -right-20 w-[30rem] h-[30rem] bg-indigo-100/40 rounded-full blur-3xl pointer-events-none animate-bg-pulse" style={{ animationDelay: '3s' }} />

          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute -top-40 left-1/3 w-1/2 h-[150%] bg-gradient-to-r from-transparent via-white/40 to-transparent transform -rotate-45 animate-float-slow" />
          </div>

          <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-gray-900/10 pointer-events-none" />
        </div>

        {/* CONTENT WRAPPER */}
        <div className="relative h-full flex flex-col z-10">
          
          {/* STICKY/NAVBAR */}
          <header className="w-full sticky top-0 z-40 transition-all duration-300">
            <nav className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between relative z-20">
              
              {/* BRAND NAME */}
              <a 
                href="#start" 
                onClick={(e) => { e.preventDefault(); handleNavClick('Start'); }}
                className="text-2xl font-semibold text-gray-900 tracking-tight transition-colors hover:text-gray-700"
              >
                SkyElite
              </a>

              {/* DESKTOP MENU ITEMS */}
              <div className="hidden md:flex items-center gap-8 bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/60 shadow-sm">
                {menuItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleNavClick(item)}
                    className={`text-base text-gray-900 hover:text-gray-700 transition-colors font-normal relative ${
                      activeTab === item ? 'font-semibold' : ''
                    }`}
                  >
                    {item}
                    {activeTab === item && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#202A36] rounded-full transition-colors" />
                    )}
                  </button>
                ))}
              </div>

              {/* ACTION BUTTON */}
              <div className="hidden md:block">
                <button
                  onClick={() => setActiveModal('Book Now')}
                  className="px-5 py-2.5 rounded-full text-white bg-[#202A36] hover:bg-[#1a2229] transition-colors font-medium text-sm shadow-md"
                >
                  Book Charter
                </button>
              </div>

              {/* MOBILE MENU TOGGLE BUTTON */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-gray-900 hover:text-gray-700 focus:outline-none transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-7 h-7 text-gray-900 transition-colors" />
                ) : (
                  <Menu className="w-7 h-7 text-gray-900 transition-colors" />
                )}
              </button>
            </nav>

            {/* MOBILE MENU DROPDOWN */}
            {mobileMenuOpen && (
              <div className="md:hidden absolute top-full left-0 right-0 px-6 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="max-w-md mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 p-6 flex flex-col gap-4">
                  {menuItems.map((item) => (
                    <button
                      key={item}
                      onClick={() => handleNavClick(item)}
                      className="text-left text-lg text-gray-900 hover:text-gray-700 transition-colors py-2 px-3 rounded-lg hover:bg-gray-100/60 font-medium flex items-center justify-between"
                    >
                      <span>{item}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  ))}
                  <div className="pt-2 border-t border-gray-200/60 flex flex-col gap-2">
                    <button 
                      onClick={() => { setMobileMenuOpen(false); setActiveModal('Book Now'); }}
                      className="w-full py-3 rounded-full text-white bg-[#202A36] hover:bg-[#1a2229] transition-colors font-medium text-center shadow-md"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            )}
          </header>

          {/* MAIN HERO CONTENT */}
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center px-4 -mt-80 max-w-4xl mx-auto flex flex-col items-center justify-center">
              
              <p className="text-sm font-semibold text-gray-600 tracking-wider mb-4 uppercase">
                PRIVATE JETS
              </p>

              <div className="flex flex-col items-center justify-center select-none">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-normal text-gray-500 leading-none tracking-tighter">
                  Premium.
                </h1>
                <h1 
                  className="text-6xl md:text-7xl lg:text-8xl font-normal leading-none tracking-tighter text-[#202A36] -mt-[12px]"
                >
                  Accessible.
                </h1>
              </div>

              <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl mx-auto font-normal mt-4">
                Your dedication deserves recognition.
              </p>

              <div className="flex items-center gap-4 justify-center">
                <button 
                  onClick={() => handleNavClick('Story')}
                  className="px-4 py-2 rounded-full bg-gray-300 text-gray-800 font-medium hover:bg-gray-400 transition-colors shadow-sm cursor-pointer"
                >
                  Discover
                </button>

                <button 
                  onClick={() => setActiveModal('Book Now')}
                  className="px-4 py-2 rounded-full text-white bg-[#202A36] hover:bg-[#1a2229] transition-colors font-medium shadow-sm cursor-pointer"
                >
                  Book Now
                </button>
              </div>

            </div>
          </main>

        </div>
      </section>

      {/* 2. STORY SECTION */}
      <section id="story" className="py-28 px-6 max-w-7xl mx-auto border-b border-gray-200">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          <div className="md:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-200/80 rounded-full text-xs font-semibold text-gray-700 uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Our Story</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight leading-tight">
              Redefining Private Aviation for the Modern Era
            </h2>
            
            <p className="text-gray-600 text-lg leading-relaxed font-normal">
              Founded on the belief that private jet charter should be transparent, effortless, and uncompromising, SkyElite bridges the gap between ultra-luxury craftsmanship and intelligent fleet dispatch.
            </p>

            <p className="text-gray-600 leading-relaxed">
              We eliminate traditional jet card markups and rigid long-term contracts. By pairing algorithmic route optimization with dedicated dual-captain crews, we deliver guaranteed flight availability with zero positioning surcharges.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-[#202A36]">15k+</p>
                <p className="text-xs text-gray-500 font-medium mt-1">Global Flights</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#202A36]">99.8%</p>
                <p className="text-xs text-gray-500 font-medium mt-1">On-Time Dispatch</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#202A36]">3 Hrs</p>
                <p className="text-xs text-gray-500 font-medium mt-1">Notice Guarantee</p>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 w-full grid grid-cols-2 gap-4">
            <div className="bg-gray-100 p-6 rounded-3xl space-y-4 border border-gray-200/80 shadow-sm flex flex-col justify-between h-64">
              <div className="p-3 bg-white w-fit rounded-2xl shadow-sm text-[#202A36]">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-xl text-gray-900">Safety First</h3>
                <p className="text-xs text-gray-600 mt-2">Dual captain-rated flight crews on every departure with ARG/US Platinum audit compliance.</p>
              </div>
            </div>

            <div className="bg-[#202A36] text-white p-6 rounded-3xl space-y-4 shadow-xl flex flex-col justify-between h-64">
              <div className="p-3 bg-white/10 w-fit rounded-2xl text-white">
                <Plane className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-xl text-white">Curated Fleet</h3>
                <p className="text-xs text-gray-300 mt-2">Modern aircraft fleet averaging under 4 years old, equipped with high-speed Starlink Wi-Fi.</p>
              </div>
            </div>

            <div className="col-span-2 bg-gradient-to-r from-gray-200 to-gray-100 p-6 rounded-3xl border border-gray-200 flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="font-semibold text-gray-900">Want to know more about our fleet?</h4>
                <p className="text-xs text-gray-600">Speak directly with an aviation strategy director.</p>
              </div>
              <button 
                onClick={() => setActiveModal('Book Now')}
                className="px-4 py-2 bg-[#202A36] text-white rounded-full text-xs font-semibold hover:bg-[#1a2229] transition-colors"
              >
                Contact Concierge
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. RATES SECTION */}
      <section id="rates" className="py-28 px-6 max-w-7xl mx-auto border-b border-gray-200">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-200/80 rounded-full text-xs font-semibold text-gray-700 uppercase tracking-wider">
            <DollarSign className="w-3.5 h-3.5" />
            <span>Transparent Rates</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight">
            Fixed Hourly Rates. Zero Surprises.
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Choose the aircraft category best suited for your journey. Enjoy fixed guaranteed hourly rates with transparent billing and zero repositioning fees.
          </p>
        </div>

        {/* FLEET CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {aircraftCategories.map((aircraft) => (
            <div 
              key={aircraft.id} 
              className={`rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between border ${
                selectedAircraft === aircraft.id 
                  ? 'bg-[#202A36] text-white border-[#202A36] shadow-xl scale-[1.02]' 
                  : 'bg-white text-gray-900 border-gray-200 hover:border-gray-400 shadow-sm'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
                    selectedAircraft === aircraft.id ? 'bg-white/10 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {aircraft.name}
                  </span>
                  <Plane className={`w-5 h-5 ${selectedAircraft === aircraft.id ? 'text-sky-300' : 'text-gray-400'}`} />
                </div>
                
                <h3 className="text-xl font-bold mb-1">{aircraft.models}</h3>
                <p className={`text-xs mb-6 ${selectedAircraft === aircraft.id ? 'text-gray-300' : 'text-gray-500'}`}>
                  {aircraft.desc}
                </p>

                <div className="space-y-2 text-xs mb-6 pt-4 border-t border-gray-200/20">
                  <div className="flex justify-between">
                    <span className="opacity-70">Capacity:</span>
                    <span className="font-semibold">{aircraft.passengers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Max Range:</span>
                    <span className="font-semibold">{aircraft.range}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Cruising Speed:</span>
                    <span className="font-semibold">{aircraft.speed}</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <span className="text-3xl font-extrabold">${aircraft.hourlyRate.toLocaleString()}</span>
                  <span className="text-xs opacity-70"> / hour</span>
                </div>
                <button
                  onClick={() => setSelectedAircraft(aircraft.id)}
                  className={`w-full py-2.5 rounded-full text-xs font-semibold transition-colors ${
                    selectedAircraft === aircraft.id 
                      ? 'bg-white text-[#202A36] hover:bg-gray-100' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {selectedAircraft === aircraft.id ? 'Selected Category' : 'Calculate Estimate'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* INTERACTIVE RATE ESTIMATOR TOOL */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-xl max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gray-100 rounded-xl text-[#202A36]">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Instant Trip Investment Estimator</h3>
                <p className="text-xs text-gray-500">Estimate your charter investment with zero obligation.</p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
              Guaranteed Pricing
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">Selected Jet Class</label>
              <select 
                value={selectedAircraft}
                onChange={(e) => setSelectedAircraft(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 text-sm font-semibold text-gray-900 outline-none focus:border-[#202A36]"
              >
                {aircraftCategories.map(a => (
                  <option key={a.id} value={a.id}>{a.name} (${a.hourlyRate}/hr)</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">
                Estimated Flight Hours ({flightHours} hrs)
              </label>
              <input 
                type="range" 
                min="1" 
                max="12" 
                value={flightHours} 
                onChange={(e) => setFlightHours(parseInt(e.target.value))}
                className="w-full accent-[#202A36] cursor-pointer mt-3"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">Passengers ({passengers} Guests)</label>
              <input 
                type="range" 
                min="1" 
                max="16" 
                value={passengers} 
                onChange={(e) => setPassengers(parseInt(e.target.value))}
                className="w-full accent-[#202A36] cursor-pointer mt-3"
              />
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold">Estimated Total Charter</p>
              <p className="text-3xl font-extrabold text-[#202A36]">
                ${calculatedEstimate.toLocaleString()} <span className="text-xs font-normal text-gray-500">USD</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">Includes crew, fuel, landing fees, and standard catering.</p>
            </div>

            <button 
              onClick={() => setActiveModal('Book Now')}
              className="px-6 py-3 rounded-full text-white bg-[#202A36] hover:bg-[#1a2229] transition-colors font-medium text-sm shadow-md flex items-center gap-2 whitespace-nowrap"
            >
              <span>Lock In This Rate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section id="benefits" className="py-28 px-6 max-w-7xl mx-auto border-b border-gray-200">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-200/80 rounded-full text-xs font-semibold text-gray-700 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Exclusive Privileges</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight">
            Designed Around Your Lifestyle
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Experience private travel engineered to minimize friction and maximize luxury at every touchpoint.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefitsList.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div 
                key={index} 
                className="bg-white p-8 rounded-3xl border border-gray-200/90 hover:border-gray-400 transition-all duration-300 shadow-sm hover:shadow-md space-y-4 group"
              >
                <div className="p-3.5 bg-gray-100 group-hover:bg-[#202A36] group-hover:text-white transition-colors duration-300 w-fit rounded-2xl text-[#202A36]">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{benefit.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section id="faq" className="py-28 px-6 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-200/80 rounded-full text-xs font-semibold text-gray-700 uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" />
            <span>Common Questions</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-base">
            Everything you need to know about booking, safety, and flying with SkyElite.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200 shadow-sm"
            >
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full p-6 text-left flex justify-between items-center gap-4 font-semibold text-lg text-gray-900 hover:text-gray-700 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${openFaqIndex === idx ? 'rotate-180 text-[#202A36]' : ''}`} />
              </button>

              {openFaqIndex === idx && (
                <div className="px-6 pb-6 pt-0 text-gray-600 text-sm leading-relaxed border-t border-gray-100 animate-in fade-in duration-200">
                  <p className="pt-4">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CONTACT CTA BANNER */}
        <div className="mt-16 bg-[#202A36] text-white p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">Have additional custom flight requirements?</h3>
            <p className="text-gray-300 text-sm">Our aviation concierge team is available 24/7 to assist with bespoke itineraries.</p>
          </div>
          <button 
            onClick={() => setActiveModal('Book Now')}
            className="px-6 py-3.5 bg-white text-[#202A36] hover:bg-gray-100 transition-colors rounded-full font-semibold text-sm whitespace-nowrap shadow-md flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Speak with Concierge</span>
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-200 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-xl font-semibold text-gray-900">SkyElite</p>
            <p className="text-xs text-gray-500">© 2026 SkyElite Aviation. All rights reserved.</p>
          </div>
          <div className="flex gap-6 text-sm text-gray-600">
            <a href="#start" onClick={(e) => { e.preventDefault(); handleNavClick('Start'); }} className="hover:text-gray-900">Start</a>
            <a href="#story" onClick={(e) => { e.preventDefault(); handleNavClick('Story'); }} className="hover:text-gray-900">Story</a>
            <a href="#rates" onClick={(e) => { e.preventDefault(); handleNavClick('Rates'); }} className="hover:text-gray-900">Rates</a>
            <a href="#benefits" onClick={(e) => { e.preventDefault(); handleNavClick('Benefits'); }} className="hover:text-gray-900">Benefits</a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); handleNavClick('FAQ'); }} className="hover:text-gray-900">FAQ</a>
          </div>
        </div>
      </footer>

      {/* INTERACTIVE BOOKING CHARTER MODAL */}
      {activeModal === 'Book Now' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-gray-100 relative">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="flex items-center gap-3 text-[#202A36]">
                <div className="p-3 bg-gray-100 rounded-2xl">
                  <Plane className="w-6 h-6 text-[#202A36]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Charter Your Private Jet</h3>
                  <p className="text-xs text-gray-500">SkyElite On-Demand Private Aviation</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-gray-600">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                    <label className="text-xs font-semibold text-gray-400 block mb-1">ORIGIN</label>
                    <input type="text" defaultValue="New York (TEB)" className="w-full bg-transparent font-medium text-gray-800 outline-none" />
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                    <label className="text-xs font-semibold text-gray-400 block mb-1">DESTINATION</label>
                    <input type="text" defaultValue="Geneva (GVA)" className="w-full bg-transparent font-medium text-gray-800 outline-none" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                    <label className="text-xs font-semibold text-gray-400 block mb-1">DATE</label>
                    <input type="date" defaultValue="2026-09-15" className="w-full bg-transparent font-medium text-gray-800 outline-none" />
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-200">
                    <label className="text-xs font-semibold text-gray-400 block mb-1">PASSENGERS</label>
                    <select className="w-full bg-transparent font-medium text-gray-800 outline-none">
                      <option>1-4 Guests</option>
                      <option>5-8 Guests</option>
                      <option>9-14 Guests</option>
                    </select>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => {
                  alert('Flight request submitted! A SkyElite aviation consultant will contact you in under 15 minutes.');
                  setActiveModal(null);
                }}
                className="w-full py-3.5 rounded-full text-white bg-[#202A36] hover:bg-[#1a2229] transition-colors font-medium flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Request Instant Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
