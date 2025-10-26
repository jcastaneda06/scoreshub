import { FC, ReactNode } from "react";
import { SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";

type Props = {
  title: string;
  icon: ReactNode;
  onClick: () => void;
};
const MenuItem: FC<Props> = (props) => {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton onClick={props.onClick}>
        {props.icon}
        {props.title}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};

MenuItem.displayName = "MenuItem";
export default MenuItem;
