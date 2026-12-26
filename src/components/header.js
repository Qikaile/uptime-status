import { useEffect, useState } from 'react';
import Link from './link';
import { SummaryRing } from './summary';

function Header({ summary, days, lastUpdated, fault, onRefresh }) {

  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  const [scrolled, setScrolled] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    document.title = window.Config.SiteName;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('uptime-theme', next);
    } catch (e) {}
  };

  const handleRefresh = () => {
    setSpinning(true);
    onRefresh();
    setTimeout(() => setSpinning(false), 700);
  };

  let countdownText = '检测频率 5 分钟';
  if (lastUpdated) {
    const remain = Math.max(0, Math.ceil((lastUpdated + 5 * 60 * 1000 - now) / 1000));
    const mins = Math.floor(remain / 60);
    const secs = remain % 60;
    countdownText = `将于 ${mins} 分 ${String(secs).padStart(2, '0')} 秒 后刷新`;
  }

  return (
    <>
      <nav className={`nav-bar${scrolled ? ' scrolled' : ''}`}>
        <div className='nav-content'>
          <h1 className={`logo${fault ? ' down' : ''}`}>
            <span className='logo-icon' aria-hidden='true'>
              <svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
                <path d='M22 12h-4l-3 9L9 3l-3 9H2' />
              </svg>
            </span>
            {window.Config.SiteName}
          </h1>
          <div className='nav-wrap'>
            <div className='navi'>
              {window.Config.Navi.map((item, index) => (
                <Link
                  key={index}
                  to={item.url}
                  className='navi-link'
                  text={(
                    <>
                      {item.icon && <span className='navi-icon' aria-hidden='true'>{item.icon}</span>}
                      <span>{item.text}</span>
                    </>
                  )}
                />
              ))}
            </div>
            <button
              className='theme-toggle'
              type='button'
              onClick={toggleTheme}
              title={theme === 'dark' ? '切换浅色主题' : '切换深色主题'}
              aria-label={theme === 'dark' ? '切换浅色主题' : '切换深色主题'}
            >
              {theme === 'dark' ? (
                <svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round'>
                  <circle cx='12' cy='12' r='4.2' />
                  <path d='M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6' />
                </svg>
              ) : (
                <svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round'>
                  <path d='M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7z' />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      <div id='header'>
        <div className='status-content'>
          <div className='status-top'>
            <div className='status-main'>
              <div className='status-line'>
                <div className='status-tip' id='status-tip'></div>
                <p className='status-text' id='status-text'>站点状态加载中</p>
                <p className='status-text' id='status-down'>部分站点故障</p>
              </div>
              <div className='status-time-row'>
                <p className='status-time' id='status-time-up'>更新于&nbsp;<span id='status-last-time'>00&nbsp;:&nbsp;00</span></p>
                <span className='status-time-sep'>|</span>
                <span className='status-countdown'>{countdownText}</span>
                <button
                  className={`refresh-btn${spinning ? ' spinning' : ''}`}
                  type='button'
                  onClick={handleRefresh}
                  title='立即刷新'
                  aria-label='立即刷新'
                >
                  <svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'>
                    <path d='M20 11a8 8 0 1 0-2.34 5.66' />
                    <path d='M20 4v7h-7' />
                  </svg>
                </button>
              </div>
            </div>
            <SummaryRing summary={summary} days={days} fault={fault} />
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
