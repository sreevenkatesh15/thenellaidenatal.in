declare module "react-slick" {
  import type { ComponentType, ReactNode } from "react";

  const Slider: ComponentType<{ children?: ReactNode; [key: string]: unknown }>;

  export default Slider;
}
