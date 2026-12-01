// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><li class="part-title">博客/Blogs</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="INTOR_BLOGS.html">主页</a></span></li><li class="chapter-item expanded "><li class="part-title">二零二六 年</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="blogs/2026-03-14-stp-format.html">STP 文件格式解析</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="blogs/2026-01-28-bpf-learn.html">BPF 学习与实践</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="blogs/2026-07-21-compdb.html">生成 compile_commands.json</a></span></li><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><li class="part-title">笔记本/Notes</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="INTRO_NOTES.html">笔记本说明</a></span></li><li class="chapter-item expanded "><li class="part-title">语言相关</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/llvm/llvm.html">LLVM</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/llvm/clang.html">Clang</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/lang/cpp/cpp.html">C++</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/lang/cpp/cpp_17.html">C++ 17</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/lang/cpp/cpp_idioms.html">C++ idioms</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/lang/cpp/effective_modern_c++.html">Effective modern C++</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/lang/rust/rust.html">Rust</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/lang/py/py.html">Python</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/lang/py/numpy.html">Numpy</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/lang/asm/asm.html">Asm</a></span></li><li class="chapter-item expanded "><li class="part-title">计算机相关</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/lang/compilers/compiler_priciples.html">编译原理</a></span></li><li class="chapter-item expanded "><li class="part-title">算法</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/algorithms/algorithms.html">Algorithms</a></span></li><li class="chapter-item expanded "><li class="part-title">数学</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/math/en.html">无聊就学数学</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/math/linearalgebras.html">线性代数</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/math/calculus.html">微积分</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/math/statistics.html">统计基础</a></span></li></ol><li class="chapter-item expanded "><li class="part-title">Linux</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/linux/linux.html">Linux</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/linux/kernel.html">Kernel</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/linux/tlpi.html">Syscall</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/linux/archlinux.html">Archlinux</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/linux/io_uring.html">io_uring</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/linux/kernel_sysadmin.html">Sys Admin</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/linux/specs/xdg/xdg_specs.html">XDG</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/linux/bpf.html">BPF</a></span></li></ol><li class="chapter-item expanded "><li class="part-title">工具</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/tools.html">Tools</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/gnome.html">Gnome</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/flatpak.html">Flatpak</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/systemd.html">Systemd</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/xdg_utils.html">Xdg Utilities</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/qemu.html">QEMU</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/qemu/qemu_kernel_debug.html">Kernel Qemu</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/qemu/qemu_os_dev.html">OS dev Qemu</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/inkscape/inkscape.html">Inkscape</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/blender/blender.html">Blender</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/android/android.html">Android</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/wayland/wayland.html">Wayland</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/wayland/wl_tips.html">Wayland Tips</a></span></li></ol><li class="chapter-item expanded "><li class="part-title">网络</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/wireshark/wireshark.html">Wireshark</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/wireshark/tcpdump.html">Tcpdump</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/wireshark/netstat.html">netstat</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/wireshark/ip.html">ip</a></span></li><li class="chapter-item expanded "><li class="part-title">娱乐</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/tools/games/play.html">游戏</a></span></li><li class="chapter-item expanded "><li class="part-title">图形与音视频</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/graphics/graphics.html">Graphics</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/graphics/webgpu/webgpu.html">Webgpu</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/graphics/vulkan/vulkan.html">Vulkan</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/graphics/vulkan/vulkan_overview.html">Vulkan Overview</a></span></li></ol></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="notes/graphics/gstreamer.html">Gstreamer</a></span></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            if (link.href === current_page
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);

