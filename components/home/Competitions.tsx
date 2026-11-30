import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { AppIcon } from "@/components/common/AppIcon";
import { CardLink } from "@/components/common/CardLink";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";
import type { CategoryWithCount } from "@/services/categories";
import type { IconName } from "@/types/content";

const icons: Record<string, IconName> = {
  takmicenja: "trophy",
  robotika: "robot",
  programiranje: "code",
  tehnologija: "computer",
  aktuelnosti: "news",
  sport: "bolt",
  manifestacije: "groups",
  "edukativne-posete": "profiles",
};

function newsLabel(count: number) {
  return count % 10 === 1 && count % 100 !== 11 ? `${count} вест` : `${count} вести`;
}

export function Competitions({ categories }: { categories: CategoryWithCount[] }) {
  return (
    <Section id="aktivnosti" tone="gray">
      <SectionTitle
        kicker="Ваннаставно"
        title="Из живота школе"
        subtitle="Теме о којима је објављено највише вести."
        action={{ href: "/projekti", label: "Пројекти ученика" }}
      />
      <Grid container spacing={2.5}>
        {categories.map((category, index) => (
          <Grid key={category.id} size={{ xs: 12, md: 6 }}>
            <Reveal fullHeight delay={(index % 2) * 0.12}>
              <Card sx={{ height: "100%" }}>
                <CardLink href={`/vesti?kategorija=${category.slug}`}>
                  <CardContent sx={{ display: "flex", gap: 2, p: 2.5 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        flexShrink: 0,
                        borderRadius: 2,
                        display: "grid",
                        placeItems: "center",
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                      }}
                    >
                      <AppIcon name={icons[category.slug] ?? "categories"} />
                    </Box>
                    <Box>
                      <Typography variant="h3" component="h3" sx={{ fontSize: "1.15rem", mb: 0.5 }}>
                        {category.name}
                      </Typography>
                      <Typography color="text.secondary">{category.description}</Typography>
                      <Typography variant="body2" sx={{ mt: 1, fontWeight: 700, color: "secondary.main" }}>
                        {newsLabel(category.articleCount)}
                      </Typography>
                    </Box>
                  </CardContent>
                </CardLink>
              </Card>
            </Reveal>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
