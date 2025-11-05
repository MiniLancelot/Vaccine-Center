

import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Syringe, Shield, Clock, ChevronDown, ChevronUp, Info } from "lucide-react"
import { useParams } from "react-router-dom"
import { vaccines } from "@/mocks/mockData"
import { useState } from "react"


export default function VaccineDetailPage() {
  const { id } = useParams<{ id: string }>()
  const vaccine = vaccines.find(v => v.id === Number(id)) || vaccines[0]
  
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({
    preventable_diseases: false,
    schedule: false,
    side_effects: false,
    precautions: false,
    contraindications: false,
    compatibility: false,
    benefits: false,
    whoShouldGet: false,
  })

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">

      {/* Header with Back Button */}
      <div className="bg-primary text-white px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <Link to="/vaccine-center" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-6">
            <ArrowLeft className="w-5 h-5" />
            Back to Vaccines
          </Link>
        </div>
      </div>

      {/* Hero Section - Adapted from Character Detail Reference */}
      <div className="relative bg-gradient-to-b from-primary/5 to-white px-4 md:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            {/* Large Image - Left Side */}
            <div className="flex items-center justify-center order-2 md:order-1">
              <div className="bg-gradient-to-br from-accent/10 to-primary/5 rounded-3xl p-8 w-full aspect-square flex items-center justify-center">
                <img
                  src={vaccine.image || "/placeholder.svg"}
                  alt={vaccine.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>

            {/* Title and Info - Right Side */}
            <div className="order-1 md:order-2">
              <div className="inline-block bg-accent text-primary px-4 py-2 rounded-full mb-4 font-bold text-sm">
                {vaccine.category}
              </div>

              <h1 className="text-5xl font-bold text-primary mb-2">{vaccine.name}</h1>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                  <span className="text-xs font-medium text-primary/60">Manufacturer:</span>
                  <span className="font-bold text-primary">{vaccine.manufacturer}</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full">
                  <span className="text-xs font-medium text-primary/60">Effectiveness:</span>
                  <span className="font-bold text-accent">{vaccine.effectiveness}</span>
                </div>
              </div>

              {/* Large Tagline */}
              <p className="text-xl text-primary/80 leading-relaxed mb-8 max-w-3xl">{vaccine.overview}</p>

              {/* Description Paragraphs */}
              <p className="text-primary/70 leading-relaxed max-w-3xl mb-8">{vaccine.description}</p>

              {/* CTA Button */}
              <Link to="/booking">
                <Button className="bg-accent text-primary hover:bg-accent/90 text-lg font-semibold py-6 px-8 rounded-full">
                  Book Your Appointment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Key Information Grid */}
      <div className="px-4 md:px-8 py-12 bg-gradient-to-r from-accent/5 to-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="p-6 bg-white rounded-2xl border-2 border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <Syringe className="w-5 h-5 text-accent" />
                <span className="text-xs font-medium text-primary/60">Doses Required</span>
              </div>
              <p className="text-2xl font-bold text-primary">{vaccine.doses}</p>
            </div>

            <div className="p-6 bg-white rounded-2xl border-2 border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-accent" />
                <span className="text-xs font-medium text-primary/60">Interval</span>
              </div>
              <p className="text-lg font-bold text-primary">{vaccine.interval}</p>
            </div>

            <div className="p-6 bg-white rounded-2xl border-2 border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-xs font-medium text-primary/60">Age Group</span>
              </div>
              <p className="text-sm font-bold text-primary">{vaccine.age_recommendations}</p>
            </div>

            <div className="p-6 bg-white rounded-2xl border-2 border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-5 h-5 text-accent" />
                <span className="text-xs font-medium text-primary/60">Storage</span>
              </div>
              <p className="text-xs font-bold text-primary">{vaccine.storage_requirements}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Medical Information - Accordion Style */}
      <div className="px-4 md:px-8 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-black mb-8 text-center">Detailed Medical Information</h2>
          
          <div className="space-y-4">
            {/* Preventable Diseases */}
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSection('preventable_diseases')}
                className="w-full flex items-center justify-between p-4 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-black text-white px-3 py-1 rounded font-bold text-sm">
                    RULE.
                  </div>
                  <span className="font-bold text-black text-lg">Preventable Diseases</span>
                </div>
                {openSections.preventable_diseases ? (
                  <ChevronUp className="w-6 h-6 text-black" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-black" />
                )}
              </button>
              {openSections.preventable_diseases && (
                <div className="bg-gray-800 p-6 text-gray-300">
                  <div className="space-y-3">
                    {vaccine.preventable_diseases.map((disease, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="font-bold text-white">{idx + 1}.</span>
                        <span>{disease}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Vaccination Schedule */}
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSection('schedule')}
                className="w-full flex items-center justify-between p-4 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-black text-white px-3 py-1 rounded font-bold text-sm">
                    RULE.
                  </div>
                  <span className="font-bold text-black text-lg">Vaccination Schedule</span>
                </div>
                {openSections.schedule ? (
                  <ChevronUp className="w-6 h-6 text-black" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-black" />
                )}
              </button>
              {openSections.schedule && (
                <div className="bg-gray-800 p-6 text-gray-300">
                  <div className="space-y-3">
                    {vaccine.schedule.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="font-bold text-white">{idx + 1}.</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Side Effects */}
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSection('side_effects')}
                className="w-full flex items-center justify-between p-4 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-black text-white px-3 py-1 rounded font-bold text-sm">
                    RULE.
                  </div>
                  <span className="font-bold text-black text-lg">Common Side Effects</span>
                </div>
                {openSections.side_effects ? (
                  <ChevronUp className="w-6 h-6 text-black" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-black" />
                )}
              </button>
              {openSections.side_effects && (
                <div className="bg-gray-800 p-6 text-gray-300">
                  <div className="space-y-3">
                    {vaccine.side_effects.map((effect, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="font-bold text-white">{idx + 1}.</span>
                        <span>{effect}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Precautions */}
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSection('precautions')}
                className="w-full flex items-center justify-between p-4 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-black text-white px-3 py-1 rounded font-bold text-sm">
                    RULE.
                  </div>
                  <span className="font-bold text-black text-lg">Precautions</span>
                </div>
                {openSections.precautions ? (
                  <ChevronUp className="w-6 h-6 text-black" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-black" />
                )}
              </button>
              {openSections.precautions && (
                <div className="bg-gray-800 p-6 text-gray-300">
                  <div className="space-y-3">
                    {vaccine.precautions.map((precaution, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="font-bold text-white">{idx + 1}.</span>
                        <span>{precaution}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Contraindications */}
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSection('contraindications')}
                className="w-full flex items-center justify-between p-4 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-black text-white px-3 py-1 rounded font-bold text-sm">
                    RULE.
                  </div>
                  <span className="font-bold text-black text-lg">Contraindications</span>
                </div>
                {openSections.contraindications ? (
                  <ChevronUp className="w-6 h-6 text-black" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-black" />
                )}
              </button>
              {openSections.contraindications && (
                <div className="bg-gray-800 p-6 text-gray-300">
                  <div className="space-y-3">
                    {vaccine.contraindications.map((contra, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="font-bold text-white">{idx + 1}.</span>
                        <span>{contra}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Benefits */}
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSection('benefits')}
                className="w-full flex items-center justify-between p-4 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-black text-white px-3 py-1 rounded font-bold text-sm">
                    RULE.
                  </div>
                  <span className="font-bold text-black text-lg">Benefits</span>
                </div>
                {openSections.benefits ? (
                  <ChevronUp className="w-6 h-6 text-black" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-black" />
                )}
              </button>
              {openSections.benefits && (
                <div className="bg-gray-800 p-6 text-gray-300">
                  <div className="space-y-3">
                    {vaccine.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="font-bold text-white">{idx + 1}.</span>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Who Should Get */}
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSection('whoShouldGet')}
                className="w-full flex items-center justify-between p-4 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-black text-white px-3 py-1 rounded font-bold text-sm">
                    RULE.
                  </div>
                  <span className="font-bold text-black text-lg">Who Should Get This Vaccine</span>
                </div>
                {openSections.whoShouldGet ? (
                  <ChevronUp className="w-6 h-6 text-black" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-black" />
                )}
              </button>
              {openSections.whoShouldGet && (
                <div className="bg-gray-800 p-6 text-gray-300">
                  <div className="space-y-3">
                    {vaccine.whoShouldGet.map((person, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="font-bold text-white">{idx + 1}.</span>
                        <span>{person}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Compatibility */}
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSection('compatibility')}
                className="w-full flex items-center justify-between p-4 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-black text-white px-3 py-1 rounded font-bold text-sm">
                    RULE.
                  </div>
                  <span className="font-bold text-black text-lg">Compatibility with Other Vaccines</span>
                </div>
                {openSections.compatibility ? (
                  <ChevronUp className="w-6 h-6 text-black" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-black" />
                )}
              </button>
              {openSections.compatibility && (
                <div className="bg-gray-800 p-6 text-gray-300">
                  <p className="leading-relaxed">{vaccine.compatibility_with_other_vaccines}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

    </main>
  )
}
