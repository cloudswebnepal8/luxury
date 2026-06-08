const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#020817] px-6 py-20"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 overflow-hidden rounded-3xl border border-slate-800">
        
        {/* Left Side */}
        <div className="bg-[#020817] text-white p-12 lg:p-20">
          <h2 className="text-4xl font-bold tracking-[0.2em] uppercase mb-20">
            How I Work
          </h2>

          <div className="grid md:grid-cols-2 gap-y-20 gap-x-16">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                1. Understand
              </h3>
              <p className="text-gray-400 text-xl leading-relaxed">
                I listen to your idea and clarify your goals.
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold mb-4">
                2. Design
              </h3>
              <p className="text-gray-400 text-xl leading-relaxed">
                I plan the structure and look of your site.
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold mb-4">
                3. Build
              </h3>
              <p className="text-gray-400 text-xl leading-relaxed">
                I develop using Next.js and modern tools.
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold mb-4">
                4. Deliver
              </h3>
              <p className="text-gray-400 text-xl leading-relaxed">
                I launch your site, fast and responsive.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-[#f5f5f5] p-12 lg:p-20">
          <h2 className="text-4xl font-bold tracking-[0.2em] uppercase text-[#020817] mb-12">
            Get In Touch
          </h2>

          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-5 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-slate-700"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-5 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-slate-700"
            />

            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full p-5 rounded-xl border border-gray-200 bg-white outline-none resize-none focus:ring-2 focus:ring-slate-700"
            />

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gray-300 text-[#020817] font-semibold text-xl hover:bg-gray-400 transition"
            >
              Send
            </button>
          </form>

          <div className="my-8 text-center text-gray-500 text-lg">
            OR
          </div>

          <button className="w-full py-5 rounded-xl bg-slate-800 text-white text-2xl font-semibold hover:bg-slate-900 transition">
            Hire Me on Fiverr
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;