import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ArrowRight, Search, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useMemo } from "react"
import { vaccines } from "@/mocks/mockData"

const ITEMS_PER_PAGE = 6

export default function VaccinesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const filteredVaccines = useMemo(() => {
    return vaccines.filter(
      (vaccine) =>
        vaccine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vaccine.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vaccine.description.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [searchQuery])

  const totalPages = Math.ceil(filteredVaccines.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedVaccines = filteredVaccines.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (currentPage > 3) pages.push("...")

      const start = Math.max(2, currentPage - 1)
      const end = Math.min(totalPages - 1, currentPage + 1)

      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i)
      }

      if (currentPage < totalPages - 2) pages.push("...")
      pages.push(totalPages)
    }
    return pages
  }

  const pageNumbers = getPageNumbers()

  return (
    <main className="min-h-screen bg-white flex flex-col">

      {/* Hero Section */}
      <section className="bg-primary text-white py-12 md:py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-full mb-4 font-bold text-sm">
            Vaccine Gallery
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Vaccine Collection</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            Explore comprehensive vaccine information and book your appointment today
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="px-4 md:px-8 py-8 bg-white border-b border-primary/10">
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary/40 w-5 h-5" />
            <input
              type="text"
              placeholder="Search vaccines by name, category, or description..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              className="w-full pl-12 pr-4 py-3 bg-primary/5 border-2 border-primary/20 rounded-lg text-primary placeholder-primary/40 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          {filteredVaccines.length > 0 && (
            <p className="text-sm text-primary/60 mt-3">
              Found {filteredVaccines.length} vaccine{filteredVaccines.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
      </section>

      {/* Vaccines Grid */}
      <section className="flex-1 px-4 md:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          {paginatedVaccines.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {paginatedVaccines.map((vaccine) => (
                  <Link key={vaccine.id} to={`/vaccine-center/${vaccine.id}`}>
                    <div className="bg-white border-2 border-primary/10 rounded-2xl overflow-hidden hover:border-accent hover:shadow-lg transition-all h-full flex flex-col">
                      {/* Image */}
                      <div className="relative h-48 bg-linear-to-br from-accent/10 to-primary/5 overflow-hidden">
                        <img
                          src={vaccine.image || "/placeholder.svg"}
                          alt={vaccine.name}
                          width={300}
                          height={300}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-bold mb-2 w-fit">
                          ID: {vaccine.id}
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-2">{vaccine.name}</h3>
                        <p className="text-primary/60 text-sm mb-6 flex-1">{vaccine.description}</p>

                        {/* Button */}
                        <Button className="w-full pill-button bg-accent text-accent-foreground hover:bg-accent/90">
                          View Details
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 py-8">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="bg-primary text-white rounded-full p-2 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-1 bg-primary rounded-full px-4 py-2">
                    {pageNumbers.map((page, index) => (
                      <div key={index}>
                        {page === "..." ? (
                          <span className="px-2 text-white/60 font-medium">...</span>
                        ) : (
                          <button
                            onClick={() => setCurrentPage(page as number)}
                            className={`w-8 h-8 rounded-full font-bold transition-all ${
                              currentPage === page ? "bg-white text-primary" : "text-white hover:bg-white/10"
                            }`}
                          >
                            {page}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="bg-primary text-white rounded-full p-2 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-primary/60">No vaccines found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      </section>

    </main>
  )
}
