// Renderer for a docs guide: the MDX lives in the docs submodule
// (axonwall/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/kvm-lxc-hypervisor.mdx';

export const metadata: Metadata = {
  title: 'KVM/QEMU Virtual Machines, LXC & Hosted Edge Hypervisor | Axonwall Documentation',
  description: 'Technical documentation for the Axonwall Hypervisor (core-virt): Type-1 KVM/QEMU VMs, OVMF Secure Boot + swtpm TPM 2.0, VirtioFS ZFS shares, CPU Pinning/NUMA/Hugepages, ZFS Zero-Copy Clones & Live Migration, Libvirt XML, Per-VM Security Groups, unprivileged LXC containers, PCIe VFIO/SR-IOV passthrough, and Hosted Edge UKI.',
  alternates: { canonical: canonicalDocsUrl('/kvm-lxc-hypervisor') },
};

export default function KvmLxcHypervisorGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
