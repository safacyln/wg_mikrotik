export type View = 'home' | 'wg' | 'ipcalc' | 'cgnat' | 'rtbh'

export const SITE_URL = 'https://tools.logisafe.net.tr'

export interface Faq {
  q: string
  a: string
}

export interface GuideSection {
  heading: string
  paragraphs?: string[]
  list?: string[]
}

export interface RouteDef {
  id: View
  path: string
  navLabel: string
  title: string
  description: string
  /** Kısa kart metni (ana sayfa ve "diğer araçlar" kutusu) */
  summary: string
  sections: GuideSection[]
  faq: Faq[]
}

export const ROUTES: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    navLabel: 'Tüm Araçlar',
    title: 'Ücretsiz Network Araçları: WireGuard, Subnet Hesaplama, CGNAT, RTBH | LogiSafe',
    description:
      'ISP ve network mühendisleri için ücretsiz, tarayıcıda çalışan araçlar: MikroTik WireGuard config üretici, IP/subnet hesaplayıcı, CGNAT netmap hesaplayıcı ve Türkiye BGP RTBH community listesi.',
    summary: 'Tüm araçlar tek yerde.',
    sections: [
      {
        heading: 'Bu araçlar kimin için?',
        paragraphs: [
          'LogiSafe ekibi olarak sahada her gün kullandığımız hesaplamaları ve config şablonlarını herkesin kullanabileceği hale getirdik. Araçlar ISP operatörleri, sistem ve network yöneticileri, MikroTik kullanan işletmeler ve sertifika sınavlarına hazırlanan öğrenciler için tasarlandı.',
          'Tüm hesaplamalar tarayıcınızda yapılır. Girdiğiniz IP adresleri, anahtarlar ve config bilgileri hiçbir sunucuya gönderilmez; üyelik veya kayıt gerekmez.',
        ],
      },
    ],
    faq: [
      {
        q: 'Araçlar gerçekten ücretsiz mi?',
        a: 'Evet. Tüm araçlar ücretsizdir, kayıt veya üyelik istemez ve kullanım sınırı yoktur.',
      },
      {
        q: 'Girdiğim bilgiler kaydediliyor mu?',
        a: 'Hayır. Hesaplamalar ve WireGuard anahtar üretimi tamamen tarayıcınızda çalışan JavaScript ile yapılır; veriler sunucuya gönderilmez.',
      },
      {
        q: 'Kurulum veya proje desteği alabilir miyim?',
        a: 'Evet. MikroTik, BGP, CGNAT, DDoS koruması ve ISP altyapısı konularında LogiSafe ekibinden danışmanlık ve kurulum desteği alabilirsiniz.',
      },
    ],
  },
  {
    id: 'wg',
    path: '/wireguard-mikrotik-config-generator/',
    navLabel: 'WireGuard Generator',
    title: 'MikroTik WireGuard Config Generator (Ücretsiz) | LogiSafe Araçları',
    description:
      'MikroTik RouterOS 7 için WireGuard server ve client config’lerini saniyeler içinde üretin. Windows, Android ve iOS client dosyası + QR kod. Anahtarlar tarayıcıda üretilir.',
    summary: 'MikroTik server/client ve Windows, mobil WireGuard config’leri + QR kod.',
    sections: [
      {
        heading: 'MikroTik WireGuard config nasıl oluşturulur?',
        list: [
          'Sunucunun public IP adresini veya DNS adını “Server Endpoint” alanına yazın.',
          'Dinleme portunu (varsayılan 51820), tünel IP’sini ve subnet’i belirleyin.',
          'Kaç client için config üretmek istediğinizi seçip “Oluştur”a basın.',
          'MikroTik terminaline server komutlarını yapıştırın; client tarafında .conf dosyasını içe aktarın veya QR kodu telefonla okutun.',
        ],
      },
      {
        heading: 'Neler üretilir?',
        paragraphs: [
          'Araç; MikroTik server tarafı için /interface wireguard, /interface wireguard peers ve /ip address komutlarını, MikroTik client (site-to-site) için karşı uç komutlarını, Windows/macOS/Linux ve WireGuard mobil uygulaması için standart .conf dosyalarını üretir. Her client için ayrı private/public key ve isteğe bağlı preshared key oluşturulur.',
          'Anahtarlar Curve25519 ile tarayıcınızda üretilir. Sayfa kapandığında hiçbir anahtar saklanmaz; config’leri indirdiğinizden emin olun.',
        ],
      },
      {
        heading: 'Dikkat edilmesi gerekenler',
        list: [
          'WireGuard RouterOS v7 ve üzeri sürümlerde bulunur; v6’da yoktur.',
          'MikroTik firewall’da dinleme portuna (UDP) input izni vermeyi unutmayın.',
          'NAT arkasındaki client’lar için Persistent Keepalive değerini 25 sn civarında tutun.',
          'Tüm trafiği tünelden geçirmek için Allowed IPs 0.0.0.0/0, yalnızca iç ağ için ilgili subnet’i yazın.',
        ],
      },
    ],
    faq: [
      {
        q: 'MikroTik’in hangi sürümünde WireGuard var?',
        a: 'WireGuard desteği RouterOS 7 ile geldi. RouterOS 6 kullanan cihazlarda önce v7’ye yükseltme yapmanız gerekir.',
      },
      {
        q: 'WireGuard için hangi portu açmalıyım?',
        a: 'Varsayılan port UDP 51820’dir. Hangi portu seçerseniz MikroTik’te /ip firewall filter altında o UDP portuna input izni vermelisiniz.',
      },
      {
        q: 'Preshared key zorunlu mu?',
        a: 'Hayır, opsiyoneldir. Preshared key, olası kuantum sonrası saldırılara karşı ek bir simetrik şifreleme katmanı sağlar; kullanmanız önerilir.',
      },
      {
        q: 'MTU değeri neden 1420?',
        a: 'WireGuard IPv4 üzerinde 60, IPv6 üzerinde 80 byte başlık ekler. 1500 MTU’lu bağlantılarda 1420 güvenli varsayılandır; PPPoE gibi düşük MTU’lu hatlarda 1412 veya altı gerekebilir.',
      },
    ],
  },
  {
    id: 'ipcalc',
    path: '/ip-subnet-hesaplama/',
    navLabel: 'IP / Subnet Hesaplayıcı',
    title: 'IP Subnet Hesaplama – CIDR, Netmask, Broadcast Hesaplayıcı | LogiSafe',
    description:
      'Ücretsiz IP subnet hesaplayıcı: network adresi, broadcast, ilk/son kullanılabilir IP, host sayısı ve wildcard mask. Bir bloğu alt ağlara bölün (subnetting).',
    summary: 'Network, broadcast, host aralığı ve alt ağlara bölme (subnetting).',
    sections: [
      {
        heading: 'Subnet hesaplama nasıl yapılır?',
        list: [
          'IP adresini yazın (ör. 192.168.10.37).',
          'Netmask’ı prefix (24) ya da noktalı biçimde (255.255.255.0) girin.',
          'İsterseniz ikinci bir netmask girerek bloğu eşit alt ağlara bölün.',
          'Network adresi, broadcast, ilk ve son kullanılabilir IP ile host sayısı anında listelenir.',
        ],
      },
      {
        heading: 'Sık kullanılan subnet tablosu',
        list: [
          '/24 – 255.255.255.0 – 254 kullanılabilir host',
          '/25 – 255.255.255.128 – 126 host',
          '/26 – 255.255.255.192 – 62 host',
          '/27 – 255.255.255.224 – 30 host',
          '/28 – 255.255.255.240 – 14 host',
          '/29 – 255.255.255.248 – 6 host',
          '/30 – 255.255.255.252 – 2 host (point-to-point)',
          '/31 – 255.255.255.254 – 2 host (RFC 3021, point-to-point)',
          '/32 – 255.255.255.255 – tek host (loopback, blackhole)',
        ],
      },
    ],
    faq: [
      {
        q: 'Kullanılabilir host sayısı nasıl hesaplanır?',
        a: 'Formül 2^(32 − prefix) − 2’dir. Network ve broadcast adresleri host olarak kullanılamadığı için 2 çıkarılır. Örneğin /26 için 2^6 − 2 = 62 host.',
      },
      {
        q: 'CIDR nedir?',
        a: 'CIDR (Classless Inter-Domain Routing), IP bloğunu adres/prefix biçiminde yazma yöntemidir. 10.0.0.0/22, ilk 22 bitin network kısmı olduğunu ve bloğun 1024 adres içerdiğini gösterir.',
      },
      {
        q: 'Wildcard mask ne işe yarar?',
        a: 'Wildcard mask, netmask’ın bit bit tersidir (ör. /24 için 0.0.0.255). Cisco ACL ve OSPF network tanımlarında kullanılır.',
      },
      {
        q: '/31 subnet kullanılabilir mi?',
        a: 'Evet. RFC 3021’e göre point-to-point bağlantılarda /31 kullanılabilir; network ve broadcast adresi olmadığından iki IP de uçlara verilir.',
      },
    ],
  },
  {
    id: 'cgnat',
    path: '/cgnat-netmap-hesaplama/',
    navLabel: 'CGNAT Kapasite / Netmap',
    title: 'CGNAT Hesaplama ve MikroTik Netmap Üretici (Port Block) | LogiSafe',
    description:
      'Public IP havuzunuzla kaç aboneye CGNAT verebileceğinizi hesaplayın ve MikroTik netmap (port-block) kurallarını otomatik üretin. ISP’ler için ücretsiz araç.',
    summary: 'Public havuz kapasitesi ve MikroTik netmap port-block kuralları.',
    sections: [
      {
        heading: 'CGNAT kapasitesi nasıl hesaplanır?',
        paragraphs: [
          'Deterministik CGNAT’ta her aboneye bir public IP üzerinde sabit bir port aralığı verilir. Bir public IP’nin kullanılabilir port sayısı (başlangıç portundan 65535’e kadar) abone başına port genişliğine bölünür; çıkan sayı public havuzdaki IP sayısıyla çarpılarak toplam abone kapasitesi bulunur.',
          'Örnek: 1024 başlangıç portu ve abone başına 1000 port ile bir public IP yaklaşık 64 aboneye hizmet verir. Bir /27 public blok (32 IP) bu ayarla 2.048 aboneye yeter.',
        ],
      },
      {
        heading: 'Netmap kuralları neden önemli?',
        paragraphs: [
          'Deterministik eşleme sayesinde hangi abonenin hangi public IP ve port aralığını kullandığı loglara bakmadan bilinir. Bu, 5651 sayılı kanun kapsamındaki trafik kaydı ve yasal taleplere yanıt verme yükünü ciddi ölçüde azaltır.',
          'Araç, girdiğiniz public havuz, abone private bloğu ve port genişliğine göre MikroTik /ip firewall nat altında, TCP ve UDP için port aralıklı action=netmap kurallarını hazır komut olarak üretir.',
        ],
      },
    ],
    faq: [
      {
        q: 'CGNAT için hangi private blok kullanılmalı?',
        a: 'RFC 6598 ile CGNAT için ayrılan 100.64.0.0/10 bloğu önerilir. Bu blok, müşterinin kendi LAN’ında kullandığı 10/8, 172.16/12 ve 192.168/16 bloklarıyla çakışmaz.',
      },
      {
        q: 'Abone başına kaç port vermeliyim?',
        a: 'Ev kullanıcıları için 1000–2000 port genellikle yeterlidir. Oyun, P2P veya çok cihazlı kurumsal aboneler için 4000 ve üzeri önerilir.',
      },
      {
        q: 'Netmap ile src-nat arasındaki fark nedir?',
        a: 'Netmap bir bloğu başka bir bloğa birebir ve deterministik olarak eşler; klasik masquerade/src-nat ise bağlantıları dinamik olarak dağıtır ve loglama gerektirir.',
      },
    ],
  },
  {
    id: 'rtbh',
    path: '/bgp-rtbh-community-turkiye/',
    navLabel: 'RTBH Community',
    title: 'BGP RTBH Blackhole Community Listesi – Türkiye Operatörleri | LogiSafe',
    description:
      'Türk Telekom (AS9121), Turkcell Superonline (AS34984), Vodafone (AS15897), Sparkle, Cogent için BGP blackhole (RTBH) ve trafik yönetimi community listesi. DDoS anında hızlı başvuru.',
    summary: 'Türk operatörlerinin blackhole ve trafik yönetimi community’leri.',
    sections: [
      {
        heading: 'RTBH (Remote Triggered Black Hole) nedir?',
        paragraphs: [
          'RTBH, DDoS saldırısı altındaki bir IP adresini (genellikle /32) belirli bir BGP community ile upstream operatöre anons ederek, saldırı trafiğinin sizin hattınıza ulaşmadan operatör tarafında düşürülmesini sağlayan yöntemdir.',
          'Her operatörün kendine ait blackhole community’si vardır. Bu sayfa, Türkiye’de en yaygın kullanılan transit ve yerel operatörlerin community’lerini tek tabloda toplar.',
        ],
      },
      {
        heading: 'MikroTik’te blackhole anonsu',
        paragraphs: [
          'RouterOS 7’de saldırı alan /32 prefix için bir blackhole route ekleyip, BGP output filtresinde ilgili operatörün community’sini (ör. 9121:666) ekleyerek anons edebilirsiniz. Otomatik tespit ve anons için FastNetMon tabanlı DDoS çözümleri kullanılabilir.',
        ],
      },
    ],
    faq: [
      {
        q: '65535:666 community’si nedir?',
        a: 'RFC 7999 ile tanımlanan well-known BLACKHOLE community’sidir. Destekleyen operatörler bu community ile gelen prefix’leri null-route eder.',
      },
      {
        q: 'Blackhole yapılan IP’ye ne olur?',
        a: 'O IP’ye giden tüm trafik (meşru trafik dahil) operatörde düşürülür. Saldırı bitince anonsu geri çekmeniz gerekir.',
      },
      {
        q: 'Community’ler güncel mi?',
        a: 'Liste operatör NOC dokümanlarından derlenmiştir. Prodüksiyonda kullanmadan önce ilgili operatörün NOC ekibiyle teyit etmeniz önerilir.',
      },
    ],
  },
]

export const TOOL_ROUTES = ROUTES.filter((r) => r.id !== 'home')

export function routeByPath(pathname: string): RouteDef | undefined {
  const p = pathname.endsWith('/') ? pathname : pathname + '/'
  return ROUTES.find((r) => r.path === p)
}

export function routeById(id: View): RouteDef {
  return ROUTES.find((r) => r.id === id)!
}
