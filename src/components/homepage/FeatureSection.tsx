import { CheckCircle, Download, FileText, Shield, Sparkles, Zap } from 'lucide-react'

const FeatureSection = () => {
  return (
     <section id="features" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose ResumeAI?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to create a standout resume that lands interviews
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "AI-Powered Content",
                description: "Let AI craft compelling bullet points and professional summaries tailored to your experience",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Create a complete, professional resume in under 10 minutes with our intuitive builder",
                color: "from-indigo-500 to-purple-500"
              },
              {
                icon: CheckCircle,
                title: "ATS-Friendly",
                description: "Optimized formats that pass Applicant Tracking Systems and reach human recruiters",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: FileText,
                title: "Multiple Templates",
                description: "Choose from professionally designed templates suitable for any industry or role",
                color: "from-orange-500 to-red-500"
              },
              {
                icon: Download,
                title: "Instant Download",
                description: "Export your resume as a PDF or Word document with one click, ready to send",
                color: "from-pink-500 to-rose-500"
              },
              {
                icon: Shield,
                title: "100% Free",
                description: "No hidden fees, no subscriptions. Create unlimited resumes completely free forever",
                color: "from-violet-500 to-purple-500"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-gray-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default FeatureSection;
