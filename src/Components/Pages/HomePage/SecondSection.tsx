import Image from "next/image";

export default function SecondSection() {
  return (
    <div className="pb-12 lg:pb-20 pt-6 px-4 lg:px-8">
      <section className="relative max-w-7xl mx-auto overflow-hidden rounded-xl shadow-lg border border-gray-100">
        {/* Image Container with Responsive Aspect Ratio */}
        <div className="relative w-full aspect-16/10 sm:aspect-video md:aspect-21/9 lg:aspect-21/8">
          <Image
            src="/images/home/second-bg.png"
            alt="Uttara City"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwAJhANi5MjZPAAAAABJRU5ErkJggg=="
            priority
          />
        </div>

        {/* Gradient Overlay - Strong on mobile, fades on desktop right */}
        <div className="absolute inset-0 bg-linear-to-r from-white via-white/95 to-white/30 sm:via-white/90 sm:to-white/10 md:via-white/80 md:to-transparent" />

        {/* Bottom fade for extra readability */}
        <div className="absolute inset-0 bg-linear-to-t from-white/40 via-transparent to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="w-full px-5 sm:px-8 md:px-12 lg:px-20">
            <div className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xl">
              {/* Label */}
              <div className="mb-3 sm:mb-4">
                <p className="text-gray-600 font-semibold text-xs sm:text-sm">
                  Fast & Reliable
                </p>
                <div className="h-0.75 bg-primary w-8 sm:w-10 mt-1.5 rounded-full" />
              </div>

              {/* Heading */}
              <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-gray-900">
                Proudly Connecting <span className="text-primary">Uttara</span>
                <br className="block" />
                <span className="sm:hidden"> </span>
                Powering a{" "}
                <span className="text-primary">Smarter Tomorrow</span>
              </h2>

              {/* Description */}
              <p className="mt-2 sm:mt-4 text-xs sm:text-sm md:text-base text-gray-700 max-w-xs sm:max-w-md tracking-wide font-medium leading-relaxed">
                Delivering ultra-fast fiber internet and smart network solutions
                for homes and businesses in Uttara.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
