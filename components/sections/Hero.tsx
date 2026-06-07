import { Container, Section } from "../ui/section";
import { Button } from "../ui/button";
import { categories } from "@/data/constantes";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <Section id="hero" className="pt-4 pb-10">
      <Container className="space-y-8">
        <div className="flex flex-col gap-8">
          <div className="space-y-6 rounded-4xl border border-slate-200 bg-white px-8 py-10 shadow-sm shadow-slate-200/60">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
              <span className="text-slate-500">#Grande Vente Mode</span>
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-2xl font-semibold leading-tight tracking-tight text-slate-900 md:text-6xl">
                Offre à durée limitée !{" "}
                <span className="text-primary">Jusqu&apos;à -50 % !</span>
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-600">
                Redéfinissez votre style du quotidien
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button className="rounded-full px-7 py-3" size="lg">
                Achetez maintenant
              </Button>
              <Button
                variant="outline"
                className="rounded-full px-7 py-3"
                size="lg"
              >
                Voir les catégories
              </Button>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="flex flex-wrap items-center gap-3">
                {categories.slice(0, 6).map((item) => (
                  <span
                    key={item.label}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm"
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">
                  Acheter par catégorie
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-slate-600 hover:bg-slate-100"
                >
                  <ArrowRight />
                </Button>
              </div>
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                {categories.map((item) => (
                  <div
                    key={item.label}
                    className={`relative h-32 min-w-36 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-5 shadow-sm`}
                  >
                    <Image
                      fill
                      src={item.image}
                      alt="bg_image"
                      className="z-0 blur-xs"
                    />
                    <div className="absolute z-10 text-center flex flex-col items-center justify-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-600">
                        {item.label.charAt(0)}
                      </div>
                      <span className="text-sm font-black bg-white/70 p-1 rounded-xl text-slate-700">
                        {item.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Hero;
