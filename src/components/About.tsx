import { Button } from "@/components/ui/button";
import celebrationField from "@/assets/celebration-field.jpg";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-b from-white to-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary-dark">
            O que é o Grupo Com Você
          </h2>
          
          <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
            <p>
              O Grupo Com Você é uma iniciativa que reúne diferentes áreas essenciais da vida em uma só estrutura: 
              <strong className="text-primary"> saúde, social, educação, transporte, moradia, turismo</strong> e mais.
            </p>
            
            <p>
              Cada frente funciona com autonomia, mas todas estão conectadas por um mesmo propósito:
            </p>
            
            <div className="bg-primary/5 p-8 rounded-2xl my-8">
              <p className="text-2xl font-semibold text-primary-dark">
                Um ambiente de conexão e negócios do reino.
              </p>
            </div>
            
            <div className="my-12">
              <img 
                src={celebrationField} 
                alt="Pessoas celebrando Jesus em campo verde harmonioso" 
                className="w-full max-w-3xl mx-auto rounded-2xl shadow-lg animate-fade-in hover-scale"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;