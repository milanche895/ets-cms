import Grid from "@mui/material/Grid";
import { ProgramCard } from "@/components/common/ProgramCard";
import { Section } from "@/components/common/Section";
import { Reveal } from "@/components/motion/Reveal";
import { SectionTitle } from "@/components/common/SectionTitle";
import type { Program } from "@/types/content";

export function Programs({ programs }: { programs: Program[] }) {
  return (
    <Section id="profili" tone="gray">
      <SectionTitle
        kicker="Упис"
        title="Образовни профили"
        subtitle="Школа образује ученике за два четворогодишња профила у подручју електротехнике."
        action={{ href: "/obrazovni-profili", label: "Сви профили" }}
      />
      <Grid container spacing={2.5}>
        {programs.map((program, index) => (
          <Grid key={program.id} size={{ xs: 12, md: 6 }}>
            <Reveal fullHeight delay={index * 0.12}>
              <ProgramCard program={program} />
            </Reveal>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
