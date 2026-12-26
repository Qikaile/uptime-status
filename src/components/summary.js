import dayjs from 'dayjs';
import { formatDuration } from '../common/helper';

export function computeSummary(monitors, days) {
  const total = monitors.length;
  const ok = monitors.filter((item) => item.status === 'ok').length;
  const down = monitors.filter((item) => item.status === 'down').length;
  const events = monitors.reduce((sum, item) => sum + item.total.times, 0);
  const average = total
    ? monitors.reduce((sum, item) => sum + parseFloat(item.average || 0), 0) / total
    : 0;
  return {
    total,
    ok,
    down,
    events,
    uptime: average.toFixed(2),
    days,
  };
}

export function SummaryRing({ summary, days, fault }) {
  const uptime = summary ? Math.min(100, Math.max(0, Number(summary.uptime))) : 0;
  const circumference = 2 * Math.PI * 52;
  const dash = (uptime / 100) * circumference;

  return (
    <div className={`uptime-ring${fault ? ' down' : ''}`}>
      <svg viewBox='0 0 120 120' aria-hidden='true'>
        <circle className='ring-bg' cx='60' cy='60' r='52' />
        <circle
          className='ring-fill'
          cx='60'
          cy='60'
          r='52'
          strokeDasharray={`${dash} ${circumference}`}
        />
      </svg>
      <div className='ring-text'>
        <strong>{summary ? `${summary.uptime}%` : '--'}</strong>
        <span>{days}&nbsp;天可用率</span>
      </div>
    </div>
  );
}

export function ComponentBar({ days, onDaysChange }) {
  const ranges = [7, 30, 90];
  return (
    <div className='component-bar'>
      <h2 className='component-title'>组件</h2>
      <div className='component-controls'>
        <div className='range-tabs'>
          {ranges.map((n) => (
            <button
              key={n}
              type='button'
              className={`range-tab${days === n ? ' active' : ''}`}
              onClick={() => onDaysChange(n)}
            >
              最近 {n} 天
            </button>
          ))}
        </div>
        <div className='legend'>
          <span className='legend-item'><i className='ok' />正常</span>
          <span className='legend-item'><i className='down' />故障</span>
        </div>
      </div>
    </div>
  );
}

export function SummaryStats({ summary }) {
  if (!summary) return null;
  return (
    <div className='stats'>
      <div className='stat-card'>
        <p className='stat-value'>{summary.ok}/{summary.total}</p>
        <p className='stat-label'>组件正常</p>
      </div>
      <div className='stat-card'>
        <p className='stat-value'>{summary.down}</p>
        <p className='stat-label'>进行中的事件</p>
      </div>
      <div className='stat-card'>
        <p className='stat-value'>{summary.events}</p>
        <p className='stat-label'>历史事件</p>
      </div>
    </div>
  );
}

export function HistoryEvents({ monitors }) {
  const events = (monitors || [])
    .flatMap((site) => (site.logs || []).map((log) => ({ ...log, name: site.name })))
    .sort((a, b) => b.datetime - a.datetime);

  return (
    <section className='history'>
      <h2 className='history-title'>历史事件</h2>
      {events.length ? (
        <div className='history-list'>
          {events.map((event) => (
            <div className='history-item' key={`${event.name}-${event.id}`}>
              <i className='history-dot' aria-hidden='true' />
              <span className='history-name'>{event.name}</span>
              <span className='history-time'>{dayjs.unix(event.datetime).format('YYYY-MM-DD HH:mm')}</span>
              <span className='history-duration'>持续 {formatDuration(event.duration)}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className='history-empty'>暂无事件记录。</div>
      )}
    </section>
  );
}
