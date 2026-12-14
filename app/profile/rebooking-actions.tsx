'use client';

import { useState } from 'react';
import styles from '../account/account.module.css';

export default function RebookingActions({ id }: { id: string }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  async function remove() {
    setDeleting(true);
    setError('');
    try {
      const response = await fetch(`/api/rebooking/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not delete this rebooking watch.');
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete this rebooking watch.');
      setDeleting(false);
    }
  }

  if (!confirming) {
    return (
      <div className={styles.alertActions}>
        <button type="button" className={styles.deleteButton} onClick={() => setConfirming(true)}>Delete</button>
        {error && <span className={styles.deleteError}>{error}</span>}
      </div>
    );
  }

  return (
    <div className={styles.deleteConfirm}>
      <span>Delete this rebooking watch?</span>
      <button type="button" className={styles.deleteConfirmButton} onClick={remove} disabled={deleting}>{deleting ? 'Deleting…' : 'Yes, delete'}</button>
      <button type="button" className={styles.cancelButton} onClick={() => setConfirming(false)} disabled={deleting}>Cancel</button>
      {error && <span className={styles.deleteError}>{error}</span>}
    </div>
  );
}
