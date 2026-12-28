# Passo a Piano

Passo a Piano é um aplicativo Android de aprendizagem de piano desenvolvido em React Native com Expo.

## Funcionalidades da primeira versão

- Cinco áreas principais: início, aprender, árvore, repertório e progresso.
- Currículo inicial organizado por categorias, tópicos e pré-requisitos.
- Estados de aprendizagem: não iniciado, em andamento, estudado, em prática, dominado e precisa revisar.
- Persistência local com SQLite.
- Cronômetro de prática e registro de sessões em minutos.
- Tempo planejado editável, confiança e observações por tópico.
- Árvore visual de habilidades e bloqueios por pré-requisitos.
- Repertório com obras em domínio público e indicação de preparação necessária.
- Estatísticas reais calculadas a partir do progresso registrado.
- Aulas com explicações em etapas, exemplos práticos e ilustrações vetoriais offline.
- Três buscas de videoaulas por tópico (aula, exercícios e demonstração), abertas no YouTube.
- Minigame com 12 níveis curtos em quatro módulos, incluindo leitura, alterações, tons e semitons, escalas e tríades.
- Modo livre configurável que mistura desafios de todos os níveis até o limite escolhido.
- Progresso da nova trilha salvo no SQLite; o histórico anterior do minigame continua disponível e não libera os novos níveis.
- Área Aprender organizada em módulos menores e expansíveis para facilitar a navegação pelos tópicos.

As buscas do YouTube usam resultados atuais sem exibir títulos ou canais inventados. A API oficial não está configurada; uma chave da API embutida no aplicativo ficaria exposta no APK, por isso a versão atual abre buscas específicas para cada conteúdo.

## Tecnologias

- Expo SDK 58
- React Native 0.88
- TypeScript
- React Navigation
- expo-sqlite

## Executar localmente

1. Instale Node.js 24 LTS e JDK 17.
2. Execute `npm install`.
3. Execute `npm start`.
4. Use um emulador Android ou o aplicativo Expo Go.

## Validar o código

```powershell
npm run typecheck
```

## Gerar APK pelo GitHub Actions

Qualquer commit enviado para `main` executa o workflow [Build Android APK](.github/workflows/android.yml):

1. instala Node.js e JDK;
2. configura o Android SDK;
3. executa o typecheck;
4. gera o projeto Android nativo com Expo;
5. compila um APK debug;
6. publica o APK na página Actions como artefato.

Para uma versão estável, envie uma tag:

```powershell
git tag v1.0.0
git push origin v1.0.0
```

O workflow de release gera um APK unsigned e cria uma GitHub Release.

## Instalar o APK

1. Entre na execução da ação no GitHub.
2. Baixe o artefato `PianoPath-debug`.
3. Extraia o arquivo `app-debug.apk`.
4. No Android, permita a instalação desta origem e instale o APK.

## Estrutura

```text
src/
  data/
    curriculum.ts
    repertoire.ts
  lib/
    database.ts
.github/workflows/
  android.yml
  release.yml
```
