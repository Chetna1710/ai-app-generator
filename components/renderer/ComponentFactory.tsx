import UnknownComponent from "../fallback/UnknownComponent";
import { componentRegistry } from "./componentRegistry";

import { ComponentConfig } from "@/types/schema";

type Props = {
  component: ComponentConfig;
};

export default function ComponentFactory({
  component,
}: Props) {
   console.log("Rendering:", component.type);
  const Component =
    componentRegistry[
      component.type as keyof typeof componentRegistry
    ];

  if (!Component) {
    return (
      <UnknownComponent
        type={component.type}
      />
    );
  }

  return (
    <Component
      {...component}
    />
  );
}