import { Container, Section } from "../ui/section";

const CallOut = () => {
  return (
    <Section id="callout" className="pb-12">
      <Container>
        <div className="rounded-4xl bg-slate-900 px-8 py-16 text-center text-white shadow-xl shadow-slate-900/20">
          <p className="text-xl uppercase tracking-[0.4em] text-slate-400">
            “Faisons du shopping sans limites”
          </p>
        </div>
      </Container>
    </Section>
  );
};

export default CallOut;
