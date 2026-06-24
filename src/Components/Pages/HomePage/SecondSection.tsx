import Image from "next/image";

export default function SecondSection() {
  return (
    <div className="pb-20 pt-6 px-4 lg:px-8">
      <section className="relative max-w-7xl mx-auto overflow-hidden rounded-xl shadow-lg border border-gray-100">
        <div className="relative w-full aspect-21/9 md:aspect-21/8">
          <Image
            src="/images/home/second-bg.png"
            alt="Uttara City"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwAJhANi5MjZPAAAAABJRU5ErkJggg=="
          />
        </div>

        <div className="absolute inset-0 z-10 flex items-center">
          <div className="px-8 md:pl-20 max-w-xl">
            <div className="mb-4">
              <p className="text-gray-600 font-semibold text-sm">
                Fast & Reliable
              </p>
              <div className="h-1 bg-primary w-25"></div>
            </div>

            <h2 className="text-2xl md:text-4xl lg:text-3xl font-bold leading-tight text-gray-900">
              Proudly Connecting <span className="text-primary">Uttara</span>
              <br />
              Powering a <span className="text-primary">Smarter Tomorrow</span>
            </h2>

            <p className="mt-4 text-sm md:text-base text-gray-700 max-w-md tracking-wide font-medium">
              Delivering ultra-fast fiber internet and smart network solutions
              for homes and businesses in Uttara.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
