import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './blog.module.css';

export default function Blog(): ReactNode {
  return (
    <Layout title="Blog" description="Writing by Kevin Kho">
      <main className={styles.container}>
        <div className={styles.header}>
          <div>
            <Heading as="h1" className={styles.title}>Writing</Heading>
            <p className={styles.subtitle}>New writing coming soon.</p>
          </div>
        </div>
      </main>
    </Layout>
  );
}
