// Veritabanı Yönetim Sistemleri - Ödev Föyü Çözümleri
// Tüm bölümler ve sorular yapılandırılmış veri olarak

const solutions = [
  // ========== BÖLÜM 1: INTRODUCTION TO DATABASES ==========
  {
    id: "intro",
    title: "Introduction to Databases",
    icon: "📘",
    questions: [
      {
        id: "q1_1",
        question: "Ülkemizde veritabanı sistemleri kullanan dört devlet sektörünü listeleyiniz.",
        answer: `<ol>
<li><strong>Sağlık Bakanlığı (e-Nabız Sistemi):</strong> Hastaların tıbbi geçmişi, randevu bilgileri, reçeteler ve aşı kayıtları merkezi bir veritabanında tutulur.</li>
<li><strong>Nüfus ve Vatandaşlık İşleri (MERNİS):</strong> Vatandaşlık bilgileri, doğum/ölüm/evlilik kayıtları, adres bilgileri merkezi nüfus veritabanında saklanır.</li>
<li><strong>Gelir İdaresi Başkanlığı (GİB):</strong> Vergi mükellefi bilgileri, beyannameler, ödeme kayıtları ve mali veriler veritabanı sistemlerinde yönetilir.</li>
<li><strong>Sosyal Güvenlik Kurumu (SGK):</strong> Sigortalı çalışan bilgileri, emeklilik kayıtları, prim ödemeleri ve sağlık hizmetleri veritabanında tutulur.</li>
</ol>`
      },
      {
        id: "q1_2",
        question: "Aşağıdaki terimlerin her birini bir cümle ile açıklayınız: Veri, Veritabanı, VTYS, Veritabanı uygulama programı, Veri bağımsızlığı, Güvenlik, Bütünlük, Görünüm",
        answer: `<ul>
<li><strong>Veri (Data):</strong> İşlenmemiş ham gerçekler ve rakamlar olup, tek başına bir anlam ifade etmeyebilir; örneğin bir isim, numara veya tarih.</li>
<li><strong>Veritabanı (Database):</strong> Mantıksal olarak birbiriyle ilişkili verilerin organize bir şekilde saklandığı, belirli bir amaca hizmet eden yapılandırılmış veri koleksiyonudur.</li>
<li><strong>Veritabanı Yönetim Sistemi (VTYS/DBMS):</strong> Kullanıcıların veritabanını tanımlamasına, oluşturmasına, bakımını yapmasına ve kontrollü erişim sağlamasına olanak tanıyan yazılım sistemidir.</li>
<li><strong>Veritabanı Uygulama Programı:</strong> Kullanıcıların veritabanıyla etkileşim kurmasını sağlayan, VTYS üzerinden veri ekleme, güncelleme, sorgulama gibi işlemleri gerçekleştiren yazılımlardır.</li>
<li><strong>Veri Bağımsızlığı (Data Independence):</strong> Veritabanının fiziksel yapısındaki değişikliklerin uygulama programlarını etkilememesini sağlayan özelliktir; mantıksal ve fiziksel olmak üzere iki seviyede incelenir.</li>
<li><strong>Güvenlik (Security):</strong> Veritabanına yetkisiz erişimi engelleyen ve verilerin gizliliğini koruyan mekanizmalar bütünüdür.</li>
<li><strong>Bütünlük (Integrity):</strong> Veritabanındaki verilerin doğru, tutarlı ve geçerli olmasını sağlayan kısıtlamalar ve kurallar bütünüdür.</li>
<li><strong>Görünüm (View):</strong> Bir veya daha fazla tablodan türetilen, fiziksel olarak saklanmayan sanal tablodur; farklı kullanıcılara farklı veri perspektifleri sunar.</li>
</ul>`
      },
      {
        id: "q1_3",
        question: "Veritabanı yönetim sistemlerinin veritabanı yaklaşımındaki rolünü açıklayınız. Neden veritabanı yönetim sistemi bilgisine sahip olmak veritabanı yöneticileri için önemlidir açıklayınız.",
        answer: `<p><strong>VTYS'nin Rolü:</strong> VTYS, veritabanı yaklaşımında merkezi bir rol oynar. Kullanıcılar ve uygulama programları ile fiziksel veritabanı arasında bir arayüz görevi görür. VTYS'nin temel rolleri şunlardır:</p>
<ul>
<li><strong>Veri Tanımlama:</strong> Veritabanının yapısını, veri tiplerini ve kısıtlamaları tanımlama (DDL)</li>
<li><strong>Veri İşleme:</strong> Veri ekleme, silme, güncelleme ve sorgulama işlemlerini yönetme (DML)</li>
<li><strong>Eşzamanlılık Kontrolü:</strong> Birden fazla kullanıcının aynı anda veritabanına erişimini yönetme</li>
<li><strong>Veri Kurtarma:</strong> Sistem arızalarında veri kaybını önleme ve geri yükleme</li>
<li><strong>Güvenlik Yönetimi:</strong> Kullanıcı erişim haklarını kontrol etme</li>
</ul>
<p><strong>Veritabanı Yöneticileri (DBA) İçin Önemi:</strong> DBA'lar veritabanının performansını optimize etmek, güvenliği sağlamak, yedekleme stratejileri geliştirmek ve sorunları çözmek zorundadır. VTYS'nin iç çalışma mekanizmalarını bilmek, bu görevleri etkili bir şekilde yerine getirmenin ön koşuludur. Ayrıca DBA'lar veritabanı tasarımı, kullanıcı yönetimi ve kapasite planlaması konularında kritik kararlar alırlar.</p>`
      },
      {
        id: "q1_4",
        question: "Veritabanı yaklaşımının temel özelliklerini tanımlayın ve dosya tabanlı yaklaşımla karşılaştırın.",
        answer: `<p><strong>Veritabanı Yaklaşımının Temel Özellikleri:</strong></p>
<table>
<thead><tr><th>Özellik</th><th>Dosya Tabanlı Yaklaşım</th><th>Veritabanı Yaklaşımı</th></tr></thead>
<tbody>
<tr><td>Veri Tekrarı</td><td>Yüksek düzeyde veri tekrarı</td><td>Minimum veri tekrarı (normalleştirme ile)</td></tr>
<tr><td>Veri Tutarsızlığı</td><td>Tekrarlı veriler tutarsızlığa yol açar</td><td>Merkezi kontrol ile tutarlılık sağlanır</td></tr>
<tr><td>Veri Bağımsızlığı</td><td>Program-veri bağımlılığı var</td><td>Fiziksel ve mantıksal veri bağımsızlığı</td></tr>
<tr><td>Veri Paylaşımı</td><td>Her uygulama kendi dosyalarını kullanır</td><td>Veriler tüm uygulamalar tarafından paylaşılır</td></tr>
<tr><td>Bütünlük</td><td>Zor uygulanır</td><td>Bütünlük kısıtlamaları VTYS tarafından zorunlu kılınır</td></tr>
<tr><td>Güvenlik</td><td>Sınırlı</td><td>Kapsamlı erişim kontrol mekanizmaları</td></tr>
<tr><td>Eşzamanlılık</td><td>Sınırlı veya yok</td><td>Çoklu kullanıcı eşzamanlı erişim desteği</td></tr>
<tr><td>Yedekleme/Kurtarma</td><td>Uygulama sorumluluğunda</td><td>VTYS tarafından otomatik yönetilir</td></tr>
</tbody>
</table>`
      },
      {
        id: "q1_5",
        question: "Veritabanı yönetim sistemi ortamının beş bileşenini tanımlayın ve birbirleriyle nasıl ilişkili olduklarını açıklayın.",
        answer: `<ol>
<li><strong>Donanım (Hardware):</strong> Veritabanı sisteminin çalıştığı fiziksel bilgisayar donanımı. Sunucular, depolama cihazları, ağ bileşenleri dahildir. Diğer tüm bileşenler donanım üzerinde çalışır.</li>
<li><strong>Yazılım (Software):</strong> VTYS yazılımı, işletim sistemi, ağ yazılımı ve uygulama programları. VTYS yazılımı, donanım ile kullanıcılar arasında bir katman olarak çalışır.</li>
<li><strong>Veri (Data):</strong> Veritabanında saklanan bilgiler ve meta-veriler (sistem kataloğu). Veri, VTYS'nin yönettiği en değerli varlıktır.</li>
<li><strong>Prosedürler (Procedures):</strong> Veritabanı sisteminin kullanımını ve yönetimini düzenleyen talimatlar ve kurallar. Kullanıcıların ve yöneticilerin izleyeceği standart işlem prosedürleri.</li>
<li><strong>İnsan (People):</strong> Veritabanı yöneticileri, veritabanı tasarımcıları, uygulama geliştiricileri ve son kullanıcılar. Bu roller birbirleriyle etkileşim halindedir.</li>
</ol>
<p><strong>İlişkileri:</strong> İnsanlar, prosedürleri takip ederek yazılım aracılığıyla donanım üzerinde saklanan verilere erişir ve yönetir. Bu beş bileşen bir ekosistem oluşturarak birlikte çalışır.</p>`
      },
      {
        id: "q1_6",
        question: "Veritabanı ortamında aşağıdaki personelin rollerini açıklayın: Veri yöneticisi, Veritabanı yöneticisi, Mantıksal veritabanı tasarımcısı, Fiziksel veritabanı tasarımcısı, Uygulama geliştiricisi, Son kullanıcılar",
        answer: `<ul>
<li><strong>Veri Yöneticisi (Data Administrator - DA):</strong> Kuruluşun veri kaynaklarının genel yönetiminden sorumludur. Veri politikalarını, standartlarını ve prosedürlerini belirler. Stratejik kararlar alır, veri güvenliği politikalarını oluşturur ve veri yönetişimini sağlar.</li>
<li><strong>Veritabanı Yöneticisi (Database Administrator - DBA):</strong> Veritabanının fiziksel gerçekleştirilmesinden sorumludur. Performans optimizasyonu, yedekleme ve kurtarma, güvenlik uygulamaları, kullanıcı erişim yönetimi ve veritabanının günlük bakımını yapar.</li>
<li><strong>Mantıksal Veritabanı Tasarımcısı (Logical Database Designer):</strong> İş gereksinimlerini analiz ederek kavramsal ve mantıksal veritabanı modelini oluşturur. Varlıkları, ilişkileri, kısıtlamaları ve iş kurallarını tanımlar. ER diyagramları ve normalleştirme süreçlerini yürütür.</li>
<li><strong>Fiziksel Veritabanı Tasarımcısı (Physical Database Designer):</strong> Mantıksal tasarımı fiziksel veritabanı yapısına dönüştürür. Dosya organizasyonu, indeksleme stratejileri, depolama yapıları ve erişim yöntemlerini belirler. Performans optimizasyonuna odaklanır.</li>
<li><strong>Uygulama Geliştiricisi (Application Developer):</strong> Son kullanıcıların ihtiyaçlarına göre veritabanıyla etkileşim kuran uygulama programlarını tasarlar ve geliştirir. SQL sorguları yazar, kullanıcı arayüzleri oluşturur.</li>
<li><strong>Son Kullanıcılar (End Users):</strong> Veritabanı sisteminin nihai kullanıcılarıdır. Naif kullanıcılar (hazır formlar kullanan), sofistike kullanıcılar (SQL bilen) ve uzman kullanıcılar (kendi programlarını yazan) olarak sınıflandırılırlar.</li>
</ul>`
      },
      {
        id: "q1_7",
        question: "Veritabanı yönetim sistemlerinin üç neslini açıklayınız.",
        answer: `<ol>
<li><strong>Birinci Nesil - Hiyerarşik ve Ağ Modelleri (1960'lar-1970'ler):</strong>
<ul>
<li>Hiyerarşik model (IBM IMS) ağaç yapısında veriyi organize eder, üst-alt ilişkileri kullanır</li>
<li>Ağ modeli (CODASYL) daha esnek bir yapı sunar, çoka-çok ilişkilerini destekler</li>
<li>Navigasyonel erişim kullanılır, karmaşık programlama gerektirir</li>
</ul></li>
<li><strong>İkinci Nesil - İlişkisel Model (1970'ler-1990'lar):</strong>
<ul>
<li>E.F. Codd tarafından 1970'te önerilmiştir</li>
<li>Veriler tablolar (ilişkiler) halinde organize edilir</li>
<li>SQL sorgu dili ile bildirimsel erişim sağlanır</li>
<li>Matematiksel temellere dayanır (ilişkisel cebir ve hesap)</li>
<li>Örnekler: Oracle, MySQL, PostgreSQL, SQL Server</li>
</ul></li>
<li><strong>Üçüncü Nesil - Nesne-Yönelimli ve NoSQL (1990'lar-günümüz):</strong>
<ul>
<li>Nesne-ilişkisel ve nesne-yönelimli veritabanları karmaşık veri tiplerini destekler</li>
<li>NoSQL veritabanları büyük veri ve ölçeklenebilirlik için tasarlanmıştır</li>
<li>Belge tabanlı (MongoDB), anahtar-değer (Redis), sütun tabanlı (Cassandra), graf (Neo4j) modelleri</li>
<li>NewSQL sistemleri ilişkisel özellikleri NoSQL ölçeklenebilirliğiyle birleştirir</li>
</ul></li>
</ol>`
      },
      {
        id: "q1_8",
        question: "Görünüm neden veritabanı yönetim sistemlerinin önemli bir yönüdür, açıklayınız?",
        answer: `<p>Görünümler (Views) aşağıdaki nedenlerle VTYS'nin önemli bir yönüdür:</p>
<ul>
<li><strong>Güvenlik:</strong> Kullanıcılara yalnızca görmeleri gereken verileri göstererek hassas bilgileri gizler. Örneğin bir çalışan görünümü maaş bilgilerini hariç tutabilir.</li>
<li><strong>Karmaşıklık Gizleme:</strong> Karmaşık birleştirme (JOIN) sorgularını basit bir tablo gibi sunar, kullanıcı deneyimini iyileştirir.</li>
<li><strong>Veri Bağımsızlığı:</strong> Temel tablolardaki değişiklikler görünümler aracılığıyla uygulamalardan gizlenebilir, mantıksal veri bağımsızlığı sağlar.</li>
<li><strong>Özelleştirme:</strong> Farklı kullanıcı gruplarına aynı veritabanının farklı perspektiflerini sunar.</li>
<li><strong>Bütünlük:</strong> WITH CHECK OPTION ile görünüm üzerinden yapılan güncellemelerin belirli kısıtlamalara uymasını zorunlu kılar.</li>
<li><strong>Basitleştirme:</strong> Sık kullanılan karmaşık sorguları görünüm olarak tanımlayarak tekrar tekrar yazma ihtiyacını ortadan kaldırır.</li>
</ul>`
      },
      {
        id: "q1_9",
        question: "Web ortamında veritabanı sistemlerini araştırın. Hangi veritabanı yönetim sistemlerinin özellikleri en kullanışlıdır, neden?",
        answer: `<p><strong>Web Ortamında Popüler VTYS'ler:</strong></p>
<ul>
<li><strong>MySQL / MariaDB:</strong> Açık kaynaklı, hızlı, güvenilir. PHP ile mükemmel entegrasyon. WordPress, Facebook gibi büyük projeler kullanır. Web geliştirmede en yaygın tercih.</li>
<li><strong>PostgreSQL:</strong> Gelişmiş özellikler (JSON desteği, tam metin arama, coğrafi veri). ACID uyumlu, yüksek güvenilirlik. Karmaşık sorgular ve büyük veri setleri için ideal.</li>
<li><strong>MongoDB (NoSQL):</strong> Belge tabanlı, esnek şema. Hızlı geliştirme, yatay ölçeklenme. Modern web uygulamaları ve mikro servisler için uygun.</li>
<li><strong>Oracle Database:</strong> Kurumsal seviye güvenlik ve performans. Büyük ölçekli iş uygulamaları için tercih edilir.</li>
<li><strong>Microsoft SQL Server:</strong> .NET ekosistemiyle entegrasyon. BI araçları ve raporlama yetenekleri güçlü.</li>
</ul>
<p><strong>Avantajlar:</strong> Veri tutarlılığı, eşzamanlı erişim, güvenlik, yedekleme, ölçeklenebilirlik.</p>
<p><strong>Dezavantajlar:</strong> Maliyet (lisans), karmaşıklık, performans overhead, bakım gereksinimi, uzman personel ihtiyacı.</p>`
      },
      {
        id: "q1_10",
        question: "Bir uygulamanın veritabanı yaklaşımı ile uygulanmasıyla ilişkili maliyetleri açıklayınız.",
        answer: `<ul>
<li><strong>Yüksek Başlangıç Yatırımı:</strong> VTYS yazılımı lisans bedelleri (Oracle, SQL Server gibi ticari sistemler) önemli maliyet oluşturur.</li>
<li><strong>Donanım Maliyeti:</strong> VTYS'nin verimli çalışması için güçlü sunucu donanımı, yeterli bellek ve hızlı depolama birimleri gereklidir.</li>
<li><strong>Dönüştürme Maliyeti:</strong> Mevcut dosya tabanlı sistemden veritabanı yaklaşımına geçiş, veri taşıma ve sistem dönüştürme maliyetleri getirir.</li>
<li><strong>Personel Eğitim Maliyeti:</strong> DBA, geliştiriciler ve son kullanıcılar için VTYS eğitimi gereklidir.</li>
<li><strong>İşletme Maliyeti:</strong> Sürekli bakım, performans izleme, güncelleme ve yama uygulama maliyetleri.</li>
<li><strong>Uzman Personel Maliyeti:</strong> Nitelikli DBA ve veritabanı geliştiricilerinin maaşları yüksektir.</li>
<li><strong>Arıza Etkisi:</strong> Merkezi bir sistemde arıza tüm kullanıcıları etkiler; bu riski azaltmak için yüksek erişilebilirlik çözümleri ek maliyet getirir.</li>
</ul>`
      },
      {
        id: "q1_11",
        question: "DreamHome çalışmasını inceleyiniz. Veritabanı yönetimi yaklaşımı bu kuruluşa hangi yollarla yardımcı olur?",
        answer: `<p>DreamHome bir emlak kiralama şirketidir. Veritabanı yaklaşımı şu yollarla yardımcı olur:</p>
<ul>
<li><strong>Merkezi Veri Yönetimi:</strong> Tüm şubelerdeki mülk, müşteri, personel ve kiralama bilgileri tek bir merkezi veritabanında tutulur, veri tekrarı azalır.</li>
<li><strong>Veri Tutarlılığı:</strong> Bir mülk bilgisi güncellendiğinde tüm şubeler güncel bilgiyi görür, tutarsızlık önlenir.</li>
<li><strong>Hızlı Sorgulama:</strong> Müşterilerin isteklerine uygun mülkleri hızla bulmak, boş mülkleri listelemek SQL sorguları ile kolaylaşır.</li>
<li><strong>Raporlama:</strong> Yönetim için şube bazlı performans raporları, gelir analizleri kolayca oluşturulabilir.</li>
<li><strong>Güvenlik:</strong> Farklı personel kategorilerine farklı erişim hakları tanımlanabilir.</li>
<li><strong>Eşzamanlı Erişim:</strong> Birden fazla personel aynı anda sistemi kullanabilir.</li>
</ul>`
      },
      {
        id: "q1_12",
        question: "Veritabanında temsil edilmesi gereken ana nesnelerin neler olduğunu düşünüyorsunuz?",
        answer: `<p>DreamHome veritabanında temsil edilmesi gereken ana nesneler (varlıklar):</p>
<ol>
<li><strong>Branch (Şube):</strong> Şube numarası, adres, telefon, faks</li>
<li><strong>Staff (Personel):</strong> Personel no, ad, soyad, pozisyon, cinsiyet, doğum tarihi, maaş, şube</li>
<li><strong>PropertyForRent (Kiralık Mülk):</strong> Mülk no, adres, tip, oda sayısı, kira, şube, sahibi</li>
<li><strong>Client (Müşteri):</strong> Müşteri no, ad, soyad, adres, telefon, tercih edilen mülk tipi, maksimum kira</li>
<li><strong>PrivateOwner (Mülk Sahibi):</strong> Sahip no, ad, soyad, adres, telefon</li>
<li><strong>Viewing (Mülk Gezisi):</strong> Müşteri no, mülk no, tarih, yorum</li>
<li><strong>Registration (Kayıt):</strong> Müşteri-şube kayıt bilgileri</li>
<li><strong>Lease (Kira Sözleşmesi):</strong> Sözleşme no, mülk, müşteri, başlangıç/bitiş tarihi, kira bedeli</li>
</ol>`
      },
      {
        id: "q1_13",
        question: "Bu ana nesneler arasında hangi ilişkilerin olduğunu düşünüyorsunuz?",
        answer: `<ul>
<li><strong>Branch — Staff:</strong> Bir şubede birden fazla personel çalışır (1:N)</li>
<li><strong>Branch — PropertyForRent:</strong> Bir şube birden fazla mülkü yönetir (1:N)</li>
<li><strong>Staff — PropertyForRent:</strong> Bir personel birden fazla mülkten sorumlu olabilir (1:N)</li>
<li><strong>PrivateOwner — PropertyForRent:</strong> Bir mülk sahibinin birden fazla mülkü olabilir (1:N)</li>
<li><strong>Client — Viewing — PropertyForRent:</strong> Bir müşteri birden fazla mülkü gezebilir, bir mülk birden fazla müşteri tarafından gezilebilir (M:N)</li>
<li><strong>Client — Lease — PropertyForRent:</strong> Müşteri mülk kiralar (M:N, Lease aracılığıyla)</li>
<li><strong>Client — Registration — Branch:</strong> Müşteri şubeye kayıt olur (M:N)</li>
<li><strong>Branch — Manager (Staff):</strong> Her şubenin bir müdürü vardır (1:1)</li>
</ul>`
      },
      {
        id: "q1_14",
        question: "Nesnelerin her biri için veritabanında hangi bilgilerin saklanması gerektiğini düşünüyorsunuz?",
        answer: `<table>
<thead><tr><th>Nesne</th><th>Saklanacak Bilgiler</th></tr></thead>
<tbody>
<tr><td>Branch</td><td>branchNo, street, city, postcode, telephone, fax</td></tr>
<tr><td>Staff</td><td>staffNo, fName, lName, position, sex, DOB, salary, branchNo</td></tr>
<tr><td>PropertyForRent</td><td>propertyNo, street, city, postcode, type, rooms, rent, ownerNo, staffNo, branchNo</td></tr>
<tr><td>Client</td><td>clientNo, fName, lName, telNo, prefType, maxRent, email</td></tr>
<tr><td>PrivateOwner</td><td>ownerNo, fName, lName, address, telNo, email</td></tr>
<tr><td>Viewing</td><td>clientNo, propertyNo, viewDate, comment</td></tr>
<tr><td>Lease</td><td>leaseNo, propertyNo, clientNo, rent, paymentMethod, startDate, endDate, duration</td></tr>
</tbody>
</table>`
      },
      {
        id: "q1_15",
        question: "Hangi sorguların gerekli olduğunu düşünüyorsunuz?",
        answer: `<ul>
<li>Belirli bir şehirdeki tüm kiralık mülkleri listeleme</li>
<li>Belirli bir fiyat aralığında ve tipte boş mülkleri arama</li>
<li>Bir müşterinin gezdiği tüm mülkleri listeleme</li>
<li>Bir şubedeki tüm personeli listeleme</li>
<li>Belirli bir mülk sahibinin tüm mülklerini listeleme</li>
<li>Belirli bir dönemde yapılan kira sözleşmelerinin raporunu oluşturma</li>
<li>Şube bazlı gelir raporları oluşturma</li>
<li>Boş mülklerin listesini çıkarma</li>
<li>En çok mülk gezisi yapan müşterileri belirleme</li>
<li>Aylık/yıllık kira geliri analizleri</li>
</ul>`
      },
      {
        id: "q1_16",
        question: "DreamHome gibi şirketlerde VTYS kullanmanın en önemli üç avantajı ve üç dezavantajı nedir?",
        answer: `<p><strong>Üç Önemli Avantaj:</strong></p>
<ol>
<li><strong>Veri Paylaşımı ve Tutarlılık:</strong> Tüm şubeler aynı veritabanına erişerek güncel ve tutarlı verileri kullanır. Bir mülk kiralandığında tüm şubeler anında bu değişikliği görür.</li>
<li><strong>Gelişmiş Güvenlik:</strong> Farklı personel seviyelerine (müdür, ajan, sekreter) farklı erişim hakları tanımlanabilir. Hassas bilgiler (maaş, kişisel veriler) korunur.</li>
<li><strong>Etkili Karar Destek:</strong> SQL sorguları ile anlık raporlar üretilebilir: boş mülk oranları, şube performansları, müşteri eğilimleri gibi analizler yönetim kararlarını destekler.</li>
</ol>
<p><strong>Üç Önemli Dezavantaj:</strong></p>
<ol>
<li><strong>Yüksek Başlangıç Maliyeti:</strong> VTYS lisansı, sunucu donanımı, kurulum ve personel eğitimi önemli bir yatırım gerektirir.</li>
<li><strong>Karmaşıklık:</strong> VTYS'nin kurulumu, yapılandırması ve bakımı teknik uzmanlık gerektirir. Uzman DBA istihdam etmek ek maliyet getirir.</li>
<li><strong>Tek Nokta Arızası:</strong> Merkezi veritabanında yaşanacak bir arıza tüm şubelerin çalışmasını durduracaktır. Yedekleme ve felaket kurtarma planları zorunludur.</li>
</ol>`
      },
      {
        id: "q1_17",
        question: "Veritabanı rollerinin (DA, DBA, Designer, Developer, End Users) birbirleriyle nasıl bir ilişki içinde olduğunu açıklayın.",
        answer: `<p>Bu roller bir piramit şeklinde organize olur ve birbirleriyle sürekli etkileşim halindedir:</p>
<ul>
<li><strong>Veri Yöneticisi (DA):</strong> En üst seviyede stratejik kararlar alır. Veri politikalarını belirler ve DBA'ya yön verir. Tüm diğer rollerin çalışma çerçevesini oluşturur.</li>
<li><strong>Veritabanı Yöneticisi (DBA):</strong> DA'nın politikalarını uygular. Tasarımcılarla birlikte veritabanı yapısını oluşturur, geliştiricilere teknik destek sağlar, son kullanıcıların erişim haklarını yönetir.</li>
<li><strong>Veritabanı Tasarımcısı:</strong> DA ve DBA ile işbirliği yaparak kavramsal, mantıksal ve fiziksel tasarımları oluşturur. Geliştiricilerin kullanacağı veritabanı şemasını hazırlar.</li>
<li><strong>Uygulama Geliştiricisi:</strong> Tasarımcının oluşturduğu şemayı kullanarak son kullanıcılara yönelik uygulamalar geliştirir. DBA ile performans ve güvenlik konularında koordinasyon sağlar.</li>
<li><strong>Son Kullanıcılar:</strong> Geliştiricilerin oluşturduğu uygulamalar aracılığıyla veritabanına erişir. Gereksinimleri tasarımcılara ve geliştiricilere iletilir.</li>
</ul>`
      },
      {
        id: "q1_18",
        question: "Veritabanı şeması kavramını açıklayınız ve veritabanındaki üç şema tipini tartışınız.",
        answer: `<p><strong>Veritabanı Şeması:</strong> Veritabanının genel tasarımını tanımlayan yapıdır. Tabloları, sütunları, veri tiplerini, kısıtlamaları ve ilişkileri içerir. Şema, veritabanının "planı" veya "taslağı" olarak düşünülebilir.</p>
<p><strong>ANSI-SPARC Üç Şema Mimarisi:</strong></p>
<ol>
<li><strong>Dış Şema (External Schema / View Level):</strong> Bireysel kullanıcıların veya kullanıcı gruplarının veritabanını gördüğü şekli tanımlar. Her kullanıcı grubu için farklı görünümler oluşturulabilir. Veri güvenliği ve basitlik sağlar.</li>
<li><strong>Kavramsal Şema (Conceptual Schema):</strong> Tüm veritabanının mantıksal yapısını tanımlar. Varlıkları, ilişkileri, veri tiplerini ve kısıtlamaları içerir. Fiziksel depolama detaylarından bağımsızdır. Topluluk görünümünü temsil eder.</li>
<li><strong>İç Şema (Internal Schema / Physical Level):</strong> Veritabanının fiziksel depolama yapısını tanımlar. Dosya organizasyonu, indeksleme yöntemleri, veri sıkıştırma ve depolama alanı tahsisini içerir.</li>
</ol>
<p>Bu üç katmanlı mimari, <strong>veri bağımsızlığını</strong> sağlar: bir katmandaki değişiklik diğer katmanları etkilemez.</p>`
      },
      {
        id: "q1_19",
        question: "Veri alt dilleri nelerdir? Neden önemlidir?",
        answer: `<p><strong>Veri Alt Dilleri (Data Sublanguages):</strong></p>
<ol>
<li><strong>DDL (Data Definition Language - Veri Tanımlama Dili):</strong> Veritabanı yapısını tanımlamak için kullanılır.
<br>Komutlar: <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code></li>
<li><strong>DML (Data Manipulation Language - Veri İşleme Dili):</strong> Verileri sorgulamak ve değiştirmek için kullanılır.
<br>Komutlar: <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code></li>
<li><strong>DCL (Data Control Language - Veri Kontrol Dili):</strong> Erişim haklarını yönetmek için kullanılır.
<br>Komutlar: <code>GRANT</code>, <code>REVOKE</code></li>
<li><strong>TCL (Transaction Control Language - İşlem Kontrol Dili):</strong> İşlemleri yönetmek için kullanılır.
<br>Komutlar: <code>COMMIT</code>, <code>ROLLBACK</code>, <code>SAVEPOINT</code></li>
</ol>
<p><strong>Önemi:</strong> Veri alt dilleri, veritabanı ile etkileşimin standartlaştırılmış ve yapılandırılmış bir şekilde yapılmasını sağlar. SQL bu alt dillerin tümünü tek bir dilde birleştirir, bu da öğrenmeyi ve kullanmayı kolaylaştırır.</p>`
      },
      {
        id: "q1_20",
        question: "Veri modeli nedir? Temel veri modeli türlerini tartışınız.",
        answer: `<p><strong>Veri Modeli:</strong> Veritabanının mantıksal yapısını tanımlamak için kullanılan kavramlar ve kurallar bütünüdür. Verilerin nasıl organize edileceğini, ilişkilendirileceğini ve kısıtlanacağını belirler.</p>
<p><strong>Temel Veri Modeli Türleri:</strong></p>
<ol>
<li><strong>Nesne Tabanlı Veri Modelleri:</strong>
<ul><li>Varlık-İlişki (ER) Modeli: Varlıklar, öznitelikler ve ilişkiler ile kavramsal tasarım</li>
<li>Nesne-Yönelimli Model: Kalıtım, kapsülleme, polimorfizm destekler</li></ul></li>
<li><strong>Kayıt Tabanlı Veri Modelleri:</strong>
<ul><li>İlişkisel Model: Veriler tablolarda satır ve sütun olarak saklanır (en yaygın)</li>
<li>Ağ Modeli: Veriler graf yapısında düğümler ve kenarlarla temsil edilir</li>
<li>Hiyerarşik Model: Ağaç yapısında üst-alt ilişkisi kullanır</li></ul></li>
<li><strong>Fiziksel Veri Modelleri:</strong>
<ul><li>Verilerin fiziksel olarak nasıl saklanacağını tanımlar</li>
<li>Dosya yapıları, indeksler, depolama düzeni gibi detayları içerir</li></ul></li>
</ol>`
      },
      {
        id: "q1_21",
        question: "Kavramsal modellemenin işlevini ve önemini tartışınız.",
        answer: `<p><strong>Kavramsal Modelleme:</strong> Veritabanı tasarım sürecinin ilk ve en kritik aşamasıdır. Gerçek dünyadaki varlıkları, ilişkileri ve kısıtlamaları soyut bir model olarak temsil eder.</p>
<p><strong>İşlevi:</strong></p>
<ul>
<li>İş gereksinimlerini resmi bir modele dönüştürür</li>
<li>Kullanıcılar ve geliştiriciler arasında ortak bir iletişim aracı oluşturur</li>
<li>Veritabanının mantıksal tasarımına temel oluşturur</li>
<li>Herhangi bir VTYS'den bağımsız, soyut bir tasarım sağlar</li>
</ul>
<p><strong>Önemi:</strong></p>
<ul>
<li>Erken aşamada hataları ve eksiklikleri tespit etmeye yardımcı olur</li>
<li>Kullanıcıların gereksinimlerini doğrulamak için görsel bir araç sağlar (ER diyagramları)</li>
<li>Farklı VTYS platformlarına taşınabilir bir tasarım sunar</li>
<li>Proje maliyetini azaltır (tasarım aşamasında hata düzeltmek, uygulama aşamasından çok daha ucuzdur)</li>
<li>Belgeleme ve bakım süreçlerini kolaylaştırır</li>
</ul>`
      },
      {
        id: "q1_22",
        question: "Çok kullanıcılı bir veritabanı yönetim sistemi kullanmasını beklediğiniz tesis türlerini açıklayınız.",
        answer: `<ul>
<li><strong>Bankalar ve Finans Kuruluşları:</strong> Binlerce şubede eşzamanlı işlem, ATM ağı, online bankacılık</li>
<li><strong>Havayolu Şirketleri:</strong> Uçuş rezervasyonları, koltuk yönetimi, bilet satışı (birçok acente aynı anda erişir)</li>
<li><strong>Hastaneler ve Sağlık Kuruluşları:</strong> Hasta kayıtları, randevu sistemi, laboratuvar sonuçları, eczane</li>
<li><strong>Üniversiteler:</strong> Öğrenci kayıtları, ders programları, not sistemi, kütüphane</li>
<li><strong>E-ticaret Şirketleri:</strong> Ürün kataloğu, sipariş yönetimi, müşteri hesapları, stok takibi</li>
<li><strong>Devlet Kurumları:</strong> Nüfus kayıtları, vergi sistemi, sosyal güvenlik, tapu ve kadastro</li>
<li><strong>Telekomünikasyon Şirketleri:</strong> Abone bilgileri, faturalama, çağrı kayıtları</li>
<li><strong>Süpermarket Zincirleri:</strong> Stok yönetimi, satış noktası (POS) sistemleri, müşteri sadakat programları</li>
</ul>`
      },
      {
        id: "q1_23",
        question: "Sistem kataloğunun işlevini ve önemini açıklayınız.",
        answer: `<p><strong>Sistem Kataloğu (Data Dictionary / Meta-data):</strong> Veritabanı hakkındaki verileri (meta-veriler) saklayan özel bir veritabanı bileşenidir.</p>
<p><strong>İçerdiği Bilgiler:</strong></p>
<ul>
<li>Tablo isimleri, sütun isimleri ve veri tipleri</li>
<li>Birincil anahtarlar, yabancı anahtarlar ve kısıtlamalar</li>
<li>İndeksler ve erişim yolları</li>
<li>Görünüm tanımları</li>
<li>Kullanıcı hesapları ve erişim hakları</li>
<li>İstatistiksel bilgiler (tablo boyutları, satır sayıları)</li>
</ul>
<p><strong>Önemi:</strong></p>
<ul>
<li>VTYS, sorgu optimizasyonu için katalog bilgilerini kullanır</li>
<li>Veri bütünlüğü kurallarını uygulamak için referans noktası sağlar</li>
<li>Güvenlik kontrollerinde yetkilendirme bilgilerine başvurulur</li>
<li>Veritabanı belgelenmesini otomatikleştirir</li>
<li>Veritabanı yöneticilerinin sistemi izlemesine yardımcı olur</li>
</ul>`
      },
      {
        id: "q1_24",
        question: "\"Veritabanı bütünlüğü\" terimini tanımlayınız. Veritabanı bütünlüğünün veritabanı güvenliğinden farkı nedir?",
        answer: `<p><strong>Veritabanı Bütünlüğü (Database Integrity):</strong> Veritabanındaki verilerin doğru, tutarlı ve geçerli olmasını sağlayan kısıtlamalar ve kurallar bütünüdür. Verilerin iş kurallarına uygunluğunu garanti eder.</p>
<table>
<thead><tr><th>Özellik</th><th>Bütünlük (Integrity)</th><th>Güvenlik (Security)</th></tr></thead>
<tbody>
<tr><td>Amaç</td><td>Verilerin doğru ve tutarlı olması</td><td>Yetkisiz erişimin engellenmesi</td></tr>
<tr><td>Odak</td><td>Veri kalitesi ve geçerlilik</td><td>Veri gizliliği ve erişim kontrolü</td></tr>
<tr><td>Tehdit</td><td>Hatalı veri girişi, tutarsızlık</td><td>Yetkisiz kullanıcılar, hackerlar</td></tr>
<tr><td>Araçlar</td><td>CHECK, NOT NULL, UNIQUE, FK kısıtlamaları</td><td>GRANT, REVOKE, şifreleme, kimlik doğrulama</td></tr>
<tr><td>Örnek</td><td>Yaş değeri negatif olamaz</td><td>Maaş bilgisini sadece İK görebilir</td></tr>
</tbody>
</table>`
      },
      {
        id: "q1_25",
        question: "Hangi koşullar altında hangi veri modeli seçilmelidir? (İlişkisel, Ağ, Hiyerarşik)",
        answer: `<ul>
<li><strong>İlişkisel Model:</strong>
<ul>
<li>Veriler arası karmaşık ilişkiler varsa</li>
<li>Esnek sorgulama gerekiyorsa (ad hoc sorgular)</li>
<li>Veri bağımsızlığı önemliyse</li>
<li>Genel amaçlı iş uygulamaları için</li>
<li><em>Günümüzde en yaygın tercih budur</em></li>
</ul></li>
<li><strong>Hiyerarşik Model:</strong>
<ul>
<li>Veriler doğal olarak ağaç yapısında organize oluyorsa (örn: organizasyon şeması)</li>
<li>Erişim yolları önceden biliniyorsa</li>
<li>Yüksek performanslı okuma işlemleri gerekiyorsa</li>
<li>Legacy (eski) sistemlerle uyumluluk gerekiyorsa</li>
</ul></li>
<li><strong>Ağ Modeli:</strong>
<ul>
<li>Veriler arasında çoka-çok ilişkiler yaygınsa</li>
<li>Hiyerarşik modelin kısıtlamaları yetersiz kalıyorsa</li>
<li>Belirli erişim kalıpları üzerinde yüksek performans gerekiyorsa</li>
<li>Karmaşık navigasyonel erişim kabul edilebilir ise</li>
</ul></li>
</ul>`
      },
      {
        id: "q1_26",
        question: "\"İstemci-sunucu mimarisi\" terimi ne anlama gelir ve bunun avantajları nelerdir? Diğer iki mimari ile karşılaştırınız.",
        answer: `<p><strong>İstemci-Sunucu Mimarisi:</strong> Görevlerin istemci (client) ve sunucu (server) arasında paylaşıldığı bir bilgi işleme modelidir. İstemci, kullanıcı arayüzünü ve bazı iş mantığını çalıştırırken; sunucu, veritabanı yönetimini ve veri işlemeyi üstlenir.</p>
<p><strong>Avantajları:</strong> Kaynak paylaşımı, ölçeklenebilirlik, merkezi yönetim, maliyet etkinliği, platform bağımsızlığı.</p>
<table>
<thead><tr><th>Özellik</th><th>Merkezi Mimari</th><th>Dosya Sunucu</th><th>İstemci-Sunucu</th></tr></thead>
<tbody>
<tr><td>İşleme</td><td>Tüm işlemler ana bilgisayarda</td><td>Tüm işlemler istemcide</td><td>İşlemler paylaşılır</td></tr>
<tr><td>Ağ Trafiği</td><td>Yüksek (ekran verileri)</td><td>Çok yüksek (tüm dosyalar)</td><td>Düşük (sadece sonuçlar)</td></tr>
<tr><td>Ölçeklenebilirlik</td><td>Sınırlı</td><td>Orta</td><td>Yüksek</td></tr>
<tr><td>Maliyet</td><td>Yüksek (mainframe)</td><td>Düşük</td><td>Orta</td></tr>
<tr><td>Güvenlik</td><td>Yüksek</td><td>Düşük</td><td>Yüksek</td></tr>
</tbody>
</table>`
      },
      {
        id: "q1_27",
        question: "İki katmanlı istemci-sunucu mimarisini üç katmanlı istemci-sunucu mimarisiyle karşılaştırınız.",
        answer: `<table>
<thead><tr><th>Özellik</th><th>İki Katmanlı</th><th>Üç Katmanlı</th></tr></thead>
<tbody>
<tr><td>Katmanlar</td><td>İstemci + Veritabanı Sunucusu</td><td>İstemci + Uygulama Sunucusu + Veritabanı Sunucusu</td></tr>
<tr><td>İş Mantığı</td><td>İstemcide (fat client)</td><td>Orta katmanda (uygulama sunucusu)</td></tr>
<tr><td>Bakım</td><td>Her istemcide güncelleme gerekir</td><td>Sadece uygulama sunucusu güncellenir</td></tr>
<tr><td>Ölçeklenebilirlik</td><td>Sınırlı</td><td>Yüksek (yatay ölçekleme)</td></tr>
<tr><td>Güvenlik</td><td>İstemci doğrudan DB'ye erişir</td><td>DB, uygulama sunucusu arkasında korunur</td></tr>
<tr><td>Performans</td><td>Az kullanıcıda iyi</td><td>Çok kullanıcıda daha iyi</td></tr>
</tbody>
</table>
<p><strong>Üç katmanlı mimari ağ için daha uygundur çünkü:</strong> Web tarayıcıları ince istemci (thin client) olarak çalışır, iş mantığı sunucuda merkezi olarak yönetilir, güvenlik daha iyi sağlanır ve farklı platformlardaki kullanıcılar kolayca desteklenir.</p>`
      },
      {
        id: "q1_28",
        question: "Uygulama sunucusunun dosya sunucusundan farkı nedir?",
        answer: `<table>
<thead><tr><th>Özellik</th><th>Dosya Sunucusu</th><th>Uygulama Sunucusu</th></tr></thead>
<tbody>
<tr><td>İşlev</td><td>Dosyaları saklar ve paylaşır</td><td>Uygulama mantığını çalıştırır</td></tr>
<tr><td>Veri İşleme</td><td>İstemci dosyayı indirir ve kendi işler</td><td>Sunucu veriyi işler, sonucu gönderir</td></tr>
<tr><td>Ağ Trafiği</td><td>Yüksek (tüm dosya transfer edilir)</td><td>Düşük (sadece sonuç transfer edilir)</td></tr>
<tr><td>İş Yükü</td><td>İstemcide</td><td>Sunucuda</td></tr>
<tr><td>Güvenlik</td><td>Dosya düzeyinde</td><td>Uygulama ve veri düzeyinde</td></tr>
<tr><td>Örnek</td><td>Windows File Server, NFS</td><td>Apache Tomcat, IIS, Node.js</td></tr>
</tbody>
</table>`
      },
      {
        id: "q1_29",
        question: "Veri ambarı nedir?",
        answer: `<p><strong>Veri Ambarı (Data Warehouse):</strong> Bir kuruluşun farklı operasyonel sistemlerinden toplanan, temizlenen ve dönüştürülen verilerin analiz ve raporlama amacıyla saklandığı merkezi bir veri deposudur.</p>
<p><strong>Temel Özellikleri:</strong></p>
<ul>
<li><strong>Konu Yönelimli (Subject-Oriented):</strong> Satış, müşteri, ürün gibi belirli konular etrafında organize edilir</li>
<li><strong>Bütünleşik (Integrated):</strong> Farklı kaynaklardan gelen veriler tutarlı bir formata dönüştürülür</li>
<li><strong>Zamana Bağlı (Time-Variant):</strong> Geçmiş verileri saklar, zaman serisi analizlerine olanak tanır</li>
<li><strong>Değişmez (Non-Volatile):</strong> Veriler yüklendikten sonra değiştirilmez, sadece okunur</li>
</ul>
<p><strong>Kullanım Alanları:</strong> İş zekası (BI), OLAP analizleri, veri madenciliği, karar destek sistemleri, trend analizleri.</p>`
      },
      {
        id: "q1_30",
        question: "Web hizmetlerini geliştirmek için hangi teknolojiler ve standartlar kullanılır?",
        answer: `<ul>
<li><strong>XML (Extensible Markup Language):</strong> Veri alışverişi için standart format. Platform bağımsız veri temsili sağlar.</li>
<li><strong>SOAP (Simple Object Access Protocol):</strong> XML tabanlı mesajlaşma protokolü. Web servislerinin birbirleriyle iletişim kurmasını sağlar.</li>
<li><strong>WSDL (Web Services Description Language):</strong> Web servislerinin arayüzünü tanımlar. Sunulan hizmetlerin, parametrelerin ve veri tiplerinin açıklamasını içerir.</li>
<li><strong>UDDI (Universal Description, Discovery and Integration):</strong> Web servislerinin keşfedilmesi ve kaydedilmesi için dizin hizmeti.</li>
<li><strong>REST (Representational State Transfer):</strong> HTTP protokolü üzerinden basit ve hafif web servisleri oluşturma yaklaşımı.</li>
<li><strong>JSON (JavaScript Object Notation):</strong> Hafif veri alışverişi formatı, özellikle REST servislerde yaygın kullanılır.</li>
</ul>
<p><strong>İlişkileri:</strong> WSDL servis tanımlarını yapar → SOAP mesaj alışverişini sağlar → XML/JSON veri formatını belirler → UDDI servislerin keşfedilmesini sağlar.</p>`
      },
      {
        id: "q1_31",
        question: "Hizmet odaklı mimari nedir?",
        answer: `<p><strong>Hizmet Odaklı Mimari (Service-Oriented Architecture - SOA):</strong> Yazılım bileşenlerinin bağımsız hizmetler (services) olarak tasarlanıp, standart protokoller aracılığıyla birbiriyle iletişim kurduğu bir mimari yaklaşımdır.</p>
<p><strong>Temel İlkeleri:</strong></p>
<ul>
<li><strong>Gevşek Bağlılık (Loose Coupling):</strong> Servisler birbirinden bağımsızdır</li>
<li><strong>Yeniden Kullanılabilirlik:</strong> Bir servis farklı uygulamalar tarafından kullanılabilir</li>
<li><strong>Keşfedilebilirlik:</strong> Servisler bir kayıt defterinde yayınlanır ve keşfedilir</li>
<li><strong>Birlikte Çalışabilirlik:</strong> Farklı platform ve dillerde yazılmış servisler birlikte çalışabilir</li>
<li><strong>Soyutlama:</strong> Servislerin iç implementasyonu gizlidir, sadece arayüz yayınlanır</li>
</ul>`
      },
      {
        id: "q1_32",
        question: "Bulut bilişim nedir?",
        answer: `<p><strong>Bulut Bilişim (Cloud Computing):</strong> Bilgi işlem kaynaklarının (sunucular, depolama, veritabanları, ağ, yazılım, analiz) internet ("bulut") üzerinden talep üzerine sunulduğu bir model dir. Kullanıcılar yerel donanım ve yazılım satın almak yerine, bu kaynakları bir hizmet olarak kiralar.</p>
<p><strong>Temel Faydaları:</strong></p>
<ul>
<li>Düşük başlangıç maliyeti (CapEx yerine OpEx)</li>
<li>Elastik ölçekleme (talebe göre kaynak artırma/azaltma)</li>
<li>Her yerden erişim</li>
<li>Otomatik güncelleme ve bakım</li>
<li>Yüksek erişilebilirlik ve felaket kurtarma</li>
</ul>
<p><strong>Örnekler:</strong> Amazon Web Services (AWS), Microsoft Azure, Google Cloud Platform (GCP)</p>`
      },
      {
        id: "q1_33",
        question: "Bulut bilişimin beş temel özelliğini açıklayınız.",
        answer: `<ol>
<li><strong>Talep Üzerine Self-Servis (On-Demand Self-Service):</strong> Kullanıcılar, servis sağlayıcısıyla insan etkileşimine gerek kalmadan, ihtiyaç duydukları kaynakları (sunucu, depolama) otomatik olarak temin edebilir.</li>
<li><strong>Geniş Ağ Erişimi (Broad Network Access):</strong> Kaynaklar ağ üzerinden erişilebilirdir ve standart mekanizmalar aracılığıyla farklı cihazlardan (telefon, tablet, dizüstü bilgisayar) kullanılabilir.</li>
<li><strong>Kaynak Havuzlama (Resource Pooling):</strong> Sağlayıcının kaynakları, çok kiracılı (multi-tenant) bir model kullanılarak birden fazla müşteriye hizmet verecek şekilde havuzlanır. Kaynaklar dinamik olarak atanır.</li>
<li><strong>Hızlı Esneklik (Rapid Elasticity):</strong> Kaynaklar elastik olarak temin edilip serbest bırakılabilir, bazı durumlarda otomatik olarak ölçeklendirilebilir. Kullanıcı için kaynaklar sınırsız görünür.</li>
<li><strong>Ölçülen Hizmet (Measured Service):</strong> Bulut sistemleri, hizmet türüne uygun ölçüm yaparak kaynak kullanımını otomatik olarak kontrol eder ve optimize eder. Kullanım izlenebilir, raporlanabilir ve faturalandırılabilir.</li>
</ol>`
      },
      {
        id: "q1_34",
        question: "Bulut bilişimin üç temel servis modelini açıklayınız.",
        answer: `<ol>
<li><strong>IaaS (Infrastructure as a Service - Hizmet Olarak Altyapı):</strong>
<ul>
<li>Sanal sunucular, depolama, ağ gibi temel altyapı kaynakları sağlanır</li>
<li>Kullanıcı işletim sistemi, uygulama ve verileri yönetir</li>
<li>Örnekler: AWS EC2, Azure Virtual Machines, Google Compute Engine</li>
</ul></li>
<li><strong>PaaS (Platform as a Service - Hizmet Olarak Platform):</strong>
<ul>
<li>Uygulama geliştirme ve dağıtım platformu sağlanır</li>
<li>Altyapı yönetimi sağlayıcıya aittir, kullanıcı sadece uygulama geliştirir</li>
<li>Örnekler: Google App Engine, Heroku, Azure App Service</li>
</ul></li>
<li><strong>SaaS (Software as a Service - Hizmet Olarak Yazılım):</strong>
<ul>
<li>Hazır yazılım uygulamaları internet üzerinden sunulur</li>
<li>Kullanıcı kurulum ve bakım yapmaz, sadece kullanır</li>
<li>Örnekler: Google Workspace, Microsoft 365, Salesforce, Dropbox</li>
</ul></li>
</ol>`
      },
      {
        id: "q1_35",
        question: "Bulut için dört ana dağıtım modelini karşılaştırınız ve kıyaslayınız.",
        answer: `<table>
<thead><tr><th>Özellik</th><th>Genel (Public)</th><th>Özel (Private)</th><th>Topluluk (Community)</th><th>Hibrit (Hybrid)</th></tr></thead>
<tbody>
<tr><td>Sahiplik</td><td>Bulut sağlayıcısı</td><td>Tek kuruluş</td><td>Kuruluş grubu</td><td>Karışık</td></tr>
<tr><td>Erişim</td><td>Herkese açık</td><td>Tek kuruluş</td><td>Ortak ilgi grubuna</td><td>Kontrollü</td></tr>
<tr><td>Maliyet</td><td>Düşük (paylaşımlı)</td><td>Yüksek</td><td>Orta (paylaşımlı)</td><td>Orta-Yüksek</td></tr>
<tr><td>Güvenlik</td><td>Standart</td><td>En yüksek</td><td>Yüksek</td><td>Esnek</td></tr>
<tr><td>Özelleştirme</td><td>Sınırlı</td><td>Tam</td><td>Orta</td><td>Yüksek</td></tr>
<tr><td>Ölçeklenebilirlik</td><td>Çok yüksek</td><td>Sınırlı</td><td>Orta</td><td>Yüksek</td></tr>
<tr><td>Örnek</td><td>AWS, Azure</td><td>Şirket içi bulut</td><td>Devlet kurumları bulutu</td><td>AWS + Özel DC</td></tr>
</tbody>
</table>`
      },
      {
        id: "q1_36",
        question: "Hizmet olarak veri ile hizmet olarak veritabanı arasındaki fark nedir?",
        answer: `<table>
<thead><tr><th>Özellik</th><th>DaaS (Data as a Service)</th><th>DBaaS (Database as a Service)</th></tr></thead>
<tbody>
<tr><td>Tanım</td><td>Verilerin internet üzerinden hizmet olarak sunulması</td><td>Veritabanı yazılımının bulut üzerinden hizmet olarak sunulması</td></tr>
<tr><td>Odak</td><td>Verinin kendisi (içerik)</td><td>Veritabanı platformu (araç)</td></tr>
<tr><td>Kullanıcı Yönetimi</td><td>Kullanıcı veriyi tüketir, yönetmez</td><td>Kullanıcı kendi verilerini yönetir ama altyapıyı yönetmez</td></tr>
<tr><td>Örnek</td><td>Hava durumu API'leri, finansal veri servisleri</td><td>Amazon RDS, Azure SQL Database, Google Cloud SQL</td></tr>
<tr><td>Bakım</td><td>Sağlayıcı veriyi günceller</td><td>Sağlayıcı altyapıyı yönetir, kullanıcı DB'yi yönetir</td></tr>
</tbody>
</table>`
      }
    ]
  },

  // ========== BÖLÜM 2: THE RELATIONAL MODEL ==========
  {
    id: "relational",
    title: "The Relational Model",
    icon: "🔗",
    questions: [
      {
        id: "q3_1",
        question: "İlişkisel veri modeli bağlamında şu kavramları tartışınız: İlişki, Öznitelik, Etki Alanı, Kayıt Düzeni, Kardinalite",
        answer: `<ul>
<li><strong>İlişki (Relation):</strong> Matematiksel olarak bir tablo yapısıdır. Satırlar (tuple) ve sütunlardan (attribute) oluşur. Her ilişki benzersiz bir isme sahiptir ve aynı yapıdaki kayıtları içerir.</li>
<li><strong>Öznitelik (Attribute):</strong> Bir ilişkideki (tablodaki) adlandırılmış sütundur. Her öznitelik, bir varlığın belirli bir özelliğini temsil eder. Örneğin: staffNo, fName, salary.</li>
<li><strong>Etki Alanı (Domain):</strong> Bir özniteliğin alabileceği geçerli değerler kümesidir. Örneğin, cinsiyet etki alanı {'M', 'F'} olabilir. Veri bütünlüğünü sağlamak için kullanılır.</li>
<li><strong>Kayıt Düzeni (Tuple):</strong> Bir ilişkideki tek bir satırdır. Her tuple, ilişkideki tüm öznitelikler için değer içerir. Gerçek dünyada bir varlık örneğini temsil eder.</li>
<li><strong>Kardinalite (Cardinality):</strong> Bir ilişkideki satır (tuple) sayısıdır. Kardinalite zamanla değişir (veri eklendikçe/silindikçe). Derece (degree) ise sütun sayısıdır.</li>
</ul>`
      },
      {
        id: "q3_2",
        question: "Matematiksel ilişkiler ile ilişkisel veri modelindeki ilişkiler arasındaki bağı açıklayınız.",
        answer: `<p>İlişkisel model, matematiksel küme teorisi ve ilişki kavramına dayanır.</p>
<p><strong>Matematiksel İlişki:</strong> D1, D2, ..., Dn etki alanları verildiğinde, bir R ilişkisi bu etki alanlarının Kartezyen çarpımının bir alt kümesidir:</p>
<p><code>R ⊆ D1 × D2 × ... × Dn</code></p>
<p><strong>İlişkisel Modelde:</strong></p>
<ul>
<li>Her tablo bir <strong>ilişki</strong> olarak tanımlanır</li>
<li>Her sütun bir <strong>etki alanından</strong> değer alır</li>
<li>Her satır, etki alanlarından seçilmiş değerlerin bir <strong>tuple</strong>'ıdır</li>
<li>Tablo, Kartezyen çarpımın anlamlı bir alt kümesidir</li>
</ul>
<p><strong>Örnek:</strong> Cinsiyet = {M, F} ve Pozisyon = {Müdür, Analist} ise, Kartezyen çarpım = {(M,Müdür), (M,Analist), (F,Müdür), (F,Analist)}. Gerçek veriler bu çarpımın bir alt kümesidir.</p>`
      },
      {
        id: "q3_3",
        question: "Bir ilişkinin özelliklerini tartışınız.",
        answer: `<ol>
<li><strong>Benzersiz İsim:</strong> Her ilişkinin (tablonun) veritabanı içinde benzersiz bir adı vardır.</li>
<li><strong>Atomik Değerler:</strong> Her hücre (öznitelik-tuple kesişimi) tek bir atomik (bölünmez) değer içerir. Çok değerli veya bileşik öznitelikler yoktur (1NF).</li>
<li><strong>Benzersiz Öznitelik İsimleri:</strong> Bir ilişki içindeki her özniteliğin adı benzersizdir.</li>
<li><strong>Öznitelik Sırasız:</strong> Özniteliklerin (sütunların) sırası önemli değildir.</li>
<li><strong>Tuple Sırasız:</strong> Tuple'ların (satırların) sırası önemli değildir.</li>
<li><strong>Benzersiz Tuple'lar:</strong> Bir ilişkide iki aynı tuple bulunamaz (her satır benzersizdir).</li>
<li><strong>Aynı Etki Alanı:</strong> Bir sütundaki tüm değerler aynı etki alanından gelir.</li>
</ol>`
      },
      {
        id: "q3_4",
        question: "Aday anahtarlar, birincil anahtar ve yabancı anahtar kavramlarını açıklayınız.",
        answer: `<p><strong>Aday Anahtar (Candidate Key):</strong> Bir ilişkideki her tuple'ı benzersiz olarak tanımlayabilen minimal öznitelik kümesidir. Bir ilişkide birden fazla aday anahtar olabilir.</p>
<p><strong>Birincil Anahtar (Primary Key):</strong> Aday anahtarlar arasından seçilen ve her tuple'ı benzersiz olarak tanımlamak için kullanılan anahtardır. NULL değer alamaz. Her ilişkide yalnızca bir birincil anahtar bulunur.</p>
<p><strong>Yabancı Anahtar (Foreign Key):</strong> Bir ilişkideki öznitelik veya öznitelik kümesi olup, başka bir ilişkinin birincil anahtarına (veya aday anahtarına) referans verir. İlişkiler arasında bağlantı kurar.</p>
<p><strong>Örnek:</strong></p>
<pre><code>Staff(staffNo, fName, lName, branchNo)
Branch(branchNo, street, city)

-- staffNo: Staff tablosunun birincil anahtarı
-- branchNo: Branch tablosunun birincil anahtarı
-- Staff.branchNo: Yabancı anahtar (Branch.branchNo'ya referans verir)</code></pre>`
      },
      {
        id: "q3_5",
        question: "İlişkisel model için iki temel bütünlük kuralını tanımlayınız.",
        answer: `<ol>
<li><strong>Varlık Bütünlüğü (Entity Integrity):</strong>
<p>Bir temel ilişkide (base relation), birincil anahtar özniteliği NULL değer alamaz.</p>
<p><em>Gerekçe:</em> Birincil anahtar her tuple'ı benzersiz olarak tanımlar. NULL değer, tanımlanamayan bir kayıt anlamına gelir ki bu ilişkisel modelin temel ilkesine aykırıdır.</p>
</li>
<li><strong>Referans Bütünlüğü (Referential Integrity):</strong>
<p>Eğer bir ilişkide yabancı anahtar varsa, yabancı anahtarın değeri ya NULL olmalı ya da referans verilen ilişkinin birincil anahtarında mevcut bir değerle eşleşmelidir.</p>
<p><em>Gerekçe:</em> Var olmayan bir kayda referans vermek tutarsızlığa yol açar. Örneğin, bir çalışanın var olmayan bir departmana atanması anlamlı değildir.</p>
</li>
</ol>
<p>Bu kuralların uygulanması, veritabanındaki verilerin tutarlılığını ve geçerliliğini garanti eder.</p>`
      },
      {
        id: "q3_6",
        question: "\"Görünümleri\" tanımlayınız. Veritabanı yaklaşımında neden önemlidirler?",
        answer: `<p><strong>Görünüm (View):</strong> Bir veya daha fazla temel tablodan (base relation) türetilmiş sanal bir tablodur. Fiziksel olarak saklanmaz; her erişildiğinde tanımlayan sorgu yeniden çalıştırılır.</p>
<pre><code>CREATE VIEW LondonStaff AS
SELECT staffNo, fName, lName, position, salary
FROM Staff
WHERE branchNo IN (SELECT branchNo FROM Branch WHERE city = 'London');</code></pre>
<p><strong>Önemi:</strong></p>
<ul>
<li><strong>Güvenlik:</strong> Hassas sütunları gizleyerek kısıtlı erişim sağlar</li>
<li><strong>Basitlik:</strong> Karmaşık sorguları basit tablo erişimine dönüştürür</li>
<li><strong>Özelleştirme:</strong> Farklı kullanıcılara farklı veri perspektifleri sunar</li>
<li><strong>Veri Bağımsızlığı:</strong> Temel tablolardaki değişiklikleri kullanıcılardan gizler</li>
<li><strong>Bütünlük:</strong> WITH CHECK OPTION ile güncelleme kısıtlamaları uygulanabilir</li>
</ul>`
      },
      {
        id: "q3_7",
        question: "Hotel şemasındaki yabancı anahtarları tanımlayınız. Referans bütünlüğü kurallarının nasıl geçerli olduğunu açıklayınız.",
        answer: `<p><strong>Şema:</strong></p>
<pre><code>Hotel (hotelNo, hotelName, city)
Room (roomNo, hotelNo, type, price)
Booking (hotelNo, guestNo, dateFrom, dateTo, roomNo)
Guest (guestNo, guestName, guestAddress)</code></pre>
<p><strong>Yabancı Anahtarlar:</strong></p>
<ul>
<li><strong>Room.hotelNo</strong> → Hotel.hotelNo referans verir</li>
<li><strong>Booking.hotelNo</strong> → Hotel.hotelNo referans verir</li>
<li><strong>Booking.guestNo</strong> → Guest.guestNo referans verir</li>
<li><strong>Booking.roomNo</strong> → Room.roomNo referans verir (hotelNo ile birlikte)</li>
</ul>
<p><strong>Referans Bütünlüğü Kuralları:</strong></p>
<ul>
<li>Room tablosuna eklenecek bir kaydın hotelNo değeri, Hotel tablosunda mevcut olmalıdır</li>
<li>Booking tablosuna eklenecek bir kaydın hotelNo'su Hotel'de, guestNo'su Guest'te mevcut olmalıdır</li>
<li>Hotel tablosundan bir kayıt silinmek istendiğinde, ilgili Room ve Booking kayıtları kontrol edilmelidir (CASCADE, RESTRICT veya SET NULL)</li>
<li>Guest tablosundan bir kayıt silinmek istendiğinde, ilgili Booking kayıtları kontrol edilmelidir</li>
</ul>`
      },
      {
        id: "q3_8",
        question: "Hotel şeması için ilişkisel bütünlük kurallarına uyan örnek tablolar üretiniz.",
        answer: `<pre><code>-- Hotel Tablosu
INSERT INTO Hotel VALUES ('H001', 'Grosvenor Hotel', 'London');
INSERT INTO Hotel VALUES ('H002', 'Hilton Hotel', 'Paris');
INSERT INTO Hotel VALUES ('H003', 'Grand Hotel', 'Istanbul');

-- Guest Tablosu
INSERT INTO Guest VALUES ('G001', 'John Smith', '12 Oak St, London');
INSERT INTO Guest VALUES ('G002', 'Jane Doe', '5 Elm Ave, Paris');
INSERT INTO Guest VALUES ('G003', 'Ahmet Yılmaz', 'Ankara Cad. 10, İstanbul');

-- Room Tablosu
INSERT INTO Room VALUES (101, 'H001', 'single', 30.00);
INSERT INTO Room VALUES (102, 'H001', 'double', 55.00);
INSERT INTO Room VALUES (201, 'H002', 'family', 80.00);

-- Booking Tablosu
INSERT INTO Booking VALUES ('H001', 'G001', '2024-08-01', '2024-08-05', 101);
INSERT INTO Booking VALUES ('H001', 'G002', '2024-08-10', '2024-08-15', 102);
INSERT INTO Booking VALUES ('H002', 'G003', '2024-09-01', '2024-09-03', 201);</code></pre>
<p><strong>Genel Kısıtlamalar:</strong></p>
<ul>
<li>price > 0 olmalıdır</li>
<li>dateTo > dateFrom olmalıdır</li>
<li>type IN ('single', 'double', 'family') olmalıdır</li>
<li>Aynı oda aynı tarihlerde iki kez rezerve edilememelidir</li>
</ul>`
      }
    ]
  },

  // ========== BÖLÜM 3: RELATIONAL ALGEBRA AND RELATIONAL CALCULUS ==========
  {
    id: "relational-algebra",
    title: "Relational Algebra and Relational Calculus",
    icon: "🧮",
    questions: [
      {
        id: "q4_1",
        question: "Yordamsal ve yordamsal olmayan dil arasındaki fark nedir? İlişkisel cebir ve ilişkisel hesaplamayı nasıl sınıflandırırsınız?",
        answer: `<table>
<thead><tr><th>Özellik</th><th>Yordamsal (Procedural)</th><th>Yordamsal Olmayan (Non-Procedural)</th></tr></thead>
<tbody>
<tr><td>Tanım</td><td>Ne yapılacağını VE nasıl yapılacağını belirtir</td><td>Sadece ne istendiğini belirtir</td></tr>
<tr><td>Odak</td><td>İşlem adımları ve sırası</td><td>Sonuç tanımı</td></tr>
<tr><td>Örnek</td><td>İlişkisel Cebir</td><td>İlişkisel Hesap</td></tr>
</tbody>
</table>
<p><strong>İlişkisel Cebir:</strong> Yordamsal bir dildir. İşlemleri adım adım belirtir (seçim yap, projeksiyon uygula, birleştir...).</p>
<p><strong>İlişkisel Hesap:</strong> Yordamsal olmayan bir dildir. Sadece istenen sonucu tanımlar, nasıl elde edileceğini belirtmez. İki türü vardır: Tuple ilişkisel hesap ve Domain ilişkisel hesap.</p>`
      },
      {
        id: "q4_2",
        question: "Tanımlama grubu ilişkisel hesabı ve Alan adı ilişkisel hesabını açıklayınız.",
        answer: `<p><strong>Tanımlama Grubu İlişkisel Hesabı (Tuple Relational Calculus - TRC):</strong></p>
<ul>
<li>Değişkenler tuple (satır) üzerinde tanımlanır</li>
<li>Genel form: {T | P(T)} — P koşulunu sağlayan T tuple'larının kümesi</li>
<li>Örnek: {S | Staff(S) ∧ S.salary > 10000} — Maaşı 10000'den fazla olan tüm personel</li>
</ul>
<p><strong>Alan Adı İlişkisel Hesabı (Domain Relational Calculus - DRC):</strong></p>
<ul>
<li>Değişkenler etki alanı (alan/sütun) değerleri üzerinde tanımlanır</li>
<li>Genel form: {<x1, x2, ...> | P(x1, x2, ...)} — P koşulunu sağlayan değer kombinasyonları</li>
<li>Örnek: {<sN, fN> | (∃pos)(∃sal) Staff(sN, fN, pos, sal) ∧ sal > 10000}</li>
</ul>`
      },
      {
        id: "q4_3",
        question: "Beş temel ilişkisel cebir işlemini tanımlayınız. Join, Intersection ve Division işlemlerini bu beş temel işlem açısından tanımlayınız.",
        answer: `<p><strong>Beş Temel İşlem:</strong></p>
<ol>
<li><strong>Seçim (Selection - σ):</strong> Belirli koşulu sağlayan satırları seçer. σ<sub>koşul</sub>(R)</li>
<li><strong>Projeksiyon (Projection - π):</strong> Belirli sütunları seçer. π<sub>sütunlar</sub>(R)</li>
<li><strong>Kartezyen Çarpım (Cartesian Product - ×):</strong> İki ilişkinin tüm olası kombinasyonlarını üretir. R × S</li>
<li><strong>Birleşim (Union - ∪):</strong> İki uyumlu ilişkinin tüm tuple'larını birleştirir. R ∪ S</li>
<li><strong>Fark (Difference - −):</strong> Birinci ilişkide olup ikincide olmayan tuple'ları verir. R − S</li>
</ol>
<p><strong>Türetilmiş İşlemler:</strong></p>
<ul>
<li><strong>Join (Birleştirme):</strong> R ⋈<sub>koşul</sub> S = σ<sub>koşul</sub>(R × S) — Kartezyen çarpım + seçim</li>
<li><strong>Intersection (Kesişim):</strong> R ∩ S = R − (R − S) — Fark kullanarak</li>
<li><strong>Division (Bölme):</strong> R ÷ S — Projeksiyon, Kartezyen çarpım ve fark kullanılarak tanımlanır:
<br>R ÷ S = π<sub>R-S</sub>(R) − π<sub>R-S</sub>((π<sub>R-S</sub>(R) × S) − R)</li>
</ul>`
      },
      {
        id: "q4_4",
        question: "Beş Join işlemi arasındaki farkları tartışınız: Theta join, Equijoin, Natural join, Outer join ve Semijoin.",
        answer: `<table>
<thead><tr><th>Join Türü</th><th>Açıklama</th><th>Örnek</th></tr></thead>
<tbody>
<tr><td><strong>Theta Join (θ-Join)</strong></td><td>Genel koşullu birleştirme. Koşul herhangi bir karşılaştırma operatörü olabilir (>, <, ≥, ≤, =, ≠)</td><td>R ⋈<sub>R.a > S.b</sub> S</td></tr>
<tr><td><strong>Equijoin</strong></td><td>Theta join'in özel hali, sadece eşitlik (=) koşulu kullanılır. Sonuçta eşleşen sütunlar tekrarlanır</td><td>R ⋈<sub>R.a = S.b</sub> S</td></tr>
<tr><td><strong>Natural Join</strong></td><td>Equijoin'in özel hali. Aynı isimdeki sütunlar üzerinden otomatik eşitlik. Tekrarlı sütunlar çıkarılır</td><td>R ⋈ S</td></tr>
<tr><td><strong>Outer Join</strong></td><td>Eşleşmeyen satırları da sonuca dahil eder (NULL ile). Left, Right ve Full olmak üzere üç türü vardır</td><td>R ⟕ S (left), R ⟖ S (right), R ⟗ S (full)</td></tr>
<tr><td><strong>Semijoin</strong></td><td>İkinci ilişkiyle eşleşen ilk ilişkinin satırlarını döndürür. Sadece ilk tablonun sütunları görünür</td><td>R ⋉ S = π<sub>R</sub>(R ⋈ S)</td></tr>
</tbody>
</table>`
      },
      {
        id: "q4_5",
        question: "Theta ve Equal join arasındaki ilişkiyi açıklayınız.",
        answer: `<p><strong>Theta Join:</strong> İki ilişkiyi herhangi bir karşılaştırma operatörü (θ) kullanarak birleştiren genel bir join işlemidir. θ operatörü: =, ≠, <, >, ≤, ≥ olabilir.</p>
<p><strong>Equijoin:</strong> Theta join'in <em>özel bir hali</em>dir. θ operatörü olarak yalnızca eşitlik (=) kullanılır.</p>
<p><strong>İlişki:</strong></p>
<ul>
<li>Her Equijoin bir Theta Join'dir, ancak her Theta Join bir Equijoin değildir</li>
<li>Equijoin ⊂ Theta Join (alt küme ilişkisi)</li>
<li>Equijoin sonucunda eşleşen sütunlar çift olarak görünür</li>
<li>Natural Join = Equijoin − tekrarlı sütunlar (aynı isimli sütunlardan biri çıkarılır)</li>
</ul>
<pre><code>-- Theta Join: R.price > S.budget
-- Equijoin:   R.deptNo = S.deptNo (θ = eşitlik)
-- Natural Join: R ⋈ S (otomatik aynı isimli sütunlarda eşitlik)</code></pre>`
      },
      {
        id: "q4_6",
        question: "Hem TRC hem de DRC'de formülün yapısını tanımlayınız.",
        answer: `<p><strong>Tuple Relational Calculus (TRC) Formül Yapısı:</strong></p>
<pre><code>{T1.A1, T2.A2, ... | COND(T1, T2, ...)}</code></pre>
<ul>
<li>T1, T2: Tuple değişkenleri</li>
<li>A1, A2: Öznitelikler</li>
<li>COND: Atom formüller ve mantıksal bağlaçlardan oluşan koşul</li>
<li>Atom: R(T), T.A θ S.B, T.A θ sabit</li>
<li>Bağlaçlar: ∧ (AND), ∨ (OR), ¬ (NOT), ∃ (varoluşsal), ∀ (evrensel)</li>
</ul>
<p><strong>Domain Relational Calculus (DRC) Formül Yapısı:</strong></p>
<pre><code>{x1, x2, ... | COND(x1, x2, ...)}</code></pre>
<ul>
<li>x1, x2: Domain (alan) değişkenleri</li>
<li>COND: Atom formüller ve mantıksal bağlaçlardan oluşan koşul</li>
<li>Atom: R(x1, x2, ...), x θ y, x θ sabit</li>
<li>Bağlaçlar: ∧ (AND), ∨ (OR), ¬ (NOT), ∃ (varoluşsal), ∀ (evrensel)</li>
</ul>`
      },
      {
        id: "q4_7",
        question: "Varoluşsal ve evrensel nicelik belirteçler arasındaki fark nedir?",
        answer: `<table>
<thead><tr><th>Özellik</th><th>Varoluşsal (∃)</th><th>Evrensel (∀)</th></tr></thead>
<tbody>
<tr><td>Sembol</td><td>∃ (exists)</td><td>∀ (for all)</td></tr>
<tr><td>Anlam</td><td>"En az bir tane var"</td><td>"Hepsi için geçerli"</td></tr>
<tr><td>Koşul</td><td>En az bir tuple koşulu sağlarsa TRUE</td><td>Tüm tuple'lar koşulu sağlarsa TRUE</td></tr>
</tbody>
</table>
<p><strong>Örnekler:</strong></p>
<pre><code>-- Varoluşsal: Londra'da en az bir oteli olan konukları bul
{G.guestName | Guest(G) ∧ (∃B)(Booking(B) ∧ B.guestNo = G.guestNo 
  ∧ (∃H)(Hotel(H) ∧ H.hotelNo = B.hotelNo ∧ H.city = 'London'))}

-- Evrensel: Tüm otellerde konaklayan konukları bul
{G.guestName | Guest(G) ∧ (∀H)(Hotel(H) → 
  (∃B)(Booking(B) ∧ B.guestNo = G.guestNo ∧ B.hotelNo = H.hotelNo))}</code></pre>`
      },
      {
        id: "q4_8",
        question: "Hotel şeması için: Tüm hotelleri listeleyiniz / Gecelik 20£ altında tek kişilik odalar / Tüm misafirlerin adları ve şehirleri (İlişkisel Cebir, TRC, DRC)",
        answer: `<p><strong>a) Tüm hotelleri listeleyiniz:</strong></p>
<pre><code>-- İlişkisel Cebir:
Hotel

-- TRC:
{H | Hotel(H)}

-- DRC:
{&lt;hNo, hName, c&gt; | Hotel(hNo, hName, c)}</code></pre>

<p><strong>b) Gecelik 20£ altında bir fiyat ile tüm tek kişilik odaları listeleyiniz:</strong></p>
<pre><code>-- İlişkisel Cebir:
σ type='single' ∧ price<20 (Room)

-- TRC:
{R | Room(R) ∧ R.type = 'single' ∧ R.price < 20}

-- DRC:
{&lt;rNo, hNo, t, p&gt; | Room(rNo, hNo, t, p) ∧ t = 'single' ∧ p < 20}</code></pre>

<p><strong>c) Tüm misafirlerin adlarını ve şehirlerini listeleyiniz:</strong></p>
<pre><code>-- İlişkisel Cebir:
π guestName, guestAddress (Guest)

-- TRC:
{G.guestName, G.guestAddress | Guest(G)}

-- DRC:
{&lt;gName, gAddr&gt; | (∃gNo)(Guest(gNo, gName, gAddr))}</code></pre>`
      },
      {
        id: "q4_9",
        question: "Grosvenor Hotel'deki tüm odaların fiyatını ve türünü / Grosvenor Hotel'de kalan misafirler / Oda doluysa misafir adı dahil odalar / Misafir bilgileri listesi",
        answer: `<p><strong>a) Grosvenor Hotel'deki tüm odaların fiyatını ve türünü:</strong></p>
<pre><code>-- İlişkisel Cebir:
π type, price (σ hotelName='Grosvenor Hotel' (Hotel ⋈ Room))

-- TRC:
{R.type, R.price | Room(R) ∧ (∃H)(Hotel(H) ∧ H.hotelNo = R.hotelNo 
  ∧ H.hotelName = 'Grosvenor Hotel')}</code></pre>

<p><strong>b) Grosvenor Hotel'de kalan tüm misafirleri:</strong></p>
<pre><code>-- İlişkisel Cebir:
π guestName (σ hotelName='Grosvenor Hotel' (Hotel ⋈ Booking ⋈ Guest))

-- TRC:
{G.guestName | Guest(G) ∧ (∃B)(∃H)(Booking(B) ∧ Hotel(H) 
  ∧ B.guestNo = G.guestNo ∧ B.hotelNo = H.hotelNo 
  ∧ H.hotelName = 'Grosvenor Hotel')}</code></pre>

<p><strong>c) Grosvenor Hotel odaları (doluysa misafir adı dahil):</strong></p>
<pre><code>-- İlişkisel Cebir (Left Outer Join):
π roomNo, type, price, guestName (
  σ hotelName='Grosvenor Hotel' (Hotel ⋈ Room) ⟕ (Booking ⋈ Guest)
)</code></pre>

<p><strong>d) Grosvenor Hotel misafir bilgileri:</strong></p>
<pre><code>-- İlişkisel Cebir:
π guestNo, guestName, guestAddress (
  σ hotelName='Grosvenor Hotel' (Hotel ⋈ Booking ⋈ Guest)
)</code></pre>`
      },
      {
        id: "q4_10",
        question: "İlişkisel cebiri kullanarak, 1990'dan sonra doğan IT ve planlama departmanlarından tüm çalışanların raporunu oluşturun.",
        answer: `<pre><code>-- Employee ve Department şeması kullanılarak:
-- Employee (empNo, fName, lName, address, DOB, sex, position, deptNo)
-- Department (deptNo, deptName, mgrEmpNo)

σ DOB > '1990-01-01' (
  Employee ⋈ (σ deptName='IT' ∨ deptName='Planning' (Department))
)

-- Alternatif yazım:
σ DOB > '1990-01-01' ∧ (deptName='IT' ∨ deptName='Planning') (Employee ⋈ Department)</code></pre>`
      }
    ]
  },

  // ========== BÖLÜM 4: SQL: DATA MANIPULATION ==========
  {
    id: "sql-dml",
    title: "SQL: Data Manipulation",
    icon: "💾",
    questions: [
      {
        id: "q5_1",
        question: "Dört temel SQL veri işleme dili (DML) deyimini kısaca tanımlayınız.",
        answer: `<ol>
<li><strong>SELECT:</strong> Veritabanından veri sorgulamak ve almak için kullanılır. Bir veya daha fazla tablodan belirli sütun ve satırları getirir.
<pre><code>SELECT column1, column2 FROM table WHERE condition;</code></pre></li>
<li><strong>INSERT:</strong> Tabloya yeni satırlar eklemek için kullanılır.
<pre><code>INSERT INTO table (col1, col2) VALUES (val1, val2);</code></pre></li>
<li><strong>UPDATE:</strong> Tablodaki mevcut satırların değerlerini değiştirmek için kullanılır.
<pre><code>UPDATE table SET col1 = val1 WHERE condition;</code></pre></li>
<li><strong>DELETE:</strong> Tablodan satır silmek için kullanılır.
<pre><code>DELETE FROM table WHERE condition;</code></pre></li>
</ol>`
      },
      {
        id: "q5_2",
        question: "UPDATE ve DELETE deyimlerinde WHERE maddesinin önemini açıklayınız.",
        answer: `<p>WHERE maddesi, UPDATE ve DELETE işlemlerinde <strong>kritik öneme</strong> sahiptir:</p>
<ul>
<li><strong>WHERE olmadan UPDATE:</strong> Tablodaki <em>tüm satırlar</em> güncellenir — istenmeyen toplu değişiklik!</li>
<li><strong>WHERE olmadan DELETE:</strong> Tablodaki <em>tüm satırlar</em> silinir — veri kaybı!</li>
</ul>
<pre><code>-- TEHLİKELİ: Tüm çalışanların maaşını değiştirir!
UPDATE Employee SET salary = 5000;

-- GÜVENLİ: Sadece E001 numaralı çalışanın maaşını değiştirir
UPDATE Employee SET salary = 5000 WHERE empNo = 'E001';

-- TEHLİKELİ: Tüm kayıtları siler!
DELETE FROM Employee;

-- GÜVENLİ: Sadece belirli çalışanı siler
DELETE FROM Employee WHERE empNo = 'E001';</code></pre>
<p>Bu nedenle, UPDATE ve DELETE işlemlerinde WHERE maddesi dikkatle yazılmalı ve önce SELECT ile test edilmelidir.</p>`
      },
      {
        id: "q5_3",
        question: "SELECT deyimindeki cümlelerin her birinin işlevini açıklayınız.",
        answer: `<pre><code>SELECT [DISTINCT] column_list    -- Hangi sütunlar getirilecek
FROM table_list                  -- Hangi tablolardan
[WHERE condition]                -- Satır filtreleme koşulu
[GROUP BY column_list]           -- Gruplama
[HAVING condition]               -- Grup filtreleme koşulu
[ORDER BY column_list [ASC|DESC]] -- Sıralama</code></pre>
<ul>
<li><strong>SELECT:</strong> Sonuçta görünecek sütunları belirler. DISTINCT tekrarlı satırları eler. * tüm sütunları getirir.</li>
<li><strong>FROM:</strong> Verilerin çekileceği tablo(lar)ı belirtir. Birden fazla tablo JOIN ile birleştirilebilir.</li>
<li><strong>WHERE:</strong> Satır düzeyinde filtreleme yapar. Toplama fonksiyonları kullanılamaz.</li>
<li><strong>GROUP BY:</strong> Satırları belirli sütun(lar)a göre gruplar. Toplama fonksiyonları ile kullanılır.</li>
<li><strong>HAVING:</strong> GROUP BY sonrası gruplara filtre uygular. Toplama fonksiyonları kullanılabilir.</li>
<li><strong>ORDER BY:</strong> Sonuçları sıralar. ASC (artan, varsayılan) veya DESC (azalan).</li>
</ul>
<p><strong>Kısıtlamalar:</strong> SELECT'te toplama fonksiyonu kullanılıyorsa, toplama dışı sütunlar GROUP BY'da olmalıdır. HAVING sadece GROUP BY ile birlikte kullanılır.</p>`
      },
      {
        id: "q5_4",
        question: "Toplama işlevlerinin kullanım kısıtlamaları ve NULL'ların etkisi nedir?",
        answer: `<p><strong>Toplama İşlevleri:</strong> COUNT, SUM, AVG, MIN, MAX</p>
<p><strong>Kısıtlamalar:</strong></p>
<ul>
<li>WHERE maddesinde toplama fonksiyonu kullanılamaz (HAVING kullanılmalı)</li>
<li>Toplama fonksiyonları iç içe kullanılamaz (bazı VTYS'lerde)</li>
<li>SELECT'te toplama ve normal sütun karışık kullanılıyorsa GROUP BY zorunludur</li>
<li>SUM ve AVG sadece sayısal alanlarda kullanılabilir</li>
</ul>
<p><strong>NULL'ların Etkisi:</strong></p>
<ul>
<li><strong>COUNT(*):</strong> NULL dahil tüm satırları sayar</li>
<li><strong>COUNT(column):</strong> NULL olmayan değerleri sayar</li>
<li><strong>SUM, AVG:</strong> NULL değerleri yok sayar</li>
<li><strong>MIN, MAX:</strong> NULL değerleri yok sayar</li>
<li>Tüm değerler NULL ise, COUNT(*) hariç tüm fonksiyonlar NULL döndürür</li>
</ul>`
      },
      {
        id: "q5_5",
        question: "İki SQL sorgusunun sonuçları nasıl birleştirilebilir? INTERSECT ve EXCEPT farkı?",
        answer: `<p><strong>UNION:</strong> İki sorgunun sonuçlarını birleştirir (tekrarlı satırları eler). UNION ALL tekrarlıları korur.</p>
<p><strong>INTERSECT:</strong> Her iki sorguda da bulunan ortak satırları döndürür (kesişim).</p>
<p><strong>EXCEPT (MINUS):</strong> İlk sorguda olup ikincide olmayan satırları döndürür (fark).</p>
<pre><code>-- UNION: Londra veya Paris'teki tüm oteller
SELECT hotelName FROM Hotel WHERE city = 'London'
UNION
SELECT hotelName FROM Hotel WHERE city = 'Paris';

-- INTERSECT: Hem tek hem çift oda bulunan oteller
SELECT hotelNo FROM Room WHERE type = 'single'
INTERSECT
SELECT hotelNo FROM Room WHERE type = 'double';

-- EXCEPT: Rezervasyonu olmayan misafirler
SELECT guestNo FROM Guest
EXCEPT
SELECT guestNo FROM Booking;</code></pre>
<p><strong>Kural:</strong> Birleştirilen sorguların sütun sayısı ve veri tipleri uyumlu olmalıdır.</p>`
      },
      {
        id: "q5_6",
        question: "Üç alt sorgu türünü ayırt ediniz.",
        answer: `<ol>
<li><strong>Skaler Alt Sorgu (Scalar Subquery):</strong> Tek bir değer (tek satır, tek sütun) döndürür. Karşılaştırma operatörleriyle kullanılır.
<pre><code>SELECT hotelName FROM Hotel
WHERE hotelNo = (SELECT hotelNo FROM Room WHERE roomNo = 101);</code></pre></li>
<li><strong>Satır Alt Sorgu (Row Subquery):</strong> Tek bir satır (birden fazla sütun) döndürür.
<pre><code>SELECT * FROM Room
WHERE (type, price) = (SELECT type, MAX(price) FROM Room GROUP BY type LIMIT 1);</code></pre></li>
<li><strong>Tablo Alt Sorgu (Table Subquery):</strong> Birden fazla satır ve sütun döndürür. IN, ANY, ALL, EXISTS ile kullanılır.
<pre><code>SELECT guestName FROM Guest
WHERE guestNo IN (SELECT guestNo FROM Booking WHERE hotelNo = 'H001');</code></pre></li>
</ol>
<p><strong>Önemi:</strong> Alt sorgunun döndüreceği sonucun yapısını bilmek, doğru operatörü seçmek için gereklidir. Skaler sonuç bekleyen yere tablo alt sorgusu koymak hata verir.</p>`
      },
      {
        id: "q5_7",
        question: "Hotel şeması - Basit sorgular: Tüm oteller, Londra otelleri, Londra konukları, Çift/Aile odaları, Tarih belirtilmemiş rezervasyonlar",
        answer: `<pre><code>-- 1. Tüm otellerin bütün ayrıntılarını listeleyiniz.
SELECT * FROM Hotel;

-- 2. Londra'daki tüm otellerin bütün ayrıntılarını listeleyiniz.
SELECT * FROM Hotel WHERE city = 'London';

-- 3. Londra'da yaşayan tüm konukların adlarını ve adreslerini 
--    alfabetik olarak sıralayınız.
SELECT guestName, guestAddress 
FROM Guest 
WHERE guestAddress LIKE '%London%'
ORDER BY guestName ASC;

-- 4. Artan fiyat sırasına göre gecelik 40.00 £ altında 
--    tüm çift kişilik veya aile odalarını listeleyiniz.
SELECT * FROM Room 
WHERE (type = 'double' OR type = 'family') AND price < 40
ORDER BY price ASC;

-- 5. Tarih belirtilmemiş olan rezervasyonları listeleyiniz.
SELECT * FROM Booking WHERE dateTo IS NULL;</code></pre>`
      },
      {
        id: "q5_8",
        question: "Hotel şeması - Toplama işlevleri: Kaç otel var, Ortalama ücret, Çift oda geliri, Ağustos konuk sayısı",
        answer: `<pre><code>-- 1. Kaç tane hotel var?
SELECT COUNT(*) AS hotelCount FROM Hotel;

-- 2. Bir oda için ortalama ücret nedir?
SELECT AVG(price) AS averagePrice FROM Room;

-- 3. Tüm çift kişilik odalardan gecelik toplam gelir nedir?
SELECT SUM(price) AS totalDoubleRevenue 
FROM Room 
WHERE type = 'double';

-- 4. Ağustos ayı için kaç farklı konuk rezervasyon yaptı?
SELECT COUNT(DISTINCT guestNo) AS augustGuests
FROM Booking
WHERE MONTH(dateFrom) = 8 OR MONTH(dateTo) = 8;
-- Alternatif:
-- WHERE dateFrom BETWEEN '2024-08-01' AND '2024-08-31';</code></pre>`
      },
      {
        id: "q5_9",
        question: "Hotel şeması - Alt sorgular ve birleştirmeler: Grosvenor fiyat/tür, Grosvenor misafirleri, Oda detayları, Bugünkü gelir, Boş odalar, Kayıp gelir",
        answer: `<pre><code>-- 1. Grosvenor Hotel'deki tüm odaların fiyatını ve türünü
SELECT r.type, r.price 
FROM Room r JOIN Hotel h ON r.hotelNo = h.hotelNo 
WHERE h.hotelName = 'Grosvenor Hotel';

-- 2. Şu anda Grosvenor Hotel'de kalan tüm misafirler
SELECT g.guestName 
FROM Guest g 
  JOIN Booking b ON g.guestNo = b.guestNo
  JOIN Hotel h ON b.hotelNo = h.hotelNo
WHERE h.hotelName = 'Grosvenor Hotel'
  AND GETDATE() BETWEEN b.dateFrom AND b.dateTo;

-- 3. Grosvenor Hotel odaları (doluysa misafir adı dahil)
SELECT r.roomNo, r.type, r.price, g.guestName
FROM Room r 
  JOIN Hotel h ON r.hotelNo = h.hotelNo
  LEFT JOIN Booking b ON r.roomNo = b.roomNo 
    AND r.hotelNo = b.hotelNo 
    AND GETDATE() BETWEEN b.dateFrom AND b.dateTo
  LEFT JOIN Guest g ON b.guestNo = g.guestNo
WHERE h.hotelName = 'Grosvenor Hotel';

-- 4. Grosvenor Hotel bugünkü gelir
SELECT SUM(r.price) AS todayRevenue
FROM Room r 
  JOIN Hotel h ON r.hotelNo = h.hotelNo
  JOIN Booking b ON r.roomNo = b.roomNo AND r.hotelNo = b.hotelNo
WHERE h.hotelName = 'Grosvenor Hotel'
  AND GETDATE() BETWEEN b.dateFrom AND b.dateTo;

-- 5. Grosvenor Hotel'de şu anda kullanılmayan odalar
SELECT r.* FROM Room r 
  JOIN Hotel h ON r.hotelNo = h.hotelNo
WHERE h.hotelName = 'Grosvenor Hotel'
  AND r.roomNo NOT IN (
    SELECT b.roomNo FROM Booking b 
    WHERE b.hotelNo = h.hotelNo 
    AND GETDATE() BETWEEN b.dateFrom AND b.dateTo
  );

-- 6. Grosvenor Hotel'deki boş odalardan kaybedilen gelir
SELECT SUM(r.price) AS lostRevenue
FROM Room r 
  JOIN Hotel h ON r.hotelNo = h.hotelNo
WHERE h.hotelName = 'Grosvenor Hotel'
  AND r.roomNo NOT IN (
    SELECT b.roomNo FROM Booking b 
    WHERE b.hotelNo = h.hotelNo 
    AND GETDATE() BETWEEN b.dateFrom AND b.dateTo
  );</code></pre>`
      },
      {
        id: "q5_10",
        question: "Hotel şeması - Gruplandırma: Her oteldeki oda sayısı, Londra oda sayısı, Ağustos ort. rezervasyon, En çok rezerve oda tipi, Boş oda kayıp gelir",
        answer: `<pre><code>-- 1. Her oteldeki oda sayısını listeleyiniz.
SELECT h.hotelNo, h.hotelName, COUNT(r.roomNo) AS roomCount
FROM Hotel h JOIN Room r ON h.hotelNo = r.hotelNo
GROUP BY h.hotelNo, h.hotelName;

-- 2. Londra'daki her oteldeki oda sayısını listeleyiniz.
SELECT h.hotelNo, h.hotelName, COUNT(r.roomNo) AS roomCount
FROM Hotel h JOIN Room r ON h.hotelNo = r.hotelNo
WHERE h.city = 'London'
GROUP BY h.hotelNo, h.hotelName;

-- 3. Ağustos ayında her otel için ortalama rezervasyon sayısı
SELECT h.hotelNo, h.hotelName, COUNT(b.guestNo) AS bookingCount
FROM Hotel h JOIN Booking b ON h.hotelNo = b.hotelNo
WHERE MONTH(b.dateFrom) = 8
GROUP BY h.hotelNo, h.hotelName;

-- 4. Londra'daki her otel için en çok rezerve edilen oda tipi
SELECT h.hotelNo, h.hotelName, r.type, COUNT(*) AS bookCount
FROM Hotel h 
  JOIN Room r ON h.hotelNo = r.hotelNo
  JOIN Booking b ON r.roomNo = b.roomNo AND r.hotelNo = b.hotelNo
WHERE h.city = 'London'
GROUP BY h.hotelNo, h.hotelName, r.type
HAVING COUNT(*) = (
  SELECT MAX(cnt) FROM (
    SELECT COUNT(*) AS cnt
    FROM Room r2 JOIN Booking b2 ON r2.roomNo = b2.roomNo AND r2.hotelNo = b2.hotelNo
    WHERE r2.hotelNo = h.hotelNo
    GROUP BY r2.type
  ) AS sub
);

-- 5. Bugün her otelde boş odalardan kaybedilen gelir
SELECT h.hotelNo, h.hotelName, SUM(r.price) AS lostRevenue
FROM Hotel h 
  JOIN Room r ON h.hotelNo = r.hotelNo
WHERE r.roomNo NOT IN (
  SELECT b.roomNo FROM Booking b
  WHERE b.hotelNo = r.hotelNo
  AND GETDATE() BETWEEN b.dateFrom AND b.dateTo
)
GROUP BY h.hotelNo, h.hotelName;</code></pre>`
      },
      {
        id: "q5_11",
        question: "Hotel şeması - Tablolara satır ekleme ve fiyat güncelleme",
        answer: `<pre><code>-- Tablolara satır ekleme
INSERT INTO Hotel VALUES ('H004', 'Park Hotel', 'Istanbul');
INSERT INTO Guest VALUES ('G004', 'Mehmet Kaya', 'İstiklal Cad. 15, İstanbul');
INSERT INTO Room VALUES (301, 'H004', 'double', 65.00);
INSERT INTO Booking VALUES ('H004', 'G004', '2024-10-01', '2024-10-05', 301);

-- Tüm odaların ücretlerini %5 güncelleyiniz.
UPDATE Room SET price = price * 1.05;</code></pre>`
      },
      {
        id: "q5_12",
        question: "UNION operatörü ile yazılan sorguların OR operatörü ile yeniden yazılabileceğini gösteriniz.",
        answer: `<pre><code>-- UNION ile:
SELECT * FROM Room WHERE type = 'single'
UNION
SELECT * FROM Room WHERE type = 'double';

-- OR ile aynı sonuç:
SELECT * FROM Room WHERE type = 'single' OR type = 'double';

-- Örnek 2 - UNION ile:
SELECT hotelName FROM Hotel WHERE city = 'London'
UNION
SELECT hotelName FROM Hotel WHERE city = 'Paris';

-- OR ile aynı sonuç:
SELECT hotelName FROM Hotel WHERE city = 'London' OR city = 'Paris';</code></pre>
<p><strong>Not:</strong> UNION kullanımı, farklı tablolardan sonuç birleştirirken zorunludur. Aynı tablodan farklı koşullarla veri çekerken OR ile yeniden yazılabilir.</p>`
      },
      {
        id: "q5_13",
        question: "Projeler şeması - BRICS çalışanları, 1980-90 doğumlular, Kadın müdürler, Planlama projeleri silme, Departman birleştirilmesi, UNION ile proje listesi",
        answer: `<pre><code>-- 1. BRICS ülkelerindeki tüm çalışanları soyadına göre sıralama
SELECT * FROM Employee 
WHERE address LIKE '%Brazil%' OR address LIKE '%Russia%' 
   OR address LIKE '%India%' OR address LIKE '%China%' 
   OR address LIKE '%South Africa%'
ORDER BY lName ASC;

-- 2. 1980-90 yılları arasında doğan çalışanlar
SELECT * FROM Employee 
WHERE DOB BETWEEN '1980-01-01' AND '1990-12-31';

-- 3. Tüm kadın müdürleri soyadları ve adları alfabetik olarak
SELECT * FROM Employee 
WHERE sex = 'F' AND position = 'Manager'
ORDER BY lName, fName;

-- 4. Planlama departmanı projelerini silme
DELETE FROM Project 
WHERE deptNo = (SELECT deptNo FROM Department WHERE deptName = 'Planning');

-- 5. Planlama departmanını IT ile birleştirme
UPDATE Employee 
SET deptNo = (SELECT deptNo FROM Department WHERE deptName = 'IT')
WHERE deptNo = (SELECT deptNo FROM Department WHERE deptName = 'Planning');

-- 6. UNION ile IT ve İK projeleri
SELECT p.* FROM Project p JOIN Department d ON p.deptNo = d.deptNo
WHERE d.deptName = 'IT'
UNION
SELECT p.* FROM Project p JOIN Department d ON p.deptNo = d.deptNo
WHERE d.deptName = 'Human Resources';</code></pre>`
      },
      {
        id: "q5_14",
        question: "Kadın çalışanların toplam çalışma saatleri raporu, çalışılmamış projeleri silme, 10'dan fazla çalışanı olan bölümler",
        answer: `<pre><code>-- 1. Her kadın çalışan tarafından çalışılan toplam saatler raporu
SELECT e.deptNo, e.lName, e.fName, SUM(w.hoursWorked) AS totalHours
FROM Employee e 
  JOIN WorksOn w ON e.empNo = w.empNo
WHERE e.sex = 'F'
GROUP BY e.deptNo, e.lName, e.fName
ORDER BY e.deptNo, e.lName;

-- 2. Hiçbir çalışan tarafından çalışılmamış projeleri kaldırma
DELETE FROM Project 
WHERE projNo NOT IN (SELECT DISTINCT projNo FROM WorksOn);

-- 3. 10'dan fazla çalışanı olan bölümler için toplam çalışan sayısı
SELECT d.deptNo, d.deptName, COUNT(e.empNo) AS 'Toplam Çalışan Sayısı'
FROM Department d JOIN Employee e ON d.deptNo = e.deptNo
GROUP BY d.deptNo, d.deptName
HAVING COUNT(e.empNo) > 10;</code></pre>`
      },
      {
        id: "q5_15",
        question: "Kütüphane şeması SQL soruları: Kitap başlıkları, borçlu detayları, 2010-2014 kitapları, 1950 öncesi silme, ödünç alınmamış kitaplar, veritabanı kitapları, gecikmiş borçlular",
        answer: `<pre><code>-- 1. Tüm kitap başlıklarını listeleyiniz.
SELECT * FROM Book;

-- 2. Tüm borçlu detaylarını listeleyiniz.
SELECT * FROM Borrower;

-- 3. 2010-2014 tarihleri arasında yayınlanan kitap başlıkları
SELECT * FROM Book WHERE year BETWEEN 2010 AND 2014;

-- 4. 1950'den önce yayınlanan kitapları kaldırma
DELETE FROM Book WHERE year < 1950;

-- 5. Hiç kimse tarafından ödünç alınmamış kitap başlıkları
SELECT b.* FROM Book b 
WHERE b.ISBN NOT IN (
  SELECT bc.ISBN FROM BookCopy bc 
  JOIN BookLoan bl ON bc.copyNo = bl.copyNo
);

-- 6. Başlığında 'veritabanı' olan ödünç alınabilir kitaplar
SELECT DISTINCT b.title FROM Book b
  JOIN BookCopy bc ON b.ISBN = bc.ISBN
WHERE b.title LIKE '%veritabanı%' AND bc.available = 'Y';

-- 7. Kitap teslim süresini geçiren borçlular
SELECT DISTINCT br.borrowerName
FROM Borrower br 
  JOIN BookLoan bl ON br.borrowerNo = bl.borrowerNo
WHERE bl.dateDue < GETDATE() AND bl.dateOut IS NOT NULL;</code></pre>`
      },
      {
        id: "q5_16",
        question: "Kütüphane şeması - Kopya sayısı, ISBN kopya/ödünç sayıları, Peter Bloomfield raporu, 3+ kopya kitaplar, gecikmiş detaylar, ödünç raporu",
        answer: `<pre><code>-- 1. Her kitap başlığının kaç kopyası var?
SELECT b.ISBN, b.title, COUNT(bc.copyNo) AS copyCount
FROM Book b JOIN BookCopy bc ON b.ISBN = bc.ISBN
GROUP BY b.ISBN, b.title;

-- 2. Şu anda kaç tane "0-321-52306-7" ISBN'in kopyası mevcut?
SELECT COUNT(*) AS availableCopies
FROM BookCopy WHERE ISBN = '0-321-52306-7' AND available = 'Y';

-- 3. "0-321-52306-7" ISBN kaç kez ödünç alındı?
SELECT COUNT(*) AS loanCount
FROM BookLoan bl JOIN BookCopy bc ON bl.copyNo = bc.copyNo
WHERE bc.ISBN = '0-321-52306-7';

-- 4. "Peter Bloomfield" tarafından ödünç alınan kitap başlıkları
SELECT DISTINCT b.title
FROM Book b 
  JOIN BookCopy bc ON b.ISBN = bc.ISBN
  JOIN BookLoan bl ON bc.copyNo = bl.copyNo
  JOIN Borrower br ON bl.borrowerNo = br.borrowerNo
WHERE br.borrowerName = 'Peter Bloomfield';

-- 5. Üçten fazla kopyası bulunan kitapları ödünç alanlar
SELECT DISTINCT br.borrowerName, b.title
FROM Borrower br 
  JOIN BookLoan bl ON br.borrowerNo = bl.borrowerNo
  JOIN BookCopy bc ON bl.copyNo = bc.copyNo
  JOIN Book b ON bc.ISBN = b.ISBN
WHERE b.ISBN IN (
  SELECT ISBN FROM BookCopy GROUP BY ISBN HAVING COUNT(*) > 3
);

-- 6. Gecikmiş kitap borçluları raporu
SELECT br.*, b.title, bl.dateOut, bl.dateDue
FROM Borrower br 
  JOIN BookLoan bl ON br.borrowerNo = bl.borrowerNo
  JOIN BookCopy bc ON bl.copyNo = bc.copyNo
  JOIN Book b ON bc.ISBN = b.ISBN
WHERE bl.dateDue < GETDATE();

-- 7. Her kitap başlığı kaç kez ödünç alındı
SELECT b.ISBN, b.title, COUNT(bl.copyNo) AS loanCount
FROM Book b 
  JOIN BookCopy bc ON b.ISBN = bc.ISBN
  LEFT JOIN BookLoan bl ON bc.copyNo = bl.copyNo
GROUP BY b.ISBN, b.title;</code></pre>`
      }
    ]
  },

  // ========== BÖLÜM 5: SQL: DATA DEFINITION ==========
  {
    id: "sql-ddl",
    title: "SQL: Data Definition",
    icon: "🏗️",
    questions: [
      {
        id: "q6_1",
        question: "Ana SQL veri tanımlama dili (DDL) deyimleri nelerdir?",
        answer: `<ol>
<li><strong>CREATE:</strong> Yeni veritabanı nesneleri oluşturur (tablo, görünüm, indeks, şema).
<pre><code>CREATE TABLE Hotel (hotelNo VARCHAR(5) PRIMARY KEY, hotelName VARCHAR(50), city VARCHAR(50));</code></pre></li>
<li><strong>ALTER:</strong> Mevcut nesnelerin yapısını değiştirir (sütun ekleme/silme/değiştirme).
<pre><code>ALTER TABLE Hotel ADD phone VARCHAR(15);</code></pre></li>
<li><strong>DROP:</strong> Veritabanı nesnelerini siler.
<pre><code>DROP TABLE Hotel;</code></pre></li>
<li><strong>TRUNCATE:</strong> Tablodaki tüm verileri siler ama tablo yapısını korur.
<pre><code>TRUNCATE TABLE Hotel;</code></pre></li>
</ol>`
      },
      {
        id: "q6_2",
        question: "Veritabanı kullanıcılarına yaygın olarak tanınan ayrıcalıklar nelerdir?",
        answer: `<ul>
<li><strong>SELECT:</strong> Tablodan veri okuma/sorgulama</li>
<li><strong>INSERT:</strong> Tabloya yeni satır ekleme</li>
<li><strong>UPDATE:</strong> Tablodaki mevcut verileri güncelleme</li>
<li><strong>DELETE:</strong> Tablodan satır silme</li>
<li><strong>REFERENCES:</strong> Yabancı anahtar oluşturma</li>
<li><strong>USAGE:</strong> Etki alanı (domain) kullanma</li>
<li><strong>ALL PRIVILEGES:</strong> Tüm ayrıcalıkları verme</li>
<li><strong>WITH GRANT OPTION:</strong> Aldığı ayrıcalıkları başkalarına aktarabilme</li>
</ul>
<pre><code>GRANT SELECT, INSERT ON Hotel TO user1;
GRANT ALL PRIVILEGES ON Hotel TO admin WITH GRANT OPTION;
REVOKE INSERT ON Hotel FROM user1;</code></pre>`
      },
      {
        id: "q6_3",
        question: "Görünümün avantaj ve dezavantajlarını tartışınız.",
        answer: `<p><strong>Avantajlar:</strong></p>
<ul>
<li><strong>Güvenlik:</strong> Hassas sütunları gizleyerek kısıtlı erişim sağlar</li>
<li><strong>Basitlik:</strong> Karmaşık sorguları basitleştirir</li>
<li><strong>Özelleştirme:</strong> Farklı kullanıcılara farklı perspektifler sunar</li>
<li><strong>Veri Bağımsızlığı:</strong> Temel tablolardaki değişiklikleri gizler</li>
<li><strong>Bütünlük:</strong> WITH CHECK OPTION ile güncelleme kontrolü</li>
</ul>
<p><strong>Dezavantajlar:</strong></p>
<ul>
<li><strong>Performans:</strong> Her erişimde sorgu yeniden çalıştırılır</li>
<li><strong>Güncelleme Kısıtlamaları:</strong> Karmaşık görünümler güncellenemez (JOIN, GROUP BY, DISTINCT içerenler)</li>
<li><strong>Yapısal Bağımlılık:</strong> Temel tablo silinirse görünüm çalışmaz</li>
<li><strong>Karmaşıklık:</strong> İç içe görünümler performans sorunlarına yol açabilir</li>
</ul>`
      },
      {
        id: "q6_4",
        question: "Bir işlemin tamamlanma yollarını tartışınız.",
        answer: `<p>Bir işlem (transaction) şu yollarla tamamlanabilir:</p>
<ol>
<li><strong>COMMIT:</strong> İşlem başarıyla tamamlanır ve tüm değişiklikler kalıcı olarak veritabanına yazılır.
<pre><code>BEGIN TRANSACTION;
UPDATE Room SET price = price * 1.05;
COMMIT;</code></pre></li>
<li><strong>ROLLBACK:</strong> İşlem iptal edilir ve tüm değişiklikler geri alınır. Veritabanı işlem öncesi durumuna döner.
<pre><code>BEGIN TRANSACTION;
DELETE FROM Booking;
ROLLBACK; -- Silme işlemi geri alındı</code></pre></li>
<li><strong>Sistem Arızası:</strong> Donanım veya yazılım hatası nedeniyle işlem kesilir. VTYS otomatik ROLLBACK yapar.</li>
<li><strong>Program Sonlanması:</strong> Uygulama normal kapanırsa açık işlemler COMMIT veya ROLLBACK edilir (VTYS'ye bağlı).</li>
</ol>`
      },
      {
        id: "q6_5",
        question: "Görünümün güncellenebilir olması için hangi kısıtlamalar gereklidir?",
        answer: `<p>Bir görünümün güncellenebilir olması için:</p>
<ul>
<li><strong>DISTINCT</strong> anahtar kelimesi kullanılmamalıdır</li>
<li><strong>GROUP BY</strong> ve <strong>HAVING</strong> maddesi olmamalıdır</li>
<li><strong>Toplama fonksiyonları</strong> (SUM, COUNT, AVG, MIN, MAX) kullanılmamalıdır</li>
<li>SELECT listesinde <strong>hesaplanmış sütunlar</strong> olmamalıdır</li>
<li>FROM maddesinde <strong>birden fazla tablo</strong> olmamalıdır (JOIN yok)</li>
<li>Temel tablonun <strong>NOT NULL kısıtlamalı sütunları</strong> görünümde bulunmalıdır</li>
<li><strong>UNION, INTERSECT, EXCEPT</strong> kullanılmamalıdır</li>
<li>İç içe sorgularda ana tabloya referans olmamalıdır</li>
</ul>`
      },
      {
        id: "q6_6",
        question: "Gerçekleştirilmiş görünüm nedir ve avantajları nelerdir?",
        answer: `<p><strong>Gerçekleştirilmiş Görünüm (Materialized View):</strong> Normal görünümden farklı olarak, sorgu sonuçlarının fiziksel olarak saklandığı bir görünüm türüdür. Her erişimde sorgu yeniden çalıştırılmaz.</p>
<p><strong>Avantajları:</strong></p>
<ul>
<li><strong>Performans:</strong> Önceden hesaplanmış sonuçlara doğrudan erişim, karmaşık sorguların her seferinde çalıştırılmasını gerektirmez</li>
<li><strong>Hız:</strong> Büyük tablolar üzerindeki toplama ve birleştirme işlemlerinde dramatik hız artışı</li>
<li><strong>Ağ Trafiği:</strong> Dağıtık sistemlerde uzak tablolara her seferinde erişim gerekmez</li>
</ul>
<p><strong>Dezavantajları:</strong></p>
<ul>
<li>Ek depolama alanı gerektirir</li>
<li>Temel tablolar değiştiğinde güncellenmesi gerekir (refresh)</li>
<li>Güncelleme maliyeti (incremental vs. full refresh)</li>
</ul>`
      },
      {
        id: "q6_7",
        question: "İsteğe bağlı ve zorunlu erişim denetimi arasındaki farkı açıklayın.",
        answer: `<table>
<thead><tr><th>Özellik</th><th>İsteğe Bağlı (DAC)</th><th>Zorunlu (MAC)</th></tr></thead>
<tbody>
<tr><td>Yetkilendirme</td><td>Nesne sahibi belirler</td><td>Sistem yöneticisi belirler</td></tr>
<tr><td>Esneklik</td><td>Yüksek</td><td>Katı</td></tr>
<tr><td>Mekanizma</td><td>GRANT/REVOKE</td><td>Güvenlik etiketleri/sınıflandırma</td></tr>
<tr><td>Kullanım</td><td>Ticari VTYS'ler</td><td>Askeri/devlet sistemleri</td></tr>
<tr><td>Transfer</td><td>WITH GRANT OPTION ile aktarılabilir</td><td>Aktarılamaz</td></tr>
</tbody>
</table>
<p><strong>SQL, DAC (Discretionary Access Control)</strong> mekanizmasını destekler. GRANT ve REVOKE komutları ile erişim hakları yönetilir.</p>`
      },
      {
        id: "q6_8",
        question: "SQL'in bütünlük geliştirme özelliklerini kullanarak Hotel tablosu oluşturunuz.",
        answer: `<pre><code>CREATE TABLE Hotel (
    hotelNo     VARCHAR(5)   NOT NULL,
    hotelName   VARCHAR(50)  NOT NULL,
    city        VARCHAR(50)  NOT NULL,
    CONSTRAINT pk_hotel PRIMARY KEY (hotelNo),
    CONSTRAINT uq_hotel_name UNIQUE (hotelName)
);</code></pre>`
      },
      {
        id: "q6_9",
        question: "Kısıtlamalarla Room, Booking ve Guest tablolarını oluşturunuz.",
        answer: `<pre><code>CREATE TABLE Guest (
    guestNo      VARCHAR(5)    NOT NULL,
    guestName    VARCHAR(50)   NOT NULL,
    guestAddress VARCHAR(100)  NOT NULL,
    CONSTRAINT pk_guest PRIMARY KEY (guestNo)
);

CREATE TABLE Room (
    roomNo    INT          NOT NULL,
    hotelNo   VARCHAR(5)   NOT NULL,
    type      VARCHAR(10)  NOT NULL,
    price     DECIMAL(6,2) NOT NULL,
    CONSTRAINT pk_room PRIMARY KEY (roomNo, hotelNo),
    CONSTRAINT fk_room_hotel FOREIGN KEY (hotelNo) REFERENCES Hotel(hotelNo)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT chk_type CHECK (type IN ('single', 'double', 'family')),
    CONSTRAINT chk_price CHECK (price BETWEEN 10 AND 100),
    CONSTRAINT chk_roomNo CHECK (roomNo BETWEEN 1 AND 100)
);

CREATE TABLE Booking (
    hotelNo   VARCHAR(5)  NOT NULL,
    guestNo   VARCHAR(5)  NOT NULL,
    dateFrom  DATE        NOT NULL,
    dateTo    DATE,
    roomNo    INT         NOT NULL,
    CONSTRAINT pk_booking PRIMARY KEY (hotelNo, guestNo, dateFrom),
    CONSTRAINT fk_booking_hotel FOREIGN KEY (hotelNo) REFERENCES Hotel(hotelNo),
    CONSTRAINT fk_booking_guest FOREIGN KEY (guestNo) REFERENCES Guest(guestNo),
    CONSTRAINT fk_booking_room FOREIGN KEY (roomNo, hotelNo) 
        REFERENCES Room(roomNo, hotelNo),
    CONSTRAINT chk_dates CHECK (dateFrom >= GETDATE()),
    CONSTRAINT chk_dateto CHECK (dateTo > dateFrom)
);</code></pre>`
      },
      {
        id: "q6_10",
        question: "Arşiv tablosu oluşturma ve veri taşıma işlemleri",
        answer: `<pre><code>-- 1. Arşiv tablosu oluşturma
CREATE TABLE BookingArchive (
    hotelNo   VARCHAR(5)  NOT NULL,
    guestNo   VARCHAR(5)  NOT NULL,
    dateFrom  DATE        NOT NULL,
    dateTo    DATE,
    roomNo    INT         NOT NULL,
    CONSTRAINT pk_archive PRIMARY KEY (hotelNo, guestNo, dateFrom)
);

-- 2. 1 Ocak 2013 öncesi kayıtları arşive kopyalama
INSERT INTO BookingArchive
SELECT * FROM Booking WHERE dateFrom < '2013-01-01';

-- 3. 1 Ocak 2013 öncesi rezervasyonları silme
DELETE FROM Booking WHERE dateFrom < '2013-01-01';</code></pre>`
      },
      {
        id: "q6_11",
        question: "En ucuz otelleri, BRICS misafirlerini içeren görünümler ve kullanıcı yetkilendirme",
        answer: `<pre><code>-- 1. Dünyanın en ucuz hotelleri görünümü
CREATE VIEW CheapestHotels AS
SELECT h.hotelNo, h.hotelName, h.city, MIN(r.price) AS minPrice
FROM Hotel h JOIN Room r ON h.hotelNo = r.hotelNo
GROUP BY h.hotelNo, h.hotelName, h.city
HAVING MIN(r.price) = (SELECT MIN(price) FROM Room);

-- 2. BRICS ülkelerinden gelen misafirler görünümü
CREATE VIEW BRICSGuests AS
SELECT * FROM Guest
WHERE guestAddress LIKE '%Brazil%'
   OR guestAddress LIKE '%Russia%'
   OR guestAddress LIKE '%India%'
   OR guestAddress LIKE '%China%'
   OR guestAddress LIKE '%South Africa%';

-- 3. Yönetici ve yönetmen yetkisi verme
GRANT ALL PRIVILEGES ON CheapestHotels TO manager WITH GRANT OPTION;
GRANT ALL PRIVILEGES ON BRICSGuests TO director WITH GRANT OPTION;

-- 4. Kullanıcıya SELECT yetkisi verme ve iptal etme
GRANT SELECT ON CheapestHotels TO user1;
GRANT SELECT ON BRICSGuests TO user1;

REVOKE SELECT ON CheapestHotels FROM user1;
REVOKE SELECT ON BRICSGuests FROM user1;</code></pre>`
      },
      {
        id: "q6_12",
        question: "HotelBookingCount görünümü sorguları - geçerlilik ve temel tablolara eşleme",
        answer: `<pre><code>-- Görünüm tanımı:
CREATE VIEW HotelBookingCount (hotelNo, bookingCount) AS
SELECT h.hotelNo, COUNT(*)
FROM Hotel h, Room r, Booking b
WHERE h.hotelNo = r.hotelNo AND r.roomNo = b.roomNo
GROUP BY h.hotelNo;

-- 1. SELECT * FROM HotelBookingCount;
-- GEÇERLİ. Tüm otellerin rezervasyon sayılarını döndürür.
-- Eşleme:
SELECT h.hotelNo, COUNT(*)
FROM Hotel h, Room r, Booking b
WHERE h.hotelNo = r.hotelNo AND r.roomNo = b.roomNo
GROUP BY h.hotelNo;

-- 2. SELECT hotelNo FROM HotelBookingCount WHERE hotelNo = 'H001';
-- GEÇERLİ. Eşleme:
SELECT h.hotelNo
FROM Hotel h, Room r, Booking b
WHERE h.hotelNo = r.hotelNo AND r.roomNo = b.roomNo AND h.hotelNo = 'H001'
GROUP BY h.hotelNo;

-- 3. SELECT MIN(bookingCount) FROM HotelBookingCount;
-- GEÇERLİ. İç içe toplama olur ama SQL buna izin verir.

-- 4. SELECT COUNT(*) FROM HotelBookingCount;
-- GEÇERLİ. Kaç otel olduğunu döndürür.

-- 5. SELECT hotelNo FROM HotelBookingCount WHERE bookingCount > 1000;
-- GEÇERLİ. HAVING ile eşlenir:
SELECT h.hotelNo
FROM Hotel h, Room r, Booking b
WHERE h.hotelNo = r.hotelNo AND r.roomNo = b.roomNo
GROUP BY h.hotelNo
HAVING COUNT(*) > 1000;

-- 6. SELECT hotelNo FROM HotelBookingCount ORDER BY bookingCount;
-- GEÇERLİ. ORDER BY eklenir.</code></pre>`
      },
      {
        id: "q6_13",
        question: "Projeler şemasını kısıtlamalarla oluşturunuz.",
        answer: `<pre><code>CREATE TABLE Department (
    deptNo    VARCHAR(5)   NOT NULL,
    deptName  VARCHAR(50)  NOT NULL,
    mgrEmpNo  VARCHAR(5),
    CONSTRAINT pk_dept PRIMARY KEY (deptNo)
);

CREATE TABLE Employee (
    empNo     VARCHAR(5)    NOT NULL,
    fName     VARCHAR(30)   NOT NULL,
    lName     VARCHAR(30)   NOT NULL,
    address   VARCHAR(100),
    DOB       DATE,
    sex       CHAR(1)       NOT NULL,
    position  VARCHAR(30)   NOT NULL,
    deptNo    VARCHAR(5)    NOT NULL,
    CONSTRAINT pk_emp PRIMARY KEY (empNo),
    CONSTRAINT fk_emp_dept FOREIGN KEY (deptNo) REFERENCES Department(deptNo),
    CONSTRAINT chk_sex CHECK (sex IN ('M', 'F')),
    CONSTRAINT chk_position CHECK (position IN ('Manager', 'Team Leader', 'Analyst', 'Software Developer'))
);

CREATE TABLE Project (
    projNo    VARCHAR(5)   NOT NULL,
    projName  VARCHAR(50)  NOT NULL,
    deptNo    VARCHAR(5)   NOT NULL,
    CONSTRAINT pk_proj PRIMARY KEY (projNo),
    CONSTRAINT fk_proj_dept FOREIGN KEY (deptNo) REFERENCES Department(deptNo)
);

CREATE TABLE WorksOn (
    empNo        VARCHAR(5) NOT NULL,
    projNo       VARCHAR(5) NOT NULL,
    dateWorked   DATE       NOT NULL,
    hoursWorked  INT,
    CONSTRAINT pk_workson PRIMARY KEY (empNo, projNo, dateWorked),
    CONSTRAINT fk_wo_emp FOREIGN KEY (empNo) REFERENCES Employee(empNo),
    CONSTRAINT fk_wo_proj FOREIGN KEY (projNo) REFERENCES Project(projNo),
    CONSTRAINT chk_hours CHECK (hoursWorked BETWEEN 0 AND 40)
);</code></pre>`
      },
      {
        id: "q6_14",
        question: "Kadın müdürlerin yönettiği projeler ve çalışan-proje görünümleri",
        answer: `<pre><code>-- 1. Kadın yöneticiler tarafından yönetilen projeler
CREATE VIEW FemaleManagerProjects AS
SELECT p.projNo, p.projName, p.deptNo, e.fName, e.lName
FROM Project p 
  JOIN Department d ON p.deptNo = d.deptNo
  JOIN Employee e ON d.mgrEmpNo = e.empNo
WHERE e.sex = 'F'
ORDER BY p.projNo;

-- 2. EmpNo, fName, lName, projName ve hours görünümü
CREATE VIEW EmployeeProjectHours AS
SELECT e.empNo, e.fName, e.lName, p.projName, 
       SUM(w.hoursWorked) AS totalHours
FROM Employee e 
  JOIN WorksOn w ON e.empNo = w.empNo
  JOIN Project p ON w.projNo = p.projNo
GROUP BY e.empNo, e.fName, e.lName, p.projName;</code></pre>`
      }
    ]
  },

  // ========== BÖLÜM 6: ADVANCED SQL ==========
  {
    id: "advanced-sql",
    title: "Advanced SQL",
    icon: "⚡",
    questions: [
      {
        id: "q7_1",
        question: "SQL/PSM tanıtımına ne sebep oldu?",
        answer: `<p><strong>SQL/PSM (Persistent Stored Modules):</strong> Standart SQL'in yordamsal özellikler eksikliğini gidermek için geliştirilmiştir.</p>
<p><strong>Sebepler:</strong></p>
<ul>
<li><strong>SQL'in Bildirimsel Doğası:</strong> Standart SQL sadece "ne" yapılacağını söyler, "nasıl" yapılacağını belirtemez. Döngü, koşul, değişken gibi programlama yapıları yoktur.</li>
<li><strong>Ağ Trafiği:</strong> Her SQL komutu ayrı ayrı sunucuya gönderilir. Prosedürlerin sunucuda saklanması ağ trafiğini azaltır.</li>
<li><strong>Performans:</strong> Saklı prosedürler önceden derlenip optimizasyon planı oluşturulabilir.</li>
<li><strong>Güvenlik:</strong> Kullanıcılara tablolara doğrudan erişim yerine prosedürler üzerinden kontrollü erişim sağlanır.</li>
<li><strong>Kod Tekrarı:</strong> Sık kullanılan iş mantığı prosedürlere konarak tekrar tekrar yazma ihtiyacı ortadan kalkar.</li>
<li><strong>İş Kuralları:</strong> Karmaşık iş kuralları tetikleyiciler ve prosedürlerle veritabanı seviyesinde uygulanabilir.</li>
</ul>`
      },
      {
        id: "q7_2",
        question: "Bir PL/SQL bloğunun genel yapısını açıklayınız.",
        answer: `<pre><code>-- PL/SQL Blok Yapısı:
DECLARE
    -- Değişken ve sabit tanımlamaları (isteğe bağlı)
    v_hotelName VARCHAR2(50);
    v_count     NUMBER := 0;
    
BEGIN
    -- Çalıştırılacak SQL ve PL/SQL deyimleri (zorunlu)
    SELECT hotelName INTO v_hotelName
    FROM Hotel WHERE hotelNo = 'H001';
    
    DBMS_OUTPUT.PUT_LINE('Hotel: ' || v_hotelName);
    
EXCEPTION
    -- Hata yakalama bölümü (isteğe bağlı)
    WHEN NO_DATA_FOUND THEN
        DBMS_OUTPUT.PUT_LINE('Hotel bulunamadı');
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('Hata: ' || SQLERRM);
END;
/</code></pre>
<p><strong>Üç Bölüm:</strong></p>
<ul>
<li><strong>DECLARE (İsteğe bağlı):</strong> Değişkenler, sabitler, imleçler ve kullanıcı tanımlı tipler</li>
<li><strong>BEGIN...END (Zorunlu):</strong> Çalıştırılacak SQL ve PL/SQL deyimleri</li>
<li><strong>EXCEPTION (İsteğe bağlı):</strong> Hata yakalama ve işleme</li>
</ul>`
      },
      {
        id: "q7_3",
        question: "PL/SQL'deki kontrol deyimlerini açıklayınız.",
        answer: `<pre><code>-- 1. IF-THEN-ELSIF-ELSE
IF v_price > 100 THEN
    v_category := 'Luxury';
ELSIF v_price > 50 THEN
    v_category := 'Standard';
ELSE
    v_category := 'Budget';
END IF;

-- 2. CASE
CASE v_type
    WHEN 'single' THEN v_description := 'Tek kişilik';
    WHEN 'double' THEN v_description := 'Çift kişilik';
    WHEN 'family' THEN v_description := 'Aile';
    ELSE v_description := 'Bilinmiyor';
END CASE;

-- 3. LOOP (Basit döngü)
LOOP
    v_count := v_count + 1;
    EXIT WHEN v_count >= 10;
END LOOP;

-- 4. WHILE döngüsü
WHILE v_count < 10 LOOP
    v_count := v_count + 1;
END LOOP;

-- 5. FOR döngüsü
FOR i IN 1..10 LOOP
    DBMS_OUTPUT.PUT_LINE('Sayı: ' || i);
END LOOP;</code></pre>`
      },
      {
        id: "q7_4",
        question: "SQL imleçleri nedir? Kullanım örneği veriniz.",
        answer: `<p><strong>İmleç (Cursor):</strong> Bir SQL sorgusunun sonuç kümesini satır satır işlemek için kullanılan bir işaretçidir. Sonuç kümesi üzerinde gezinme imkanı sağlar.</p>
<pre><code>DECLARE
    CURSOR c_rooms IS
        SELECT roomNo, type, price FROM Room
        WHERE hotelNo = 'H001';
    v_roomNo  Room.roomNo%TYPE;
    v_type    Room.type%TYPE;
    v_price   Room.price%TYPE;
BEGIN
    OPEN c_rooms;
    LOOP
        FETCH c_rooms INTO v_roomNo, v_type, v_price;
        EXIT WHEN c_rooms%NOTFOUND;
        
        IF v_price > 50 THEN
            UPDATE Room SET price = price * 0.9
            WHERE roomNo = v_roomNo AND hotelNo = 'H001';
            DBMS_OUTPUT.PUT_LINE('Oda ' || v_roomNo || ' indirimlendi');
        END IF;
    END LOOP;
    CLOSE c_rooms;
    COMMIT;
END;
/</code></pre>
<p><strong>İmleç Yaşam Döngüsü:</strong> DECLARE → OPEN → FETCH → işle → CLOSE</p>`
      },
      {
        id: "q7_5",
        question: "Prosedür ile fonksiyon arasındaki fark nedir?",
        answer: `<table>
<thead><tr><th>Özellik</th><th>Prosedür (Procedure)</th><th>Fonksiyon (Function)</th></tr></thead>
<tbody>
<tr><td>Dönüş Değeri</td><td>Dönüş değeri zorunlu değil (OUT parametreleri ile dönebilir)</td><td>RETURN ile bir değer döndürmek zorunludur</td></tr>
<tr><td>Çağrılma</td><td>EXECUTE veya CALL ile çağrılır</td><td>SQL ifadesi içinde kullanılabilir</td></tr>
<tr><td>SQL İçinde Kullanım</td><td>SELECT içinde kullanılamaz</td><td>SELECT, WHERE, HAVING içinde kullanılabilir</td></tr>
<tr><td>Amaç</td><td>İşlem yapmak (DML operasyonları)</td><td>Değer hesaplamak ve döndürmek</td></tr>
</tbody>
</table>
<pre><code>-- Prosedür Örneği
CREATE PROCEDURE UpdatePrice(@hotelNo VARCHAR(5), @increase DECIMAL(5,2))
AS BEGIN
    UPDATE Room SET price = price * (1 + @increase/100)
    WHERE hotelNo = @hotelNo;
END;

-- Fonksiyon Örneği
CREATE FUNCTION GetRoomCount(@hotelNo VARCHAR(5)) RETURNS INT
AS BEGIN
    DECLARE @count INT;
    SELECT @count = COUNT(*) FROM Room WHERE hotelNo = @hotelNo;
    RETURN @count;
END;</code></pre>`
      },
      {
        id: "q7_6",
        question: "BEFORE ve AFTER tetikleyicileri arasındaki farkları tartışın.",
        answer: `<table>
<thead><tr><th>Özellik</th><th>BEFORE Trigger</th><th>AFTER Trigger</th></tr></thead>
<tbody>
<tr><td>Zamanlama</td><td>İşlemden ÖNCE çalışır</td><td>İşlemden SONRA çalışır</td></tr>
<tr><td>Kullanım</td><td>Veri doğrulama, değer değiştirme</td><td>Denetim, loglama, bağımlı güncelleme</td></tr>
<tr><td>Veri Durumu</td><td>Değişiklik henüz uygulanmamış</td><td>Değişiklik uygulanmış</td></tr>
<tr><td>NEW/OLD</td><td>NEW değeri değiştirilebilir</td><td>NEW değeri değiştirilemez</td></tr>
</tbody>
</table>
<pre><code>-- BEFORE: Fiyat kontrolü
CREATE TRIGGER trg_before_room
BEFORE INSERT ON Room
FOR EACH ROW
BEGIN
    IF :NEW.price < 10 THEN
        RAISE_APPLICATION_ERROR(-20001, 'Fiyat 10 dan az olamaz');
    END IF;
END;

-- AFTER: Denetim kaydı
CREATE TRIGGER trg_after_booking
AFTER INSERT ON Booking
FOR EACH ROW
BEGIN
    INSERT INTO AuditLog (action, tableName, recordId, actionDate)
    VALUES ('INSERT', 'Booking', :NEW.hotelNo, SYSDATE);
END;</code></pre>`
      },
      {
        id: "q7_7",
        question: "İmleç aracılığıyla getirilen satırların değiştirilmesi nasıl durdurulabilir?",
        answer: `<p>İmleç ile getirilen satırların değiştirilmesini durdurmak için <strong>FOR UPDATE</strong> ve <strong>WHERE CURRENT OF</strong> kullanılır. Değişikliği engellemek için ise imleç <strong>READ ONLY</strong> olarak tanımlanır:</p>
<pre><code>-- Satır düzeyinde kilitleme (değişikliğe izin verir)
DECLARE CURSOR c_rooms IS
    SELECT roomNo, price FROM Room
    WHERE hotelNo = 'H001'
    FOR UPDATE OF price;

-- Değişikliği engellemek için:
-- Yöntem 1: FOR UPDATE kullanmamak
DECLARE CURSOR c_rooms IS
    SELECT roomNo, price FROM Room
    WHERE hotelNo = 'H001';
    -- FOR UPDATE olmadan imleç salt okunurdur

-- Yöntem 2: SQL standardında
DECLARE CURSOR c_rooms INSENSITIVE FOR
    SELECT roomNo, price FROM Room;
    -- INSENSITIVE ile değişiklikler yansımaz</code></pre>`
      },
      {
        id: "q7_8",
        question: "Veritabanı tetikleyicilerinin avantaj ve dezavantajlarını tartışınız.",
        answer: `<p><strong>Avantajlar:</strong></p>
<ul>
<li><strong>Otomatik İş Kuralları:</strong> İş kuralları veritabanı seviyesinde uygulanır, uygulama bağımsız çalışır</li>
<li><strong>Veri Bütünlüğü:</strong> Karmaşık bütünlük kısıtlamalarını CHECK ile ifade edilemeyen kuralları uygular</li>
<li><strong>Denetim:</strong> Değişikliklerin otomatik loglanması</li>
<li><strong>Türetilmiş Veri:</strong> Bağımlı verilerin otomatik güncellenmesi</li>
<li><strong>Güvenlik:</strong> Yetkisiz değişikliklerin engellenmesi</li>
</ul>
<p><strong>Dezavantajlar:</strong></p>
<ul>
<li><strong>Karmaşıklık:</strong> İç içe tetikleyiciler (cascading triggers) debug etmeyi zorlaştırır</li>
<li><strong>Performans:</strong> Her DML işleminde ek yük oluşturur</li>
<li><strong>Görünürlük:</strong> Gizli iş mantığı — geliştiriciler tetikleyicilerin varlığından habersiz olabilir</li>
<li><strong>Taşınabilirlik:</strong> VTYS'ler arası sözdizimi farklılıkları</li>
<li><strong>Bakım:</strong> Zaman içinde yönetimi zorlaşabilir</li>
</ul>`
      },
      {
        id: "q7_9",
        question: "Hotel şeması için tetikleyiciler oluşturunuz (fiyat kontrolleri, rezervasyon kontrolü, denetim tablosu).",
        answer: `<pre><code>-- 1. Çift kişilik odaların fiyatı 100£'dan fazla olmalı
CREATE TRIGGER trg_double_price
BEFORE INSERT OR UPDATE ON Room
FOR EACH ROW
BEGIN
    IF :NEW.type = 'double' AND :NEW.price <= 100 THEN
        RAISE_APPLICATION_ERROR(-20001, 'Çift kişilik oda fiyatı 100£ üstünde olmalı');
    END IF;
END;

-- 2. Çift odanın fiyatı en yüksek tek oda fiyatından büyük olmalı
CREATE TRIGGER trg_double_vs_single
BEFORE INSERT OR UPDATE ON Room
FOR EACH ROW
DECLARE v_maxSingle DECIMAL(6,2);
BEGIN
    SELECT MAX(price) INTO v_maxSingle FROM Room WHERE type = 'single';
    IF :NEW.type = 'double' AND :NEW.price <= v_maxSingle THEN
        RAISE_APPLICATION_ERROR(-20002, 'Çift oda fiyatı en yüksek tek oda fiyatından büyük olmalı');
    END IF;
END;

-- 3. Çakışan oda rezervasyonu engelleme
CREATE TRIGGER trg_no_double_booking
BEFORE INSERT ON Booking
FOR EACH ROW
DECLARE v_count INT;
BEGIN
    SELECT COUNT(*) INTO v_count FROM Booking
    WHERE hotelNo = :NEW.hotelNo AND roomNo = :NEW.roomNo
      AND dateFrom < :NEW.dateTo AND dateTo > :NEW.dateFrom;
    IF v_count > 0 THEN
        RAISE_APPLICATION_ERROR(-20003, 'Bu oda belirtilen tarihler için zaten rezerve edilmiş');
    END IF;
END;

-- 4. Londra otel rezervasyonu denetim tablosu
CREATE TABLE LondonBookingAudit (
    guestName VARCHAR(50), guestAddress VARCHAR(100),
    auditDate DATE DEFAULT SYSDATE
);

CREATE TRIGGER trg_london_audit
AFTER INSERT ON Booking
FOR EACH ROW
DECLARE v_city VARCHAR(50);
BEGIN
    SELECT city INTO v_city FROM Hotel WHERE hotelNo = :NEW.hotelNo;
    IF v_city = 'London' THEN
        INSERT INTO LondonBookingAudit (guestName, guestAddress)
        SELECT g.guestName, g.guestAddress FROM Guest g
        WHERE g.guestNo = :NEW.guestNo
        AND NOT EXISTS (SELECT 1 FROM LondonBookingAudit 
                        WHERE guestName = g.guestName);
    END IF;
END;</code></pre>`
      },
      {
        id: "q7_10",
        question: "LondonHotelRoom görünümüne INSERT yapılmasını sağlayan INSTEAD OF tetikleyicisi oluşturunuz.",
        answer: `<pre><code>-- Görünüm tanımı (düzeltilmiş):
CREATE VIEW LondonHotelRoom AS
SELECT h.hotelNo, hotelName, city, roomNo, type, price
FROM Hotel h JOIN Room r ON h.hotelNo = r.hotelNo
WHERE city = 'London';

-- INSTEAD OF tetikleyicisi
CREATE TRIGGER trg_instead_london
INSTEAD OF INSERT ON LondonHotelRoom
FOR EACH ROW
BEGIN
    -- Otel yoksa ekle
    IF NOT EXISTS (SELECT 1 FROM Hotel WHERE hotelNo = :NEW.hotelNo) THEN
        INSERT INTO Hotel (hotelNo, hotelName, city)
        VALUES (:NEW.hotelNo, :NEW.hotelName, 'London');
    END IF;
    
    -- Odayı ekle
    INSERT INTO Room (roomNo, hotelNo, type, price)
    VALUES (:NEW.roomNo, :NEW.hotelNo, :NEW.type, :NEW.price);
END;</code></pre>`
      }
    ]
  },

  // ========== BÖLÜM 7: DATABASE ANALYSIS ==========
  {
    id: "db-analysis",
    title: "Database Analysis and DreamHome Case Study",
    icon: "🔍",
    questions: [
      {
        id: "q8_1",
        question: "Bir veritabanı geliştirme projesinde görüşmelerin amaçlarını kısaca tartışınız.",
        answer: `<ul>
<li><strong>Gereksinim Toplama:</strong> Kullanıcıların ihtiyaçlarını, beklentilerini ve iş süreçlerini anlamak</li>
<li><strong>Mevcut Sistem Analizi:</strong> Varolan süreçleri, sorunları ve veri akışlarını belirlemek</li>
<li><strong>İş Kurallarını Belirleme:</strong> Veritabanında uygulanacak kısıtlamaları ve kuralları tanımlamak</li>
<li><strong>Önceliklendirme:</strong> Gereksinimleri önem sırasına koymak</li>
<li><strong>Doğrulama:</strong> Toplanan gereksinimlerin doğruluğunu kullanıcılarla teyit etmek</li>
<li><strong>İletişim:</strong> Geliştirici ve kullanıcılar arasında ortak bir anlayış oluşturmak</li>
</ul>`
      },
      {
        id: "q8_2",
        question: "Veritabanı sistem geliştirme yaşam döngüsünün tüm aşamalarında bilgi bulmanın nasıl kullanıldığını açıklayın.",
        answer: `<ol>
<li><strong>Veritabanı Planlama:</strong> Kuruluşun genel bilgi ihtiyaçları ve stratejik hedefleri araştırılır</li>
<li><strong>Sistem Tanımlama:</strong> Projenin kapsamı, sınırları ve kullanıcı gereksinimleri belirlenir</li>
<li><strong>Gereksinim Toplama/Analiz:</strong> Kullanıcı görüşmeleri, anketler, doküman incelemesi ile veri gereksinimleri toplanır</li>
<li><strong>Kavramsal Tasarım:</strong> Toplanan bilgiler ER modeline dönüştürülür, kullanıcılarla doğrulanır</li>
<li><strong>Mantıksal Tasarım:</strong> Kavramsal model ilişkisel modele çevrilir, normalleştirme yapılır</li>
<li><strong>Fiziksel Tasarım:</strong> Performans gereksinimleri için donanım ve VTYS özellikleri araştırılır</li>
<li><strong>Uygulama:</strong> Test senaryoları ve kullanıcı geri bildirimleri toplanır</li>
<li><strong>Bakım:</strong> Kullanıcı şikayetleri ve değişiklik talepleri sürekli izlenir</li>
</ol>`
      },
      {
        id: "q8_3",
        question: "Her aşama için yakalanan gerçekler ve üretilen belgelerin örnekleri",
        answer: `<table>
<thead><tr><th>Aşama</th><th>Yakalanan Gerçekler</th><th>Üretilen Belgeler</th></tr></thead>
<tbody>
<tr><td>Planlama</td><td>İş hedefleri, kaynak gereksinimleri</td><td>Proje planı, fizibilite raporu</td></tr>
<tr><td>Tanımlama</td><td>Kapsam, sınırlar, kullanıcı görüşleri</td><td>Görev bildirimi, sistem sınır belgesi</td></tr>
<tr><td>Gereksinim Analizi</td><td>Veri gereksinimleri, iş kuralları</td><td>Gereksinim belirtimi, veri akış diyagramları</td></tr>
<tr><td>Kavramsal Tasarım</td><td>Varlıklar, ilişkiler, kısıtlamalar</td><td>ER diyagramı, veri sözlüğü</td></tr>
<tr><td>Mantıksal Tasarım</td><td>Tablo yapıları, normalleştirme</td><td>İlişkisel şema, normalleştirme belgeleri</td></tr>
<tr><td>Fiziksel Tasarım</td><td>Erişim kalıpları, performans</td><td>Fiziksel şema, indeks stratejisi</td></tr>
<tr><td>Uygulama</td><td>Test sonuçları</td><td>DDL/DML betikleri, test raporları</td></tr>
</tbody>
</table>`
      },
      {
        id: "q8_4",
        question: "Beş bilgi bulma tekniğini tanımlayın ve her birinin avantaj/dezavantajlarını belirleyin.",
        answer: `<table>
<thead><tr><th>Teknik</th><th>Avantajlar</th><th>Dezavantajlar</th></tr></thead>
<tbody>
<tr><td><strong>1. Dokümantasyon İnceleme</strong><br>Mevcut formlar, raporlar, prosedürler incelenir</td><td>Mevcut sistemi anlamak için iyi<br>Kullanıcı zamanı almaz</td><td>Güncel olmayabilir<br>Resmi olmayan süreçleri yansıtmaz</td></tr>
<tr><td><strong>2. Mülakat (Görüşme)</strong><br>Kullanıcılarla yüz yüze görüşme</td><td>Derinlemesine bilgi<br>Esnek ve interaktif<br>Kişisel ilişki kurulur</td><td>Zaman alıcı<br>Öznel olabilir<br>Uzmanlık gerektirir</td></tr>
<tr><td><strong>3. Gözlem</strong><br>İş süreçlerini yerinde izleme</td><td>Gerçek süreçleri görme<br>Gizli bilgileri keşfetme</td><td>Çalışanları tedirgin edebilir<br>Zaman alıcı<br>Nadir olayları kaçırabilir</td></tr>
<tr><td><strong>4. Araştırma</strong><br>Benzer sistemleri ve literatürü inceleme</td><td>En iyi uygulamaları öğrenme<br>Hazır çözümlerden yararlanma</td><td>Kuruluşa özgü olmayabilir<br>Güncel olmayabilir</td></tr>
<tr><td><strong>5. Anket</strong><br>Yapılandırılmış soru formları</td><td>Çok sayıda kişiye ulaşır<br>İstatistiksel analiz kolay<br>Düşük maliyet</td><td>Derinlik eksikliği<br>Düşük yanıt oranı<br>Takip soruları sorulamaz</td></tr>
</tbody>
</table>`
      }
    ]
  },

  // ========== BÖLÜM 8: ENTITY-RELATIONSHIP MODELING ==========
  {
    id: "er-modeling",
    title: "Entity-Relationship Modeling",
    icon: "📊",
    questions: [
      {
        id: "q9_1",
        question: "ER modeli neden yukarıdan aşağıya bir yaklaşımdır? Dört temel bileşenini açıklayın.",
        answer: `<p><strong>Yukarıdan Aşağıya:</strong> ER modeli genel yapıdan (varlık türleri) başlayarak detaylara (öznitelikler, ilişkiler) iner. Önce büyük resim (ana varlıklar) belirlenir, sonra ayrıntılar eklenir.</p>
<p><strong>Dört Temel Bileşen:</strong></p>
<ol>
<li><strong>Varlık Türü (Entity Type):</strong> Veritabanında temsil edilecek gerçek dünya nesneleri. Dikdörtgen ile gösterilir. Örn: Hotel, Guest, Room.</li>
<li><strong>İlişki Türü (Relationship Type):</strong> Varlık türleri arasındaki bağlantılar. Baklava (diamond) şekli ile gösterilir. Örn: Booking (Guest ile Hotel arasında).</li>
<li><strong>Öznitelik (Attribute):</strong> Varlık ve ilişki türlerinin özellikleri. Elips ile gösterilir. Örn: hotelName, price, guestAddress.</li>
<li><strong>Kısıtlama (Constraint):</strong> Veri üzerindeki kurallar. Kardinalite (1:1, 1:N, M:N) ve katılım (zorunlu/isteğe bağlı) kısıtlamaları.</li>
</ol>`
      },
      {
        id: "q9_2",
        question: "ER modelindeki ilişki türlerini tanımlayın ve tekli, ikili, üçlü, dörtlü ilişkilere örnekler verin.",
        answer: `<ul>
<li><strong>Tekli (Unary/Recursive) İlişki:</strong> Bir varlık türünün kendisiyle ilişkisi.
<br>Örnek: Employee <em>manages</em> Employee (bir çalışan diğer çalışanları yönetir)</li>
<li><strong>İkili (Binary) İlişki:</strong> İki varlık türü arasındaki ilişki. En yaygın türdür.
<br>Örnek: Student <em>enrolls</em> Course (öğrenci derse kaydolur)</li>
<li><strong>Üçlü (Ternary) İlişki:</strong> Üç varlık türü arasındaki ilişki.
<br>Örnek: Doctor <em>prescribes</em> Medicine <em>for</em> Patient (doktor hastaya ilaç yazar)</li>
<li><strong>Dörtlü (Quaternary) İlişki:</strong> Dört varlık türü arasındaki ilişki. Nadir görülür.
<br>Örnek: Technician <em>uses</em> Part <em>from</em> Supplier <em>for</em> Project</li>
</ul>
<p><strong>Genel kural:</strong> İlişkinin derecesi, ilişkiye katılan varlık türü sayısına eşittir.</p>`
      },
      {
        id: "q9_3",
        question: "Temel ER bileşenlerinin bir ER diyagramında nasıl temsil edildiğini açıklayın.",
        answer: `<ul>
<li><strong>Varlık Türü:</strong> <strong>Dikdörtgen</strong> — İçine varlık adı yazılır</li>
<li><strong>Zayıf Varlık:</strong> <strong>Çift çizgili dikdörtgen</strong> — Güçlü varlığa bağımlı</li>
<li><strong>İlişki:</strong> <strong>Baklava (diamond)</strong> şekli — İçine ilişki adı yazılır</li>
<li><strong>Öznitelik:</strong> <strong>Elips (oval)</strong> — Varlık veya ilişkiye bağlanır</li>
<li><strong>Anahtar Öznitelik:</strong> <strong>Altı çizili elips</strong> — Birincil anahtarı belirtir</li>
<li><strong>Çok Değerli Öznitelik:</strong> <strong>Çift çizgili elips</strong> — Birden fazla değer alabilir</li>
<li><strong>Türetilmiş Öznitelik:</strong> <strong>Kesikli çizgili elips</strong> — Hesaplanarak elde edilir</li>
<li><strong>Bileşik Öznitelik:</strong> Alt özniteliklere bağlanan elips</li>
<li><strong>Kardinalite:</strong> Bağlantı çizgileri üzerine 1, M veya N yazılır</li>
<li><strong>Katılım:</strong> Tam katılım çift çizgi, kısmi katılım tek çizgi</li>
</ul>`
      },
      {
        id: "q9_4",
        question: "Çokluk kısıtlamasının neyi temsil ettiğini açıklayın.",
        answer: `<p><strong>Çokluk Kısıtlaması (Multiplicity):</strong> Bir ilişki türünde, bir varlık örneğinin ilişkiye katılabileceği minimum ve maksimum sayıyı belirtir.</p>
<p><strong>Üç temel tür:</strong></p>
<ul>
<li><strong>Bire-Bir (1:1):</strong> Her A varlığı en fazla bir B varlığı ile, her B varlığı en fazla bir A varlığı ile ilişkilidir.
<br>Örnek: Department — Manager (her departmanın bir müdürü)</li>
<li><strong>Bire-Çok (1:N):</strong> Her A varlığı birden fazla B varlığı ile ilişkili olabilir, ama her B yalnızca bir A ile.
<br>Örnek: Department — Employee (bir departmanda birçok çalışan)</li>
<li><strong>Çoka-Çok (M:N):</strong> Hem A'nın birden fazla B'si hem B'nin birden fazla A'sı olabilir.
<br>Örnek: Student — Course (bir öğrenci çok ders, bir ders çok öğrenci)</li>
</ul>`
      },
      {
        id: "q9_5",
        question: "Fan tuzağı ve uçurum tuzağı nasıl meydana gelir ve nasıl çözülür?",
        answer: `<p><strong>Fan Tuzağı (Fan Trap):</strong></p>
<ul>
<li>Bir varlık türünden iki veya daha fazla 1:N ilişki çıktığında oluşur</li>
<li>Yanlış sorgulama sonuçlarına yol açabilir</li>
<li><strong>Örnek:</strong> Department —1:N— Employee, Department —1:N— Project → Bir çalışanın hangi projede çalıştığı belirlenemez</li>
<li><strong>Çözüm:</strong> İlişkileri yeniden yapılandırarak doğrudan bağlantı kurmak. Employee —M:N— Project ilişkisini eklemek.</li>
</ul>
<p><strong>Uçurum Tuzağı (Chasm Trap):</strong></p>
<ul>
<li>Bir varlıktan diğerine giden yolda eksik ilişki olduğunda oluşur (kısmi katılım nedeniyle)</li>
<li>Bazı varlık örnekleri ilişki yoluyla erişilemez</li>
<li><strong>Örnek:</strong> Branch —1:N(kısmi)— Staff, Staff —1:N(kısmi)— Property → Personeli olmayan şubelerin mülkleri erişilemez</li>
<li><strong>Çözüm:</strong> Branch ile Property arasında doğrudan bir ilişki eklemek.</li>
</ul>`
      }
    ]
  },

  // ========== BÖLÜM 9: NORMALIZATION ==========
  {
    id: "normalization",
    title: "Normalization",
    icon: "📐",
    questions: [
      {
        id: "q10_1",
        question: "Normalleştirme ve normal formlar hakkındaki temel kavramları açıklayınız.",
        answer: `<p><strong>Normalleştirme:</strong> Veri tekrarını azaltmak ve veri bütünlüğünü artırmak için ilişkileri (tabloları) daha küçük, iyi yapılandırılmış ilişkilere ayırma sürecidir.</p>
<p><strong>Normal Formlar:</strong></p>
<ol>
<li><strong>1NF (Birinci Normal Form):</strong> Tüm öznitelik değerleri atomik (bölünmez) olmalıdır. Tekrarlanan gruplar olmamalıdır.</li>
<li><strong>2NF (İkinci Normal Form):</strong> 1NF'de olmalı + her anahtar olmayan öznitelik, birincil anahtarın tamamına tam fonksiyonel bağımlı olmalıdır (kısmi bağımlılık yok).</li>
<li><strong>3NF (Üçüncü Normal Form):</strong> 2NF'de olmalı + anahtar olmayan öznitelikler arasında geçişli bağımlılık olmamalıdır.</li>
<li><strong>BCNF (Boyce-Codd Normal Form):</strong> Her belirleyici (determinant) bir aday anahtar olmalıdır. 3NF'nin daha güçlü versiyonudur.</li>
<li><strong>4NF:</strong> Çok değerli bağımlılıklar olmamalıdır.</li>
<li><strong>5NF:</strong> Join bağımlılıkları olmamalıdır.</li>
</ol>`
      },
      {
        id: "q10_2",
        question: "Fonksiyonel bağımlılık nedir? Tam ve kısmi fonksiyonel bağımlılık arasındaki fark?",
        answer: `<p><strong>Fonksiyonel Bağımlılık (FD):</strong> A → B demek, A'nın değeri bilindiğinde B'nin değeri kesin olarak belirlenebilir demektir.</p>
<p><strong>Tam Fonksiyonel Bağımlılık:</strong> B, A'nın tamamına bağımlıdır ve A'nın herhangi bir alt kümesi B'yi belirleyemez.</p>
<pre><code>-- Tam FD: {staffNo, branchNo} → hoursWorked
-- staffNo tek başına hoursWorked'ü belirleyemez
-- branchNo tek başına hoursWorked'ü belirleyemez</code></pre>
<p><strong>Kısmi Fonksiyonel Bağımlılık:</strong> B, bileşik anahtarın sadece bir kısmına bağımlıdır.</p>
<pre><code>-- Kısmi FD: {staffNo, branchNo} → staffName
-- staffNo tek başına staffName'i belirleyebilir!
-- Bu 2NF ihlalidir</code></pre>
<p><strong>Geçişli Bağımlılık:</strong> A → B ve B → C ise, A → C geçişli bağımlılıktır. 3NF ihlalidir.</p>`
      },
      {
        id: "q10_3",
        question: "Normalleştirme sürecini bir örnekle açıklayınız.",
        answer: `<pre><code>-- Normalleştirilmemiş (UNF):
StaffBranch(staffNo, staffName, branchNo, branchAddress, hoursWorked)

-- Örnek veri:
-- S1, Ali, B1, Ankara, 20
-- S1, Ali, B2, İstanbul, 15
-- S2, Ayşe, B1, Ankara, 30

-- 1NF: Tekrarlanan gruplar yok (zaten atomik) ✓

-- 2NF: Kısmi bağımlılıkları kaldır
-- staffNo → staffName (kısmi FD, staffNo PK'nın parçası)
-- branchNo → branchAddress (kısmi FD)
-- {staffNo, branchNo} → hoursWorked (tam FD)

Staff(staffNo, staffName)
Branch(branchNo, branchAddress)  
StaffBranch(staffNo, branchNo, hoursWorked)

-- 3NF: Geçişli bağımlılıkları kaldır
-- Bu örnekte geçişli bağımlılık yok, zaten 3NF'de ✓</code></pre>
<p><strong>Normalleştirme avantajları:</strong> Veri tekrarı azalır, güncelleme/ekleme/silme anomalileri önlenir, veri tutarlılığı artar.</p>`
      }
    ]
  },

  // ========== BÖLÜM 10: METHODOLOGY ==========
  {
    id: "methodology",
    title: "Methodology - Database Design",
    icon: "📋",
    questions: [
      {
        id: "q11_1",
        question: "Kavramsal veritabanı tasarımı metodolojisinin adımlarını açıklayınız.",
        answer: `<ol>
<li><strong>Adım 1: Varlık Türlerini Belirleme</strong>
<ul><li>Kullanıcı gereksinimlerinden ana varlıkları tanımlama</li>
<li>Her varlık için kısa bir açıklama yazma</li></ul></li>
<li><strong>Adım 2: İlişki Türlerini Belirleme</strong>
<ul><li>Varlıklar arasındaki ilişkileri tanımlama</li>
<li>Çokluk kısıtlamalarını belirleme (1:1, 1:N, M:N)</li></ul></li>
<li><strong>Adım 3: Öznitelikleri Belirleme ve Varlıklara/İlişkilere Atama</strong>
<ul><li>Basit/bileşik, tek/çok değerli, türetilmiş öznitelikleri ayırt etme</li>
<li>Her özniteliğin etki alanını tanımlama</li></ul></li>
<li><strong>Adım 4: Aday ve Birincil Anahtarları Belirleme</strong></li>
<li><strong>Adım 5: Özelleştirme/Genelleştirme Kontrolü</strong>
<ul><li>Süper tip ve alt tip ilişkilerini belirleme</li></ul></li>
<li><strong>Adım 6: Modeli Doğrulama</strong>
<ul><li>Kullanıcı işlemlerini model üzerinde test etme</li>
<li>Kullanıcılarla doğrulama</li></ul></li>
<li><strong>Adım 7: Yerel Kavramsal Modelleri Birleştirme</strong></li>
</ol>`
      },
      {
        id: "q11_2",
        question: "Mantıksal veritabanı tasarımı metodolojisinin adımlarını açıklayınız.",
        answer: `<ol>
<li><strong>Adım 1: Kavramsal modelden ilişkileri türetme</strong>
<ul>
<li>Güçlü varlıklar → tablo</li>
<li>Zayıf varlıklar → sahip varlığın PK'sını FK olarak içeren tablo</li>
<li>1:1 ilişkiler → FK veya birleştirme</li>
<li>1:N ilişkiler → N tarafına FK ekleme</li>
<li>M:N ilişkiler → Ayrı birleştirme tablosu</li>
<li>Çok değerli öznitelikler → Ayrı tablo</li>
</ul></li>
<li><strong>Adım 2: İlişkileri doğrulama (Normalleştirme)</strong>
<ul><li>En az 3NF'ye getirme</li></ul></li>
<li><strong>Adım 3: Kullanıcı işlemlerini doğrulama</strong>
<ul><li>Tüm gerekli sorguların çalışabildiğini kontrol etme</li></ul></li>
<li><strong>Adım 4: Bütünlük kısıtlamalarını tanımlama</strong>
<ul><li>Varlık bütünlüğü, referans bütünlüğü, iş kuralları</li></ul></li>
<li><strong>Adım 5: Kullanıcı görüşleriyle doğrulama</strong></li>
<li><strong>Adım 6: Genel mantıksal modeli oluşturma</strong></li>
</ol>`
      }
    ]
  },

  // ========== BÖLÜM 11: DATABASE ENVIRONMENT ==========
  {
    id: "db_environment",
    title: "Database Environment",
    icon: "🌍",
    questions: [
      {
        id: "q12_1",
        question: "Görünüm neden veritabanı yönetim sistemlerinin önemli bir yönüdür, açıklayınız?",
        answer: "Görünümler, veritabanı kullanıcıları için özelleştirilmiş ve güvenli veri erişimi sağlar. Temel tabloların karmaşıklığını gizler ve kullanıcılara yalnızca görmeleri gereken verileri sunar. Güvenliği artırır, çünkü doğrudan tablolara erişimi engellerken, karmaşık sorguların sonuçlarına basit bir tablo gibi erişilmesine olanak tanır."
      },
      {
        id: "q12_2",
        question: "Geleneksel veritabanı yönetim sistemleri için iki katmanlı istemci-sunucu mimarisini üç katmanlı istemci-sunucu mimarisiyle karşılaştırınız.",
        answer: "<b>İki Katmanlı (2-Tier):</b> İstemci uygulaması doğrudan veritabanı sunucusuna bağlanır. İş mantığı ya istemcide ya da veritabanında (saklı yordamlar olarak) yer alır. Bakımı zordur, ölçeklenebilirliği sınırlıdır.<br><b>Üç Katmanlı (3-Tier):</b> İstemci, iş mantığını barındıran bir uygulama sunucusuna bağlanır ve uygulama sunucusu veritabanı sunucusuna bağlanır. Daha güvenlidir, ölçeklenebilirliği yüksektir, istemci ince (thin) kalır."
      },
      {
        id: "q12_3",
        question: "Veri ambarı nedir?",
        answer: "Veri ambarı (Data Warehouse), bir kurumun farklı kaynaklardan gelen verilerini analiz ve raporlama amacıyla tek bir merkezi konumda bütünleşik bir şekilde depoladığı, karar destek sistemleri (DSS) için optimize edilmiş büyük veritabanı sistemidir."
      },
      {
        id: "q12_4",
        question: "Hizmet odaklı mimari (SOA) nedir?",
        answer: "Hizmet odaklı mimari (Service-Oriented Architecture), yazılım bileşenlerinin ağ üzerinden iletişim protokolleri aracılığıyla diğer bileşenlere hizmet sunduğu bir yazılım tasarım modelidir. Farklı platformlar ve diller arasında birlikte çalışabilirliği (interoperability) sağlar."
      },
      {
        id: "q12_5",
        question: "Bulut bilişim nedir?",
        answer: "Bulut bilişim, sunucular, depolama, veritabanları, ağ, yazılım, analiz ve zeka gibi bilgi işlem hizmetlerinin internet (bulut) üzerinden, genellikle kullandıkça öde modeliyle sunulmasıdır."
      }
    ]
  },

  // ========== BÖLÜM 12: TRANSACTION MANAGEMENT ==========
  {
    id: "transaction_mgmt",
    title: "Transaction Management",
    icon: "🔄",
    questions: [
      {
        id: "q13_1",
        question: "Veri tutarsızlığının ve veri kaybının neden olabileceğini tartışın. Eşzamanlı işlemleri yönetmek neden gereklidir?",
        answer: "Veri tutarsızlığı ve veri kaybı, çok kullanıcılı ortamlarda birden fazla kullanıcının aynı anda aynı verilere erişip değiştirmeye çalışması sonucunda oluşur. Eşzamanlı işlemleri yönetmek (Concurrency Control), bu işlemlerin birbirine müdahale etmesini önlemek, veri bütünlüğünü korumak ve veritabanının her zaman tutarlı bir durumda kalmasını sağlamak için gereklidir."
      },
      {
        id: "q13_2",
        question: "İşlemlerin tutarlılığı ve güvenilirliği, işlemlerin 'ACIDity' özelliklerinden kaynaklanmaktadır. Bu özelliklerin her birini tartışın.",
        answer: "<ul><li><b>Atomicity (Bölünemezlik):</b> Bir işlemin tüm adımları ya tamamen gerçekleşir ya da hiçbiri gerçekleşmez. (Örn: Para transferinde paranın bir hesaptan çekilip diğerine aktarılması tek bir işlem olarak ele alınır)</li><li><b>Consistency (Tutarlılık):</b> İşlem öncesi tutarlı olan veritabanı, işlem tamamlandıktan sonra da tutarlı kalır.</li><li><b>Isolation (İzolasyon):</b> Aynı anda çalışan işlemler birbirlerinin ara durumlarını göremez. Her işlem veritabanında tek başına çalışıyormuş gibi davranır.</li><li><b>Durability (Kalıcılık):</b> Başarılı olan bir işlemin sonuçları veritabanında kalıcı hale gelir ve sistem çökse bile kaybolmaz.</li></ul>"
      },
      {
        id: "q13_3",
        question: "Veritabanına eşzamanlı erişime izin verildiğinde ortaya çıkabilecek sorun türlerini örneklerle açıklayın.",
        answer: "<ul><li><b>Kayıp Güncelleme (Lost Update):</b> İki işlemin aynı veriyi aynı anda okuyup güncellemesi sonucu ilk işlemin güncellemesinin kaybolması.</li><li><b>Onaylanmamış Veri Okuma (Uncommitted Dependency / Dirty Read):</b> Bir işlemin, henüz tamamlanmamış (commit edilmemiş) başka bir işlemin değiştirdiği veriyi okuması.</li><li><b>Tutarsız Analiz (Inconsistent Analysis):</b> Bir işlemin okuduğu verilerin, analiz sırasında başka bir işlem tarafından güncellenmesi sonucu hesaplamaların yanlış çıkması (örn: özet toplam hataları).</li></ul>"
      }
    ]
  }
];
