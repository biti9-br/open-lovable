# BITI9 Vibe Coding Studio

Plataforma de automação e geração de código com IA. Transforme suas ideias em aplicações funcionais com tecnologia de ponta.

## Características

- 🚀 **Dual Mode**: Escolha entre Web Scraper (clone de sites) ou Vibe Coding (geração do zero)
- 🎨 **Geração Inteligente**: IA avançada para criar código limpo e funcional
- 💾 **Histórico de Sessões**: Salve e recupere seus projetos
- 🔧 **Instruções do Sistema**: Configure prompts personalizados para todas as interações
- 📦 **Download de Código**: Baixe seus projetos como arquivos ZIP prontos para uso
- 🚀 **Deploy Automático**: Integração com GCP Cloud Run (mock)
- 🔗 **API de Inicialização**: Inicie gerações via HTTP requests

## Setup

1. **Clone & Install**
```bash
git clone https://github.com/biti9/vibe-coding-studio.git
cd vibe-coding-studio
npm install
```

2. **Configure `.env.local`**

```env
# =================================================================
# AI PROVIDER - Choose your LLM
# =================================================================
GEMINI_API_KEY=your_gemini_api_key        # https://aistudio.google.com/app/apikey
ANTHROPIC_API_KEY=your_anthropic_api_key  # https://console.anthropic.com
OPENAI_API_KEY=your_openai_api_key        # https://platform.openai.com
GROQ_API_KEY=your_groq_api_key            # https://console.groq.com

# =================================================================
# SANDBOX PROVIDER - Choose ONE: Vercel (default) or E2B
# =================================================================
SANDBOX_PROVIDER=vercel  # or 'e2b'

# Option 1: Vercel Sandbox (default)
VERCEL_OIDC_TOKEN=auto_generated_by_vercel_env_pull

# Option 2: E2B Sandbox
# E2B_API_KEY=your_e2b_api_key      # https://e2b.dev
```

3. **Run**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Funcionalidades

### 1. Menu Principal
Escolha entre dois modos de trabalho:
- **Web Scraper**: Clone e transforme websites existentes
- **Vibe Coding**: Crie aplicações do zero com IA

### 2. Instruções do Sistema
Acesse `/admin/system-instructions` para configurar prompts que serão incluídos em todas as interações com a IA.

### 3. Histórico de Sessões
Salve suas sessões de trabalho e recupere-as posteriormente com todo o contexto preservado.

### 4. Download de Código
Baixe o código gerado como um arquivo ZIP completo com estrutura de projeto pronta para uso.

### 5. Deploy (Mock)
Simule o deployment para GCP Cloud Run com feedback visual do processo.

### 6. API de Inicialização
Inicie gerações programaticamente via HTTP:

```bash
POST http://localhost:3000/api/init-generation
{
  "prompt": "Create a landing page for a SaaS product"
}
```

## Tecnologias

- **Frontend**: Next.js 15, React 19, TailwindCSS
- **AI**: Suporte para Gemini, Claude, GPT-4, Groq
- **Sandbox**: Vercel Sandbox ou E2B
- **Storage**: LocalStorage (instruções) + File-based (histórico)

## Licença

MIT

---

© 2024 BITI9 - Business IT Innovation. Transformando empresas através da automação.
