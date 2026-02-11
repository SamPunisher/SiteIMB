import AddTask from "./components/addTasks";
import Tasks from "./components/Tasks";
import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Estudar Framework React",
      description: "Estudar React todos os dias",
      isCompleted: false,
    },
    {
      id: 2,
      title: "Estudar Python e Django",
      description: "estudar Python e Django todos os dias",
      isCompleted: false,
    },
   {
      id: 3,
      title: "Estudar JavaScript",
      description: "Estudar JavaScript todos os dias",
      isCompleted: false,
    },
  ]);

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(newTasks);
  }

  return (
    <div className="w-screen h-screen bg-gray-500 flex justify-center p-6">
      <div className="w-[500px]">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de Tarefas
        </h1>

        <AddTask />
        <Tasks tasks={tasks} onTaskClick={onTaskClick} />
      </div>
    </div>
  );
}
