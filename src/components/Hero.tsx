import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">{/* Added pt-16 for header space */}
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light opacity-90"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-primary/20 blur-xl"></div>
      <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-primary-light/30 blur-2xl"></div>
      
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="mb-8">
          <img 
            src="/lovable-uploads/05d527d5-f4b3-4cab-ad26-e5e22f892195.png" 
            alt="Grupo Com Você" 
            className="mx-auto w-60 h-60 mb-6 object-contain"
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Com você, em todas as
          <span className="block text-primary-light">áreas da vida.</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto leading-relaxed opacity-90">
          Um ecossistema que envolve saúde, educação, apoio social, mobilidade, moradia e muito mais — 
          tudo de forma integrada, acessível e feito com propósito.
        </p>
      </div>
    </section>
  );
};

export default Hero;