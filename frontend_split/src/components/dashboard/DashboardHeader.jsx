function DashboardHeader({ userName, onEditName, onLogout }) {
  return (
    <div className="bg-slate-800/90 backdrop-blur-md shadow-2xl rounded-3xl p-7 mb-8 border border-slate-600/50">

      <div className="flex items-center justify-between flex-wrap gap-3">

        <div>

          <h1 className="text-2xl font-bold text-white">
            AI Quiz Generator
          </h1>

          <div className="flex items-center gap-3 mt-2">

            <p className="text-slate-200 text-sm font-medium">
              Welcome,{" "}
              {userName || "User"} 👋
            </p>

            <button
              onClick={onEditName}
              className="text-xs font-semibold text-white bg-slate-600/80 hover:bg-slate-500 border border-slate-500 px-3 py-1.5 rounded-lg transition-all"
            >
              Edit Name
            </button>

          </div>

          <p className="text-slate-300 text-sm mt-2">
            Upload a PDF and generate a quiz instantly
          </p>

        </div>

        <button
          onClick={onLogout}
          className="bg-slate-600 hover:bg-slate-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg border border-slate-500 shadow-md transition-all"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default DashboardHeader;
