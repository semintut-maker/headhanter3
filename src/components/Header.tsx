/** @format */

import { Group, Title, Box, ThemeIcon } from "@mantine/core";
import { NavLink } from "react-router-dom";
import { IconUserCircle } from "@tabler/icons-react";
import { useMantineTheme } from "@mantine/core";

export default function Header() {
  const theme = useMantineTheme();

  const linkStyles = ({ isActive }: { isActive: boolean }) => ({
    color:
      isActive ?
        theme.other?.primary || "#364FC7"
      : theme.other?.black1 || "#0F0F10",
    fontWeight: isActive ? 700 : 500,
    fontSize: "16px",
    textDecoration: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    transition: "background-color 0.2s, color 0.2s",
    backgroundColor:
      isActive ? theme.other?.ultraLight || "#f1f3f5" : "transparent",
  });

  return (
    <Box
      style={{
        backgroundColor: theme.white,
        borderBottom: `1px solid ${theme.other?.ultraLight || "#e9ecef"}`,
      }}>
      <Group
        justify='space-between'
        align='center'
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "12px 24px",
        }}>
        {/* Логотип слева */}
        <Group
          gap='xs'
          align='center'>
          <div
            style={{
              width: 32,
              height: 32,
              backgroundColor: "#e31e24",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 20,
              color: "white",
            }}>
            hh
          </div>
          <Title
            order={3}
            style={{
              color: theme.other?.black1 || "#0F0F10",
              fontWeight: 700,
              fontSize: "22px",
              margin: 0,
            }}>
            .FrontEnd
          </Title>
        </Group>

        {/* Меню по центру */}
        <Group gap='xl'>
          <NavLink
            to='/vacancies/moscow'
            style={linkStyles}>
            Вакансии FE
          </NavLink>

          <Group
            gap={4}
            align='center'>
            <IconUserCircle
              size={18}
              stroke={1.5}
              color={theme.other?.gray || "rgba(15,15,16,0.5)"}
            />
            <NavLink
              to='/about'
              style={linkStyles}>
              Обо мне
            </NavLink>
          </Group>
        </Group>

        {/* Пустой блок справа для баланса */}
        <div style={{ width: 100 }} />
      </Group>
    </Box>
  );
}
