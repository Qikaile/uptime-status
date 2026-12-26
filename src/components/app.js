import { useEffect, useMemo, useState } from 'react';
import Link from './link';
import Header from './header';
import UptimeRobot from './uptimerobot';
import { ComponentBar, computeSummary, HistoryEvents, SummaryStats } from './summary';
import { GetMonitors } from '../common/uptimerobot';

function App() {

  const currentYear = new Date().getFullYear();
  const [days, setDays] = useState(() => {
    const configured = window.Config.CountDays;
    return [7, 30, 60, 90].includes(configured) ? configured : 90;
  });
  const [summary, setSummary] = useState(null);
  const [monitors, setMonitors] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [hasError, setHasError] = useState(false);

  const apikeys = useMemo(() => {
    const { ApiKeys } = window.Config;
    if (Array.isArray(ApiKeys)) return ApiKeys;
    if (typeof ApiKeys === 'string') return [ApiKeys];
    return [];
  }, []);

  useEffect(() => {
    if (!apikeys.length) return;
    let cancelled = false;
    Promise.all(apikeys.map((key) => GetMonitors(key, days)))
      .then((results) => {
        if (!cancelled) {
          const list = results.flat();
          setMonitors(list);
          setSummary(computeSummary(list, days));
          setLastUpdated(Date.now());
          setHasError(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMonitors([]);
          setHasError(true);
        }
      });
    return () => { cancelled = true; };
  }, [apikeys, days, refreshKey]);

  useEffect(() => {
    const timer = setInterval(() => setRefreshKey((k) => k + 1), 5 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Header
        summary={summary}
        days={days}
        lastUpdated={lastUpdated}
        fault={hasError || Boolean(summary && summary.down)}
        onRefresh={() => setRefreshKey((k) => k + 1)}
      />
      <main className='container'>
        <SummaryStats summary={summary} />
        <ComponentBar days={days} onDaysChange={setDays} />
        <div id='uptime'>
          {apikeys.map((key) => (
            <UptimeRobot key={key} apikey={key} days={days} refreshKey={refreshKey} />
          ))}
        </div>
        <HistoryEvents monitors={monitors} />
      </main>
      <footer id='footer'>
        <p>基于&nbsp;<Link to='https://uptimerobot.com/' text='UptimeRobot' />&nbsp;接口&nbsp;|&nbsp;检测频率&nbsp;5&nbsp;分钟</p>
        <p>2020&nbsp;-&nbsp;{currentYear}&nbsp;&copy;&nbsp;Reach&nbsp;-&nbsp;<Link to='/' text='墨明' /></p>
      </footer>
    </>
  );
}

export default App;
