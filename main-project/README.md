# Microfrontends Host Application

Главное приложение для подключения microfrontend проектов через Module Federation.

## Технологии

- **React 19** - UI библиотека
- **TypeScript** - типизация
- **Webpack 5** - сборщик
- **Module Federation** - для подключения remote приложений
- **SWC-loader** - быстрый компилятор TypeScript/JavaScript
- **ESLint** - линтер
- **Prettier** - форматирование кода

## Установка

```bash
npm install
```

## Разработка

```bash
npm run dev
```

Приложение будет доступно на `http://localhost:3000`

## Сборка

```bash
npm run build
```

## Линтинг

```bash
# Проверка
npm run lint

# Автоисправление
npm run lint:fix
```

## Форматирование

```bash
# Форматирование
npm run format

# Проверка форматирования
npm run format:check
```

## Структура проекта

```
microfrontends-host/
├── public/
│   └── index.html          # HTML шаблон
├── src/
│   ├── components/         # Компоненты приложения
│   │   └── RemoteComponent.tsx  # Утилита для загрузки remote компонентов
│   ├── examples/           # Примеры использования
│   │   └── RemoteUsageExample.tsx
│   ├── types/              # TypeScript типы
│   │   └── module-federation.d.ts
│   ├── App.tsx             # Главный компонент
│   ├── index.tsx           # Точка входа
│   └── index.css           # Глобальные стили
├── webpack.config.js       # Конфигурация Webpack с Module Federation
├── tsconfig.json           # Конфигурация TypeScript
├── .eslintrc.json          # Конфигурация ESLint
└── .prettierrc.json        # Конфигурация Prettier
```

## Подключение Remote приложений

### Шаг 1: Настройка webpack.config.js

Добавьте remote приложения в секцию `remotes`:

```javascript
remotes: {
  'remoteApp': 'remoteApp@http://localhost:3001/remoteEntry.js',
  'anotherApp': 'anotherApp@http://localhost:3002/remoteEntry.js',
}
```

### Шаг 2: Использование в компонентах

#### Способ 1: React.lazy (рекомендуется)

```typescript
import React, { Suspense, lazy } from 'react';

const RemoteButton = lazy(() => import('remoteApp/Button'));

const MyComponent = () => {
  return (
    <Suspense fallback={<div>Загрузка...</div>}>
      <RemoteButton onClick={() => console.log('Clicked!')} label="Нажми меня" />
    </Suspense>
  );
};
```

#### Способ 2: RemoteComponent (утилита)

```typescript
import RemoteComponent from './components/RemoteComponent';

const MyComponent = () => {
  return (
    <RemoteComponent
      remoteName="remoteApp"
      componentName="Button"
      fallback={<div>Загрузка...</div>}
      onClick={() => console.log('Clicked!')}
      label="Нажми меня"
    />
  );
};
```

### Шаг 3: Настройка shared зависимостей

В `webpack.config.js` уже настроены shared зависимости для React и React-DOM. 
Убедитесь, что remote приложения используют те же версии:

```javascript
shared: {
  react: {
    singleton: true,
    requiredVersion: '^19.0.0',
    eager: true,
  },
  'react-dom': {
    singleton: true,
    requiredVersion: '^19.0.0',
    eager: true,
  },
}
```

## Примеры использования

Смотрите файл `src/examples/RemoteUsageExample.tsx` для различных примеров подключения remote компонентов.

## Требования к Remote приложениям

Remote приложения должны:

1. Использовать Webpack 5 с Module Federation
2. Экспортировать компоненты через `exposes` в конфигурации
3. Использовать те же версии React (19.x) и React-DOM
4. Быть доступными по указанному URL

Пример конфигурации remote приложения:

```javascript
new ModuleFederationPlugin({
  name: 'remoteApp',
  filename: 'remoteEntry.js',
  exposes: {
    './Button': './src/components/Button',
    './Card': './src/components/Card',
  },
  shared: {
    react: { singleton: true, requiredVersion: '^19.0.0' },
    'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
  },
})
```

