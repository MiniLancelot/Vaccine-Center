import { Calendar, MessageCircle, Shield, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Calendar,
    title: "Easy Booking",
    description: "Schedule your vaccination appointment in just a few clicks",
  },
  {
    icon: Shield,
    title: "Health Tracking",
    description: "Keep track of your vaccination status and health records",
  },
  {
    icon: MessageCircle,
    title: "Expert Chat",
    description: "Chat with healthcare professionals and get answers instantly",
  },
  {
    icon: TrendingUp,
    title: "Real-time Updates",
    description: "Get latest vaccine information and health recommendations",
  },
]

export default function Hero() {
  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Why Choose VaxHub?</h2>
          <p className="text-xl text-primary/60 max-w-2xl mx-auto">
            A comprehensive platform designed for your health needs
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="bg-linear-to-br from-accent/5 to-transparent p-8 rounded-2xl border border-accent/10 hover:border-accent/30 transition"
              >
                <div className="bg-accent text-accent-foreground p-3 rounded-lg w-fit mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
                <p className="text-primary/60">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
