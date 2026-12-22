import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const BLOGS = [
  {
    title: "How WhatsApp would be built today using Expo Router",
    subtitle:
      "Re-architecting a complex app like WhatsApp with file-based routing.",
    url: "https://whatsapp-expo-router.hashnode.dev/how-whatsapp-would-be-built-today-using-expo-router?utm_source=hashnode&utm_medium=feed",
    tags: ["React Native", "Expo Router", "Architecture"],
  },
  {
    title: "Expo Router vs React Navigation",
    subtitle: "Which one should you use in 2026?",
    url: "https://expo-router.hashnode.dev/expo-router-vs-react-navigation-which-one-should-you-use-in-2026?utm_source=hashnode&utm_medium=feed",
    tags: ["React Native", "Navigation", "Comparison"],
  },
  {
    title: "Virtual React DOM",
    subtitle:
      "Demystifying React's rendering engine and reconciliation algorithm.",
    url: "https://virtual-react-dom.hashnode.dev/virtual-react-dom?utm_source=hashnode&utm_medium=feed",
    tags: ["React", "Virtual DOM", "Performance"],
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="py-28 px-6 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-sm text-zinc-500 mb-2">Writing</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100">
              Articles
            </h2>
          </div>

          <a
            href="https://hashnode.com/@igdevansh09"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-100 transition-colors shrink-0"
          >
            Read more on Hashnode
            <ArrowUpRight size={14} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BLOGS.map((blog, index) => (
            <motion.a
              key={blog.url}
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-zinc-500">Hashnode</span>
                  <ArrowUpRight
                    size={15}
                    className="text-zinc-500 group-hover:text-zinc-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-white transition-colors leading-snug mb-2.5 tracking-tight">
                  {blog.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {blog.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.07]">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.045] border border-white/[0.07] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
