import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import { portfolio } from "../data/portfolio";
import { BookOpen, CheckCircle, Clock } from "lucide-react";

export default function Publications() {
  return (
    <section id="publications" className="py-14 bg-gradient-to-br from-blue-50/40 via-indigo-50/40 to-purple-50/40">
      <Container>
        <SectionTitle title="Research Publications" subtitle="Research contributions and publication status" />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolio.publications.map((publication, index) => (
            <article
              key={publication.title}
              className="opacity-0-initial animate-fadeIn rounded-2xl border border-indigo-200 bg-white/80 p-7 shadow-lg"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold leading-snug text-gray-900">{publication.title}</h3>
              <p className="mt-3 text-base font-semibold text-indigo-600">{publication.venue}</p>
              <div className="mt-4 flex items-center gap-2">
                {publication.status === "Published" ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : (
                  <Clock className="h-5 w-5 text-amber-600" />
                )}
                <span className={publication.status === "Published" ? "font-semibold text-green-700" : "font-semibold text-amber-700"}>
                  Status: {publication.status}
                </span>
              </div>
              {publication.paperId && (
                <p className="mt-3 text-sm text-gray-600">Paper ID: {publication.paperId}</p>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
