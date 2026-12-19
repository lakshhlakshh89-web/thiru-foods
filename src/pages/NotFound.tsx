import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSeo } from '../lib/seo';

export default function NotFound() {
  useSeo('Page Not Found — Thiru Foods', 'The page you are looking for does not exist.');
  return (
    <div className="container-shell min-h-[60vh] flex flex-col items-center justify-center text-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="display-lg mt-5">This page went <em>off the menu.</em></h1>
      <p className="text-sm text-ink/60 mt-5 max-w-md">Let us take you back to the good grains.</p>
      <Link to="/" className="btn btn-dark mt-8">Back to home <ArrowRight size={16} /></Link>
    </div>
  );
}
