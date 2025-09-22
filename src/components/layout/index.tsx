import { Content } from "@carbon/react";
import type { PropsWithChildren } from "react";
import { Breadcrumb } from "../breadcrumb";
import { Menu } from "../menu";

export const Layout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="layout">
      <Menu />
      <Content>
        <Breadcrumb />
        <div>{children}</div>
      </Content>
    </div>
  );
};
