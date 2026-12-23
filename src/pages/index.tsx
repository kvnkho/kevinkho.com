import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";

import styles from "./index.module.css";

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title="Home"
      description="Kevin Kho, Staff Data Scientist at Engine and previously the first AI engineer at Drata."
    >
      <main className={styles.container}>
        <Heading as="h1" className={styles.name}>
          {siteConfig.title}
        </Heading>
        <p className={styles.location}>📍 Glendale, CA</p>

        <div className={styles.bio}>
          <div className={styles.introRow}>
            <p>
              I'm a Staff Data Scientist at <a href="https://engine.com">Engine</a>.
              Previously, I was the first AI engineer at{" "}
              <a href="https://drata.com">Drata</a>, joining through the
              Harmonize acquisition. I have ten years of experience across data
              science, data engineering, ML engineering, and AI, with a focus on
              building reliable production systems. I co-authored{" "}
              <a href="https://github.com/fugue-project/fugue">Fugue</a> and
              worked in open-source developer relations at{" "}
              <a href="https://github.com/PrefectHQ/prefect">Prefect</a>.
            </p>
            <img
              src="/img/nanami.png"
              alt="Nanami Kento"
              className={`${styles.introIcon} ${styles.sticker}`}
            />
          </div>

          <aside className={styles.nowSection}>
            <Heading as="h2" className={styles.nowTitle}>
              Current Work
            </Heading>
            <ul className={styles.nowList}>
              <li>
                <a href="https://engine.com">Engine</a> — Staff Data Scientist.
              </li>
              <li>
                <a href="https://www.finosu.com">Finosu</a> — part-time work on their
                AI-powered loan servicing platform: borrower engagement and
                payments in one system.
              </li>
            </ul>
            <span className={styles.nowUpdated}>Updated Dec 2026</span>
          </aside>

          <Heading as="h2" className={styles.sectionTitle}>
            Recent Work
          </Heading>
          <ul className={styles.interestsList}>
            <li>
              <strong>Co-founder of KnitKnot (2026)</strong>{" "}
              — built AI-powered sales and marketing tools for B2B companies.
            </li>
            <li>
              <strong>
                First AI Engineer at <a href="https://drata.com">Drata</a>
              </strong>{" "}
              — joined through the Harmonize acquisition. Automation for
              compliance: Q&amp;A, summarization, RAG, platform work.
            </li>
            <li>
              Open-source community at{" "}
              <a href="https://github.com/PrefectHQ/prefect">Prefect</a>, helping
              people build reliable data pipelines.
            </li>
            <li>
              Co-author of{" "}
              <a href="https://github.com/fugue-project/fugue/">Fugue</a>, a
              unified interface for distributed computing across Spark, Dask, and
              Ray.
            </li>
          </ul>

          <Heading as="h2" className={styles.sectionTitle}>
            Books I Reviewed
          </Heading>
          <ul className={styles.booksList}>
            <li>
              <a href="https://www.manning.com/books/llm-evaluation-and-alignment-the-foundational-ideas">LLM Evaluation and Alignment, The Foundational Ideas</a>
              <span>Han Lee · Manning · Technical editor (early access)</span>
            </li>
            <li>
              <a href="https://www.oreilly.com/library/view/apache-iceberg-the/9781098148614/">Apache Iceberg: The Definitive Guide</a>
              <span>Tomer Shiran, Jason Hughes, and Alex Merced · O'Reilly · Technical reviewer</span>
            </li>
            <li>
              <a href="https://www.oreilly.com/library/view/scaling-python-with/9781098119867/">Scaling Python with Dask</a>
              <span>Holden Karau and Mika Kimmins · O'Reilly · Technical reviewer</span>
            </li>
            <li>
              <a href="https://khuyentran1401.github.io/reproducible-data-science/">Build a Reproducible and Maintainable Data Science Project</a>
              <span>Khuyen Tran · Technical feedback</span>
            </li>
          </ul>

          <Heading as="h2" className={styles.sectionTitle}>
            Speaking &amp; Teaching
          </Heading>
          <p>
            I've spoken at PyCon, PyData, and SciPy and built
            distributed-computing courses for O'Reilly.{" "}
            <Link to="/talks/intro">Talks →</Link>
          </p>

          <Heading as="h2" className={styles.sectionTitle}>
            Things Outside Work
          </Heading>
          <p>Anime, K-pop, basketball, mechanical keyboards.</p>

          <div className={styles.friendSection}>
            <img
              src="/img/quagsire.png"
              alt="Quagsire saying hi"
              className={`${styles.friendIcon} ${styles.sticker}`}
            />
            <div className={styles.friendText}>
              <Heading as="h2" className={styles.sectionTitle}>
                New friend?
              </Heading>
              <p className={styles.contactRow}>
                <a
                  href="mailto:kdykho@gmail.com"
                  className={styles.contactIcon}
                  aria-label="Email"
                  title="Email"
                >
                  <span className={`${styles.iconMask} ${styles.iconEmail}`} />
                </a>
                <a
                  href="https://github.com/kvnkho"
                  className={styles.contactIcon}
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <span className={`${styles.iconMask} ${styles.iconGithub}`} />
                </a>
                <a
                  href="https://linkedin.com/in/kvnkho"
                  className={styles.contactIcon}
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <span className={`${styles.iconMask} ${styles.iconLinkedin}`} />
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
