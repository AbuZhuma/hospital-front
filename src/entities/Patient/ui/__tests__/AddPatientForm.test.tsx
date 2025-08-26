import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { AddPatientForm } from "../AddPatientForm";

describe("AddPatientForm", () => {
  it("отображает все поля и кнопку", () => {
    render(<AddPatientForm />);
    expect(screen.getByPlaceholderText("Имя")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Возраст")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Добавить/i })).toBeInTheDocument();
  });

  it("показывает ошибки при пустых полях", async () => {
    render(<AddPatientForm />);
    await userEvent.click(screen.getByRole("button", { name: /Добавить/i }));
    expect(await screen.findAllByText(/должно/)).toHaveLength(3);
  });
});
