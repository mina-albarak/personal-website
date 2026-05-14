export function playlists_section() {
    return (
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-semibold">favorite playlists</h2>
  
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border p-6">playlist 1</div>
            <div className="rounded-3xl border p-6">playlist 2</div>
            <div className="rounded-3xl border p-6">playlist 3</div>
          </div>
        </div>
      </section>
    )
  }