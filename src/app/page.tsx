"use client";
import { useEffect, useState } from "react";
import { Container, Typography, Card, CardContent, CircularProgress, Box } from "@mui/material";
import type { BookResponse, Book } from "../types/book";
import Link from "next/link";

export default function Home() {
  const [booksData, setBooksData] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const getData = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:3000/api/books");
      if (response.ok) {
        const data = await response.json();
        const resData: BookResponse = data;
        setBooksData(resData.books);
      }
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight="bold" gutterBottom textAlign="center">
        📚 รายการหนังสือ
      </Typography>

      {isLoading && (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      )}

      <Box display="grid" gap={2}>
        {booksData.map((book) => (
          <Link key={book._id} href={`/book/${book._id}`} style={{ textDecoration: "none" }}>
            <Card variant="outlined" sx={{ borderRadius: 3, transition: "0.3s", "&:hover": { boxShadow: 4 } }}>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" color="text.primary">
                  {book.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {book.author}
                </Typography>
              </CardContent>
            </Card>
          </Link>
        ))}
      </Box>
    </Container>
  );
}
