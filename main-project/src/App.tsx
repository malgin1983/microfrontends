import React, { Suspense, lazy } from 'react';

// Динамический импорт remote компонентов
const Counter = lazy(() => import('microfrontend1/Counter'));
const TodoList = lazy(() => import('microfrontend2/TodoList'));

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Microfrontends Host Application</h1>
        <p>Главное приложение с подключенными микрофронтами</p>
      </header>
      <main className="app-main">
        <div className="microfrontends-container">
          <section className="microfrontend-section">
            <h2>Microfrontend 1 - Счетчик</h2>
            <Suspense
              fallback={
                <div className="loading">Загрузка счетчика...</div>
              }
            >
              <Counter initialValue={0} step={1} />
            </Suspense>
          </section>

          <section className="microfrontend-section">
            <h2>Microfrontend 2 - Список задач</h2>
            <Suspense
              fallback={
                <div className="loading">Загрузка списка задач...</div>
              }
            >
              <TodoList />
            </Suspense>
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;

