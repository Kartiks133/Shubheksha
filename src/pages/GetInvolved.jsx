import { useState } from 'react'
import { Heart, Users, Handshake, CheckCircle, Building, Globe } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const interests = [
  'Education & Tutoring',
  'Women Empowerment',
  'Health Camps',
  'Environment',
  'Social Welfare',
  'Event Organization',
  'Fundraising',
  'Digital & Tech Support',
]

export default function GetInvolved() {
  const [volunteerForm, setVolunteerForm] = useState({
    name: '', email: '', phone: '', interest: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => {
    setVolunteerForm({ ...volunteerForm, [e.target.name]: e.target.value })
  }

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page-enter pt-20">

      {/* ─── PAGE HERO ─── */}
      <section className="bg-gradient-to-br from-accent-600 via-accent-500 to-primary-600 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 right-20 w-48 h-48 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-5 left-20 w-32 h-32 border border-white rounded-full"></div>
        </div>
        <div className="relative max-w-3xl mx-auto px-4">
          <span className="inline-block bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Make a Difference
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
            Get Involved
          </h1>
          <p className="text-white/80 text-lg leading-relaxed">
            There are many ways to be part of the change. Volunteer your time, donate your resources, or partner with us for greater impact.
          </p>
        </div>
      </section>

      {/* ─── THREE PATHS ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Users, title: 'Volunteer', desc: 'Give your time and skills to create direct impact in communities.', color: 'from-primary-500 to-primary-700', bg: 'bg-primary-50', href: '#volunteer' },
              { icon: Heart, title: 'Donate', desc: 'Your financial support sustains our programs and expands our reach.', color: 'from-accent-400 to-accent-600', bg: 'bg-orange-50', href: '#donate' },
              { icon: Handshake, title: 'Partner', desc: 'Collaborate with us as an organization, school, or business for collective change.', color: 'from-sky-400 to-sky-600', bg: 'bg-sky-50', href: '#partner' },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                className={`${item.bg} rounded-2xl p-7 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block group`}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VOLUNTEER FORM ─── */}
      <section id="volunteer" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeader
            label="Join Our Team"
            title="Become a Volunteer"
            subtitle="Your time and skills can change lives. Fill out the form below and we'll connect with you."
          />

          {submitted ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-primary-100">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <CheckCircle className="w-10 h-10 text-primary-600" />
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                Thank You, {volunteerForm.name}!
              </h3>
              <p className="text-gray-500 leading-relaxed max-w-md mx-auto">
                We've received your volunteer registration. Our team will get back to you within 2-3 business days. Welcome to the Shubheksha family!
              </p>
              <button
                onClick={() => { setSubmitted(false); setVolunteerForm({ name: '', email: '', phone: '', interest: '' }) }}
                className="mt-6 text-primary-600 font-semibold hover:underline"
              >
                Register another volunteer →
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={volunteerForm.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition text-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={volunteerForm.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition text-gray-700"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={volunteerForm.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition text-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Area of Interest *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {interests.map(interest => (
                      <label
                        key={interest}
                        className={`cursor-pointer rounded-xl border-2 p-3 text-center text-sm font-medium transition-all duration-200 ${
                          volunteerForm.interest === interest
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 text-gray-600 hover:border-primary-300 hover:bg-primary-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="interest"
                          value={interest}
                          checked={volunteerForm.interest === interest}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        {interest}
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-xl font-bold text-base transition-all hover:shadow-lg"
                >
                  Register as Volunteer
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* ─── DONATE SECTION ─── */}
      <section id="donate" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <SectionHeader
            label="Make an Impact"
            title="Support Our Cause"
            subtitle="Every rupee donated goes directly toward our programs — educating children, empowering women, and supporting communities in need."
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              { amount: '₹500', impact: 'Provides school supplies for one child' },
              { amount: '₹1,000', impact: 'Covers health camp costs for a family' },
              { amount: '₹5,000', impact: 'Funds a skill training workshop' },
            ].map((item, i) => (
              <div key={i} className="bg-primary-50 border-2 border-primary-200 rounded-2xl p-6 hover:border-primary-500 hover:bg-primary-100 transition-all cursor-pointer group">
                <div className="text-3xl font-black text-primary-700 mb-2 group-hover:scale-110 transition-transform inline-block" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {item.amount}
                </div>
                <p className="text-gray-600 text-sm">{item.impact}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-accent-500 to-accent-700 rounded-3xl p-10 text-white">
            <Heart className="w-12 h-12 mx-auto mb-4 fill-white" />
            <h3 className="text-2xl font-black mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              Ready to Make a Difference?
            </h3>
            <p className="text-white/80 mb-6 max-w-md mx-auto">
              Contact us directly to donate via UPI, bank transfer, or cheque. All donations are acknowledged with receipts.
            </p>
            <a
              href="mailto:shubhekshafoundation1426@gmail.com?subject=Donation Inquiry"
              className="bg-white text-accent-600 px-10 py-4 rounded-full font-black text-base hover:bg-gray-100 transition-all hover:shadow-xl inline-block"
            >
              Contact Us to Donate
            </a>
            <p className="text-white/60 text-xs mt-4">Reach us at: shubhekshafoundation1426@gmail.com | 8318706024</p>
          </div>
        </div>
      </section>

      {/* ─── PARTNER SECTION ─── */}
      <section id="partner" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
                Collaborate With Us
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
                Partner With Shubheksha Foundation
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                We believe collaboration amplifies impact. Whether you're a school, corporate organization, government body, or another NGO — we welcome partnerships that align with our mission.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Together, we can design programs, share resources, and reach communities that neither of us could reach alone. Let's create change that matters.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Building, label: 'Corporate CSR' },
                  { icon: Globe, label: 'NGO Collaboration' },
                  { icon: Users, label: 'Schools & Colleges' },
                  { icon: Handshake, label: 'Government Bodies' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm">
                    <item.icon className="w-5 h-5 text-sky-600" />
                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-sky-600 to-sky-800 rounded-3xl p-10 text-white">
              <h3 className="text-2xl font-black mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
                Let's Connect
              </h3>
              <p className="text-white/80 mb-6 text-sm">Reach out to discuss how we can collaborate for a bigger, better impact.</p>
              <div className="space-y-4">
                <a
                  href="mailto:shubhekshafoundation1426@gmail.com?subject=Partnership Inquiry"
                  className="block w-full bg-white text-sky-700 py-3 rounded-xl font-bold text-center hover:bg-gray-100 transition-all"
                >
                  Email Us for Partnership
                </a>
                <a
                  href="tel:8318706024"
                  className="block w-full border-2 border-white/50 text-white py-3 rounded-xl font-bold text-center hover:bg-white/10 transition-all"
                >
                  Call: +91 8318706024
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
