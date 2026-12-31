export type ParagraphChunk =
  | string
  | { label: string; href: string; external?: boolean }
  | { bold: string };

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: ParagraphChunk[][];
  bullets?: Array<string | ParagraphChunk[]>;
  closingParagraphs?: ParagraphChunk[][];
  codeBlock?: {
    caption: string;
    code: string;
  };
  codeBlocks?: Array<{
    caption: string;
    code: string;
  }>;
  image?: {
    src: string;
    srcSet?: string;
    sizes?: string;
    zoomSrc?: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface ArticleFaqItem {
  q: string;
  a: string;
}

export interface FullArticleData {
  slug: string;
  lang: "en" | "fa";
  pillar: "seo" | "dev";
  path: string;
  altPath: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  lead: string;
  introParagraphs?: ParagraphChunk[][];
  publishedDate: string;
  updatedDate: string;
  readingTime: string;
  tldrHeading: string;
  tldrPoints: string[];
  sections: ArticleSection[];
  faq: ArticleFaqItem[];
  nextLinks: Array<{ label: string; href: string }>;
}

export function isArticlePublished(article: FullArticleData): boolean {
  const today = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
  return article.publishedDate <= today;
}

export const FULL_ARTICLES: Record<
  | "view-source-vs-rendered-dom-audit"
  | "lan-file-transfer-with-active-vpn"
  | "connect-local-seo-mcp-server"
  | "what-is-flutter-and-when-to-use-it"
  | "what-is-vibe-coding"
  | "what-is-keyword-cannibalization",
  FullArticleData
> = {
  "view-source-vs-rendered-dom-audit": {
    slug: "view-source-vs-rendered-dom-audit",
    lang: "en",
    pillar: "seo",
    path: "/blog/view-source-vs-rendered-dom-audit/",
    altPath: "/fa/blog/",
    metaTitle: "View Source vs Rendered DOM in Technical SEO Audits",
    metaDescription:
      "How inspecting raw HTML against Playwright-rendered DOM exposes missing canonicals, delayed hydration links, and silent indexability traps.",
    breadcrumbLabel: "View Source vs DOM",
    eyebrow: "Technical SEO · Rendering & Auditing",
    h1: "What View Source and Rendered DOM Reveal in Technical SEO Audits",
    lead: "Inspecting live Elements inside Chrome DevTools shows JavaScript-mutated DOM after scripts run, which hides missing markup from the raw server response. Comparing View Source against headless Playwright snapshots inside a technical SEO audit exposes broken canonicals, hidden anchors, and clipped metadata before crawlers drop pages.",
    publishedDate: "2026-12-12",
    updatedDate: "2026-12-12",
    readingTime: "6 min read",
    tldrHeading: "Direct Summary",
    tldrPoints: [
      "View Source reflects exact HTTP response bytes returned at status 200 before any JavaScript runs.",
      "Rendered DOM shows the final Chromium tree after hydration scripts, router effects, and API calls complete.",
      "Delayed canonical tags, click-only cards missing <a href> attributes, and mismatched alternates break crawling quietly.",
      "SerpTect compares both layers in Python and catches title overflows before publishing.",
    ],
    sections: [
      {
        id: "first-response",
        heading: "What Crawlers Actually Receive on the First HTTP Request",
        paragraphs: [
          [
            "Raw HTTP clients fetch plain markup straight from your origin or CDN edge at byte zero. Check any URL with curl or standard browser View Source (Ctrl+U) first. Inspect raw HTML.",
          ],
          [
            "For example, suppose an e-commerce template requests category links through an async JavaScript call that resolves after 400 ms on fast fiber connections yet times out on congested mobile networks. Your laptop renders every anchor cleanly inside DevTools Elements because desktop Chromium finishes that second call.",
          ],
          [
            "Wait budgets tighten during real indexing runs. A plain HTTP crawler parses only the raw HTML returned in the initial status 200 response body, and even render-capable bots queue JavaScript execution separately—leaving delayed pagination links undiscovered at byte zero with 0 outlinks.",
          ],
        ],
        codeBlock: {
          caption: "Baseline HTTP check before opening Chrome Elements",
          code: "curl -sL https://erfanhita.com/seo/ | grep -E '(<title>|canonical|hreflang|<h1)'",
        },
        table: {
          caption: "Comparing initial HTTP View Source against Playwright rendered DOM",
          headers: ["Audit Layer", "HTTP View Source (curl / Scrapy)", "Rendered DOM (DevTools / Playwright)", "Silent Failure Risk"],
          rows: [
            ["Meta & Canonical", "Must ship inside initial <head> bytes", "May update later through effect hooks", "Homepage canonical collapses child routes"],
            ["hreflang Alternates", "Parsed directly from origin markup", "Missed if injected client-side", "Broken bilingual URL mapping"],
            ["Internal Anchors", "Needs real <a href> attributes", "Often wired only via click listeners", "Orphan destinations with 0 inbound links"],
            ["JSON-LD Schema", "Extracted immediately at HTTP 200", "Delayed behind client hydration bundles", "Missing Product, Service, or FAQPage schema"],
            ["Pixel & Copy Audit", "Checks character counts in source HTML", "Measures 580 px title and 920 px limits", "Clipped snippets or layout overlap on mobile"],
          ],
        },
      },
      {
        id: "high-risk-failures",
        heading: "High-Risk Failures: Canonicals, Hreflang, and Delayed Internal Anchors",
        paragraphs: [
          [
            "Three recurring template bugs show up whenever engineering teams inspect React, Vue, or mixed hydration builds using Playwright alongside plain HTTP crawlers. Audit these three upfront.",
          ],
          [
            "First, check client-side canonical overrides. Say you deploy one fallback HTML shell containing <link rel=\"canonical\" href=\"/\"> while client routing swaps href after mount. Bots scoring initial server HTML read every deep product page as a duplicate of your homepage with 0 errors logged on HTTP 200.",
          ],
          [
            "Second, audit standalone pages inside bilingual templates. When you publish an English guide without a matching translation, adding an alternate hreflang pointing at unrelated /fa/ pages confuses crawlers. In our ",
            { label: "Technical SEO Audit Methodology", href: "/seo/technical-audit/" },
            ", single-language posts emit self-referencing canonicals with 0 mismatched alternate tags. Clean rules prevent index waste.",
          ],
          [
            "Third, inspect interactive cards and buttons lacking native <a href> targets. Take a split showcase routed purely through JavaScript click handlers: human visitors glide between screens easily, while automated extractors log 0 internal links until semantic anchor elements wrap every destination.",
          ],
        ],
      },
      {
        id: "serptect-diffing",
        heading: "How SerpTect Automates Dual-Layer Crawl Diffs",
        paragraphs: [
          [
            "Spot-checking View Source by hand across dozens of routes fails as templates evolve between releases. Automate that diff cleanly. You want reproducible checks on every deploy instead of manual guesswork.",
          ],
          [
            "Inside the ",
            { label: "SerpTect Crawling & Architecture Engine", href: "/projects/serptect/" },
            " spanning Python crawling modules, Scrapy fetches raw status codes, 301 and 302 redirect hops, self-canonical tags, and raw word counts. Alongside Scrapy, a Playwright worker renders pages in headless Chromium to check visual overflow, visible copy, and computed heading widths.",
          ],
          [
            "Before deploying erfanhita.com, that exact check audited all 34 paired routes defined in our ",
            { label: "website architecture and keyword mapping", href: "/seo/website-architecture/" },
            ". Run reports caught 585 px Persian titles exceeding the 580 px ceiling and detected an llms.txt parser rejection caused by a two-line blockquote header. Recorded metrics from that audit appear directly inside our ",
            { label: "engineering case studies", href: "/case-studies/" },
            ".",
          ],
        ],
        bullets: [
          "Fetch raw status 200 HTML via curl or Scrapy without client scripts running.",
          "Render the identical URL in headless Chromium via Playwright after networkidle completes.",
          "Compare canonical URLs, <h1> headings, JSON-LD types, and internal <a href> counts automatically.",
          "Check computed title width limits (580 px) and parse llms.txt syntax cleanly before launch.",
        ],
      },
      {
        id: "astro-static-baseline",
        heading: "Why Static-First Astro Builds Avoid Hydration SEO Debt",
        paragraphs: [
          [
            "Sending 250 KiB of runtime JavaScript to paint plain headings and editorial paragraphs creates avoidable fragility. Ship plain HTML first.",
          ],
          [
            "Astro compiles all 36 routes on this portfolio in 976 ms, inlines core CSS directly, and keeps cold mobile transfers at 459 KiB across 18 requests. Navigation anchors, Schema.org entities, and FAQ sections live directly inside static server markup.",
          ],
          [
            "That means View Source and DevTools match identically at millisecond zero. Interactive GSAP motion enhances transitions without hiding content, canonical links, or structured metadata behind hydration timers.",
          ],
        ],
      },
    ],
    faq: [
      {
        q: "Does Chrome DevTools Inspect show the same HTML that Googlebot sees first?",
        a: "Chrome DevTools Elements shows the live DOM after JavaScript execution, whereas View Source and HTTP crawlers first read raw markup sent by the server before scripts run.",
      },
      {
        q: "How do I check if a page hides internal links inside JavaScript click handlers?",
        a: "Disable JavaScript or run curl on the URL and inspect raw <a href> tags. Any card relying only on click handlers without semantic anchor URLs fails initial link discovery.",
      },
      {
        q: "When do you need Playwright alongside raw View Source checks?",
        a: "Playwright catches client-injected overlays, responsive layout overflow across 375 px mobile and 1440 px desktop screens, and rendered pixel widths exceeding 580 px.",
      },
      {
        q: "What makes a raw vs rendered HTML checker useful during Astro or Next.js migrations?",
        a: "Comparing server HTML against Playwright output before launch exposes missing H1s, dropped canonical tags, or client-only navigation links while fixes are still cheap.",
      },
      {
        q: "Can a page have valid JSON-LD in DOM Inspect and still miss structured data in crawlers?",
        a: "Injecting JSON-LD solely through client-side JavaScript delays or skips parsing during wave-one crawling; placing scripts directly in static server HTML keeps entities immediately visible.",
      },
    ],
    nextLinks: [
      { label: "Technical SEO Pillar →", href: "/seo/" },
      { label: "Request an Architecture Audit →", href: "/contact/" },
    ],
  },

  "lan-file-transfer-with-active-vpn": {
    slug: "lan-file-transfer-with-active-vpn",
    lang: "en",
    pillar: "dev",
    path: "/blog/lan-file-transfer-with-active-vpn/",
    altPath: "/fa/blog/",
    metaTitle: "Why VPNs Break LAN File Transfers and How to Fix It",
    metaDescription:
      "Why VPN routing, fake-IP adapters, and Android 17 ACCESS_LOCAL_NETWORK break Wi-Fi transfers, and how direct LAN socket binding fixes them.",
    breadcrumbLabel: "LAN Transfers & Active VPNs",
    eyebrow: "Kotlin Multiplatform · Networking & Android 17",
    h1: "Why VPNs Break Local File Transfers and How to Keep Them Working",
    lead: "Turn on a VPN on your phone or laptop, and local Wi-Fi file sharing can suddenly go quiet. Both devices share the same router, yet peer discovery finds 0 devices and uploads time out.",
    introParagraphs: [
      [
        "The router and transfer protocol are often working fine. An active VPN changes how the operating system picks network interfaces, routes UDP multicast discovery packets, and opens TCP connections. While building Send Nearby, a ",
        { label: "LocalSend Protocol", href: "https://github.com/localsend/protocol", external: true },
        "-compatible transfer engine inside ",
        { label: "ARZHIVA", href: "/projects/arzhiva/" },
        ", I tracked these failures down to four independent causes and solved them with physical-interface binding, bounded subnet discovery, and explicit OS permission checks.",
      ],
    ],
    publishedDate: "2026-12-22",
    updatedDate: "2026-12-31",
    readingTime: "7 min read",
    tldrHeading: "Direct Summary",
    tldrPoints: [
      "Depending on each VPN client's routing and DNS rules, active tunnels (tun0, wg0) can capture UDP multicast (224.0.0.167:53317) or expose benchmark fake-IP addresses (198.18.0.0/15).",
      "Binding discovery sockets and local HTTP transfers directly to TRANSPORT_WIFI or TRANSPORT_ETHERNET keeps LAN traffic on Wi-Fi while internet traffic stays in the VPN tunnel.",
      "When Android 17 runs an app targeting SDK 37, denied ACCESS_LOCAL_NETWORK permission can block local sockets with EPERM or timeouts even when no VPN runs.",
      "RFC1918 private addresses are broader than a single Wi-Fi subnet, which means corporate VPNs using 10.x.x.x need stricter subnet-aware routing rules.",
    ],
    sections: [
      {
        id: "network-stack",
        heading: "What Actually Changes on the Network Stack",
        paragraphs: [
          [
            "Most local-first transfer apps follow a two-step pattern: announce peers over UDP multicast (224.0.0.167:53317), then transfer files over direct HTTP or HTTPS on port 53317.",
          ],
          [
            "Depending on your VPN client's routing rules and DNS mode (v2ray, Hiddify, Clash, xray, or WireGuard) and your app's Android target SDK, one or more of four independent causes can break discovery (not in a fixed sequential order).",
          ],
        ],
        codeBlock: {
          caption: "Conceptual path split: internet traffic stays in VPN while LAN sockets bind to Wi-Fi",
          code: "Normal internet traffic          Local Wi-Fi transfer (Send Nearby)\n-----------------------          ----------------------------------\n[App] -> [VPN Tunnel (tun0)]     [App] -> [Network.bindSocket / SocketFactory]\n      -> [Encrypted Route]             -> [Physical Wi-Fi (wlan0)]\n      -> [Public Internet]             -> [Router] -> [Peer 192.168.1.x:53317]",
        },
        table: {
          caption: "Four independent causes that break peer discovery on local Wi-Fi",
          headers: ["Cause", "What Happens Under Active Routing or Policy Rules", "Visible Symptom"],
          rows: [
            ["Tunnel Capture (tun0 / wg0)", "Default route forwards UDP multicast into the virtual tunnel", "0 nearby devices appear"],
            ["Fake-IP Ranges (198.18.0.0/15)", "Benchmark ranges defined in RFC 2544 (cataloged in RFC 6890) pollute interface lists in fake-IP proxy modes", "App announces an unreachable IP"],
            ["Multicast Drop / AP Isolation", "Router or VPN drops multicast while direct TCP port 53317 still responds", "Manual IP works, scan stays empty"],
            ["OS Lockdown or Missing Permission", "Android 17 denies ACCESS_LOCAL_NETWORK (targetSdk >= 37), or VPN blocks bypassing the tunnel", "SecurityException or EPERM"],
          ],
        },
        closingParagraphs: [
          [
            "Suppose your phone connects over a VPN while your desktop connects over Wi-Fi on the same router. Turning the VPN off makes peer discovery work immediately. That single test narrows the bug from your router to interface selection, socket routing, and OS policy.",
          ],
        ],
      },
      {
        id: "filter-interfaces",
        heading: "Step 1: Filter Virtual Tunnels and Fake-IP Ranges",
        paragraphs: [
          [
            "Never trust the first interface returned by NetworkInterface.getNetworkInterfaces(). Inside Kotlin Multiplatform (shared/), ARZHIVA defines a platform contract (LocalLanNetworkBinding) that returns real local interfaces along with each interface's IPv4 address, prefixLength (subnet mask length), and gatewayAddress.",
          ],
          [
            "Desktop JVM code (JvmLocalLanNetworkBinding) excludes virtual tunnel names (tun0, wg0, v2ray, clash, xray, nekobox, hiddify, tailscale), skips link-local 169.254.0.0/16 addresses when listing own LAN interfaces, and drops benchmark fake-IP addresses in 198.18.0.0/15 (defined in RFC 2544 and cataloged in ",
            { label: "RFC 6890", href: "https://datatracker.ietf.org/doc/html/rfc6890", external: true },
            ", used by some proxy clients such as sing-box or Clash fake-IP modes).",
          ],
          [
            "Android code (AndroidLocalLanNetworkBinding) queries ",
            { label: "ConnectivityManager", href: "https://developer.android.com/reference/android/net/ConnectivityManager", external: true },
            " for networks with TRANSPORT_WIFI or TRANSPORT_ETHERNET while explicitly excluding TRANSPORT_VPN and TRANSPORT_CELLULAR. Note two real-world caveats in the snippet below: cm.allNetworks is deprecated since Android 12 (API 31), so new code should track updates via registerNetworkCallback() (ARZHIVA v2.0.0 still reads allNetworks defensively), and TRANSPORT_WIFI_AWARE is a separate peer-to-peer transport that should not be assumed to support normal LAN broadcast, multicast, or subnet scans (ARZHIVA v2.0.0 currently gives it fallback score 2).",
          ],
        ],
        codeBlock: {
          caption: "AndroidLocalLanNetworkBinding.kt — ARZHIVA v2.0.0 transport scoring (prefer registerNetworkCallback on API 31+)",
          code: "private fun allLanCandidateNetworks(cm: ConnectivityManager): List<Network> =\n    runCatching {\n        val scored = mutableListOf<Pair<Int, Network>>()\n        cm.allNetworks.forEach { network ->\n            val caps = cm.getNetworkCapabilities(network) ?: return@forEach\n            if (caps.hasTransport(NetworkCapabilities.TRANSPORT_VPN)) return@forEach\n            if (caps.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)) return@forEach\n            val score = when {\n                caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI) -> 0\n                caps.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET) -> 1\n                caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI_AWARE) -> 2\n                else -> return@forEach\n            }\n            scored.add(score to network)\n        }\n        scored.sortedBy { it.first }.map { it.second }\n    }.getOrDefault(emptyList())",
        },
        closingParagraphs: [
          [
            "Transport checks alone do not filter fake-IP addresses; ARZHIVA inspects LinkProperties.linkAddresses and passes validated numeric IPv4 strings through isPrivateOrLinkLocalLanIp (checking isSiteLocalAddress || isLinkLocalAddress, while excluding 169.254.0.0/16 when listing own LAN interfaces). Avoid calling InetAddress.getByName() on untrusted hostnames because it triggers DNS lookups.",
          ],
          [
            "One Android detail also saves subtle bugs on older devices: ",
            { label: "WifiManager.MulticastLock", href: "https://developer.android.com/reference/android/net/wifi/WifiManager.MulticastLock", external: true },
            ". Prior to Android 13 T Extensions 7 (including Android 13 devices without T Extensions 7), apps still had to hold a multicast lock even in the foreground to receive multicast packets reliably. From T Extensions 7 onward, the OS manages foreground multicast reception automatically, while background discovery still needs careful radio and battery handling.",
          ],
        ],
      },
      {
        id: "bind-udp",
        heading: "Step 2: Bind UDP Discovery Sockets to the Physical Network",
        paragraphs: [
          [
            "Filtering interfaces helps only when outgoing packets actually use that physical network. Calling ",
            { label: "Network.bindSocket()", href: "https://developer.android.com/reference/android/net/Network", external: true },
            " on Android pins the UDP discovery socket directly to the Wi-Fi handle even while a VPN owns the default route.",
          ],
        ],
        codeBlock: {
          caption: "AndroidLocalLanNetworkBinding.kt — pinning UDP discovery onto physical Wi-Fi",
          code: "// Inside AndroidLocalLanNetworkBinding : JvmLocalLanNetworkBinding()\noverride fun bindUdpSocket(socket: DatagramSocket): Boolean {\n    if (!isVpnActive()) return false\n    val network = findPreferredLanNetwork() ?: return false\n    return runCatching {\n        network.bindSocket(socket)\n        true\n    }.getOrDefault(false)\n}",
        },
      },
      {
        id: "bind-tcp",
        heading: "Delegate OkHttp File Transfers Dynamically (and Watch RFC1918)",
        paragraphs: [
          [
            "For OkHttp file transfers (/info, /register, /prepare-upload, /upload, /cancel), ARZHIVA wraps requests in a dynamic DelegatingLanSocketFactory resolved at socket creation time so switching Wi-Fi networks never leaves stale sockets cached.",
          ],
        ],
        codeBlock: {
          caption: "LocalSendClient.kt — delegating TCP sockets per active physical LAN network",
          code: "private class DelegatingLanSocketFactory(\n    private val lanBinding: LocalLanNetworkBinding\n) : SocketFactory() {\n    private fun delegate(): SocketFactory =\n        lanBinding.directLanSocketFactory() ?: getDefault()\n\n    override fun createSocket(): Socket = delegate().createSocket()\n    override fun createSocket(host: String?, port: Int): Socket =\n        delegate().createSocket(host, port)\n    // Remaining createSocket overloads delegate identically\n}",
        },
        closingParagraphs: [
          [
            { bold: "An important caveat: RFC1918 vs. your actual subnet. " },
            { label: "RFC 1918", href: "https://datatracker.ietf.org/doc/html/rfc1918", external: true },
            " defines three private ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16). ARZHIVA's current guard (isPrivateOrLinkLocalLanIp) checks site-local and link-local IPv4 addresses, which naturally excludes ",
            { label: "RFC 6598", href: "https://datatracker.ietf.org/doc/html/rfc6598", external: true },
            " Shared Address Space (100.64.0.0/10, used by Tailscale and carrier-grade NAT), RFC 2544 benchmark fake-IP addresses (198.18.0.0/15), and loopback (127.0.0.1). If your users also reach corporate 10.x.x.x networks through a VPN, comparing the destination IP against the selected interface's real subnet (address + prefixLength) and route table is the stricter check.",
          ],
          [
            "Socket binding by itself does not replace encryption or guarantee zero external exposure. Once the destination belongs to the local Wi-Fi subnet, binding keeps transfer traffic on the local network path instead of routing it through the VPN. HTTPS/TLS and explicit peer confirmation still matter for protecting file contents.",
          ],
        ],
      },
      {
        id: "subnet-fallback",
        heading: "Step 3: Layer Bounded Subnet Fallback When Multicast Drops",
        paragraphs: [
          [
            "Some routers and VPN rules drop multicast (224.0.0.167:53317) while still permitting unicast TCP on port 53317. LocalSend's protocol specification covers legacy HTTP fallback requests for exactly this scenario. In ARZHIVA's implementation, three discovery paths run together.",
          ],
        ],
        bullets: [
          [{ bold: "Per-interface multicast (224.0.0.167:53317): " }, "Pinned via IP_MULTICAST_IF onto non-tunnel interfaces."],
          [{ bold: "Directed subnet broadcast: " }, "Calculated from each interface's IP and prefix (for example, 192.168.1.255:53317) with broadcast = true."],
          [{ bold: "Bounded IPv4 unicast fallback probe: " }, "candidateSubnetHosts collects ARP neighbors, default gateways, and each active IPv4 LAN interface subnet (each clamped to /24–/30, yielding up to 253 peer hosts per /24 — 254 usable minus self) under a shared global cap of maxHosts = 512 across multiple interfaces (such as Wi-Fi plus Ethernet or hotspot). It probes each candidate with GET /api/localsend/v2/info (1,200 ms connect timeout, 1,600 ms socket timeout, 2,500 ms request timeout, HTTP-to-HTTPS fallback) bounded by Semaphore(10) (OkHttp maxRequests = 12, maxRequestsPerHost = 2), then sends a reciprocal POST /api/localsend/v2/register reply to discovered peers."],
        ],
        closingParagraphs: [
          [
            "Note that /24 probing is ARZHIVA's bounded fallback choice, not a universal Wi-Fi rule. Larger networks (10.0.0.0/16) cannot be scanned blindly without hurting latency and battery life.",
          ],
        ],
      },
      {
        id: "android-17-permission",
        heading: "Step 4: Separate Android 17 Permissions From VPN Lockdown",
        paragraphs: [
          [
            "Apps targeting Android 17 (targetSdk = 37) hit a new local-network rule documented under ",
            { label: "Android Local Network Permission", href: "https://developer.android.com/privacy-and-security/local-network-permission", external: true },
            ". Access to LAN addresses is blocked by default until the app declares and requests android.permission.ACCESS_LOCAL_NETWORK at runtime.",
          ],
          [
            "ARZHIVA sets targetSdk = 37 in android/build.gradle.kts, declares the permission in AndroidManifest.xml, and maps it on Build.VERSION.SDK_INT >= 37. In reusable helpers where targetSdk might be lower than 37, check both Build.VERSION.SDK_INT >= 37 and context.applicationInfo.targetSdkVersion >= 37, since apps targeting SDK 36 or lower keep implicit local access. Because a denied runtime permission can trigger EPERM or TCP timeouts with no VPN installed, blaming every SecurityException on VPN lockdown misleads users.",
          ],
        ],
        codeBlock: {
          caption: "Recommended Android 17 runtime permission check (ARZHIVA v2.0.0 uses a Context-free property since targetSdk = 37)",
          code: "// Inside a helper receiving context: Context\nfun localNetworkPermission(context: Context): String? =\n    if (Build.VERSION.SDK_INT >= 37 &&\n        context.applicationInfo.targetSdkVersion >= 37\n    ) {\n        \"android.permission.ACCESS_LOCAL_NETWORK\"\n    } else {\n        null\n    }",
        },
        table: {
          caption: "Three-state diagnostic UX separating Android 17 permission from VPN lockdown",
          headers: ["Detected Condition", "Recommended User Message", "User Action Needed"],
          rows: [
            ["Physical LAN socket bound cleanly alongside VPN", "VPN active · Direct Wi-Fi available", "None, transfer directly"],
            ["ACCESS_LOCAL_NETWORK denied (Android 17+, targetSdk >= 37)", "Local network permission required", "Grant Nearby / Local Network permission"],
            ["Direct socket bind blocked by VPN or OS policy (SecurityException / EPERM)", "VPN blocking direct LAN access", "Enable Allow LAN / split-tunnel in VPN"],
          ],
        },
      },
      {
        id: "verified-status",
        heading: "What Is Verified in Code Today",
        paragraphs: [
          [
            "Instead of citing unlogged manual tests, the matrix below lists strictly what is verified inside the ARZHIVA repository and Gradle test suite today. You can inspect the full cross-platform architecture (across Android, Windows, Linux, and experimental macOS) inside our ",
            { label: "Kotlin Multiplatform and Flutter engineering overview", href: "/developer/flutter-cross-platform/" },
            " and ",
            { label: "software architecture notes", href: "/developer/architecture-backend-ai/" },
            ".",
          ],
        ],
        table: {
          caption: "FIRST_PARTY_MEASURED status verified in ARZHIVA v2.0.0 source and unit tests",
          headers: ["Component", "Verified Status", "Scope / Caveat"],
          rows: [
            ["VPN tunnel & fake-IP filtering", "Unit-tested in LocalSendProtocolTest inside Gradle CI", "Filters tun0, wg0, 198.18.0.0/15 (RFC 2544/6890), 100.64.0.0/10 (RFC 6598); skips 169.254.0.0/16 for own interfaces"],
            ["Android 17 ACCESS_LOCAL_NETWORK", "Declared in AndroidManifest.xml; targetSdk = 37 in android/build.gradle.kts; SDK >= 37 mapping", "Reusable helpers should check targetSdkVersion >= 37 too"],
            ["Non-bypassable VPN detection", "Defensively reflects @SystemApi VpnTransportInfo.isBypassable inside runCatching + SecurityException / EPERM fallback", "Public SDK apps should rely primarily on real socket errors"],
            ["Private-IP vs. subnet routing", "Uses isPrivateOrLinkLocalLanIp today with prefixLength tracked per interface", "Corporate 10.x.x.x VPNs need stricter subnet matching"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "Can missing Android 17 permissions look like a VPN error?",
        a: "When Android 17 runs an app targeting SDK 37, a denied ACCESS_LOCAL_NETWORK permission blocks local UDP and TCP access by default, producing EPERM or timeouts even when no VPN runs.",
      },
      {
        q: "Should every app treat all RFC1918 addresses as local Wi-Fi?",
        a: "Corporate VPNs also allocate 10.0.0.0/8 and 172.16.0.0/12; checking whether a destination belongs to the physical interface's own subnet avoids breaking office routes.",
      },
      {
        q: "Why keep HTTPS enabled on direct Wi-Fi transfers?",
        a: "Bypassing the VPN only changes which network path packets take. TLS encryption and peer approval protect file contents on shared or public Wi-Fi routers.",
      },
      {
        q: "What happens when a VPN enables strict always-on lockdown mode?",
        a: "The VPN prevents apps from bypassing the tunnel, so direct physical socket binding can fail with SecurityException or EPERM. VpnTransportInfo.isBypassable is a restricted @SystemApi (not part of the public SDK), so standard Android apps should rely primarily on socket bind/connect failures after confirming ACCESS_LOCAL_NETWORK is granted, then prompt the user to enable Allow LAN or use an alternative transfer path.",
      },
      {
        q: "Why filter 198.18.0.0/15 and 100.64.0.0/10 when discovering local peers?",
        a: "Proxy clients in fake-IP mode expose RFC 2544 benchmark addresses (198.18.0.0/15, cataloged in RFC 6890), while Tailscale and carrier-grade NAT use RFC 6598 Shared Address Space (100.64.0.0/10); filtering them prevents peer discovery from advertising unreachable virtual addresses.",
      },
    ],
    nextLinks: [
      { label: "Explore ARZHIVA v2.0.0 →", href: "/projects/arzhiva/" },
      { label: "Software Architecture Pillar →", href: "/developer/" },
    ],
  },

  "connect-local-seo-mcp-server": {
    slug: "connect-local-seo-mcp-server",
    lang: "en",
    pillar: "seo",
    path: "/blog/connect-local-seo-mcp-server/",
    altPath: "/fa/blog/",
    metaTitle: "Connect a Local SEO MCP Server Safely (Python Guide)",
    metaDescription:
      "Connect a local Python SEO MCP server to Claude Code, Cursor, or Antigravity with per-site SQLite, SKILL.md rules, and honest provenance.",
    breadcrumbLabel: "Local Technical SEO MCP",
    eyebrow: "Technical SEO · MCP & AI Agents",
    h1: "How to Connect a Local Technical SEO MCP Server to Your AI Coding Agent",
    lead: "Giving an AI coding agent access to your technical SEO audits sounds useful until it starts inventing search volumes, confusing data from two different sites, or sending client exports to services you never intended to use.",
    introParagraphs: [
      [
        "A local-first ",
        { label: "Model Context Protocol (MCP)", href: "https://modelcontextprotocol.io/", external: true },
        " server gives you more control over where audit data stays, which tools your agent can call, and how results get labeled. It cuts unnecessary uploads to third-party SEO dashboards. Still, one boundary matters upfront: ",
        { bold: "local execution does not equal fully private AI processing." },
        " When an agent uses a cloud LLM, tool responses returned into the chat follow that AI provider's data policy, and live crawls still send HTTP requests to target websites.",
      ],
      [
        "While developing ",
        { label: "SerpTect", href: "/projects/serptect/" },
        " (v1.2.0, Apache 2.0), I built a Python SEO MCP server (94 registered tools as of December 22, 2026) that runs over stdio with per-site SQLite workspaces, read-only SKILL.md checklists, and explicit provenance labels. Below is how the architecture works and how to connect this SEO MCP server cleanly to Claude Code, Cursor, Claude Desktop, or Google Antigravity.",
      ],
    ],
    publishedDate: "2026-12-28",
    updatedDate: "2026-12-28",
    readingTime: "7 min read",
    tldrHeading: "Direct Summary",
    tldrPoints: [
      "Run SerpTect locally over MCP stdio, storing each website inside its own SQLite file (tenants/<slug>/data/tenant_seo.db).",
      "Generate exact client setup commands or JSON using serptect mcp-config.",
      "Load both project-level (skills/<slug>/SKILL.md) and external read-only (SERPTECT_GLOBAL_SKILLS_DIR) checklists to steer agent decisions.",
      "Tag findings with five distinct provenance labels so measured outputs, live observations, imports, tool estimates, and model hypotheses never blur together.",
      "Verify security boundaries honestly: URL guards, redirect checks, and confirm=True delete gates help reduce risk, though they do not replace AI-provider privacy controls or full DNS-pinning defenses.",
    ],
    sections: [
      {
        id: "mcp-architecture",
        heading: "How the Local MCP Architecture Works",
        paragraphs: [
          [
            "Before running setup commands, look at what actually runs on your machine and where data crosses the network. Keeping state in local SQLite files and speaking stdio means you never expose an open HTTP audit server on port 8000 just to let a coding agent inspect a site. Meanwhile, only the specific payload you return from a tool enters your AI provider's context window.",
          ],
        ],
        codeBlock: {
          caption: "Local vs. outbound data boundaries in a stdio SEO MCP server",
          code: "=== STAYS LOCAL ON DISK ===\n[Local SerpTect MCP Server (Python 3.11+, v1.2.0, 94 tools)]\n   |---> SQLite DBs  (tenants/<slug>/data/tenant_seo.db)\n   |---> Skills      (skills/<slug>/SKILL.md + SERPTECT_GLOBAL_SKILLS_DIR)\n   |---> Guards      (SSRFGuard + redirect checks + confirm=True software gate)\n          ^\n          |  MCP over stdio (local process, no open port)\n          v\n[AI Coding Agent: Claude Code / Cursor / Antigravity / Claude Desktop]\n          |\n=== LEAVES THE MACHINE ===\n   |---> Tool outputs sent into chat  ---> Cloud LLM provider\n   |---> Controlled outbound HTTP     ---> Target websites\n   |---> Optional API calls           ---> PageSpeed Insights / GSC (when configured)",
        },
      },
      {
        id: "install-base",
        heading: "Step 1: Install the Base Package (Without Browser Binaries)",
        paragraphs: [
          [
            "Prerequisites: Python 3.11+, Git, and an MCP client (Claude Code, Cursor, Claude Desktop, or Google Antigravity). SerpTect separates its base Python package from heavier optional extras (Playwright, Scrapy, WeasyPrint, and ML clustering packages). Installing the base package does not download Chromium; Playwright requires an optional extra. Note that the base package still installs data libraries listed in pyproject.toml (pandas, numpy, networkx, and openpyxl), so install time depends on your system and network speed.",
          ],
        ],
        codeBlock: {
          caption: "Install SerpTect from source inside a virtual environment",
          code: "git clone https://github.com/erfanhita/serptect.git\ncd serptect\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -e .",
        },
        closingParagraphs: [
          [
            "SerpTect installs from source today, not PyPI. Pinning a local clone lets you audit the exact code running on your machine before granting agent access.",
          ],
        ],
      },
      {
        id: "mcp-config",
        heading: "Step 2: Generate Real Client Config (serptect mcp-config)",
        paragraphs: [
          [
            "Hand-editing JSON paths often breaks Python virtual environment lookup inside MCP clients. Run serptect mcp-config to print the exact command or JSON using your active interpreter and workspace directory. Below is sanitized output from running python -m core.cli mcp-config --client cursor --skills-dir /path/to/my-skills.",
          ],
        ],
        codeBlocks: [
          {
            caption: "Real sanitized JSON output for Cursor (use --client antigravity or claude-desktop identically)",
            code: "{\n  \"mcpServers\": {\n    \"serptect\": {\n      \"command\": \"/path/to/venv/bin/python\",\n      \"args\": [\"-m\", \"core.cli\", \"mcp\"],\n      \"env\": {\n        \"SERPTECT_HOME\": \"/path/to/serptect\",\n        \"SERPTECT_GLOBAL_SKILLS_DIR\": \"/path/to/my-skills\"\n      }\n    }\n  }\n}",
          },
          {
            caption: "Matching CLI command from --client claude-code",
            code: "claude mcp add serptect \\\n  -e SERPTECT_HOME=\"/path/to/serptect\" \\\n  -e SERPTECT_GLOBAL_SKILLS_DIR=\"/path/to/my-skills\" \\\n  -- \"/path/to/venv/bin/python\" -m core.cli mcp",
          },
        ],
      },
      {
        id: "skills-discovery",
        heading: "Step 3: Load Project Rules vs. External Read-Only Skills",
        paragraphs: [
          [
            "Generic SEO prompts forget your guardrails between sessions. Say you enforce a 580 px title width limit or forbid changing live indexed URLs without human sign-off. Pairing an MCP server with a Claude Code SEO skill or reusable SKILL.md checklist keeps those rules consistent across chats. SerpTect discovers SKILL.md checklists from two separate places.",
          ],
        ],
        bullets: [
          [{ bold: "Workspace skills (skills/<slug>/SKILL.md): " }, "Rules specific to one repository or team SOP."],
          [{ bold: "External read-only skills (SERPTECT_GLOBAL_SKILLS_DIR): " }, "Your personal reusable skill pack kept outside Git."],
        ],
        codeBlock: {
          caption: "Verify which skills your MCP server exposes",
          code: "serptect skills list",
        },
        closingParagraphs: [
          [
            "One nuance matters here: ",
            { bold: "read-only skill files do not make the entire agent read-only." },
            " If your coding client also has shell write access or file-editing tools enabled, the agent can still modify local files unless you restrict client permissions separately.",
          ],
        ],
      },
      {
        id: "five-workflows",
        heading: "Step 4: Start With Five Essential MCP Workflows",
        paragraphs: [
          [
            "Avoid asking an agent to audit everything in one vague prompt. Start with five focused workflows (each maps to specific MCP tools). For example, suppose you run audit_single_url_geo on a staging product page before deployment and catch a missing canonical tag alongside a broken /llms.txt header.",
          ],
        ],
        table: {
          caption: "Five starter MCP workflows separating read checks, writes, and destructive actions",
          headers: ["Workflow", "MCP Tool(s)", "Output or Purpose", "Risk / Guard"],
          rows: [
            ["Orient the agent", "get_ai_quickstart_guide", "Lists recipes, rules, and recommended call order", "Read-only"],
            ["Select or create workspace", "list_tenants, create_tenant", "Keeps each site in its own SQLite database", "Local write (new folder/DB)"],
            ["Inspect single-URL SEO & GEO", "audit_single_url_geo", "HTTP status, JSON-LD, /llms.txt, and 27 AI bots", "Outbound HTTP via SSRFGuard"],
            ["Review speed & GSC exports", "run_page_speed_audit, get_gsc_csv_imports", "TTFB/weight/CLS risks and local GSC CSV/ZIP rows", "Optional external API key"],
            ["Delete obsolete workspace", "delete_project", "Removes tenant DB, registry entry, and files", "Requires confirm=True"],
          ],
        },
        closingParagraphs: [
          [
            "When you want to move from single-URL checks into full multi-page ",
            { label: "Python SEO automation", href: "/seo/automation/" },
            ", pair these workflows with our ",
            { label: "technical SEO audit guide", href: "/seo/technical-audit/" },
            " comparing raw HTML against Playwright rendered DOM.",
          ],
        ],
      },
      {
        id: "data-provenance",
        heading: "Understand Data Provenance (and Its Limits)",
        paragraphs: [
          [
            "AI models frequently mix observed numbers with confident guesses. SerpTect tags tool outputs using five distinct labels so you know what each figure actually represents.",
          ],
        ],
        table: {
          caption: "Five provenance labels and the real boundary of each label",
          headers: ["Label", "Definition", "Limit to Remember"],
          rows: [
            ["FIRST_PARTY_MEASURED", "Measured from sources under your control (crawl output, code, test runs)", "Can still be partial (for example, a capped crawl)"],
            ["FIELD_OBSERVED", "Observed directly from a live check at a specific timestamp (HTTP status, headers)", "Point-in-time snapshot, not permanent truth"],
            ["USER_IMPORTED", "Imported directly from your own exports (GSC CSV/ZIP, keyword sheets)", "Accurate only to the export date and filters"],
            ["THIRD_PARTY_ESTIMATE", "Estimated metrics from external SEO tools", "Not official Google data"],
            ["MODEL_HYPOTHESIS", "Analysis, opportunity idea, or unmeasured proposal generated by a model", "Never report as measured data"],
          ],
        },
      },
      {
        id: "security-scope",
        heading: "Verified Security Scope (and Real Gaps to Know)",
        paragraphs: [
          [
            "Before connecting any local MCP server to your coding agent, inspect the actual guards in code. Here is what core/crawler/security.py (SSRFGuard) and related entrypoints in SerpTect v1.2.0 do as of December 22, 2026.",
          ],
        ],
        bullets: [
          [{ bold: "13 blocked IP networks: " }, "0.0.0.0/8, 10.0.0.0/8, 127.0.0.0/8, 169.254.0.0/16 (cloud metadata), 172.16.0.0/12, 192.168.0.0/16, 224.0.0.0/4, 240.0.0.0/4, 255.255.255.255/32, ::/128, ::1/128, fc00::/7, and fe80::/10, plus reserved domains and TLDs (localhost, .local, .test, .invalid, example.com, example.org, example.net)."],
          [{ bold: "Redirect re-validation: " }, "core/cli.py re-runs SSRFGuard checks on every HTTP redirect hop."],
          [{ bold: "Local Web UI default: " }, "run_web.py and serptect web default to --host 127.0.0.1, avoiding accidental public binding on Wi-Fi."],
          [{ bold: "Delete confirmation boundary: " }, "confirm=True on delete_project acts as a software gate and does not prove a human approved the deletion. Actual safety depends on your MCP client's permission prompts and agent policy."],
          [{ bold: "External traffic scope: " }, "Local SQLite storage does not disable outbound traffic. Besides target websites and cloud LLM prompts, optional tools such as PageSpeed Insights contact external Google APIs when configured."],
          [{ bold: "DNS and IPv6 limitations: " }, "SSRFGuard caches DNS lookups in memory (_DNS_CACHE) and validates the IP before outbound requests run through urllib by hostname. Without socket-level DNS pinning, _DNS_CACHE alone cannot guarantee immunity from DNS rebinding. The blocklist also omits CGNAT/Tailscale (100.64.0.0/10) and IPv4-mapped IPv6 forms (::ffff:127.0.0.1)."],
        ],
        closingParagraphs: [
          [
            "Inspect the exact code in the ",
            { label: "SerpTect GitHub repository", href: "https://github.com/erfanhita/serptect", external: true },
            " and test against your own threat model before running untrusted URLs.",
          ],
        ],
      },
    ],
    faq: [
      {
        q: "Does running a local MCP server keep all data off external servers?",
        a: "No. Local MCP keeps SQLite databases and exports on disk instead of uploading them to a third-party SEO SaaS platform; outbound HTTP checks still contact target sites, and cloud AI models receive any tool output pasted into chat.",
      },
      {
        q: "Is local-first technical SEO MCP the same as local business SEO?",
        a: "No. Local-first describes where the tool executes (stdio and SQLite on your computer), distinct from local pack rankings for brick-and-mortar businesses.",
      },
      {
        q: "Do I need Google Cloud OAuth to query Search Console exports via MCP?",
        a: "No. Importing exported .csv or .zip reports locally (serptect gsc import) lets the agent inspect stored snapshots via get_gsc_csv_imports with zero OAuth credentials.",
      },
    ],
    nextLinks: [
      { label: "Explore SerpTect v1.2.0 →", href: "/projects/serptect/" },
      { label: "Technical SEO Pillar →", href: "/seo/" },
    ],
  },

  "what-is-flutter-and-when-to-use-it": {
    slug: "what-is-flutter-and-when-to-use-it",
    lang: "fa",
    pillar: "dev",
    path: "/fa/blog/what-is-flutter-and-when-to-use-it/",
    altPath: "/blog/",
    metaTitle: "فلاتر چیست و چه زمانی انتخاب درستی است؟ (تجربه واقعی)",
    metaDescription:
      "فلاتر چیست؟ بررسی معماری BLoC و Hive در ساخت اپلیکیشن‌های آفلاین، مقایسه صادقانه با Kotlin Multiplatform و نکات اجرایی.",
    breadcrumbLabel: "فلاتر چیست",
    eyebrow: "توسعه نرم‌افزار · فلاتر و کراس‌پلتفرم",
    h1: "فلاتر چیست و کجا از کاتلین مالتی‌پلتفرم بهتر است؟",
    lead: "فلاتر (Flutter) یک فریم‌ورک متن‌باز از گوگل است که با زبان دارت (Dart) کار می‌کند و به توسعه‌دهنده اجازه می‌دهد از یک کد مشترک برای ساخت رابط کاربری اندروید، آی‌اواس، وب و دسکتاپ خروجی بگیرد. برای پاسخ دقیق به اینکه فلاتر کجا انتخاب درستی است، معماری آن را مستقیم کنار سه پروژه واقعی خود یعنی رتا، آرژیوا و ببری خان مقایسه می‌کنم.",
    publishedDate: "2026-12-12",
    updatedDate: "2026-12-27",
    readingTime: "۷ دقیقه مطالعه",
    tldrHeading: "پاسخ کوتاه و کاربردی",
    tldrPoints: [
      "فلاتر تمام رابط کاربری را مستقیم با موتور گرافیکی Impeller و Skia رسم می‌کند و ظاهر برنامه در گوشی‌های قدیمی و جدید اندروید یکسان می‌ماند.",
      "در اپلیکیشن دوزبانه و متن‌باز رتا (v2.0.0 با مجوز GNU AGPLv3)، ترکیب فلاتر با الگوی BLoC و دیتابیس محلی Hive CE امکان ثبت فوری و آفلاین یادداشت‌ها را با تقویم شمسی و میلادی روی موبایل و دسکتاپ ممکن کرده است.",
      "وقتی هدف پروژه اشتراک‌گذاری منطق رمزنگاری، فایل سیستم یا دسکتاپ روی ویندوز، لینوکس و مک باشد، کاتلین مالتی‌پلتفرم (Kotlin Multiplatform) مانند ساختار آرژیوا انعطاف بیشتری می‌دهد.",
    ],
    sections: [
      {
        id: "flutter-rendering",
        heading: "هسته رندر فلاتر و تفاوت آن با ویجت‌های نیتیو سیستم‌عامل",
        paragraphs: [
          [
            "فلاتر (Flutter) یک فریم‌ورک متن‌باز از گوگل برای ساخت اپلیکیشن‌های کراس‌پلتفرم با زبان دارت (Dart) است. تفاوت اصلی فلاتر با فریم‌ورک‌های قدیمی در روش نمایش صفحه دیده می‌شود. بسیاری از ابزارهای کراس‌پلتفرم قدیمی، دستورات را از طریق یک پل جاوااسکریپت به ویجت‌های نیتیو سیستم‌عامل (Native Widgets) می‌فرستادند، اما موتور گرافیکی Impeller و Skia در فلاتر تمام دکمه‌ها، فهرست‌ها و متن‌ها را مستقیم روی Canvas اختصاصی ترسیم می‌کند.",
          ],
          [
            "نتیجه این معماری در اپلیکیشن‌های فارسی و دوزبانه کاملاً ملموس است. وقتی کاربر زبان برنامه را میان چیدمان راست‌به‌چپ (RTL) فارسی و چپ‌به‌راست (LTR) انگلیسی تغییر می‌دهد، چیدمان دکمه‌ها و تراز متون میان گوشی‌های مختلف اندروید یکسان می‌ماند و از ظاهر پیش‌فرض سیستم‌عامل آسیب نمی‌بیند.",
          ],
        ],
      },
      {
        id: "flutter-vs-kmp",
        heading: "مقایسه عملی فلاتر با کاتلین مالتی‌پلتفرم بر اساس پروژه واقعی",
        paragraphs: [
          [
            "انتخاب ابزار نباید بر اساس تعصب یا تبلیغات انجام شود. در کدهای واقعی خود برای هر محصول، مسیر متفاوتی بر اساس نیاز سخت‌افزاری و پلتفرم انتخاب کرده‌ام. این انتخاب در ",
            { label: "تجربه واقعی ساخت رتا با فلاتر", href: "/fa/projects/rata/" },
            " با نسخه متن‌باز v2.0.0، در ",
            { label: "پروژه متن‌باز آرژیوا (ARZHIVA)", href: "/fa/projects/arzhiva/" },
            " با کاتلین مالتی‌پلتفرم (Kotlin Multiplatform) و در ",
            { label: "بازی اندرویدی ببری خان", href: "/fa/projects/babri-khan/" },
            " با کاتلین بومی و Jetpack Compose نسخه v1.3.0 آزموده شده است. مقایسه فنی این سه ساختار به این صورت است:",
          ],
        ],
        table: {
          caption: "مقایسه مهندسی فلاتر، کاتلین مالتی‌پلتفرم و اندروید نیتیو در سه محصول واقعی",
          headers: ["معیار فنی", "فلاتر (رتا v2.0.0)", "کاتلین مالتی‌پلتفرم (آرژیوا v2.0.0)", "اندروید نیتیو (ببری خان v1.3.0)"],
          rows: [
            ["زبان و رابط کاربری", "Dart و رندر اختصاصی Flutter", "Kotlin و Compose Multiplatform", "Kotlin و Jetpack Compose"],
            ["هدف انتشار", "اندروید (بازار، مایکت، مستقیم) + ویندوز، لینوکس و مک", "اندروید، ویندوز، لینوکس و مک", "گوشی و تبلت اندروید"],
            ["ذخیره‌سازی داده", "دیتابیس کم‌حجم و سریع Hive CE", "Room DB و رمزنگاری AES-256-GCM", "منبع داده محلی و بسته‌های موضوعی"],
            ["ارتباط با سیستم‌عامل", "Platform Channels", "دسترسی مستقیم به JNI و سرویس محلی WebDAV", "کنترل مستقیم ژیروسکوپ و موتور صوتی AudioTrack"],
            ["مزیت اصلی", "سرعت ساخت رابط کاربری و یکپارچگی RTL", "اشتراک‌گذاری منطق سنگین بین موبایل و دسکتاپ", "تأخیر پایین صدا، کنترل حسگر و حجم نصبی کمتر"],
          ],
        },
      },
      {
        id: "bloc-hive",
        heading: "مدیریت وضعیت با BLoC و نگهداری داده آفلاین در Hive",
        paragraphs: [
          [
            "در صفحه تخصصی ",
            { label: "برنامه‌نویسی فلاتر و کراس‌پلتفرم", href: "/fa/developer/flutter-cross-platform/" },
            " توضیح داده‌ام که مشکل بیشتر پروژه‌های موبایلی پس از بزرگ شدن کد، درهم‌تنیدگی رابط کاربری و منطق ذخیره داده است. برای جلوگیری از این مشکل در رتا، از الگوی مدیریت وضعیت BLoC (Business Logic Component) همراه با دیتابیس محلی Hive (Key-Value) استفاده کردم.",
          ],
          [
            "الگوی BLoC رویدادهای کاربر مانند ویرایش متن در ویرایشگر Quill، تغییر وضعیت یادداشت به انجام‌شده یا شروع تایمر پومودورو (Pomodoro) را در جریان‌های جداگانه پردازش می‌کند و فقط وضعیت نهایی را به لایه نمایش می‌فرستد. دیتابیس Hive نیز داده‌ها را به‌صورت باینری روی حافظه داخلی گوشی ذخیره می‌کند و خواندن یادداشت‌ها بدون وابستگی به اینترنت انجام می‌شود. کاربر حتی پس از تغییر زبان برنامه از انگلیسی به فارسی، تبدیل تقویم میلادی به شمسی را در فهرست یادداشت‌ها به‌صورت فوری می‌بیند.",
          ],
        ],
        bullets: [
          "جدا ماندن منطق تجاری و تاریخ‌گذاری شمسی و میلادی از کدهای صفحه نمایش",
          "ذخیره‌سازی آفلاین یادداشت‌ها، فهرست کارها و خروجی PDF روی حافظه دستگاه بدون نیاز به سرور",
          "تغییر خودکار جهت راست‌به‌چپ و چپ‌به‌راست هنگام جابه‌جایی زبان بین فارسی و انگلیسی",
          "امکان تست مستقل منطق حالت‌ها پیش از بیلد نسخه نهایی کافه‌بازار و مایکت",
        ],
      },
      {
        id: "when-to-choose",
        heading: "چه پروژه‌ای را با فلاتر بسازیم و چه زمانی سراغ گزینه دیگر برویم؟",
        paragraphs: [
          [
            "وقتی پروژه در کنار اندروید روی ویندوز، لینوکس و مک اجرا می‌شود و باید کد رمزنگاری یا ارتباط مستقیم با سرویس‌های محلی را به اشتراک بگذارد، کاتلین مالتی‌پلتفرم گزینه دقیق‌تری است. همچنین برای بازی‌ها و برنامه‌هایی که به کنترل لحظه‌ای حسگر ژیروسکوپ، صدای بدون تاخیر و حجم نصبی کم نیاز دارند، توسعه نیتیو با Jetpack Compose نتیجه بهتری می‌دهد.",
          ],
          [
            "پیش از تصمیم‌گیری در بخش ",
            { label: "توسعه نرم‌افزار", href: "/fa/developer/" },
            "، نوع تعامل برنامه با سخت‌افزار و پلتفرم‌های هدف را مشخص کنید. فلاتر زمانی نتیجه سریع‌تر و هزینه نگهداری کمتری به شما می‌دهد که شرایط زیر را در پروژه داشته باشید:",
          ],
        ],
        bullets: [
          "هدف اصلی پروژه انتشار هم‌زمان روی اندروید و آی‌اواس با رابط کاربری اختصاصی و یکسان است.",
          "اپلیکیشن به ابزارهای بهره‌وری، محتوا، فروشگاه یا مدیریت آفلاین داده تکیه دارد و نیازمند فرم‌ها و انیمیشن‌های روان است.",
          "پشتیبانی دقیق از تایپوگرافی فارسی، تقویم جلالی و جابه‌جایی سریع میان دو زبان اهمیت بالایی دارد.",
        ],
      },
    ],
    faq: [
      {
        q: "آیا فلاتر برای ساخت اپلیکیشن فارسی و دوزبانه انتخاب مطمئنی است؟",
        a: "موتور رندر فلاتر چیدمان راست‌به‌چپ (RTL) و فونت‌های فارسی را یکپارچه ترسیم می‌کند؛ مثلاً نسخه دوزبانه رتا با تقویم شمسی و میلادی بدون ناهماهنگی روی گوشی‌های مختلف اندروید کار می‌کند.",
      },
      {
        q: "چه زمانی کاتلین مالتی‌پلتفرم به جای فلاتر منطقی‌تر است؟",
        a: "وقتی پروژه علاوه بر موبایل روی دسکتاپ اجرا می‌شود و به اشتراک‌گذاری کدهای سنگین رمزنگاری، ارتباط با کتابخانه‌های C و شبکه محلی مانند سرور WebDAV نیاز دارد، کاتلین مالتی‌پلتفرم انتخاب دقیق‌تری است.",
      },
      {
        q: "چرا در اپلیکیشن‌های آفلاین فلاتر از ترکیب BLoC و Hive استفاده می‌شود؟",
        a: "الگوی BLoC لایه منطق را از رابط کاربری جدا نگه می‌دارد و دیتابیس Hive اطلاعات کاربر را به‌صورت مستقیم و سریع روی حافظه محلی ذخیره می‌کند تا برنامه بدون اینترنت هم بدون تأخیر کار کند.",
      },
      {
        q: "برای بازی‌های حرکتی یا صوتی با تاخیر پایین کدام گزینه بهتر است؟",
        a: "در بازی‌هایی مثل ببری خان که به واکنش سریع حسگر ژیروسکوپ، پخش صوت AudioTrack و حجم APK کوچک (۶.۸ مگابایت) نیاز دارند، کاتلین نیتیو و Jetpack Compose کنترل دقیق‌تری روی سخت‌افزار می‌دهند.",
      },
      {
        q: "اگر یک پروژه موبایلی بعداً نیاز به نسخه ویندوز و لینوکس پیدا کند چه می‌شود؟",
        a: "فلاتر هم خروجی دسکتاپ می‌دهد اما برای کار با کتابخانه‌های سیستم‌عامل، دسترسی فایل بومی و ارتباط با شبکه محلی (مثل Send Nearby در آرژیوا)، کاتلین مالتی‌پلتفرم دردسر کمتری دارد.",
      },
    ],
    nextLinks: [
      { label: "توسعه نرم‌افزار و معماری ←", href: "/fa/developer/" },
      { label: "تماس و مشاوره پروژه ←", href: "/fa/contact/" },
    ],
  },

  "what-is-vibe-coding": {
    slug: "what-is-vibe-coding",
    lang: "fa",
    pillar: "dev",
    path: "/fa/blog/what-is-vibe-coding/",
    altPath: "/blog/",
    metaTitle: "وایب کدینگ چیست؟ آیا برنامه نویسی مرده است؟",
    metaDescription:
      "وایب کدینگ (Vibe Coding) چیست و آیا برنامه‌نویسی مرده است؟ آینده برنامه‌نویسی با هوش مصنوعی، آمارهای واقعی و تجربه رتا، ببری خان و آرژیوا.",
    breadcrumbLabel: "وایب کدینگ چیست",
    eyebrow: "توسعه نرم‌افزار · هوش مصنوعی و برنامه‌نویسی",
    h1: "وایب کدینگ چیست؟ آینده برنامه نویسی با هوش مصنوعی",
    lead: "وایب کدینگ (Vibe Coding)، روشی در برنامه‌نویسی با هوش مصنوعی است که در آن خواسته خودتان را به زبان ساده می‌نویسید یا می‌گویید. هوش مصنوعی نیز آن را به کد قابل اجرا تبدیل می‌کند. فرقی ندارد زبانش پایتون باشد یا دارت یا هر چیز دیگر.",
    introParagraphs: [
      [
        "اما آیا این یعنی برنامه‌نویسی مرده است و سال‌ها یادگیری دیگر ارزشی ندارد؟ من این‌طور فکر نمی‌کنم.",
      ],
      [
        "در ادامه می‌بینیم چرا جای ترس نیست، آمارهای واقعی چه می‌گویند و در ساخت رتا، ببری خان و آرژیوا چه تجربه‌ای داشتم.",
      ],
    ],
    publishedDate: "2026-12-20",
    updatedDate: "2026-12-27",
    readingTime: "۵ دقیقه مطالعه",
    tldrHeading: "پاسخ کوتاه و کاربردی",
    tldrPoints: [
      "وایب کدینگ (Vibe Coding) یعنی خواسته خودتان را به زبان ساده بگویید و هوش مصنوعی آن را به کد تبدیل کند.",
      "برنامه‌نویسی نمرده است. هوش مصنوعی دانش ثبت‌شده بشر را در اختیار دارد، اما انتخاب اینکه کدام مسئله ارزش حل کردن دارد با انسان است.",
      "آمارهای ۲۰۲۵ و ۲۰۲۶ نشان می‌دهند استفاده از AI فراگیر شده، اما اعتماد کامل و سپردن سیستم‌های واقعی بدون نظارت مهندسی هنوز پرریسک است.",
      "در تجربه ساخت رتا، ببری خان و آرژیوا، سرعت AI باعث شد انرژی‌ام را به‌جای تایپ دستی روی ایده و معماری بگذارم.",
    ],
    sections: [
      {
        id: "origin-and-agentic-engineering",
        heading: "وایب کدینگ از کجا آمد و چه فرقی با مهندسی ایجنتی دارد؟",
        paragraphs: [
          [
            "این اصطلاح در ۱۴ بهمن ۱۴۰۳ (۲ فوریه ۲۰۲۵) از ",
            {
              label: "یک پست کوتاه آندره کارپاتی (Andrej Karpathy)",
              href: "https://x.com/karpathy/status/1886192184808149383",
              external: true,
            },
            "، پژوهشگر هوش مصنوعی و از بنیان‌گذاران OpenAI، شروع شد. او نوشت در پروژه‌های آخر هفته‌اش دیگر خط‌به‌خط کد نمی‌خواند، فقط خواسته‌اش را می‌گوید و خروجی هوش مصنوعی را اجرا می‌کند. همین اسم آن‌قدر دهان‌به‌دهان چرخید که فرهنگ لغت کالینز آن را ",
            {
              label: "واژه سال ۲۰۲۵ کالینز",
              href: "https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/",
              external: true,
            },
            " انتخاب کرد.",
          ],
          [
            "یک سال بعد، کارپاتی در ",
            {
              label: "پست بهمن ۱۴۰۴ (فوریه ۲۰۲۶)",
              href: "https://x.com/karpathy/status/2019137879310836075",
              external: true,
            },
            " اسم دیگری پیشنهاد داد، یعنی مهندسی ایجنتی (Agentic Engineering). تفاوتش این است که در وایب کدینگ بیشتر با ظاهر خروجی جلو می‌روید. اما در مهندسی ایجنتی، برنامه‌نویس ایجنت‌های هوش مصنوعی (AI Agents) را با معماری مشخص، تست و بازبینی هدایت می‌کند. البته این دو تا دیوار بینشان نیست و گاهی در یک پروژه، اول با وایب کدینگ ایده را امتحان می‌کنید و بعد با نظم مهندسی ایجنتی آن را به محصول واقعی می‌رسانید.",
          ],
        ],
      },
      {
        id: "architect-analogy",
        heading: "مثال مهندس ساختمان، کارگران و آینده برنامه نویسی",
        paragraphs: [
          [
            "فرض کنید یک مهندس و نقشه‌کش ساختمان سال‌ها درس خوانده است و وارد بازار کار می‌شود. او نقشه می‌کشد و سپس کار را با دستان کارگران پیش می‌برد. اینجا هوش مصنوعی را در نقش همان کارگران اجرایی ببینید. اگر خود مهندس آجر روی آجر نگذارد، کسی به او ایراد نمی‌گیرد و این تقسیم کار پذیرفته شده است.",
          ],
          [
            "حالا بیایید بازی را سخت‌تر کنیم و فرض کنیم هوش مصنوعی در نقش خود مهندس قرار بگیرد. کسی که از ساختمان‌سازی چیزی نمی‌داند، با کمک همین هوش مصنوعی سراغ طراحی اولیه، نقشه مفهومی یا ساخت ماکت می‌رود. تا وقتی پای بار واقعی و ایمنی جانی وسط نباشد، اگر با دقت پیش برود، شاید حتی خروجی خیلی تمیز و جذابی تحویل بدهد. البته در ساخت واقعی سازه، همچنان محاسبات دقیق و تأیید مهندسی لازم است. حالا فکر کنید همان مهندس واقعی ساختمان نیز از هوش مصنوعی کمک بگیرد و محاسباتش را بررسی کند. نتیجه چیست؟ پیشرفت، بسیار جلوتر از قبل.",
          ],
          [
            "حالا این مثال را با یک برنامه‌نویس مقایسه کنید. مسلماً یک برنامه‌نویس باتجربه معماری، امنیت و خطاهای پنهان را بهتر از یک فرد عادی می‌بیند. اما صبر کنید، داستان همین‌جا تمام نمی‌شود. هوش مصنوعی هر روز بهتر می‌شود و شاید روزی با کسی که هیچ دانشی ندارد طوری حرف بزند که خروجی فوق‌العاده‌ای بسازد. با این حال، یک نکته بزرگ هست که خیلی‌ها هنوز متوجهش نشده‌اند.",
          ],
        ],
      },
      {
        id: "human-curiosity-and-imagination",
        heading: "آن چیزی که هوش مصنوعی ندارد، انگیزه، کنجکاوی و تخیل انسان",
        paragraphs: [
          [
            "تمام دانش هوش مصنوعی از داده‌هایی می‌آید که انسان‌ها در طول سال‌ها جمع‌آوری کرده‌اند. پس حجم عظیمی از دانش ثبت‌شده بشر را در اختیار دارد. اما نقطه کلیدی جای دیگری است.",
          ],
          [
            "هوش مصنوعی تا امروز به خودی خود هیچ طمع، انگیزه یا کنجکاوی درونی ندارد. صبح بیدار نمی‌شود که تصمیم بگیرد وارد یک پروژه تازه شود و برای خودش یک اپلیکیشن بسازد. حتی اگر یک ایجنت بتواند اجرای یک هدف مشخص را خودش جلو ببرد، باز این انسان است که تصمیم می‌گیرد کدام مسئله اصلاً ارزش حل کردن دارد. این ما هستیم که از سر کنجکاوی، حل یک دردسر روزمره یا برای درآمد سراغ ساخت برنامه می‌رویم.",
          ],
          [
            "ابزار اصلی ما در این نقطه، تخیل بی‌مرز است. یک انسان می‌تواند هزاران ایده عجیب و تازه را در ذهنش تصور کند و بعد یکی را انتخاب کند و اجرایش را به هوش مصنوعی بسپارد. پس برنامه‌نویس قدیم حذف نمی‌شود. او فقط دیگر وقتش را پای تایپ تکراری هدر نمی‌دهد و همان انرژی را روی فکر کردن، تخیل و تشخیص خطاهای پنهان می‌گذارد. شاید فردا روز هوش مصنوعی خودمختارتر شود، اما حرف من درباره برنامه‌نویس امروز و آینده نزدیک است.",
          ],
        ],
      },
      {
        id: "research-2025-2026",
        heading: "آمارهای ۲۰۲۵ و ۲۰۲۶ پشت هیاهوی وایب کدینگ چه می گویند؟",
        paragraphs: [
          [
            "اگر فقط به هیجان شبکه‌های اجتماعی نگاه کنیم، همه‌چیز تمام‌شده به نظر می‌رسد. اما سه پژوهش واقعی ۲۰۲۵ و ۲۰۲۶ تصویر دقیق‌تری می‌دهند:",
          ],
        ],
        bullets: [
          [
            "استفاده زیاد است، اما اعتماد هم‌پای آن رشد نکرده است. در ",
            {
              label: "نظرسنجی ۲۰۲۵ Stack Overflow",
              href: "https://survey.stackoverflow.co/2025/ai",
              external: true,
            },
            "، ",
            { bold: "۸۴ درصد" },
            " از هوش مصنوعی استفاده می‌کنند یا قصدش را دارند، اما فقط ",
            { bold: "۳۳ درصد" },
            " به دقت خروجی آن اعتماد دارند. در بخش گردش کار نسخه ۲۰۲۶ نیز فقط ",
            { bold: "۱۹.۹ درصد" },
            " آن را در انتشار و نگهداری سیستم‌های واقعی در حال اجرا به کار می‌بردند.",
          ],
          [
            "اثر هوش مصنوعی روی سرعت کار هنوز قطعی و یکسان نیست. در ",
            {
              label: "آزمایش ژوئیه ۲۰۲۵ METR",
              href: "https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/",
              external: true,
            },
            "، ۱۶ برنامه‌نویس باسابقه با ابزارهای اوایل ۲۰۲۵ ",
            { bold: "۱۹ درصد کندتر" },
            " شدند، هرچند خودشان حس می‌کردند سریع‌تر شده‌اند. خود METR در ",
            {
              label: "به‌روزرسانی فوریه ۲۰۲۶",
              href: "https://metr.org/blog/2026-02-24-uplift-update/",
              external: true,
            },
            " گفت به دلیل سوگیری انتخاب شرکت‌کنندگان، هنوز عدد قطعی برای افزایش سرعت ندارد.",
          ],
          [
            "تولید کد سریع‌تر به معنی تولید کد امن‌تر نیست. در آزمون‌های آزمایشگاهی ",
            {
              label: "گزارش Veracode",
              href: "https://www.veracode.com/blog/genai-code-security-report/",
              external: true,
            },
            "، ",
            { bold: "۴۵ درصد" },
            " نمونه‌کدها در ۲۰۲۵ (بیش از ۱۰۰ مدل) و ",
            { bold: "۳۸ درصد" },
            " در پاییز ۲۰۲۶ (۱۸ مدل) ایراد امنیتی داشتند. البته شرایط و مدل‌های این دو دوره یکسان نبوده‌اند و نباید آن‌ها را مقایسه مستقیم دانست. همان‌طور که ",
            {
              label: "گزارش ۲۰۲۵ DORA",
              href: "https://dora.dev/research/2025/dora-report/",
              external: true,
            },
            " می‌گوید، هوش مصنوعی یک تقویت‌کننده (Amplifier) است. در ",
            {
              label: "گزارش ۲۰۲۶ بازده DORA",
              href: "https://dora.dev/ai/roi/report/",
              external: true,
            },
            " نیز تأکید می‌شود بدون معماری و تست، سرعت بیشتر فقط خطاها را زودتر منتشر می‌کند.",
          ],
        ],
      },
      {
        id: "rata-babri-arzhiva-experience",
        heading: "تجربه خودم در ساخت رتا، ببری خان و آرژیوا",
        paragraphs: [
          [
            "این تغییر را با گوشت و پوست خودم دیده‌ام. وقتی تازه داشتم ",
            {
              label: "برنامه‌نویسی فلاتر و کراس‌پلتفرم",
              href: "/fa/developer/flutter-cross-platform/",
            },
            " را یاد می‌گرفتم، ",
            {
              label: "اپلیکیشن رتا",
              href: "/fa/projects/rata/",
            },
            " (Rata) را از صفر و خط‌به‌خط با دست کدنویسی کردم. یک اپ یادداشت‌برداری و پومودوروی کاملاً آفلاین که امروز به‌صورت رایگان و متن‌باز (GNU AGPLv3) روی گیت‌هاب و همچنین کافه‌بازار و مایکت منتشر شده است. آن‌جا بود که فهمیدم بیشترین وقتم پای کدهای تکراری و جزئیات اجرایی می‌رود.",
          ],
          [
            "وقتی هوش مصنوعی آمد، اولین واکنشم ترس نبود. با خودم گفتم آخیش، چطور آن همه ساعت را صرف نوشتن دستی کد برای یک اپ معمولی کردم! در پروژه‌های بعدی، یا ایده از ذهن خودم آمد یا طرح دیگری را برداشتم و با خلاقیت خودم نقش مورد علاقه‌ام را به آن اضافه کردم:",
          ],
        ],
        bullets: [
          [
            "در ",
            {
              label: "بازی ببری خان",
              href: "/fa/projects/babri-khan/",
            },
            "، نمونه خارجی بازی حدس کلمه روی پیشانی (Heads Up) وجود داشت، اما یک نسخه ایرانی درست‌وحسابی نبود. با کمک ابزارهای جدید، به‌جای ماه‌ها درگیر شدن با کدهای تکراری، تمرکزم را روی تجربه بازی فارسی گذاشتم و یک بازی گروهی آفلاین با حرکت گوشی و ده‌ها دسته ایرانی ساختم.",
          ],
          [
            "در ",
            {
              label: "اپلیکیشن آرژیوا (ARZHIVA)",
              href: "/fa/projects/arzhiva/",
            },
            "، جرقه اولیه فضای ابری روی تلگرام از یک پروژه متن‌باز دیگر بود. اما آن‌قدر ایده و نیاز تازه تویش ریختم که از یک ابزار ساده تبدیل به یک اپ چندمنظوره و کراس‌پلتفرم برای موبایل و دسکتاپ شد. مدیریت چند فضای ابری، رمزنگاری فایل و انتقال وای‌فای حتی با VPN روشن همگی در آن جمع شده‌اند.",
          ],
        ],
        closingParagraphs: [
          [
            "در تمام این مسیر، شناخت ",
            {
              label: "معماری نرم‌افزار و یکپارچه‌سازی هوش مصنوعی",
              href: "/fa/developer/architecture-backend-ai/",
            },
            " باعث شد فقط تماشاچی خروجی هوش مصنوعی نباشم و بتوانم درست قضاوت کنم.",
          ],
        ],
      },
      {
        id: "from-keyboard-to-descartes",
        heading: "از کیبورد تا فکر انسان و جمله رنه دکارت",
        paragraphs: [
          [
            "می‌دانم خیلی از برنامه‌نویسان امروز نگران آینده شغلی‌شان هستند و حتی آرزو می‌کنند کاش این ابزارها نبودند. من خودم برنامه‌نویسم و این نگرانی را می‌فهمم. وایب کدینگ امروز یعنی تایپ کردن و حرف زدن ما و اجرای کد به دست هوش مصنوعی. شاید فردا روز رابط‌های مغز و کامپیوتر فقط فکر ما را اجرا کنند. ایمپلنت N1 نورالینک فعلاً در دو مسیر تحقیقاتی ",
            {
              label: "کنترل دستگاه (Device Control)",
              href: "https://neuralink.com/trials/device-control/",
              external: true,
            },
            " و ",
            {
              label: "بازگردانی گفتار (VOICE)",
              href: "https://neuralink.com/trials/speech-restoration/",
              external: true,
            },
            " آزمایش می‌شود.",
          ],
          [
            "اما ابزار اجرا هر چه باشد، اصل ماجرا در اندیشه ماست. ",
            { bold: "رنه دکارت (René Descartes)" },
            " در کتاب «گفتار در روش» (۱۶۳۷) نوشت «Je pense, donc je suis». او سپس در «اصول فلسفه» (۱۶۴۴) صورت لاتین «Cogito, ergo sum» را به کار برد که در فارسی ",
            { bold: "«می‌اندیشم، پس هستم»" },
            " ترجمه می‌شود.",
          ],
          [
            "تجربه خودم از رتا تا ببری خان و آرژیوا نشان می‌دهد تا وقتی مطالعه و کنجکاوی‌مان را زنده نگه داریم و چشم‌بسته به خروجی هوش مصنوعی اعتماد نکنیم، مسیر دست ماست. رقابت آینده برای درآمد و شناخته‌شدن روی این خواهد بود که چه کسی بهتر فکر می‌کند، نه اینکه چه کسی سریع‌تر تایپ می‌کند. در پایان، جای ترس نیست. ما فکر می‌کنیم، پس هستیم.",
          ],
        ],
      },
    ],
    faq: [
      {
        q: "آیا وایب کدینگ برای شروع یادگیری برنامه نویسی خوب است؟",
        a: "برای دیدن سریع نتیجه و حفظ انگیزه عالی است؛ اما بدون خواندن کد تولیدشده و یادگیری عیب‌یابی، در اولین خطای جدی متوقف می‌شوید.",
      },
      {
        q: "تفاوت وایب کدینگ با مهندسی ایجنتی چیست؟",
        a: "در وایب کدینگ بیشتر خروجی ظاهری را چک می‌کنید؛ در مهندسی ایجنتی، ایجنت‌های هوش مصنوعی را با معماری مشخص، تست خودکار و بازبینی انسانی هدایت می‌کنید.",
      },
      {
        q: "آیا کد تولیدشده با هوش مصنوعی برای پروژه های حساس امن است؟",
        a: "بدون بازبینی و تست امنیتی خیر؛ آزمون‌های آزمایشگاهی Veracode در ۲۰۲۵ و پاییز ۲۰۲۶ نشان دادند بین ۳۸ تا ۴۵ درصد نمونه‌کدها ایراد امنیتی داشته‌اند.",
      },
      {
        q: "چرا بعضی پروژه‌های تولیدشده با هوش مصنوعی در مقیاس واقعی فرو می‌ریزند؟",
        a: "تولید سریع کد بدون تست واحد، مرزبندی ماژول‌ها و کنترل وابستگی‌ها باعث می‌شود هر اصلاح تازه بخشی دیگر از برنامه را خراب کند.",
      },
      {
        q: "در محصولات واقعی مثل آرژیوا و رتا نقش هوش مصنوعی کجاست؟",
        a: "هوش مصنوعی در نوشتن کدهای تکراری و بررسی اولیه سرعت می‌دهد، اما تصمیم معماری، تست نهایی و تأیید امنیت همیشه زیر نظر مهندس نرم‌افزار می‌ماند.",
      },
    ],
    nextLinks: [
      { label: "توسعه نرم‌افزار و معماری ←", href: "/fa/developer/" },
      { label: "اپلیکیشن رتا ←", href: "/fa/projects/rata/" },
      { label: "بازی ببری خان ←", href: "/fa/projects/babri-khan/" },
      { label: "اپلیکیشن آرژیوا (ARZHIVA) ←", href: "/fa/projects/arzhiva/" },
    ],
  },

  "what-is-keyword-cannibalization": {
    slug: "what-is-keyword-cannibalization",
    lang: "fa",
    pillar: "seo",
    path: "/fa/blog/what-is-keyword-cannibalization/",
    altPath: "/blog/",
    metaTitle: "کنیبالیزیشن چیست؟ روش تشخیص و رفع در سئو",
    metaDescription:
      "چطور بفهمیم چند صفحه سایت برای یک جست‌وجو با هم رقابت می‌کنند؟ آموزش بررسی در سرچ کنسول و انتخاب تصمیم مناسب میان ادغام، تفکیک، ریدایرکت ۳۰۱ یا تگ کنونیکال.",
    breadcrumbLabel: "کنیبالیزیشن در سئو",
    eyebrow: "سئو تکنیکال و معماری سایت · راهنمای عملی",
    h1: "کنیبالیزیشن در سئو چیست و چطور آن را تشخیص و رفع کنیم؟",
    lead: "کنیبالیزیشن در سئو (Keyword Cannibalization یا همنوع‌خواری کلمات کلیدی) زمانی رخ می‌دهد که دو یا چند صفحه از یک وب‌سایت روی یک عبارت جست‌وجوی یکسان با هم رقابت می‌کنند. یک روز صفحه خدماتتان رتبه ۶ دارد، هفته بعد یک مقاله قدیمی بلاگ جای آن می‌نشیند و هیچ‌کدام به ۳ نتیجه اول نمی‌رسند.",
    introParagraphs: [
      [
        "در این وضعیت، سیگنال‌های مرتبط با صفحات (از جمله لینک‌های ورودی و ارتباط موضوعی) میان چند آدرس پراکنده می‌شوند و گوگل در انتخاب صفحه مناسب برای نمایش در نتایج جست‌وجو با ابهام روبه‌رو می‌شود.",
      ],
      [
        "بسیاری از صاحبان سایت تصور می‌کنند انتشار چند مقاله نزدیک به هم شانس دیده شدن در صفحه اول گوگل را بیشتر می‌کند. این تصور همیشه اشتباه نیست، اما وقتی چند صفحه نیت جست‌وجوی یکسانی (Search Intent، یعنی هدف واحد کاربر از جست‌وجو) دارند، همین هم‌پوشانی باعث نوسان جایگاه و از دست رفتن کلیک هدفمند می‌شود. در ادامه نشان می‌دهیم چطور این تداخل را در گوگل سرچ کنسول (Google Search Console) تشخیص دهید و میان ادغام، تفکیک، تگ کنونیکال یا نگه داشتن هر دو صفحه تصمیم درست بگیرید.",
      ],
    ],
    publishedDate: "2026-12-31",
    updatedDate: "2026-12-31",
    readingTime: "۶ دقیقه مطالعه",
    tldrHeading: "خلاصه سریع",
    tldrPoints: [
      "کنیبالیزیشن مخرب زمانی اتفاق می‌افتد که چند صفحه از یک سایت هدف جست‌وجوی یکسانی داشته باشند و عملکرد یکدیگر را در نتایج تضعیف کنند.",
      "دیدن دو آدرس در نتایج یک عبارت جست‌وجو (کوئری) به‌تنهایی دلیل حذف یا ادغام صفحه نیست. گاهی یک صفحه خدماتی و یک مقاله آموزشی در کنار هم درست عمل می‌کنند.",
      "تشخیص مطمئن نیازمند بررسی هم‌زمان کلیک، ایمپرشن، نرخ کلیک (CTR)، موقعیت میانگین، نیت جست‌وجو و ارزش تجاری هر صفحه است.",
      "تگ کنونیکال فقط برای صفحات تکراری یا بسیار مشابه از نظر محتوای اصلی است. وقتی دو مقاله با یک هدف واحد باید یکی شوند، ادغام محتوا و ریدایرکت ۳۰۱ گزینه روشن‌تری است.",
    ],
    sections: [
      {
        id: "why-it-happens",
        heading: "چرا کنیبالیزیشن اتفاق می‌افتد؟",
        paragraphs: [
          [
            "این تداخل معمولاً از یک تصمیم اشتباه شروع نمی‌شود. سایت رشد می‌کند، چند نویسنده یا مجری مختلف در بازه‌های زمانی متفاوت روی آن کار می‌کنند و به تدریج موضوع‌ها روی هم می‌افتند.",
          ],
          [
            "فرض کنید یک فروشگاه لوازم خانگی دارید. سال گذشته مقاله‌ای با عنوان «راهنمای خرید اسپرسوساز خانگی» منتشر کرده‌اید. امسال نیز صفحه‌ای با عنوان «بهترین اسپرسوساز برای خانه» نوشته‌اید و یک صفحه دسته‌بندی نیز با تیتر «خرید اسپرسوساز خانگی» دارید. هر سه آدرس حالا به زبان‌های مختلف دنبال یک کاربر واحد می‌گردند.",
          ],
          ["چهار علت رایج باعث این وضعیت می‌شوند:"],
        ],
        bullets: [
          [{ bold: "نبود نقشه صفحات از روز اول: " }, "قبل از تولید محتوای جدید کسی بررسی نمی‌کند که آیا صفحه‌ای برای همان کلمه وجود دارد یا خیر."],
          [{ bold: "تولید محتوای تکراری برای عبارت‌های هم‌معنی: " }, "برای عبارت‌های «قیمت»، «تعرفه» و «هزینه» مربوط به یک خدمت واحد، سه صفحه مجزا ساخته می‌شود. این در حالی است که گوگل معمولاً هر سه را یک هدف جست‌وجوی یکسان تشخیص می‌دهد."],
          [{ bold: "تداخل مقاله بلاگ و صفحه فروش: " }, "مقاله آموزشی طوری بهینه‌سازی می‌شود که جای صفحه خرید یا خدمات را در نتایج گوگل می‌گیرد."],
          [{ bold: "دسته‌بندی‌ها و تگ‌های کنترل‌نشده: " }, "صفحات برچسب یا فیلترهای ایندکس‌شده (مانند آدرس‌های فیلتر رنگ یا قیمت که اجازه ثبت شدن در گوگل دارند) بدون محتوای متمایز با دسته اصلی رقابت می‌کنند."],
        ],
      },
      {
        id: "when-it-hurts",
        heading: "چه زمانی این تداخل واقعاً به سئو ضربه می‌زند؟",
        paragraphs: [
          [
            "ممکن است این سؤال برایتان پیش بیاید که آیا وقتی گوگل دو صفحه از سایتتان را برای یک کلمه نشان می‌دهد، باید فوراً یکی را حذف کنید؟",
          ],
          [
            "خیر، دیدن دو صفحه از سایتتان در نتایج گوگل به معنی ضرورت حذف فوری یکی از آن‌ها نیست. کنیبالیزیشن بیش از آنکه یک خطای رسمی اعلام‌شده از سوی گوگل باشد، یک برداشت تجربی در تحلیل سئو است و هم‌پوشانی دو صفحه همیشه مشکل‌ساز نمی‌شود.",
          ],
          [
            "اگر برای یک عبارت جست‌وجو، صفحه فروش شما در رتبه ۱ و یک مقاله آموزشی در رتبه ۲ دیده می‌شود و هر دو کلیک مناسب می‌گیرند، این وضعیت معمولاً کنیبالیزیشن مخرب نیست. برعکس، وجود چند صفحه زمانی آسیب می‌زند که یکی یا چند مورد از این نشانه‌ها دیده شود:",
          ],
        ],
        image: {
          src: "/assets/fa-cannibalization-diagram-900.webp",
          srcSet: "/assets/fa-cannibalization-diagram-800.webp 800w, /assets/fa-cannibalization-diagram-900.webp 900w, /assets/fa-cannibalization-diagram-1200.webp 1200w, /assets/fa-cannibalization-diagram-1800.webp 1800w",
          sizes: "(max-width: 900px) 100vw, 860px",
          zoomSrc: "/assets/fa-cannibalization-diagram-1800.webp",
          alt: "نمودار مفهومی مقایسه کنیبالیزیشن مخرب با حضور سالم دو صفحه در نتایج گوگل",
          width: 1200,
          height: 640,
          caption: "نمودار مفهومی: تفاوت نوسان رفت‌وبرگشتی میان دو صفحه هم‌هدف با حضور پایدار صفحه تجاری در کنار مقاله آموزشی.",
        },
        bullets: [
          [{ bold: "نوسان رفت‌وبرگشتی رتبه: " }, "فرض کنید امروز صفحه «الف» در رتبه ۶ است و صفحه «ب» دیده نمی‌شود، اما هفته بعد صفحه «ب» جای آن را می‌گیرد و هیچ‌کدام به ۳ نتیجه اول نمی‌رسند."],
          [{ bold: "رتبه گرفتن صفحه اشتباه: " }, "کاربری که قصد خرید یا مشاوره دارد، به جای صفحه خدمات به یک مقاله قدیمی بلاگ می‌رسد و صفحه را می‌بندد."],
          [{ bold: "پراکندگی لینک‌ها و سیگنال‌ها: " }, "سایت‌های دیگر گاهی به صفحه «الف» و گاهی به صفحه «ب» لینک می‌دهند و در نتیجه هیچ‌کدام تمرکز کافی برای پیشی گرفتن از رقیب نمی‌گیرند."],
          [{ bold: "افت کلیک روی نتیجه اصلی: " }, "نرخ کلیک (CTR) روی هر دو صفحه افت می‌کند، زیرا عنوان‌های شبیه به هم کاربر را مردد می‌کنند."],
        ],
        closingParagraphs: [
          [
            "برای مثال در حوزه خدمات سئو، دو صفحه مجزا برای «خدمات سئو» و «مشاوره سئو» مکمل هم هستند. تا زمانی که اولی برای اجرای پروژه و دومی برای جلسه بررسی و عیب‌یابی نوشته شده باشد، حذف یکی از آن‌ها اشتباه است. این تفکیک را می‌توانید در دو صفحه ",
            { label: "مشاوره سئو", href: "/fa/seo/consulting/" },
            " و ",
            { label: "خدمات سئو سایت", href: "/fa/seo/services/" },
            " ببینید.",
          ],
        ],
      },
      {
        id: "diagnose-gsc",
        heading: "چطور کنیبالیزیشن را در گوگل سرچ کنسول تشخیص دهیم؟",
        paragraphs: [
          [
            "پیش از دست زدن به هر آدرسی، این مثال عملی را در ذهن داشته باشید. فرض کنید برای عبارت «مشاوره سئو» دو صفحه در سایت دارید: صفحه اول خدمات «مشاوره سئو» است و صفحه دوم مقاله‌ای با عنوان «مشاوره سئو چیست». در سرچ کنسول می‌بینید هر دو آدرس برای همین عبارت ایمپرشن (تعداد دفعات نمایش در نتایج) دارند.",
          ],
          [
            "قبل از هر تصمیمی سه سؤال روشن بپرسید: آیا هر دو دقیقاً یک هدف جست‌وجو دارند یا اولی تجاری است و دومی آموزشی؟ آیا مقاله آموزشی جای صفحه خدمات را در نتایج گرفته و کلیک آن را کم کرده است؟ و آیا صفحه خدمات همچنان تماس و درخواست مشاوره می‌گیرد؟ برای اینکه به این سه سؤال بر پایه داده واقعی جواب بدهید، این چهار گام را در سرچ کنسول اجرا کنید:",
          ],
        ],
        bullets: [
          [{ bold: "۱. فیلتر عبارت و باز کردن تب Pages: " }, "در پنل سرچ کنسول به بخش Performance و سپس Search results بروید (اگر سایتتان داده Discover نداشته باشد، مستقیماً وارد Performance می‌شوید). در تب Queries روی عبارت موردنظر کلیک کنید تا فیلتر شود و بعد تب Pages را باز کنید."],
          [{ bold: "۲. مقایسه چهار شاخص در یک بازه یکسان: " }, "بازه زمانی را روی ۳ تا ۶ ماه بگذارید و هر چهار شاخص کلیک (Clicks)، ایمپرشن (Impressions)، نرخ کلیک (CTR) و موقعیت میانگین (Average position) را فعال کنید. سپس آدرس‌هایی را که نمایش داده شده‌اند، با گزینه Compare در فیلتر Page یا به‌صورت جداگانه مقایسه کنید. یادتان باشد هم‌زمانی بالا و پایین شدن دو صفحه به‌تنهایی ثابت نمی‌کند کنیبالیزیشن رخ داده است، چون تغییر تقاضای جست‌وجو، ظاهر نتایج گوگل، نوع دستگاه کاربران و حرکت رقبا نیز می‌توانند باعث همین رفتار شوند."],
          [{ bold: "۳. بررسی عنوان‌های نتایج گوگل: " }, "عبارت site:yourdomain.com \"کلمه کلیدی هدف\" را (به‌جای yourdomain.com دامنه خودتان را بنویسید) در گوگل جست‌وجو کنید تا ببینید کدام عنوان‌ها نزدیک به هم نمایش داده می‌شوند. دستور site: فقط نمونه‌ای از صفحات را نشان می‌دهد و برای بررسی دقیق ایندکس باید سراغ ابزار URL Inspection در سرچ کنسول بروید."],
          [{ bold: "۴. مقایسه ارزش سئویی و تجاری هر صفحه: " }, "حذف یا ادغام صفحات قدیمی بدون بررسی ارزش آن‌ها پرریسک است. برای هر صفحه درگیر تعداد کلیک و ایمپرشن ۳ تا ۶ ماهه، بک‌لینک‌ها، میزان تماس یا سرنخ فروش (Lead) در گوگل آنالیتیکس ۴ (GA4) یا سیستم مدیریت مشتریان (CRM) و هدف جست‌وجوی اصلی را کنار هم بگذارید."],
        ],
        closingParagraphs: [
          [
            "در کنار این بررسی، خواندن بخش ",
            { label: "ممیزی فنی سئو", href: "/fa/seo/technical-audit/" },
            " کمک می‌کند مطمئن شوید خطای فنی مانند کنونیکال اشتباه یا ریدایرکت ناقص عامل این سردرگمی نیست.",
          ],
        ],
      },
      {
        id: "decision-table",
        heading: "انتخاب راه حل مناسب برای هر وضعیت کنیبالیزیشن",
        paragraphs: [
          [
            "ادغام صفحات و ریدایرکت ۳۰۱ (انتقال دائمی آدرس قدیم به آدرس جدید) برای همه موقعیت‌ها انتخاب درستی نیست. جدول زیر چهار تصمیم برای مدیریت کنیبالیزیشن را نشان می‌دهد، زیرا گاهی نتیجه بررسی این است که مشکلی وجود ندارد و نباید به صفحات دست بزنید.",
          ],
        ],
        table: {
          caption: "چهار تصمیم برای مدیریت کنیبالیزیشن بر اساس وضعیت واقعی صفحات",
          headers: ["وضعیت صفحات درگیر", "تصمیم مناسب", "چرا این انتخاب مناسب‌تر است؟"],
          rows: [
            [
              "دو صفحه نیت یکسان دارند، محتوای هر دو متوسط است و هیچ‌کدام لینک یا فروش ویژه جداگانه‌ای ندارند",
              "ادغام محتوا و ریدایرکت ۳۰۱",
              "بخش‌های مفید هر دو در صفحه قوی‌تر جمع می‌شوند. با ریدایرکت دائمی، سیگنال‌های مرتبط با آدرس قدیمی به انتخاب آدرس مقصد به‌عنوان نسخه اصلی کمک می‌کنند.",
            ],
            [
              "هر دو صفحه بازدید یا کاربرد مستقل دارند، اما روی یک عبارت تداخل پیدا کرده‌اند",
              "تفکیک نیت و بازنویسی تیترها",
              "کلمه کلیدی، عنوان و ساختار هر صفحه با نیاز جداگانه‌اش تنظیم می‌شود تا هر کدام کاربر مخصوص خود را جذب کنند.",
            ],
            [
              "دو آدرس از نظر محتوای اصلی تکراری یا بسیار مشابه‌اند و به دلایل فنی یا کاربری مجبورید هر دو را فعال نگه دارید",
              "تگ کنونیکال (Canonical)",
              "به گوگل پیشنهاد می‌دهید کدام آدرس نسخه اصلی است تا سیگنال‌های لینک و نمایش در نتایج روی همان آدرس متمرکز شوند.",
            ],
            [
              "یک صفحه تجاری و یک مقاله آموزشی کنار هم عملکرد سالمی دارند و فروش لطمه ندیده است",
              "نگه داشتن هر دو صفحه",
              "گوگل هر دو نیاز را جدا می‌بیند. حذف یا ادغام بی‌دلیل می‌تواند بخشی از بازدید فعلی را از بین ببرد.",
            ],
          ],
        },
        closingParagraphs: [
          [
            { bold: "محدودیت مهم تگ کنونیکال: " },
            "تگ کنونیکال یک سیگنال و راهنما برای گوگل است، نه دستور قطعی. این تگ برای صفحات تکراری یا بسیار مشابه از نظر محتوای اصلی کاربرد دارد، نه دو مقاله متفاوت که فقط یک موضوع یا کلمه کلیدی مشترک دارند. اگر محتوای اصلی دو صفحه با هم فرق زیادی داشته باشد، گوگل ممکن است تگ کنونیکال را نادیده بگیرد.",
          ],
          [
            { bold: "نکته عملی درباره توان فنی و ریسک فروش: " },
            "تصمیم ادغام یا تفکیک را بر اساس هزینه، توان تیم فنی و ریسک فروش بگیرید. اگر اجرای تغییر کامل فعلاً ممکن نیست یا به فروش کسب‌وکار ضرر می‌زند، ابتدا اقدام‌های کم‌ریسک‌تر (مانند اصلاح تیترها و لینک‌سازی داخلی) را اجرا کنید.",
          ],
        ],
      },
      {
        id: "post-merge-checklist",
        heading: "چک‌لیست ۵ مرحله‌ای پس از ادغام یا تغییر آدرس",
        paragraphs: [
          [
            "اگر تصمیم گرفتید دو صفحه را ادغام کنید و یکی را تغییر آدرس بدهید، انجام این ۵ مرحله ریسک افت ناگهانی بازدید و جایگاه را کم می‌کند:",
          ],
        ],
        bullets: [
          [{ bold: "۱. ریدایرکت دائمی (۳۰۱): " }, "آدرس قدیمی را مستقیم و بدون زنجیره ریدایرکت (انتقال پشت‌سرهم چند آدرس) به آدرس اصلی مقصد منتقل کنید."],
          [{ bold: "۲. کنونیکال صحیح: " }, "مطمئن شوید تگ کنونیکال صفحه مقصد به خودش اشاره می‌کند."],
          [{ bold: "۳. اصلاح لینک‌های داخلی: " }, "لینک‌های داخل سایت را که هنوز به آدرس قدیمی می‌روند، مستقیم به آدرس نهایی تغییر دهید و از متن لینک (انکرتکست) روشن استفاده کنید تا بررسی سایت توسط گوگل (خزش) بدون مسیر اضافی انجام شود."],
          [{ bold: "۴. به‌روزرسانی سایت‌مپ (Sitemap): " }, "آدرس قدیمی را از سایت‌مپ حذف کنید و فقط آدرس نهایی را در آن نگه دارید."],
          [{ bold: "۵. بررسی وضعیت ایندکس در سرچ کنسول: " }, "با ابزار URL Inspection ببینید گوگل آدرس مقصد را سالم خوانده و ایندکس کرده است یا خیر."],
        ],
      },
      {
        id: "prevention",
        heading: "چطور از کنیبالیزیشن در آینده جلوگیری کنیم؟",
        paragraphs: [
          ["رفع تداخل‌های قدیمی زمان می‌برد، اما پیشگیری از تداخل جدید بسیار ساده‌تر است:"],
        ],
        bullets: [
          [{ bold: "پیش از هر محتوای تازه، فهرست صفحات فعلی را بررسی کنید: " }, "اگر صفحه‌ای با همان نیت وجود دارد، همان را به‌روزرسانی و کامل‌تر کنید و آدرس جدید نسازید."],
          [{ bold: "برای هر صفحه فقط یک نقش و یک کلمه اصلی بنویسید: " }, "یک جدول ساده داشته باشید که آدرس، کلمه اصلی، کلمات فرعی و هدف جست‌وجوی هر صفحه را نشان دهد."],
          [{ bold: "قبل از تفکیک یا ادغام، نتایج صفحه اول گوگل (SERP) را بررسی کنید: " }, "اگر گوگل برای دو عبارت، صفحه‌های یکسانی نشان می‌دهد، هر دو عبارت معمولاً به یک صفحه تعلق دارند."],
          [{ bold: "هر چند ماه یک بار گزارش سرچ کنسول را بررسی کنید: " }, "این کار تداخل‌های تازه را پیش از آنکه به افت فروش برسند آشکار می‌کند."],
        ],
        closingParagraphs: [
          [
            "اگر می‌خواهید همین امروز وضعیت سایتتان را بررسی کنید، فقط ۵ کلمه اصلی کسب‌وکارتان را در سرچ کنسول باز کنید و تب Pages را ببینید؛ بیشتر تداخل‌های مهم در همان پنج دقیقه خودشان را نشان می‌دهند.",
          ],
          [
            "اگر ساختار فعلی سایتتان رشد کرده و مطمئن نیستید کدام صفحات باید ادغام، جدا یا بهینه‌سازی شوند، روش طراحی نقشه صفحات بدون تداخل را در بخش ",
            { label: "معماری سایت و کیورد مپینگ", href: "/fa/seo/website-architecture/" },
            " بررسی کنید. همچنین می‌توانید پیش از هر تغییری روی ساختار سایت، از صفحه ",
            { label: "مشاوره سئو", href: "/fa/seo/consulting/" },
            " شروع کنید.",
          ],
        ],
      },
    ],
    faq: [
      {
        q: "آیا کنیبالیزیشن در سئو باعث جریمه شدن سایت توسط گوگل می‌شود؟",
        a: "خیر. گوگل به‌خاطر هم‌پوشانی کلمات کلیدی سایت شما را جریمه (پنالتی) نمی‌کند. مشکل اصلی ابهام در انتخاب صفحه مناسب و پراکندگی سیگنال‌ها میان چند صفحه است که می‌تواند به نوسان رتبه و کاهش کلیک منجر شود.",
      },
      {
        q: "اگر دو صفحه از سایت در یک کوئری ظاهر شوند، یعنی حتماً کنیبالیزیشن مخرب داریم؟",
        a: "خیر. نمایش دو صفحه با نیت‌های متفاوت (مانند صفحه محصول کنار مقاله آموزشی) تا زمانی که صفحه اصلی فروش کلیک سالمی می‌گیرد، ایرادی ندارد و نیازی به حذف یا ادغام نیست.",
      },
      {
        q: "برای رفع کنیبالیزیشن، ادغام و ریدایرکت ۳۰۱ بهتر است یا تگ کنونیکال؟",
        a: "برای دو صفحه‌ای که محتوای اصلی آن‌ها یک هدف واحد را پوشش می‌دهد و نیاز به هر دو نیست، ادغام همراه با ریدایرکت ۳۰۱ انتخاب مطمئن‌تری است. تگ کنونیکال فقط برای صفحات تکراری یا بسیار مشابه است که به دلایل فنی یا برای نیاز کاربر باید فعال بمانند.",
      },
      {
        q: "آیا استفاده از عبارت‌های هم‌معنی در یک صفحه باعث کنیبالیزیشن می‌شود؟",
        a: "خیر. کنیبالیزیشن میان چند آدرس متفاوت رخ می‌دهد، نه در داخل یک صفحه واحد. قرار دادن عبارت‌های هم‌معنی و زیرسؤال‌های مرتبط در یک صفحه جامع معمولاً کمک می‌کند آن صفحه نیازهای مختلف کاربر را یکجا پاسخ دهد.",
      },
      {
        q: "چطور می‌توانیم بدون ابزار پولی کنیبالیزیشن را پیدا کنیم؟",
        a: "گوگل سرچ کنسول رایگان است و مطمئن‌ترین نقطه شروع به شمار می‌رود. با فیلتر کردن عبارت در تب Queries بخش Performance و بررسی تب Pages، آدرس‌هایی را که برای آن جست‌وجو نمایش داده شده‌اند، می‌بینید.",
      },
    ],
    nextLinks: [
      { label: "معماری سایت و کیورد مپینگ ←", href: "/fa/seo/website-architecture/" },
      { label: "مشاوره آنلاین سئو ←", href: "/fa/seo/consulting/" },
      { label: "خدمات سئو سایت ←", href: "/fa/seo/services/" },
      { label: "ممیزی فنی سئو ←", href: "/fa/seo/technical-audit/" },
    ],
  },
};
