import Chip from "@mui/material/Chip";

/** Мала ознака "Ускоро" поред искључених линкова. */
export function SoonBadge() {
  return (
    <Chip
      label="Ускоро"
      size="small"
      sx={{
        ml: 0.75,
        height: 20,
        fontSize: 11,
        fontWeight: 800,
        bgcolor: "gold.light",
        color: "primary.main",
        "& .MuiChip-label": { px: 0.9 },
      }}
    />
  );
}
