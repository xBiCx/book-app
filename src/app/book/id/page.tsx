"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Container, Typography, Card, CardContent, CircularProgress, Box, Button } from "@mui/material";
import type { Book } from "../../../types/book";
import Link from "next/link";

export default function BookDetail() {
  const params = useParams();
  const { id } = params;
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const getBook = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:3000/api/books/${id}`);
      if (response.ok) {
        const data = await response.json();
        setBook(data.book);
      }
    } catch (error) {
      console.error("Error fetching book:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) getBook();
  }, [id]);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  if (!book) {
    return (
      <Container maxWidth="sm" sx={{ py: 6 }}>
        <Typography variant="h6" color="text.secondary" align="center">
          ❌ ไม่พบข้อมูลหนังสือ
        </Typography>
        <Box textAlign="center" mt={3}>
          <Link href="/" passHref>
            <Button variant="outlined">กลับไปหน้าแรก</Button>
          </Link>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Card sx={{ borderRadius: 3, p: 2 }}>
        <CardContent>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {book.title}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            ✍️ ผู้แต่ง: {book.author}
          </Typography>
          <Typography variant="body1" paragraph>
            📖 รายละเอียด: {book.description}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            🏷 หมวดหมู่: {book.genre}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            📅 ปีที่พิมพ์: {book.year}
          </Typography>
        </CardContent>
      </Card>

      <Box textAlign="center" mt={3}>
        <Link href="/" passHref>
          <Button variant="contained" sx={{ borderRadius: 3 }}>
            ⬅️ กลับไปหน้าแรก
          </Button>
        </Link>
      </Box>
    </Container>
  );
}
