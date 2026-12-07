export type AppId =
  | 'terminal'
  | 'files'
  | 'about'
  | 'projects'
  | 'resume'
  | 'contact';

export interface WindowInstance {
  id: string;
  appId: AppId;
  title: string;
  workspace: number;
  x: number;
  y: number;
  width: number;
  height: number;
  isMaximized: boolean;
  isMinimized: boolean;
  isFloating: boolean;
  zIndex: number;
  payload?: {
    initialPath?: string;
    initialCommand?: string;
    projectId?: string;
  };
}
