---
source: hardware/extension/ai-server.md
source_sha: ebcde6a4947a
description: "Moving from consumer electronics NPI to AI servers: what L6, L10 and L11 mean, what is different from a 3C automation line, and which skills carry over."
---

# Extension: AI servers

This page is **extension content**. It is not part of the core scope of a PM (project manager) for 3C (consumer electronics) automation equipment. It is for people making a common career move: from consumer electronics NPI (New Product Introduction) to NPI or manufacturing project management for AI servers (GPU servers and full racks). The numbers change fast with each product generation. Everything below was checked on 2026-12-22. Before you quote a number to a customer, check the manufacturer's current specification again.

## L6 / L10 / L11 / L12

| Level | What it is | Test focus |
|---|---|---|
| L6 | Barebone system: the motherboard fitted in the chassis with power supplies, cooling and backplane. CPUs, GPUs, memory and storage may not be installed yet | Boards first pass ICT (in-circuit test), FCT (functional test) and high-speed signal tests. What to test on the assembled barebone is agreed per supplier and project |
| L10 | Server level: one complete server with CPU, GPU, memory, storage, power supplies and cooling installed | System test, single-server burn-in |
| L11 | Rack level: several servers plus switches, power shelves, cables and a coolant distribution unit (CDU), integrated into one rack | Leak testing of the liquid cooling, rack power-on, interconnect validation, full-load burn-in |
| L12 | Cluster level: several racks connected into one system | Network between racks and cluster tests. Agree at order time whether this is done in the factory or in the customer's data center |

There is no common standard for these levels, and each company draws the lines a little differently. The table follows [Gigabyte's description](https://www.gigabyte.com/glossary/server-manufacturing-levels). L6 varies the most: some people use L6 for PCBAs (assembled circuit boards) such as motherboards, GPU boards and switch boards, which is board level. Before you quote or take an order, agree with the customer on what is delivered at this level and how far it is tested.

More and more of the value and the difficulty is at L11: the material in one rack is worth a lot, and finding the cause of a single failure is also expensive.

## How much power and heat one rack has

| Rack with 72 GPUs | Rack power | Where the heat goes |
|---|---|---|
| GB200 NVL72 (announced in 2024) | About 120 kW[^gb200] | CPUs and GPUs are liquid-cooled; the network cards and storage in the compute trays, and the power shelves, are air-cooled |
| GB300 NVL72 | 135 kW, peak 155 kW[^gb300] | About 90% to liquid, 10% to air |
| Vera Rubin NVL72 (shipping in volume from Q4 2026[^vr]) | Up to 227 kW in the high-power setting (MaxP), 187 kW in the power-saving setting (MaxQ)[^vr] | About 96% to liquid, 4% to air |

For comparison, most ordinary racks draw less than 10 kW[^uptime]. So:

- **Air alone cannot remove the heat, so liquid cooling is a must. You still need air conditioning.** For GB300, 10% is 13.5 kW. One rack puts more heat into the air than a whole ordinary rack does.
- **Size the test line's power and cooling for the next generation.** With 500 kW of power, you can run four 120 kW racks at the same time, but only two 227 kW racks. Upgrading a building's power and water is slow, so ask the customer at project start which product comes next.

## What is different from consumer electronics NPI

- **Power supply**: most racks today take in AC. Power shelves in the rack convert it to about 50 V DC, and a busbar carries it to the trays. The industry is moving to 800 V DC, but it is not common yet[^800v]: the power supplies move into a separate power rack next to the IT rack, and the IT rack takes in only DC. In October 2026 OCP (Open Compute Project) released version 1.0.0 of a specification for this kind of power rack, at 800 kW to more than 1 MW per rack[^diablo]. Before racks like this reach your line, review the line's power distribution, safety protection and staff qualifications again.
- **Rack format**: there is more than one. NVIDIA uses the MGX rack. AMD's Helios uses OCP's double-wide rack, Open Rack Wide[^helios]. When the rack format changes, check the moving carts, packaging, door widths, floor load, and power and water connections again. When you cite OCP, name the exact document and version; see [Industry standards quick reference](../reference/standards.md).
- **Liquid cooling**: on the line, cold plate loops are leak-tested by pressure decay or with helium. Helium finds very small leaks more easily. For pressure decay, use dry nitrogen. Do not connect an ordinary air compressor: compressed air carries moisture and particles, which contaminate the loop[^leak]. Take the fill pressure, the hold time and the allowed drop from the equipment maker's specification, and write them into the work instruction. For example, NVIDIA's recheck for one liquid-cooled switch is: fill with nitrogen to 50 psi, wait 12 hours, and pass only if the pressure is still above 48 psi[^sn6000]. Record the temperature during the hold: when it gets colder, the pressure also drops, and that looks like a leak. Quick disconnects and coolant cleanliness must also be controlled.

    Once a tray has been replaced or a quick disconnect has been unplugged, the loop counts as opened: refill, vent the air and leak-test again by the equipment's service procedure. When it passes, rerun the full-load rack test. Also check the flow in each branch. If you only look at the total flow of the rack, you can miss one branch that gets too little ([how to verify a rack after a GPU swap](https://www.achrnews.com/articles/166902-after-a-gpu-swap-proving-the-rack-is-back-in-balance), read 2026-12-22).

- **High-speed interconnects**: PCIe Gen5/Gen6 and 112G/224G SerDes (high-speed serial links) are common today. The PCIe 7.0 specification came out in 2025, so ask which generation the order is for[^serdes]. These links place high demands on the PCB: low-loss laminates, backdrilling and impedance control. Impedance is verified on test coupons (small test patterns made on the same panel) with TDR (time-domain reflectometry). Insertion loss needs a separate measurement, and both the dielectric loss of the laminate and the roughness of the copper affect it ([Polar's explanation](https://www.polarinstruments.com/support/si/AP8196.html), read 2026-12-22). So after a change of laminate, measure both impedance and loss again. The datasheet alone is not enough.
- **Rack-level testing**: long burn-in and stress tests under GPU load. They validate NVLink and other GPU interconnects, and check cooling at full power. If only certain positions overheat, swap those nodes with nodes from other positions and run again. If the problem moves with the node, check the node. If it **stays at the position, check the cooling there**: is the branch flow high enough, is air trapped in the loop, and are the quick disconnects fully connected?
- **Traceability**: when a rack fails, you must be able to trace from the rack to the node, tray, board and GPU, and then back to the L6/L10 stations, material lots and suppliers. This needs a parent-child serial number structure (genealogy). A tracking sheet with only single-board serial numbers is not enough.
- **Shipping**: vibration and shock during rack shipping can loosen connectors, cables and cooling modules. Secure them before the rack leaves the factory, monitor the shipment, and on site compare the rack with its factory test records.

## Skills that carry over

These skills from consumer electronics can be used directly: managing NPI phases and their entry and exit criteria, yield ramp-up, closing the loop with FA (failure analysis) and 8D (Eight Disciplines), ECN (engineering change notice) and material management, and customer communication. What you mainly need to add: rack integration and testing, liquid cooling, high-speed signals, and the data center environment.

## Check yourself

1. What are L6, L10 and L11? Of these three, at which level is testing the most expensive?
2. How do you leak-test a liquid-cooled rack on the line?
3. After rack burn-in, one GPU is not detected. What information must you be able to trace?

[^gb200]: [NVIDIA DGX GB200 user guide: hardware](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html).
[^gb300]: [Lenovo's product guide for GB300 NVL72](https://lenovopress.lenovo.com/lp2357-lenovo-nvidia-gb300-nvl72-rack-scale-ai). Sources count differently: NVIDIA's [reference architecture](https://docs.nvidia.com/enterprise-reference-architectures/nvl72-ai-factory/latest/components.html) says up to 142 kW.
[^vr]: Up to 227 kW: [NVIDIA's reference architecture](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware). The two power settings and the heat split: [Lenovo's product guide for Vera Rubin NVL72](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72). Volume shipping: [ASUS press release, November 2026](https://press.asus.com/news/press-releases/asus-ramps-up-nvidia-vera-rubin-nvl72-shipments-sc26/), which is one manufacturer's statement.
[^uptime]: [Uptime Institute Global Data Center Survey 2026](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0): the most common rack power at each site averages 7.8 kW without the high-density sites, and just over 11 kW with them.
[^diablo]: [OCP Mt. Diablo Disaggregated Power Rack Specification 1.0.0](https://www.opencompute.org/wp-content/uploads/2026/10/OCP-Specification-Mt.-Diablo-Disaggregated-Power-Rack-Specification-v1.0.0.pdf) (effective 2026-10-08): the output is ±400 V DC, with 800 V as an option. For the voltage inside today's racks, see NVIDIA's user guides for [DGX GB200](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html) (50–51 V) and [DGX Vera Rubin](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) (54 V).
[^800v]: [NVIDIA's 800 VDC architecture page](https://www.nvidia.com/en-sg/data-center/technologies/800-vdc-architecture/) and [Dell'Oro's summary of the 2026 OCP summit](https://www.delloro.com/inside-ocp-global-summit-2026-cold-plates-800-vdc-sidecars-and-a-buildout-at-full-steam/): many power racks that stand next to the IT rack were on show, but 800 V further upstream in the building is still being planned.
[^helios]: [AMD Helios product page](https://www.amd.com/en/products/rackscale-solutions/helios.html).
[^leak]: [OCP white paper on cold plate leak detection](https://opencompute.org/documents/acs-cold-plate-leak-detection-and-intervention-white-paper-pdf-1).
[^sn6000]: [NVIDIA SN6000 manual for liquid-cooled switches](https://networking-docs.nvidia.com/sn6000hw/liquid-cooled-systems-deployment): this recheck is needed only if the nitrogen charge has dropped below 1 psi on arrival. It is an installation check, not a factory release standard for racks. The temperature effect is an ideal-gas estimate: 50 psi gauge is about 64.7 psi absolute, and 2 ÷ 64.7 × 295 K ≈ 9 K. So if the temperature falls by about 9 °C from 22 °C, the pressure drops 2 psi with no leak at all.
[^serdes]: [PCI-SIG press release on PCIe 7.0](https://www.businesswire.com/news/home/20250611299049/en). CEI 6.0, the common electrical specification for 224G, came out in November 2026; see [OIF's list of agreements](https://www.oiforum.com/technical-work/implementation-agreements-ias/).
