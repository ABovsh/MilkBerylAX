// The switch on the side of the router: nothing out of the box, or the VPN
// client on and off. The router side is /etc/rc.button/BTN_0
// (files/features/side-switch), which runs each time the switch moves.
import type { ReactElement } from 'react';
import { ApplyStatus } from '@/components/apply-status';
import { explain } from '@/components/explain';
import { Field } from '@/components/field';
import { PageHeader } from '@/components/layout/page-header';
import { FormSkeleton, LoadError } from '@/components/page-states';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useApply } from '@/hooks/use-apply';
import { useLoad } from '@/hooks/use-load';
import { bool, getConfig, type Section, sectionChanges } from '@/lib/api/uci';
import { href } from '@/lib/router';
import { CLIENT } from '../vpn-client/sections';

const SECTION = 'side_switch';

async function load(): Promise<{ milkflint: Section[]; vpn: boolean; hasVpn: boolean }> {
  const [milkflint, network] = await Promise.all([getConfig('milkflint'), getConfig('network')]);
  return {
    milkflint,
    vpn: bool(
      milkflint.find((s) => s['.name'] === SECTION),
      'vpn',
    ),
    hasVpn: network.some((s) => s['.name'] === CLIENT),
  };
}

export function SideSwitchPage(): ReactElement {
  const { data, error, loading, reload } = useLoad(load);
  const { state, apply } = useApply(reload);

  return (
    <>
      <PageHeader title="Side Switch" description="What the switch on the side of the router does." />
      <div className="flex flex-col gap-4">
        <ApplyStatus state={state} />
        {error !== undefined && data === undefined ? (
          <LoadError error={error} retry={reload} />
        ) : loading || data === undefined ? (
          <FormSkeleton />
        ) : (
          <Card>
            <CardContent>
              <Field
                id="side-switch-vpn"
                label="Turns the VPN on and off"
                {...explain(
                  'Moving the switch does the same as the switch on Send Through a VPN. With the VPN off, devices go out to the internet directly. The VPN stays as it is until the switch moves, also when the router starts.',
                  ['milkflint.side_switch.vpn'],
                )}
                status={
                  data.hasVpn ? undefined : (
                    <>
                      <a href={href('vpn-client')} className="font-medium link">
                        Set up a VPN
                      </a>{' '}
                      first.
                    </>
                  )
                }
              >
                <Switch
                  id="side-switch-vpn"
                  checked={data.vpn}
                  disabled={state.phase === 'applying' || (!data.hasVpn && !data.vpn)}
                  onCheckedChange={(on) => {
                    void apply(sectionChanges('milkflint', data.milkflint, SECTION, { vpn: on ? '1' : undefined }));
                  }}
                />
              </Field>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
