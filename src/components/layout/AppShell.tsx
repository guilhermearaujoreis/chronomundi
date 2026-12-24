import React, { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  BookOpenCheck,
  Compass,
  DatabaseBackup,
  Flame,
  Globe2,
  Map as MapIcon,
  Sparkles,
} from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import { formatNumber, type I18nMessageKey } from '../../i18n/messages';
import { useGameStore } from '../../store/useGameStore';
import { BackupModal } from './BackupModal';

interface NavItem {
  to: string;
  labelKey: I18nMessageKey;
  shortLabelKey: I18nMessageKey;
  icon: React.FC<{ className?: string }>;
}

const MAIN_NAV_ITEMS: NavItem[] = [
  {
    to: '/',
    labelKey: 'nav.daily',
    shortLabelKey: 'nav.dailyShort',
    icon: Compass,
  },
  {
    to: '/arquivo',
    labelKey: 'nav.archive',
    shortLabelKey: 'nav.archiveShort',
    icon: BarChart3,
  },
  {
    to: '/treino',
    labelKey: 'nav.practice',
    shortLabelKey: 'nav.practiceShort',
    icon: BookOpenCheck,
  },
  {
    to: '/mapa',
    labelKey: 'nav.map',
    shortLabelKey: 'nav.mapShort',
    icon: MapIcon,
  },
];

export const AppShell: React.FC = () => {
  const { xp, streak } = useGameStore();
  const { locale, setLocale, t } = useLocale();
  const [isBackupOpen, setIsBackupOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t('app.title');
  }, [locale, t]);

  const activeStreak = Math.max(streak.modern.current, streak.historical.current);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#0b1120] text-slate-100">
      {/* Cabeçalho principal */}
      <header className="sticky top-0 z-30 border-b border-[#2a3852] bg-[#0f172a]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 px-2.5 py-2 sm:gap-3 sm:px-4 sm:py-3">
          {/* Marca ChronoMundi */}
          <NavLink
            to="/"
            className="flex shrink-0 items-center gap-1.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563eb] sm:gap-2.5"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] shadow-md shadow-blue-950/50 sm:h-9 sm:w-9">
              <Globe2 className="h-4 w-4 text-white sm:h-5 sm:w-5" />
            </div>
            <div className="shrink-0">
              <span className="block whitespace-nowrap text-[15px] font-extrabold tracking-tight text-white sm:text-lg">
                CHRONO<span className="text-[#84cc16]">MUNDI</span>
              </span>
              <span className="hidden whitespace-nowrap text-[11px] font-medium text-slate-400 sm:block">
                {t('app.subtitle')}
              </span>
            </div>
          </NavLink>

          {/* Navegação Desktop */}
          <nav
            aria-label={t('nav.desktopAria')}
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors xl:gap-2 xl:px-3.5 xl:text-sm ${
                      isActive
                        ? 'bg-[#2563eb] text-white shadow-sm'
                        : 'text-slate-300 hover:bg-[#162032] hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{t(item.labelKey)}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Indicadores de XP, Sequência, Idioma e Backup */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <div
              title={t('header.streakTitle', {
                modern: streak.modern.current,
                historical: streak.historical.current,
              })}
              className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-[#2a3852] bg-[#162032] px-1.5 py-1 text-[11px] font-bold text-[#f59e0b] sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs"
            >
              <Flame className="h-3.5 w-3.5 shrink-0 fill-[#ea580c] text-[#f59e0b]" />
              <span className="tabular-nums">{activeStreak}</span>
              <span className="hidden text-[11px] font-medium text-slate-400 sm:inline">
                {activeStreak === 1
                  ? t('header.daySingular')
                  : t('header.dayPlural')}
              </span>
            </div>

            <div
              title={t('header.xpTitle')}
              className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-[#2a3852] bg-[#162032] px-1.5 py-1 text-[11px] font-bold text-[#84cc16] sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#f59e0b]" />
              <span className="tabular-nums">
                {formatNumber(xp, locale)} {t('common.xp')}
              </span>
            </div>

            {/* Seletor de idioma PT | EN */}
            <div
              role="group"
              aria-label={t('header.langAria')}
              className="flex shrink-0 items-center rounded-xl border border-[#2a3852] bg-[#162032] p-0.5 text-[10px] font-extrabold sm:text-xs"
            >
              <button
                type="button"
                aria-pressed={locale === 'pt-BR'}
                onClick={() => setLocale('pt-BR')}
                className={`rounded-lg px-1.5 py-1 transition-colors sm:px-2 ${
                  locale === 'pt-BR'
                    ? 'bg-[#2563eb] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                PT
              </button>
              <button
                type="button"
                aria-pressed={locale === 'en'}
                onClick={() => setLocale('en')}
                className={`rounded-lg px-1.5 py-1 transition-colors sm:px-2 ${
                  locale === 'en'
                    ? 'bg-[#2563eb] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsBackupOpen(true)}
              aria-label={t('header.backupAria')}
              className="flex h-7 w-7 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#2a3852] bg-[#1e3a8a] text-xs font-semibold text-white transition-colors hover:bg-[#2563eb] sm:h-auto sm:min-h-[36px] sm:w-auto sm:px-3 sm:py-1.5"
            >
              <DatabaseBackup className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{t('header.backupLabel')}</span>
            </button>
          </div>
        </div>

        {/* Barra de navegação compacta em Mobile / Tablet */}
        <nav
          aria-label={t('nav.mobileAria')}
          className="border-t border-[#2a3852]/70 bg-[#0b1120]/90 px-2 py-1.5 lg:hidden"
        >
          <div className="mx-auto grid max-w-xl grid-cols-4 gap-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#2563eb] text-white'
                        : 'text-slate-400 hover:bg-[#162032] hover:text-slate-200'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span className="truncate">{t(item.shortLabelKey)}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Conteúdo da rota ativa */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      {/* Rodapé discreto com acesso rápido à rota /diagnostico */}
      <footer className="border-t border-[#2a3852]/70 bg-[#0f172a]/70 py-4 text-xs text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row">
          <p>{t('app.footer')}</p>
          {import.meta.env.DEV && (
            <NavLink
              to="/diagnostico"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium transition-colors ${
                  isActive
                    ? 'bg-[#2563eb]/20 text-blue-300'
                    : 'text-slate-400 hover:bg-[#162032] hover:text-slate-200'
                }`
              }
            >
              <Activity className="h-3.5 w-3.5" />
              <span>{t('nav.diagnostics')}</span>
            </NavLink>
          )}
        </div>
      </footer>

      <BackupModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
      />
    </div>
  );
};
