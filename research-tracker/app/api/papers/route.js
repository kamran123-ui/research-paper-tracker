import { connectDB } from "@/app/lib/db";
import Paper from "@/app/models/Paper";

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const domains = searchParams.getAll("domain");
    const stages = searchParams.getAll("readingStage");
    const impacts = searchParams.getAll("impactScore");
    const dateRange = searchParams.get("dateRange");

    const query = {};

    if (domains.length) query.domain = { $in: domains };
    if (stages.length) query.readingStage = { $in: stages };
    if (impacts.length) query.impactScore = { $in: impacts };

    if (dateRange) {
      const now = new Date();
      let fromDate = null;

      if (dateRange === "week") {
        fromDate = new Date(now.setDate(now.getDate() - 7));
      } else if (dateRange === "month") {
        fromDate = new Date(now.setMonth(now.getMonth() - 1));
      } else if (dateRange === "3months") {
        fromDate = new Date(now.setMonth(now.getMonth() - 3));
      }

      if (fromDate) {
        query.createdAt = { $gte: fromDate };
      }
    }

    const papers = await Paper.find(query).sort({ createdAt: -1 });
    return Response.json(papers);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const paper = await Paper.create(body);
    return Response.json(paper, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
