declare module '*/remoteEntry' {
  const content: any;
  export default content;
}

// Типы для remote модулей
type RemoteModule = {
  [key: string]: React.ComponentType<any>;
};

declare module '*' {
  const RemoteModule: RemoteModule;
  export default RemoteModule;
}

