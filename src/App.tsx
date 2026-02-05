import { useState } from "react";
import { FaTrash, FaEdit, FaCheck, FaTimes } from "react-icons/fa";

// ============================================
// TYPESCRIPT INTERFACES
// ============================================
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

// ============================================
// MAIN APP
// ============================================
function App() {
  const [input, setInput] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");

  // Add Todo
  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      completed: false,
      createdAt: new Date(),
    };

    setTodos([newTodo, ...todos]);
    setInput("");
  };

  // Toggle Complete
  const toggleTodo = (id: number) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Delete Todo
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Start Editing
  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  // Save Edit
  const saveEdit = () => {
    if (editText.trim() === "") return;
    setTodos(todos.map((todo) =>
      todo.id === editingId ? { ...todo, text: editText } : todo
    ));
    setEditingId(null);
    setEditText("");
  };

  // Cancel Edit
  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const activeTodos = todos.filter(t => !t.completed).length;
  const completedTodos = todos.filter(t => t.completed).length;

  return (
    <div className="bg-gradient-to-br from-purple-900 via-purple-950 to-slate-900 min-h-screen flex justify-center items-center p-4">
      <div className="max-w-[550px] w-full bg-slate-900/90 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-purple-800/30">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-white text-4xl font-bold mb-2">Todo App</h1>
          <p className="text-gray-400 text-sm">Stay organized, stay productive</p>
        </div>

        {/* Stats */}
        {todos.length > 0 && (
          <div className="flex justify-center gap-4 mb-6">
            <div className="bg-purple-800/50 px-4 py-2 rounded-lg">
              <p className="text-white text-sm font-medium">{activeTodos} Active</p>
            </div>
            <div className="bg-green-800/50 px-4 py-2 rounded-lg">
              <p className="text-white text-sm font-medium">{completedTodos} Done</p>
            </div>
          </div>
        )}

        {/* Add Todo */}
        <div className="flex gap-2 mb-8">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            type="text"
            placeholder="What do you need to do?"
            className="flex-1 bg-slate-800 border-2 border-gray-700 outline-none text-white placeholder-gray-500 px-4 py-3 rounded-lg focus:border-purple-600 transition"
          />
          <button
            onClick={addTodo}
            className="px-6 bg-purple-700 hover:bg-purple-600 cursor-pointer rounded-lg text-white font-medium transition shadow-lg hover:shadow-purple-700/50"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
          {todos.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 text-lg font-medium">No tasks yet</p>
              <p className="text-gray-600 text-sm mt-2">Start by adding a task above</p>
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`bg-gradient-to-r ${
                  todo.completed 
                    ? 'from-gray-800 to-gray-900 border-gray-700' 
                    : 'from-purple-800 to-purple-900 border-purple-700'
                } border p-4 rounded-lg flex justify-between items-center text-white transition-all hover:shadow-lg`}
              >
                {editingId === todo.id ? (
                  // Edit Mode
                  <>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                      className="flex-1 bg-slate-800 border-2 border-purple-600 px-3 py-2 rounded-lg text-white outline-none mr-3"
                      autoFocus
                    />
                    <div className="flex items-center gap-4">
                      <FaCheck
                        onClick={saveEdit}
                        className="cursor-pointer hover:scale-110 transition text-green-400 text-lg"
                      />
                      <FaTimes
                        onClick={cancelEdit}
                        className="cursor-pointer hover:scale-110 transition text-red-400 text-lg"
                      />
                    </div>
                  </>
                ) : (
                  // View Mode
                  <>
                    <div className="flex items-center gap-4 flex-1">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="w-5 h-5 accent-purple-600 cursor-pointer"
                      />
                      <div className="flex-1">
                        <p className={`text-base ${todo.completed ? 'line-through text-gray-400' : 'text-white'}`}>
                          {todo.text}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(todo.createdAt).toLocaleDateString()} at {new Date(todo.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <FaEdit
                        onClick={() => startEdit(todo)}
                        className="cursor-pointer hover:text-blue-400 hover:scale-110 transition"
                      />
                      <FaTrash
                        onClick={() => deleteTodo(todo.id)}
                        className="cursor-pointer hover:text-red-400 hover:scale-110 transition"
                      />
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {todos.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center">
            <span className="text-gray-400 text-sm">
              {activeTodos} {activeTodos === 1 ? 'task' : 'tasks'} remaining
            </span>
            {completedTodos > 0 && (
              <button
                onClick={() => setTodos(todos.filter(t => !t.completed))}
                className="text-gray-400 hover:text-white text-sm transition"
              >
                Clear completed ({completedTodos})
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;