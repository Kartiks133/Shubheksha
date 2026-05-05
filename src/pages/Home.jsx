import { Link } from 'react-router-dom'
import {
  BookOpen, Heart, Leaf, Users, ShieldCheck, ArrowRight,
  GraduationCap, Stethoscope, HandHeart, Star
} from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import StatCounter from '../components/StatCounter'

const workCards = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Providing quality education and skill training to underprivileged children and youth across communities.',
    color: 'from-primary-500 to-primary-700',
    bg: 'bg-primary-50',
    accent: 'text-primary-600',
  },
  {
    icon: Heart,
    title: 'Women Empowerment',
    description: 'Raising awareness and building self-reliance among women through training, mentorship, and support.',
    color: 'from-pink-400 to-rose-600',
    bg: 'bg-pink-50',
    accent: 'text-pink-600',
  },
  {
    icon: Stethoscope,
    title: 'Health Awareness',
    description: 'Organizing health camps, hygiene drives, and medical awareness programs in rural areas.',
    color: 'from-sky-400 to-sky-600',
    bg: 'bg-sky-50',
    accent: 'text-sky-600',
  },
  {
    icon: Leaf,
    title: 'Environment',
    description: 'Tree plantations, cleanliness drives, and sustainability initiatives for a greener tomorrow.',
    color: 'from-teal-400 to-teal-700',
    bg: 'bg-teal-50',
    accent: 'text-teal-600',
  },
  {
    icon: HandHeart,
    title: 'Social Welfare',
    description: 'Disaster relief, community kitchens, and social support systems for those in need.',
    color: 'from-accent-400 to-accent-600',
    bg: 'bg-orange-50',
    accent: 'text-accent-600',
  },
]

export default function Home() {
  return (
    <div className="page-enter">

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-pattern">
        {/* Decorative circles */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary-400 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-sky-400 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-500 rounded-full opacity-5 blur-3xl"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white pt-24 pb-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-5 py-2 text-sm font-medium mb-8 animate-pulse-slow">
            <Star className="w-4 h-4 text-accent-400 fill-accent-400" />
            <span className="text-white/90">Empowering Communities Since 2026</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Small Steps,{' '}
            <span className="relative inline-block">
              <span className="text-accent-400">Big Change</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M0 8 Q75 2 150 8 Q225 14 300 8" stroke="#fb923c" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            Empowering communities through education, awareness, and social support.
            Together we build a more inclusive and compassionate society.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/get-involved" className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex items-center gap-2">
              <Heart className="w-5 h-5 fill-white" />
              Donate Now
            </Link>
            <Link to="/get-involved" className="border-2 border-white/60 text-white hover:bg-white hover:text-primary-700 px-8 py-4 rounded-full font-bold text-base transition-all duration-300 flex items-center gap-2">
              Get Involved
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="mt-20 flex flex-col items-center gap-2 opacity-60">
            <span className="text-xs text-white/60 tracking-widest uppercase">Scroll to explore</span>
            <div className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* ─── IMPACT STATS ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-10 md:p-14 shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
              <StatCounter value="50+" label="Lives Impacted" icon={Users} color="green" />
              <StatCounter value="7+" label="Volunteers" icon={Heart} color="orange" />
              <StatCounter value="18+" label="Programs in Mind" icon={ShieldCheck} color="blue" />
            </div>
          </div>
        </div>
      </section>

      {/* Override stat text to white */}
      <style>{`
        .bg-gradient-to-br .text-primary-600,
        .bg-gradient-to-br .text-sky-600,
        .bg-gradient-to-br .text-accent-600 {
          color: white !important;
        }
        .bg-gradient-to-br .text-gray-600 {
          color: rgba(255,255,255,0.75) !important;
        }
      `}</style>

      {/* ─── ABOUT PREVIEW ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Image placeholder */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary-200 to-primary-400 aspect-[4/3] flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <Users className="w-20 h-20 mx-auto mb-4 opacity-70" />
                  <p className="text-xl font-semibold opacity-80">Community. Compassion. Change.</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-accent-500 text-white rounded-2xl px-6 py-4 shadow-xl">
                <p className="text-2xl font-black">4+</p>
                <p className="text-xs font-medium">Years of Service</p>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-block bg-primary-100 text-primary-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-5 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                A Community Built on Compassion
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Shubheksha Foundation is a grassroots NGO working tirelessly to uplift marginalized communities in Uttar Pradesh. We believe that every individual deserves access to education, healthcare, and opportunity.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                From educating children to empowering women, from planting trees to providing disaster relief — our volunteers are present wherever there is a need. Our work is driven by empathy, sustained by integrity, and measured by impact.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['Education', 'Women Empowerment', 'Health Camps', 'Welfare Programs'].map(item => (
                  <div key={item} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    {item}
                  </div>
                ))}
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 bg-primary-600 text-white px-7 py-3 rounded-full font-bold hover:bg-primary-700 transition-all hover:shadow-lg">
                Learn Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OUR WORK PREVIEW ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="What We Do"
            title="Programs That Create Change"
            subtitle="We run focused programs across multiple sectors to create lasting, meaningful impact in communities across Uttar Pradesh."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {workCards.map((card, i) => (
              <div
                key={i}
                className={`${card.bg} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white group cursor-pointer`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-xl font-bold mb-2 ${card.accent}`} style={{ fontFamily: 'Playfair Display, serif' }}>
                  {card.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{card.description}</p>
              </div>
            ))}
            {/* View All Card */}
            <Link
              to="/our-work"
              className="rounded-2xl p-6 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center hover:border-primary-400 hover:bg-primary-50 transition-all duration-300 group"
            >
              <ArrowRight className="w-8 h-8 text-gray-400 group-hover:text-primary-600 mb-3 transition-colors" />
              <p className="font-bold text-gray-500 group-hover:text-primary-600 transition-colors">View All Programs</p>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-gradient-to-br from-accent-500 via-accent-600 to-accent-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <Heart className="w-14 h-14 mx-auto mb-5 fill-white opacity-90" />
          <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Be the reason someone smiles today.
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
            Your contribution, no matter how small, creates ripples of change that last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/get-involved"
              className="bg-white text-accent-600 px-10 py-4 rounded-full font-black text-lg hover:bg-gray-100 transition-all hover:shadow-xl hover:-translate-y-1"
            >
              Donate Now
            </Link>
            <Link
              to="/get-involved"
              className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-base hover:bg-white/10 transition-all"
            >
              Volunteer With Us
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS / QUOTE ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="text-8xl text-primary-200 font-serif leading-none mb-0">"</div>
          <blockquote className="text-2xl md:text-3xl text-gray-700 font-medium leading-relaxed -mt-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            The best way to find yourself is to lose yourself in the service of others.
          </blockquote>
          <p className="mt-6 text-gray-500 font-semibold">— Mahatma Gandhi</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/get-involved" className="inline-flex items-center gap-2 bg-primary-600 text-white px-7 py-3 rounded-full font-bold hover:bg-primary-700 transition-all">
              Join Our Mission <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
