# Microfrontends Project

Проект демонстрирует архитектуру микрофронтендов с использованием Module Federation.

## Технологии

Все проекты используют одинаковый стек:

- **React 19** - UI библиотека
- **TypeScript** - типизация
- **Webpack 5** - сборщик
- **Module Federation** - для подключения remote приложений
- **SWC-loader** - быстрый компилятор

### 1. Установка зависимостей

В каждой папке проекта выполните:

```bash
# main-project
cd main-project && npm install

# microfrontend-1
cd ../microfrontend-1 && npm install

# microfrontend-2
cd ../microfrontend\ -2 && npm install
```

### 2. Запуск всех приложений

Откройте три терминала и запустите каждое приложение:

**Терминал 1 - Microfrontend 1 (порт 3001):**

```bash
cd microfrontend-1
npm run dev
```

**Терминал 2 - Microfrontend 2 (порт 3002):**

```bash
cd "microfrontend -2"
npm run dev
```

**Терминал 3 - Main Project (порт 3000):**

```bash
cd main-project
npm run dev
```
