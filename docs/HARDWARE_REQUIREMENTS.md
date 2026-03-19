# HMS Hardware Requirements & Pricing

## Overview

This document outlines all hardware provided by HMS (itec) for a complete hospital installation. Desktop computers and mobile phones are the hospital's responsibility.

---

## HMS-PROVIDED EQUIPMENT

### 🖥️ Server Infrastructure

| Item | Specification | Qty | Unit Price | Total |
|------|---------------|-----|------------|-------|
| **HPE ProLiant MicroServer Gen10 Plus v2** | Intel Xeon E-2314, 32GB ECC RAM | 1 | €1,400 | €1,400 |
| **SSD Storage (RAID 1)** | 2x 1TB Samsung 870 EVO | 2 | €100 | €200 |
| **HDD Backup Storage** | 2TB Seagate IronWolf | 1 | €80 | €80 |
| | | | **Subtotal** | **€1,680** |

### 🔋 Power Protection

| Item | Specification | Qty | Unit Price | Total |
|------|---------------|-----|------------|-------|
| **UPS (Uninterruptible Power Supply)** | APC Smart-UPS 1500VA / 1000W, 4h runtime | 1 | €350 | €350 |
| **Surge Protector** | APC Essential, 8 outlets | 2 | €25 | €50 |
| | | | **Subtotal** | **€400** |

### 📡 Network Equipment

| Item | Specification | Qty | Unit Price | Total |
|------|---------------|-----|------------|-------|
| **WiFi Access Point** | Ubiquiti UniFi U6 Lite (dual-band, 100+ devices) | 2 | €100 | €200 |
| **Network Switch** | TP-Link TL-SG108 8-Port Gigabit | 1 | €40 | €40 |
| **Router** | TP-Link ER605 Omada VPN Router | 1 | €60 | €60 |
| **Ethernet Cables** | Cat6 (various lengths: 1m, 5m, 10m) | 15 | €5 | €75 |
| **Wall Mounts & Cable Management** | Conduits, clips, faceplates | 1 set | €50 | €50 |
| | | | **Subtotal** | **€425** |

### 👆 Biometric Equipment

| Item | Specification | Qty | Unit Price | Total |
|------|---------------|-----|------------|-------|
| **Fingerprint Scanner (USB)** | DigitalPersona 4500 / ZKTeco ZK9500 | 4 | €80 | €320 |
| **Fingerprint Scanner (Desktop)** | ZKTeco SLK20R (larger sensor) | 2 | €120 | €240 |
| | | | **Subtotal** | **€560** |

### 📱 NFC Equipment

| Item | Specification | Qty | Unit Price | Total |
|------|---------------|-----|------------|-------|
| **NFC Reader/Writer (USB)** | ACR122U for desktop enrollment | 2 | €35 | €70 |
| **NFC Reader (Standalone)** | ACR1252U with LCD (checkpoint) | 2 | €60 | €120 |
| | | | **Subtotal** | **€190** |

### 🔗 NFC Wristbands (Medical-Grade)

| Item | Specification | Qty | Unit Price | Total |
|------|---------------|-----|------------|-------|
| **Adult Wristband (Blue)** | NTAG215, waterproof, reusable, adjustable | 300 | €1.20 | €360 |
| **Baby Wristband (Pink)** | NTAG213, soft silicone, small size | 300 | €1.50 | €450 |
| **Spare Wristbands (Mixed)** | Emergency stock | 100 | €1.30 | €130 |
| | | | **Subtotal** | **€940** |

### 🔒 Security & Housing

| Item | Specification | Qty | Unit Price | Total |
|------|---------------|-----|------------|-------|
| **Server Cabinet** | 6U Wall-Mount Rack, lockable, ventilated | 1 | €150 | €150 |
| **Cabinet Lock** | High-security padlock + key management | 1 | €30 | €30 |
| **External Backup Drive** | 2TB USB 3.0 (weekly offline backup) | 1 | €80 | €80 |
| | | | **Subtotal** | **€260** |

### 🚪 Exit Door Security System (2 doors)

| Item | Specification | Qty | Unit Price | Total |
|------|---------------|-----|------------|-------|
| **Electric Strike Lock** | Fail-secure, 12V DC, 1000kg holding force | 2 | €120 | €240 |
| **NFC Reader (Wall-mount)** | ACR122U or equivalent, weatherproof housing | 2 | €60 | €120 |
| **Door Position Sensor** | Magnetic contact sensor, NC | 2 | €20 | €40 |
| **Emergency Break Glass** | Manual release + alarm trigger | 2 | €30 | €60 |
| **Lock Controller Board** | Relay module, connects to HMS server | 2 | €40 | €80 |
| **Door Lock Backup Battery** | 12V 7Ah, 4h runtime for locks | 1 | €50 | €50 |
| **Wiring & Installation** | Cables, conduits, labor | 1 set | €200 | €200 |
| | | | **Subtotal** | **€790** |

**How Exit Security Works:**
1. Exit door is LOCKED by default (electric strike)
2. Guard scans mother's bracelet → system verifies identity
3. Guard scans baby's bracelet → system verifies mother-baby link
4. BOTH valid? → Door unlocks for 10 seconds → auto-locks after
5. Invalid/mismatch? → Door stays locked → Alarm triggers
6. Emergency: Break glass releases door + triggers alarm + logs event

---

## HARDWARE TOTAL

| Category | Amount |
|----------|--------|
| Server Infrastructure | €1,680 |
| Power Protection | €400 |
| Network Equipment | €425 |
| Biometric Equipment | €560 |
| NFC Equipment | €190 |
| NFC Wristbands | €940 |
| Security & Housing | €260 |
| Exit Door Security (2 doors) | €790 |
| **HARDWARE TOTAL** | **€5,245** |

---

## HOSPITAL RESPONSIBILITIES

The following items are **NOT included** and must be provided by the hospital:

| Item | Minimum Specification | Recommended Qty |
|------|----------------------|-----------------|
| **Desktop Computers** | Windows 10/11, 8GB RAM, USB 3.0 | 4 |
| **Mobile Phones** | Android 10+, NFC-enabled | 7 |
| **Internet Connection** | Optional - for cloud backup only | 1 |
| **Dedicated Room/Space** | Ventilated, lockable, power outlets | 1 |

---

## SOFTWARE & SERVICES

| Item | Description | Price |
|------|-------------|-------|
| **HMS Software License** | Desktop + Mobile + Server (perpetual) | €4,000 |
| **Installation & Configuration** | On-site setup, network, testing | €1,200 |
| **Staff Training** | 3-day on-site training program | €800 |
| **First Year Support** | Remote support, updates, bug fixes | €600 |
| **Documentation** | User manuals, admin guides (French) | Included |
| **SERVICES TOTAL** | | **€6,600** |

---

## COMPLETE PRICING SUMMARY

### Medium Hospital (200 beds, ~2000 births/year, 2 exit doors)

| Category | Amount |
|----------|--------|
| Hardware (HMS-provided) | €5,245 |
| Software & Services | €6,600 |
| **GRAND TOTAL** | **€11,845** |
| **Rounded** | **€12,000** |

### Additional Hospitals (software already developed)

| Category | Amount |
|----------|--------|
| Hardware (HMS-provided) | €5,245 |
| Software License | €2,000 |
| Installation & Training | €2,000 |
| First Year Support | €600 |
| **TOTAL** | **€9,845** |
| **Rounded** | **€10,000** |

---

## ANNUAL MAINTENANCE CONTRACT (AMC) — MANDATORY

Starting Year 2, hospitals must maintain an active AMC.

| Service | Large Hospital |
|---------|----------------|
| Technical Support (remote) | €300 |
| Software Updates & Security | €400 |
| Wristband Renewal (500/year) | €650 |
| Free Reinstallation (if hardware replaced) | Included |
| **TOTAL AMC/YEAR** | **€1,350** |

**AMC by hospital size:**
- Small (<100 beds): €900/year
- Medium (100-300 beds): €1,100/year
- Large (300+ beds): €1,350/year

**Note:** 1st year AMC is included in installation price.

---

## PAYMENT TERMS

**Option A: Full Payment**
- €12,000 upfront
- 10% discount = €10,800

**Option B: 50/50 Split**
- €6,000 at contract signing
- €6,000 at go-live

**Option C: Monthly (12 months)**
- €1,100/month × 12 = €13,200
- Includes first year support

---

## WARRANTY & SUPPORT

- **Hardware Warranty:** 2 years (manufacturer)
- **Software Updates:** 1 year included, then €600/year
- **Remote Support:** Business hours (9h-18h CET)
- **On-site Support:** Available at €300/day + travel

---

## DEVICE SPECIFICATIONS

### Fingerprint Scanner - DigitalPersona 4500
- Sensor: Optical, 512 DPI
- Capture area: 18mm × 26mm
- Connection: USB 2.0
- OS: Windows 7/10/11
- Certifications: FBI PIV, CE

### NFC Wristband - Medical Grade
- Chip: NTAG213 (baby) / NTAG215 (adult)
- Memory: 144 / 504 bytes
- Material: Medical-grade silicone
- Waterproof: IP67
- Reusable: Yes (cleanable)
- Lifespan: 2+ years

### UPS - APC Smart-UPS 1500VA
- Output: 1000W
- Runtime (server only): 4+ hours
- Runtime (full load): 1 hour
- Battery: Replaceable
- Features: Auto-shutdown, surge protection

### WiFi AP - Ubiquiti UniFi U6 Lite
- Standard: WiFi 6 (802.11ax)
- Speed: Up to 1.5 Gbps
- Clients: 300+ concurrent
- Range: 100m indoor
- PoE: Yes (Power over Ethernet)

---

*Document Version: 1.0*
*Last Updated: March 2026*
*Contact: itec - contact@itec.nl*
