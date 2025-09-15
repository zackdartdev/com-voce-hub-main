import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  mensagem: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verificar se a chave de API do Resend está configurada
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.error("RESEND_API_KEY não encontrada nas variáveis de ambiente");
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Configuração de email não encontrada. Entre em contato com o administrador." 
        }),
        {
          status: 500,
          headers: { 
            "Content-Type": "application/json", 
            ...corsHeaders 
          },
        }
      );
    }

    const resend = new Resend(resendApiKey);
    
    const { nome, email, telefone, assunto, mensagem }: ContactEmailRequest = await req.json();

    // Validar dados obrigatórios
    if (!nome || !email || !telefone || !assunto || !mensagem) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Todos os campos são obrigatórios." 
        }),
        {
          status: 400,
          headers: { 
            "Content-Type": "application/json", 
            ...corsHeaders 
          },
        }
      );
    }

    // Mapear assuntos para nomes legíveis
    const assuntoMap: { [key: string]: string } = {
      partnership: "Parceria",
      health: "Saúde Com Você",
      social: "Social Com Você", 
      property: "Imóvel Com Você",
      cars: "Carros Com Você",
      education: "Educação Com Você",
      tourism: "Turismo Com Você",
      other: "Outros"
    };

    const assuntoTexto = assuntoMap[assunto] || assunto;

    // Enviar e-mail usando Resend
    const { data, error } = await resend.emails.send({
      from: "Grupo Com Você <contato@grupocomvoce.com>",
      to: ["grupocomvoce1@gmail.com"],
      subject: `Novo contato: ${assuntoTexto}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #0066cc; padding-bottom: 10px;">
            Novo Contato - Grupo Com Você
          </h2>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #0066cc; margin-top: 0;">Informações do Contato</h3>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 8px 0; font-weight: bold; width: 30%;">Nome:</td>
                <td style="padding: 8px 0;">${nome}</td>
              </tr>
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 8px 0; font-weight: bold;">E-mail:</td>
                <td style="padding: 8px 0;">${email}</td>
              </tr>
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 8px 0; font-weight: bold;">Telefone:</td>
                <td style="padding: 8px 0;">${telefone}</td>
              </tr>
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 8px 0; font-weight: bold;">Assunto:</td>
                <td style="padding: 8px 0;">${assuntoTexto}</td>
              </tr>
            </table>
          </div>
          
          <div style="background-color: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <h3 style="color: #0066cc; margin-top: 0;">Mensagem</h3>
            <p style="line-height: 1.6; color: #333;">${mensagem.replace(/\n/g, '<br>')}</p>
          </div>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #e7f3ff; border-radius: 8px;">
            <p style="margin: 0; color: #0066cc; font-size: 14px;">
              <strong>Enviado pelo site:</strong> Formulário de contato do Grupo Com Você<br>
              <strong>Data:</strong> ${new Date().toLocaleString('pt-BR')}
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Erro ao enviar e-mail:", error);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Erro ao enviar e-mail. Tente novamente." 
        }),
        {
          status: 500,
          headers: { 
            "Content-Type": "application/json", 
            ...corsHeaders 
          },
        }
      );
    }

    console.log("E-mail enviado com sucesso:", data);
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "E-mail enviado com sucesso!",
        data: data 
      }),
      {
        status: 200,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );

  } catch (error) {
    console.error("Erro no processamento:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: "Erro interno do servidor. Tente novamente." 
      }),
      {
        status: 500,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );
  }
};

serve(handler);