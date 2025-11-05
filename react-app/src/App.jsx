import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Build amazing React apps', completed: false },
    { id: 2, text: 'Learn Tailwind CSS', completed: true },
    { id: 3, text: 'Deploy to production', completed: false },
  ])
  const [newTask, setNewTask] = useState('')

  const addTask = (e) => {
    e.preventDefault()
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }])
      setNewTask('')
    }
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            React App
          </h1>
          <p className="mt-2 text-gray-600">A beautiful, modern React application</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Counter Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">Counter</h2>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl font-bold">{count}</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-6 text-center">
                <p className="text-5xl font-bold text-gray-800 mb-2">{count}</p>
                <p className="text-gray-600">Current Count</p>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setCount(count + 1)}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-6 rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 active:scale-95"
                >
                  Increment
                </button>
                <button
                  onClick={() => setCount(count - 1)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-300 transition-all duration-200 transform hover:scale-105 active:scale-95"
                >
                  Decrement
                </button>
              </div>
              
              <button
                onClick={() => setCount(0)}
                className="w-full bg-white border-2 border-gray-200 text-gray-700 py-3 px-6 rounded-xl font-medium hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Task List Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">Tasks</h2>
              <div className="bg-gradient-to-br from-pink-500 to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
                {tasks.filter(t => !t.completed).length} pending
              </div>
            </div>

            <form onSubmit={addTask} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Add a new task..."
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:from-pink-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 active:scale-95"
                >
                  Add
                </button>
              </div>
            </form>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500 cursor-pointer"
                  />
                  <span
                    className={`flex-1 ${
                      task.completed
                        ? 'line-through text-gray-400'
                        : 'text-gray-700'
                    }`}
                  >
                    {task.text}
                  </span>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200 font-medium"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Fast', desc: 'Built with Vite for lightning-fast development', emoji: '⚡' },
            { title: 'Modern', desc: 'Using the latest React features and hooks', emoji: '🚀' },
            { title: 'Responsive', desc: 'Beautiful design on all screen sizes', emoji: '📱' },
            { title: 'Tailwind', desc: 'Styled with Tailwind CSS utilities', emoji: '🎨' },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="text-4xl mb-3">{feature.emoji}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600">
            Built with React + Vite + Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
