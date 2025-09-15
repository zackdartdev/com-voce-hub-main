import { Button } from "@/components/ui/button";

const Mission = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-primary-light/10">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary-dark leading-tight">
            A vida é feita de muitas áreas. E a gente quer estar com você em todas elas.
          </h2>
          
          <div className="space-y-8 text-lg text-foreground/80 leading-relaxed">
            <p>
              O Grupo Com Você é um <strong className="text-primary-dark">ecossistema de especialidades</strong> que nasceu com o objetivo de integrar, 
              simplificar e transformar o acesso a diferentes áreas fundamentais da vida — como saúde, educação, 
              assistência social, mobilidade, moradia e turismo.
            </p>
            
            <p>
              Criamos soluções <strong className="text-primary">acessíveis, acolhedoras e interconectadas</strong>, com foco em inovação, 
              agilidade e cuidado contínuo.
            </p>
            
            <p>
              Cada frente funciona com autonomia, mas todas compartilham um mesmo propósito:
            </p>
            
            <div className="bg-gradient-to-r from-primary to-primary-dark p-8 rounded-2xl text-center my-12">
              <p className="text-2xl md:text-3xl font-bold text-white">
                Gerar oportunidades em um ambiente sadio com princípios e valores.
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary-dark transition-all duration-300 text-lg px-8 py-6"
            >
              Conheça os braços do grupo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;