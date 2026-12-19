import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, CookingPot, HeartHandshake, MapPin } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { MagneticButton } from '../components/MagneticButton';
import { products } from '../data/products';
import { useSeo } from '../lib/seo';

const fallbackImage = products[0].images[0].src;
const heroPack = products.find((product) => product.id === 'bcm-300')?.images[0].src ?? fallbackImage;
const storyPanel = products.find((product) => product.id === 'pongal-300')?.images[2].src ?? fallbackImage;
const familyPack = products.find((product) => product.id === 'family-combo')?.images[0].src ?? fallbackImage;

export default function About() {
  useSeo('Our Story — Thiru Foods', 'Thiru Foods is a Chennai-based brand bringing traditional millet foods to modern kitchens.');
  return (
    <>
      <section className="bg-deep text-cream pt-20 pb-20 md:pt-28 md:pb-28 overflow-hidden relative">
        <img src={heroPack} alt="" className="absolute right-0 top-0 h-full w-1/2 object-contain p-10 opacity-10" />
        <div className="container-shell relative">
          <p className="eyebrow eyebrow-light">About Thiru Foods</p>
          <h1 className="display-lg text-cream mt-5 max-w-3xl">Goodness in Every Grain.<br /><em className="text-saffron">Every single day.</em></h1>
          <p className="text-cream/65 mt-7 max-w-xl text-[15px] leading-relaxed">Traditional millet foods, thoughtfully crafted for modern kitchens. Based in Chennai, Tamil Nadu.</p>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal>
          <div className="aspect-[4/4.5] rounded-[28px] overflow-hidden bg-[#eeeade] p-8"><img src={storyPanel} alt="Thiru Foods Pongal Mix ingredient panel" className="w-full h-full object-contain" loading="lazy" /></div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">Who we are</p>
          <h2 className="display-lg mt-5 mb-6">Rooted in Tamil <em>food traditions</em></h2>
          <div className="space-y-5 text-[14px] text-ink/70 leading-relaxed">
            <p>Thiru Foods brings the goodness of millets to your modern kitchen with easy-to-cook, healthy and delicious products. From wholesome millet Pongal Mix to refreshing Millet Malt, our range is made with 100% natural ingredients, gluten-free and chemical-free — perfect for the entire family.</p>
            <p>We make healthy eating simple with quick meal solutions, traditional millet recipes and nutritious options for every lifestyle. Whether you are looking for weight-friendly foods, kid-friendly snacks or diabetic-friendly meals, Thiru Foods has you covered.</p>
            <p>With our focus on quality, taste and convenience, we deliver the authentic power of millets straight to your home.</p>
          </div>
          <MagneticButton href="/shop" className="btn btn-dark mt-8">Explore Products <ArrowRight size={16} /></MagneticButton>
        </Reveal>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-shell">
          <div className="text-center mb-14"><p className="eyebrow justify-center">What guides us</p><h2 className="display-lg mt-4">Built around <em>three beliefs</em></h2></div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: Leaf, title: 'Natural ingredients', text: 'Millet-led recipes with ingredients declared on every original pack.' },
              { icon: CookingPot, title: 'Everyday convenience', text: 'Traditional meals made achievable on a busy weekday schedule.' },
              { icon: HeartHandshake, title: 'Food for everyone', text: 'Options for children, adults and families with different dietary needs.' },
            ].map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div className="h-full border border-[var(--line)] rounded-2xl p-8 bg-cream">
                  <span className="w-14 h-14 rounded-full bg-forest/6 grid place-items-center text-forest mb-6"><Icon size={24} strokeWidth={1.4} /></span>
                  <h3 className="font-display text-3xl mb-3">{title}</h3>
                  <p className="text-[13px] text-ink/60 leading-relaxed">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="eyebrow">Where to find us</p>
          <h2 className="display-md mt-4 mb-6">From Guindy, <em>Chennai</em></h2>
          <p className="text-[14px] text-ink/65 leading-relaxed">Thiru Foods is a Chennai-based brand. You can visit us or reach the team directly.</p>
          <div className="mt-6 space-y-3 text-[13px] text-ink/70">
            <p className="flex gap-3"><MapPin size={17} className="text-olive shrink-0" /> No 194, Labour Colony 1st Street, Guindy, Chennai, Tamil Nadu 600032</p>
            <p className="flex gap-3"><a href="mailto:thirufoodsofficial@gmail.com" className="underline underline-offset-4">thirufoodsofficial@gmail.com</a></p>
            <p className="flex gap-3"><a href="tel:+919842045026" className="underline underline-offset-4">+91 98420 45026</a></p>
          </div>
          <Link to="/contact" className="btn btn-outline mt-8">Contact us <ArrowRight size={16} /></Link>
        </div>
        <div className="aspect-[4/3] rounded-[28px] overflow-hidden bg-[#eeeade] grid place-items-center p-10">
          <img src={familyPack} alt="Thiru Foods Healthy Family Combo" className="w-full h-full object-contain" loading="lazy" />
        </div>
      </section>
    </>
  );
}
