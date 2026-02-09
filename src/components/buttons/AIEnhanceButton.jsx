import { Loader, Sparkles } from 'lucide-react'

const AIEnhanceButton = ({
    isEnhancing,
    action
}) => {
  return (
   <button
               type="button"
               onClick={action}
            //    className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
             className="px-3 py-1.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full shadow-lg transition-all duration-300 transform 
                         hover:scale-[1.03] hover:shadow-xl hover:from-purple-600 hover:to-indigo-700 
                         focus:outline-none focus:ring-4 focus:ring-purple-300 flex items-center gap-1.5 cursor-pointer"
             >
               {isEnhancing ? (
                 <Loader className="animate-spin" size={20} />
               ) : (
                 <>
                   <Sparkles className="w-4 h-4" />
                  AI Magic Enhance
                 </>
               )}
             </button>
  )
}

export default AIEnhanceButton
