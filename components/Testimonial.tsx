import type { SiteData } from '@/types'

export default function Testimonial({ testimonial }: { testimonial: SiteData['testimonial'] }) {
  return (
    <section className="py-20 bg-white">
      <div className="container-fw">
        <div
          className="rounded-[32px] p-10 md:p-14 text-white shadow-heavy"
          style={{ background: 'linear-gradient(135deg, #0f1f33, #172f4d)' }}
        >
          <blockquote className="font-serif text-3xl md:text-4xl leading-snug mb-5">
            {testimonial.quote}
          </blockquote>
          <p className="text-slate-300 text-sm">{testimonial.attribution}</p>
        </div>
      </div>
    </section>
  )
}
