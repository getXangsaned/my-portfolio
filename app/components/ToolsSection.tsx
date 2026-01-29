import { tools } from "@/app/data/toolsData";
import Image from "next/image";

export default function ToolsSection() {
  return (
    <section id="tools" className="section section-divider py-20 bg-black text-white">
      <h2 className="section-title text-4xl font-bold text-center mb-12">Tools I Use</h2>

      <div className="overflow-x-auto">
        <div className="flex gap-6 px-4 justify-center">
          {tools.map((tool, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center min-w-30 p-4 rounded-xl shadow-lg shrink-0"
              style={{ backgroundColor: tool.color }}
            >
              <Image
                src={tool.imgSrc}
                alt={tool.name}
                width={64}
                height={64}
                className="mb-2"
              />
              <p className="tool-label text-white font-medium text-center">{tool.name}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center mt-4 text-gray-400 text-sm">← Scroll to see more →</p>
    </section>
  );
}
