import React, { useState, useEffect, useCallback } from 'react';

interface Test {
  id: string;
  title: string;
  description: string;
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

interface TestFormValues {
  title: string;
  description: string;
}

interface WriteTestsProps {
  initialTests?: Test[];
  onTestCreated?: (test: Test) => void;
  onTestUpdated?: (test: Test) => void;
}

const WriteTests: React.FC<WriteTestsProps> = ({ initialTests = [], onTestCreated, onTestUpdated }) => {
  const [tests, setTests] = useState<Test[]>(initialTests);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<TestFormValues>({ title: '', description: '' });
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);

  useEffect(() => {
    setTests(initialTests);
  }, [initialTests]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const handleCreateTest = useCallback(async () => {
    setIsCreating(true);
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newTest: Test = {
        id: Math.random().toString(36).substring(2, 15),
        title: formValues.title,
        description: formValues.description,
        status: 'draft',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      setTests((prevTests) => [...prevTests, newTest]);
      setFormValues({ title: '', description: '' });

      if (onTestCreated) {
        onTestCreated(newTest);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create test.');
    } finally {
      setLoading(false);
      setIsCreating(false);
    }
  }, [formValues, onTestCreated]);

  const handleUpdateTest = useCallback(async (testId: string) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const updatedTest = tests.map((test) =>
        test.id === testId
          ? { ...test, title: formValues.title, description: formValues.description, updatedAt: new Date() }
          : test
      );

      setTests(updatedTest);

      if (onTestUpdated) {
        const testToUpdate = updatedTest.find(test => test.id === testId);
        if (testToUpdate) {
          onTestUpdated(testToUpdate);
        }
      }
      setFormValues({ title: '', description: '' });
      setSelectedTest(null);

    } catch (err: any) {
      setError(err.message || 'Failed to update test.');
    } finally {
      setLoading(false);
    }
  }, [tests, formValues, onTestUpdated]);

  const handleEditTest = (test: Test) => {
    setSelectedTest(test);
    setFormValues({ title: test.title, description: test.description });
  };

  const handleCancelEdit = () => {
    setSelectedTest(null);
    setFormValues({ title: '', description: '' });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Write Tests</h1>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline">{error}</span>
      </div>}

      <div className="mb-4">
        <label htmlFor="title" className="block text-gray-700 text-sm font-bold mb-2">
          Title:
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formValues.title}
          onChange={handleInputChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          placeholder="Enter test title"
          aria-label="Test Title"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">
          Description:
        </label>
        <textarea
          id="description"
          name="description"
          value={formValues.description}
          onChange={handleInputChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          placeholder="Enter test description"
          aria-label="Test Description"
        />
      </div>

      {selectedTest ? (
        <div className="flex gap-2">
          <button
            onClick={() => handleUpdateTest(selectedTest.id)}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            disabled={loading}
          >
            {loading ? 'Updating...' : 'Update Test'}
          </button>
          <button
            onClick={handleCancelEdit}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          onClick={handleCreateTest}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          disabled={loading || isCreating}
          aria-label="Create Test"
        >
          {loading || isCreating ? 'Creating...' : 'Create Test'}
        </button>
      )}

      <h2 className="text-xl font-bold mt-8 mb-2">Existing Tests</h2>

      {tests.length === 0 ? (
        <p>No tests created yet.</p>
      ) : (
        <ul className="list-disc pl-5">
          {tests.map((test) => (
            <li key={test.id} className="mb-2">
              <span className="font-bold">{test.title}</span> - {test.description}
              <button
                onClick={() => handleEditTest(test)}
                className="ml-2 bg-yellow-300 hover:bg-yellow-400 text-gray-800 font-bold py-1 px-2 rounded focus:outline-none focus:shadow-outline text-sm"
                aria-label={`Edit Test ${test.title}`}
              >
                Edit
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WriteTests;

import React, { useState, useEffect, useCallback } from 'react';

interface Test {
  id: string;
  title: string;
  description: string;
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

interface TestFormValues {
  title: string;
  description: string;
}

interface WriteTestsProps {
  initialTests?: Test[];
  onTestCreated?: (test: Test) => void;
  onTestUpdated?: (test: Test) => void;
}

const WriteTests: React.FC<WriteTestsProps> = ({ initialTests = [], onTestCreated, onTestUpdated }) => {
  const [tests, setTests] = useState<Test[]>(initialTests);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<TestFormValues>({ title: '', description: '' });
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);

  useEffect(() => {
    setTests(initialTests);
  }, [initialTests]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const handleCreateTest = useCallback(async () => {
    setIsCreating(true);
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newTest: Test = {
        id: Math.random().toString(36).substring(2, 15),
        title: formValues.title,
        description: formValues.description,
        status: 'draft',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      setTests((prevTests) => [...prevTests, newTest]);
      setFormValues({ title: '', description: '' });

      if (onTestCreated) {
        onTestCreated(newTest);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create test.');
    } finally {
      setLoading(false);
      setIsCreating(false);
    }
  }, [formValues, onTestCreated]);

  const handleUpdateTest = useCallback(async (testId: string) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const updatedTest = tests.map((test) =>
        test.id === testId
          ? { ...test, title: formValues.title, description: formValues.description, updatedAt: new Date() }
          : test
      );

      setTests(updatedTest);

      if (onTestUpdated) {
        const testToUpdate = updatedTest.find(test => test.id === testId);
        if (testToUpdate) {
          onTestUpdated(testToUpdate);
        }
      }
      setFormValues({ title: '', description: '' });
      setSelectedTest(null);

    } catch (err: any) {
      setError(err.message || 'Failed to update test.');
    } finally {
      setLoading(false);
    }
  }, [tests, formValues, onTestUpdated]);

  const handleEditTest = (test: Test) => {
    setSelectedTest(test);
    setFormValues({ title: test.title, description: test.description });
  };

  const handleCancelEdit = () => {
    setSelectedTest(null);
    setFormValues({ title: '', description: '' });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Write Tests</h1>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline">{error}</span>
      </div>}

      <div className="mb-4">
        <label htmlFor="title" className="block text-gray-700 text-sm font-bold mb-2">
          Title:
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formValues.title}
          onChange={handleInputChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          placeholder="Enter test title"
          aria-label="Test Title"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">
          Description:
        </label>
        <textarea
          id="description"
          name="description"
          value={formValues.description}
          onChange={handleInputChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          placeholder="Enter test description"
          aria-label="Test Description"
        />
      </div>

      {selectedTest ? (
        <div className="flex gap-2">
          <button
            onClick={() => handleUpdateTest(selectedTest.id)}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            disabled={loading}
          >
            {loading ? 'Updating...' : 'Update Test'}
          </button>
          <button
            onClick={handleCancelEdit}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          onClick={handleCreateTest}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          disabled={loading || isCreating}
          aria-label="Create Test"
        >
          {loading || isCreating ? 'Creating...' : 'Create Test'}
        </button>
      )}

      <h2 className="text-xl font-bold mt-8 mb-2">Existing Tests</h2>

      {tests.length === 0 ? (
        <p>No tests created yet.</p>
      ) : (
        <ul className="list-disc pl-5">
          {tests.map((test) => (
            <li key={test.id} className="mb-2">
              <span className="font-bold">{test.title}</span> - {test.description}
              <button
                onClick={() => handleEditTest(test)}
                className="ml-2 bg-yellow-300 hover:bg-yellow-400 text-gray-800 font-bold py-1 px-2 rounded focus:outline-none focus:shadow-outline text-sm"
                aria-label={`Edit Test ${test.title}`}
              >
                Edit
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WriteTests;