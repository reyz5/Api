#!/usr/bin/env python3
"""
WiFi Scanner Script
Scans and displays available WiFi networks with their details.
"""

import subprocess
import re
import platform
import sys


def scan_wifi_linux():
    """Scan WiFi networks on Linux using nmcli or iwlist."""
    try:
        # Try using nmcli first (NetworkManager)
        result = subprocess.run(
            ['nmcli', '-t', '-f', 'SSID,SIGNAL,SECURITY', 'dev', 'wifi'],
            capture_output=True,
            text=True,
            timeout=10
        )

        if result.returncode == 0:
            networks = []
            for line in result.stdout.strip().split('\n'):
                if line:
                    parts = line.split(':')
                    if len(parts) >= 3:
                        ssid = parts[0]
                        signal = parts[1]
                        security = parts[2]
                        networks.append({
                            'ssid': ssid if ssid else '[Hidden Network]',
                            'signal': signal,
                            'security': security if security else 'Open'
                        })
            return networks
    except FileNotFoundError:
        # nmcli not found, try iwlist
        try:
            result = subprocess.run(
                ['iwlist', 'scanning'],
                capture_output=True,
                text=True,
                timeout=10,
                check=True
            )
            return parse_iwlist_output(result.stdout)
        except (FileNotFoundError, subprocess.CalledProcessError):
            pass

    return None


def parse_iwlist_output(output):
    """Parse iwlist scanning output."""
    networks = []
    current_network = {}

    for line in output.split('\n'):
        line = line.strip()

        if 'ESSID:' in line:
            ssid = re.search(r'ESSID:"(.*?)"', line)
            if ssid:
                current_network['ssid'] = ssid.group(1) if ssid.group(1) else '[Hidden Network]'

        elif 'Signal level=' in line:
            signal = re.search(r'Signal level=(-?\d+)', line)
            if signal:
                current_network['signal'] = signal.group(1)

        elif 'Encryption key:' in line:
            if 'on' in line:
                current_network['security'] = 'Encrypted'
            else:
                current_network['security'] = 'Open'

            if current_network:
                networks.append(current_network)
                current_network = {}

    return networks


def scan_wifi_macos():
    """Scan WiFi networks on macOS."""
    try:
        result = subprocess.run(
            ['/System/Library/PrivateFrameworks/Apple80211.framework/Versions/Current/Resources/airport', '-s'],
            capture_output=True,
            text=True,
            timeout=10
        )

        if result.returncode == 0:
            networks = []
            lines = result.stdout.strip().split('\n')[1:]  # Skip header

            for line in lines:
                parts = line.split()
                if len(parts) >= 3:
                    ssid = parts[0]
                    signal = parts[2]
                    security = ' '.join(parts[6:]) if len(parts) > 6 else 'Open'
                    networks.append({
                        'ssid': ssid,
                        'signal': signal,
                        'security': security
                    })
            return networks
    except (FileNotFoundError, subprocess.CalledProcessError):
        pass

    return None


def scan_wifi_windows():
    """Scan WiFi networks on Windows."""
    try:
        result = subprocess.run(
            ['netsh', 'wlan', 'show', 'networks', 'mode=Bssid'],
            capture_output=True,
            text=True,
            timeout=10
        )

        if result.returncode == 0:
            networks = []
            current_network = {}

            for line in result.stdout.split('\n'):
                line = line.strip()

                if line.startswith('SSID'):
                    parts = line.split(':', 1)
                    if len(parts) > 1:
                        ssid = parts[1].strip()
                        if ssid:
                            current_network['ssid'] = ssid

                elif 'Signal' in line:
                    parts = line.split(':', 1)
                    if len(parts) > 1:
                        current_network['signal'] = parts[1].strip()

                elif 'Authentication' in line:
                    parts = line.split(':', 1)
                    if len(parts) > 1:
                        current_network['security'] = parts[1].strip()

                    if current_network:
                        networks.append(current_network)
                        current_network = {}

            return networks
    except (FileNotFoundError, subprocess.CalledProcessError):
        pass

    return None


def scan_wifi():
    """Scan WiFi networks based on the current operating system."""
    system = platform.system()

    print(f"Scanning WiFi networks on {system}...\n")

    if system == 'Linux':
        networks = scan_wifi_linux()
    elif system == 'Darwin':
        networks = scan_wifi_macos()
    elif system == 'Windows':
        networks = scan_wifi_windows()
    else:
        print(f"Unsupported operating system: {system}")
        return []

    if networks is None:
        print("Error: Unable to scan WiFi networks.")
        print("Please make sure you have the necessary permissions and tools installed.")
        if system == 'Linux':
            print("Try installing: nmcli (NetworkManager) or wireless-tools")
        return []

    return networks


def display_networks(networks):
    """Display WiFi networks in a formatted table."""
    if not networks:
        print("No WiFi networks found.")
        return

    print(f"Found {len(networks)} WiFi network(s):\n")
    print(f"{'SSID':<30} {'Signal':<15} {'Security':<20}")
    print("-" * 70)

    for network in networks:
        ssid = network.get('ssid', 'Unknown')
        signal = network.get('signal', 'N/A')
        security = network.get('security', 'Unknown')

        print(f"{ssid:<30} {signal:<15} {security:<20}")


def main():
    """Main function."""
    try:
        networks = scan_wifi()
        display_networks(networks)
    except KeyboardInterrupt:
        print("\n\nScan interrupted by user.")
        sys.exit(0)
    except Exception as e:
        print(f"An error occurred: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()
