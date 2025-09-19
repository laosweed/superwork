import React, { useState } from 'react';
import ModuleGrid from './components/ModuleGrid';
import TaskAssignment from './components/TaskAssignment';
import KnowledgeSharing from './components/KnowledgeSharing';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Review quarterly reports',
      description: 'Review and analyze Q3 performance metrics',
      assignee: 'John Doe',
      priority: 'high',
      status: 'pending',
      dueDate: '2024-01-15',
      project: 'Marketing Campaign',
      subtasks: [
        {
          id: 101,
          title: 'Analyze sales data',
          description: 'Review sales figures for Q3',
          status: 'completed',
          progress: 100,
          progressMode: 'auto',
          createdAt: '2024-01-10T10:00:00Z'
        },
        {
          id: 102,
          title: 'Prepare executive summary',
          description: 'Create summary for management review',
          status: 'in-progress',
          progress: 65,
          progressMode: 'manual',
          createdAt: '2024-01-12T14:30:00Z'
        }
      ]
    },
    {
      id: 2,
      title: 'Update website content',
      description: 'Update product descriptions and pricing',
      assignee: 'Jane Smith',
      priority: 'medium',
      status: 'in-progress',
      dueDate: '2024-01-20',
      project: 'Website Redesign',
      subtasks: [
        {
          id: 201,
          title: 'Review current content',
          description: 'Audit existing product pages',
          status: 'completed',
          progress: 100,
          progressMode: 'auto',
          createdAt: '2024-01-15T09:00:00Z'
        },
        {
          id: 202,
          title: 'Update pricing tables',
          description: 'Update all pricing information',
          status: 'in-progress',
          progress: 75,
          progressMode: 'manual',
          createdAt: '2024-01-16T11:15:00Z'
        },
        {
          id: 203,
          title: 'Test website functionality',
          description: 'Ensure all links and forms work correctly',
          status: 'pending',
          progress: 0,
          progressMode: 'auto',
          createdAt: '2024-01-17T16:45:00Z'
        }
      ]
    }
  ]);

  const [users] = useState([
    { id: 1, name: 'John Doe', role: 'Developer' },
    { id: 2, name: 'Jane Smith', role: 'Designer' },
    { id: 3, name: 'Mike Johnson', role: 'Manager' },
    { id: 4, name: 'Sarah Wilson', role: 'Analyst' }
  ]);

  const [projects] = useState([
    { id: 1, name: 'Website Redesign' },
    { id: 2, name: 'Mobile App Development' },
    { id: 3, name: 'Marketing Campaign' },
    { id: 4, name: 'Database Migration' },
    { id: 5, name: 'API Integration' },
    { id: 6, name: 'Security Audit' }
  ]);

  const addTask = (newTask) => {
    setTasks([...tasks, { ...newTask, id: tasks.length + 1 }]);
  };

  const updateTask = (taskId, updatedTask) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, ...updatedTask } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'tasks':
        return (
          <TaskAssignment 
            tasks={tasks}
            users={users}
            projects={projects}
            onAddTask={addTask}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
            onBackToDashboard={() => setCurrentView('dashboard')}
          />
        );
      default:
        return (
          <>
            <ModuleGrid onModuleClick={setCurrentView} />
            <KnowledgeSharing />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <main>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
