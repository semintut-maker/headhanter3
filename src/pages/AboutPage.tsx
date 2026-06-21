/** @format */

import { Container, Title, Text, Box, Paper } from "@mantine/core";
import { useMantineTheme } from "@mantine/core";

export default function AboutPage() {
  const theme = useMantineTheme();
  return (
    <Container
      size='md'
      py='xl'>
      <Paper
        shadow='xs'
        p='xl'
        radius='md'
        withBorder>
        <Title
          order={1}
          mb='md'
          style={{ color: theme.other?.black1 }}>
          Обо мне
        </Title>
        <Text
          size='lg'
          fw={500}
          mb='sm'>
          Алексей Сёмин
        </Text>
        <Text
          size='md'
          c='dimmed'
          style={{ whiteSpace: "pre-wrap" }}>
          Привет! Я - Frontend-разработчик. Пишу приложения на React +
          TypeScript + Redux Toolkit.
        </Text>
        <Box mt='lg'>
          <Text
            size='sm'
            c='dimmed'>
            📧 semin.tut@gmail.com
          </Text>
          <Text
            size='sm'
            c='dimmed'>
            🐙 github.com/semintut-maker
          </Text>
          <Text
            size='sm'
            c='dimmed'>
            💬 vk.com/sema_89
          </Text>
        </Box>
      </Paper>
    </Container>
  );
}
