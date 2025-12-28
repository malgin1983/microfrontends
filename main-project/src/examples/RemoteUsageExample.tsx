import React, { Suspense, lazy } from 'react';
import RemoteComponent from '../components/RemoteComponent';

/**
 * Примеры использования remote компонентов через Module Federation
 * 
 * Раскомментируйте нужный пример после настройки remote приложения
 */

// Способ 1: Использование компонента RemoteComponent
export const ExampleWithRemoteComponent: React.FC = () => {
  return (
    <div>
      <h3>Пример с RemoteComponent</h3>
      <RemoteComponent
        remoteName="remoteApp"
        componentName="Button"
        fallback={<div>Загрузка кнопки...</div>}
        onClick={() => console.log('Clicked!')}
        label="Нажми меня"
      />
    </div>
  );
};

// Способ 2: Использование React.lazy (рекомендуется)
export const ExampleWithReactLazy: React.FC = () => {
  // Динамический импорт remote компонента
  const RemoteButton = lazy(() => import('remoteApp/Button'));

  return (
    <div>
      <h3>Пример с React.lazy</h3>
      <Suspense fallback={<div>Загрузка...</div>}>
        <RemoteButton onClick={() => console.log('Clicked!')} label="Нажми меня" />
      </Suspense>
    </div>
  );
};

// Способ 3: Использование нескольких remote компонентов
export const ExampleWithMultipleRemotes: React.FC = () => {
  const RemoteButton = lazy(() => import('remoteApp/Button'));
  const RemoteCard = lazy(() => import('remoteApp/Card'));

  return (
    <div>
      <h3>Пример с несколькими remote компонентами</h3>
      <Suspense fallback={<div>Загрузка...</div>}>
        <RemoteCard title="Заголовок карточки">
          <RemoteButton label="Кнопка в карточке" />
        </RemoteCard>
      </Suspense>
    </div>
  );
};

// Способ 4: Обработка ошибок при загрузке
export const ExampleWithErrorHandling: React.FC = () => {
  const [hasError, setHasError] = React.useState(false);

  const RemoteComponent = lazy(() =>
    import('remoteApp/Component').catch(() => {
      setHasError(true);
      // Возвращаем fallback компонент
      return { default: () => <div>Компонент недоступен</div> };
    })
  );

  if (hasError) {
    return <div>Ошибка загрузки remote компонента</div>;
  }

  return (
    <Suspense fallback={<div>Загрузка...</div>}>
      <RemoteComponent />
    </Suspense>
  );
};

