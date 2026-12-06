import { site } from "@/content/site";

export function Footer() {
  return (
    <footer data-chapter="light" className="px-5 pb-10 pt-24 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-display text-[clamp(3rem,13vw,13rem)] font-light uppercase leading-[0.85] tracking-[0.04em]">
          Sunshine
          <br />
          <span className="text-gold">Ink</span>
        </p>
        <div className="mt-12 grid gap-8 border-t border-ink/15 pt-8 text-sm sm:grid-cols-3">
          <div>
            <p className="text-ink/50">estúdio</p>
            <p className="mt-2">{site.studio}</p>
            <p>{site.address}</p>
            <p>{site.city}</p>
          </div>
          <div>
            <p className="text-ink/50">contato</p>
            <a className="mt-2 block" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp (43) 99988-1127 ↗
            </a>
            <a className="block" href="https://www.instagram.com/_sunshineink/" target="_blank" rel="noreferrer">
              @_sunshineink ↗
            </a>
            <a className="block" href={site.instagram} target="_blank" rel="noreferrer">
              @leticiacardoso.tattoo ↗
            </a>
          </div>
          <div className="sm:text-right">
            <p className="text-ink/50">estúdio de tatuagem · Londrina</p>
            <p className="mt-2 font-serif text-xl italic">transformando histórias em arte na pele</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
