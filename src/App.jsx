import React from 'react';

function TopNav() {
  return (
    <div className="w-full border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="h-14 flex items-center justify-between text-sm">
          {/* Left cluster (back, search, quick icons) */}
          <div className="flex items-center gap-2 text-gray-600">
            <button className="h-9 w-9 grid place-items-center hover:bg-gray-100 rounded-full" aria-label="Back">
              <span className="i">‹</span>
            </button>
            <button className="h-9 w-9 grid place-items-center hover:bg-gray-100 rounded-full" aria-label="Forward">
              <span className="i">›</span>
            </button>
            <div className="ml-1 px-3 py-1.5 rounded-full border border-gray-300 text-gray-700 hidden md:flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500" />
              <span className="text-xs">(2) WhatsApp</span>
            </div>
          </div>

          {/* Center tabs (minimal) */}
          <div className="hidden md:flex items-center gap-6 text-gray-600">
            <a className="hover:text-gray-900" href="#">Overview</a>
            <a className="hover:text-gray-900" href="#">Features</a>
            <a className="hover:text-gray-900" href="#">Security</a>
            <a className="hover:text-gray-900" href="#">Solutions</a>
          </div>

          {/* Right cluster (signin + logo) */}
          <div className="flex items-center gap-3">
            <button className="px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-50 text-sm">Sign in</button>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Google</span>
              <div className="h-5 w-5 rounded-sm bg-gradient-to-br from-yellow-400 via-red-500 to-blue-600" />
              <span className="font-semibold">Workspace</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IllustrationCard() {
  return (
    <div className="relative w-full max-w-[520px]">
      <div className="rounded-lg shadow-soft border border-gray-200 bg-white p-4">
        {/* Top mock toolbar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="h-6 w-24 rounded bg-gray-100" />
        </div>

        {/* Slide canvas row */}
        <div className="mt-3 grid grid-cols-12 gap-3">
          {/* Thumbnails */}
          <div className="col-span-2 space-y-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="h-12 rounded-md border border-gray-200 bg-white shadow-sm" />
            ))}
          </div>
          {/* Main canvas */}
          <div className="col-span-10">
            <div className="aspect-[16/10] rounded-md border border-gray-200 bg-white grid place-items-center">
              {/* Placeholder slide content */}
              <div className="w-32 h-32 rounded-full bg-gray-200 grid place-items-center">
                <div className="w-20 h-20 rounded-full bg-gray-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Floating comment bubble */}
        <div className="absolute -bottom-8 left-10 bg-white border border-gray-200 rounded-md shadow-soft px-3 py-2 text-xs text-gray-700">
          Great image! It helps tell a story.
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16">
        <div className="order-2 lg:order-1">
          <IllustrationCard />
        </div>
        <div className="order-1 lg:order-2 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-6 w-6 rounded-sm bg-yellow-400" />
            <span className="font-semibold text-gray-700">Google Slides</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
            Create stunning presentations together
          </h1>
          <p className="mt-4 text-gray-600 leading-7">
            Build standout slides and present from your browser, from any device, anywhere. No special software required.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 sm:justify-start justify-center">
            <button className="px-4 py-2 rounded-md bg-brand-blue text-white hover:brightness-95 shadow-sm">
              Try Slides with Google Workspace
            </button>
            <button className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50">
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FooterTabs() {
  const tabs = [
    'FAQ', 'Customers', 'Learn more', 'Import', 'Security', 'Share presentation', 'Create', 'Training'
  ];
  return (
    <div className="py-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="w-full rounded-full border border-gray-200 shadow-soft overflow-x-auto">
          <div className="flex items-center justify-between px-6 py-4 text-sm whitespace-nowrap">
            {tabs.map((t, i) => (
              <a key={i} href="#" className="text-gray-700 hover:text-gray-900">
                {t}
              </a>
            ))}
            <span className="text-gray-700 font-medium">Gemini in Google Slides</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopNav />
      <main className="flex-1">
        <Hero />
        <FooterTabs />
      </main>
    </div>
  );
}


