import React from "react";

export const Card = ({ children, ...props }: any) => (
  <div {...props} className="p-4 bg-white rounded shadow">{children}</div>
);
