"use client";

import {
  QueryClientProvider,
  QueryClient as QueryClientClass,
} from "@tanstack/react-query";
import { FC, PropsWithChildren } from "react";

const QueryClient: FC<PropsWithChildren> = ({ children }) => {
  const queryClient = new QueryClientClass();
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

export default QueryClient;
