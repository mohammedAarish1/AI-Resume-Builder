import { FileText } from 'lucide-react'
import Link from 'next/link'

const Footer = () => {
  return (
       <footer className="bg-gray-900 text-gray-400 py-12 border-t-8 border-indigo-700">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 mb-10">
                         <div className="col-span-2 md:col-span-2">
                             <div className="flex items-center gap-2 mb-4">
                                 <div
                                     className={`w-10 h-10 bg-clip-text text-transparent rounded-xl flex items-center justify-center shadow-lg`}
                                 >
                                     <FileText className="w-6 h-6 text-white" />
                                 </div>
                                 <span className="text-2xl font-extrabold text-white">Resume<span className="text-indigo-400">AI</span></span>
                             </div>
                             <p className="text-sm max-w-xs leading-relaxed">
                                Build professional resumes faster with AI-assisted content and modern templates.
                             </p>
                         </div>
                         <div>
                             <h4 className="text-white font-extrabold mb-4 text-xs tracking-wider uppercase">
                                 Product
                             </h4>
                             <ul className="space-y-3 text-sm">
                                 <li>
                                     <Link
                                         href="/#features"
                                         className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                     >
                                         Features
                                     </Link>
                                 </li>
                                 <li>
                                     <Link
                                         href="/templates"
                                         className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                     >
                                         Templates
                                     </Link>
                                 </li>
                                 <li>
                                     <Link
                                         href="/#how-it-works"
                                         className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                     >
                                         How it Works
                                     </Link>
                                 </li>
                                 <li>
                                     <Link
                                         href="/#pricing"
                                         className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                     >
                                         Pricing
                                     </Link>
                                 </li>
                             </ul>
                         </div>
                         <div>
                             <h4 className="text-white font-extrabold mb-4 text-xs tracking-wider uppercase">
                                 Resources
                             </h4>
                             <ul className="space-y-3 text-sm">
                                 <li>
                                     <Link
                                         href="/coming-soon"
                                         className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                     >
                                        Blogs
                                     </Link>
                                 </li>
                                 <li>
                                     <Link
                                         href="/coming-soon"
                                         className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                     >
                                         FAQ's
                                     </Link>
                                 </li>
                             </ul>
                         </div>
                         <div>
                             <h4 className="text-white font-extrabold mb-4 text-xs tracking-wider uppercase">
                                 Legal
                             </h4>
                             <ul className="space-y-3 text-sm">
                                 <li>
                                     <Link
                                        href="/coming-soon"
                                         className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                     >
                                         Privacy Policy
                                     </Link>
                                 </li>
                                 <li>
                                     <Link
                                        href="/coming-soon"
                                         className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                     >
                                         Terms of Use
                                     </Link>
                                 </li>
                                 <li>
                                     <Link
                                        href="/coming-soon"
                                         className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                                     >
                                         Contact
                                     </Link>
                                 </li>
                             </ul>
                         </div>
                     </div>
                     <div className="border-t border-gray-800 pt-8 text-center text-sm">
                         <p>
                             &copy; {new Date().getFullYear()} ResumeAI. All rights reserved.
                             <span className="text-sky-400 ml-2 font-medium">
                                 Designed to get you hired.
                             </span>
                         </p>
                     </div>
                 </div>
             </footer>
  )
}

export default Footer
