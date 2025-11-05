import { Link } from "react-router-dom"
import SecondaryCustomButton from "@/components/common/Button/SecondaryCustomButton"
import Hero from "./Hero"
  
export default function Home() {
  return (
    <>
    <section className="relative bg-linear-to-br from-primary to-primary/90 py-20 md:py-32 px-4 md:px-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 diagonal-stripe opacity-10"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-full mb-6 font-bold text-sm">
              VaxHub Platform
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Vaccine <span className="text-accent">Protection</span> Made Easy
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Schedule appointments, track your vaccination status, and chat with healthcare professionals. Everything
              you need for preventive health in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking">
              </Link>
              <Link to="/vaccine-center">
                <SecondaryCustomButton>
                  Đặt lịch {">"}
                </SecondaryCustomButton>
              </Link>
            </div>
          </div>

          <div className="hidden md:block relative h-96">
            <div className="absolute inset-0 bg-linear-to-br from-accent/20 to-transparent rounded-3xl"></div>
            <img
              src="https://samitivej-prod-new-website.s3.ap-southeast-1.amazonaws.com/public/uploads/center_hospital/94a98582f35aa01b4e8cdaf471ecbc9c.jpg"
              alt="Vaccine Center"
              width={400}
              height={400}
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>

      </div>
    </section>
    <Hero />
    </>
  )
}
