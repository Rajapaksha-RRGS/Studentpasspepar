import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Login from "./Login";
import AuthProvider from "../contexts/AuthContext";

describe("Login page", () => {
  it("renders and accepts input", () => {
    render(
      <AuthProvider>
        <Login />
      </AuthProvider>
    );

    expect(screen.getByText("Admin Login")).toBeInTheDocument();
    const username = screen.getByLabelText(/Username/i);
    const password = screen.getByLabelText(/Password/i);
    fireEvent.change(username, { target: { value: "admin" } });
    fireEvent.change(password, { target: { value: "pass" } });
    expect(username.value).toBe("admin");
    expect(password.value).toBe("pass");
  });
});
