# The switch on the side turns the VPN client (vpn-client.sh) off and on.
on() {
	uci -q batch <<-X
		set milkflint.side_switch=side_switch
		set milkflint.side_switch.vpn='1'
		commit milkflint
	X
}
# move pressed|released: as procd does when the switch moves
move() { ACTION=$1 BUTTON=BTN_0 sh /etc/rc.button/BTN_0; }
check() {
	want "the laptop goes out through the VPN" '[ "$(seen_as laptop)" = 10.77.0.2 ]' 90
	move released
	want "switched off: the laptop goes out directly" '[ "$(seen_as laptop)" = 203.0.113.1 ]'
	never "and the tunnel is gone" 'ip link show wg_out'
	move pressed
	want "switched on: back into the VPN" '[ "$(seen_as laptop)" = 10.77.0.2 ]' 90
	is network.wg_out.disabled ''
	# the tunnel's Smart Queue goes with it
	uci set sqm.wg_out=queue
	uci set sqm.wg_out.interface=wg_out
	uci set sqm.wg_out.enabled=1
	move released
	is sqm.wg_out.enabled 0
	move pressed
	is sqm.wg_out.enabled 1
	want "Smart Queue runs again" 'enabled sqm'
	uci delete sqm.wg_out
	uci commit sqm
	ubus -t 60 call milkflint.sqm sync >/dev/null
	uci set milkflint.side_switch.vpn=0
	move released
	never "without the setting, the switch does nothing" 'uci get network.wg_out.disabled'
	uci revert milkflint.side_switch
}
