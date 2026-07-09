import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, BadgeDollarSign } from "lucide-react";

interface TreatmentCardProps {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  duration: string;
  price: string;
}

export default function TreatmentCard({
  slug,
  title,
  category,
  image,
  duration,
  price,
}: TreatmentCardProps) {
  return (
    <article className="group overflow-hidden rounded-[32px] border border-rose-100 bg-white shadow-sm  hover:shadow-2xl">
      {/* Image */}

      <Link
        href={`/treatments/${slug}`}
        className="relative block overflow-hidden"
      >
        <div className="relative aspect-4/3">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width:768px)100vw,(max-width:1200px)50vw,33vw"
            className="object-cover "
          />
        </div>

        {/* Category */}

        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-rose-500 shadow-lg backdrop-blur-md">
          {category}
        </span>
      </Link>

      {/* Content */}

      <div className="p-5 sm:p-7">
        <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 transition-colors group-hover:text-rose-500">
          {title}
        </h3>

        {/* Meta */}

        <div className="mt-7 flex flex-wrap gap-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-neutral-700">
            <Clock3 size={16} className="text-rose-500" />
            {duration}
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-2 text-xs sm:px-4 sm:text-sm font-medium text-neutral-700">
            <BadgeDollarSign size={16} className="text-rose-500" />
            {price}
          </div>
        </div>

        {/* Divider */}

        <div className="my-6 h-px bg-linear-to-r from-transparent via-rose-200 to-transparent" />

        {/* CTA */}

        <Link
          href={`/treatments/${slug}`}
          className="inline-flex items-center gap-2 font-semibold text-rose-500 transition-all hover:gap-3"
        >
          Learn More
          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
