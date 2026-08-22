// KIROVA.AI — Upload Data Page

import { useState, useRef, useCallback } from 'react';
import { Upload, File, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { Card, PageHeader, Button, Badge, ProgressBar } from '../../components/ui';
import { uploadService } from '../../services/index';
import '../dashboard.css';

const ACCEPTED = ['.csv', '.xlsx', '.xls', '.json'];

function UploadResult({ result }) {
  const rows = [
    { label: 'Total Rows',          value: result.rows.toLocaleString('en-IN'),      good: true },
    { label: 'Columns',             value: result.columns,                            good: true },
    { label: 'Missing Values',      value: result.missingValues,                     good: result.missingValues === 0 },
    { label: 'Duplicate Records',   value: result.duplicateRecords,                  good: result.duplicateRecords === 0 },
    { label: 'Invalid Fields',      value: result.invalidFields,                     good: result.invalidFields === 0 },
  ];
  return (
    <Card style={{ marginTop: 'var(--space-6)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
        <CheckCircle2 size={20} color="var(--color-success)" />
        <div>
          <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>Data Validation Complete</h3>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 2 }}>{result.fileName}</p>
        </div>
        <Badge variant="success" style={{ marginLeft: 'auto' }}>Ready</Badge>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-3)' }}>
        {rows.map(r => (
          <div key={r.label} style={{ padding: 'var(--space-4)', background: r.good ? 'var(--color-success-muted)' : 'var(--color-warning-muted)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: `1px solid ${r.good ? 'rgba(126,200,69,0.2)' : 'rgba(245,158,11,0.2)'}` }}>
            <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: r.good ? 'var(--color-success)' : 'var(--color-warning)' }}>{r.value}</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: 4 }}>{r.label}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 'var(--space-5)' }}>
        <Button variant="primary" size="md">Import to KIROVA.AI</Button>
      </div>
    </Card>
  );
}

export default function UploadPage() {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('idle'); // idle | uploading | processing | done | error
  const [result, setResult] = useState(null);
  const inputRef = useRef();

  const handleFile = useCallback(async (f) => {
    if (!f) return;
    const ext = '.' + f.name.split('.').pop().toLowerCase();
    if (!ACCEPTED.includes(ext)) {
      alert(`Unsupported file type. Please upload: ${ACCEPTED.join(', ')}`);
      return;
    }
    setFile(f);
    setStage('uploading');
    setProgress(0);
    setResult(null);
    try {
      const res = await uploadService.uploadFile(f, (p) => {
        setProgress(p);
        if (p === 100) setStage('processing');
      });
      setResult(res);
      setStage('done');
    } catch (e) {
      setStage('error');
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const reset = () => {
    setFile(null);
    setStage('idle');
    setProgress(0);
    setResult(null);
  };

  const STAGES = ['Upload', 'Processing', 'Validation', 'Ready'];
  const stageIndex = { idle: -1, uploading: 0, processing: 1, done: 3, error: -1 }[stage];

  return (
    <div className="page-enter">
      <PageHeader
        title="Upload Data"
        subtitle="Import CSV, Excel, or JSON files to analyze with KIROVA.AI."
        actions={file && <Button variant="ghost" size="sm" icon={<X size={14} />} onClick={reset}>Reset</Button>}
      />

      {/* Stage Progress */}
      {stage !== 'idle' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 'var(--space-6)', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-4) var(--space-6)', overflow: 'hidden' }}>
          {STAGES.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                fontWeight: i <= stageIndex ? 'var(--fw-semibold)' : 'var(--fw-normal)',
                color: i <= stageIndex ? (i === stageIndex ? 'var(--brand)' : 'var(--text-secondary)') : 'var(--text-muted)',
                fontSize: 'var(--text-sm)',
              }}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: i < stageIndex ? 'var(--brand)' : i === stageIndex ? 'var(--brand-muted)' : 'var(--bg-surface-2)',
                  border: `2px solid ${i <= stageIndex ? 'var(--brand)' : 'var(--border)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: i < stageIndex ? 'var(--text-inverse)' : i === stageIndex ? 'var(--brand)' : 'var(--text-muted)',
                  fontSize: 11, fontWeight: 700, flexShrink: 0,
                }}>
                  {i < stageIndex ? '✓' : i + 1}
                </div>
                {s}
              </div>
              {i < STAGES.length - 1 && (
                <div style={{ flex: 1, height: 2, background: i < stageIndex ? 'var(--brand)' : 'var(--border)', margin: '0 12px', transition: 'background 0.5s' }} />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Upload Zone */}
      <div
        className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => stage === 'idle' && inputRef.current?.click()}
        style={{ cursor: stage !== 'idle' ? 'default' : 'pointer' }}
        role="button"
        aria-label="Upload file drop zone"
        id="upload-drop-zone"
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED.join(',')}
          style={{ display: 'none' }}
          onChange={e => handleFile(e.target.files[0])}
          id="upload-file-input"
        />

        {stage === 'idle' && (
          <>
            <div className="upload-zone-icon">
              <Upload size={28} />
            </div>
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 8 }}>
              Drop your file here
            </h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-5)' }}>
              or click to browse your files
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
              {ACCEPTED.map(ext => (
                <span key={ext} style={{ padding: '4px 10px', background: 'var(--bg-surface-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {ext}
                </span>
              ))}
            </div>
          </>
        )}

        {(stage === 'uploading' || stage === 'processing') && (
          <>
            <div className="upload-zone-icon" style={{ background: 'var(--brand)', color: 'white', border: 'none' }}>
              <File size={28} />
            </div>
            <p style={{ fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 4 }}>{file?.name}</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-5)' }}>
              {stage === 'uploading' ? `Uploading... ${progress}%` : 'Validating and processing data...'}
            </p>
            <div style={{ width: '60%', margin: '0 auto' }}>
              <ProgressBar value={progress} />
            </div>
          </>
        )}

        {stage === 'done' && (
          <>
            <div className="upload-zone-icon" style={{ background: 'var(--color-success-muted)', color: 'var(--color-success)', border: '1px solid rgba(126,200,69,0.3)' }}>
              <CheckCircle2 size={28} />
            </div>
            <p style={{ fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>Upload complete!</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{file?.name} has been processed successfully.</p>
          </>
        )}

        {stage === 'error' && (
          <>
            <div className="upload-zone-icon" style={{ background: 'var(--color-danger-muted)', color: 'var(--color-danger)', border: '1px solid rgba(239,68,68,0.3)' }}>
              <AlertCircle size={28} />
            </div>
            <p style={{ fontWeight: 'var(--fw-semibold)', color: 'var(--color-danger)' }}>Upload failed</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>Please try again with a valid file.</p>
            <Button variant="primary" size="sm" onClick={reset}>Try Again</Button>
          </>
        )}
      </div>

      {/* Validation Results */}
      {result && <UploadResult result={result} />}
    </div>
  );
}
