export default function Landing({ onLogin, onRegister }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navbar */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-blue-600" />
          <div className="text-sm font-bold text-gray-800">Kanban PM</div>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs text-gray-600">
          <a className="hover:text-gray-900" href="#features">
            Features
          </a>
          <a className="hover:text-gray-900" href="#how">
            How it works
          </a>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onLogin}
            className="text-xs px-3 py-1.5 rounded border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Login
          </button>
          <button
            onClick={onRegister}
            className="text-xs px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-700 text-white"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="container mx-auto px-4 pt-10 pb-12 text-center">
        <span className="inline-block text-[10px] px-2 py-1 rounded-full bg-blue-50 text-blue-700 font-medium mb-3">
          Lightweight • Local-first • Fast
        </span>
        <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-3">
          Visual Project Management with Kanban
        </h1>
        <p className="text-sm lg:text-base text-gray-600 max-w-2xl mx-auto">
          Plan, prioritize, and track your work in one place. Create projects,
          invite teammates, drag tasks across columns, and export reports — all
          stored locally on your device.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={onRegister}
            className="px-5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium"
          >
            Create your first project
          </button>
          <button
            onClick={onLogin}
            className="px-5 py-2 rounded-md bg-white border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50"
          >
            I already have an account
          </button>
        </div>
        {/* Hero visual */}
        <div className="mt-10 mx-auto max-w-4xl bg-white border border-gray-200 rounded-lg shadow-sm p-3">
          <img
            src="/landingpage.png"
            alt="Workspace preview"
            className="w-full h-40 lg:h-56 object-cover rounded-md border border-gray-200"
          />
        </div>
      </div>

      {/* Features aligned with app */}
      <div
        id="features"
        className="container mx-auto px-4 pb-12 grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        <Feature
          title="Projects & Quick Start"
          desc="Buat project baru atau mulai dari template cepat (Marketing, Mobile, Internal)."
        />
        <Feature
          title="Kanban Drag & Drop"
          desc="Pindahkan task antar kolom: To Do, In Progress, hingga Done."
        />
        <Feature
          title="Assign & Invite"
          desc="Undang anggota via email dan assign task langsung dari kartu."
        />
        <Feature
          title="Progress & Reports"
          desc="Progress header otomatis dan halaman Reports rekap semua project."
        />
        <Feature
          title="Export / Import CSV"
          desc="Ekspor task ke CSV, siapkan untuk alur import jika dibutuhkan."
        />
        <Feature
          title="Local‑first & Private"
          desc="Semua data tersimpan di browser (localStorage). Tanpa backend."
        />
      </div>

      {/* How it works */}
      <div id="how" className="container mx-auto px-4 pb-16">
        <h2 className="text-base lg:text-lg font-bold text-gray-900 mb-3 text-center">
          How it works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Step
            n={1}
            title="Create a project"
            desc="Mulai dari template atau buat nama project sendiri."
          />
          <Step
            n={2}
            title="Invite teammates"
            desc="Tambah anggota dan mulai assign task."
          />
          <Step
            n={3}
            title="Track & export"
            desc="Drag task, lihat progress, ekspor report CSV."
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-500">
        <div className="container mx-auto px-4">
          © {new Date().getFullYear()} Kanban PM. Dibuat oleh Muhamad Rifai,
          dibantu Vibe Coding.
        </div>
      </footer>
    </div>
  );
}

function Feature({ title, desc }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <h3 className="text-sm font-semibold text-gray-800 mb-1">{title}</h3>
      <p className="text-xs text-gray-600">{desc}</p>
    </div>
  );
}

function Step({ n, title, desc }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center mb-2">
        {n}
      </div>
      <h4 className="text-sm font-semibold text-gray-800 mb-1">{title}</h4>
      <p className="text-xs text-gray-600">{desc}</p>
    </div>
  );
}
