import { Container } from '@/components/Container'
import { ContactForm } from '@/components/ContactForm'
import { Reveal } from '@/components/Reveal'
import { SITE } from '@/lib/site'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Contact Us | Talk to Our Team | IPJ London',
  description:
    'Ready to create your perfect home for work? Send us your project enquiry or any questions and our friendly team will be in touch. Contact IPJ London today.',
  path: '/contact',
  type: 'article',
})

const mapSrc =
  'https://maps.google.com/maps?q=IPJ%20London%2C%203-4%20Hardwick%20Street%2C%20London%20EC1R%204RB&z=15&output=embed'

export default function ContactPage() {
  return (
    <>
      <Container width="narrow" className="pt-16 lg:pt-24">
        <Reveal className="flex flex-col gap-8" direction="up">
          <h1 className="m-0 font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.1]">
            Contact Us
          </h1>
          <p className="m-0 max-w-[572px] text-[17px] leading-[1.75]">
            Ready to create your perfect home for work? Send us your project enquiry or any
            questions for our team.
          </p>
        </Reveal>
      </Container>

      <Container width="narrow" className="pt-14 lg:pt-[76px]">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:gap-[66px]">
          {/* Contact details + map */}
          <Reveal className="flex flex-col gap-10" direction="left">
            <div className="flex flex-col gap-5 text-[19px] leading-[1.45]">
              <div className="flex flex-col">
                <strong className="font-semibold">Phone:</strong>
                <a href={SITE.phoneHref} className="text-ink hover:text-green-600">
                  {SITE.phoneDisplay}
                </a>
              </div>
              <div className="flex flex-col">
                <strong className="font-semibold">Email:</strong>
                <a href={`mailto:${SITE.email}`} className="text-ink hover:text-green-600">
                  {SITE.email}
                </a>
              </div>
              <div className="flex flex-col">
                <strong className="font-semibold">Address:</strong>
                <address className="not-italic">
                  {SITE.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
            <iframe
              title="IPJ London location map"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full border-0"
            />
          </Reveal>

          {/* Enquiry form */}
          <Reveal direction="right">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </>
  )
}
