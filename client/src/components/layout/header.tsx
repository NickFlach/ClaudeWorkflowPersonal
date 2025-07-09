interface HeaderProps {
  title: string;
  description: string;
  onNewProject?: () => void;
}

export function Header({ title, description, onNewProject }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-gray-900/95 backdrop-blur-lg border-b border-gray-700/50 px-8 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          <p className="text-gray-400">{description}</p>
        </div>
        <div className="flex items-center gap-4">
          {onNewProject && (
            <button 
              onClick={onNewProject}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black rounded-lg font-medium transition-colors"
            >
              <i className="fas fa-plus mr-2"></i>
              New Project
            </button>
          )}
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors relative">
            <i className="fas fa-bell text-gray-400"></i>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
            <i className="fas fa-cog text-gray-400"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
