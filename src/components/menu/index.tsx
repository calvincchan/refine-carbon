import { SideNav, SideNavMenuItem } from "@carbon/react";
import { useGo, useMenu } from "@refinedev/core";

export const Menu = () => {
  const { menuItems } = useMenu();

  const go = useGo();

  return (
    <SideNav expanded={true} defaultExpanded={true} isPersistent={true}>
      {menuItems.map((item) => (
        <SideNavMenuItem key={item.key} onClick={() => go({ to: item.route })} isActive={window.location.pathname.startsWith(item.route || "")}>
          {item.label}
        </SideNavMenuItem>
      ))}
    </SideNav>
  );
};
