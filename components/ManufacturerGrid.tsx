import Image from 'next/image'
import { MANUFACTURERS } from '@/lib/manufacturers'

export function ManufacturerGrid() {
  return (
    <ul className="grid grid-cols-3 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-10 lg:gap-y-10 xl:grid-cols-8">
      {MANUFACTURERS.map((m) => (
        <li
          key={m.src}
          className="relative flex h-14 items-center justify-center sm:h-16"
        >
          <Image
            src={m.src}
            alt={m.name}
            fill
            quality={90}
            sizes="(max-width: 640px) 28vw, (max-width: 1024px) 22vw, (max-width: 1280px) 15vw, 150px"
            className="object-contain object-center"
          />
        </li>
      ))}
    </ul>
  )
}
