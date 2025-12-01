export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-yellow-400 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="text-3xl">🐝</div>
              <h1 className="text-2xl font-bold text-gray-800">Cleany Busy Bees</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#services" className="text-gray-700 hover:text-gray-900 font-medium">Services</a>
              <a href="#areas" className="text-gray-700 hover:text-gray-900 font-medium">Areas</a>
              <a href="#about" className="text-gray-700 hover:text-gray-900 font-medium">About</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900 font-medium">Contact</a>
            </nav>
            <button className="bg-gray-800 text-yellow-400 px-6 py-2 rounded-full font-semibold hover:bg-gray-700 transition">
              Get Quote
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-yellow-100 to-yellow-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="text-6xl mb-6">🐝</div>
            <h2 className="text-5xl font-bold text-gray-800 mb-6">
              Professional Cleaning Services Across Northern Ireland
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our busy bees are ready to make your home or business sparkle! 
              Reliable, thorough, and affordable cleaning solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 transition">
                📞 Call Now: 028 1234 5678
              </button>
              <button className="bg-gray-800 text-yellow-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-700 transition">
                📋 Free Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-yellow-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">🏠</div>
              <h4 className="text-2xl font-bold text-gray-800 mb-4">Domestic Cleaning</h4>
              <ul className="text-gray-600 space-y-2">
                <li>• Regular house cleaning</li>
                <li>• Deep cleaning</li>
                <li>• End of tenancy</li>
                <li>• After builders</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">🏢</div>
              <h4 className="text-2xl font-bold text-gray-800 mb-4">Commercial Cleaning</h4>
              <ul className="text-gray-600 space-y-2">
                <li>• Office cleaning</li>
                <li>• Retail spaces</li>
                <li>• Restaurants</li>
                <li>• Industrial units</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">✨</div>
              <h4 className="text-2xl font-bold text-gray-800 mb-4">Specialist Services</h4>
              <ul className="text-gray-600 space-y-2">
                <li>• Carpet cleaning</li>
                <li>• Window cleaning</li>
                <li>• Pressure washing</li>
                <li>• Post-construction</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Areas Covered */}
      <section id="areas" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center text-gray-800 mb-12">Areas We Cover</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              "Belfast", "Lisburn", "Newtownabbey", "Bangor",
              "Derry/Londonderry", "Newry", "Armagh", "Craigavon",
              "Antrim", "Ballymena", "Coleraine", "Larne",
              "Omagh", "Enniskillen", "Dungannon", "Cookstown"
            ].map((city, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow text-center hover:shadow-lg transition">
                <div className="text-2xl mb-2">📍</div>
                <p className="font-semibold text-gray-700">{city}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-yellow-400">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center text-gray-800 mb-12">Why Choose Cleany Busy Bees?</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🏆</div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">Fully Insured</h4>
              <p className="text-gray-700">Complete peace of mind</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">5-Star Rated</h4>
              <p className="text-gray-700">Hundreds of happy customers</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🌿</div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">Eco-Friendly</h4>
              <p className="text-gray-700">Green cleaning products</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💪</div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">Trained Team</h4>
              <p className="text-gray-700">Professional & reliable</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-12">Get Your Free Quote Today!</h3>
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-700 p-8 rounded-xl">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-4 py-3 rounded-lg text-gray-800 mb-6 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <textarea 
                placeholder="Tell us about your cleaning needs..." 
                rows={4}
                className="w-full px-4 py-3 rounded-lg text-gray-800 mb-6 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              ></textarea>
              <button className="w-full bg-yellow-400 text-gray-800 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition">
                🐝 Send Quote Request
              </button>
            </div>
            <div className="text-center mt-8">
              <p className="text-xl mb-2">📞 Call us: 028 1234 5678</p>
              <p className="text-xl">📧 Email: buzz@cleanybusybees.co.uk</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-yellow-400 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="text-2xl">🐝</div>
              <span className="text-xl font-bold">Cleany Busy Bees</span>
            </div>
            <p className="text-gray-400 mb-4">Serving Northern Ireland with pride since 2020</p>
            <div className="flex justify-center space-x-6 text-gray-400">
              <span>© 2024 Cleany Busy Bees</span>
              <span>•</span>
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
