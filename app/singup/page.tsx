"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Container } from "@/components/ui/section";
import Link from "next/link";

export default function singup() {
  const send = (e: Event) => {
    e.preventDefault();
    alert("Mercie d'avoir essayé");
  };

  return (
    <Container className="py-10 bg-slate-200">
      <Card className="ring-0 text-slate-900 md:w-2/3 w-full m-y-4 mx-auto p-4 shadow-lg bg-white">
        <form onSubmit={() => send} className="space-y-4">
          <h1 className="font-bold">Connexion rapide</h1>

          <div className="space-y-4">
            <label>Email</label>
            <Input autoFocus type="email" placeholder="Entrer votre email" />

            <label>Mot de passe</label>
            <Input type="password" placeholder="Crée votre mot de passe" />
          </div>

          <Button variant="outline" type="submit">
            Connexion
          </Button>
        </form>

        <p>
          Vous n&apos;pas encore inscrit ?{" "}
          <Link href="/singin" className="text-xs text-blue-500">
            s&apos;inscrire
          </Link>
        </p>
      </Card>
    </Container>
  );
}
