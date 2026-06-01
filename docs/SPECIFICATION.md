# Especificação de Requisitos e Arquitetura — MVP FindGlass
**Versão:** 1.0.0  
**Autor:** Engenheiro de Software Sênior & Especialista em Spec Driven Design  
**Status:** Aguardando Aprovação  

---

## 1. Visão Geral do Produto
O **FindGlass** é um aplicativo mobile focado em acessibilidade, projetado especificamente para auxiliar idosos e indivíduos com TDAH (Transtorno do Déficit de Atenção com Hiperatividade) a localizarem seus objetos essenciais do dia a dia. Através de micro-tags rastreadoras conectadas via Bluetooth de baixo consumo energético (BLE), o aplicativo permite gerenciar tags, visualizar localizações e acionar alertas vibratórios e auditivos de alta eficácia ("Colar Direcional").

### Restrições/Premissas do MVP
1. **Ambiente de Simulação (Web Companion):** O MVP será apresentado por meio de uma interface Web que simula um dispositivo móvel físico (*Frame de Smartphone* de alta qualidade), facilitando a homologação visual e interação direta no navegador de testes.
2. **Mocking de Hardware:** Sem a infraestrutura física das micro-tags, a comunicação Bluetooth Low Energy (BLE), a telemetria das baterias externos e os dados de geolocalização por satélite serão logicamente mockados em memória para fornecer uma experiência realista.

---

## 2. Princípios de UI/UX para Acessibilidade (Idosos & TDAH)
Para atender às necessidades cognitivas e motoras do público-alvo, a interface do FindGlass seguirá as diretrizes abaixo:
- **Alto Contraste Visual:** Utilização de paletas em conformidade com as diretrizes do WCAG AA (contraste mínimo de 4.5:1 para texto normal e 3:1 para texto grande).
- **Tipografia Expandida:** Fontes de tamanho mínimo `16px` para leitura confortável e displays robustos (`24px+`) para identificadores rápidos de status.
- **Áreas de Toque Generosas:** Botões interativos com altura e largura mínima estabelecidas em `48px` (equivalente ao padrão de acessibilidade mobile da Apple/Google).
- **Simplicidade Cognitiva:** Redução de poluição de dados na tela. Cada passo de preenchimento ou aviso visual possui apenas as informações essenciais necessárias para mitigar a fadiga de atenção comum em pessoas com TDAH.
- **Feedback Multissensorial:** Implementação de feedbacks dinâmicos (vibração virtual piscando na tela, animações de onda elástica e sons indicativos de sucesso ou busca).

---

## 3. Especificação Funcional (Mapeamento de Features)

### Feature 1: Tela Inicial (Dashboard de Tags)
- **Visualização Primária:** Lista vertical de cartões de alta legibilidade representando as tags ativas.
- **Atributos de Item:**
  - **Nome amigável:** Ex: "Óculos", "Chaves de casa".
  - **Ícone Identificador:** Representações gráficas claras (Ex: óculos, chaves, carteiras).
  - **Indicador de Bateria:** Indicador visual em progresso e porcentagem de cores dinâmicas (Verde: saudável, Amarelo: moderado, Vermelho: crítico).
  - **Status de Conexão:** Badge em destaque — `Conectado` (Verde) ou `Fora de alcance` (Cinza).
- **Ações Rápidas:** Toque em qualquer item direciona imediatamente para o módulo de localização da tag em questão.

### Feature 2: Fluxo de Adição de Tag (Scanner BLE)
- **Gatilho:** Botão proeminente de ação flutuante (FAB) ou cabeçalho superior "+ Dispositivo" visível no Dashboard.
- **Estágio 1 - Busca Ativa (Scanning):**
  - Transição para overlay animado de "Buscando novas tags por perto...".
  - Exibição de um spinner de radar emanando ondas concêntricas com duração exata de **3 segundos** para mimetizar o período de handshake RF.
- **Estágio 2 - Identificação:**
  - Após 3 segundos, exibe um formulário simplificado apresentando o dispositivo encontrado temporariamente.
  - Campos: "Nome da Tag" (Ex: Mochila, Controle Remoto) e "Selecione o Ícone" (uma grade direta de 6 ícones populares).
- **Estágio 3 - Confirmação:**
  - Botão grande "Concluir Cadastro". Adiciona a nova tag dinamicamente ao estado global do Dashboard com 100% de bateria e status conectado.

### Feature 3: Tela de Localização & Mapeamento (Mock de Mapa)
- **Visualização do Mapa:** Exibição de um mapa interativo ocupando a porção superior da tela (utilizando Leaflet/OpenStreetMap no ambiente web para prover zoom e navegação espacial real, de forma limpa e performática, simulando o comportamento nativo de mapas).
- **Pin Estático/Dinâmico:** Um marcador (Pin) customizado da tag selecionada posicionado nas coordenadas mockadas associadas à tag (ex: centro urbano ou proximidade).
- **Informações Adicionais:** Exibição de distância estimada de proximidade em metros (Ex: "Há cerca de 3 metros de você").

### Feature 4: Botão de Acionamento do "Colar Direcional"
- **Visualização:** Botão proeminente de largura total posicionado logo abaixo da seção de mapas na tela de geolocalização.
- **Estética do Botão:** Cor forte de destaque (alto contraste), design táctil redondo de fácil alcance visual.
- **Ação:** Ao clicar no botão "Acionar Colar Direcional":
  - Ativação imediata de um alerta na tela (Toast e/ou Modal acessível) informando: *"Colar vibrando! Siga a direção indicada"*.
  - Animação de pulso sonoro visual dinâmico em torno do marcador no mapa para ilustrar graficamente a vibração em andamento do hardware físico.
  - Temporizador automático para desligar após 5 segundos, ou opção do usuário para interromper com botão "Desligar Alerta".

---

## 4. Arquitetura de Software e Fluxo de Dados (Web View Prototype)

O MVP será construído utilizando **React (v19)** com o empacotador super rápido **Vite**, estilizado unicamente via **Tailwind CSS (v4)** e animações robustas do **Motion**.

### Estrutura de Diretórios Proposta

```
/src
  ├── assets/            # Imagens e vetores adicionais
  ├── components/        # Componentes compartilhados reutilizáveis
  │     ├── MapView.tsx      # Componente com mapa Leaflet para visualização web realista
  │     ├── ScannerModal.tsx # Radar de busca Bluetooth simulada (3s)
  │     └── DeviceFrame.tsx  # Moldura estética de smartphone mobile
  ├── context/           # Gerenciador de estado global
  │     └── TagContext.tsx   # Estado persistido em cache das tags cadastradas
  ├── App.tsx            # View controller primária (Chaveador de telas/tabs)
  ├── index.css          # Ponto de entrada CSS unificado com Tailwind
  ├── main.tsx           # Ponto de bootstrapping da aplicação
  └── types.ts           # Definições estritas de interfaces TypeScript
```

### Modelo de Dados da Tag (TypeScript)

```typescript
export interface TrackableTag {
  id: string;
  name: string;
  icon: string; // ex: 'Glasses', 'Key', 'Briefcase', 'Wallet', 'Compass', 'Dog'
  batteryLevel: number; // 0-100
  isConnected: boolean;
  latitude: number;
  longitude: number;
  lastSeen: string;
  description?: string;
}
```

---

## 5. Plano de Execução Técnica

A fim de assegurar o máximo rigor de engenharia de software e feedback incremental, iremos implementar o projeto nas seguintes seções:
1. **Passo 1: Fundações e State Management** — Criação do arquivo de tipos, do Context de gerenciamento de tags de forma robusta e persistente (`localStorage` para o usuário não perder alterações se atualizar o iframe) e do esqueleto do simulador mobile de Smartphone.
2. **Passo 2: Dashboard e Interface Acessível** — Construção do layout com contraste rigoroso, fontes aumentadas, listagem dinâmica e indicadores coloridos de status.
3. **Passo 3: Módulo Scanner BLE** — Implementação do modal de busca Bluetooth de 3 segundos com animações fluidas do `motion` e adição física da tag ao estado.
4. **Passo 4: Integração de Mapas e o Alerta do Colar** — Montagem do mapa dinâmico via Leaflet (OpenStreetMap) no ambiente web, exibindo o pin customizado, bem como o acionamento tátil do Colar Direcional com feedbacks audiovisuais de alta legibilidade.

---
*Aguardando sua revisão e formal aprovação para progredirmos para o desenvolvimento imediato do código-fonte do Passo 1!*
