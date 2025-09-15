import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Home, Car, BookOpen, Plane } from "lucide-react";

const branches = [
  {
    icon: Heart,
    title: "Saúde Com Você",
    description: "Comunidades como Sacerdotes do Lar, hub de conexão com saúde e bem-estar com humanidade.",
    color: "text-red-500"
  },
  {
    icon: Users,
    title: "Social Com Você",
    description: "Campanhas, parcerias e apoio a projetos sociais. Visibilidade para causas reais.",
    color: "text-yellow-500"
  },
  {
    icon: Home,
    title: "Imóvel Com Você",
    description: "Facilitação de acesso à moradia com parceiros confiáveis e atendimento empático.",
    color: "text-green-500"
  },
  {
    icon: Car,
    title: "Carros Com Você",
    description: "Parcerias com revendas para facilitar compra segura e acessível de veículos.",
    color: "text-blue-500"
  },
  {
    icon: BookOpen,
    title: "Educação Com Você",
    description: "Plataforma educacional colaborativa: aulas, cursos, dicas e conteúdo.",
    color: "text-purple-500"
  },
  {
    icon: Plane,
    title: "Turismo Com Você",
    description: "Turismo colaborativo com influenciadores e parceiros locais.",
    color: "text-indigo-500"
  }
];

const Branches = () => {
  return (
    <section id="nossos-bracos" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-dark">
            Nossos Braços
          </h2>
          <p className="text-xl text-foreground/70">
            Conheça cada vertente do Grupo Com Você
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {branches.map((branch, index) => {
            const IconComponent = branch.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-secondary/30"
              >
                <CardContent className="p-8 text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${branch.color} bg-current/10 mb-6`}>
                    <IconComponent className={`w-8 h-8 ${branch.color}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4 text-primary-dark">
                    {branch.title}
                  </h3>
                  
                  <p className="text-foreground/70 leading-relaxed">
                    {branch.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Branches;