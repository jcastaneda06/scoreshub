"use client";

import { ChangeEvent, FC, useEffect, useRef, useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
} from "../ui/sidebar";
import { Music, Upload } from "lucide-react";
import MenuItem from "../molecules/menu-item";
import { supabase } from "@/config/supabase";
import { useRouter } from "next/navigation";

const Menu: FC = () => {
  const uploadRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [email] = useState("jcs.98126@gmail.com");
  const [password] = useState("jacs151306");

  const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log("Uploaded file:", file.name);
      // You can add further processing logic here

      const user = await supabase.auth.getUser();

      if (!user.data.user) {
        console.error("No user logged in");
        router.push("/login");
        return;
      }

      supabase.storage
        .from("scores")
        .upload(`${user.data.user.id}/${file.name}`, file);
    }
  };

  const login = async () => {
    const { error, data } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.log("Error logging in:", error.message);
    } else {
      console.log("Logged in user:", data.user);
    }
  };

  useEffect(() => {
    login();
  }, []);

  return (
    <Sidebar>
      <SidebarHeader>Welcome, user</SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Scores</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <input
                ref={uploadRef}
                type="file"
                onChange={handleFileUpload}
                style={{ display: "none" }}
                id="fileInput"
              />
              <MenuItem
                title="Upload Score"
                icon={<Upload />}
                onClick={() => uploadRef.current?.click()}
              />
              <MenuItem title="My Scores" icon={<Music />} onClick={() => {}} />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
};

export default Menu;
