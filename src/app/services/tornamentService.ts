export async function getTournaments() {
  const res = await fetch("/api/tournaments");
  return res.json();
}

export async function getTournament(id: string) {
  const res = await fetch(`/api/tournaments/${id}`);
  return res.json();
}
