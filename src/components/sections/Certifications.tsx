import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import { portfolio } from "../data/portfolio";
import { Award, BadgeCheck } from "lucide-react";

export default function Certifications() {
  const categories = ["Professional Certifications", "Additional Technical Training"];

  return (
    <section id="certifications" className="py-14 bg-gradient-to-b from-slate-50 via-purple-50/30 to-indigo-50/40">
      <Container>
        <SectionTitle title="Certifications & Technical Training" subtitle="Professional credentials and technical coursework" />

        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category) => (
            <div key={category} className="rounded-2xl border border-indigo-200 bg-white/80 p-7 shadow-lg">
              <div className="mb-5 flex items-center gap-3">
                <Award className="h-7 w-7 text-indigo-600" />
                <h3 className="text-xl font-bold text-gray-900">{category}</h3>
              </div>
              <ul className="space-y-3">
                {portfolio.certifications
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5 text-base text-gray-700">
                      <BadgeCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-600" />
                      <span>{item.title}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
