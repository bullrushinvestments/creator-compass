import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CoreFunctionality } from '../CoreFunctionality';
import { useDataService } from '../../services/DataService';
import { useAuth } from '../../contexts/AuthContext';
import '@testing-library/jest-dom';

jest.mock('../../services/DataService');
jest.mock('../../contexts/AuthContext');

describe('CoreFunctionality Component', () => {
  const mockData = [{ id: '1', name: 'Item 1' }, { id: '2', name: 'Item 2' }];
  const mockError = new Error('Failed to fetch data');

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state initially', () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: null,
      loading: true,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders data correctly when loaded', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
    });
  });

  it('renders error message when data fetching fails', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: null,
      loading: false,
      error: mockError,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByText('Error: Failed to fetch data')).toBeInTheDocument();
    });
  });

  it('calls createData when the create button is clicked', async () => {
    const mockCreateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: mockCreateData,
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const createButton = screen.getByRole('button', { name: /create/i });
    fireEvent.click(createButton);

    await waitFor(() => {
      expect(mockCreateData).toHaveBeenCalledTimes(1);
    });
  });

  it('calls updateData when an item is updated', async () => {
    const mockUpdateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: mockUpdateData,
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const updateButton = screen.getAllByRole('button', { name: /update/i })[0];
    fireEvent.click(updateButton);

    await waitFor(() => {
      expect(mockUpdateData).toHaveBeenCalledTimes(1);
    });
  });

  it('calls deleteData when an item is deleted', async () => {
    const mockDeleteData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: mockDeleteData,
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const deleteButton = screen.getAllByRole('button', { name: /delete/i })[0];
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(mockDeleteData).toHaveBeenCalledTimes(1);
    });
  });

  it('displays "No data available" when data is empty', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: [],
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });
  });

  it('updates data correctly when data is updated via input', async () => {
    const mockUpdateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: mockUpdateData,
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const inputElement = screen.getAllByRole('textbox')[0];
    fireEvent.change(inputElement, { target: { value: 'New Value' } });

    const updateButton = screen.getAllByRole('button', { name: /update/i })[0];
    fireEvent.click(updateButton);

    await waitFor(() => {
      expect(mockUpdateData).toHaveBeenCalledTimes(1);
    });
  });

  it('renders with accessible labels and roles', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /create/i })).toBeInTheDocument();
      expect(screen.getAllByRole('button', { name: /update/i })[0]).toBeInTheDocument();
      expect(screen.getAllByRole('button', { name: /delete/i })[0]).toBeInTheDocument();
    });
  });

  it('handles edge case where data is null after loading', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: null,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });
  });

  it('handles multiple updates correctly', async () => {
    const mockUpdateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: mockUpdateData,
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const inputElement1 = screen.getAllByRole('textbox')[0];
    fireEvent.change(inputElement1, { target: { value: 'New Value 1' } });

    const updateButton1 = screen.getAllByRole('button', { name: /update/i })[0];
    fireEvent.click(updateButton1);

    const inputElement2 = screen.getAllByRole('textbox')[1];
    fireEvent.change(inputElement2, { target: { value: 'New Value 2' } });

    const updateButton2 = screen.getAllByRole('button', { name: /update/i })[1];
    fireEvent.click(updateButton2);

    await waitFor(() => {
      expect(mockUpdateData).toHaveBeenCalledTimes(2);
    });
  });

  it('renders data after initial load and subsequent update', async () => {
    const mockFetchData = jest.fn();
    const mockUpdateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: mockFetchData,
      createData: jest.fn(),
      updateData: mockUpdateData,
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);

    await waitFor(() => {
      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
    });

    const inputElement = screen.getAllByRole('textbox')[0];
    fireEvent.change(inputElement, { target: { value: 'Updated Value' } });

    const updateButton = screen.getAllByRole('button', { name: /update/i })[0];
    fireEvent.click(updateButton);

    await waitFor(() => {
      expect(mockUpdateData).toHaveBeenCalledTimes(1);
    });
  });

  it('calls fetchData on component mount', () => {
    const mockFetchData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: null,
      loading: true,
      error: null,
      fetchData: mockFetchData,
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    expect(mockFetchData).toHaveBeenCalledTimes(1);
  });
});

import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CoreFunctionality } from '../CoreFunctionality';
import { useDataService } from '../../services/DataService';
import { useAuth } from '../../contexts/AuthContext';
import '@testing-library/jest-dom';

jest.mock('../../services/DataService');
jest.mock('../../contexts/AuthContext');

describe('CoreFunctionality Component', () => {
  const mockData = [{ id: '1', name: 'Item 1' }, { id: '2', name: 'Item 2' }];
  const mockError = new Error('Failed to fetch data');

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state initially', () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: null,
      loading: true,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders data correctly when loaded', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
    });
  });

  it('renders error message when data fetching fails', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: null,
      loading: false,
      error: mockError,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByText('Error: Failed to fetch data')).toBeInTheDocument();
    });
  });

  it('calls createData when the create button is clicked', async () => {
    const mockCreateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: mockCreateData,
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const createButton = screen.getByRole('button', { name: /create/i });
    fireEvent.click(createButton);

    await waitFor(() => {
      expect(mockCreateData).toHaveBeenCalledTimes(1);
    });
  });

  it('calls updateData when an item is updated', async () => {
    const mockUpdateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: mockUpdateData,
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const updateButton = screen.getAllByRole('button', { name: /update/i })[0];
    fireEvent.click(updateButton);

    await waitFor(() => {
      expect(mockUpdateData).toHaveBeenCalledTimes(1);
    });
  });

  it('calls deleteData when an item is deleted', async () => {
    const mockDeleteData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: mockDeleteData,
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const deleteButton = screen.getAllByRole('button', { name: /delete/i })[0];
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(mockDeleteData).toHaveBeenCalledTimes(1);
    });
  });

  it('displays "No data available" when data is empty', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: [],
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });
  });

  it('updates data correctly when data is updated via input', async () => {
    const mockUpdateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: mockUpdateData,
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const inputElement = screen.getAllByRole('textbox')[0];
    fireEvent.change(inputElement, { target: { value: 'New Value' } });

    const updateButton = screen.getAllByRole('button', { name: /update/i })[0];
    fireEvent.click(updateButton);

    await waitFor(() => {
      expect(mockUpdateData).toHaveBeenCalledTimes(1);
    });
  });

  it('renders with accessible labels and roles', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /create/i })).toBeInTheDocument();
      expect(screen.getAllByRole('button', { name: /update/i })[0]).toBeInTheDocument();
      expect(screen.getAllByRole('button', { name: /delete/i })[0]).toBeInTheDocument();
    });
  });

  it('handles edge case where data is null after loading', async () => {
    (useDataService as jest.Mock).mockReturnValue({
      data: null,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    await waitFor(() => {
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });
  });

  it('handles multiple updates correctly', async () => {
    const mockUpdateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: jest.fn(),
      createData: jest.fn(),
      updateData: mockUpdateData,
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    const inputElement1 = screen.getAllByRole('textbox')[0];
    fireEvent.change(inputElement1, { target: { value: 'New Value 1' } });

    const updateButton1 = screen.getAllByRole('button', { name: /update/i })[0];
    fireEvent.click(updateButton1);

    const inputElement2 = screen.getAllByRole('textbox')[1];
    fireEvent.change(inputElement2, { target: { value: 'New Value 2' } });

    const updateButton2 = screen.getAllByRole('button', { name: /update/i })[1];
    fireEvent.click(updateButton2);

    await waitFor(() => {
      expect(mockUpdateData).toHaveBeenCalledTimes(2);
    });
  });

  it('renders data after initial load and subsequent update', async () => {
    const mockFetchData = jest.fn();
    const mockUpdateData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: mockData,
      loading: false,
      error: null,
      fetchData: mockFetchData,
      createData: jest.fn(),
      updateData: mockUpdateData,
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);

    await waitFor(() => {
      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
    });

    const inputElement = screen.getAllByRole('textbox')[0];
    fireEvent.change(inputElement, { target: { value: 'Updated Value' } });

    const updateButton = screen.getAllByRole('button', { name: /update/i })[0];
    fireEvent.click(updateButton);

    await waitFor(() => {
      expect(mockUpdateData).toHaveBeenCalledTimes(1);
    });
  });

  it('calls fetchData on component mount', () => {
    const mockFetchData = jest.fn();
    (useDataService as jest.Mock).mockReturnValue({
      data: null,
      loading: true,
      error: null,
      fetchData: mockFetchData,
      createData: jest.fn(),
      updateData: jest.fn(),
      deleteData: jest.fn(),
    });

    (useAuth as jest.Mock).mockReturnValue({
      user: { id: 'user123' },
      login: jest.fn(),
      logout: jest.fn(),
    });

    render(<CoreFunctionality />);
    expect(mockFetchData).toHaveBeenCalledTimes(1);
  });
});