// src/app/page.tsx
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <Section variant="primary" className="text-center">
        <Container>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Tetra Law Office
          </h1>
          <p className="text-lg sm:text-xl text-neutral-200 max-w-2xl mx-auto mb-8">
            Mitra hukum profesional untuk solusi bisnis yang cerdas dan
            berkelanjutan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Konsultasi Gratis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              Pelajari Layanan
            </Button>
          </div>
        </Container>
      </Section>

      {/* Preview Section */}
      <Section>
        <Container>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-6 text-center">
            Bidang Praktik Kami
          </h2>
          <p className="text-neutral-600 text-center max-w-3xl mx-auto">
            Kami menyediakan layanan hukum komprehensif untuk korporasi, UMKM,
            dan individu dengan pendekatan strategis dan berorientasi hasil.
          </p>
        </Container>
      </Section>
    </main>
  );
}
