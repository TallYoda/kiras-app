import React, { ReactNode } from "react";

export const Dialog = ({ children }: { children: ReactNode }) => <div>{children}</div>;
export const DialogTrigger = ({ children }: { children: ReactNode }) => <>{children}</>;
export const DialogContent = ({ children }: { children: ReactNode }) => <div>{children}</div>;
export const DialogHeader = ({ children }: { children: ReactNode }) => <div>{children}</div>;
export const DialogTitle = ({ children }: { children: ReactNode }) => <h2>{children}</h2>;
