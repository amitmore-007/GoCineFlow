// Brand logo URLs — replace with Cloudinary URLs once uploaded
const brands = [
  { name: 'Bynder', logo: null },
  { name: 'Pernod Ricard', logo: null },
  { name: 'Zepto', logo: null },
  { name: 'Tata 1mg', logo: null },
  { name: 'Decathlon', logo: null },
  { name: 'Bynder', logo: null },
  { name: 'Pernod Ricard', logo: null },
]

function BrandItem({ brand }) {
  return (
    <div className="flex items-center justify-center px-10 shrink-0">
      {brand.logo ? (
        <img
          src={brand.logo}
          alt={brand.name}
          className="h-8 w-auto object-contain opacity-50 hover:opacity-100 transition-opacity duration-300"
        />
      ) : (
        <span className="text-white text-sm font-medium opacity-40 whitespace-nowrap tracking-wide">
          {brand.name}
        </span>
      )}
    </div>
  )
}

export default function Brands() {
  const allBrands = [...brands, ...brands, ...brands, ...brands]

  return (
    <section className="bg-black py-16 overflow-hidden border-t border-white/5">
      <p className="text-center text-base font-medium tracking-widest uppercase text-white/50 mb-10">
        Trusted by Creators &amp; Brands
      </p>

      <div className="relative flex overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)' }}>
        <div className="flex animate-marquee">
          {allBrands.map((brand, i) => (
            <BrandItem key={i} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  )
}
