import Link from "next/link";
import { Container } from "@/components/ui/section";

const Navbar = () => {
  return (
    <Container className="hidden md:block">
      <div className="space-y-4 py-5 text-slate-900">
        <div className="flex gap-3 text-sm flex-row items-center justify-between">
          <div className="flex items-center gap-3 text-slate-600">
            <Link href="/" className="hover:text-slate-900">
              Yuma Production
            </Link>
            <Link href="#" className="hover:text-slate-900">
              À propos de Yuma
            </Link>
            <Link href="#" className="hover:text-slate-900">
              Yuma Care
            </Link>
            <Link href="#" className="hover:text-slate-900">
              Promos
            </Link>
            
          </div>

          <div className="flex items-center gap-3 text-slate-600">
            <Link
              href="/singin"
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-900 shadow-sm hover:bg-slate-50"
            >
              Inscription
            </Link>
            <Link
              href="/singup"
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-900 shadow-sm hover:bg-slate-50"
            >
              Connexion
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Navbar;
