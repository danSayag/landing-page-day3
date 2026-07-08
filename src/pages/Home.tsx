import Hero from '../components/Hero'
import Companies from '../components/Companies'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'
import Reveal from '../components/Reveal'

export default function Home() {
  return (
    <>
      <Reveal><Hero /></Reveal>
      <Reveal><Companies /></Reveal>
      <Reveal><Features /></Reveal>
      <Reveal><Testimonials /></Reveal>
      <Reveal><CTA /></Reveal>
    </>
  )
}
