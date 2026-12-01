import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import { portfolio } from "../data/portfolio";
import { User, Target, Zap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-14 bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50/30">
      <Container>
        <SectionTitle title="About" subtitle="Get to know me better" />
        
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <div className="rounded-2xl border border-indigo-200 bg-white/80 p-7 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
              <User className="h-7 w-7" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">1 Year of Industry Experience</h3>
            <p className="text-base text-gray-600">Production experience across enterprise IoT applications</p>
          </div>
          
          <div className="rounded-2xl border border-purple-200 bg-white/80 p-7 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white">
              <Target className="h-7 w-7" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">Full-Stack Development</h3>
            <p className="text-base text-gray-600">Enterprise IoT platforms, REST APIs and responsive interfaces</p>
          </div>
          
          <div className="rounded-2xl border border-pink-200 bg-white/80 p-7 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-red-500 text-white">
              <Zap className="h-7 w-7" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">AI & Generative AI</h3>
            <p className="text-base text-gray-600">Computer vision, deep learning and AI-powered applications</p>
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-white/80 p-8 shadow-xl space-y-5">
          <p className="text-gray-700 leading-relaxed text-lg">{portfolio.summary}</p>
          <p className="text-gray-700 leading-relaxed text-lg">
            I am currently pursuing a <span className="font-semibold text-indigo-600">Master of Data Science and Artificial Intelligence</span> at the <span className="font-semibold text-purple-600">University of Moratuwa</span>, while applying my experience in full-stack development, enterprise IoT applications, computer vision, and generative AI to research and production-focused work.
          </p>
        </div>
      </Container>
    </section>
  );
}
