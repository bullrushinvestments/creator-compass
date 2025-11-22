import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import DesignArchitecture from '../components/DesignArchitecture';
import * as api from '../api'; // Assuming you have an api.ts file
import { useAuth } from '../contexts/AuthContext'; // Assuming you have an AuthContext

jest.mock('../api');
jest.mock('../contexts/AuthContext');

const mockDesignData = {
  id: '1',
  name: 'Test Design',
  description: 'Test Description',
  architecture: 'Test Architecture',
};

const mockLoading = false;
const mockError = null;

describe('DesignArchitecture Component', () => {
  beforeEach(() => {
    (useAuth as jest.Mock).mockReturnValue({
      currentUser: { uid: 'test-user-id' },
    });
    (api.fetchDesign as jest.Mock).mockResolvedValue(mockDesignData);
    (api.updateDesign as jest.Mock).mockResolvedValue(mockDesignData);
    (api.deleteDesign as jest.Mock).mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders the component with design data', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
      expect(screen.getByText('Test Description')).toBeInTheDocument();
      expect(screen.getByText('Test Architecture')).toBeInTheDocument();
    });
  });

  it('displays loading state', () => {
    render(<DesignArchitecture designId="1" loading={true} error={mockError} />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('displays error message', () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error="Failed to fetch design" />);
    expect(screen.getByText('Error: Failed to fetch design')).toBeInTheDocument();
  });

  it('allows editing the design name', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit name/i });
    fireEvent.click(editButton);

    const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'New Design Name' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateDesign).toHaveBeenCalledWith('1', {
        ...mockDesignData,
        name: 'New Design Name',
      }, 'test-user-id');
    });
  });

  it('allows editing the design description', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Description')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit description/i });
    fireEvent.click(editButton);

    const descriptionInput = screen.getByLabelText(/description/i) as HTMLInputElement;
    fireEvent.change(descriptionInput, { target: { value: 'New Design Description' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateDesign).toHaveBeenCalledWith('1', {
        ...mockDesignData,
        description: 'New Design Description',
      }, 'test-user-id');
    });
  });

  it('allows editing the design architecture', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Architecture')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit architecture/i });
    fireEvent.click(editButton);

    const architectureInput = screen.getByLabelText(/architecture/i) as HTMLInputElement;
    fireEvent.change(architectureInput, { target: { value: 'New Design Architecture' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateDesign).toHaveBeenCalledWith('1', {
        ...mockDesignData,
        architecture: 'New Design Architecture',
      }, 'test-user-id');
    });
  });

  it('handles API update errors', async () => {
    (api.updateDesign as jest.Mock).mockRejectedValue(new Error('Update failed'));
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);

    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit name/i });
    fireEvent.click(editButton);

    const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'New Design Name' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText('Error updating design')).toBeInTheDocument();
    });
  });

  it('allows deleting the design', async () => {
    const mockOnDelete = jest.fn();
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} onDelete={mockOnDelete} />);

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    const confirmDeleteButton = screen.getByRole('button', { name: /confirm delete/i });
    fireEvent.click(confirmDeleteButton);

    await waitFor(() => {
      expect(api.deleteDesign).toHaveBeenCalledWith('1', 'test-user-id');
      expect(mockOnDelete).toHaveBeenCalled();
    });
  });

  it('cancels the delete operation', async () => {
    const mockOnDelete = jest.fn();
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} onDelete={mockOnDelete} />);

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    fireEvent.click(cancelButton);

    expect(api.deleteDesign).not.toHaveBeenCalled();
    expect(mockOnDelete).not.toHaveBeenCalled();
  });

  it('handles API delete errors', async () => {
    (api.deleteDesign as jest.Mock).mockRejectedValue(new Error('Delete failed'));
    const mockOnDelete = jest.fn();
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} onDelete={mockOnDelete} />);

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    const confirmDeleteButton = screen.getByRole('button', { name: /confirm delete/i });
    fireEvent.click(confirmDeleteButton);

    await waitFor(() => {
      expect(screen.getByText('Error deleting design')).toBeInTheDocument();
      expect(mockOnDelete).not.toHaveBeenCalled();
    });
  });

  it('fetches design data on mount', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(api.fetchDesign).toHaveBeenCalledWith('1', 'test-user-id');
    });
  });

  it('displays "No design found" when design data is null', async () => {
    (api.fetchDesign as jest.Mock).mockResolvedValue(null);
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('No design found')).toBeInTheDocument();
    });
  });

  it('ensures accessibility of edit buttons', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      const editNameButton = screen.getByRole('button', { name: /edit name/i });
      expect(editNameButton).toBeAccessible();

      const editDescriptionButton = screen.getByRole('button', { name: /edit description/i });
      expect(editDescriptionButton).toBeAccessible();

      const editArchitectureButton = screen.getByRole('button', { name: /edit architecture/i });
      expect(editArchitectureButton).toBeAccessible();
    });
  });

  it('ensures accessibility of delete button', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    expect(deleteButton).toBeAccessible();
  });

  it('handles empty input during edit', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit name/i });
    fireEvent.click(editButton);

    const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: '' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText('Name cannot be empty')).toBeInTheDocument();
    });
  });

  it('does not allow saving if no changes are made', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit name/i });
    fireEvent.click(editButton);

    const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'Test Design' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateDesign).not.toHaveBeenCalled();
    });
  });
});

import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import DesignArchitecture from '../components/DesignArchitecture';
import * as api from '../api'; // Assuming you have an api.ts file
import { useAuth } from '../contexts/AuthContext'; // Assuming you have an AuthContext

jest.mock('../api');
jest.mock('../contexts/AuthContext');

const mockDesignData = {
  id: '1',
  name: 'Test Design',
  description: 'Test Description',
  architecture: 'Test Architecture',
};

const mockLoading = false;
const mockError = null;

describe('DesignArchitecture Component', () => {
  beforeEach(() => {
    (useAuth as jest.Mock).mockReturnValue({
      currentUser: { uid: 'test-user-id' },
    });
    (api.fetchDesign as jest.Mock).mockResolvedValue(mockDesignData);
    (api.updateDesign as jest.Mock).mockResolvedValue(mockDesignData);
    (api.deleteDesign as jest.Mock).mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders the component with design data', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
      expect(screen.getByText('Test Description')).toBeInTheDocument();
      expect(screen.getByText('Test Architecture')).toBeInTheDocument();
    });
  });

  it('displays loading state', () => {
    render(<DesignArchitecture designId="1" loading={true} error={mockError} />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('displays error message', () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error="Failed to fetch design" />);
    expect(screen.getByText('Error: Failed to fetch design')).toBeInTheDocument();
  });

  it('allows editing the design name', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit name/i });
    fireEvent.click(editButton);

    const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'New Design Name' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateDesign).toHaveBeenCalledWith('1', {
        ...mockDesignData,
        name: 'New Design Name',
      }, 'test-user-id');
    });
  });

  it('allows editing the design description', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Description')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit description/i });
    fireEvent.click(editButton);

    const descriptionInput = screen.getByLabelText(/description/i) as HTMLInputElement;
    fireEvent.change(descriptionInput, { target: { value: 'New Design Description' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateDesign).toHaveBeenCalledWith('1', {
        ...mockDesignData,
        description: 'New Design Description',
      }, 'test-user-id');
    });
  });

  it('allows editing the design architecture', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Architecture')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit architecture/i });
    fireEvent.click(editButton);

    const architectureInput = screen.getByLabelText(/architecture/i) as HTMLInputElement;
    fireEvent.change(architectureInput, { target: { value: 'New Design Architecture' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateDesign).toHaveBeenCalledWith('1', {
        ...mockDesignData,
        architecture: 'New Design Architecture',
      }, 'test-user-id');
    });
  });

  it('handles API update errors', async () => {
    (api.updateDesign as jest.Mock).mockRejectedValue(new Error('Update failed'));
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);

    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit name/i });
    fireEvent.click(editButton);

    const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'New Design Name' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText('Error updating design')).toBeInTheDocument();
    });
  });

  it('allows deleting the design', async () => {
    const mockOnDelete = jest.fn();
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} onDelete={mockOnDelete} />);

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    const confirmDeleteButton = screen.getByRole('button', { name: /confirm delete/i });
    fireEvent.click(confirmDeleteButton);

    await waitFor(() => {
      expect(api.deleteDesign).toHaveBeenCalledWith('1', 'test-user-id');
      expect(mockOnDelete).toHaveBeenCalled();
    });
  });

  it('cancels the delete operation', async () => {
    const mockOnDelete = jest.fn();
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} onDelete={mockOnDelete} />);

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    fireEvent.click(cancelButton);

    expect(api.deleteDesign).not.toHaveBeenCalled();
    expect(mockOnDelete).not.toHaveBeenCalled();
  });

  it('handles API delete errors', async () => {
    (api.deleteDesign as jest.Mock).mockRejectedValue(new Error('Delete failed'));
    const mockOnDelete = jest.fn();
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} onDelete={mockOnDelete} />);

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    const confirmDeleteButton = screen.getByRole('button', { name: /confirm delete/i });
    fireEvent.click(confirmDeleteButton);

    await waitFor(() => {
      expect(screen.getByText('Error deleting design')).toBeInTheDocument();
      expect(mockOnDelete).not.toHaveBeenCalled();
    });
  });

  it('fetches design data on mount', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(api.fetchDesign).toHaveBeenCalledWith('1', 'test-user-id');
    });
  });

  it('displays "No design found" when design data is null', async () => {
    (api.fetchDesign as jest.Mock).mockResolvedValue(null);
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('No design found')).toBeInTheDocument();
    });
  });

  it('ensures accessibility of edit buttons', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      const editNameButton = screen.getByRole('button', { name: /edit name/i });
      expect(editNameButton).toBeAccessible();

      const editDescriptionButton = screen.getByRole('button', { name: /edit description/i });
      expect(editDescriptionButton).toBeAccessible();

      const editArchitectureButton = screen.getByRole('button', { name: /edit architecture/i });
      expect(editArchitectureButton).toBeAccessible();
    });
  });

  it('ensures accessibility of delete button', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    expect(deleteButton).toBeAccessible();
  });

  it('handles empty input during edit', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit name/i });
    fireEvent.click(editButton);

    const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: '' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText('Name cannot be empty')).toBeInTheDocument();
    });
  });

  it('does not allow saving if no changes are made', async () => {
    render(<DesignArchitecture designId="1" loading={mockLoading} error={mockError} />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /edit name/i });
    fireEvent.click(editButton);

    const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'Test Design' } });

    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateDesign).not.toHaveBeenCalled();
    });
  });
});