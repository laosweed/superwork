import React, { useState } from 'react';

const TaskAssignment = ({ tasks, users, projects, onAddTask, onUpdateTask, onDeleteTask, onBackToDashboard }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [previewTask, setPreviewTask] = useState(null);
  const [showSubtaskForm, setShowSubtaskForm] = useState(false);
  const [subtaskForm, setSubtaskForm] = useState({
    title: '',
    description: '',
    status: 'pending',
    progress: 0,
    progressMode: 'auto' // 'auto' or 'manual'
  });
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignee: '',
    priority: 'medium',
    dueDate: '',
    project: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTask) {
      onUpdateTask(editingTask.id, formData);
      setEditingTask(null);
    } else {
      onAddTask({
        ...formData,
        status: 'pending'
      });
    }
    setFormData({
      title: '',
      description: '',
      assignee: '',
      priority: 'medium',
      dueDate: '',
      project: ''
    });
    setShowAddForm(false);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      assignee: task.assignee,
      priority: task.priority,
      dueDate: task.dueDate,
      project: task.project || ''
    });
    setShowAddForm(true);
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingTask(null);
    setFormData({
      title: '',
      description: '',
      assignee: '',
      priority: 'medium',
      dueDate: '',
      project: ''
    });
  };

  const handleTaskPreview = (task) => {
    setPreviewTask(task);
  };

  const handleClosePreview = () => {
    setPreviewTask(null);
    setShowSubtaskForm(false);
    setSubtaskForm({
      title: '',
      description: '',
      status: 'pending'
    });
  };

  const handleSubtaskInputChange = (e) => {
    const { name, value } = e.target;
    setSubtaskForm(prev => ({
      ...prev,
      [name]: name === 'progress' ? parseInt(value) || 0 : value
    }));
  };

  const calculateTaskProgress = (subtasks) => {
    if (!subtasks || subtasks.length === 0) return 0;
    
    const totalProgress = subtasks.reduce((sum, subtask) => {
      if (subtask.status === 'completed') return sum + 100;
      return sum + (subtask.progress || 0);
    }, 0);
    
    return Math.round(totalProgress / subtasks.length);
  };

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!subtaskForm.title.trim()) return;

    const newSubtask = {
      id: Date.now(),
      ...subtaskForm,
      progress: subtaskForm.progressMode === 'auto' ? 0 : subtaskForm.progress,
      createdAt: new Date().toISOString()
    };

    const newSubtasks = [...(previewTask.subtasks || []), newSubtask];
    const taskProgress = calculateTaskProgress(newSubtasks);

    const updatedTask = {
      ...previewTask,
      subtasks: newSubtasks,
      progress: taskProgress
    };

    onUpdateTask(previewTask.id, updatedTask);
    setPreviewTask(updatedTask);
    setSubtaskForm({
      title: '',
      description: '',
      status: 'pending',
      progress: 0,
      progressMode: 'auto'
    });
    setShowSubtaskForm(false);
  };

  const handleToggleSubtask = (subtaskId) => {
    const updatedSubtasks = previewTask.subtasks.map(subtask =>
      subtask.id === subtaskId
        ? { 
            ...subtask, 
            status: subtask.status === 'completed' ? 'pending' : 'completed',
            progress: subtask.status === 'completed' ? subtask.progress : 100
          }
        : subtask
    );

    const taskProgress = calculateTaskProgress(updatedSubtasks);

    const updatedTask = {
      ...previewTask,
      subtasks: updatedSubtasks,
      progress: taskProgress
    };

    onUpdateTask(previewTask.id, updatedTask);
    setPreviewTask(updatedTask);
  };

  const handleDeleteSubtask = (subtaskId) => {
    const updatedSubtasks = previewTask.subtasks.filter(subtask => subtask.id !== subtaskId);
    const taskProgress = calculateTaskProgress(updatedSubtasks);
    
    const updatedTask = {
      ...previewTask,
      subtasks: updatedSubtasks,
      progress: taskProgress
    };

    onUpdateTask(previewTask.id, updatedTask);
    setPreviewTask(updatedTask);
  };

  const handleSubtaskProgressChange = (subtaskId, progress) => {
    const updatedSubtasks = previewTask.subtasks.map(subtask =>
      subtask.id === subtaskId
        ? { 
            ...subtask, 
            progress: progress,
            status: progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'pending'
          }
        : subtask
    );

    const taskProgress = calculateTaskProgress(updatedSubtasks);

    const updatedTask = {
      ...previewTask,
      subtasks: updatedSubtasks,
      progress: taskProgress
    };

    onUpdateTask(previewTask.id, updatedTask);
    setPreviewTask(updatedTask);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBackToDashboard}
            className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-500 transition-colors"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h2 className="text-2xl font-bold text-gray-800">Task Assignment</h2>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-dark-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Task
        </button>
      </div>

      {/* Add/Edit Task Form */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">
              {editingTask ? 'Edit Task' : 'Add New Task'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Task Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-dark-blue"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-dark-blue"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Assignee
                  </label>
                  <select
                    name="assignee"
                    value={formData.assignee}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-dark-blue"
                  >
                    <option value="">Select Assignee</option>
                    {users.map(user => (
                      <option key={user.id} value={user.name}>
                        {user.name} ({user.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-dark-blue"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">
                     Due Date
                   </label>
                   <input
                     type="date"
                     name="dueDate"
                     value={formData.dueDate}
                     onChange={handleInputChange}
                     required
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-dark-blue"
                   />
                 </div>

                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">
                     Project (Optional)
                   </label>
                   <select
                     name="project"
                     value={formData.project}
                     onChange={handleInputChange}
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-dark-blue"
                   >
                     <option value="">No Project</option>
                     {projects && projects.map(project => (
                       <option key={project.id} value={project.name}>
                         {project.name}
                       </option>
                     ))}
                   </select>
                 </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-dark-blue text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                  {editingTask ? 'Update Task' : 'Create Task'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task Preview Modal */}
      {previewTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800">Task Details</h3>
              <button
                onClick={handleClosePreview}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              {/* Task Main Details */}
              <div>
                <h4 className="text-lg font-medium text-gray-800 mb-2">{previewTask.title}</h4>
                <p className="text-gray-600 mb-4">{previewTask.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
                    <p className="text-gray-900">{previewTask.assignee}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                    <p className="text-gray-900">{new Date(previewTask.dueDate).toLocaleDateString()}</p>
                  </div>
                </div>

                {previewTask.project && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Project</label>
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {previewTask.project}
                    </span>
                  </div>
                )}

                <div className="flex space-x-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(previewTask.priority)}`}>
                      {previewTask.priority.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(previewTask.status)}`}>
                      {previewTask.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Subtasks Section */}
              <div className="border-t pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h5 className="text-lg font-medium text-gray-800">Subtasks</h5>
                  <button
                    onClick={() => setShowSubtaskForm(true)}
                    className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700 transition-colors"
                  >
                    Add Subtask
                  </button>
                </div>

                {/* Add Subtask Form */}
                {showSubtaskForm && (
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <form onSubmit={handleAddSubtask}>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Subtask Title
                          </label>
                          <input
                            type="text"
                            name="title"
                            value={subtaskForm.title}
                            onChange={handleSubtaskInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter subtask title..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description (Optional)
                          </label>
                          <textarea
                            name="description"
                            value={subtaskForm.description}
                            onChange={handleSubtaskInputChange}
                            rows={2}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter subtask description..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Progress Mode
                          </label>
                          <select
                            name="progressMode"
                            value={subtaskForm.progressMode}
                            onChange={handleSubtaskInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="auto">Auto (Based on status)</option>
                            <option value="manual">Manual (Set percentage)</option>
                          </select>
                        </div>
                        {subtaskForm.progressMode === 'manual' && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Progress (%)
                            </label>
                            <input
                              type="number"
                              name="progress"
                              value={subtaskForm.progress}
                              onChange={handleSubtaskInputChange}
                              min="0"
                              max="100"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="0"
                            />
                          </div>
                        )}
                      </div>
                      <div className="flex space-x-2 mt-3">
                        <button
                          type="submit"
                          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors"
                        >
                          Add Subtask
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowSubtaskForm(false);
                            setSubtaskForm({
                              title: '',
                              description: '',
                              status: 'pending',
                              progress: 0,
                              progressMode: 'auto'
                            });
                          }}
                          className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm hover:bg-gray-400 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Subtasks List */}
                <div className="space-y-2">
                  {previewTask.subtasks && previewTask.subtasks.length > 0 ? (
                    previewTask.subtasks.map((subtask) => (
                      <div key={subtask.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3 mb-2">
                          <button
                            onClick={() => handleToggleSubtask(subtask.id)}
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                              subtask.status === 'completed'
                                ? 'bg-green-500 border-green-500 text-white'
                                : 'border-gray-300 hover:border-green-500'
                            }`}
                          >
                            {subtask.status === 'completed' && (
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </button>
                          <div className="flex-1">
                            <h6 className={`text-sm font-medium ${
                              subtask.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-800'
                            }`}>
                              {subtask.title}
                            </h6>
                            {subtask.description && (
                              <p className={`text-xs ${
                                subtask.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-600'
                              }`}>
                                {subtask.description}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => handleDeleteSubtask(subtask.id)}
                            className="text-red-500 hover:text-red-700 text-sm"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                        
                        {/* Progress Section */}
                        <div className="flex items-center space-x-3 mt-2">
                          <div className="flex-1">
                            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                              <span>Progress</span>
                              <span>{subtask.progress || 0}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${subtask.progress || 0}%` }}
                              ></div>
                            </div>
                          </div>
                          
                          {/* Manual Progress Input */}
                          <div className="flex items-center space-x-1">
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={subtask.progress || 0}
                              onChange={(e) => handleSubtaskProgressChange(subtask.id, parseInt(e.target.value) || 0)}
                              className="w-16 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                              placeholder="0"
                            />
                            <span className="text-xs text-gray-500">%</span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      <p className="text-sm">No subtasks yet. Add one to get started!</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4 border-t">
                <button
                  onClick={() => {
                    handleEdit(previewTask);
                    handleClosePreview();
                  }}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Edit Task
                </button>
                <button
                  onClick={() => {
                    onDeleteTask(previewTask.id);
                    handleClosePreview();
                  }}
                  className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
                >
                  Delete Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="space-y-4">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No tasks available. Create your first task!
          </div>
        ) : (
           tasks.map(task => (
             <div 
               key={task.id} 
               className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm cursor-pointer hover:shadow-md hover:border-gray-300 transition-all duration-200"
               onClick={() => handleTaskPreview(task)}
             >
               <div className="flex justify-between items-start mb-3">
                 <div className="flex-1">
                   <h3 className="text-lg font-semibold text-gray-800 mb-1">
                     {task.title}
                   </h3>
                   <p className="text-gray-600 text-sm mb-2">
                     {task.description}
                   </p>
                 </div>
                 <div className="flex space-x-2">
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       handleEdit(task);
                     }}
                     className="text-blue-600 hover:text-blue-800 text-sm px-2 py-1 rounded hover:bg-blue-50"
                   >
                     Edit
                   </button>
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       onDeleteTask(task.id);
                     }}
                     className="text-red-600 hover:text-red-800 text-sm px-2 py-1 rounded hover:bg-red-50"
                   >
                     Delete
                   </button>
                 </div>
               </div>

               <div className="flex flex-wrap gap-2 mb-3">
                 <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                   {task.priority.toUpperCase()}
                 </span>
                 <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                   {task.status.replace('-', ' ').toUpperCase()}
                 </span>
                 {task.project && (
                   <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                     {task.project}
                   </span>
                 )}
               </div>

               <div className="flex justify-between items-center text-sm text-gray-600">
                 <span>
                   <strong>Assigned to:</strong> {task.assignee}
                 </span>
                 <div className="flex items-center space-x-2">
                   <span>
                     <strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}
                   </span>
                   <span className="text-xs text-gray-400 flex items-center">
                     <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                     </svg>
                     Click to preview
                   </span>
                 </div>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskAssignment;
