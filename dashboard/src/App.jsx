import KanbanBoard from "./components/KanbanBoard";
import { UserIcon, ChatBubbleLeftIcon } from "@heroicons/react/24/outline";
import FilterBar from "./components/FilterBar";

export default function App() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white p-6 flex flex-col border-r">
        <h1 className="text-xl font-bold mb-8">Project M.</h1>
        <nav className="space-y-4 text-gray-700">
          <a className="flex items-center gap-2" href="#">
            <UserIcon className="h-5" /> Home
          </a>
          <a className="flex items-center gap-2" href="#">
            <ChatBubbleLeftIcon className="h-5" /> Messages
          </a>
          <a className="font-semibold text-purple-600" href="#">
            Tasks
          </a>
          <div>
            <a href="#">Members</a>
            <a href="#">Settings</a>
          </div>
        </nav>
        <div className="mt-auto bg-purple-50 rounded-xl p-4">
          <div className="font-medium mb-2">Thoughts Time</div>
          <p className="text-xs text-gray-600 mb-2">
            Share your thoughts with your peers.
          </p>
          <button className="bg-purple-600 text-white px-3 py-1 rounded-lg text-sm">
            Write a message
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-auto">
        <header className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Mobile App</h2>
          <button className="bg-purple-600 text-white px-4 py-1 rounded-lg">
            Invite
          </button>
        </header>
        <FilterBar />
        <KanbanBoard />
      </main>
    </div>
  );
}
