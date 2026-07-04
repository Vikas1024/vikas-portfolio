import Image from "next/image";
// import { Github, Linkedin } from "lucide-react";
import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

export default function HeroRight() {
  return (
    <div className="relative flex justify-center">
      {/* Glow */}
      <div className="absolute h-[520px] w-[420px] rounded-[40px] bg-cyan-500/20 blur-[120px]" />

      {/* Card */}
      <div className="relative w-full max-w-md rounded-[32px] border border-white/10 bg-slate-900/80 p-8 backdrop-blur-xl">
        <div className="flex flex-col items-center">
          <Image
            src="/images/vikas.jpg"
            alt="Vikas Bhat"
            width={170}
            height={170}
            priority
            className="rounded-full border-4 border-cyan-400 object-cover shadow-[0_0_40px_rgba(34,211,238,.4)]"
          />

          <h3 className="mt-6 text-3xl font-bold text-white">{profile.name}</h3>

          <p className="mt-2 text-cyan-300">{profile.role}</p>
        </div>

        <div className="mt-10 space-y-5">
          <InfoRow icon={<Mail size={18} />} value={socials.email.value} href={socials.email.url} />

          <InfoRow
            icon={<Phone size={18} />}
            value={socials.phone.value}
            href={socials.phone.url}
          />

          <InfoRow icon={<MapPin size={18} />} value={profile.location} />

          {/* <InfoRow icon={<Github size={18} />} value={socials.github.username} href={socials.github.url} /> */}

          {/* <InfoRow icon={<Linkedin size={18} />} value="Vikas Bhat" href={socials.linkedin.url} /> */}
        </div>
      </div>
    </div>
  );
}

type Props = {
  icon: React.ReactNode;
  value: string;
  href?: string;
};

function InfoRow({ icon, value, href }: Props) {
  const content = (
    <>
      <div className="text-cyan-400">{icon}</div>

      <span className="text-sm break-all text-slate-300">{value}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="flex items-center gap-4 rounded-xl border border-white/5 bg-slate-800/70 p-4 transition hover:border-cyan-400/30 hover:bg-slate-800"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-slate-800/70 p-4">
      {content}
    </div>
  );
}
