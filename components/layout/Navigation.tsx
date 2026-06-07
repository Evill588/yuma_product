import { Bell, Search, ShoppingCart, User } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { Container } from "../ui/section";

const Navigation = () => {
  return (
    <Container>
    <div className="flex flex-col gap-4 rounded-4xl border border-slate-200 bg-white/90 p-4 shadow-sm shadow-slate-200/50 md:flex-row md:items-center md:justify-between">
      <Link
        href="#"
        className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-slate-900"
      >
        <span className="text-primary">Yuma</span>
        <span className="text-slate-500">.com</span>
      </Link>

      <div className="flex w-full flex-col gap-3 md:w-[calc(100%-24rem)] md:flex-row md:items-center">
        <Button
          variant="outline"
          className="min-w-48 rounded-full px-4 py-3 text-slate-700"
        >
          Toutes les catégories
        </Button>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Recherchez un produit ou une marque..."
            className="h-12 w-full rounded-full border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-600 hover:bg-slate-100"
        >
          <Bell />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-600 hover:bg-slate-100"
        >
          <ShoppingCart />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-600 hover:bg-slate-100"
        >
          <User />
        </Button>
      </div>
    </div>
    </Container>
  );
};

export default Navigation;
