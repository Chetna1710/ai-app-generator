import InputField from "../ui/InputField";
import ButtonField from "../ui/ButtonField";
import StatCard from "../ui/StatCard";

import TableWidget from "../widgets/TableWidget";
import FormWidget from "../widgets/FormWidget";
import ChartWidget from "../widgets/ChartWidget";

export const componentRegistry = {
  input: InputField,
  email: InputField,
  button: ButtonField,
  stat: StatCard,

  table: TableWidget,
  form: FormWidget,
  chart: ChartWidget,
};