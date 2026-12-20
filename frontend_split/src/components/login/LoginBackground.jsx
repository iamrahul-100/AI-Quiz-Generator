function LoginBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">

      {/* Glow blobs */}

      <div className="absolute -top-32 -left-32 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>

      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>

      {/* Books & education icons */}

      <span className="absolute top-[6%] left-[4%] text-[100px] opacity-20 rotate-[-12deg]">
        📚
      </span>

      <span className="absolute top-[10%] right-[5%] text-[90px] opacity-20 rotate-[10deg]">
        📖
      </span>

      <span className="absolute bottom-[8%] left-[6%] text-[95px] opacity-20 rotate-[8deg]">
        📚
      </span>

      <span className="absolute bottom-[14%] right-[6%] text-[85px] opacity-20 rotate-[-10deg]">
        📖
      </span>

      <span className="absolute top-[45%] left-[2%] text-[70px] opacity-20 rotate-[-18deg]">
        ✏️
      </span>

      <span className="absolute top-[38%] right-[3%] text-[70px] opacity-20 rotate-[15deg]">
        ✏️
      </span>

      <span className="absolute top-[22%] left-[15%] text-[65px] opacity-20">
        💡
      </span>

      <span className="absolute bottom-[28%] right-[16%] text-[60px] opacity-20">
        💡
      </span>

      <span className="absolute top-[65%] left-[10%] text-[75px] font-black text-blue-300 opacity-20 rotate-[10deg]">
        ?
      </span>

      <span className="absolute top-[18%] right-[20%] text-[75px] font-black text-blue-300 opacity-20 rotate-[-10deg]">
        ?
      </span>

      <span className="absolute bottom-[6%] left-[24%] text-6xl font-black text-blue-300 opacity-20">
        ✦
      </span>

      <span className="absolute top-[8%] left-[30%] text-5xl font-black text-blue-300 opacity-20">
        +
      </span>

      <span className="absolute bottom-[20%] right-[28%] text-5xl font-black text-blue-300 opacity-20">
        +
      </span>

    </div>
  );
}

export default LoginBackground;
