import React, { useState, useEffect } from 'react';

interface Requirement {
  id: string;
  text: string;
  priority: 'high' | 'medium' | 'low';
  status: 'open' | 'inProgress' | 'completed';
}

interface GatherRequirementsProps {
  initialRequirements?: Requirement[];
  onRequirementsChange: (requirements: Requirement[]) => void;
}

const GatherRequirements: React.FC<GatherRequirementsProps> = ({ initialRequirements = [], onRequirementsChange }) => {
  const [requirements, setRequirements] = useState<Requirement[]>(initialRequirements);
  const [newRequirementText, setNewRequirementText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading requirements from an API (optional)
    setIsLoading(true);
    setTimeout(() => {
      // Replace with actual API call
      // Example:
      // fetch('/api/requirements')
      //   .then(res => res.json())
      //   .then(data => {
      //     setRequirements(data);
      //     setIsLoading(false);
      //   })
      //   .catch(err => {
      //     setError('Failed to load requirements.');
      //     setIsLoading(false);
      //   });

      setRequirements(initialRequirements); // Use initial requirements if no API call
      setIsLoading(false);
    }, 500);
  }, [initialRequirements]);

  useEffect(() => {
    onRequirementsChange(requirements);
  }, [requirements, onRequirementsChange]);

  const handleAddRequirement = () => {
    if (!newRequirementText.trim()) return;

    const newRequirement: Requirement = {
      id: crypto.randomUUID(),
      text: newRequirementText.trim(),
      priority: 'medium',
      status: 'open',
    };

    setRequirements([...requirements, newRequirement]);
    setNewRequirementText('');
  };

  const handleDeleteRequirement = (id: string) => {
    setRequirements(requirements.filter((req) => req.id !== id));
  };

  const handleUpdateRequirement = (id: string, updatedRequirement: Partial<Requirement>) => {
    setRequirements(
      requirements.map((req) => (req.id === id ? { ...req, ...updatedRequirement } : req))
    );
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Gather Requirements</h2>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline">{error}</span>
      </div>}

      {isLoading ? (
        <div className="text-gray-500">Loading requirements...</div>
      ) : (
        <>
          <div className="mb-4 flex">
            <input
              type="text"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mr-2"
              placeholder="Enter new requirement"
              value={newRequirementText}
              onChange={(e) => setNewRequirementText(e.target.value)}
              aria-label="New requirement"
            />
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              onClick={handleAddRequirement}
            >
              Add
            </button>
          </div>

          {requirements.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {requirements.map((requirement) => (
                <li key={requirement.id} className="py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">{requirement.text}</span>
                      <div className="mt-1 text-sm text-gray-500">
                        Priority: {requirement.priority}, Status: {requirement.status}
                      </div>
                    </div>
                    <div>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        onClick={() => handleDeleteRequirement(requirement.id)}
                        aria-label={`Delete requirement ${requirement.text}`}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-gray-500">No requirements yet. Add some!</div>
          )}
        </>
      )}
    </div>
  );
};

export default GatherRequirements;

import React, { useState, useEffect } from 'react';

interface Requirement {
  id: string;
  text: string;
  priority: 'high' | 'medium' | 'low';
  status: 'open' | 'inProgress' | 'completed';
}

interface GatherRequirementsProps {
  initialRequirements?: Requirement[];
  onRequirementsChange: (requirements: Requirement[]) => void;
}

const GatherRequirements: React.FC<GatherRequirementsProps> = ({ initialRequirements = [], onRequirementsChange }) => {
  const [requirements, setRequirements] = useState<Requirement[]>(initialRequirements);
  const [newRequirementText, setNewRequirementText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading requirements from an API (optional)
    setIsLoading(true);
    setTimeout(() => {
      // Replace with actual API call
      // Example:
      // fetch('/api/requirements')
      //   .then(res => res.json())
      //   .then(data => {
      //     setRequirements(data);
      //     setIsLoading(false);
      //   })
      //   .catch(err => {
      //     setError('Failed to load requirements.');
      //     setIsLoading(false);
      //   });

      setRequirements(initialRequirements); // Use initial requirements if no API call
      setIsLoading(false);
    }, 500);
  }, [initialRequirements]);

  useEffect(() => {
    onRequirementsChange(requirements);
  }, [requirements, onRequirementsChange]);

  const handleAddRequirement = () => {
    if (!newRequirementText.trim()) return;

    const newRequirement: Requirement = {
      id: crypto.randomUUID(),
      text: newRequirementText.trim(),
      priority: 'medium',
      status: 'open',
    };

    setRequirements([...requirements, newRequirement]);
    setNewRequirementText('');
  };

  const handleDeleteRequirement = (id: string) => {
    setRequirements(requirements.filter((req) => req.id !== id));
  };

  const handleUpdateRequirement = (id: string, updatedRequirement: Partial<Requirement>) => {
    setRequirements(
      requirements.map((req) => (req.id === id ? { ...req, ...updatedRequirement } : req))
    );
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Gather Requirements</h2>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline">{error}</span>
      </div>}

      {isLoading ? (
        <div className="text-gray-500">Loading requirements...</div>
      ) : (
        <>
          <div className="mb-4 flex">
            <input
              type="text"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mr-2"
              placeholder="Enter new requirement"
              value={newRequirementText}
              onChange={(e) => setNewRequirementText(e.target.value)}
              aria-label="New requirement"
            />
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              onClick={handleAddRequirement}
            >
              Add
            </button>
          </div>

          {requirements.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {requirements.map((requirement) => (
                <li key={requirement.id} className="py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">{requirement.text}</span>
                      <div className="mt-1 text-sm text-gray-500">
                        Priority: {requirement.priority}, Status: {requirement.status}
                      </div>
                    </div>
                    <div>
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        onClick={() => handleDeleteRequirement(requirement.id)}
                        aria-label={`Delete requirement ${requirement.text}`}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-gray-500">No requirements yet. Add some!</div>
          )}
        </>
      )}
    </div>
  );
};

export default GatherRequirements;