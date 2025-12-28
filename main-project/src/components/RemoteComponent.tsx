import React, { Suspense, ComponentType } from 'react';

interface RemoteComponentProps {
  remoteName: string;
  componentName: string;
  fallback?: React.ReactNode;
  [key: string]: any;
}

/**
 * Компонент для загрузки и отображения remote компонентов через Module Federation
 * 
 * @example
 * <RemoteComponent 
 *   remoteName="remoteApp" 
 *   componentName="Button" 
 *   fallback={<div>Загрузка...</div>}
 * />
 */
const RemoteComponent: React.FC<RemoteComponentProps> = ({
  remoteName,
  componentName,
  fallback = <div>Загрузка компонента...</div>,
  ...props
}) => {
  const [Component, setComponent] = React.useState<ComponentType<any> | null>(null);
  const [error, setError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    const loadRemoteComponent = async () => {
      try {
        // Динамический импорт remote модуля
        const module = await import(/* webpackIgnore: true */ `${remoteName}/${componentName}`);
        const RemoteComponent = module.default || module[componentName];
        
        if (!RemoteComponent) {
          throw new Error(
            `Компонент "${componentName}" не найден в remote "${remoteName}"`
          );
        }
        
        setComponent(() => RemoteComponent);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Ошибка загрузки компонента'));
        console.error(`Ошибка загрузки remote компонента ${remoteName}/${componentName}:`, err);
      }
    };

    loadRemoteComponent();
  }, [remoteName, componentName]);

  if (error) {
    return (
      <div style={{ padding: '1rem', color: 'red', border: '1px solid red', borderRadius: '4px' }}>
        <strong>Ошибка:</strong> {error.message}
      </div>
    );
  }

  if (!Component) {
    return <>{fallback}</>;
  }

  return (
    <Suspense fallback={fallback}>
      <Component {...props} />
    </Suspense>
  );
};

export default RemoteComponent;

