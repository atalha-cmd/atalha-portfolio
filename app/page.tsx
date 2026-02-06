export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-white px-8 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">Abu Talha</h1>

        <p className="text-xl text-gray-300 mb-8">
          PhD Candidate → Machine Learning & Scientific Computing Engineer
        </p>

        <p className="text-gray-400 mb-10 leading-relaxed">
          I build GPU-accelerated numerical algorithms and ML pipelines for
          scientific computing—treecodes, PDE solvers, and large-scale modeling.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="https://github.com/atalha-cmd"
            className="px-6 py-3 bg-white text-black rounded-lg font-medium"
          >
            GitHub
          </a>

          <a
            href="/resume.pdf"
            className="px-6 py-3 border border-gray-500 rounded-lg"
          >
            Resume
          </a>

          <a
            href="mailto:atalha@smu.edu"
            className="px-6 py-3 border border-gray-500 rounded-lg"
          >
            Email:
            atalha@smu.edu
          </a>

          <a
          href="https://www.linkedin.com/in/ma-talha/"
          target="_blank"
          className="px-6 py-3 border border-gray-500 rounded-lg"

          >
            LinkedIn
          </a>


        </div>
      </div>
    </main>
  );
}
