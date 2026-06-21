/** @format */

import { Outlet } from "react-router-dom";
import { Box } from "@mantine/core";
import Header from "./Header";

export default function Layout() {
  return (
    <Box
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <Box
        component='main'
        style={{ flex: 1 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
