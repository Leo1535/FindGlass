# FindGlass - MVP Acessibilidade

## Integrantes do Grupo
- Gabriel Gaioti Pinto
- Leonardo Antonio da Silva
- Otavio Augusto de Assis Zinidarcis
- Yasmin
- 7º Período - Ciência da Computação

## O Projeto
O FindGlass é um ecossistema de rastreamento focado em acessibilidade para idosos e pessoas com TDAH. Este MVP foca no aplicativo mobile (simulado via Web View) que serve como central de comando para as micro-tags. O hardware (BLE) e o mapa foram mockados para validar a interface e a experiência do usuário.

## Como a IA foi utilizada (Spec Driven Design)
Seguindo as diretrizes da disciplina, não solicitamos a geração de código direto para a IA. O fluxo foi:
1. Utilizamos a Inteligência Artificial para gerar um documento de regras de negócio, UI/UX e arquitetura (localizado em `docs/SPECIFICATION.md`).
2. Após validar se os critérios de acessibilidade (alto contraste, botões grandes) estavam corretos, fornecemos o `.md` como contexto base.
3. A IA gerou o código React + Tailwind lendo estritamente o que estava especificado, evitando alucinações e garantindo um escopo fechado.

## Principais Aprendizados
- **Controle de Escopo:** O Spec Driven Design impede que a IA adicione bibliotecas desnecessárias.
- **Produtividade:** Mockar dependências de hardware permitiu ter um MVP testável visualmente em minutos.
- **Acessibilidade:** Desenvolver pensando em alto contraste e fontes grandes exige componentes customizados desde o início, o que foi facilitado pelo uso do Tailwind CSS mapeado na especificação.

## Como rodar o projeto localmente (Avaliação)
1. Instale as dependências: `npm install`
2. Rode o servidor de desenvolvimento: `npm run dev`
3. Abra a URL local no navegador.