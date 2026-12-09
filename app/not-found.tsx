import Link from 'next/link'
import { Container } from '@/components/Container'

export default function NotFound() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-start justify-center gap-6 py-24">
      <h1 className="m-0 font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.1]">
        Page not found
      </h1>
      <p className="m-0 max-w-[560px] text-[17px] leading-[1.75]">
        Sorry, we couldn’t find the page you were looking for. It may have moved or no longer
        exists.
      </p>
      <Link href="/" className="btn-primary text-[17px]">
        Back to home
      </Link>
    </Container>
  )
}
