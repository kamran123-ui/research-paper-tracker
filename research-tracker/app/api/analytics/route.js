import { connectDB } from "@/app/lib/db";
import Paper from "@/app/models/Paper";

export async function GET() {
  try {
    await connectDB();
    const papers = await Paper.find();

    const stages = [
      "Abstract Read",
      "Introduction Done",
      "Methodology Done",
      "Results Analyzed",
      "Fully Read",
      "Notes Completed",
    ];

    // Funnel data
    const funnel = stages.map((stage) => ({
      stage,
      count: papers.filter((p) => p.readingStage === stage).length,
    }));

    // Scatter data
    const scatter = papers.map((p) => ({
      citations: p.citationCount,
      impact: p.impactScore,
    }));

    // Stacked bar data
    const domains = [
      "Computer Science",
      "Biology",
      "Physics",
      "Chemistry",
      "Mathematics",
      "Social Sciences",
    ];

    const stacked = domains.map((domain) => {
      const row = { domain };
      stages.forEach((stage) => {
        row[stage] = papers.filter(
          (p) => p.domain === domain && p.readingStage === stage
        ).length;
      });
      return row;
    });

    // Summary
    const summary = {
      byStage: funnel,
      avgCitationsPerDomain: domains.map((domain) => {
        const domainPapers = papers.filter((p) => p.domain === domain);
        const avg =
          domainPapers.reduce((a, b) => a + b.citationCount, 0) /
          (domainPapers.length || 1);
        return { domain, avg: Math.round(avg) };
      }),
      completionRate:
        papers.filter((p) => p.readingStage === "Fully Read").length /
        (papers.length || 1),
    };

    return Response.json({ funnel, scatter, stacked, summary });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
