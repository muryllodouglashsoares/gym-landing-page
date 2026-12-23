# Fluxo de leads

Visitante → formulário React → validação no cliente → server function → validação no servidor → webhook do Make → Google Sheets.

| Campo | Tipo | Obrigatório | Regra |
|---|---|---|---|
| nome | texto | sim | 2 a 120 caracteres (dado pessoal) |
| email | texto | sim | e-mail válido, até 254 (dado pessoal) |
| telefone | texto | não | 10 a 15 dígitos, até 30 caracteres (dado pessoal) |
| modalidade | texto | não | uma das opções do formulário |
| mensagem | texto | não | até 1000 caracteres (texto livre) |
| envioId | UUID | não | enviado pelo site; igual nas novas tentativas |
| origem | texto | servidor | `site-forja-contato` |
| enviadoEm | data ISO 8601 | servidor | momento do envio |

- **Respostas:** `{ ok: true }` ou `{ ok: false, error }`. Corpo acima de 16 KB (pelo `content-length`) recebe 413. Outra origem recebe 403.
- **Honeypot:** `empresa` preenchido retorna sucesso sem encaminhar.
- **Falhas:** timeout de 8 s, erro HTTP ou de rede retornam mensagem genérica.
- **Variável:** `CONTACT_WEBHOOK_URL` (https), somente no servidor.

## Pendências externas (não verificadas)

- Mapear `envioId` no Make e descartar IDs repetidos. Sem isso, pode haver linhas duplicadas.
- Gravar valores como *Raw* no Sheets, para evitar injeção de fórmulas.
- Registrar quem tem acesso à planilha e ao cenário, e definir retenção e exclusão (não há rotina no código).
- Configurar limite de taxa na Cloudflare.
- Se `VITE_GA_MEASUREMENT_ID` estiver ativo, há coleta de analytics sem aviso na página.
