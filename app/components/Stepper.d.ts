import type { ComponentType, ReactNode } from "react";

export interface StepProps {
  children?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
}

export declare const Step: ComponentType<StepProps>;

declare const Stepper: ComponentType<Record<string, unknown> & { children?: ReactNode }>;

export default Stepper;
