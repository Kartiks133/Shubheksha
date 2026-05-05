import { Heart, Eye, BookOpen, Shield, Handshake, Users, Star } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const values = [
  {
    icon: Heart,
    title: 'Compassion',
    description: 'We lead with empathy, treating every individual with dignity, respect, and genuine care.',
    color: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Transparency and honesty guide everything we do — from managing funds to running programs.',
    color: 'from-blue-400 to-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Handshake,
    title: 'Service',
    description: 'We believe in selfless service as a way of life, working tirelessly for community well-being.',
    color: 'from-primary-400 to-primary-600',
    bg: 'bg-primary-50',
  },
  {
    icon: Star,
    title: 'Empowerment',
    description: 'We don\'t just help — we build capacity, confidence, and independence in every person we work with.',
    color: 'from-accent-400 to-accent-600',
    bg: 'bg-orange-50',
  },
]

const team = [
  { name: 'Founder & President', role: 'Visionary Leadership', initials: 'SF' },
  { name: 'Program Director', role: 'Education & Outreach', initials: 'PD' },
  { name: 'Field Coordinator', role: 'Community Engagement', initials: 'FC' },
  { name: 'Women\'s Wing Lead', role: 'Empowerment Programs', initials: 'WW' },
  { name: 'Health Coordinator', role: 'Health & Awareness', initials: 'HC' },
  { name: 'Youth Volunteer Lead', role: 'Youth Mobilization', initials: 'YV' },
]

export default function About() {
  return (
    <div className="page-enter pt-20">

      {/* ─── PAGE HERO ─── */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-teal-600 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 border-2 border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white rounded-full opacity-30"></div>
        </div>
        <div className="relative max-w-3xl mx-auto px-4">
          <span className="inline-block bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Our Story
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
            Who We Are
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Born from a deep desire to serve — Shubheksha Foundation stands for the belief that every life has equal worth and potential.
          </p>
        </div>
      </section>

      {/* ─── OUR STORY ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block bg-primary-100 text-primary-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                From a Dream to a Movement
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Shubheksha Foundation was founded with a simple yet powerful conviction — that meaningful change begins with small, consistent acts of service. What started as a handful of passionate volunteers in Jhansi, Uttar Pradesh, has grown into a vibrant community of change-makers.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                Witnessing the struggles of underprivileged families — children missing school due to poverty, women lacking access to resources, communities without basic health awareness — our founders were moved to act. They believed that social upliftment wasn't just a goal; it was a responsibility.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, Shubheksha Foundation runs diverse programs in education, women empowerment, health awareness, environmental conservation, and social welfare — touching over 500 lives and counting.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary-50 rounded-2xl p-6 flex flex-col items-center text-center">
                <div className="text-4xl font-black text-primary-600 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>2020</div>
                <p className="text-sm text-gray-500">Year Founded</p>
              </div>
              <div className="bg-orange-50 rounded-2xl p-6 flex flex-col items-center text-center">
                <div className="text-4xl font-black text-accent-600 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>500+</div>
                <p className="text-sm text-gray-500">Lives Impacted</p>
              </div>
              <div className="bg-sky-50 rounded-2xl p-6 flex flex-col items-center text-center">
                <div className="text-4xl font-black text-sky-600 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>50+</div>
                <p className="text-sm text-gray-500">Active Volunteers</p>
              </div>
              <div className="bg-teal-50 rounded-2xl p-6 flex flex-col items-center text-center">
                <div className="text-4xl font-black text-teal-600 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>20+</div>
                <p className="text-sm text-gray-500">Programs Running</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MISSION & VISION ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Our Mission</h3>
                <p className="text-white/85 leading-relaxed text-base">
                  To empower marginalized communities through accessible education, health awareness, women empowerment, and social support — fostering dignity, self-reliance, and sustainable livelihoods for all.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-accent-500 to-accent-700 text-white rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Our Vision</h3>
                <p className="text-white/85 leading-relaxed text-base">
                  To build an inclusive, equitable, and sustainable society where every individual — regardless of gender, caste, or economic status — has equal access to opportunity, education, and a dignified life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CORE VALUES ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="What We Stand For"
            title="Our Core Values"
            subtitle="These values are not just words — they are the principles that guide every decision, every program, and every interaction."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <div key={i} className={`${val.bg} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${val.color} flex items-center justify-center mb-4 shadow-md`}>
                  <val.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {val.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="The People Behind the Work"
            title="Meet Our Team"
            subtitle="Our strength lies in our dedicated volunteers and team members who pour their heart into every program."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <span className="text-white font-black text-xl">{member.initials}</span>
                </div>
                <h4 className="font-bold text-gray-800 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{member.name}</h4>
                <p className="text-primary-600 text-sm font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
