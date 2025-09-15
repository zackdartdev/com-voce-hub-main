import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, Handshake, MessageCircle } from "lucide-react";

const Partnership = () => {
  const options = [
    {
      icon: DollarSign,
      title: "Patrocinar um projeto",
      description: "Invista em iniciativas que transformam vidas e geram impacto real"
    },
    {
      icon: Handshake,
      title: "Ser um parceiro estratégico",
      description: "Colabore conosco em projetos de longo prazo e cresça junto"
    },
    {
      icon: MessageCircle,
      title: "Fazer parte das nossas comunidades",
      description: "Conecte-se com pessoas que compartilham dos mesmos valores"
    }
  ];

  return (
    <section id="parcerias" className="py-20 bg-gradient-to-b from-white to-primary/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary-dark">
            Seja Parceiro
          </h2>
          
          <p className="text-lg text-foreground/80 leading-relaxed">
            Se você é profissional da saúde, educador, empresário, investidor ou alguém que acredita no 
            <strong className="text-primary"> impacto social como ferramenta de transformação</strong>, 
            existe um espaço para você aqui.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {options.map((option, index) => {
            const IconComponent = option.icon;
            return (
              <Card 
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-primary/5"
              >
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4 text-primary-dark">
                    {option.title}
                  </h3>
                  
                  <p className="text-foreground/70 leading-relaxed">
                    {option.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center">
          <Button 
            size="lg"
            className="bg-primary hover:bg-primary-dark transition-all duration-300 text-lg px-8 py-6"
          >
            Quero ser parceiro
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Partnership;