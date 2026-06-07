import { Container } from "../ui/section";

const Footer = () => {
  return (
    <Container className="space-y-10 py-16">
      <div className="grid gap-8 md:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-2xl font-semibold text-white">
            <span className="text-primary">Yuma</span>.com
          </div>
          <p className="max-w-xs text-sm text-slate-400">
            Faisons du shopping sans limites
          </p>
          <div className="flex gap-3 text-slate-400">
            <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-2">
              F
            </span>
            <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-2">
              T
            </span>
            <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-2">
              Y
            </span>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
            Yuma
          </h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>À propos de BeliBeli</li>
            <li>Carrières</li>
            <li>Blog Mitra</li>
            <li>B2B numérique</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
            Acheter
          </h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>Factures et rechargement</li>
            <li>Yuma COD</li>
            <li>Blog Mitra</li>
            <li>Promos</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
            Vendre
          </h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>Centre de formation vendeur</li>
            <li>Index des marques</li>
            <li>Enregistrer une boutique officielle</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-8 text-sm text-slate-500 md:flex md:items-center md:justify-between">
        <p>© 2001 - 2023, BeliBeli.com</p>
        <div className="mt-4 flex flex-wrap gap-4 md:mt-0">
          <span>Guide et aide</span>
          <span>BeliBeli Care</span>
          <span>Conditions générales</span>
          <span>Confidentialité</span>
          <span>Mitra</span>
        </div>
      </div>
    </Container>
  );
};

export default Footer;
