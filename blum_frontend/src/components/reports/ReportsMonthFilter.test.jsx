import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ReportsMonthFilter from "./ReportsMonthFilter";

const monthOptions = [
  { key: "2026-12", label: "dezembro de 2026" },
  { key: "2026-11", label: "novembro de 2026" },
];

function renderFilter(onMonthChange = jest.fn()) {
  render(
    <ReportsMonthFilter
      selectedMonthKey="2026-12"
      onMonthChange={onMonthChange}
      monthOptions={monthOptions}
      userRole="salesperson"
      sellerOptions={[]}
      brandFilterKey=""
      onBrandFilterChange={jest.fn()}
      brandOptions={[]}
    />,
  );
  return onMonthChange;
}

test("período tem só o seletor de mês, sem atalhos", () => {
  renderFilter();
  expect(screen.getByLabelText("Selecionar mês")).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Mês atual" })).toBeNull();
  expect(screen.queryByRole("button", { name: "Mês anterior" })).toBeNull();
});

test("trocar o mês avisa a página", async () => {
  const onMonthChange = renderFilter();
  await userEvent.selectOptions(screen.getByLabelText("Selecionar mês"), "2026-11");
  expect(onMonthChange).toHaveBeenCalledWith("2026-11");
});
