import { Document, Font, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { AnalysisResult } from "@/types/analysis";

Font.register({
  family: "Inter",
  fonts: [
    { src: "https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-400-normal.woff2", fontWeight: 400 },
    { src: "https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-500-normal.woff2", fontWeight: 500 },
    { src: "https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-600-normal.woff2", fontWeight: 600 },
    { src: "https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-700-normal.woff2", fontWeight: 700 },
  ],
});

const BRAND = {
  dark:    "#07100d",
  primary: "#27695a",
  accent:  "#72c8ae",
  muted:   "#849990",
  white:   "#ffffff",
  border:  "#d6e8e2",
  bg:      "#f4faf7",
};

const s = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontWeight: 400,
    fontSize: 9,
    color: "#1a1a1a",
    backgroundColor: BRAND.white,
    paddingTop: 0,
    paddingBottom: 52,
    paddingHorizontal: 0,
  },

  // Header
  header: {
    backgroundColor: BRAND.dark,
    paddingHorizontal: 48,
    paddingTop: 36,
    paddingBottom: 28,
    marginBottom: 32,
  },
  headerBrand: {
    fontSize: 7,
    fontWeight: 500,
    color: BRAND.accent,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: BRAND.white,
    marginBottom: 6,
  },
  headerSub: {
    fontSize: 9,
    fontWeight: 400,
    color: BRAND.muted,
  },

  body: { paddingHorizontal: 48 },

  // Scores
  scoresRow: { flexDirection: "row", marginBottom: 28, gap: 12 },
  scoreBox: {
    flex: 1,
    backgroundColor: BRAND.bg,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: BRAND.accent,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  scoreLabel: {
    fontSize: 7,
    fontWeight: 500,
    color: BRAND.muted,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  scoreValue: {
    fontSize: 28,
    fontWeight: 700,
    color: BRAND.primary,
  },
  scoreUnit: { fontSize: 11, fontWeight: 400, color: BRAND.muted },

  // Section
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 10, gap: 8 },
  sectionDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: BRAND.accent, marginTop: 1 },
  sectionTitle: {
    fontSize: 7.5,
    fontWeight: 600,
    color: BRAND.primary,
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  sectionLine: { height: 1, backgroundColor: BRAND.border, marginBottom: 12 },

  // Summary
  summaryBox: {
    backgroundColor: BRAND.bg,
    borderRadius: 6,
    padding: 14,
    borderLeftWidth: 3,
    borderLeftColor: BRAND.primary,
  },
  summaryText: { fontSize: 9.5, fontWeight: 400, color: "#2a2a2a", lineHeight: 1.7 },

  // SWOT
  swotGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  swotBox: { width: "48.5%", borderRadius: 6, padding: 12 },
  swotTitle: { fontSize: 7.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 7 },
  swotBullet: { fontSize: 8.5, fontWeight: 400, color: "#333", lineHeight: 1.5, marginBottom: 3 },

  // List rows
  listItem: { flexDirection: "row", marginBottom: 8, gap: 10 },
  badgeContainer: { width: 44, flexShrink: 0 },
  badge: {
    fontSize: 6.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 3,
    textAlign: "center",
  },
  listContent: { flex: 1 },
  listTitle: { fontSize: 9, fontWeight: 600, color: "#1a1a1a", marginBottom: 2, lineHeight: 1.4 },
  listSub: { fontSize: 8, fontWeight: 400, color: BRAND.muted, lineHeight: 1.5 },

  // Steps
  stepItem: { flexDirection: "row", marginBottom: 8, gap: 10 },
  stepNumberBox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: BRAND.primary,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumber: { fontSize: 8, fontWeight: 700, color: BRAND.white },
  stepContent: { flex: 1, paddingTop: 2 },

  // Positioning
  positioningBox: { backgroundColor: BRAND.bg, borderRadius: 6, padding: 12 },
  posLabel: {
    fontSize: 7,
    fontWeight: 500,
    color: BRAND.muted,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 3,
  },
  posValue: { fontSize: 9, fontWeight: 400, color: "#1a1a1a", lineHeight: 1.5, marginBottom: 10 },
  quoteText: {
    fontSize: 9.5,
    fontWeight: 500,
    color: BRAND.primary,
    lineHeight: 1.6,
    borderLeftWidth: 2,
    borderLeftColor: BRAND.accent,
    paddingLeft: 10,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 5, marginTop: 4 },
  chip: {
    fontSize: 7.5,
    fontWeight: 500,
    color: BRAND.primary,
    backgroundColor: "#e8f4f0",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 20,
  },

  // Footer
  footer: {
    position: "absolute",
    bottom: 20,
    left: 48,
    right: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: BRAND.border,
    paddingTop: 8,
  },
  footerText: { fontSize: 7, fontWeight: 400, color: BRAND.muted },
  disclaimer: {
    fontSize: 7,
    fontWeight: 400,
    color: BRAND.muted,
    textAlign: "center",
    marginTop: 16,
    lineHeight: 1.5,
  },
});

const priorityStyle: Record<string, { bg: string; color: string }> = {
  high:   { bg: "#d4edda", color: "#1a5c30" },
  medium: { bg: "#fff3cd", color: "#7d5a00" },
  low:    { bg: "#f0f0f0", color: "#555" },
};
const severityStyle: Record<string, { bg: string; color: string }> = {
  high:   { bg: "#f8d7da", color: "#7c1d24" },
  medium: { bg: "#fff3cd", color: "#7d5a00" },
  low:    { bg: "#f0f0f0", color: "#555" },
};
const swotStyle = {
  strengths:     { bg: "#eaf7f1", color: "#1a5c30" },
  weaknesses:    { bg: "#fdecea", color: "#7c1d24" },
  opportunities: { bg: "#edf1fb", color: "#1a3a7c" },
  threats:       { bg: "#fef9e7", color: "#7d5a00" },
};
const swotLabel = {
  strengths: "Stärken", weaknesses: "Schwächen",
  opportunities: "Chancen", threats: "Risiken",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={s.section} wrap={false}>
      <View style={s.sectionHeader}>
        <View style={s.sectionDot} />
        <Text style={s.sectionTitle}>{title}</Text>
      </View>
      <View style={s.sectionLine} />
      {children}
    </View>
  );
}

interface Props {
  result: AnalysisResult;
  projectName: string;
  createdAt: string;
}

export function AnalysisPdfDocument({ result: r, projectName, createdAt }: Props) {
  const date = new Date(createdAt).toLocaleDateString("de-DE", {
    day: "2-digit", month: "long", year: "numeric",
  });

  return (
    <Document title={`Marktanalyse – ${projectName}`} author="Klarwerk Market Intelligence">
      <Page size="A4" style={s.page}>

        <View style={s.header} fixed>
          <Text style={s.headerBrand}>Klarwerk Market Intelligence</Text>
          <Text style={s.headerTitle}>{projectName}</Text>
          <Text style={s.headerSub}>Marktanalyse · erstellt am {date}</Text>
        </View>

        <View style={s.body}>

          <View style={s.scoresRow}>
            <View style={s.scoreBox}>
              <Text style={s.scoreLabel}>Marktpotenzial</Text>
              <Text style={s.scoreValue}>
                {r.market_potential_score}
                <Text style={s.scoreUnit}>/100</Text>
              </Text>
            </View>
            <View style={s.scoreBox}>
              <Text style={s.scoreLabel}>Analysesicherheit</Text>
              <Text style={s.scoreValue}>
                {r.confidence_score}
                <Text style={s.scoreUnit}>/100</Text>
              </Text>
            </View>
          </View>

          <Section title="Zusammenfassung">
            <View style={s.summaryBox}>
              <Text style={s.summaryText}>{r.summary}</Text>
            </View>
          </Section>

          <Section title="SWOT-Analyse">
            <View style={s.swotGrid}>
              {(["strengths", "weaknesses", "opportunities", "threats"] as const).map((key) => (
                <View key={key} style={[s.swotBox, { backgroundColor: swotStyle[key].bg }]}>
                  <Text style={[s.swotTitle, { color: swotStyle[key].color }]}>{swotLabel[key]}</Text>
                  {(r.swot[key] as string[]).map((item, i) => (
                    <Text key={i} style={s.swotBullet}>· {item}</Text>
                  ))}
                </View>
              ))}
            </View>
          </Section>

          <Section title="Positionierung">
            <View style={s.positioningBox}>
              <Text style={s.posLabel}>USP</Text>
              <Text style={s.posValue}>{r.positioning.suggested_usp}</Text>
              <Text style={s.posLabel}>Kernbotschaft</Text>
              <Text style={s.quoteText}>„{r.positioning.target_message}"</Text>
              {r.positioning.differentiation.length > 0 && (
                <>
                  <Text style={[s.posLabel, { marginTop: 10 }]}>Differenzierungsmerkmale</Text>
                  <View style={s.chips}>
                    {r.positioning.differentiation.map((d, i) => (
                      <Text key={i} style={s.chip}>{d}</Text>
                    ))}
                  </View>
                </>
              )}
            </View>
          </Section>

          <Section title="Handlungsempfehlungen">
            {r.recommendations.map((rec, i) => {
              const ps = priorityStyle[rec.priority] ?? priorityStyle.low;
              const label = rec.priority === "high" ? "Hoch" : rec.priority === "medium" ? "Mittel" : "Niedrig";
              return (
                <View key={i} style={s.listItem}>
                  <View style={s.badgeContainer}>
                    <Text style={[s.badge, { backgroundColor: ps.bg, color: ps.color }]}>{label}</Text>
                  </View>
                  <View style={s.listContent}>
                    <Text style={s.listTitle}>{rec.action}</Text>
                    <Text style={s.listSub}>{rec.rationale}</Text>
                  </View>
                </View>
              );
            })}
          </Section>

          <Section title="Risiken">
            {r.risks.map((risk, i) => {
              const ss = severityStyle[risk.severity] ?? severityStyle.low;
              const label = risk.severity === "high" ? "Hoch" : risk.severity === "medium" ? "Mittel" : "Niedrig";
              return (
                <View key={i} style={s.listItem}>
                  <View style={s.badgeContainer}>
                    <Text style={[s.badge, { backgroundColor: ss.bg, color: ss.color }]}>{label}</Text>
                  </View>
                  <View style={s.listContent}>
                    <Text style={s.listTitle}>{risk.description}</Text>
                    <Text style={s.listSub}>{risk.mitigation}</Text>
                  </View>
                </View>
              );
            })}
          </Section>

          <Section title="Nächste Schritte">
            {r.next_steps.map((step) => (
              <View key={step.step} style={s.stepItem}>
                <View style={s.stepNumberBox}>
                  <Text style={s.stepNumber}>{step.step}</Text>
                </View>
                <View style={s.stepContent}>
                  <Text style={s.listTitle}>{step.action}</Text>
                  <Text style={s.listSub}>{step.timeframe}</Text>
                </View>
              </View>
            ))}
          </Section>

          <Text style={s.disclaimer}>{r.disclaimer}</Text>

        </View>

        <View style={s.footer} fixed>
          <Text style={s.footerText}>Klarwerk Market Intelligence · {projectName}</Text>
          <Text style={s.footerText} render={({ pageNumber, totalPages }) =>
            `Seite ${pageNumber} von ${totalPages}`
          } />
        </View>

      </Page>
    </Document>
  );
}
