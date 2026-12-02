export interface ConfiguredAccount {
  id: string;
  username: string;
  password: string;
  displayName: string;
  role: 'owner' | 'learner';
}

export function parseConfiguredAccounts(raw: string | undefined): ConfiguredAccount[] {
  if (!raw || !raw.trim()) {
    return [];
  }

  const seen = new Set<string>();
  const accounts: ConfiguredAccount[] = [];

  for (const part of raw.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    const colonIdx = trimmed.indexOf(':');
    if (colonIdx <= 0) continue;

    const rawUser = trimmed.slice(0, colonIdx).trim();
    const rawPass = trimmed.slice(colonIdx + 1).trim();
    const username = rawUser.toLowerCase();

    if (!username || !rawPass || seen.has(username)) continue;
    seen.add(username);

    accounts.push({
      id: username,
      username,
      password: rawPass,
      displayName: rawUser,
      role: accounts.length === 0 ? 'owner' : 'learner',
    });
  }

  return accounts;
}
