import author4 from '@/assets/images/author/4.jpg'
import Image, { StaticImageData } from 'next/image'

export type TestimonialType = {
  quote: string
  author: string
  role: string
  company: string
  image: StaticImageData
}

const testimonialData: TestimonialType = {
  quote:
    '“We switched our workshop finishing line to Goodfine wood stains and PU clear coats over two years ago. The grain clarity and finish depth on our solid teak furniture have been exceptional, and our finishing team loves the consistent drying times.”',
  author: 'Rameshwar Sharma',
  role: 'Production Director',
  company: 'Artisan Woodcraft & Fine Furniture, Jodhpur',
  image: author4,
}

const Testimonial = () => {
  return (
    <section className="relative size-full overflow-hidden py-16 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center text-primary mb-4">
            <span className="text-4xl font-serif">“</span>
          </div>
          <blockquote className="mb-8 text-xl sm:text-2xl font-medium text-default-950 font-serif leading-relaxed">
            {testimonialData.quote}
          </blockquote>
          <div className="inline-flex items-center gap-4 text-left">
            <Image src={testimonialData.image} alt={testimonialData.author} className="size-13 rounded-full object-cover border-2 border-primary/40 shadow-sm" />
            <div>
              <h3 className="text-base font-bold text-default-950">{testimonialData.author}</h3>
              <div className="text-xs text-default-500">
                {testimonialData.role} • <span className="text-primary font-medium">{testimonialData.company}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonial
