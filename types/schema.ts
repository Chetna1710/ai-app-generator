export interface ComponentConfig {
  id: string;
  type: string;

  label?: string;
  placeholder?: string;

  text?: string;

  title?: string;
  description?: string;

  value?: string;

  columns?: string[];
  rows?: string[][];
}

export interface AppConfig {
  title: string;
  components: ComponentConfig[];
}