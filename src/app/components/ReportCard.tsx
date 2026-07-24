import { Report } from "../types/report";
import Card, {
  ResponseTimeCard,
  getStatusColor,
} from "./Card";

interface ReportCardProps {
  report: Report;
}

export default function ReportCard({ report }: ReportCardProps) {
  return (
    <div className="mt-8">
      <h2 className="mb-5 text-2xl font-bold text-white">
        Audit Report
      </h2>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

        <Card
          title="HTTP Status"
          value={report.status}
          className={getStatusColor(report.status)}
        />

        <ResponseTimeCard time={report.responseTime} />

        <Card
          title="H1 Tags"
          value={report.h1Count}
        />

        <Card
          title="Missing Alt Images"
          value={report.missingAltImages}
        />

        <Card
          title="Word Count"
          value={report.wordCount}
        />

        <Card
          title="Page Title"
          value={report.title || "No title found"}
          large
        />

      </div>

      <div className="mt-5 rounded-lg border border-slate-700 bg-slate-800 p-5">
        <h3 className="mb-2 text-sm font-semibold uppercase text-slate-400">
          Meta Description
        </h3>

        <p className="leading-relaxed text-slate-300">
          {report.metaDescription || "No meta description found."}
        </p>
      </div>
    </div>
  );
}