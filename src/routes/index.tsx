import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: LuckyPennysWebsite,
})

const vehicleTypes: Record<string, number> = {
  'Small Car': 0,
  Sedan: 25,
  SUV: 35,
  Truck: 40,
  Van: 50,
}

const detailPackages = [
  {
    title: 'Express Wash',
    basePrice: 80,
    price: '$80 - $130',
    timeEstimate: '30 min – 1 hour',
    features: [
      'Exterior hand wash',
      'Wheel + tire cleaning',
      'Quick vacuum',
      'Window cleaning',
    ],
  },
  {
    title: 'Interior Refresh',
    basePrice: 150,
    price: '$150 - $200',
    timeEstimate: '1 – 1.5 hours',
    features: [
      'Deep vacuum',
      'Dashboard + console wipe down',
      'Door jamb cleaning',
      'Interior window clean',
    ],
  },
  {
    title: 'Standard Detail',
    basePrice: 225,
    price: '$225 - $275',
    popular: true,
    timeEstimate: '2 – 2.5 hours',
    features: [
      'Deep interior clean',
      'Spot shampoo treatment',
      'Clay bar exterior',
      'Door jambs + vents',
    ],
  },
  {
    title: 'Full Luxury Detail',
    basePrice: 360,
    price: '$360 - $410',
    timeEstimate: '2.5 – 3.5 hours',
    features: [
      'Heavy interior cleaning',
      'Full stain extraction',
      'Exterior decontamination',
      'Wax + Paint Protection',
    ],
  },
  {
    title: 'Couples Package',
    basePrice: 425,
    bundleCars: 2,
    price: '$425 - $505',
    timeEstimate: '~4 hours',
    features: [
      '2 Standard Details',
      'Discounted combined pricing',
      'High End scheduling',
      'Perfect for households',
    ],
  },
  {
    title: 'Family Fleet Package',
    basePrice: 675,
    bundleCars: 3,
    price: '$675 - $825',
    timeEstimate: '5 – 6 hours',
    features: [
      '3 vehicle detail package',
      'Interior + exterior service',
      'Priority scheduling',
      'Best value package',
    ],
  },
]

type Package = (typeof detailPackages)[number]

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

function LuckyPennysWebsite() {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
  const [vehicleSelections, setVehicleSelections] = useState<string[]>([])
  const [bookingStep, setBookingStep] = useState<'quote' | 'form'>('quote')
  const [bookingFields, setBookingFields] = useState({ name: '', email: '', phone: '' })
  const [submitted, setSubmitted] = useState(false)

  const openBooking = (pkg: Package) => {
    setSelectedPackage(pkg)
    setVehicleSelections(Array(pkg.bundleCars || 1).fill('Small Car'))
    setBookingStep('quote')
    setBookingFields({ name: '', email: '', phone: '' })
    setSubmitted(false)
  }

  const closeModal = () => {
    setSelectedPackage(null)
    setBookingStep('quote')
    setBookingFields({ name: '', email: '', phone: '' })
    setSubmitted(false)
  }

  const calculatePrice = () => {
    if (!selectedPackage) return 0
    let total = selectedPackage.basePrice
    vehicleSelections.forEach((vehicle) => {
      total += vehicleTypes[vehicle] || 0
    })
    return total
  }

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedPackage) return

    const vehicleSummary = vehicleSelections
      .map((v, i) => `Vehicle ${i + 1}: ${v}`)
      .join(', ')

    await fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({
        'form-name': 'booking',
        name: bookingFields.name,
        email: bookingFields.email,
        phone: bookingFields.phone,
        package: selectedPackage.title,
        vehicles: vehicleSummary,
        'estimated-total': `$${calculatePrice()}`,
        subject: `New Booking Request — ${selectedPackage.title}`,
      }),
    })
    setSubmitted(true)
  }

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-1 border-b border-yellow-700/30 sticky top-0 bg-black/90 backdrop-blur z-50">
        <div className="flex items-center">
          <img
            src="/LuckyPennysLogo.svg"
            alt="Lucky Penny's Signature Auto Care Logo"
            className="h-28 w-auto object-contain drop-shadow-xl"
          />
        </div>

        <nav className="hidden md:flex gap-8 text-sm tracking-wide uppercase">
          <a href="#services" className="hover:text-yellow-400 transition">
            Services
          </a>
          <a href="#about" className="hover:text-yellow-400 transition">
            About
          </a>
          <a href="#contact" className="hover:text-yellow-400 transition">
            Contact
          </a>
        </nav>

        <button
          onClick={scrollToServices}
          className="bg-yellow-400 text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
        >
          Book Now
        </button>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="h-[85vh] bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop')",
          }}
        >
          <div className="max-w-3xl px-10">
            <p className="uppercase tracking-[0.4em] text-yellow-400 mb-4 text-sm">
              Premium Mobile Detailing
            </p>

            <h2 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
              Treat Your Car <br />
              <span className="text-yellow-400 italic font-serif">
                Like Lucky.
              </span>
            </h2>

            <p className="text-lg text-gray-300 max-w-xl mb-8 leading-relaxed">
              Professional detailing services in Eagle, Idaho. Luxury-level
              care, pristine finishes, and attention to every detail.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button
                onClick={scrollToServices}
                className="bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
              >
                Book a Detail
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-yellow-400 text-sm mb-3">
            One-Time Details
          </p>
          <h3 className="text-5xl font-bold">Choose Your Detail</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {detailPackages.map((pkg) => (
            <div
              key={pkg.title}
              className={`relative border rounded-3xl p-8 transition hover:-translate-y-2 hover:shadow-2xl ${
                pkg.popular
                  ? 'border-yellow-400 shadow-yellow-400/20 shadow-2xl'
                  : 'border-yellow-700/30'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-5 right-5 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}

              <h4 className="text-3xl font-bold mb-3">{pkg.title}</h4>

              <p className="text-5xl font-black text-yellow-400 mb-2">
                {pkg.price}
              </p>

              <p className="text-gray-400 text-sm mb-8">
                ⏱ {pkg.timeEstimate}
              </p>

              <ul className="space-y-4 text-gray-300 mb-10">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="text-yellow-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => openBooking(pkg)}
                className="w-full bg-yellow-400 text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
              >
                Get Quote
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Quote / Booking Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-950 border border-yellow-400/30 rounded-3xl p-8 w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold text-yellow-400">
                  {selectedPackage.title}
                </h3>
                <p className="text-gray-400 mt-2">
                  {bookingStep === 'quote'
                    ? `Select your vehicle type${selectedPackage.bundleCars ? 's' : ''}`
                    : 'Enter your contact details'}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="text-white text-3xl hover:text-yellow-400"
              >
                ×
              </button>
            </div>

            {bookingStep === 'quote' && (
              <>
                <div className="space-y-5 mb-8">
                  {vehicleSelections.map((vehicle, index) => (
                    <div key={index}>
                      <label className="block mb-2 text-yellow-400 font-semibold">
                        Vehicle {index + 1}
                      </label>
                      <select
                        value={vehicle}
                        onChange={(e) => {
                          const updated = [...vehicleSelections]
                          updated[index] = e.target.value
                          setVehicleSelections(updated)
                        }}
                        className="w-full bg-black border border-yellow-400/30 rounded-2xl px-5 py-5 text-lg text-white appearance-none cursor-pointer"
                      >
                        {Object.keys(vehicleTypes).map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>

                <div className="bg-black border border-yellow-400/20 rounded-3xl p-6 mb-6 text-center">
                  <p className="text-gray-400 mb-2">Estimated Total</p>
                  <h4 className="text-5xl font-black text-yellow-400">
                    ${calculatePrice()}
                  </h4>
                  <p className="text-gray-400 mt-3 text-sm">
                    Estimated time: <span className="text-white font-semibold">{selectedPackage.timeEstimate}</span>
                  </p>
                </div>

                <button
                  onClick={() => setBookingStep('form')}
                  className="w-full bg-yellow-400 text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
                >
                  Continue to Booking
                </button>
              </>
            )}

            {bookingStep === 'form' && !submitted && (
              <form onSubmit={handleBookingSubmit}>
                <input type="hidden" name="form-name" value="booking" />

                <div className="bg-black border border-yellow-400/20 rounded-3xl p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-yellow-400 font-semibold">{selectedPackage.title}</p>
                      <p className="text-gray-400 text-sm">
                        {vehicleSelections.map((v, i) => `${v}${i < vehicleSelections.length - 1 ? ', ' : ''}`)}
                      </p>
                    </div>
                    <p className="text-2xl font-black text-yellow-400">${calculatePrice()}</p>
                  </div>
                </div>

                <div className="space-y-5 mb-8">
                  <div>
                    <label className="block mb-2 text-yellow-400 font-semibold">Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={bookingFields.name}
                      onChange={(e) => setBookingFields({ ...bookingFields, name: e.target.value })}
                      className="w-full bg-black border border-yellow-400/30 rounded-2xl px-4 py-4 text-white placeholder-gray-500"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-yellow-400 font-semibold">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={bookingFields.email}
                      onChange={(e) => setBookingFields({ ...bookingFields, email: e.target.value })}
                      className="w-full bg-black border border-yellow-400/30 rounded-2xl px-4 py-4 text-white placeholder-gray-500"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-yellow-400 font-semibold">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={bookingFields.phone}
                      onChange={(e) => setBookingFields({ ...bookingFields, phone: e.target.value })}
                      className="w-full bg-black border border-yellow-400/30 rounded-2xl px-4 py-4 text-white placeholder-gray-500"
                      placeholder="(208) 555-1234"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setBookingStep('quote')}
                    className="flex-1 border border-yellow-400/30 text-white py-4 rounded-2xl font-bold hover:border-yellow-400 transition"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] bg-yellow-400 text-black py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
                  >
                    Submit Booking
                  </button>
                </div>
              </form>
            )}

            {bookingStep === 'form' && submitted && (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">✓</div>
                <h4 className="text-2xl font-bold text-yellow-400 mb-3">Booking Request Sent!</h4>
                <p className="text-gray-300 mb-6">
                  We'll review your request and get back to you shortly at {bookingFields.email}.
                </p>
                <button
                  onClick={closeModal}
                  className="bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* About */}
      <section id="about" className="py-24 px-8 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-yellow-400 text-sm mb-3">
              About Us
            </p>
            <h3 className="text-5xl font-bold mb-6">
              Luxury-Level Care for Every Vehicle
            </h3>
            <p className="text-gray-300 leading-relaxed text-lg mb-6">
              Lucky Penny's Signature Auto Care was built on a passion
              for clean vehicles, attention to detail, and high quality
              service. Based in the Eagle area, we focus on delivering
              luxury level detailing with professional results and a
              personal touch. Every vehicle is treated with care,
              precision, and pride because great detailing is more
              than a wash, it's restoration.
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1520031441872-265e4ff70366?q=80&w=2070&auto=format&fit=crop"
              alt="G-Wagon covered in car wash soap"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-yellow-700/20 py-16 px-8"
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-yellow-400 text-sm mb-3">
            Contact Us
          </p>
          <h3 className="text-4xl font-bold text-white mb-8">Get In Touch</h3>
          <div className="flex justify-center mb-8">
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">Email</p>
              <a href="mailto:booking@luckypennysautocare.com" className="text-yellow-400 text-lg font-semibold hover:underline">
                booking@luckypennysautocare.com
              </a>
            </div>
          </div>
          <div className="mb-8">
            <p className="text-gray-400 text-sm uppercase tracking-wide mb-3">Follow Us</p>
            <div className="flex justify-center gap-6">
              <a
                href="https://www.facebook.com/LuckyPennysAutoCare"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-yellow-400 transition"
                aria-label="Facebook"
              >
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/LuckyPennysAutoCare"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-yellow-400 transition"
                aria-label="Instagram"
              >
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@LuckyPennysAutoCare"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-yellow-400 transition"
                aria-label="TikTok"
              >
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
            </div>
            <p className="text-gray-400 text-sm mt-2">@LuckyPennysAutoCare</p>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 Lucky Penny's Signature Auto Care. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
