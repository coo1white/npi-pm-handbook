---
source: hardware/extension/ai-server.md
source_sha: 3bfe1841362d
description: "Moving from consumer electronics NPI to AI servers: what L6, L10 and L11 mean, what is different from a 3C automation line, and which skills carry over."
---

# Extension: AI servers

This page is **extension content**. It is not part of the core scope of a PM (project manager) for 3C (consumer electronics) automation equipment. It is for people making a common career move: from consumer electronics NPI (New Product Introduction) to NPI or manufacturing project management for AI servers (GPU servers and full racks). For exact numbers, go by the manufacturers' public documents. The numbers change with each product generation.

## L6 / L10 / L11

| Level | What it is | Test focus |
|---|---|---|
| L6 | Barebone system: the motherboard fitted in the chassis with power supplies, cooling and backplane. CPUs, GPUs, memory and storage may not be installed yet | Boards first pass ICT (in-circuit test), FCT (functional test) and high-speed signal tests. What to test on the assembled barebone is agreed per supplier and project |
| L10 | Server level: one complete server with CPU, GPU, memory, storage, power supplies and cooling installed | System test, single-server burn-in |
| L11 | Rack level: several servers plus switches, power shelves, cables and a coolant distribution unit (CDU), integrated into one rack | Rack power-on, interconnect validation, full-load burn-in, leak testing of the liquid cooling |

L6 is not used in the same way everywhere. The table follows [Gigabyte's description](https://www.gigabyte.com/glossary/server-manufacturing-levels) (read 2026-12-22). Some people use L6 for PCBAs (assembled circuit boards) such as motherboards, GPU boards and switch boards, which is board level. Before you quote or take an order, agree with the customer on what is delivered at this level and how far it is tested.

More and more of the value and the difficulty is at L11: the material in one rack is worth a lot, and finding the cause of a single failure is also expensive.

## What is different from consumer electronics NPI

- **Power and heat**: a GPU rack draws a lot of power. For example, a GB200 NVL72 rack draws about 120 kW (most data center racks draw less than 10 kW). Air cooling alone cannot remove that much heat, so liquid cooling is a must. The test line needs enough electrical power and cooling capacity.
- **Liquid cooling**: on the line, cold plate loops are leak-tested by pressure decay or with helium. Quick disconnects and coolant cleanliness must also be controlled. Once a tray has been replaced or a quick disconnect has been unplugged, the loop counts as opened: refill, vent the air and leak-test again by the equipment's service procedure. When it passes, rerun the full-load rack test. Also check the flow in each branch. If you only look at the total flow of the rack, you can miss one branch that gets too little ([how to verify a rack after a GPU swap](https://www.achrnews.com/articles/166902-after-a-gpu-swap-proving-the-rack-is-back-in-balance), read 2026-12-22).
- **High-speed interconnects**: PCIe Gen5/Gen6 and 112G/224G SerDes (high-speed serial links) place high demands on the PCB: low-loss laminates, backdrilling and impedance control. Impedance is verified on test coupons (small test patterns made on the same panel) with TDR (time-domain reflectometry). Insertion loss needs a separate measurement, and both the dielectric loss of the laminate and the roughness of the copper affect it ([Polar's explanation](https://www.polarinstruments.com/support/si/AP8196.html), read 2026-12-22). So after a change of laminate, measure both impedance and loss again. The datasheet alone is not enough.
- **Rack-level testing**: long burn-in and stress tests under GPU load. They validate NVLink and other GPU interconnects, and check cooling at full power. If only certain positions overheat, swap those nodes with nodes from other positions and run again. If the problem moves with the node, check the node. If it **stays at the position, check the cooling there**: is the branch flow high enough, is air trapped in the loop, and are the quick disconnects fully connected?
- **Traceability**: when a rack fails, you must be able to trace from the rack to the node, tray, board and GPU, and then back to the L6/L10 stations, material lots and suppliers. This needs a parent-child serial number structure (genealogy). A tracking sheet with only single-board serial numbers is not enough.
- **Shipping**: vibration and shock during rack shipping can loosen connectors, cables and cooling modules. Secure them before the rack leaves the factory, monitor the shipment, and on site compare the rack with its factory test records.

## Skills that carry over

These skills from consumer electronics can be used directly: managing NPI phases and their entry and exit criteria, yield ramp-up, closing the loop with FA (failure analysis) and 8D (Eight Disciplines), ECN (engineering change notice) and material management, and customer communication. What you mainly need to add: rack integration and testing, liquid cooling, high-speed signals, and the data center environment.

## Check yourself

1. What are L6, L10 and L11? At which level is testing the most expensive?
2. How do you leak-test a liquid-cooled rack on the line?
3. After rack burn-in, one GPU is not detected. What information must you be able to trace?
