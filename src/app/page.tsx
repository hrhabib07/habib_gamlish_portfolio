import { Contact } from "@/components/Contact";
import { GamlishFeature } from "@/components/GamlishFeature";
import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { Path } from "@/components/Path";
import { ProofStrip } from "@/components/ProofStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <GamlishFeature />
      <Leadership />
      <Path />
      <Contact />
    </>
  );
}
