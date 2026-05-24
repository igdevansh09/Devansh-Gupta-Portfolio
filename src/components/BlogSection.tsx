import { motion } from "framer-motion";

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

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function BlogSection() {
  return (
    <section id="blog" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-blue-400/60 uppercase tracking-widest block mb-3">
            Writing
          </span>
          <h2 className="text-4xl font-bold text-white mb-4">Latest Blogs</h2>
          <p className="text-white/40 text-lg max-w-xl">
            Thoughts on software engineering, React Native, and full-stack
            development.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent ml-4 hidden sm:block" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6"
          >
            {BLOGS.map((blog, index) => (
              <motion.div key={blog.url} variants={itemVariants}>
                <div className="sm:pl-12 relative">
                  <div className="absolute left-0 top-6 w-8 h-8 rounded-full glass border border-white/10 flex items-center justify-center hidden sm:flex bg-background">
                    <span className="text-xs font-mono text-white/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <a
                    href={blog.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-6 rounded-xl glass border border-white/8 hover:border-white/16 transition-all duration-300 hover:bg-white/[0.02] group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {blog.title}
                        </h3>
                        <p className="text-sm text-white/40 mt-1">
                          {blog.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {blog.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-2 py-0.5 rounded text-white/40 bg-white/4 border border-white/8"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/5">
                      <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 border border-white/12 text-white/50 group-hover:text-white/80 group-hover:bg-white/10 group-hover:border-white/20 text-xs font-mono transition-all">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M22.351 8.019l-7.103-7.103a3.189 3.189 0 00-4.496 0L3.649 8.019a3.189 3.189 0 000 4.496l7.103 7.103a3.189 3.189 0 004.496 0l7.103-7.103a3.189 3.189 0 000-4.496zM12 15.253a3.253 3.253 0 110-6.506 3.253 3.253 0 010 6.506z" />
                        </svg>
                        Read on Hashnode →
                      </span>
                    </div>
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="https://hashnode.com/@igdevansh09"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono text-white/30 hover:text-white/60 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M22.351 8.019l-7.103-7.103a3.189 3.189 0 00-4.496 0L3.649 8.019a3.189 3.189 0 000 4.496l7.103 7.103a3.189 3.189 0 004.496 0l7.103-7.103a3.189 3.189 0 000-4.496zM12 15.253a3.253 3.253 0 110-6.506 3.253 3.253 0 010 6.506z" />
            </svg>
            Read more on Hashnode →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
