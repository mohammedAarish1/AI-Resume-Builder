
const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Three Simple Steps
            </h2>
            <p className="text-xl text-gray-600">
              From blank page to polished resume in minutes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Enter Your Info",
                description: "Fill in your work experience, education, and skills with our easy-to-use form"
              },
              {
                step: "02",
                title: "AI Enhancement",
                description: "Our AI refines your content, suggesting improvements and professional phrasing"
              },
              {
                step: "03",
                title: "Download & Apply",
                description: "Choose a template, export as PDF, and start applying to your dream jobs"
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-2xl font-bold mb-6 shadow-lg">
                    {step.step}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-10 -right-4 w-8 h-0.5 bg-primary-gradient" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-10 py-4 bg-primary-gradient text-white rounded-xl hover:shadow-xl transition-all duration-300 font-semibold text-lg">
              Start Building Now
            </button>
          </div>
        </div>
      </section>
  )
}

export default HowItWorks
