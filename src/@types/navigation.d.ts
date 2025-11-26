export type RootStackParamList = {
  Inicio: undefined;
  Home: undefined;
  Login: undefined;
  LoginRegistrarnumber: undefined;
  LoginVerificarNumber: undefined;
  StoryHome: undefined;
  Favoritos: undefined;
  Notificacoes: undefined;
  Perfil: undefined;
  Produto: undefined;
  Categorias: undefined;
  CategoriaSub: { title: string };
  Termos: undefined;
  Marcas: undefined;
  Explorar:undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
