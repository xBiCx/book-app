"use client";
import {
  Container,
  Box,
  Card,
  CardContent,
  Typography,
  Input,
  Stack,
  CardActionArea,
  Button,
} from "@mui/material";
import { useState } from "react";
// localhost:3001/register
export default function RegisterPage() {
  const [registerForm, setRegisterForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const handleRegister = () => {
    //TODO:Get data from registerForm
    console.log(registerForm);
  };
  return (
    <Container maxWidth="sm">
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h5">Register Page</Typography>
            <Input placeholder="Username" fullWidth />
            <Input placeholder="Email" fullWidth />
            <Input placeholder="Password" type="password" fullWidth />
            <Input placeholder="Password" type="password" fullWidth />
          </Stack>
        </CardContent>
        <CardActionArea>
          <Button variant="contained" fullWidth onClick={handleRegister}>
            Contained
          </Button>
        </CardActionArea>
      </Card>
    </Container>
  );
}
