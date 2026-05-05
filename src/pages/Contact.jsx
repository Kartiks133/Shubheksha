import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    lines: ['+91 8318706024', '+91 7355151599'],
    color: 'bg-primary-100 text-primary-600',
    href: 'tel:8318706024',
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['shubhekshafoundation1426@gmail.com'],
    color: 'bg-sky-100 text-sky-600',
    href: 'mailto:shubhekshafoundation1426@gmail.com',
  },
  {
    icon: MapPin,
    title: 'Address',
    lines: ['Jhansi, Uttar Pradesh', 'India — 284001'],
    color: 'bg-accent-100 text-accent-600',
    href: '#map',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Monday – Saturday', '9:00 AM – 6:00 PM'],
    color: 'bg-purple-100 text-purple-600',
    href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page-enter pt-20">

      {/* ─── PAGE HERO ─── */}
      <section className="bg-gradient-to-br from-sky-700 via-primary-700 to-teal-600 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 right-20 w-48 h-48 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-5 left-20 w-32 h-32 border border-white rounded-full"></div>
        </div>
        <div className="relative max-w-3xl mx-auto px-4">
          <span className="inline-block bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Reach Out
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
            Contact Us
          </h1>
          <p className="text-white/80 text-lg leading-relaxed">
            We'd love to hear from you. Whether you have questions, suggestions, or want to get involved — we're just a message away.
          </p>
        </div>
      </section>

      {/* ─── CONTACT INFO CARDS ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((info, i) => {
              const content = (
                <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100 h-full">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${info.color}`}>
                    <info.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">{info.title}</h4>
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-gray-500 text-sm leading-relaxed">{line}</p>
                  ))}
                </div>
              )

              return info.href ? (
                <a key={i} href={info.href} className="block">{content}</a>
              ) : (
                <div key={i}>{content}</div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── CONTACT FORM + MAP ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Form */}
            <div>
              <SectionHeader
                label="Send a Message"
                title="We'd Love to Hear From You"
                subtitle="Fill out the form below and we'll get back to you within 24 hours."
                center={false}
              />

              {submitted ? (
                <div className="bg-white rounded-3xl p-10 text-center shadow-sm border border-primary-100">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-black text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Message Sent!
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Thank you for reaching out, {form.name}. We'll respond within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                    className="mt-5 text-primary-600 font-semibold text-sm hover:underline"
                  >
                    Send another message →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 transition text-gray-700 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 transition text-gray-700 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 transition text-gray-700 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 transition text-gray-700 text-sm bg-white"
                    >
                      <option value="">Select a subject</option>
                      <option>Volunteer Inquiry</option>
                      <option>Donation / Funding</option>
                      <option>Partnership Proposal</option>
                      <option>Program Information</option>
                      <option>Media / Press</option>
                      <option>General Question</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us how we can help or how you'd like to be involved..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 transition text-gray-700 text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-xl font-bold text-base transition-all hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Map + Info */}
            <div className="space-y-6">
              {/* Map Placeholder */}
              <div id="map" className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                <div className="bg-gradient-to-br from-primary-100 to-sky-100 h-72 flex items-center justify-center relative">
                  {/* Simplified Map Visual */}
                  <div className="absolute inset-0 p-6">
                    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-green-200/60 to-sky-200/60 relative overflow-hidden">
                      {/* Grid lines */}
                      <div className="absolute inset-0 opacity-20">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className="absolute border-gray-400 border-dashed border" style={{ top: `${i * 25}%`, left: 0, right: 0 }}></div>
                        ))}
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className="absolute border-gray-400 border-dashed border" style={{ left: `${i * 25}%`, top: 0, bottom: 0 }}></div>
                        ))}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg animate-pulse">
                            <MapPin className="w-6 h-6 text-white fill-white" />
                          </div>
                          <div className="bg-white/90 backdrop-blur rounded-xl px-4 py-2 shadow-md">
                            <p className="font-bold text-gray-800 text-sm">Shubheksha Foundation</p>
                            <p className="text-gray-500 text-xs">Jhansi, Uttar Pradesh</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-gray-600 text-sm">
                    📍 <strong>Jhansi, Uttar Pradesh, India</strong>
                  </p>
                  <a
                    href="https://maps.google.com/?q=Jhansi,Uttar+Pradesh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-primary-600 font-semibold text-sm hover:underline"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 text-white">
                <h3 className="text-xl font-black mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>Quick Contact</h3>
                <div className="space-y-4">
                  <a href="tel:8318706024" className="flex items-center gap-3 group hover:opacity-80 transition">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-white/60 uppercase tracking-wider">Primary</p>
                      <p className="font-semibold">+91 8318706024</p>
                    </div>
                  </a>
                  <a href="tel:7355151599" className="flex items-center gap-3 hover:opacity-80 transition">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-white/60 uppercase tracking-wider">Secondary</p>
                      <p className="font-semibold">+91 7355151599</p>
                    </div>
                  </a>
                  <a href="mailto:shubhekshafoundation1426@gmail.com" className="flex items-center gap-3 hover:opacity-80 transition">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-white/60 uppercase tracking-wider">Email</p>
                      <p className="font-semibold text-sm break-all">shubhekshafoundation1426@gmail.com</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
