import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BrowserRouter } from 'react-router-dom';
import Home from "../pages/Home";
import CityList from "../components/CityList";
import AddCity from "../components/AddCity";
import Navbar from "../components/Navbar";

jest.mock("../services/api", () => ({
  getAllCities: jest.fn(),
  getCityByName: jest.fn(),
  addCity: jest.fn(),
  deleteCity: jest.fn(),
  getCitiesSortedByDate: jest.fn(),
}));

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

import {
  getAllCities,
  getCityByName,
  addCity,
  deleteCity,
  getCitiesSortedByDate,
} from "../services/api";

// Wrapper component for router context
const RouterWrapper = ({ children }) => (
  <BrowserRouter>
    {children}
  </BrowserRouter>
);

describe("Air Quality Monitor React App - 10 Stable Tests", () => {
  const mockCities = [
    {
      id: 1,
      city: "Delhi",
      aqi: 301,
      lastUpdated: "2025-09-05T10:00:00Z",
    },
    {
      id: 2,
      city: "Mumbai",
      aqi: 156,
      lastUpdated: "2025-09-05T11:00:00Z",
    },
    {
      id: 3,
      city: "Bangalore",
      aqi: 89,
      lastUpdated: "2025-09-05T12:00:00Z",
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(window, "confirm").mockImplementation(() => true);
    jest.spyOn(window, "alert").mockImplementation(() => {});
    mockNavigate.mockClear();
  });

  test("renders_home_and_air_quality_monitor_title", async () => {
    getAllCities.mockResolvedValueOnce({ data: [] });
    render(
      <RouterWrapper>
        <Home />
      </RouterWrapper>
    );
    expect(
      await screen.findByText("Real-Time Air Quality Monitoring")
    ).toBeInTheDocument();
  });

  test("displays_list_of_cities_correctly", async () => {
    getAllCities.mockResolvedValueOnce({ data: mockCities });
    render(
      <RouterWrapper>
        <CityList />
      </RouterWrapper>
    );
    
    expect(await screen.findByText("Delhi")).toBeInTheDocument();
    expect(await screen.findByText("Mumbai")).toBeInTheDocument();
    expect(await screen.findByText("Bangalore")).toBeInTheDocument();
    expect(screen.getByText("301")).toBeInTheDocument();
    expect(screen.getByText("156")).toBeInTheDocument();
    expect(screen.getByText("89")).toBeInTheDocument();
  });

  test("duplicate_test_home_statistics_display", async () => {
    getAllCities.mockResolvedValueOnce({ data: mockCities });
    render(
      <RouterWrapper>
        <Home />
      </RouterWrapper>
    );
    
    expect(await screen.findByText("Total Cities")).toBeInTheDocument();
    expect(screen.getByText("Highest AQI")).toBeInTheDocument();
    expect(screen.getByText("Lowest AQI")).toBeInTheDocument();
    expect(screen.getByText("Average AQI")).toBeInTheDocument();
  });

  test("duplicate_test_navigation_links_render", async () => {
    render(
      <RouterWrapper>
        <Navbar />
      </RouterWrapper>
    );
    
    expect(screen.getByText("All Cities")).toBeInTheDocument();
    expect(screen.getByText("Add City")).toBeInTheDocument();
    expect(screen.getByText("Air Quality Monitor")).toBeInTheDocument();
  });

  test("calculates_statistics_correctly_with_cities_data", async () => {
    getAllCities.mockResolvedValueOnce({ data: mockCities });
    render(
      <RouterWrapper>
        <Home />
      </RouterWrapper>
    );
    
    // Total cities should be 3
    expect(await screen.findByText("3")).toBeInTheDocument();
    // Highest AQI should be 301
    expect(await screen.findByText("301")).toBeInTheDocument();
    // Lowest AQI should be 89
    expect(await screen.findByText("89")).toBeInTheDocument();
    // Average AQI should be 182.00 ((301+156+89)/3)
    expect(await screen.findByText("182.00")).toBeInTheDocument();
  });

  test("add_city_form_validation_shows_alert_for_empty_fields", async () => {
    render(
      <RouterWrapper>
        <AddCity />
      </RouterWrapper>
    );
    
    // Try to submit empty form
    const submitButton = screen.getByText("Add City");
    fireEvent.click(submitButton);
    
    expect(window.alert).toHaveBeenCalledWith("Please fill in all fields");
  });

  test("displays_empty_state_when_no_cities_available", async () => {
    getAllCities.mockResolvedValueOnce({ data: [] });
    render(
      <RouterWrapper>
        <CityList />
      </RouterWrapper>
    );
    
    expect(await screen.findByText("Air Quality List")).toBeInTheDocument();
    
    await waitFor(() => {
      const rows = screen.queryAllByRole("row");
      expect(rows.length).toBe(1); // only header row
    });
  });

  test("home_static_content_renders_correctly", async () => {
    getAllCities.mockResolvedValueOnce({ data: [] });
    render(
      <RouterWrapper>
        <Home />
      </RouterWrapper>
    );
    
    expect(
      await screen.findByText("Real-Time Air Quality Monitoring")
    ).toBeInTheDocument();
    expect(screen.getByText("Add New City")).toBeInTheDocument();
    expect(screen.getByText("View All Cities")).toBeInTheDocument();
  });

  test("delete_city_confirmation_dialog_appears", async () => {
    getAllCities.mockResolvedValueOnce({ data: mockCities });
    deleteCity.mockResolvedValueOnce({});
    getAllCities.mockResolvedValueOnce({ data: mockCities.slice(1) });
    
    render(
      <RouterWrapper>
        <CityList />
      </RouterWrapper>
    );
    
    // Click delete button for first city
    const deleteButtons = await screen.findAllByText("Delete");
    fireEvent.click(deleteButtons[0]);
    
    expect(window.confirm).toHaveBeenCalledWith("Are you sure you want to delete this city?");
  });
});