export default function Button({ children, className = "" }) {
  return (
    <div className="relative inline-block">
      {/* Contour bleu fin en bas à droite */}
      <div 
        className="
          absolute inset-0 
          rounded-full 
          border-[1px] border-[#3b6fc9]
          translate-x-1 translate-y-1
          max-h-13
        "
        aria-hidden="true"
      />
      
      {/* Bouton principal */}
      <button
        className={`
          relative px-8 py-3 
          bg-[#3b6fc9] text-white font-semibold text-lg
          rounded-full
          cursor-pointer
          
          transition-transform duration-200 ease-out
          transform-gpu
          
          -translate-x-1 -translate-y-1
          
          hover:translate-x-1 hover:translate-y-1
          
          ${className}
        `}
      >
        {children}
      </button>
    </div>
  );
}