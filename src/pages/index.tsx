import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

export default function Home(): JSX.Element {
  const {i18n} = useDocusaurusContext();
  const isId = i18n.currentLocale === 'id';

  const chapters = isId
    ? [
        {
          label: 'Intro',
          title: 'Pendahuluan',
          to: '/docs/introduction',
          text: 'Tesis proyek, ringkasan eksekutif, fondasi ekonomi, dan alasan koperasi ditempatkan sebelum token.',
        },
        {
          label: 'Ekonomi',
          title: 'Tokenomics',
          to: '/docs/tokenomics',
          text: 'Alokasi, vesting, logika burn, dan aturan yang menjaga MITRON tetap selaras dengan performa ekosistem.',
        },
        {
          label: 'Pendanaan',
          title: 'Fundraising',
          to: '/docs/fundraising',
          text: 'Bagaimana modal dihimpun tanpa mengaburkan hak koperasi, utilitas token, dan distribusi surplus.',
        },
        {
          label: 'Kontrol',
          title: 'Governance',
          to: '/docs/governance',
          text: 'Batas kewenangan, jalur persetujuan, dan model tata kelola yang membuat kebijakan tetap dapat ditinjau.',
        },
        {
          label: 'Implementasi',
          title: 'Spesifikasi Kontrak Teknis',
          to: '/docs/technical-contract-spec',
          text: 'Batas kontrak, perilaku supply, aturan treasury, dan asumsi implementasi MITRON.',
        },
        {
          label: 'Risiko',
          title: 'Risiko dan Legal',
          to: '/docs/risk-and-compliance',
          text: 'Posisi risiko, prioritas kepatuhan, dan pemisahan legal antara hak koperasi dan kebijakan token.',
        },
      ]
    : [
        {
          label: 'Intro',
          title: 'Introduction',
          to: '/docs/introduction',
          text: 'Project thesis, executive summary, economic foundation, and why the cooperative comes before the token.',
        },
        {
          label: 'Economics',
          title: 'Tokenomics',
          to: '/docs/tokenomics',
          text: 'Allocation, vesting, burn logic, and the rules that keep MITRON aligned with ecosystem performance.',
        },
        {
          label: 'Funding',
          title: 'Fundraising',
          to: '/docs/fundraising',
          text: 'How capital is raised without blurring cooperative rights, token utility, and surplus distribution.',
        },
        {
          label: 'Control',
          title: 'Governance',
          to: '/docs/governance',
          text: 'Authority boundaries, approval paths, and the governance model that keeps policy reviewable.',
        },
        {
          label: 'Implementation',
          title: 'Technical Contract Spec',
          to: '/docs/technical-contract-spec',
          text: 'Contract boundaries, supply behavior, treasury rules, and the implementation assumptions for MITRON.',
        },
        {
          label: 'Risk',
          title: 'Risk and Legal',
          to: '/docs/risk-and-compliance',
          text: 'Risk posture, compliance priorities, and the legal separation between cooperative rights and token policy.',
        },
      ];

  return (
    <Layout
      title={isId ? 'White Paper MITRAVIA' : 'MITRAVIA White Paper'}
      description={
        isId
          ? 'Dokumentasi publik untuk ekosistem koperasi MITRAVIA dan model token MITRON.'
          : 'Public documentation for the MITRAVIA cooperative ecosystem and the MITRON token model.'
      }
    >
      <main className={clsx('hero-pattern', styles.page)}>
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroInner}>
              <div>
                <span className={styles.eyebrow}>
                  {isId ? 'Dokumentasi berbasis koperasi' : 'Cooperative-first documentation'}
                </span>
                <h1 className={styles.title}>
                  {isId
                    ? 'White paper dan dokumentasi token MITRAVIA.'
                    : 'MITRAVIA White Paper and token documentation.'}
                </h1>
                <p className={styles.lead}>
                  {isId
                    ? 'Situs dokumentasi berbasis Docusaurus untuk model operasi MITRAVIA, token MITRON, kebijakan fundraising, governance, dan batas implementasi teknis.'
                    : 'A Docusaurus-based documentation site for the MITRAVIA operating model, the MITRON token, fundraising policy, governance, and technical implementation boundaries.'}
                </p>
                <div className={styles.ctaRow}>
                  <Link className={styles.primaryCta} to="/docs">
                    {isId ? 'Baca white paper' : 'Read the white paper'}
                  </Link>
                  <Link className={styles.secondaryCta} to="/docs/tokenomics">
                    {isId ? 'Lompat ke tokenomics' : 'Jump to tokenomics'}
                  </Link>
                </div>
              </div>

              <aside className={styles.panel}>
                <h2 className={styles.panelTitle}>{isId ? 'Kerangka proyek' : 'Project frame'}</h2>
                <ul className={styles.metricList}>
                  <li>
                    <span>{isId ? 'Model operasi' : 'Operating model'}</span>
                    <strong>{isId ? 'Koperasi sebagai dasar' : 'Cooperative-first'}</strong>
                  </li>
                  <li>
                    <span>{isId ? 'Locale utama docs' : 'Primary docs locale'}</span>
                    <strong>{isId ? 'Inggris' : 'English'}</strong>
                  </li>
                  <li>
                    <span>{isId ? 'Locale kedua' : 'Secondary locale'}</span>
                    <strong>Bahasa Indonesia</strong>
                  </li>
                  <li>
                    <span>{isId ? 'Pemisahan utama' : 'Core distinction'}</span>
                    <strong>SHU != token yield</strong>
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>
                {isId
                  ? 'Mulai dari chapter yang memikul model inti.'
                  : 'Start with the chapters that carry the model.'}
              </h2>
              <p className={styles.sectionLead}>
                {isId
                  ? 'Docs disusun dengan logika bisnis terlebih dulu, logika token di urutan kedua, dan implementasi teknis di urutan ketiga. Urutan ini disengaja.'
                  : 'The docs are structured around business logic first, token logic second, and technical implementation third. That order is deliberate.'}
              </p>
            </div>
            <div className={styles.cardGrid}>
              {chapters.map((chapter) => (
                <Link key={chapter.title} className={styles.card} to={chapter.to}>
                  <span className={styles.cardLabel}>{chapter.label}</span>
                  <h3 className={styles.cardTitle}>{chapter.title}</h3>
                  <p className={styles.cardText}>{chapter.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <div className={styles.infoStrip}>
              <div className={styles.infoBox}>
                <h3>{isId ? 'Baseline docs' : 'Docs baseline'}</h3>
                <p>
                  {isId
                    ? 'English adalah source of truth. Bahasa Indonesia disediakan sebagai locale terjemahan melalui i18n Docusaurus.'
                    : 'English is the source-of-truth locale. Indonesian can be introduced through Docusaurus i18n after copy review.'}
                </p>
              </div>
              <div className={styles.infoBox}>
                <h3>{isId ? 'Peran homepage' : 'Homepage role'}</h3>
                <p>
                  {isId
                    ? 'Halaman ini sengaja dibuat ringkas. Fungsinya mengarahkan pembaca ke white paper, bukan menggantinya dengan copy marketing.'
                    : 'This page is intentionally concise. It routes readers into the white paper rather than replacing it with marketing copy.'}
                </p>
              </div>
              <div className={styles.infoBox}>
                <h3>{isId ? 'Model navigasi' : 'Navigation model'}</h3>
                <p>
                  {isId
                    ? 'Sidebar dibuat otomatis dari tree docs, jadi urutan chapter tetap stabil saat white paper berkembang.'
                    : 'The sidebar is autogenerated from the docs tree, so chapter order remains stable as the white paper evolves.'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
