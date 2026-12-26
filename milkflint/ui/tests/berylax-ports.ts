// Six ports, of the Flint 2: moving ports has to work on every router, and the Beryl AX has only two.
// Its own two are in beryl-ax.test.ts.
import { readFileSync } from 'node:fs';
import type { BuiltinPort } from '@/lib/api/network';

const file = new URL('../../../package/milkflint/milkflint-ui/files/boards/glinet,gl-mt6000.json', import.meta.url);
const own = JSON.parse(readFileSync(file, 'utf8')) as { ports: Omit<BuiltinPort, 'role'>[] };

export const berylaxPorts: readonly BuiltinPort[] = own.ports.map((p) => ({ ...p, role: p.device === 'eth1' ? 'wan' : 'lan' }));
export const berylaxDevices: readonly string[] = berylaxPorts.map((p) => p.device);
