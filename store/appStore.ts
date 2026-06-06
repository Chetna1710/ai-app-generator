import { create } from "zustand";

type AppStore = {
  jsonConfig: string;
  setJsonConfig: (config: string) => void;
};

const defaultConfig = `{
  "title": "Employee Dashboard",
  "components": [
    {
      "id": "1",
      "type": "stat",
      "title": "Employees",
      "value": "1250"
    },
    {
      "id": "2",
      "type": "stat",
      "title": "Revenue",
      "value": "$250K"
    },
    {
      "id": "3",
      "type": "input",
      "label": "Employee Name",
      "placeholder": "Enter employee name"
    },
    {
      "id": "4",
      "type": "button",
      "text": "Submit"
    },
    {
      "id": "5",
      "type": "table",
      "title": "Employees",
      "columns": [
        "Name",
        "Role",
        "Salary"
      ],
      "rows": [
        ["John", "Developer", "$50k"],
        ["Sarah", "Manager", "$70k"],
        ["Alex", "Designer", "$45k"]
      ]
    },
    {
      "id": "6",
      "type": "chart"
    },
    {
      "id": "7",
      "type": "form"
    }
  ]
}`;

export const useAppStore = create<AppStore>((set) => ({
  jsonConfig: defaultConfig,
  setJsonConfig: (config) =>
    set({ jsonConfig: config }),
}));