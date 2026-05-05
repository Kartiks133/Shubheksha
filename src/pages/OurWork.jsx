import {
  GraduationCap, Heart, Stethoscope, Leaf, HandHeart,
  CheckCircle, ArrowRight
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'

const programs = [
  {
    icon: GraduationCap,
    title: 'Education & Literacy',
    description: 'We believe education is the most powerful tool for social transformation. Our programs focus on ensuring that every child, especially from underprivileged backgrounds, has access to quality learning.',
    points: [
      'Free tutoring and remedial classes for children',
      'Skill development and vocational training for youth',
      'Adult literacy programs for women and seniors',
      'Distribution of school supplies and scholarships',
    ],
    color: 'from-primary-500 to-primary-700',
    bg: 'bg-primary-50',
    border: 'border-primary-200',
    badge: 'bg-primary-100 text-primary-700',
    icon_bg: 'bg-gradient-to-br from-primary-500 to-primary-700',
  },
  {
    icon: Heart,
    title: 'Women Empowerment',
    description: 'Shubheksha Foundation is committed to building a world where every woman can live with dignity, confidence, and independence. Our programs address both awareness and practical skill-building.',
    points: [
      'Self-defense and safety awareness workshops',
      'Self-help groups and savings circles',
      'Skill training: tailoring, embroidery, food processing',
      'Legal awareness and rights education',
    ],
    color: 'from-pink-400 to-rose-600',
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    badge: 'bg-pink-100 text-pink-700',
    icon_bg: 'bg-gradient-to-br from-pink-400 to-rose-600',
  },
  {
    icon: Stethoscope,
    title: 'Health & Awareness',
    description: 'Access to healthcare information is a basic right. We organize health camps, awareness drives, and community programs to promote physical and mental well-being in underserved areas.',
    points: [
      'Free health check-up and medical camps',
      'Hygiene and sanitation awareness drives',
      'Maternal and child health programs',
      'Mental health awareness and counseling support',
    ],
    color: 'from-sky-400 to-sky-600',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    badge: 'bg-sky-100 text-sky-700',
    icon_bg: 'bg-gradient-to-br from-sky-400 to-sky-600',
  },
  {
    icon: Leaf,
    title: 'Environment',
    description: 'A healthy environment is essential for a healthy community. We engage volunteers and community members in preserving nature and building eco-awareness.',
    points: [
      'Tree plantation drives across Jhansi district',
      'Cleanliness and Swachh Bharat campaigns',
      'Awareness on waste segregation and recycling',
      'Community gardens and green spaces',
    ],
    color: 'from-teal-400 to-teal-700',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    badge: 'bg-teal-100 text-teal-700',
    icon_bg: 'bg-gradient-to-br from-teal-400 to-teal-700',
  },
  {
    icon: HandHeart,
    title: 'Social Welfare',
    description: 'When communities face hardship — whether from natural disasters, poverty, or social exclusion — Shubheksha Foundation steps in with immediate relief and long-term support.',
    points: [
      'Disaster relief and emergency aid distribution',
      'Community kitchens and food security programs',
      'Support for elderly and differently-abled individuals',
      'Rehabilitation assistance for vulnerable families',
    ],
    color: 'from-accent-400 to-accent-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    badge: 'bg-orange-100 text-accent-700',
    icon_bg: 'bg-gradient-to-br from-accent-400 to-accent-600',
  },
]

export default function OurWork() {
  return (
    <div className="page-enter pt-20">

      {/* ─── PAGE HERO ─── */}
      <section className="bg-gradient-to-br from-teal-700 via-primary-600 to-sky-700 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 right-20 w-48 h-48 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-5 left-20 w-32 h-32 border border-white rounded-full"></div>
        </div>
        <div className="relative max-w-3xl mx-auto px-4">
          <span className="inline-block bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Impact-Driven Programs
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Work
          </h1>
          <p className="text-white/80 text-lg leading-relaxed">
            From literacy camps to health drives, from tree plantations to women's empowerment — every program is a step toward a more just and compassionate world.
          </p>
        </div>
      </section>

      {/* ─── PROGRAMS ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {programs.map((program, i) => (
              <div
                key={i}
                className={`bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border ${program.border}`}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Image / Visual */}
                  <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className={`${program.bg} h-64 lg:h-full min-h-52 flex items-center justify-center p-10`}>
                      <div className="text-center">
                        <div className={`w-24 h-24 rounded-3xl ${program.icon_bg} flex items-center justify-center mx-auto mb-4 shadow-xl`}>
                          <program.icon className="w-12 h-12 text-white" />
                        </div>
                        <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${program.badge}`}>
                          Program #{i + 1}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-8 lg:p-10 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <h3 className="text-2xl md:text-3xl font-black text-gray-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {program.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{program.description}</p>
                    <ul className="space-y-3">
                      {program.points.map((point, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
                          <span className="text-gray-600 text-sm">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-primary-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Want to Support These Programs?
          </h2>
          <p className="text-white/80 mb-8">
            Every donation, every volunteer hour, every partnership helps us reach more people and create deeper change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/get-involved" className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full font-bold transition-all hover:shadow-xl inline-flex items-center gap-2">
              <Heart className="w-5 h-5 fill-white" />
              Donate Now
            </Link>
            <Link to="/get-involved" className="border-2 border-white/60 text-white hover:bg-white hover:text-primary-700 px-8 py-4 rounded-full font-bold transition-all inline-flex items-center gap-2">
              Volunteer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
