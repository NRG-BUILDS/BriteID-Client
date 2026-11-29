import { Fingerprint } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Brand({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  return (
    <Link to="/" className={`flex w-fit items-center gap-2.5 font-display text-xl font-extrabold tracking-tight ${variant === 'light' ? 'text-white' : 'text-ink'}`}>
      <span className="relative grid size-9 place-items-center rounded-xl bg-[#214450] text-[#90d3cb]">
        <Fingerprint size={21} />
        <i className={`absolute -bottom-0.5 -right-0.5 size-2 rounded-full border-2 ${variant === 'light' ? 'border-ink' : 'border-white'} bg-amber`} />
      </span>
      <span>Brite<span className={variant === 'light' ? 'text-[#82c6bf]' : 'text-teal'}>ID</span></span>
    </Link>
  );
}
