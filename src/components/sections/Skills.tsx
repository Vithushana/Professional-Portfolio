import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import { portfolio } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-14 bg-gradient-to-b from-purple-50/40 via-pink-50/30 to-slate-50">
      <Container>
        <SectionTitle title="Skills" subtitle="Technologies and capabilities from my technical profile" />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="opacity-0-initial animate-fadeIn rounded-2xl border border-indigo-100 bg-white/80 p-6 shadow-lg"
              style={{ animationDelay: `${index * 0.04}s` }}
            >
              <h3 className="mb-4 text-lg font-bold text-indigo-700">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-3 py-1.5 text-sm font-medium text-gray-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}