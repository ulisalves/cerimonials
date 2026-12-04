
import { createServer } from "node:http";
import {
  SESClient,
  SendEmailCommand
} from "@aws-sdk/client-ses";

const ses = new SESClient({
  region: "sa-east-1"
});

const ALLOWED_ORIGINS = [
  "https://d2b8vp43m4p1rw.cloudfront.net",
  "http://127.0.0.1:3000"
];

const EMAIL_FROM = "ulisalves.tivit@gmail.com";
const EMAIL_TO = "aliaguia@yahoo.com.br";

const server = createServer(async (req, res) => {
  const origin = req.headers.origin;

  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const route = req.url;

  if (
    req.method !== "POST" ||
    !["/newsletter", "/fale-conosco", "/cotacao", "/depoimento"].includes(route)
  ) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({
      success: false,
      message: "Rota não encontrada."
    }));
  }

  try {
    let body = "";

    for await (const chunk of req) {
      body += chunk;

      if (body.length > 4096) {
        res.writeHead(413, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
          success: false,
          message: "Requisição muito grande."
        }));
      }
    }

    const data = JSON.parse(body);

    const email = String(data.email || "").trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
            route !== "/depoimento" &&
            (!email || email.length > 254 || !emailRegex.test(email))
        ) {
            res.writeHead(400, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({
            success: false,
            message: "Informe um e-mail válido."
            }));
    }

    // ROTA NEWSLETTER
    if (route === "/newsletter") {
      await ses.send(new SendEmailCommand({
        Source: EMAIL_FROM,
        Destination: {
          ToAddresses: [EMAIL_TO]
        },
        Message: {
          Subject: {
            Data: "Newsletters",
            Charset: "UTF-8"
          },
          Body: {
            Text: {
              Data: email,
              Charset: "UTF-8"
            }
          }
        }
      }));

      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({
        success: true,
        message: "Inscrição enviada com sucesso."
      }));
    }

    // ROTA FALE CONOSCO
    if (route === "/fale-conosco") {
      const name = String(data.name || "").trim();
      const phone = String(data.phone || "").trim();
      const message = String(data.message || "").trim();

      if (
        !name || name.length > 150 ||
        !phone || phone.length > 30 ||
        !message || message.length > 2000
      ) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
          success: false,
          message: "Preencha corretamente todos os campos."
        }));
      }

      const emailBody = [
        "Nova mensagem recebida pelo site Aline Eventos.",
        "",
        `Nome: ${name}`,
        `Telefone: ${phone}`,
        `E-mail: ${email}`,
        "",
        "Mensagem:",
        message
      ].join("\n");

      await ses.send(new SendEmailCommand({
        Source: EMAIL_FROM,
        Destination: {
          ToAddresses: [EMAIL_TO]
        },
        ReplyToAddresses: [email],
        Message: {
          Subject: {
            Data: "Fale Conosco",
            Charset: "UTF-8"
          },
          Body: {
            Text: {
              Data: emailBody,
              Charset: "UTF-8"
            }
          }
        }
      }));

      res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({
        success: true,
        message: "Mensagem enviada com sucesso."
      }));
    }

    // ROTA SOLICITAÇÃO DE ORÇAMENTO
    if (route === "/cotacao") {
      const name = String(data.name || "").trim();
      const phone = String(data.phone || "").trim();
      const eventType = String(data.eventType || "").trim();
      const eventDate = String(data.eventDate || "").trim();
      const message = String(data.message || "").trim();

      if (
        !name || name.length > 150 ||
        !phone || phone.length > 30 ||
        !eventType || eventType.length > 100 ||
        eventDate.length > 20 ||
        message.length > 2000
      ) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
          success: false,
          message: "Preencha corretamente os dados da solicitação."
        }));
      }

      const emailBody = [
        "Nova solicitação de orçamento recebida pelo site Aline Eventos.",
        "",
        `Nome: ${name}`,
        `E-mail: ${email}`,
        `Telefone: ${phone}`,
        `Tipo de evento: ${eventType}`,
        `Data do evento: ${eventDate || "Não informada"}`,
        "",
        "Mensagem:",
        message || "Nenhuma mensagem adicional."
      ].join("\n");

      await ses.send(new SendEmailCommand({
        Source: EMAIL_FROM,
        Destination: {
          ToAddresses: [EMAIL_TO]
        },
        ReplyToAddresses: [email],
        Message: {
          Subject: {
            Data: "Cotação",
            Charset: "UTF-8"
          },
          Body: {
            Text: {
              Data: emailBody,
              Charset: "UTF-8"
            }
          }
        }
      }));

      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({
        success: true,
        message: "Solicitação de orçamento enviada com sucesso."
      }));
    }

        // ROTA ENVIO DE DEPOIMENTO
    if (route === "/depoimento") {
      const name = String(data.name || "").trim();
      const category = String(data.category || "").trim();
      const message = String(data.message || "").trim();

      if (
        !name || name.length > 150 ||
        !category || category.length > 100 ||
        !message || message.length > 1000
      ) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
          success: false,
          message: "Preencha corretamente todos os campos do depoimento."
        }));
      }

      const emailBody = [
        "Novo depoimento recebido pelo site Aline Eventos.",
        "",
        `Nome: ${name}`,
        `Tipo de evento: ${category}`,
        "",
        "Depoimento:",
        message,
        "",
        "Este depoimento aguarda análise e aprovação antes de qualquer publicação."
      ].join("\n");

      await ses.send(new SendEmailCommand({
        Source: EMAIL_FROM,
        Destination: {
          ToAddresses: [EMAIL_TO]
        },
        Message: {
          Subject: {
            Data: "Novo depoimento para análise",
            Charset: "UTF-8"
          },
          Body: {
            Text: {
              Data: emailBody,
              Charset: "UTF-8"
            }
          }
        }
      }));

      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({
        success: true,
        message: "Seu depoimento foi recebido e será analisado."
      }));
    }

  } catch (error) {
    console.error("Erro ao processar requisição:", error);

    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      success: false,
      message: "Não foi possível enviar sua mensagem."
    }));
  }
});

const [host, port] = process.env.AWS_LAMBDA_HTTP_ENDPOINT.split(":");

server.listen(port, host, () => {
  console.log(`Newsletter API executando em ${host}:${port}`);
});
