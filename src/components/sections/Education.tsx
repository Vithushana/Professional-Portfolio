import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import { portfolio } from "../data/portfolio";
import { GraduationCap, Calendar } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-14 bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30">
      <Container>
        <SectionTitle title="Education" subtitle="Academic background and continuous learning" />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolio.education.map((item, index) => (
            <article
              key={item.degree}
              className="opacity-0-initial animate-fadeIn rounded-2xl border border-indigo-200 bg-white/80 p-7 shadow-lg"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex flex-col items-start gap-4 sm:flex-row">
                <div className="flex-shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 p-3.5 text-white">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold text-gray-900">{item.degree}</h3>
                  <p className="mt-1 text-lg font-semibold text-indigo-600">{item.institution}</p>
                  <p className="mt-1 text-base text-gray-600">{item.department}</p>
                  <div className="mt-3 flex items-center gap-2 text-base text-gray-700">
                    <Calendar className="h-5 w-5" />
                    <span>{item.period}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
