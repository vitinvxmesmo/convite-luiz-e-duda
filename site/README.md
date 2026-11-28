# Noivado Maria Eduarda & Luiz Otavio

Aplicação Next.js com convite interativo, RSVP, lista de presentes, carrinho, Checkout Pro e painel administrativo.

## Desenvolvimento

```bash
cp .env.example .env.local
npm run dev
```

Sem credenciais, a interface funciona em modo demonstração. Os presentes de `lib/demo-data.ts` são apenas exemplos e não são gravados em produção.

## Produção

1. Crie um projeto Firebase, ative Authentication por e-mail/senha e Firestore, publique `firestore.rules` e `firestore.indexes.json`.
2. No Authentication, crie manualmente o primeiro usuário administrador. Copie seu UID e crie pelo Console do Firestore o documento `admins/{uid}` com `active: true`. Não existe cadastro público.
3. Gere uma conta de serviço e preencha as variáveis `FIREBASE_*`. Preserve a chave privada entre aspas e com `\n`.
4. Crie uma aplicação no Mercado Pago, copie o Access Token, configure o webhook HTTPS em `/api/mercado-pago/webhook` e informe o segredo de assinatura.
5. Configure o Cloudinary. A assinatura de upload exige token administrativo válido.
6. Na Vercel, importe o repositório, cadastre todas as variáveis de `.env.example`, defina `NEXT_PUBLIC_SITE_URL` com o domínio final e publique somente após autorização.

## RSVP e migração

Novas confirmações usam `rsvpGroups`, `attendees` e `identityKeys`. A rota pública `/api/rsvp` cria todo o grupo em uma transação e usa chaves SHA-256 para unicidade. A coleção legada `confirmations` permanece bloqueada para o público e não é apagada.

Para gerar apenas o relatório da coleção antiga:

```bash
npm run migrate:confirmations
```

O script é dry-run por padrão e bloqueia `--apply` até que inconsistências e o mapeamento sejam aprovados manualmente.

Ainda dependem de dados reais: data, horário, local, traje, prazo de RSVP, música, catálogo definitivo, credenciais e primeiro administrador.
