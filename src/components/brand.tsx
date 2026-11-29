import { Fingerprint } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Brand() {
  return (
    <Link to="/" className="flex w-fit items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-white">
      <span className="relative grid size-9 place-items-center rounded-xl bg-[#214450] text-[#90d3cb]">
        <Fingerprint size={21} />
        <i className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full border-2 border-ink bg-amber" />
      </span>
      <span>Brite<span className="text-[#82c6bf]">ID</span></span>
    </Link>
  );
}
